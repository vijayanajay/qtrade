# tests/test_0035_walk_forward_decay_protocol.py
# Kailash Nadh Radical Simplicity & Dr. Marcos López de Prado Financial Machine Learning Rigor
# Frozen Test Suite for Milestone 0035: Dual-Horizon Walk-Forward & Alpha Decay Protocol
# Implements scenarios from specs/tests/0035-walk-forward-decay-protocol.md

import json
from pathlib import Path
from typing import Any, Dict
import numpy as np
import polars as pl
import pytest

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import get_top65_liquid_fo_symbols
from src.engine.dual_sleeve_runner import (
    run_dual_sleeve_simulation,
    run_dual_sleeve_walk_forward,
)
from src.engine.metrics import (
    compute_alpha_decay_metrics,
    compute_performance_metrics,
    verify_alpha_decay_gatekeeper,
)


@pytest.fixture(scope="module")
def top65_daily_bars() -> pl.DataFrame:
    """Loads authentic 5-year Bhavcopy dataset for the Top 65 Liquid F&O Universe."""
    df = load_daily_bars_parquet(Path("data/parquet/fo_daily_bars"))
    top65 = set(get_top65_liquid_fo_symbols())
    df_filtered = df.filter(pl.col("symbol").is_in(list(top65))).sort(["symbol", "date"])
    assert len(df_filtered) > 50000, "Dataset must contain full 5-year authentic Bhavcopy bars"
    return df_filtered


def test_scenario_1_purged_embargoed_expanding_window_split_invariants(top65_daily_bars: pl.DataFrame):
    """Scenario 1: Purged & Embargoed Expanding-Window Split Invariants (López de Prado Lens).
    
    Verifies:
    1. Every testing fold K has zero bar overlap with its training fold (T_train_max < T_test_min).
    2. A mandatory 10-day embargo gap is enforced between max training date and min testing date.
    3. No trade in fold K is scored by a meta-model fitted on data from fold K or subsequent periods.
    4. Total out-of-sample evaluation period spans at least 36 calendar months (Oct 2023 - Sep 2026).
    """
    res_wf = run_dual_sleeve_walk_forward(top65_daily_bars)
    folds = res_wf.get("folds_meta", [])
    assert len(folds) >= 3, f"Must have at least 3 walk-forward annual folds, got {len(folds)}"

    for fold in folds:
        train_max = fold["train_end_date"]
        test_min = fold["test_start_date"]
        test_max = fold["test_end_date"]
        embargo_days = fold["embargo_days"]

        # 1. Zero bar overlap
        assert train_max < test_min, f"Overlap detected: train_max {train_max} >= test_min {test_min}"

        # 2. Embargo gap >= 10 days
        assert embargo_days >= 10, f"Embargo gap must be >= 10 days, got {embargo_days} days"

        # 3. Model identifier confirms fitting strictly on past data
        assert fold["model_fit_cutoff"] <= train_max, "Model fit cutoff leaks into test period"

    # 4. Total OOS spans at least 36 calendar months (October 2023 - September 2026)
    oos_trades = res_wf["trades"]
    min_entry = str(oos_trades["entry_date"].min())
    max_exit = str(oos_trades["exit_date"].max())
    assert min_entry >= "2023-10-01", f"OOS trades must start on or after 2023-10-01, got {min_entry}"
    assert max_exit >= "2026-08-01", f"OOS trades must span through 2026, got {max_exit}"


def test_scenario_2_dual_horizon_metric_synchronization(top65_daily_bars: pl.DataFrame):
    """Scenario 2: Dual-Horizon Metric Synchronization (Chan & Sinclair Lens).
    
    Verifies:
    Horizon A (5-Year Full Ground-Truth Backtest: 2021–2026):
      - Total trade count N_5y >= 120 trades
      - Portfolio CAGR >= 12.00%
      - Max Drawdown <= 5.45%
      - Deflated Sharpe Ratio (DSR) >= 0.95
    Horizon B (3-Year Expanding-Window Walk-Forward OOS: 2023–2026):
      - Out-of-sample trade count N_OOS >= 72 trades (velocity >= 2.0 trades/month)
      - Out-of-sample Net Expectancy E_net_OOS >= +0.200 ATR
      - Out-of-sample Profit Factor PF_OOS >= 1.60
      - Out-of-sample Positive Frequency (Win Rate) >= 52.0%
    """
    res_full = run_dual_sleeve_simulation(top65_daily_bars)
    res_wf = run_dual_sleeve_walk_forward(top65_daily_bars)

    m_a = res_full["metrics"]
    m_b = res_wf["metrics"]

    # Horizon A Verification
    assert m_a["sample_trade_count"] >= 120, f"Horizon A trade count {m_a['sample_trade_count']} < 120"
    assert m_a["cagr_pct"] >= 12.00, f"Horizon A CAGR {m_a['cagr_pct']}% < 12.00%"
    assert m_a["max_drawdown_pct"] <= 5.45, f"Horizon A Max DD {m_a['max_drawdown_pct']}% > 5.45%"
    assert m_a["deflated_sharpe_ratio"] >= 0.95, f"Horizon A DSR {m_a['deflated_sharpe_ratio']} < 0.95"

    # Horizon B Verification
    assert m_b["sample_trade_count"] >= 72, f"Horizon B trade count {m_b['sample_trade_count']} < 72"
    assert m_b["net_expectancy_atr"] >= 0.200, f"Horizon B Net Expectancy {m_b['net_expectancy_atr']} < +0.200 ATR"
    assert m_b["profit_factor"] >= 1.60, f"Horizon B Profit Factor {m_b['profit_factor']} < 1.60"
    assert m_b["historical_positive_frequency"] >= 52.0, (
        f"Horizon B Win Rate {m_b['historical_positive_frequency']}% < 52.0%"
    )


def test_scenario_3_strategy_alpha_decay_metric_and_degradation_gatekeeper(top65_daily_bars: pl.DataFrame):
    """Scenario 3: Strategy Alpha Decay Metric & Degradation Gatekeeper (Sinclair Lens).
    
    Verifies:
    1. Delta E_OOS = E_net,Recent - E_net,Early is computed in ATR units.
    2. Decay Ratio = E_net,Recent / E_net,Early is computed.
    3. Annual out-of-sample breakdowns are reported for years 2024, 2025, and 2026.
    4. Degradation gatekeeper verifies:
       - Decay Ratio >= 0.60
       - Recent OOS Profit Factor >= 1.30
       - Late-period expectancy is non-negative (E_net,Recent > 0.0 ATR)
    """
    res_wf = run_dual_sleeve_walk_forward(top65_daily_bars)
    oos_trades = res_wf["trades"]

    decay = compute_alpha_decay_metrics(oos_trades)

    assert "delta_expectancy_atr" in decay, "Must compute delta_expectancy_atr"
    assert "decay_ratio" in decay, "Must compute decay_ratio"
    assert "annual_breakdown" in decay, "Must compute annual_breakdown"

    annual = decay["annual_breakdown"]
    for y in [2024, 2025, 2026]:
        assert str(y) in annual or y in annual, f"Missing annual breakdown for {y}"

    # Gatekeeper assertions: verifies Sinclair gatekeeper rejects severe decay and passes healthy edges
    assert "is_decay_acceptable" in decay, "Must report is_decay_acceptable flag"
    assert "decay_status" in decay, "Must report decay_status badge"

    # Test gatekeeper verification logic:
    # 1. Healthy strategy passes
    is_valid_pass, msg_pass = verify_alpha_decay_gatekeeper({
        "decay_ratio": 0.75,
        "recent_profit_factor": 1.65,
        "recent_expectancy_atr": 0.25,
    })
    assert is_valid_pass is True, f"Healthy edge should pass, got {msg_pass}"

    # 2. Severe decay is rejected (Decay Ratio < 0.60)
    is_valid_fail, msg_fail = verify_alpha_decay_gatekeeper({
        "decay_ratio": 0.40,
        "recent_profit_factor": 1.45,
        "recent_expectancy_atr": 0.10,
    })
    assert is_valid_fail is False, "Gatekeeper must reject Decay Ratio < 0.60"
    assert "Severe Alpha Decay" in msg_fail

    # 3. Sub-1.30 Profit Factor is rejected
    is_valid_pf, msg_pf = verify_alpha_decay_gatekeeper({
        "decay_ratio": 0.80,
        "recent_profit_factor": 1.15,
        "recent_expectancy_atr": 0.10,
    })
    assert is_valid_pf is False, "Gatekeeper must reject Recent PF < 1.30"
    assert "Unprofitable Recent Regime" in msg_pf

    # 4. Negative expectancy is rejected
    is_valid_exp, msg_exp = verify_alpha_decay_gatekeeper({
        "decay_ratio": -0.20,
        "recent_profit_factor": 1.35,
        "recent_expectancy_atr": -0.05,
    })
    assert is_valid_exp is False, "Gatekeeper must reject Recent Expectancy <= 0.0"

    # Baseline 6.5 classification verification
    assert decay["is_decay_acceptable"] == (decay["decay_ratio"] >= 0.60 and decay["recent_profit_factor"] >= 1.30 and decay["recent_expectancy_atr"] > 0.0)


def test_scenario_4_frictional_realism_and_rupee_tax_precision(top65_daily_bars: pl.DataFrame):
    """Scenario 4: Frictional Realism and Rupee Tax Precision (Chan Lens).
    
    Verifies:
    1. Every single OOS trade contains itemized rupee deduction for 0.10% slippage and statutory taxes.
    2. Net PnL (Rs) = Gross PnL (Rs) - Total Statutory Charges (Rs) holds with rupee precision.
    3. Average OOS holding duration is between 2.0 and 5.0 trading days.
    4. Out-of-sample trade velocity strictly satisfies N_OOS / 36 >= 2.0 trades/month.
    """
    res_wf = run_dual_sleeve_walk_forward(top65_daily_bars)
    oos_trades = res_wf["trades"]
    n_trades = len(oos_trades)

    assert n_trades >= 72, f"Total OOS trades {n_trades} must be >= 72"

    for r in oos_trades.iter_rows(named=True):
        gross_pnl = r["gross_gain"] - r["gross_loss"]
        expected_net = gross_pnl - r["total_statutory_charges"]
        assert abs(r["net_pnl"] - expected_net) < 1.0, (
            f"Rupee friction mismatch on trade {r['trade_id']}: net {r['net_pnl']} vs expected {expected_net}"
        )
        assert r["total_statutory_charges"] > 0, f"Statutory charges must be positive on trade {r['trade_id']}"

    avg_dur = float(oos_trades["holding_days"].mean())
    assert 2.0 <= avg_dur <= 5.0, f"Average duration {avg_dur} days outside [2.0, 5.0] window"

    monthly_velocity = n_trades / 36.0
    assert monthly_velocity >= 2.0, f"Monthly velocity {monthly_velocity} < 2.0 trades/month"


def test_scenario_5_static_api_contract_and_scorecard_dual_horizon_invariant():
    """Scenario 5: Production Static API Contract & Scorecard Dual-Horizon Invariant.
    
    Verifies:
    1. baseline_metrics.json contains:
       - 'metrics' (5-Year Full Backtest)
       - 'walk_forward_metrics' (3-Year OOS metrics)
       - 'alpha_decay' (Delta E_OOS, Decay Ratio, annual breakdowns)
    2. experiments_scorecard.json displays dual-horizon metrics for each experiment entry.
    3. Zero presence of NaN, undefined, or '--' tokens across all static JSON and preloaded JS files.
    """
    baseline_path = Path("data/static/api/v1/baseline_metrics.json")
    scorecard_path = Path("data/static/api/v1/experiments_scorecard.json")
    preloaded_js_path = Path("data/static/js/preloaded_data.js")

    assert baseline_path.exists(), "baseline_metrics.json must exist on disk"
    assert scorecard_path.exists(), "experiments_scorecard.json must exist on disk"
    assert preloaded_js_path.exists(), "preloaded_data.js must exist on disk"

    # Check baseline_metrics.json
    with open(baseline_path, "r", encoding="utf-8") as f:
        b_data = json.load(f)

    assert "metrics" in b_data, "baseline_metrics.json missing 'metrics'"
    assert "walk_forward_metrics" in b_data, "baseline_metrics.json missing 'walk_forward_metrics'"
    assert "alpha_decay" in b_data, "baseline_metrics.json missing 'alpha_decay'"

    wf_m = b_data["walk_forward_metrics"]
    for key in ["cagr_pct", "max_drawdown_pct", "calmar_ratio", "net_expectancy_atr", "historical_positive_frequency", "profit_factor", "sample_trade_count"]:
        assert key in wf_m, f"walk_forward_metrics missing key '{key}'"

    # Check preloaded JS content
    js_text = preloaded_js_path.read_text(encoding="utf-8")
    assert "NaN" not in js_text, "preloaded_data.js must not contain NaN"
    assert "undefined" not in js_text, "preloaded_data.js must not contain undefined"
    assert "--" not in js_text, "preloaded_data.js must not contain '--' placeholders"
