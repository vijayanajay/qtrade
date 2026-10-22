# tests/test_tournament.py
# Frozen Golden Eval & Test Suite for Milestone 0009: Three-Path Tournament
# Strictly reflecting specs/tests/0009-three-path-tournament.md

import datetime
from pathlib import Path
import pytest
import polars as pl

from src.data.pipeline import load_daily_bars_parquet
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite
from src.engine.signals import generate_baseline_signals, generate_pullback_signals


# =====================================================================
# Scenario 1: Experiment 4 (Extended Horizon Breakout)
# =====================================================================
def test_experiment_4_extended_breakout_simulation():
    """Sinclair & Chan Lenses:
    
    Verifies that Experiment 4 applies:
    - 7-day vertical horizon
    - +3.0x ATR upper barrier
    - -1.5x ATR lower barrier
    - Cumulative trial count N_trials = 5
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    res = run_experiment_simulation(
        df,
        experiment_name="extended_breakout",
        n_trials=5,
        upper_mult=3.0,
        lower_mult=1.5,
        vertical_days=7,
    )

    assert res["experiment_name"] == "extended_breakout"
    assert res["n_trials"] == 5
    metrics = res["metrics"]
    assert "calmar_ratio" in metrics
    assert "max_drawdown_pct" in metrics
    assert "deflated_sharpe_ratio" in metrics
    assert metrics["sample_trade_count"] > 0
    # Average duration should reflect extended horizon (> 3 days)
    assert metrics["average_duration_days"] >= 3.0


# =====================================================================
# Scenario 2: Experiment 5 (Institutional Mean-Reversion Pullback)
# =====================================================================
def test_experiment_5_institutional_pullback_simulation():
    """Dr. Ernest P. Chan & Euan Sinclair Lenses:
    
    Verifies institutional dip-buying in primary uptrends:
    - Primary trend: Close > 50 EMA
    - Pullback trigger: RSI3 < 35 or price < 20 SMA with delivery > 1.5x
    - Triple barrier: +1.5x ATR / -1.0x ATR / 5 days
    - N_trials = 6
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    res = run_experiment_simulation(
        df,
        experiment_name="institutional_pullback",
        n_trials=6,
        upper_mult=1.5,
        lower_mult=1.0,
        vertical_days=5,
    )

    assert res["experiment_name"] == "institutional_pullback"
    assert res["n_trials"] == 6
    metrics = res["metrics"]
    assert "calmar_ratio" in metrics
    assert "net_expectancy_atr" in metrics
    assert "deflated_sharpe_ratio" in metrics
    assert metrics["sample_trade_count"] > 0


# =====================================================================
# Scenario 3: Experiment 6 (Market Breadth Gate)
# =====================================================================
def test_experiment_6_market_breadth_simulation():
    """Dr. Marcos López de Prado & Chan Lenses:
    
    Verifies that breakout trades are only executed when universe market breadth
    (stocks above 50 EMA) is >= 60%.
    - N_trials = 7
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    res = run_experiment_simulation(
        df,
        experiment_name="regime_breadth",
        n_trials=7,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=3,
    )

    assert res["experiment_name"] == "regime_breadth"
    assert res["n_trials"] == 7
    metrics = res["metrics"]
    assert "calmar_ratio" in metrics
    assert "max_drawdown_pct" in metrics
    assert metrics["sample_trade_count"] > 0
    # Breadth filter must filter out low-breadth trades (empirically 622 vs 761 unfiltered breakouts)
    assert metrics["sample_trade_count"] < 750


# =====================================================================
# Scenario 4: Master 7-Trial Tournament Comparison & DSR Evaluation
# =====================================================================
def test_master_7_trial_tournament_execution(tmp_path):
    """Dr. Marcos López de Prado Lens:
    
    Executes full benchmark suite across all 7 trials, verifies that all 7
    configurations are reported in scorecard with DSR penalization.
    """
    out_dir = tmp_path / "results"
    baseline_md = tmp_path / "BASELINE.md"
    # Copy current BASELINE.md to tmp
    baseline_md.write_text(Path("BASELINE.md").read_text(encoding="utf-8"), encoding="utf-8")

    results = execute_full_benchmark_suite(
        data_dir="data/parquet/fo_daily_bars",
        output_dir=str(out_dir),
        baseline_md_path=str(baseline_md),
    )

    expected_keys = [
        "baseline",
        "meta_labeling",
        "sector_momentum",
        "market_regime",
        "extended_breakout",
        "institutional_pullback",
        "regime_breadth",
    ]
    for key in expected_keys:
        assert key in results, f"Missing tournament experiment: {key}"
        assert results[key]["sample_trade_count"] > 0
        assert "deflated_sharpe_ratio" in results[key]
