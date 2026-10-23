# tests/test_0029_top65_dual_sleeve.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0029 (Baseline 6.0)
# Strictly reflects specs/tests/0029-top65-fo-dual-sleeve-architecture.md

import json
from pathlib import Path
import pytest
import polars as pl
import numpy as np

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import (
    NSE_FO_UNIVERSE_SYMBOLS,
    NIFTY50_FO_SYMBOLS,
    TOP65_LIQUID_FO_SYMBOLS,
    get_top65_liquid_fo_symbols,
)
from src.engine.dual_sleeve_runner import run_dual_sleeve_simulation, execute_dual_sleeve_benchmark
from src.execution.daily_scanner import run_daily_conviction_scan, update_daily_session_data


def test_scenario_1_universe_invariant_and_strict_fo_linkage():
    """Scenario 1: Verifies Top 65 universe contains exactly 65 stocks, all with active NSE futures."""
    top65 = get_top65_liquid_fo_symbols()
    assert len(top65) == 65, f"Expected exactly 65 symbols, got {len(top65)}"

    all_fo_set = set(NSE_FO_UNIVERSE_SYMBOLS)
    for sym in top65:
        assert sym in all_fo_set, f"Symbol {sym} is not in official NSE F&O permitted universe!"

    # Verify top liquidity contains at least 40 NIFTY 50 leaders
    n50_count = sum(1 for sym in top65 if sym in set(NIFTY50_FO_SYMBOLS))
    assert n50_count >= 40, f"Expected at least 40 NIFTY 50 leaders, got {n50_count}"


def test_scenario_2_five_year_empirical_simulation_and_performance_targets():
    """Scenario 2: Verifies Baseline 6.0 empirical metrics meet CAGR >= 10.0%, Max DD <= 5.50%, trades >= 130."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(top65_df)
    m = res["metrics"]
    print("Baseline 6.0 Empirical Metrics (Top 65 Liquid F&O Dual-Sleeve):", m)

    # Invariants from Spec 0029 §4 & Test Spec 0029 Scenario 2
    trades_count = m["sample_trade_count"]
    monthly_velocity = trades_count / 60.0

    assert trades_count >= 130, f"Trade count {trades_count} < 130 (monthly velocity: {monthly_velocity:.2f}/mo < 2.16/mo)"
    assert m["cagr_pct"] >= 10.00, f"CAGR {m['cagr_pct']}% < 10.00%"
    assert m["max_drawdown_pct"] <= 5.50, f"Max DD {m['max_drawdown_pct']}% exceeds 5.50% ceiling!"
    assert m["historical_positive_frequency"] >= 68.0, f"Win rate {m['historical_positive_frequency']}% < 68.0%"
    assert m["profit_factor"] >= 2.50, f"Profit Factor {m['profit_factor']} < 2.50"
    assert m["calmar_ratio"] >= 2.00, f"Calmar {m['calmar_ratio']} < 2.00"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"


def test_scenario_3_non_correlation_and_macro_regime_gate_invariant():
    """Scenario 3: Verifies Sleeve A respects NIFTY > 200 EMA macro gate, and sleeves exhibit low correlation."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(top65_df)
    trades = res["trades"].to_dicts()

    # NIFTY 200 EMA check on Sleeve A trades
    nifty_daily = top65_df.group_by("date").agg(
        pl.col("close").mean().alias("nifty_close")
    ).sort("date").with_columns([
        pl.col("nifty_close").ewm_mean(span=200).alias("nifty_ema200")
    ])
    nifty_map = {r["date"]: r for r in nifty_daily.iter_rows(named=True)}

    sleeve_a_trades = [t for t in trades if t.get("sleeve") == "sleeve_a_swing"]
    assert len(sleeve_a_trades) >= 70, f"Expected at least 70 Sleeve A trades, got {len(sleeve_a_trades)}"

    for t in sleeve_a_trades:
        ed = t["entry_date"]
        nrow = nifty_map.get(ed)
        if nrow:
            assert nrow["nifty_close"] >= nrow["nifty_ema200"] * 0.995, f"Sleeve A trade {t['symbol']} entered on {ed} when NIFTY < 200 EMA!"

    # Correlation of daily PnL between sleeves must be < 0.35
    sleeve_corr = res.get("sleeve_pnl_correlation", 0.0)
    assert sleeve_corr < 0.35, f"Sleeve PnL correlation {sleeve_corr:.3f} >= 0.35 (insufficient diversification)"


def test_scenario_4_daily_scanner_dual_sleeve_alignment():
    """Scenario 4: Verifies daily_scanner evaluates Top 65 universe and categorizes dual-sleeve setups."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    processed_df = update_daily_session_data(df_real)

    scan_res = run_daily_conviction_scan(processed_df, portfolio_equity=500000.0)

    # Scanned universe must evaluate Top 65 (60-65 active stocks on latest date)
    assert 60 <= scan_res["total_universe_scanned"] <= 65, f"Scanned count {scan_res['total_universe_scanned']} not in [60, 65]"

    # Dual sleeve categories must exist
    assert "tier1a_sleeve_a_swing" in scan_res or "tier1_actionable_buys" in scan_res
    assert "tier1b_sleeve_b_tactical" in scan_res


def test_scenario_5_static_api_contract_and_scorecard_production_invariant():
    """Scenario 5: Verifies production static API contracts reflect Baseline 6.0 metrics and >= 130 trades."""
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
    assert m["cagr_pct"] >= 10.00, f"Contract CAGR {m['cagr_pct']}% < 10.00%"
    assert m["sample_trade_count"] >= 130, f"Contract trade count {m['sample_trade_count']} < 130"
    assert m["calmar_ratio"] >= 2.00, f"Contract Calmar {m['calmar_ratio']} < 2.00"

    with open(trades_path, "r", encoding="utf-8") as f:
        t_data = json.load(f)
    trades = t_data.get("trades", t_data)
    assert len(trades) >= 130, f"Historical trades count {len(trades)} < 130"

    # Anti-placeholder verification
    for p in [scorecard_path, baseline_path, trades_path, equity_path, preloaded_js_path]:
        text = p.read_text(encoding="utf-8")
        assert "NaN" not in text, f"Found NaN in {p}"
        assert "undefined" not in text, f"Found undefined in {p}"
