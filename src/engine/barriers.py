# src/engine/barriers.py
# Kailash Nadh Radical Simplicity, Euan Sinclair Microstructure & Dr. Marcos López de Prado Triple Barrier Method
# Path-dependent multi-day Triple Barrier evaluation with conservative dual-touch and gap handling

from dataclasses import dataclass
from typing import Optional
import polars as pl

# ponytail: ceiling is daily bar high/low path checking, upgrade path is 75-minute candle intraday pathing


@dataclass(frozen=True)
class BarrierOutcome:
    """Outcome of the path-dependent Triple Barrier evaluation."""
    outcome_label: int  # +1 (Upper Barrier), -1 (Lower Barrier / Stop), 0 (Vertical Time Barrier)
    exit_fill_price: float
    holding_days: int
    is_gap_stop: bool
    exit_reason: str


def evaluate_triple_barrier(
    entry_fill_price: float,
    atr14: float,
    forward_bars: pl.DataFrame,
    upper_mult: float = 2.0,
    lower_mult: float = 1.0,
    vertical_days: int = 3,
    slippage_pct: float = 0.0010,
) -> BarrierOutcome:
    """Evaluates the path-dependent Triple Barrier across forward daily bars.
    
    In accordance with Euan Sinclair and Dr. Marcos López de Prado:
    - Upper Barrier (R+): entry + (upper_mult * atr14) -> y = +1
    - Lower Barrier (R-): entry - (lower_mult * atr14) -> y = -1
    - Vertical Horizon: close of Day T + vertical_days -> y = 0
    - Gap-Over Stop: If Day T+k opens below Lower Barrier, fill at Open with slippage.
    - Dual Touch Pessimism: If both barriers are touched on same day, assume stop hit (y = -1).
    """
    upper_barrier = entry_fill_price + (upper_mult * atr14)
    lower_barrier = entry_fill_price - (lower_mult * atr14)

    rows = forward_bars.iter_rows(named=True)
    day_count = 0

    for row in rows:
        day_count += 1
        open_price = float(row["open"])
        high_price = float(row["high"])
        low_price = float(row["low"])
        close_price = float(row["close"])

        # 1. Adverse overnight gap-down past stop (Day 2 onwards)
        if day_count >= 2 and open_price < lower_barrier:
            exit_fill = open_price * (1.0 - slippage_pct)
            return BarrierOutcome(
                outcome_label=-1,
                exit_fill_price=exit_fill,
                holding_days=day_count,
                is_gap_stop=True,
                exit_reason="gap_stop",
            )

        # 2. Intraday Dual Touch Ambiguity: Conservative Pessimistic Invariant (Euan Sinclair)
        has_touched_upper = high_price >= upper_barrier
        has_touched_lower = low_price <= lower_barrier

        if has_touched_upper and has_touched_lower:
            exit_fill = lower_barrier * (1.0 - slippage_pct)
            return BarrierOutcome(
                outcome_label=-1,
                exit_fill_price=exit_fill,
                holding_days=day_count,
                is_gap_stop=False,
                exit_reason="dual_touch_stop",
            )

        # 3. Clean Lower Barrier (Stop Loss) Hit
        if has_touched_lower:
            exit_fill = lower_barrier * (1.0 - slippage_pct)
            return BarrierOutcome(
                outcome_label=-1,
                exit_fill_price=exit_fill,
                holding_days=day_count,
                is_gap_stop=False,
                exit_reason="lower_barrier",
            )

        # 4. Clean Upper Barrier Hit
        if has_touched_upper:
            exit_fill = upper_barrier * (1.0 - slippage_pct)
            return BarrierOutcome(
                outcome_label=1,
                exit_fill_price=exit_fill,
                holding_days=day_count,
                is_gap_stop=False,
                exit_reason="upper_barrier",
            )

        # 5. Vertical Time Barrier Expiration
        if day_count == vertical_days:
            exit_fill = close_price * (1.0 - slippage_pct)
            return BarrierOutcome(
                outcome_label=0,
                exit_fill_price=exit_fill,
                holding_days=day_count,
                is_gap_stop=False,
                exit_reason="vertical_barrier",
            )

    # If forward bars ended before vertical_days, exit on last bar close
    last_close = float(forward_bars["close"][-1]) if len(forward_bars) > 0 else entry_fill_price
    exit_fill = last_close * (1.0 - slippage_pct)
    return BarrierOutcome(
        outcome_label=0,
        exit_fill_price=exit_fill,
        holding_days=day_count,
        is_gap_stop=False,
        exit_reason="vertical_barrier_truncated",
    )
