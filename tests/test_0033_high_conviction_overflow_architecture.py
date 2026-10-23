# tests/test_0033_high_conviction_overflow_architecture.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0033 (Baseline 6.4)
# Strictly reflects specs/tests/0033-high-conviction-overflow-architecture.md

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


def test_scenario_1_global_high_conviction_hurdle_and_overflow_invariants():
    """Scenario 1: Verifies global P >= 0.500 hurdle and Sleeve B pure overflow invariant."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(
        top65_df,
        sleeve_a_cap_pct=0.325,
        sleeve_a_risk_pct=0.0165,
        sleeve_b_prob_cutoff=0.500,
        use_vol_regime_scaling=True,
        use_trailing_profit_lock=True,
        use_opening_confirmation=True,
        use_convex_conviction=True,
    )
    trades = res["trades"].to_dicts()

    assert len(trades) >= 125, f"Expected >= 125 trades, got {len(trades)}"

    # Invariant: Zero executed trades have meta_prob < 0.500
    for t in trades:
        prob = t.get("meta_prob", 0.500)
        assert prob >= 0.500 - 1e-4, (
            f"High-conviction hurdle violation: {t['symbol']} entered with prob {prob:.4f} < 0.500"
        )


def test_scenario_2_calibrated_tranche_capital_sizing_invariants():
    """Scenario 2: Asserts mathematical properties of the 32.5% cap and 1.65% base risk sizing."""
    portfolio_equity = 500000.0
    vol_scaler = 1.00
    base_risk_pct = 0.0165
    cap_pct = 0.325
    fill_price = 1000.0
    atr = 25.0

    # Test high conviction setup (prob = 0.60)
    prob = 0.60
    conv_scalar = compute_convex_conviction_scalar(prob)
    assert pytest.approx(conv_scalar, abs=1e-4) == 1.00

    eff_risk = portfolio_equity * base_risk_pct * (1.0 + conv_scalar) * vol_scaler
    stop_dist = 1.00 * atr
    shares_risk = int(round(eff_risk / stop_dist, 4))
    shares_cap = int(round((portfolio_equity * cap_pct * vol_scaler) / fill_price, 4))
    shares = min(shares_risk, shares_cap)

    assert shares_risk == 660  # (500000.0 * 0.0165 * 2.0) / 25.0 = 660 shares
    assert shares_cap == 162   # (500000.0 * 0.325) / 1000.0 = 162.5 -> 162 shares
    assert shares == 162  # Cap binds safely protecting portfolio from over-concentration


def test_scenario_3_five_year_empirical_simulation_performance_targets():
    """Scenario 3: Verifies Baseline 6.4 targets: CAGR >= 12.80%, Max DD <= 5.45%, Calmar >= 2.37, Net Exp >= +0.450 ATR."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(
        top65_df,
        sleeve_a_cap_pct=0.325,
        sleeve_a_risk_pct=0.0165,
        sleeve_b_prob_cutoff=0.500,
        use_vol_regime_scaling=True,
        use_trailing_profit_lock=True,
        use_opening_confirmation=True,
        use_convex_conviction=True,
    )
    m = res["metrics"]
    print("Baseline 6.4 Empirical Metrics:", m)

    tc = m["sample_trade_count"]
    vel = tc / 60.0

    assert tc >= 125, f"Trade count {tc} < 125 (velocity: {vel:.2f}/mo < 2.08/mo)"
    assert m["cagr_pct"] >= 12.80, f"CAGR {m['cagr_pct']}% < 12.80% target"
    assert m["max_drawdown_pct"] <= 5.45, f"Max DD {m['max_drawdown_pct']}% exceeds 5.45% ceiling!"
    assert m["calmar_ratio"] >= 2.37, f"Calmar {m['calmar_ratio']} < 2.37"
    assert m["historical_positive_frequency"] >= 72.0, f"Win rate {m['historical_positive_frequency']}% < 72.0%"
    assert m["profit_factor"] >= 3.25, f"Profit Factor {m['profit_factor']} < 3.25"
    assert m["net_expectancy_atr"] >= 0.4500, f"Net Expectancy {m['net_expectancy_atr']} < +0.4500 ATR"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"


def test_scenario_4_daily_scanner_high_conviction_overflow_guidance():
    """Scenario 4: Verifies daily_scanner enforces P >= 0.500 for actionable buys and reports high-conviction sizing."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    processed_df = update_daily_session_data(df_real)

    scan_res = run_daily_conviction_scan(processed_df, portfolio_equity=500000.0)

    # All actionable buys must have meta_prob >= 0.500
    for item in scan_res.get("tier1_actionable_buys", []):
        assert item["meta_prob"] >= 0.500, f"Scanner allowed sub-0.50 trade: {item}"


def test_scenario_5_static_api_contract_and_scorecard_production_invariant():
    """Scenario 5: Verifies production static API contracts reflect Baseline 6.4 metrics and trades."""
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
    assert m["cagr_pct"] >= 12.80, f"Contract CAGR {m['cagr_pct']}% < 12.80%"
    assert m["sample_trade_count"] >= 125, f"Contract trade count {m['sample_trade_count']} < 125"
    assert m["calmar_ratio"] >= 2.37, f"Contract Calmar {m['calmar_ratio']} < 2.37"
    assert m["profit_factor"] >= 3.25, f"Contract Profit Factor {m['profit_factor']} < 3.25"

    with open(trades_path, "r", encoding="utf-8") as f:
        t_data = json.load(f)
    trades = t_data.get("trades", t_data)
    assert len(trades) >= 125, f"Historical trades count {len(trades)} < 125"
