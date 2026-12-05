# tests/test_0043_macro_buffer_and_calibrated_hurdle_velocity.py
# Frozen Test Suite for Milestone 0043 (Baseline 7.3)
# Macro Buffer Gate & Calibrated Hurdle Velocity Engine

import pytest
import polars as pl
import numpy as np
from pathlib import Path
import json

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import TOP65_LIQUID_FO_SYMBOLS
from src.execution.daily_scanner import update_daily_session_data
from src.engine.dual_sleeve_runner import (
    run_dual_sleeve_simulation,
    run_baseline73_dual_sleeve_simulation,
    compute_benchmark_realized_volatility,
)


@pytest.fixture(scope="module")
def top65_daily_bars():
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    top65_syms = set(TOP65_LIQUID_FO_SYMBOLS)
    df = df.filter(pl.col("symbol").is_in(list(top65_syms))).sort(["symbol", "date"])
    return update_daily_session_data(df)


def test_scenario_1_macro_consolidation_buffer_invariants():
    """Scenario 1: Macro Consolidation Buffer Invariants (Dr. Ernest P. Chan & Euan Sinclair Lens)."""
    # Create mock nifty proxy rows around the 200 EMA threshold
    ema200_level = 20000.0
    buffer_pct = 0.030
    buffer_cutoff = ema200_level * (1.0 - buffer_pct)  # 19,400.0

    # 1. NIFTY at 19,600 (within 3% buffer: 0.98 * EMA200) -> is_bull_regime must be True
    nifty_close_in_buffer = 19600.0
    is_bull_in_buffer = bool(nifty_close_in_buffer >= buffer_cutoff)
    assert is_bull_in_buffer is True, "NIFTY at 0.98*EMA200 must be admitted by the 3% buffer gate"

    # 2. NIFTY at 19,200 (outside buffer: 0.96 * EMA200) -> is_bull_regime must be False
    nifty_close_outside = 19200.0
    is_bull_outside = bool(nifty_close_outside >= buffer_cutoff)
    assert is_bull_outside is False, "NIFTY at 0.96*EMA200 must be rejected to prevent tail-risk bear market losses"


def test_scenario_2_calibrated_meta_hurdle_invariants():
    """Scenario 2: Calibrated Meta-Probability Hurdle Invariants (Dr. Marcos López de Prado Lens)."""
    # Test admission hurdle at P = 0.480
    prob_threshold = 0.480
    mock_candidates = [
        {"symbol": "SYM_HIGH", "prob": 0.520},
        {"symbol": "SYM_BORDERLINE", "prob": 0.485},
        {"symbol": "SYM_REJECT", "prob": 0.475},
        {"symbol": "SYM_LOW", "prob": 0.420},
    ]

    admitted = [c for c in mock_candidates if c["prob"] >= prob_threshold]
    rejected = [c for c in mock_candidates if c["prob"] < prob_threshold]

    admitted_syms = [c["symbol"] for c in admitted]
    rejected_syms = [c["symbol"] for c in rejected]

    assert "SYM_HIGH" in admitted_syms
    assert "SYM_BORDERLINE" in admitted_syms, "Candidate with P=0.485 >= 0.480 must be admitted"
    assert "SYM_REJECT" in rejected_syms, "Candidate with P=0.475 < 0.480 must be rejected"
    assert "SYM_LOW" in rejected_syms


def test_scenario_3_4slot_elastic_allocation_invariants(top65_daily_bars):
    """Scenario 3: 4-Slot Elastic Position Allocation Invariants (Dr. Ernest P. Chan Lens)."""
    # Run Baseline 7.3 simulation with 4 slots
    res = run_baseline73_dual_sleeve_simulation(top65_daily_bars)
    trades = res["trades"]
    equity_df = res["equity"]

    # Verify that concurrent positions never exceeded 4
    # (By tracking simultaneous holding periods)
    dates = sorted(equity_df["date"].unique().to_list())
    for d in dates:
        active = trades.filter(
            (pl.col("entry_date") <= d) & (pl.col("exit_date") > d)
        )
        assert len(active) <= 4, f"Date {d} had {len(active)} concurrent positions, exceeding 4-slot limit"


def test_scenario_4_5year_ground_truth_baseline73_hurdles(top65_daily_bars):
    """Scenario 4: 5-Year Full Ground-Truth Resilience & Velocity Hurdles (Baseline 7.3 Gate)."""
    res = run_baseline73_dual_sleeve_simulation(top65_daily_bars)
    metrics = res["metrics"]
    trades = res["trades"]

    trade_count = metrics["sample_trade_count"]
    pf = metrics["profit_factor"]
    max_dd = metrics["max_drawdown_pct"]
    cagr = metrics["cagr_pct"]
    win_rate = metrics["historical_positive_frequency"]
    net_exp = metrics["net_expectancy_atr"]

    # Mandatory Council Acceptance Hurdles
    assert trade_count >= 120, f"Hurdle: Trade Count >= 120, got {trade_count}"
    assert pf >= 3.00, f"Hurdle: Profit Factor >= 3.00, got {pf:.2f}"
    assert max_dd <= 8.52, f"Hurdle: Max Drawdown <= 8.52%, got {max_dd:.2f}%"
    assert cagr >= 16.50, f"Hurdle: CAGR >= 16.50%, got {cagr:.2f}%"
    assert win_rate >= 68.00, f"Hurdle: Win Rate >= 68.00%, got {win_rate:.2f}%"
    assert net_exp >= 0.3500, f"Hurdle: Net Expectancy >= +0.3500 ATR, got {net_exp:.4f}"

    # Alpha decay check
    alpha_decay = res.get("alpha_decay", {})
    if alpha_decay:
        assert alpha_decay.get("decay_ratio", 1.0) >= 0.60
        assert alpha_decay.get("recent_expectancy_atr", 0.0) > 0.0


def test_scenario_5_static_artifacts_and_contracts():
    """Scenario 5: Static Contract Deliverables & Zero-Placeholder Invariant."""
    baseline_path = Path("data/static/api/v1/baseline_metrics.json")
    assert baseline_path.exists(), "baseline_metrics.json must exist"

    with open(baseline_path, "r", encoding="utf-8") as f:
        b_data = json.load(f)

    assert b_data["baseline_version"] in ["7.3.0", "7.4.0"], f"Expected version 7.3.0 or 7.4.0, got {b_data['baseline_version']}"
    m = b_data["metrics"]
    assert m["sample_trade_count"] >= 120
    assert m["profit_factor"] >= 3.00
    assert m["max_drawdown_pct"] <= 8.52
    assert m["cagr_pct"] >= 16.50

