# tests/test_purged_walk_forward.py
# Frozen Golden Eval & Test Suite for Milestone 3: Purged Walk-Forward Cross-Validation & Sample Uniqueness Engine
# Strictly reflecting specs/tests/0003-purged-walk-forward-harness.md

import datetime
import math
import numpy as np
import polars as pl
import pytest

from src.engine.cv import PurgedWalkForwardCV
from src.engine.uniqueness import compute_sample_uniqueness


# =====================================================================
# Scenario 1: Purged Walk-Forward Rolling Folds
# =====================================================================
def test_purged_walk_forward_rolling_folds():
    """Generates rolling walk-forward folds over 2021-10-01 to 2026-09-30 (5 years).

    3-year rolling train, 1-year test, step 1 year -> exactly 2 folds.
    """
    # Create daily trade entries spanning 2021-10-01 to 2026-09-30
    start_d = datetime.date(2021, 10, 1)
    end_d = datetime.date(2026, 9, 30)
    total_days = (end_d - start_d).days

    entry_dates = [start_d + datetime.timedelta(days=i) for i in range(0, total_days, 5)]
    exit_dates = [d + datetime.timedelta(days=2) for d in entry_dates]

    df = pl.DataFrame({
        "trade_id": list(range(len(entry_dates))),
        "entry_date": entry_dates,
        "exit_date": exit_dates,
    })

    cv = PurgedWalkForwardCV(
        train_years=3,
        test_years=1,
        step_years=1,
        embargo_days=5,
        start_date="2021-10-01",
        end_date="2026-09-30",
    )

    splits = list(cv.split(df))
    assert len(splits) == 2, f"Expected exactly 2 walk-forward folds, got {len(splits)}"

    # Fold 1: Train ~2021-10 to 2024-09, Test ~2024-10 to 2025-09
    train_idx_1, test_idx_1 = splits[0]
    assert len(train_idx_1) > 0
    assert len(test_idx_1) > 0
    assert isinstance(train_idx_1, np.ndarray)
    assert isinstance(test_idx_1, np.ndarray)

    # Disjoint indices check
    overlap_1 = set(train_idx_1).intersection(set(test_idx_1))
    assert len(overlap_1) == 0, "Train and test indices must be strictly disjoint"

    # Verify Fold 1 test dates are within 2024-10-01 and 2025-09-30
    test_1_dates = df.filter(pl.col("trade_id").is_in(test_idx_1.tolist()))["entry_date"].to_list()
    assert min(test_1_dates) >= datetime.date(2024, 10, 1)
    assert max(test_1_dates) <= datetime.date(2025, 9, 30)

    # Fold 2: Train ~2022-10 to 2025-09, Test ~2025-10 to 2026-09
    train_idx_2, test_idx_2 = splits[1]
    assert len(train_idx_2) > 0
    assert len(test_idx_2) > 0
    overlap_2 = set(train_idx_2).intersection(set(test_idx_2))
    assert len(overlap_2) == 0

    test_2_dates = df.filter(pl.col("trade_id").is_in(test_idx_2.tolist()))["entry_date"].to_list()
    assert min(test_2_dates) >= datetime.date(2025, 10, 1)
    assert max(test_2_dates) <= datetime.date(2026, 9, 30)


# =====================================================================
# Scenario 2: Zero Information Leakage & Forward-Label Purging
# =====================================================================
def test_zero_information_leakage_and_boundary_purging():
    """Dr. Marcos López de Prado Lens:

    Trade B entered on 2024-09-29 and exiting on 2024-10-02 spills 2 days into
    test period (starting 2024-10-01). It MUST be strictly purged from train set.
    """
    # Explicit 3 trades
    df = pl.DataFrame({
        "trade_id": [0, 1, 2],
        # Trade 0: Clean train (2024-09-20 to 2024-09-23)
        # Trade 1: Contaminated train (2024-09-29 to 2024-10-02 -> exit > 2024-10-01)
        # Trade 2: Test (2024-10-01 to 2024-10-04)
        "entry_date": [
            datetime.date(2024, 9, 20),
            datetime.date(2024, 9, 29),
            datetime.date(2024, 10, 1),
        ],
        "exit_date": [
            datetime.date(2024, 9, 23),
            datetime.date(2024, 10, 2),
            datetime.date(2024, 10, 4),
        ],
    })

    cv = PurgedWalkForwardCV(
        train_years=3,
        test_years=1,
        step_years=1,
        embargo_days=5,
        start_date="2021-10-01",
        end_date="2025-10-01",
    )

    splits = list(cv.split(df))
    assert len(splits) >= 1
    train_idx, test_idx = splits[0]

    # Trade 0 is clean -> MUST be in train
    assert 0 in train_idx, "Clean trade 0 must be in train set"

    # Trade 1 overlaps with test start -> MUST BE PURGED
    assert 1 not in train_idx, "Overlapping trade 1 MUST be purged from train set to prevent leakage"

    # Trade 2 is in test period -> MUST be in test
    assert 2 in test_idx, "Trade 2 must be in test set"

    # Strict anti-lookahead: no train trade has exit_date >= min(test entry_date)
    test_start = df.filter(pl.col("trade_id").is_in(test_idx.tolist()))["entry_date"].min()
    train_max_exit = df.filter(pl.col("trade_id").is_in(train_idx.tolist()))["exit_date"].max()
    assert train_max_exit < test_start, (
        f"Train max exit ({train_max_exit}) must precede test start ({test_start})"
    )


# =====================================================================
# Scenario 3: Post-Test Embargo Buffer Invariant
# =====================================================================
def test_post_test_embargo_buffer_invariant():
    """Euan Sinclair Lens:

    Any trade whose entry date is within embargo_days (5 days) after test period end
    must be strictly excluded from subsequent training sets.
    """
    df = pl.DataFrame({
        "trade_id": [0, 1, 2],
        # Trade 0 (in test): 2024-09-28 to 2024-09-30
        # Trade 1 (post-test within 5-day embargo): 2024-10-03 to 2024-10-05 (3 days after test end)
        # Trade 2 (post-test outside embargo): 2024-10-15 to 2024-10-17 (15 days after test end)
        "entry_date": [
            datetime.date(2024, 9, 28),
            datetime.date(2024, 10, 3),
            datetime.date(2024, 10, 15),
        ],
        "exit_date": [
            datetime.date(2024, 9, 30),
            datetime.date(2024, 10, 5),
            datetime.date(2024, 10, 17),
        ],
    })

    # Test cv split with a test window ending on 2024-09-30 and post-test training evaluation
    cv = PurgedWalkForwardCV(
        train_years=1,
        test_years=1,
        step_years=1,
        embargo_days=5,
        start_date="2023-10-01",
        end_date="2025-10-01",
    )

    is_embargoed_1 = cv.is_in_embargo(
        entry_date=datetime.date(2024, 10, 3),
        test_end_date=datetime.date(2024, 9, 30),
    )
    is_embargoed_2 = cv.is_in_embargo(
        entry_date=datetime.date(2024, 10, 15),
        test_end_date=datetime.date(2024, 9, 30),
    )

    assert is_embargoed_1 is True, "Trade 1 entered on 2024-10-03 must be embargoed (<= 5 days after 2024-09-30)"
    assert is_embargoed_2 is False, "Trade 2 entered on 2024-10-15 must not be embargoed (> 5 days)"


# =====================================================================
# Scenario 4: Sample Uniqueness Mathematical Precision (u_i)
# =====================================================================
def test_sample_uniqueness_mathematical_precision():
    """Dr. Marcos López de Prado Harmonic Uniqueness formula:

    u_i = 1/tau_i * sum_{t=t_{i,0}}^{t_{i,1}} (1 / c_t)
    Verifies u_1 = 2/3, u_2 = 2/3, u_3 = 1.0, and sum(w_i) == 3.0.
    """
    # Trade 1: 2023-01-01 to 2023-01-03 (3 days)
    # Trade 2: 2023-01-02 to 2023-01-04 (3 days)
    # Trade 3: 2023-01-06 to 2023-01-07 (2 days)
    df = pl.DataFrame({
        "trade_id": [1, 2, 3],
        "entry_date": [
            datetime.date(2023, 1, 1),
            datetime.date(2023, 1, 2),
            datetime.date(2023, 1, 6),
        ],
        "exit_date": [
            datetime.date(2023, 1, 3),
            datetime.date(2023, 1, 4),
            datetime.date(2023, 1, 7),
        ],
    })

    result = compute_sample_uniqueness(df)

    assert "uniqueness" in result.columns
    assert "sample_weight" in result.columns

    u1 = result.filter(pl.col("trade_id") == 1)["uniqueness"][0]
    u2 = result.filter(pl.col("trade_id") == 2)["uniqueness"][0]
    u3 = result.filter(pl.col("trade_id") == 3)["uniqueness"][0]

    # u_1 = 1/3 * (1/1 + 1/2 + 1/2) = 2/3 ≈ 0.666667
    assert math.isclose(u1, 2.0 / 3.0, abs_tol=1e-5), f"Expected u_1 ≈ 0.666667, got {u1}"
    # u_2 = 1/3 * (1/2 + 1/2 + 1/1) = 2/3 ≈ 0.666667
    assert math.isclose(u2, 2.0 / 3.0, abs_tol=1e-5), f"Expected u_2 ≈ 0.666667, got {u2}"
    # u_3 = 1/2 * (1/1 + 1/1) = 1.000000
    assert math.isclose(u3, 1.0, abs_tol=1e-5), f"Expected u_3 = 1.0, got {u3}"

    # Normalized sample weights sum exactly to N = 3
    weights = result["sample_weight"].to_list()
    assert math.isclose(sum(weights), 3.0, abs_tol=1e-5)

    # Solitary trade receives higher weight than concurrent trades
    w1, w2, w3 = weights[0], weights[1], weights[2]
    assert w3 > w1
    assert math.isclose(w1, w2, abs_tol=1e-5)


# =====================================================================
# Scenario 5: Perfect Collinearity Limit & Effective Sample Size (N_eff)
# =====================================================================
def test_perfect_collinearity_limit_and_effective_sample_size():
    """Dr. Marcos López de Prado Theorem:

    When 100 trades have 100% overlap, each trade has u_i = 0.0100,
    and N_eff = sum(u_i) = 1.0000 (100 simultaneous trades contain the info of 1 trade).
    When 100 trades are sequential, N_eff = 100.0.
    """
    # Case 5A: 100 sequential non-overlapping trades
    seq_entries = [datetime.date(2023, 1, 1) + datetime.timedelta(days=i * 5) for i in range(100)]
    seq_exits = [d + datetime.timedelta(days=2) for d in seq_entries]

    df_seq = pl.DataFrame({
        "trade_id": list(range(100)),
        "entry_date": seq_entries,
        "exit_date": seq_exits,
    })
    res_seq = compute_sample_uniqueness(df_seq)
    assert math.isclose(res_seq["uniqueness"].mean(), 1.0, abs_tol=1e-5)
    n_eff_seq = res_seq["uniqueness"].sum()
    assert math.isclose(n_eff_seq, 100.0, abs_tol=1e-5)

    # Case 5B: 100 completely concurrent trades (same entry and exit dates)
    entry_b = datetime.date(2023, 5, 1)
    exit_b = datetime.date(2023, 5, 3)

    df_collinear = pl.DataFrame({
        "trade_id": list(range(100)),
        "entry_date": [entry_b] * 100,
        "exit_date": [exit_b] * 100,
    })
    res_collinear = compute_sample_uniqueness(df_collinear)

    # Each trade has u_i = 1/100 = 0.0100
    for u in res_collinear["uniqueness"].to_list():
        assert math.isclose(u, 0.0100, abs_tol=1e-5)

    assert math.isclose(res_collinear["uniqueness"].mean(), 0.0100, abs_tol=1e-5)
    n_eff_collinear = res_collinear["uniqueness"].sum()
    assert math.isclose(n_eff_collinear, 1.0, abs_tol=1e-5), (
        f"100 collinear trades must have N_eff = 1.0, got {n_eff_collinear}"
    )
