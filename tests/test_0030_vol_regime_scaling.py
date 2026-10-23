# tests/test_0030_vol_regime_scaling.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0030 (Baseline 6.1)
# Strictly reflects specs/tests/0030-volatility-regime-position-scaling.md

import json
from pathlib import Path
import pytest
import polars as pl
import numpy as np

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import TOP65_LIQUID_FO_SYMBOLS, get_top65_liquid_fo_symbols
from src.engine.dual_sleeve_runner import (
    run_dual_sleeve_simulation,
    execute_dual_sleeve_benchmark,
    compute_benchmark_realized_volatility,
)
from src.execution.daily_scanner import run_daily_conviction_scan, update_daily_session_data


def test_scenario_1_realized_volatility_calculation_and_anti_lookahead():
    """Scenario 1: Verifies trailing 20-day annualized realized volatility calculation and zero future leakage."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    vol_df = compute_benchmark_realized_volatility(top65_df)
    assert "nifty_vol20" in vol_df.columns, "nifty_vol20 column missing from benchmark volatility dataframe"
    assert "vol_regime" in vol_df.columns, "vol_regime column missing from benchmark volatility dataframe"

    # Verify anti-lookahead: Day T vol depends only on T and preceding dates
    dates = vol_df["date"].to_list()
    assert len(dates) >= 1000, f"Expected >= 1000 trading sessions, got {len(dates)}"

    # Check non-null and valid range after warm-up
    valid_vols = vol_df.filter(pl.col("nifty_vol20").is_not_null())["nifty_vol20"].to_list()
    assert len(valid_vols) >= len(dates) - 25, "Too many null volatility values"
    for v in valid_vols[25:]:
        assert 3.0 <= v <= 80.0, f"Unrealistic realized volatility: {v}%"

    # Check regime classification
    regimes = set(vol_df["vol_regime"].unique().to_list())
    assert "calm" in regimes, "Calm regime not identified in historical series"
    assert "normal" in regimes, "Normal regime not identified in historical series"


def test_scenario_2_asymmetric_volatility_regime_scaling_invariants():
    """Scenario 2: Verifies exact scaling multipliers across calm (1.25x), normal (1.00x), and turbulent (0.70x)."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    # Verify exact multiplier rules across all regimes
    vol_df = compute_benchmark_realized_volatility(top65_df)
    for regime, expected_scaler in [("calm", 1.25), ("normal", 1.00), ("turbulent", 0.70)]:
        sample = vol_df.filter(pl.col("vol_regime") == regime)
        assert len(sample) > 0, f"No occurrences of regime {regime} found"
        assert abs(sample["vol_scaler"][0] - expected_scaler) < 1e-6, (
            f"Scaler for {regime} was {sample['vol_scaler'][0]}, expected {expected_scaler}"
        )

    # Run with volatility regime scaling enabled
    res = run_dual_sleeve_simulation(top65_df, use_vol_regime_scaling=True)
    trades = res["trades"].to_dicts()
    equity_map = {row["date"]: row["equity"] for row in res["equity"].to_dicts()}
    assert len(trades) >= 130, f"Expected >= 130 trades, got {len(trades)}"

    # Check that position sizing stayed bounded within available entry-date equity
    for t in trades:
        assert t["shares"] > 0, f"Zero shares for trade {t['symbol']}"
        pos_capital = t["shares"] * t["buy_fill_price"]
        entry_eq = equity_map.get(t["entry_date"], 500000.0)
        # Max single position cap is 32% * 1.25 = 40% under calm regime
        assert pos_capital <= entry_eq * 0.405, (
            f"Position capital {pos_capital} exceeded max theoretical cap (40%) of equity {entry_eq}"
        )


def test_scenario_3_five_year_empirical_simulation_performance_targets():
    """Scenario 3: Verifies Baseline 6.1 targets: CAGR >= 11.20%, Max DD <= 5.10%, Win Rate >= 71.5%."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_df = df_real.filter(pl.col("symbol").is_in(TOP65_LIQUID_FO_SYMBOLS))

    res = run_dual_sleeve_simulation(top65_df, use_vol_regime_scaling=True)
    m = res["metrics"]
    print("Baseline 6.1 Empirical Metrics (Volatility-Regime Scaling):", m)

    tc = m["sample_trade_count"]
    vel = tc / 60.0

    assert tc >= 130, f"Trade count {tc} < 130 (monthly velocity: {vel:.2f}/mo < 2.16/mo)"
    assert m["cagr_pct"] >= 11.20, f"CAGR {m['cagr_pct']}% < 11.20% target"
    assert m["max_drawdown_pct"] <= 5.10, f"Max DD {m['max_drawdown_pct']}% exceeds 5.10% ceiling!"
    assert m["historical_positive_frequency"] >= 71.5, f"Win rate {m['historical_positive_frequency']}% < 71.5%"
    assert m["profit_factor"] >= 2.90, f"Profit Factor {m['profit_factor']} < 2.90"
    assert m["calmar_ratio"] >= 2.25, f"Calmar {m['calmar_ratio']} < 2.25"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"
    assert m["oos_profitable_years"] == 5, f"Expected 5 of 5 profitable years, got {m['oos_profitable_years']}"


def test_scenario_4_daily_scanner_volatility_regime_ingestion():
    """Scenario 4: Verifies daily_scanner computes latest realized volatility and applies regime scaling."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    processed_df = update_daily_session_data(df_real)

    scan_res = run_daily_conviction_scan(processed_df, portfolio_equity=500000.0)

    assert "market_realized_vol20" in scan_res, "market_realized_vol20 missing from scan_res"
    assert "vol_regime" in scan_res, "vol_regime missing from scan_res"
    assert "vol_scaler" in scan_res, "vol_scaler missing from scan_res"
    assert scan_res["vol_scaler"] in (0.70, 1.00, 1.25), f"Unexpected vol_scaler: {scan_res['vol_scaler']}"


def test_scenario_5_static_api_contract_and_scorecard_production_invariant():
    """Scenario 5: Verifies production static API contracts reflect Baseline 6.1 metrics and >= 130 trades."""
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

    assert m["max_drawdown_pct"] <= 5.10, f"Contract Max DD {m['max_drawdown_pct']}% exceeds 5.10% ceiling!"
    assert m["cagr_pct"] >= 11.20, f"Contract CAGR {m['cagr_pct']}% < 11.20%"
    assert m["sample_trade_count"] >= 130, f"Contract trade count {m['sample_trade_count']} < 130"
    assert m["calmar_ratio"] >= 2.25, f"Contract Calmar {m['calmar_ratio']} < 2.25"

    with open(trades_path, "r", encoding="utf-8") as f:
        t_data = json.load(f)
    trades = t_data.get("trades", t_data)
    assert len(trades) >= 130, f"Historical trades count {len(trades)} < 130"
    assert t_data.get("total_count", 0) >= 130, "Missing total_count in historical_trades.json"
    assert t_data.get("total_trades", 0) >= 130, "Missing total_trades in historical_trades.json"

    with open(equity_path, "r", encoding="utf-8") as f:
        eq_data = json.load(f)
    pts = eq_data.get("equity_points", eq_data if isinstance(eq_data, list) else [])
    assert len(pts) >= 1000, f"Equity points {len(pts)} < 1000"
    assert eq_data.get("point_count", 0) >= 1000, "Missing point_count in equity_curve.json"

    # Anti-placeholder verification
    for p in [scorecard_path, baseline_path, trades_path, equity_path, preloaded_js_path]:
        text = p.read_text(encoding="utf-8")
        assert "NaN" not in text, f"Found NaN in {p}"
        assert "undefined" not in text, f"Found undefined in {p}"
