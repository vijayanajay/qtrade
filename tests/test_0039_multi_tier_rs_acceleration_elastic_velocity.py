# tests/test_0039_multi_tier_rs_acceleration_elastic_velocity.py
# Frozen Test Implementation: Milestone 0039 (Baseline 7.2)
# Multi-Tier RS Leader Dip Engine, Acceleration Profit Ratchet & 3-Slot Elastic Velocity

import pytest
import polars as pl
import numpy as np

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import TOP65_LIQUID_FO_SYMBOLS
from src.execution.daily_scanner import update_daily_session_data
from src.engine.signals import generate_pullback_signals
from src.engine.dual_sleeve_runner import (
    run_dual_sleeve_simulation,
    compute_benchmark_realized_volatility,
    compute_convex_conviction_scalar,
)
from src.engine.benchmark_runner import get_or_train_pullback_meta_model


@pytest.fixture(scope="module")
def top65_daily_bars():
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_syms = set(TOP65_LIQUID_FO_SYMBOLS)
    df = df.filter(pl.col("symbol").is_in(list(top65_syms))).sort(["symbol", "date"])
    return update_daily_session_data(df)


def test_scenario_1_multi_tier_rs_pullback_signals():
    """Scenario 1: Multi-Tier Relative Strength Pullback Invariants (Dr. Ernest P. Chan Lens)."""
    # Create synthetic daily bars testing the three tiers
    mock_df = pl.DataFrame({
        "symbol": ["SUPER_LEADER", "LEADER", "BROAD", "WEAK_TREND", "NOT_OVERSOLD"],
        "close": [98.0, 98.0, 98.0, 98.0, 99.0],
        "open": [95.0, 95.0, 95.0, 95.0, 95.0],
        "high": [100.0, 100.0, 100.0, 100.0, 100.0],
        "low": [94.0, 94.0, 94.0, 94.0, 94.0],
        "ema50": [90.0, 90.0, 90.0, 105.0, 90.0],  # WEAK_TREND fails (close < ema50)
        "sma20": [100.0, 100.0, 100.0, 100.0, 100.0],  # All < sma20
        "rsi3": [47.0, 43.0, 39.0, 35.0, 52.0],  # T1 <= 48, T2 <= 44, Broad <= 40
        "rank_rs_63": [0.85, 0.70, 0.50, 0.50, 0.85],
        "delivery_ratio": [1.09, 1.12, 1.15, 1.20, 1.20],  # T1 > 1.08, T2 > 1.10, Broad > 1.10
    })

    signals = generate_pullback_signals(
        mock_df,
        rsi_threshold=40.0,
        delivery_ratio_threshold=1.10,
        min_range_loc=0.40,
        use_multi_tier_rs=True,
        tier1_rs=0.80,
        tier1_rsi=48.0,
        tier1_deliv=1.08,
        tier2_rs=0.65,
        tier2_rsi=44.0,
        tier2_deliv=1.10,
    )

    sig_symbols = signals["symbol"].to_list()
    assert "SUPER_LEADER" in sig_symbols, "Tier 1 Decile 10 leader (RSI 47, deliv 1.09) must trigger"
    assert "LEADER" in sig_symbols, "Tier 2 Leader (RSI 43, deliv 1.12) must trigger"
    assert "BROAD" in sig_symbols, "Tier 3 Broad stock (RSI 39, deliv 1.15) must trigger"
    assert "WEAK_TREND" not in sig_symbols, "Stock below EMA50 must be filtered"
    assert "NOT_OVERSOLD" not in sig_symbols, "Stock with RSI 52 > 48 must be filtered"


def test_scenario_2_acceleration_profit_ratchet_simulation(top65_daily_bars):
    """Scenario 2: Dynamic Acceleration Profit-Lock Ratchet Invariants (Euan Sinclair Lens)."""
    # Run Baseline 7.2 configuration with acceleration ratchet enabled
    res = run_dual_sleeve_simulation(
        top65_daily_bars,
        sleeve_a_slots=3,
        sleeve_b_slots=0,
        sleeve_a_cap_pct=0.40,
        sleeve_a_risk_pct=0.022,
        sleeve_a_prob_cutoff=0.500,
        sleeve_a_target=3.00,
        sleeve_a_horizon=6,
        use_exit_compression=True,
        comp_trigger_day=4,
        comp_trigger_atr=0.50,
        comp_target_horizon=5,
        use_elastic_cap=True,
        use_solo_elastic_allocation=True,
        solo_cap_pct=0.62,
        solo_risk_pct=0.031,
        use_opportunistic_cash_fill=True,
        min_fill_cash_pct=0.06,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        use_multi_tier_rs=True,
        tier1_rs=0.80,
        tier1_rsi=48.0,
        tier1_deliv=1.08,
        tier2_rs=0.65,
        tier2_rsi=44.0,
        tier2_deliv=1.10,
        broad_rsi=40.0,
        use_acceleration_ratchet=True,
        accel_trigger_atr=2.00,
        accel_trail_atr=0.50,
        accel_min_profit_pct=1.010,
    )

    trades = res["trades"]
    assert len(trades) >= 110, f"Expected >= 110 trades, got {len(trades)}"

    # Check for ratcheted trades that protected profit
    ratcheted_trades = trades.filter(pl.col("is_ratcheted") == True)
    assert len(ratcheted_trades) > 0, "Must have active ratcheted trades"

    # Verify that ratcheted trades that exited have a high win rate (locking gains)
    pos_ratcheted = ratcheted_trades.filter(pl.col("net_pnl") > 0)
    win_rate_ratcheted = len(pos_ratcheted) / len(ratcheted_trades)
    assert win_rate_ratcheted >= 0.85, f"Ratcheted trades must lock profit (got win rate {win_rate_ratcheted:.2%})"


def test_scenario_3_and_4_full_5year_ground_truth_baseline72(top65_daily_bars):
    """Scenario 3 & 4: 5-Year Full Ground-Truth Resilience & Velocity Hurdles (Baseline 7.2)."""
    res = run_dual_sleeve_simulation(
        top65_daily_bars,
        sleeve_a_slots=3,
        sleeve_b_slots=0,
        sleeve_a_cap_pct=0.40,
        sleeve_a_risk_pct=0.022,
        sleeve_a_prob_cutoff=0.500,
        sleeve_a_target=3.00,
        sleeve_a_horizon=6,
        use_exit_compression=True,
        comp_trigger_day=4,
        comp_trigger_atr=0.50,
        comp_target_horizon=5,
        use_elastic_cap=True,
        use_solo_elastic_allocation=True,
        solo_cap_pct=0.62,
        solo_risk_pct=0.031,
        use_opportunistic_cash_fill=True,
        min_fill_cash_pct=0.06,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        use_multi_tier_rs=True,
        tier1_rs=0.80,
        tier1_rsi=48.0,
        tier1_deliv=1.08,
        tier2_rs=0.65,
        tier2_rsi=44.0,
        tier2_deliv=1.10,
        broad_rsi=40.0,
        use_acceleration_ratchet=True,
        accel_trigger_atr=2.00,
        accel_trail_atr=0.50,
        accel_min_profit_pct=1.010,
    )

    metrics = res["metrics"]
    trades = res["trades"]
    cagr = metrics["cagr_pct"]
    max_dd = metrics["max_drawdown_pct"]
    pf = metrics["profit_factor"]
    win_rate = metrics["historical_positive_frequency"]
    calmar = metrics["calmar_ratio"]
    trade_count = metrics["sample_trade_count"]
    net_exp = metrics["net_expectancy_atr"]

    # Quantitative Council Hurdles:
    assert trade_count >= 110, f"Hurdle: Trade Count >= 110, got {trade_count}"
    assert cagr >= 18.00, f"Hurdle: CAGR >= 18.00%, got {cagr:.2f}%"
    assert max_dd <= 9.00, f"Hurdle: Max Drawdown <= 9.00%, got {max_dd:.2f}%"
    assert pf >= 3.40, f"Hurdle: Profit Factor >= 3.40, got {pf:.2f}"
    assert win_rate >= 70.00, f"Hurdle: Win Rate >= 70.00%, got {win_rate:.2f}%"
    assert calmar >= 2.00, f"Hurdle: Calmar Ratio >= 2.00, got {calmar:.2f}"
    assert net_exp >= 0.4000, f"Hurdle: Net Expectancy >= +0.4000 ATR, got {net_exp:.4f}"

    # Alpha decay metrics check
    alpha_decay = res.get("alpha_decay", {})
    if alpha_decay:
        assert alpha_decay.get("decay_ratio", 1.0) >= 0.60
        assert alpha_decay.get("recent_expectancy_atr", 0.0) > 0.0


def test_scenario_5_static_artifacts_and_contracts():
    """Scenario 5: Static Contract Deliverables & Zero-Placeholder Invariant."""
    import json
    from pathlib import Path

    baseline_path = Path("data/static/api/v1/baseline_metrics.json")
    trades_path = Path("data/static/api/v1/historical_trades.json")
    equity_path = Path("data/static/api/v1/equity_curve.json")
    scorecard_path = Path("data/static/api/v1/experiments_scorecard.json")

    assert baseline_path.exists(), "baseline_metrics.json must exist"
    assert trades_path.exists(), "historical_trades.json must exist"
    assert equity_path.exists(), "equity_curve.json must exist"
    assert scorecard_path.exists(), "experiments_scorecard.json must exist"

    with open(baseline_path, "r", encoding="utf-8") as f:
        b_data = json.load(f)
    assert b_data["baseline_version"] == "7.2.0"
    m = b_data["metrics"]
    assert m["cagr_pct"] >= 18.00
    assert m["max_drawdown_pct"] <= 9.00
    assert m["profit_factor"] >= 3.40
    assert m["sample_trade_count"] >= 110

    with open(trades_path, "r", encoding="utf-8") as f:
        t_data = json.load(f)
    assert t_data["total_count"] >= 110

    with open(equity_path, "r", encoding="utf-8") as f:
        e_data = json.load(f)
    assert e_data["point_count"] > 1000

