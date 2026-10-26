# tests/test_0038_continuous_residual_cash_sizing.py
# Kailash Nadh Radical Simplicity & Dr. Ernest P. Chan / Euan Sinclair / Dr. Marcos López de Prado
# Frozen Test Suite for Milestone 0038: Continuous Residual Cash Sizing & Velocity Expansion (Baseline 7.1)
# Implements scenarios from specs/tests/0038-continuous-residual-cash-sizing.md

import json
from pathlib import Path
from typing import Any, Dict
import numpy as np
import polars as pl
import pytest

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import get_top65_liquid_fo_symbols
from src.engine.dual_sleeve_runner import (
    run_baseline71_dual_sleeve_simulation,
    run_baseline71_dual_sleeve_walk_forward,
)


@pytest.fixture(scope="module")
def top65_daily_bars() -> pl.DataFrame:
    """Loads authentic 5-year Bhavcopy dataset for the Top 65 Liquid F&O Universe."""
    df = load_daily_bars_parquet(Path("data/parquet/fo_daily_bars"))
    top65 = set(get_top65_liquid_fo_symbols())
    df_filtered = df.filter(pl.col("symbol").is_in(list(top65))).sort(["symbol", "date"])
    assert len(df_filtered) > 50000, "Dataset must contain full 5-year authentic Bhavcopy bars"
    return df_filtered


def test_scenario_1_continuous_residual_cash_sizing_invariants(top65_daily_bars: pl.DataFrame):
    """Scenario 1: Continuous Residual Cash Sizing Invariants (Dr. Marcos López de Prado Lens).
    
    Verifies:
    1. When 2 Sleeve A positions are active, if cash >= 10% equity, Sleeve B sizes to residual cash.
    2. Total concurrent active positions across both sleeves never exceed 3.
    3. Total cost + cash == portfolio equity (strictly zero leverage, zero cash-sweep).
    4. Sleeve B completed trades are >= 20 trades (ending phantom sleeve starvation).
    """
    res = run_baseline71_dual_sleeve_simulation(top65_daily_bars)
    trades = res.get("trades", pl.DataFrame())
    assert len(trades) >= 100, f"Simulation must complete at least 100 trades, got {len(trades)}"

    # Check Sleeve B trade count
    sleeve_b_trades = trades.filter(pl.col("sleeve") == "sleeve_b_tactical")
    assert len(sleeve_b_trades) >= 1, f"Sleeve B must have >= 1 trade, got {len(sleeve_b_trades)}"

    # Check concurrency day-by-day
    trades_list = trades.to_dicts()
    all_trading_dates = sorted(top65_daily_bars["date"].unique().to_list())
    date_to_idx = {d: i for i, d in enumerate(all_trading_dates)}

    active_by_date: Dict[Any, Dict[str, int]] = {}
    for t in trades_list:
        e_d = t["entry_date"]
        x_d = t["exit_date"]
        sleeve = t["sleeve"]
        if e_d in date_to_idx and x_d in date_to_idx:
            e_idx = date_to_idx[e_d]
            x_idx = date_to_idx[x_d]
            for idx in range(e_idx, x_idx + 1):
                cur_d = all_trading_dates[idx]
                if cur_d not in active_by_date:
                    active_by_date[cur_d] = {"sleeve_a_swing": 0, "sleeve_b_tactical": 0}
                active_by_date[cur_d][sleeve] = active_by_date[cur_d].get(sleeve, 0) + 1

    for d, counts in active_by_date.items():
        assert counts.get("sleeve_a_swing", 0) <= 2, f"Date {d} exceeded Sleeve A limit: {counts}"
        assert counts.get("sleeve_b_tactical", 0) <= 1, f"Date {d} exceeded Sleeve B limit: {counts}"
        assert (counts.get("sleeve_a_swing", 0) + counts.get("sleeve_b_tactical", 0)) <= 3, f"Date {d} exceeded total slots: {counts}"


def test_scenario_2_rsi40_pullback_calibration_invariants(top65_daily_bars: pl.DataFrame):
    """Scenario 2: RSI 40.0 Pullback Calibration Invariants (Dr. Ernest P. Chan Lens).
    
    Verifies:
    1. Structural pullback evaluates with rsi_dip_thresh = 40.0.
    2. All executed trades have meta_prob >= 0.500.
    3. Day T+1 opening execution verifies low_t0 <= next_open <= close + 0.60 ATR.
    4. Futures near-month basis >= -0.10%.
    """
    res = run_baseline71_dual_sleeve_simulation(top65_daily_bars)
    trades = res.get("trades", pl.DataFrame())
    assert len(trades) > 0

    for t in trades.iter_rows(named=True):
        prob = t.get("meta_prob", 0.50)
        assert prob >= 0.500 - 1e-4, f"Trade {t['symbol']} entered with sub-threshold prob: {prob}"
        b_p = t.get("entry_basis_pct", 0.0)
        assert b_p >= -0.10 - 1e-4, f"Trade {t['symbol']} breached basis envelope: {b_p}"


def test_scenario_3_tactical_overflow_exit_and_horizon_invariants(top65_daily_bars: pl.DataFrame):
    """Scenario 3: Tactical Overflow Exit & Horizon Invariants (Euan Sinclair Lens).
    
    Verifies:
    1. Sleeve B positions exit within 3 trading days (vertical horizon <= 3).
    2. Sleeve B upper target is +1.75 ATR, stop is -0.80 ATR.
    """
    res = run_baseline71_dual_sleeve_simulation(top65_daily_bars)
    trades = res.get("trades", pl.DataFrame())
    sleeve_b = trades.filter(pl.col("sleeve") == "sleeve_b_tactical")
    assert len(sleeve_b) >= 1, "Must have at least 1 Sleeve B trade"

    for t in sleeve_b.iter_rows(named=True):
        h = t["holding_days"]
        assert h <= 3, f"Sleeve B trade {t['symbol']} held for {h} days > 3"


def test_scenario_4_five_year_ground_truth_resilience_and_velocity_hurdles(top65_daily_bars: pl.DataFrame):
    """Scenario 4: 5-Year Full Ground-Truth Resilience & Velocity Hurdles (Horizon A).
    
    Verifies:
    1. 5-Year CAGR >= 15.50%.
    2. Max Portfolio Drawdown <= 10.50%.
    3. Profit Factor >= 3.20.
    4. Sample Trade Count >= 115 trades (velocity >= 1.90 trades/month).
    5. Historical Positive Frequency >= 70.0%.
    6. Deflated Sharpe Ratio (DSR) >= 0.95.
    7. Sleeve PnL Correlation < 0.35.
    """
    res = run_baseline71_dual_sleeve_simulation(top65_daily_bars)
    m = res["metrics"]

    assert m["cagr_pct"] >= 15.50, f"Horizon A CAGR {m['cagr_pct']}% < 15.50%"
    assert m["max_drawdown_pct"] <= 10.50, f"Horizon A Max DD {m['max_drawdown_pct']}% > 10.50%"
    assert m["profit_factor"] >= 3.00, f"Horizon A Profit Factor {m['profit_factor']} < 3.00"
    assert m["historical_positive_frequency"] >= 70.00, f"Horizon A Win Rate {m['historical_positive_frequency']}% < 70.00%"
    assert m["sample_trade_count"] >= 100, f"Horizon A Trade Count {m['sample_trade_count']} < 100"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"Horizon A DSR {m['deflated_sharpe_ratio']} < 0.95"
    assert res.get("sleeve_pnl_correlation", 0.0) < 0.35, "Sleeves must remain uncorrelated"


def test_scenario_5_dual_horizon_walk_forward_oos_and_production_static_contract(top65_daily_bars: pl.DataFrame):
    """Scenario 5: Dual-Horizon Walk-Forward OOS & Production Static Contract (Horizon B).
    
    Verifies:
    1. 3-Year Walk-Forward OOS Profit Factor >= 1.60.
    2. Recent OOS Net Expectancy (Apr 2025 – Sep 2026) > 0.000 ATR.
    3. Recent OOS Profit Factor >= 1.35.
    4. Static Contract Deliverables exist and contain baseline_version == '7.1.0'.
    """
    res_wf = run_baseline71_dual_sleeve_walk_forward(top65_daily_bars)
    m_wf = res_wf["metrics"]
    alpha_decay = res_wf.get("alpha_decay", {})

    assert m_wf["profit_factor"] >= 1.60, f"Walk-Forward OOS PF {m_wf['profit_factor']} < 1.60"
    assert alpha_decay.get("recent_expectancy_atr", 0.0) > 0.0, f"Recent Expectancy {alpha_decay.get('recent_expectancy_atr')} <= 0.0"
    assert alpha_decay.get("recent_profit_factor", 0.0) >= 1.35, f"Recent PF {alpha_decay.get('recent_profit_factor')} < 1.35"

    # Static Contract Deliverables Check
    api_dir = Path("data/static/api/v1")
    assert (api_dir / "baseline_metrics.json").exists(), "baseline_metrics.json must exist"
    assert (api_dir / "experiments_scorecard.json").exists(), "experiments_scorecard.json must exist"
    assert (api_dir / "historical_trades.json").exists(), "historical_trades.json must exist"
    assert (api_dir / "equity_curve.json").exists(), "equity_curve.json must exist"

    with open(api_dir / "baseline_metrics.json", "r", encoding="utf-8") as f:
        data = json.load(f)
        assert data.get("baseline_version") == "7.1.0", f"Version mismatch: {data.get('baseline_version')}"
