# tests/test_0027_nifty50_breadth_and_hurdle.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0027 (Baseline 4.0)
# Strictly reflects specs/tests/0027-nifty50-breadth-and-hurdle-calibration.md

import json
from pathlib import Path
import pytest
import polars as pl

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import NIFTY50_FO_SYMBOLS, NSE_FO_UNIVERSE_SYMBOLS, get_nifty50_fo_symbols
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite
from src.execution.daily_scanner import run_daily_conviction_scan, update_daily_session_data


def test_scenario_1_nifty50_universe_invariant_and_strict_fo_linkage():
    """Scenario 1: Verifies NIFTY 50 universe contains 48-50 liquid stocks, all with active NSE futures."""
    n50 = get_nifty50_fo_symbols()
    assert 48 <= len(n50) <= 50, f"Expected 48-50 NIFTY 50 symbols, got {len(n50)}"

    all_fo_set = set(NSE_FO_UNIVERSE_SYMBOLS)
    for sym in n50:
        assert sym in all_fo_set, f"Symbol {sym} is not in official NSE F&O permitted universe!"


def test_scenario_2_five_year_empirical_simulation_baseline40():
    """Scenario 2: Verifies Baseline 4.0 empirical metrics on NIFTY 50 Bhavcopy meet compounding and velocity hurdles."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    n50_df = df_real.filter(pl.col("symbol").is_in(NIFTY50_FO_SYMBOLS))

    res = run_experiment_simulation(
        n50_df,
        "meta_pullback",
        n_trials=1,
        upper_mult=2.50,
        lower_mult=1.00,
        vertical_days=6,
        sizing_mode="continuous_meta",
        num_tranches=3,
        risk_per_trade_pct=0.015,
        max_position_equity_pct=0.50,
        meta_prob_cutoff=0.540,
    )

    m = res["metrics"]
    print("Baseline 4.0 Empirical Metrics on NIFTY 50:", m)

    # Invariants from Spec 0027 §4
    trades_count = m["sample_trade_count"]
    monthly_velocity = trades_count / 60.0

    assert 110 <= trades_count <= 125, f"Trade count {trades_count} not in [110, 125] (velocity: {monthly_velocity:.2f}/mo)"
    assert m["cagr_pct"] >= 8.50, f"CAGR {m['cagr_pct']}% < 8.50%"
    assert m["max_drawdown_pct"] <= 7.50, f"Max DD {m['max_drawdown_pct']}% > 7.50%"
    assert m["historical_positive_frequency"] >= 68.0, f"Win rate {m['historical_positive_frequency']}% < 68.0%"
    assert m["profit_factor"] >= 2.20, f"Profit Factor {m['profit_factor']} < 2.20"
    assert m["net_expectancy_atr"] >= 0.25, f"Net expectancy {m['net_expectancy_atr']} ATR < 0.25 ATR"
    assert m["calmar_ratio"] >= 1.25, f"Calmar {m['calmar_ratio']} < 1.25"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"
    assert m["oos_profitable_years"] >= 3, f"OOS profitable years {m['oos_profitable_years']} < 3"


def test_scenario_3_target_barrier_asymmetry_and_breakeven_stop_ratchet():
    """Scenario 3: Verifies expanded 2.50 ATR target hits and Breakeven Stop Ratchet downside protection."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    n50_df = df_real.filter(pl.col("symbol").is_in(NIFTY50_FO_SYMBOLS))

    res = run_experiment_simulation(
        n50_df,
        "meta_pullback",
        n_trials=1,
        upper_mult=2.50,
        lower_mult=1.00,
        vertical_days=6,
        sizing_mode="continuous_meta",
        num_tranches=3,
        risk_per_trade_pct=0.015,
        max_position_equity_pct=0.50,
        meta_prob_cutoff=0.540,
    )

    trades = res["trades"].to_dicts()
    assert len(trades) >= 110

    # At least 20 trades hit the expanded 2.50 ATR target (net PnL >= 2.20 ATR after friction/slippage)
    target_hits = [t for t in trades if t["net_pnl_in_atr"] >= 2.20]
    assert len(target_hits) >= 20, f"Target hits count {len(target_hits)} < 20"

    # Verify no ratcheted normal trade suffered a full -1.0 ATR loss
    ratcheted_normal_trades = [t for t in trades if t.get("outcome_label") == 1 and not t.get("is_gap_stop")]
    for t in ratcheted_normal_trades:
        assert t["net_pnl_in_atr"] > -0.50, f"Ratcheted trade {t['symbol']} on {t['entry_date']} lost {t['net_pnl_in_atr']} ATR"


def test_scenario_4_daily_scanner_nifty50_and_hurdle_alignment():
    """Scenario 4: Verifies daily_scanner evaluates NIFTY 50 universe and applies 0.540 hurdle."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    processed_df = update_daily_session_data(df_real)

    scan_res = run_daily_conviction_scan(processed_df, portfolio_equity=500000.0)

    # Scanned universe must be NIFTY 50 (47-50 stocks active on latest date)
    assert 47 <= scan_res["total_universe_scanned"] <= 50, f"Scanned count {scan_res['total_universe_scanned']} not in [47, 50]"

    # All Tier 1 actionable buys must have meta_prob >= 0.540
    for buy in scan_res["tier1_actionable_buys"]:
        assert buy["meta_prob"] >= 0.540, f"Tier 1 buy {buy['symbol']} prob {buy['meta_prob']} < 0.540"

    # All Tier 2 conviction radar must have 0.520 <= meta_prob < 0.540
    for radar in scan_res["tier2_conviction_radar"]:
        assert 0.520 <= radar["meta_prob"] < 0.540, f"Tier 2 radar {radar['symbol']} prob {radar['meta_prob']} outside [0.520, 0.540]"


def test_scenario_5_static_api_contract_and_scorecard_production_invariant():
    """Scenario 5: Verifies production static API contracts reflect Baseline 4.0 metrics and 115 trades."""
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

    assert 8.50 <= m["cagr_pct"] <= 10.50, f"Contract CAGR {m['cagr_pct']} not in [8.50, 10.50]"
    assert 6.00 <= m["max_drawdown_pct"] <= 7.50, f"Contract Max DD {m['max_drawdown_pct']} not in [6.00, 7.50]"
    assert 68.0 <= m["historical_positive_frequency"] <= 73.0
    assert 2.20 <= m["profit_factor"] <= 2.80
    assert 110 <= m["sample_trade_count"] <= 125

    with open(trades_path, "r", encoding="utf-8") as f:
        t_data = json.load(f)
    trades = t_data.get("trades", t_data)
    assert 110 <= len(trades) <= 125

    # Anti-placeholder verification
    for p in [scorecard_path, baseline_path, trades_path, equity_path, preloaded_js_path]:
        text = p.read_text(encoding="utf-8")
        assert "NaN" not in text, f"Found NaN in {p}"
        assert "undefined" not in text, f"Found undefined in {p}"
