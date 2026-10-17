# src/engine/cv.py
# Kailash Nadh Radical Simplicity & Dr. Marcos López de Prado Purged & Embargoed Cross-Validation
# Strict anti-lookahead time-series validation engine for multi-day path-dependent financial targets

from datetime import date, datetime, timedelta
from typing import Generator, List, Optional, Tuple
import numpy as np
import polars as pl

# ponytail: ceiling is rolling 3-year train / 1-year test walk-forward, upgrade path is combinatorial purged cross-validation (CPCV)


class PurgedWalkForwardCV:
    """Purged & Embargoed Walk-Forward Cross-Validation Splitter.
    
    In accordance with Dr. Marcos López de Prado:
    - Purging: Drops training samples whose holding periods [entry_date, exit_date] overlap with the test period.
    - Embargoing: Drops training samples within embargo_days after the test period to prevent auto-correlation leakage.
    - Walk-Forward: Rolling chronological train/test windows across multi-year horizons.
    """

    def __init__(
        self,
        train_years: int = 3,
        test_years: int = 1,
        step_years: int = 1,
        embargo_days: int = 5,
        start_date: str = "2021-10-01",
        end_date: str = "2026-09-30",
    ) -> None:
        self.train_years = train_years
        self.test_years = test_years
        self.step_years = step_years
        self.embargo_days = embargo_days
        self.start_date = datetime.strptime(start_date, "%Y-%m-%d").date()
        self.end_date = datetime.strptime(end_date, "%Y-%m-%d").date()

    def is_in_embargo(self, entry_date: date, test_end_date: date) -> bool:
        """Checks if a post-test entry date falls within the embargo buffer."""
        delta = (entry_date - test_end_date).days
        return 0 <= delta <= self.embargo_days

    def split(
        self, df: pl.DataFrame
    ) -> Generator[Tuple[np.ndarray, np.ndarray], None, None]:
        """Yields (train_indices, test_indices) tuples across walk-forward folds.
        
        Requires 'entry_date' and 'exit_date' columns.
        """
        if len(df) == 0:
            return

        entries = df["entry_date"].cast(pl.Date).to_list()
        exits = df["exit_date"].cast(pl.Date).to_list()
        n_samples = len(df)

        fold_idx = 0
        while True:
            # Calculate fold boundaries
            y_train_start = self.start_date.year + (fold_idx * self.step_years)
            y_train_end = y_train_start + self.train_years
            y_test_end = y_train_end + self.test_years

            try:
                train_start = date(y_train_start, self.start_date.month, self.start_date.day)
            except ValueError:
                train_start = date(y_train_start, self.start_date.month, 28)

            try:
                # One day before test start
                test_start = date(y_train_end, self.start_date.month, self.start_date.day)
                train_end = test_start - timedelta(days=1)
            except ValueError:
                test_start = date(y_train_end, self.start_date.month, 28)
                train_end = test_start - timedelta(days=1)

            try:
                test_end = date(y_test_end, self.start_date.month, self.start_date.day) - timedelta(days=1)
            except ValueError:
                test_end = date(y_test_end, self.start_date.month, 28) - timedelta(days=1)

            if test_end > self.end_date:
                test_end = self.end_date

            if test_start >= self.end_date or train_end >= test_end:
                break

            # 1. Select raw test indices
            test_indices: List[int] = []
            for i in range(n_samples):
                e = entries[i]
                if test_start <= e <= test_end:
                    test_indices.append(i)

            if not test_indices:
                fold_idx += 1
                continue

            actual_test_start = min(entries[i] for i in test_indices)
            actual_test_end = max(entries[i] for i in test_indices)

            # 2. Select raw train indices and apply PURGING & EMBARGO
            train_indices: List[int] = []
            for i in range(n_samples):
                e = entries[i]
                x = exits[i]

                # Pre-test training candidate
                if train_start <= e <= train_end:
                    # PURGING: If the trade horizon spills into the test period, drop it!
                    if x >= actual_test_start:
                        continue
                    train_indices.append(i)
                # Post-test training candidate (if applicable)
                elif e > test_end:
                    # EMBARGO: If trade falls within embargo window after test, drop it!
                    if self.is_in_embargo(e, actual_test_end):
                        continue
                    train_indices.append(i)

            if train_indices and test_indices:
                yield np.array(train_indices, dtype=np.int64), np.array(test_indices, dtype=np.int64)

            fold_idx += 1
