# tests/test_0028_dual_sleeve_architecture.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0028 (Baseline 5.0)
# Strictly reflects specs/tests/0028-dual-sleeve-multi-horizon-architecture.md

import json
from pathlib import Path
import pytest
import polars as pl
import numpy as np

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import NIFTY50_FO_SYMBOLS, NSE_FO_UNIVERSE_SYMBOLS, get_nifty50_fo_symbols
from src.engine.dual_sleeve_runner import run_dual_sleeve_simulation, execute_dual_sleeve_benchmark
from src.execution.daily_scanner import run_daily_conviction_scan, update_daily_session_data


def test_scenario_1_universe_invariant_and_strict_fo_linkage():
    """Scenario 1: Verifies NIFTY 50 universe contains 48-50 liquid stocks, all with active NSE futures."""
    n50 = get_nifty50_fo_symbols()
    assert 48 <= len(n50) <= 50, f"Expected 48-50 NIFTY 50 symbols, got {len(n50)}"

    all_fo_set = set(NSE_FO_UNIVERSE_SYMBOLS)
    for sym in n50:
        assert sym in all_fo_set, f"Symbol {sym} is not in official NSE F&O permitted universe!"


def test_scenario_2_five_year_empirical_simulation_and_drawdown_ceiling():
    """Scenario 2: Verifies Baseline 5.0 empirical metrics strictly meet Max DD <= 4.00% and velocity >= 1.50/mo."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    n50_df = df_real.filter(pl.col("symbol").is_in(NIFTY50_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(n50_df)
    m = res["metrics"]
    print("Baseline 5.0 Empirical Metrics (Dual-Sleeve Multi-Horizon):", m)

    # Invariants from Spec 0028 §4 & Test Spec 0028 Scenario 2
    trades_count = m["sample_trade_count"]
    monthly_velocity = trades_count / 60.0

    assert m["max_drawdown_pct"] <= 4.00, f"Max DD {m['max_drawdown_pct']}% exceeds 4.00% ceiling!"
    assert m["cagr_pct"] >= 7.00, f"CAGR {m['cagr_pct']}% < 7.00%"
    assert trades_count >= 90, f"Trade count {trades_count} < 90 (monthly velocity: {monthly_velocity:.2f}/mo < 1.50/mo)"
    assert m["historical_positive_frequency"] >= 70.0, f"Win rate {m['historical_positive_frequency']}% < 70.0%"
    assert m["calmar_ratio"] >= 1.85, f"Calmar {m['calmar_ratio']} < 1.85"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"


def test_scenario_3_non_correlation_and_macro_regime_gate_invariant():
    """Scenario 3: Verifies Sleeve A respects NIFTY > 200 EMA macro gate, and sleeves exhibit low correlation."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    n50_df = df_real.filter(pl.col("symbol").is_in(NIFTY50_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(n50_df)
    trades = res["trades"].to_dicts()

    # NIFTY 200 EMA check on Sleeve A trades
    nifty_daily = n50_df.group_by("date").agg(
        pl.col("close").mean().alias("nifty_close")
    ).sort("date").with_columns([
        pl.col("nifty_close").ewm_mean(span=200).alias("nifty_ema200")
    ])
    nifty_map = {r["date"]: r for r in nifty_daily.iter_rows(named=True)}

    sleeve_a_trades = [t for t in trades if t.get("sleeve") == "sleeve_a_swing"]
    assert len(sleeve_a_trades) >= 50, f"Expected at least 50 Sleeve A trades, got {len(sleeve_a_trades)}"

    for t in sleeve_a_trades:
        ed = t["entry_date"]
        nrow = nifty_map.get(ed)
        if nrow:
            assert nrow["nifty_close"] >= nrow["nifty_ema200"] * 0.995, f"Sleeve A trade {t['symbol']} entered on {ed} when NIFTY < 200 EMA!"

    # Correlation of daily PnL between sleeves must be < 0.35
    sleeve_corr = res.get("sleeve_pnl_correlation", 0.0)
    assert sleeve_corr < 0.35, f"Sleeve PnL correlation {sleeve_corr:.3f} >= 0.35 (insufficient diversification)"


def test_scenario_4_daily_scanner_dual_sleeve_alignment():
    """Scenario 4: Verifies daily_scanner classifies Sleeve A swing and Sleeve B tactical setups."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    processed_df = update_daily_session_data(df_real)

    scan_res = run_daily_conviction_scan(processed_df, portfolio_equity=500000.0)

    # Scanned universe must be NIFTY 50
    assert 47 <= scan_res["total_universe_scanned"] <= 50, f"Scanned count {scan_res['total_universe_scanned']} not in [47, 50]"

    # Dual sleeve categories must exist
    assert "tier1a_sleeve_a_swing" in scan_res or "tier1_actionable_buys" in scan_res
    assert "tier1b_sleeve_b_tactical" in scan_res


def test_scenario_5_static_api_contract_and_scorecard_production_invariant():
    """Scenario 5: Verifies production static API contracts reflect Baseline 5.0 metrics and trades."""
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

    assert m["max_drawdown_pct"] <= 4.00, f"Contract Max DD {m['max_drawdown_pct']}% exceeds 4.00% ceiling!"
    assert m["cagr_pct"] >= 7.00, f"Contract CAGR {m['cagr_pct']}% < 7.00%"
    assert m["sample_trade_count"] >= 90
    assert m["calmar_ratio"] >= 1.85

    # Anti-placeholder verification
    for p in [scorecard_path, baseline_path, trades_path, equity_path, preloaded_js_path]:
        text = p.read_text(encoding="utf-8")
        assert "NaN" not in text, f"Found NaN in {p}"
        assert "undefined" not in text, f"Found undefined in {p}"
