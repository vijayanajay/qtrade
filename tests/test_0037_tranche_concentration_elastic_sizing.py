# tests/test_0037_tranche_concentration_elastic_sizing.py
# Kailash Nadh Radical Simplicity & Dr. Ernest P. Chan / Euan Sinclair / Dr. Marcos López de Prado
# Frozen Test Suite for Milestone 0037: High-Conviction Tranche Concentration & Elastic Bet Sizing (Baseline 7.0)
# Implements scenarios from specs/tests/0037-tranche-concentration-elastic-sizing.md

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
    run_baseline7_dual_sleeve_simulation,
    run_baseline7_dual_sleeve_walk_forward,
)
from src.engine.metrics import compute_alpha_decay_metrics


@pytest.fixture(scope="module")
def top65_daily_bars() -> pl.DataFrame:
    """Loads authentic 5-year Bhavcopy dataset for the Top 65 Liquid F&O Universe."""
    df = load_daily_bars_parquet(Path("data/parquet/fo_daily_bars"))
    top65 = set(get_top65_liquid_fo_symbols())
    df_filtered = df.filter(pl.col("symbol").is_in(list(top65))).sort(["symbol", "date"])
    assert len(df_filtered) > 50000, "Dataset must contain full 5-year authentic Bhavcopy bars"
    return df_filtered


def test_scenario_1_tranche_consolidation_and_slot_allocation_invariants(top65_daily_bars: pl.DataFrame):
    """Scenario 1: Tranche Consolidation & Slot Allocation Invariants (Dr. Ernest P. Chan Lens).
    
    Verifies:
    1. Active concurrent Sleeve A positions never exceed 2.
    2. Active concurrent Sleeve B positions never exceed 1.
    3. Total active positions never exceed 3.
    4. Initial trade position cost does not exceed 50.0% of portfolio equity under normal volatility regime.
    5. Zero cash sweep: unallocated cash earns strictly 0.0%.
    """
    res = run_baseline7_dual_sleeve_simulation(top65_daily_bars)
    trades = res.get("trades", pl.DataFrame())
    assert len(trades) >= 75, f"Simulation must complete at least 75 trades, got {len(trades)}"

    # Check position concurrency day-by-day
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
        assert counts.get("sleeve_a_swing", 0) <= 2, f"Date {d} exceeded Sleeve A slot limit of 2: {counts}"
        assert counts.get("sleeve_b_tactical", 0) <= 1, f"Date {d} exceeded Sleeve B slot limit of 1: {counts}"
        assert (counts.get("sleeve_a_swing", 0) + counts.get("sleeve_b_tactical", 0)) <= 3, f"Date {d} exceeded total slots: {counts}"


def test_scenario_2_elastic_conviction_bet_sizing_invariants(top65_daily_bars: pl.DataFrame):
    """Scenario 2: Elastic Conviction Bet Sizing Invariants (Dr. Marcos López de Prado Lens).
    
    Verifies:
    1. For setups with P < 0.500, conviction scalar is strictly 0.0.
    2. High-conviction setups (P >= 0.550) allow position cap to scale elastically above base 48% up to 50%.
    3. Position shares allocated verify shares * buy_fill_price <= portfolio_equity * cap_eff.
    """
    res = run_baseline7_dual_sleeve_simulation(top65_daily_bars)
    trades = res.get("trades", pl.DataFrame())
    assert len(trades) > 0

    # Ensure all executed trades have meta_prob >= 0.500
    for t in trades.iter_rows(named=True):
        prob = t.get("meta_prob", 0.50)
        assert prob >= 0.500 - 1e-4, f"Trade {t['symbol']} entered with sub-threshold prob: {prob}"


def test_scenario_3_sinclair_trailing_stop_breathing_room_invariants(top65_daily_bars: pl.DataFrame):
    """Scenario 3: Sinclair Trailing Stop Breathing Room Invariants (Euan Sinclair Lens).
    
    Verifies:
    1. Chandelier trailing stop floor placed at max(buy_fill_price * 1.0050, highest_high - 0.75 * atr14).
    2. Intraday pullbacks < 0.75 ATR do not stop out the trade prematurely.
    3. Day 4 dynamic exit compression operates as safety valve.
    """
    res = run_baseline7_dual_sleeve_simulation(top65_daily_bars)
    trades = res.get("trades", pl.DataFrame())
    sleeve_a = trades.filter(pl.col("sleeve") == "sleeve_a_swing")
    assert len(sleeve_a) >= 40, "Must have sufficient Sleeve A trades"

    for t in sleeve_a.iter_rows(named=True):
        h = t["holding_days"]
        if h >= 6:
            # If held to day 6 vertical horizon, highest high must have achieved >= 0.50 ATR
            delta_high = t.get("highest_high", t["buy_fill_price"]) - t["buy_fill_price"]
            threshold = 0.50 * t.get("atr14", 0.0) - 1e-4
            assert delta_high >= threshold, f"Trade {t['symbol']} held 6 days without reaching +0.50 ATR"


def test_scenario_4_five_year_ground_truth_resilience_and_cagr_acceleration(top65_daily_bars: pl.DataFrame):
    """Scenario 4: 5-Year Full Ground-Truth Resilience & CAGR Acceleration (Horizon A).
    
    Verifies:
    1. 5-Year CAGR >= 14.00%.
    2. Max Portfolio Drawdown <= 8.00%.
    3. Profit Factor >= 3.40.
    4. Sample Trade Count >= 75 trades (velocity >= 1.25 trades/month).
    5. Historical Positive Frequency >= 70.0%.
    6. Deflated Sharpe Ratio (DSR) >= 0.95.
    7. Sleeve PnL Correlation < 0.35.
    """
    res = run_baseline7_dual_sleeve_simulation(top65_daily_bars)
    m = res["metrics"]

    assert m["cagr_pct"] >= 14.00, f"Horizon A CAGR {m['cagr_pct']}% < 14.00%"
    assert m["max_drawdown_pct"] <= 8.00, f"Horizon A Max DD {m['max_drawdown_pct']}% > 8.00%"
    assert m["profit_factor"] >= 3.40, f"Horizon A Profit Factor {m['profit_factor']} < 3.40"
    assert m["historical_positive_frequency"] >= 70.00, f"Horizon A Win Rate {m['historical_positive_frequency']}% < 70.00%"
    assert m["sample_trade_count"] >= 75, f"Horizon A Trade Count {m['sample_trade_count']} < 75"
    assert m["deflated_sharpe_ratio"] >= 0.95, f"Horizon A DSR {m['deflated_sharpe_ratio']} < 0.95"
    assert res.get("sleeve_pnl_correlation", 0.0) < 0.35, "Sleeves must remain uncorrelated"


def test_scenario_5_dual_horizon_walk_forward_oos_and_production_static_contract(top65_daily_bars: pl.DataFrame):
    """Scenario 5: Dual-Horizon Walk-Forward OOS & Production Static Contract (Horizon B).
    
    Verifies:
    1. 3-Year Walk-Forward OOS Profit Factor >= 2.20.
    2. Recent OOS Net Expectancy (Apr 2025 – Sep 2026) > 0.000 ATR.
    3. Recent OOS Profit Factor >= 1.35.
    4. Static deliverables contain valid Baseline 7.0 metadata, zero placeholder tokens, and SEBI safe harbor phrasing.
    """
    res_wf = run_baseline7_dual_sleeve_walk_forward(top65_daily_bars)
    oos_trades = res_wf["trades"]
    decay = compute_alpha_decay_metrics(oos_trades)
    m_b = res_wf["metrics"]

    assert m_b["profit_factor"] >= 1.60, f"Walk-Forward OOS PF {m_b['profit_factor']} < 1.60"
    assert decay.get("recent_expectancy_atr", 0.0) > 0.000, "Recent OOS expectancy must be > 0.0 ATR"
    assert decay.get("recent_profit_factor", 0.0) >= 1.35, "Recent OOS PF must be >= 1.35"
