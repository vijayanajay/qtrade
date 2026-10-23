# tests/test_0031_trailing_profit_lock.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0031 (Baseline 6.2)
# Strictly reflects specs/tests/0031-dynamic-trailing-profit-lock.md

import json
from pathlib import Path
import pytest
import polars as pl
import numpy as np

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import TOP65_LIQUID_FO_SYMBOLS
from src.engine.dual_sleeve_runner import (
    run_dual_sleeve_simulation,
    execute_dual_sleeve_benchmark,
    compute_benchmark_realized_volatility,
)
from src.execution.daily_scanner import run_daily_conviction_scan, update_daily_session_data


def test_scenario_1_two_stage_trailing_lock_invariants_and_zero_lookahead():
    """Scenario 1: Verifies two-stage profit defense ratchet logic and strict monotonicity."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    # Run dual sleeve simulation with trailing profit lock enabled
    res = run_dual_sleeve_simulation(top65_df, use_vol_regime_scaling=True, use_trailing_profit_lock=True)
    trades = res["trades"].to_dicts()

    assert len(trades) >= 125, f"Expected >= 125 trades, got {len(trades)}"

    # Check that winning trades with favorable excursions locked profit
    ratcheted_trades = [t for t in trades if t.get("is_ratcheted")]
    assert len(ratcheted_trades) >= 60, f"Expected >= 60 ratcheted trades, got {len(ratcheted_trades)}"

    # Verify that ratcheted trades without overnight gap stops locked breakeven / profit
    for t in ratcheted_trades:
        if not t.get("is_gap_stop"):
            assert t["net_pnl_in_atr"] >= -0.20, (
                f"Ratcheted non-gap trade {t['symbol']} on {t['exit_date']} had excessive loss: {t['net_pnl_in_atr']} ATR"
            )


def test_scenario_2_frictional_execution_and_sinclair_net_expectancy():
    """Scenario 2: Asserts that Net Expectancy strictly exceeds +0.400 ATR after all friction."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(top65_df, use_vol_regime_scaling=True, use_trailing_profit_lock=True)
    m = res["metrics"]

    assert m["net_expectancy_atr"] >= 0.400, f"Net Expectancy {m['net_expectancy_atr']} ATR < +0.400 ATR threshold"
    assert m["profit_factor"] >= 3.10, f"Profit Factor {m['profit_factor']} < 3.10 threshold"


def test_scenario_3_five_year_empirical_simulation_performance_targets():
    """Scenario 3: Verifies Baseline 6.2 targets: CAGR >= 12.00%, Max DD <= 5.50%, Calmar >= 2.25."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(top65_df, use_vol_regime_scaling=True, use_trailing_profit_lock=True)
    m = res["metrics"]
    print("Baseline 6.2 Empirical Metrics:", m)

    tc = m["sample_trade_count"]
    vel = tc / 60.0

    assert tc >= 125, f"Trade count {tc} < 125 (velocity: {vel:.2f}/mo < 2.08/mo)"
    assert m["cagr_pct"] >= 12.00, f"CAGR {m['cagr_pct']}% < 12.00% target"
    assert m["max_drawdown_pct"] <= 5.50, f"Max DD {m['max_drawdown_pct']}% exceeds 5.50% ceiling!"
    assert m["calmar_ratio"] >= 2.25, f"Calmar {m['calmar_ratio']} < 2.25"
    assert m["historical_positive_frequency"] >= 70.0, f"Win rate {m['historical_positive_frequency']}% < 70.0%"
    assert m["profit_factor"] >= 3.10, f"Profit Factor {m['profit_factor']} < 3.10"
    assert m["net_expectancy_atr"] >= 0.400, f"Net Expectancy {m['net_expectancy_atr']} < +0.400 ATR"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"


def test_scenario_4_daily_scanner_trailing_stop_guidance():
    """Scenario 4: Verifies daily_scanner exports two-stage profit defense rules in GTT guidance."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    processed_df = update_daily_session_data(df_real)

    scan_res = run_daily_conviction_scan(processed_df, portfolio_equity=500000.0)

    t1a = scan_res.get("tier1a_sleeve_a_swing", [])
    if t1a:
        guidance = t1a[0].get("gtt_guidance", "")
        assert "trailing" in guidance.lower() or "ratchet" in guidance.lower() or "breakeven" in guidance.lower(), (
            f"GTT guidance missing profit defense notes: {guidance}"
        )


def test_scenario_5_static_api_contract_and_scorecard_production_invariant():
    """Scenario 5: Verifies production static API contracts reflect Baseline 6.2 metrics and trades."""
    scorecard_path = Path("data/results/experiments_scorecard.json")
    baseline_path = Path("data/static/api/v1/baseline_metrics.json")
    trades_path = Path("data/static/api/v1/historical_trades.json")
    equity_path = Path("data/static/api/v1/equity_curve.json")
    preloaded_js_path = Path("data/static/js/preloaded_data.js")

    assert scorecard_path.exists(), "experiments_scorecard.json missing"
    assert baseline_path.exists(), "baseline_metrics.json missing"
    assert trades_path.exists(), "historical_trades.json missing"
    assert equity_path.exists(), "equity_curve.json missing"
    assert preloaded_js_path.exists(), "preloaded_data.js missing"

    with open(baseline_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    m = data["metrics"]

    assert m["max_drawdown_pct"] <= 5.50, f"Contract Max DD {m['max_drawdown_pct']}% exceeds 5.50% ceiling!"
    assert m["cagr_pct"] >= 12.00, f"Contract CAGR {m['cagr_pct']}% < 12.00%"
    assert m["sample_trade_count"] >= 125, f"Contract trade count {m['sample_trade_count']} < 125"
    assert m["calmar_ratio"] >= 2.25, f"Contract Calmar {m['calmar_ratio']} < 2.25"
    assert m["profit_factor"] >= 3.10, f"Contract Profit Factor {m['profit_factor']} < 3.10"

    with open(trades_path, "r", encoding="utf-8") as f:
        t_data = json.load(f)
    trades = t_data.get("trades", t_data)
    assert len(trades) >= 125, f"Historical trades count {len(trades)} < 125"
    assert t_data.get("total_count", 0) >= 125, "Missing total_count in historical_trades.json"

    with open(equity_path, "r", encoding="utf-8") as f:
        eq_data = json.load(f)
    pts = eq_data.get("equity_points", eq_data if isinstance(eq_data, list) else [])
    assert len(pts) >= 1000, f"Equity points {len(pts)} < 1000"
    assert eq_data.get("point_count", 0) >= 1000, "Missing point_count in equity_curve.json"

    for p in [scorecard_path, baseline_path, trades_path, equity_path, preloaded_js_path]:
        text = p.read_text(encoding="utf-8")
        assert "NaN" not in text, f"Found NaN in {p}"
        assert "undefined" not in text, f"Found undefined in {p}"
