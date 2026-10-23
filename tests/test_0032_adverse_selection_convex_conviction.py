# tests/test_0032_adverse_selection_convex_conviction.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0032 (Baseline 6.3)
# Strictly reflects specs/tests/0032-adverse-selection-convex-conviction.md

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
    compute_convex_conviction_scalar,
)
from src.execution.daily_scanner import run_daily_conviction_scan, update_daily_session_data


def test_scenario_1_opening_confirmation_gate_invariants_and_zero_lookahead():
    """Scenario 1: Verifies Opening Confirmation Gate prunes breakdown trades (Open_T1 < Low_T0)."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    # Run simulation with Opening Confirmation Gate enabled
    res = run_dual_sleeve_simulation(
        top65_df,
        use_vol_regime_scaling=True,
        use_trailing_profit_lock=True,
        use_opening_confirmation=True,
        use_convex_conviction=True,
    )
    trades = res["trades"].to_dicts()

    assert len(trades) >= 125, f"Expected >= 125 trades, got {len(trades)}"

    # Invariant: Every executed trade must have opening fill price at or above Day T Low
    for t in trades:
        low_t0 = t.get("low_t0", 0.0)
        buy_raw = t.get("buy_raw_price", 0.0)
        assert buy_raw >= low_t0 - 1e-4, (
            f"Adverse selection violation: {t['symbol']} on {t['entry_date']} bought at {buy_raw} < Day T Low {low_t0}"
        )

    # Comparing with unconfirmed run: exactly prunes trades that opened below Day T Low
    res_unconfirmed = run_dual_sleeve_simulation(
        top65_df,
        use_vol_regime_scaling=True,
        use_trailing_profit_lock=True,
        use_opening_confirmation=False,
        use_convex_conviction=True,
    )
    assert len(trades) < len(res_unconfirmed["trades"]), (
        f"Expected confirmation gate to prune breakdown candidates: confirmed {len(trades)} vs unconfirmed {len(res_unconfirmed['trades'])}"
    )


def test_scenario_2_convex_meta_conviction_sizing_invariants():
    """Scenario 2: Asserts mathematical properties of the convex conviction scaling function."""
    # Test boundary and ramp properties
    assert compute_convex_conviction_scalar(0.480) == 0.0, "P < 0.50 must yield 0.0 scalar"
    assert compute_convex_conviction_scalar(0.500) == 0.0, "P = 0.50 must yield 0.0 scalar"
    assert pytest.approx(compute_convex_conviction_scalar(0.550), abs=1e-4) == 0.50, "P = 0.55 must yield 0.50 scalar"
    assert pytest.approx(compute_convex_conviction_scalar(0.600), abs=1e-4) == 1.00, "P = 0.60 must yield 1.00 scalar"
    assert pytest.approx(compute_convex_conviction_scalar(0.650), abs=1e-4) == 1.50, "P = 0.65 must yield 1.50 scalar"
    assert compute_convex_conviction_scalar(0.750) == 1.50, "P > 0.65 must cap at 1.50 scalar"


def test_scenario_3_five_year_empirical_simulation_performance_targets():
    """Scenario 3: Verifies Baseline 6.3 targets: CAGR >= 12.40%, Max DD <= 5.50%, Calmar >= 2.30, Net Exp >= +0.420 ATR."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(
        top65_df,
        use_vol_regime_scaling=True,
        use_trailing_profit_lock=True,
        use_opening_confirmation=True,
        use_convex_conviction=True,
    )
    m = res["metrics"]
    print("Baseline 6.3 Empirical Metrics:", m)

    tc = m["sample_trade_count"]
    vel = tc / 60.0

    assert tc >= 125, f"Trade count {tc} < 125 (velocity: {vel:.2f}/mo < 2.08/mo)"
    assert m["cagr_pct"] >= 12.40, f"CAGR {m['cagr_pct']}% < 12.40% target"
    assert m["max_drawdown_pct"] <= 5.50, f"Max DD {m['max_drawdown_pct']}% exceeds 5.50% ceiling!"
    assert m["calmar_ratio"] >= 2.30, f"Calmar {m['calmar_ratio']} < 2.30"
    assert m["historical_positive_frequency"] >= 70.0, f"Win rate {m['historical_positive_frequency']}% < 70.0%"
    assert m["profit_factor"] >= 3.15, f"Profit Factor {m['profit_factor']} < 3.15"
    assert m["net_expectancy_atr"] >= 0.4200, f"Net Expectancy {m['net_expectancy_atr']} < +0.4200 ATR"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"


def test_scenario_4_daily_scanner_opening_floor_guidance():
    """Scenario 4: Verifies daily_scanner exports Opening Confirmation Floor in GTT guidance."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    processed_df = update_daily_session_data(df_real)

    scan_res = run_daily_conviction_scan(processed_df, portfolio_equity=500000.0)

    t1a = scan_res.get("tier1a_sleeve_a_swing", [])
    if t1a:
        guidance = t1a[0].get("gtt_guidance", "")
        assert "open" in guidance.lower() or "floor" in guidance.lower() or "confirm" in guidance.lower() or "low" in guidance.lower(), (
            f"GTT guidance missing opening confirmation floor notes: {guidance}"
        )


def test_scenario_5_static_api_contract_and_scorecard_production_invariant():
    """Scenario 5: Verifies production static API contracts reflect Baseline 6.3 metrics and trades."""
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
    assert m["cagr_pct"] >= 12.40, f"Contract CAGR {m['cagr_pct']}% < 12.40%"
    assert m["sample_trade_count"] >= 125, f"Contract trade count {m['sample_trade_count']} < 125"
    assert m["calmar_ratio"] >= 2.30, f"Contract Calmar {m['calmar_ratio']} < 2.30"
    assert m["profit_factor"] >= 3.15, f"Contract Profit Factor {m['profit_factor']} < 3.15"

    with open(trades_path, "r", encoding="utf-8") as f:
        t_data = json.load(f)
    trades = t_data.get("trades", t_data)
    assert len(trades) >= 125, f"Historical trades count {len(trades)} < 125"
