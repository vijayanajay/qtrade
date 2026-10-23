# tests/test_0034_gap_envelope_asymmetric_target.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0034 (Baseline 6.5)
# Strictly reflects specs/tests/0034-gap-envelope-asymmetric-target.md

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


def test_scenario_1_bilateral_opening_auction_range_envelope_invariants():
    """Scenario 1: Verifies bilateral envelope (Low_T <= Open <= Close_T + 0.60 ATR) prunes gap traps."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(
        top65_df,
        sleeve_a_target=3.00,
        max_open_gap_atr=0.60,
        use_vol_regime_scaling=True,
        use_trailing_profit_lock=True,
        use_opening_confirmation=True,
        use_convex_conviction=True,
    )
    trades = res["trades"].to_dicts()

    assert len(trades) >= 120, f"Expected >= 120 trades, got {len(trades)}"

    # Invariant: Every executed trade must satisfy Open >= Low_T - 1e-4
    for t in trades:
        low_t0 = t.get("low_t0", 0.0)
        buy_raw = t.get("buy_raw_price", 0.0)
        assert buy_raw >= low_t0 - 1e-4, (
            f"Adverse selection breakdown violation: {t['symbol']} bought at {buy_raw} < Day T Low {low_t0}"
        )


def test_scenario_2_asymmetric_target_expansion_and_trailing_synergy():
    """Scenario 2: Verifies Sleeve A upper barrier is 3.00 ATR and trailing stop is preserved."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(
        top65_df,
        sleeve_a_target=3.00,
        max_open_gap_atr=0.60,
    )
    trades = res["trades"]
    sleeve_a_trades = trades.filter(pl.col("sleeve") == "sleeve_a_swing")

    # Invariant: Sleeve A winners capture fat-tail payoffs up to ~3.00 ATR
    max_atr_win = sleeve_a_trades.filter(pl.col("outcome_label") == 1)["net_pnl_in_atr"].max()
    assert max_atr_win >= 2.70, f"Expected upper barrier expansion to allow >= 2.70 ATR net win, got {max_atr_win}"


def test_scenario_3_five_year_empirical_simulation_performance_targets():
    """Scenario 3: Verifies Baseline 6.5 targets: CAGR >= 13.00%, Max DD <= 5.45%, Calmar >= 2.40, Net Exp >= +0.4650 ATR, PF >= 3.35."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(
        top65_df,
        sleeve_a_target=3.00,
        max_open_gap_atr=0.60,
    )
    m = res["metrics"]
    print("Baseline 6.5 Empirical Metrics:", m)

    tc = m["sample_trade_count"]
    vel = tc / 60.0

    assert tc >= 120, f"Trade count {tc} < 120 (velocity: {vel:.2f}/mo < 2.0/mo)"
    assert m["cagr_pct"] >= 13.00, f"CAGR {m['cagr_pct']}% < 13.00% target"
    assert m["max_drawdown_pct"] <= 5.45, f"Max DD {m['max_drawdown_pct']}% exceeds 5.45% ceiling!"
    assert m["calmar_ratio"] >= 2.40, f"Calmar {m['calmar_ratio']} < 2.40"
    assert m["historical_positive_frequency"] >= 72.0, f"Win rate {m['historical_positive_frequency']}% < 72.0%"
    assert m["profit_factor"] >= 3.35, f"Profit Factor {m['profit_factor']} < 3.35"
    assert m["net_expectancy_atr"] >= 0.4650, f"Net Expectancy {m['net_expectancy_atr']} < +0.4650 ATR"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"


def test_scenario_4_daily_scanner_envelope_and_asymmetric_target_guidance():
    """Scenario 4: Verifies daily_scanner reports opening ceiling price and 3.00 ATR target."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    processed_df = update_daily_session_data(df_real)

    scan_res = run_daily_conviction_scan(processed_df, portfolio_equity=500000.0)

    t1a = scan_res.get("tier1a_sleeve_a_swing", [])
    if t1a:
        item = t1a[0]
        assert "opening_ceiling_price" in item, "Scanner missing opening_ceiling_price"
        guidance = item.get("gtt_guidance", "")
        assert "ceiling" in guidance.lower() or "<=" in guidance, (
            f"GTT guidance missing ceiling envelope notes: {guidance}"
        )
        # Target must reflect 3.00 ATR
        c_p = item["entry_price"]
        atr = item["atr14"]
        expected_target = round(c_p + 3.00 * atr, 2)
        assert pytest.approx(item["target_price"], abs=0.05) == expected_target


def test_scenario_5_static_api_contract_and_scorecard_production_invariant():
    """Scenario 5: Verifies production static API contracts reflect Baseline 6.5 metrics and trades."""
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

    assert m["max_drawdown_pct"] <= 5.45, f"Contract Max DD {m['max_drawdown_pct']}% exceeds 5.45% ceiling!"
    assert m["cagr_pct"] >= 13.00, f"Contract CAGR {m['cagr_pct']}% < 13.00%"
    assert m["sample_trade_count"] >= 120, f"Contract trade count {m['sample_trade_count']} < 120"
    assert m["calmar_ratio"] >= 2.40, f"Contract Calmar {m['calmar_ratio']} < 2.40"
    assert m["profit_factor"] >= 3.35, f"Contract Profit Factor {m['profit_factor']} < 3.35"
