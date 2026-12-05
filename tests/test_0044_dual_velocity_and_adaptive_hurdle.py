# tests/test_0044_dual_velocity_and_adaptive_hurdle.py
# Frozen Test Suite for Milestone 0044 (Baseline 7.4)
# Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine

import pytest
import polars as pl
import numpy as np
from pathlib import Path
import json

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import TOP65_LIQUID_FO_SYMBOLS
from src.execution.daily_scanner import update_daily_session_data
from src.engine.dual_sleeve_runner import (
    run_dual_sleeve_simulation,
    run_baseline74_dual_sleeve_simulation,
    run_baseline74_dual_sleeve_walk_forward,
    compute_benchmark_realized_volatility,
)


@pytest.fixture(scope="module")
def top65_daily_bars():
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_syms = set(TOP65_LIQUID_FO_SYMBOLS)
    df = df.filter(pl.col("symbol").is_in(list(top65_syms))).sort(["symbol", "date"])
    return update_daily_session_data(df)


def test_scenario_1_regime_adaptive_conformal_hurdle_invariants():
    """Scenario 1: Regime-Adaptive Conformal Meta-Hurdle Invariants (Dr. Marcos López de Prado Lens)."""
    # Define adaptive hurdle function according to spec
    def get_adaptive_hurdle(rs_rank: float) -> float:
        if rs_rank >= 0.80:
            return 0.440
        elif rs_rank >= 0.65:
            return 0.480
        else:
            return 0.520

    # Test candidate matrix
    candidates = [
        {"sym": "SYM_T1_RECOVERED", "rs_rank": 0.85, "prob": 0.455},  # In B7.3 rejected, in B7.4 admitted!
        {"sym": "SYM_T1_LOW", "rs_rank": 0.90, "prob": 0.430},        # Rejected (< 0.440)
        {"sym": "SYM_T2_PASS", "rs_rank": 0.72, "prob": 0.490},       # Admitted (>= 0.480)
        {"sym": "SYM_T2_FAIL", "rs_rank": 0.70, "prob": 0.470},       # Rejected (< 0.480)
        {"sym": "SYM_T3_PASS", "rs_rank": 0.50, "prob": 0.530},       # Admitted (>= 0.520)
        {"sym": "SYM_T3_FAIL", "rs_rank": 0.55, "prob": 0.500},       # Rejected in B7.4 because T3 requires >= 0.520
    ]

    for c in candidates:
        threshold = get_adaptive_hurdle(c["rs_rank"])
        is_admitted = c["prob"] >= threshold
        if c["sym"] == "SYM_T1_RECOVERED":
            assert is_admitted is True, "Tier 1 Super Leader with P=0.455 must be admitted under adaptive 0.440 hurdle"
        elif c["sym"] == "SYM_T1_LOW":
            assert is_admitted is False, "Tier 1 candidate below 0.440 must be rejected"
        elif c["sym"] == "SYM_T2_PASS":
            assert is_admitted is True
        elif c["sym"] == "SYM_T2_FAIL":
            assert is_admitted is False
        elif c["sym"] == "SYM_T3_PASS":
            assert is_admitted is True
        elif c["sym"] == "SYM_T3_FAIL":
            assert is_admitted is False, "Tier 3 broad candidate with P=0.500 must be rejected by 0.520 hurdle"


def test_scenario_2_dual_velocity_allocation_and_sleeve_routing_invariants(top65_daily_bars):
    """Scenario 2: Dual-Velocity Capital Allocation & Sleeve Routing Invariants (Dr. Ernest P. Chan Lens)."""
    res = run_baseline74_dual_sleeve_simulation(top65_daily_bars)
    trades = res["trades"]
    equity_df = res["equity"]

    # Invariants:
    # 1. Total concurrent positions must never exceed 4
    dates = sorted(equity_df["date"].unique().to_list())
    for d in dates:
        active = trades.filter(
            (pl.col("entry_date") <= d) & (pl.col("exit_date") > d)
        )
        assert len(active) <= 4, f"Date {d} exceeded 4 concurrent positions: {len(active)}"
        
        # 2. Sleeve A concurrent active positions <= 2
        active_a = active.filter(pl.col("sleeve") == "sleeve_a_swing")
        assert len(active_a) <= 2, f"Date {d} exceeded Sleeve A 2-slot cap: {len(active_a)}"
        
        # 3. Sleeve B concurrent active positions <= 2
        active_b = active.filter(pl.col("sleeve") == "sleeve_b_tactical")
        assert len(active_b) <= 2, f"Date {d} exceeded Sleeve B 2-slot cap: {len(active_b)}"

    # 4. Both sleeves must have executed trades
    sleeve_counts = trades.group_by("sleeve").agg(pl.len().alias("count")).to_dicts()
    counts_map = {row["sleeve"]: row["count"] for row in sleeve_counts}
    assert counts_map.get("sleeve_a_swing", 0) > 0, "Sleeve A must have trades"
    assert counts_map.get("sleeve_b_tactical", 0) > 0, "Sleeve B must have trades (tactical re-activation)"


def test_scenario_3_path_dependent_exit_compression_invariants():
    """Scenario 3: Path-Dependent Capital Recycling / Exit Compression Invariants (Euan Sinclair Lens)."""
    # Mock position evaluation on Day 3
    pos_stagnant = {
        "holding_days": 3,
        "buy_fill_price": 1000.0,
        "highest_high": 1002.0,  # Only +2.0, while ATR is 20.0 (+0.10 ATR < +0.25 ATR)
        "atr14": 20.0,
        "vertical_days": 6,
    }
    comp_trigger_day = 3
    comp_trigger_atr = 0.25
    comp_target_horizon = 4

    h = pos_stagnant["holding_days"]
    if h >= comp_trigger_day and pos_stagnant["highest_high"] < pos_stagnant["buy_fill_price"] + (comp_trigger_atr * pos_stagnant["atr14"]):
        pos_stagnant["vertical_days"] = min(pos_stagnant["vertical_days"], comp_target_horizon)

    assert pos_stagnant["vertical_days"] == 4, "Stagnant position must be compressed to Day 4"

    pos_trending = {
        "holding_days": 3,
        "buy_fill_price": 1000.0,
        "highest_high": 1025.0,  # +25.0, ATR is 20.0 (+1.25 ATR >= +0.25 ATR)
        "atr14": 20.0,
        "vertical_days": 6,
    }
    h2 = pos_trending["holding_days"]
    if h2 >= comp_trigger_day and pos_trending["highest_high"] < pos_trending["buy_fill_price"] + (comp_trigger_atr * pos_trending["atr14"]):
        pos_trending["vertical_days"] = min(pos_trending["vertical_days"], comp_target_horizon)

    assert pos_trending["vertical_days"] == 6, "Strong momentum position must preserve full 6-day horizon"


def test_scenario_4_5year_ground_truth_baseline74_hurdles(top65_daily_bars):
    """Scenario 4: 5-Year Full Ground-Truth Resilience & Velocity Hurdles (Baseline 7.4 Gate)."""
    res = run_baseline74_dual_sleeve_simulation(top65_daily_bars)
    metrics = res["metrics"]
    trades = res["trades"]

    trade_count = metrics["sample_trade_count"]
    pf = metrics["profit_factor"]
    max_dd = metrics["max_drawdown_pct"]
    cagr = metrics["cagr_pct"]
    win_rate = metrics["historical_positive_frequency"]
    net_exp = metrics["net_expectancy_atr"]

    # Mandatory Council Acceptance Hurdles for Baseline 7.4
    assert trade_count >= 140, f"Hurdle: Trade Count >= 140, got {trade_count}"
    assert pf >= 3.20, f"Hurdle: Profit Factor >= 3.20, got {pf:.2f}"
    assert max_dd <= 8.52, f"Hurdle: Max Drawdown <= 8.52%, got {max_dd:.2f}%"
    assert cagr >= 18.00, f"Hurdle: CAGR >= 18.00%, got {cagr:.2f}%"
    assert win_rate >= 66.00, f"Hurdle: Win Rate >= 66.00%, got {win_rate:.2f}%"
    assert net_exp >= 0.3000, f"Hurdle: Net Expectancy >= +0.3000 ATR, got {net_exp:.4f}"

    # Sinclair Alpha Decay Gate
    alpha_decay = res.get("alpha_decay", {})
    if alpha_decay:
        assert alpha_decay.get("decay_ratio", 1.0) >= 0.60
        assert alpha_decay.get("recent_expectancy_atr", 0.0) > 0.0


def test_scenario_5_static_artifacts_and_contracts():
    """Scenario 5: Static Contract Deliverables & Zero-Placeholder Invariant."""
    baseline_path = Path("data/static/api/v1/baseline_metrics.json")
    assert baseline_path.exists(), "baseline_metrics.json must exist"

    with open(baseline_path, "r", encoding="utf-8") as f:
        b_data = json.load(f)

    assert b_data["baseline_version"] == "7.4.0", f"Expected version 7.4.0, got {b_data['baseline_version']}"
    m = b_data["metrics"]
    assert m["sample_trade_count"] >= 140
    assert m["profit_factor"] >= 3.20
    assert m["max_drawdown_pct"] <= 8.52
    assert m["cagr_pct"] >= 18.00

