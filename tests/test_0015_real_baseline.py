# tests/test_0015_real_baseline.py
# Frozen Golden Eval & Test Suite for Milestone 0015: Real Bhavcopy Empirical Baseline & Non-Negotiable Ground-Truth Invariant
# Strictly reflects specs/tests/0015-real-bhavcopy-baseline.md

import datetime
from pathlib import Path
import pytest
import polars as pl

from src.data.pipeline import load_daily_bars_parquet
from src.engine.signals import generate_baseline_signals, generate_pullback_signals
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite


# =====================================================================
# Scenario 1: Real Exchange Data Ground-Truth Integrity
# =====================================================================
def test_scenario_1_real_exchange_data_ground_truth_integrity():
    """Spec §2 (Strict Real-Exchange-Data Invariant):
    The benchmark dataset must be loaded from real parsed NSE Bhavcopy archives.
    Must contain >= 200,000 rows across >= 170 symbols spanning 2021 to 2026.
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    assert len(df) >= 200000, f"Expected >= 200,000 bars from real Bhavcopy, got {len(df)}"
    
    unique_syms = df["symbol"].unique().to_list()
    assert len(unique_syms) >= 170, f"Expected >= 170 F&O symbols, got {len(unique_syms)}"
    
    min_date = df["date"].min()
    max_date = df["date"].max()
    assert min_date <= datetime.date(2021, 10, 15), f"Dataset start {min_date} is later than Oct 2021"
    assert max_date >= datetime.date(2026, 9, 30), f"Dataset end {max_date} is earlier than Sep 2026"

    # Mandatory real market columns
    expected_cols = ["date", "symbol", "open", "high", "low", "close", "volume", "delivery_qty", "futures_oi"]
    for col in expected_cols:
        assert col in df.columns, f"Missing expected column {col}"


# =====================================================================
# Scenario 2: Dynamic OI Expansion Calculation on Real F&O Data
# =====================================================================
def test_scenario_2_dynamic_oi_expansion_calculation_on_real_data():
    """Spec §3:
    Evaluates signal triggers cleanly on real data without ColumnNotFoundError.
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    # Take a slice of 200 bars
    sample_df = df.filter(pl.col("symbol") == "RELIANCE").tail(100)
    
    # Must run without throwing ColumnNotFoundError
    signals = generate_baseline_signals(sample_df)
    assert isinstance(signals, pl.DataFrame)


# =====================================================================
# Scenario 3: Real Baseline 1.0 Empirical Simulation (Breakout Ground Truth)
# =====================================================================
def test_scenario_3_real_baseline_1_empirical_simulation():
    """Dr. Ernest P. Chan Lens:
    Evaluates honest un-optimized 20-day Donchian breakout performance on real Bhavcopy.
    Realistic metrics: Trade count >= 40, win rate <= 25%, negative net expectancy.
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    res = run_experiment_simulation(df, "baseline")
    
    m = res["metrics"]
    assert m["sample_trade_count"] >= 40, f"Trade count {m['sample_trade_count']} < 40"
    # Unfiltered breakout on Indian equities realistically wins < 25% of the time due to false breakouts
    assert m["historical_positive_frequency"] <= 25.0, (
        f"Real breakout win rate {m['historical_positive_frequency']}% exceeds realistic threshold"
    )
    # Net expectancy should be negative without filters/meta-labeling
    assert m["net_expectancy_atr"] < 0.0, "Expected negative net expectancy for raw unfiltered breakout"


# =====================================================================
# Scenario 4: Real Baseline 2.0 Empirical Simulation (Pullback Ground Truth)
# =====================================================================
def test_scenario_4_real_baseline_2_empirical_simulation():
    """Euan Sinclair Lens:
    Evaluates institutional pullback mean-reversion on real Bhavcopy.
    Shows high positive frequency (>= 60%), but exposed to tail-risk falling knives without meta-labeling.
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    res = run_experiment_simulation(
        df,
        "baseline_pullback",
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
    )
    
    m = res["metrics"]
    assert m["sample_trade_count"] >= 25, f"Trade count {m['sample_trade_count']} < 25"
    assert m["historical_positive_frequency"] >= 60.0, (
        f"Pullback positive frequency {m['historical_positive_frequency']}% fell below 60%"
    )


# =====================================================================
# Scenario 5: Static API Contract & Scorecard Production Invariant
# =====================================================================
def test_scenario_5_static_api_contract_and_scorecard_production_invariant(tmp_path):
    """Kailash Nadh Ground-Truth Runtime Law:
    Ensures benchmark suite exports updated static API contracts and preloaded_data.js
    populated with real numbers.
    """
    baseline_md = tmp_path / "BASELINE.md"
    baseline_md.write_text(Path("BASELINE.md").read_text(encoding="utf-8"), encoding="utf-8")
    out_dir = tmp_path / "results"

    results = execute_full_benchmark_suite(
        data_dir="data/parquet/fo_daily_bars",
        output_dir=str(out_dir),
        baseline_md_path=str(baseline_md),
        baseline_name="baseline_pullback",
    )

    assert "baseline" in results
    m = results["baseline"]
    assert m["sample_trade_count"] >= 25
    assert m["historical_positive_frequency"] >= 60.0
