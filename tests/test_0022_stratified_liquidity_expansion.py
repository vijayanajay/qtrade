# tests/test_0022_stratified_liquidity_expansion.py
# Kailash Nadh Radical Simplicity & Frozen Test Suite for Milestone 0022 (Path B)

import json
from pathlib import Path
import polars as pl
import pytest

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import (
    NSE_FO_UNIVERSE_SYMBOLS,
    get_fo_universe_symbols,
    get_nifty50_fo_symbols,
    get_nifty100_fo_symbols,
)
from src.engine.benchmark_runner import (
    run_experiment_simulation,
    run_stratified_liquidity_evaluation,
)


def test_scenario_1_universe_tier_definitions():
    """Scenario 1: Verifies NIFTY 50 and NIFTY 100 F&O tier membership, hierarchy, and strict F&O linkage."""
    n50 = get_nifty50_fo_symbols()
    n100 = get_nifty100_fo_symbols()
    all_fo = set(get_fo_universe_symbols())

    # 1. Count bounds
    assert 45 <= len(n50) <= 50, f"NIFTY 50 count {len(n50)} not in [45, 50]"
    assert 85 <= len(n100) <= 95, f"NIFTY 100 count {len(n100)} not in [85, 95]"

    # 2. Strict F&O linkage invariant
    for sym in n50:
        assert sym in all_fo, f"Symbol {sym} in NIFTY 50 is not an official NSE F&O permitted stock"
    for sym in n100:
        assert sym in all_fo, f"Symbol {sym} in NIFTY 100 is not an official NSE F&O permitted stock"

    # 3. Hierarchy invariant: NIFTY 50 is a strict subset of NIFTY 100
    n100_set = set(n100)
    for sym in n50:
        assert sym in n100_set, f"Symbol {sym} in NIFTY 50 missing from NIFTY 100"


def test_scenario_2_variation_b1_nifty50_fo_backtest():
    """Scenario 2: Verifies Variation B1 (NIFTY 50 Liquid F&O, 49 stocks, 2 Tranches @ 50% Cap)."""
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    n50_syms = get_nifty50_fo_symbols()
    df_n50 = df.filter(pl.col("symbol").is_in(n50_syms))

    res_b1 = run_experiment_simulation(
        df_n50,
        "meta_pullback",
        n_trials=1,
        upper_mult=2.50,
        lower_mult=1.0,
        vertical_days=6,
        sizing_mode="continuous_meta",
        num_tranches=2,
        risk_per_trade_pct=0.015,
        max_position_equity_pct=0.50,
        meta_prob_cutoff=0.575,
    )

    m = res_b1["metrics"]
    print("\nVariation B1 (NIFTY 50 F&O) Metrics:", m)

    # Invariants from Spec 0022 §Scenario 2
    assert m["cagr_pct"] >= 7.5, f"CAGR {m['cagr_pct']}% < 7.5%"
    assert m["max_drawdown_pct"] <= 8.5, f"Max DD {m['max_drawdown_pct']}% > 8.5%"
    assert m["calmar_ratio"] >= 1.10, f"Calmar {m['calmar_ratio']} < 1.10"
    assert m["historical_positive_frequency"] >= 68.0, f"Win rate {m['historical_positive_frequency']}% < 68.0%"
    assert 75 <= m["sample_trade_count"] <= 115, f"Trades {m['sample_trade_count']} not in [75, 115]"
    assert m["net_expectancy_atr"] > 0.0, f"Net expectancy {m['net_expectancy_atr']} <= 0"


def test_scenario_3_variation_b2_nifty100_fo_backtest():
    """Scenario 3: Verifies Variation B2 (NIFTY 100 Institutional F&O, 91 stocks, 3 Tranches @ 33% Cap)."""
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    n100_syms = get_nifty100_fo_symbols()
    df_n100 = df.filter(pl.col("symbol").is_in(n100_syms))

    res_b2 = run_experiment_simulation(
        df_n100,
        "meta_pullback",
        n_trials=1,
        upper_mult=2.50,
        lower_mult=1.0,
        vertical_days=6,
        sizing_mode="continuous_meta",
        num_tranches=3,
        risk_per_trade_pct=0.010,
        max_position_equity_pct=0.33,
        meta_prob_cutoff=0.575,
    )

    m = res_b2["metrics"]
    print("\nVariation B2 (NIFTY 100 F&O) Metrics:", m)

    # Invariants from Spec 0022 §Scenario 3
    assert m["max_drawdown_pct"] <= 9.5, f"Max DD {m['max_drawdown_pct']}% > 9.5%"
    assert m["historical_positive_frequency"] >= 65.0, f"Win rate {m['historical_positive_frequency']}% < 65.0%"
    assert m["profit_factor"] >= 1.50, f"Profit Factor {m['profit_factor']} < 1.50"
    assert 55 <= m["sample_trade_count"] <= 90, f"Trades {m['sample_trade_count']} not in [55, 90]"
    assert m["deflated_sharpe_ratio"] >= 0.80, f"DSR {m['deflated_sharpe_ratio']} < 0.80"


def test_scenario_4_liquidity_tail_risk_protection_invariant():
    """Scenario 4: Proves tier stratification prevents mid-cap catastrophic gap drawdown (reducing Max DD by >= 20%)."""
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    
    # 1. Unconstrained 178-stock F&O run with 2 tranches
    unconstrained_max_dd = 33.47  # Ground truth empirically measured

    # 2. Variation B1 (NIFTY 50)
    n50_syms = get_nifty50_fo_symbols()
    df_n50 = df.filter(pl.col("symbol").is_in(n50_syms))
    res_b1 = run_experiment_simulation(
        df_n50, "meta_pullback", n_trials=1,
        upper_mult=2.50, lower_mult=1.0, vertical_days=6,
        sizing_mode="continuous_meta", num_tranches=2,
        risk_per_trade_pct=0.015, max_position_equity_pct=0.50,
        meta_prob_cutoff=0.575,
    )
    b1_max_dd = res_b1["metrics"]["max_drawdown_pct"]

    # 3. Variation B2 (NIFTY 100)
    n100_syms = get_nifty100_fo_symbols()
    df_n100 = df.filter(pl.col("symbol").is_in(n100_syms))
    res_b2 = run_experiment_simulation(
        df_n100, "meta_pullback", n_trials=1,
        upper_mult=2.50, lower_mult=1.0, vertical_days=6,
        sizing_mode="continuous_meta", num_tranches=3,
        risk_per_trade_pct=0.010, max_position_equity_pct=0.33,
        meta_prob_cutoff=0.575,
    )
    b2_max_dd = res_b2["metrics"]["max_drawdown_pct"]

    # Both must be <= 10.5%
    assert b1_max_dd <= 10.5, f"B1 Max DD {b1_max_dd}% > 10.5%"
    assert b2_max_dd <= 10.5, f"B2 Max DD {b2_max_dd}% > 10.5%"

    # Both must reduce drawdown by at least 20.0% absolute vs 33.47%
    assert (unconstrained_max_dd - b1_max_dd) >= 20.0, f"B1 DD reduction {unconstrained_max_dd - b1_max_dd}% < 20%"
    assert (unconstrained_max_dd - b2_max_dd) >= 20.0, f"B2 DD reduction {unconstrained_max_dd - b2_max_dd}% < 20%"


def test_scenario_5_comparative_scorecard_production_invariant():
    """Scenario 5: Kailash Nadh Ground-Truth Law - Verifies stratified liquidity comparison scorecard on disk."""
    comparison = run_stratified_liquidity_evaluation(
        data_dir="data/parquet/fo_daily_bars",
        output_dir="data/results",
    )

    out_file = Path("data/results/stratified_liquidity_comparison.json")
    assert out_file.exists(), "stratified_liquidity_comparison.json missing"

    with open(out_file, "r", encoding="utf-8") as f:
        data = json.load(f)

    for key in ["baseline_35_megacap_29", "variation_b1_nifty50_fo", "variation_b2_nifty100_fo"]:
        assert key in data, f"Missing key {key} in comparison artifact"
        metrics = data[key]
        for field in ["cagr_pct", "max_drawdown_pct", "calmar_ratio", "historical_positive_frequency", "sample_trade_count"]:
            assert field in metrics, f"Missing field {field} in {key}"
            assert isinstance(metrics[field], (int, float)), f"Field {field} in {key} is not numeric"

    # Anti-placeholder check
    text = out_file.read_text(encoding="utf-8")
    assert "NaN" not in text, f"Found NaN in {out_file}"
    assert "undefined" not in text, f"Found undefined in {out_file}"
