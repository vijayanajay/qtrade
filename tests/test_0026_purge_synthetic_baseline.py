# tests/test_0026_purge_synthetic_baseline.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0026
# Strictly reflects specs/tests/0026-purge-synthetic-data-and-reanchor-ground-truth-baseline.md

import json
from pathlib import Path
import pytest
import polars as pl

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import MEGACAP_29_SYMBOLS
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite


def test_scenario_1_total_deletion_and_zero_callers_of_synthetic_parquet():
    """Scenario 1: Verifies data/parquet/daily_bars is completely removed and has 0 callers in active code."""
    synthetic_dir = Path("data/parquet/daily_bars")
    assert not synthetic_dir.exists(), f"Synthetic data directory {synthetic_dir} must not exist on disk!"

    # Check that no python files in src/ reference data/parquet/daily_bars
    src_dir = Path("src")
    bad_files = []
    for py_file in src_dir.rglob("*.py"):
        content = py_file.read_text(encoding="utf-8")
        if "data/parquet/daily_bars" in content and "generate_dataset.py" not in py_file.name:
            bad_files.append(str(py_file))
    
    assert len(bad_files) == 0, f"Found active code in src/ referencing synthetic daily_bars: {bad_files}"


def test_scenario_2_ground_truth_baseline35_simulation_on_29_bedrock_bluechips():
    """Scenario 2: Verifies Baseline 3.5 empirical metrics on 29 bedrock mega-caps from authentic Bhavcopy."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    df_29 = df_real.filter(pl.col("symbol").is_in(MEGACAP_29_SYMBOLS))

    assert len(df_29) >= 30000, f"Expected >= 30,000 bars for 29 Bedrock stocks, got {len(df_29)}"

    res = run_experiment_simulation(
        df_29,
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
    m = res["metrics"]

    # Verify frozen invariants
    assert 45 <= m["sample_trade_count"] <= 55, f"Trade count {m['sample_trade_count']} not in [45, 55]"
    assert m["historical_positive_frequency"] >= 75.0, f"Win rate {m['historical_positive_frequency']}% < 75.0%"
    assert m["profit_factor"] >= 2.80, f"Profit factor {m['profit_factor']} < 2.80"
    assert m["max_drawdown_pct"] <= 6.00, f"Max drawdown {m['max_drawdown_pct']}% > 6.00%"
    assert m["net_expectancy_atr"] >= 0.35, f"Net expectancy {m['net_expectancy_atr']} < 0.35 ATR"
    assert 4.5 <= m["cagr_pct"] <= 6.0, f"CAGR {m['cagr_pct']}% not in [4.5%, 6.0%]"
    assert m["calmar_ratio"] >= 1.00, f"Calmar {m['calmar_ratio']} < 1.00"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"DSR {m['deflated_sharpe_ratio']} < 0.95"
    assert m["oos_profitable_years"] >= 4, f"OOS profitable years {m['oos_profitable_years']} < 4"


def test_scenario_3_static_contract_and_scorecard_production_invariant():
    """Scenario 3: Verifies production JSON contracts and preloaded_data.js reflect real Bhavcopy baseline."""
    baseline_path = Path("data/static/api/v1/baseline_metrics.json")
    scorecard_path = Path("data/static/api/v1/experiments_scorecard.json")
    preloaded_js = Path("data/static/js/preloaded_data.js")

    assert baseline_path.exists(), "Missing baseline_metrics.json"
    assert scorecard_path.exists(), "Missing experiments_scorecard.json"
    assert preloaded_js.exists(), "Missing preloaded_data.js"

    with open(baseline_path, "r", encoding="utf-8") as f:
        data = json.load(f)
    m = data["metrics"]

    assert 4.5 <= m["cagr_pct"] <= 6.0, f"Contract CAGR {m['cagr_pct']} not in [4.5, 6.0]"
    assert 4.0 <= m["max_drawdown_pct"] <= 5.5, f"Contract Max DD {m['max_drawdown_pct']} not in [4.0, 5.5]"
    assert 78.0 <= m["historical_positive_frequency"] <= 82.0
    assert 3.0 <= m["profit_factor"] <= 3.5
    assert m["sample_trade_count"] == 50

    # Ensure preloaded_data.js has realistic stock prices (TCS <= 5000, M&M <= 4000)
    js_content = preloaded_js.read_text(encoding="utf-8")
    assert "74740" not in js_content, "Found synthetic inflated price (74740) in preloaded_data.js"
    assert "24233" not in js_content, "Found synthetic inflated price (24233) in preloaded_data.js"


def test_scenario_4_master_benchmark_runner_clean_default_execution(tmp_path):
    """Scenario 4: Verifies execute_full_benchmark_suite executes cleanly with default real Bhavcopy."""
    baseline_md = tmp_path / "BASELINE.md"
    baseline_md.write_text(Path("BASELINE.md").read_text(encoding="utf-8"), encoding="utf-8")
    out_dir = tmp_path / "results"

    results = execute_full_benchmark_suite(
        output_dir=str(out_dir),
        baseline_md_path=str(baseline_md),
        baseline_name="meta_pullback",
    )

    assert "baseline" in results
    m = results["baseline"]
    assert 4.5 <= m["cagr_pct"] <= 6.0
    assert m["sample_trade_count"] == 50
    assert m["historical_positive_frequency"] >= 75.0
