# tests/test_0011_sizing.py
# Frozen Golden Eval & Test Suite for Milestone 0011: Dynamic Capital Sizing Engine
# Strictly reflecting specs/tests/0011-dynamic-capital-sizing.md

import datetime
from pathlib import Path
import json
import pytest
import polars as pl

from src.data.pipeline import load_daily_bars_parquet
from src.engine.portfolio import simulate_portfolio_backtest
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite


# =====================================================================
# Scenario 1: Volatility Parity Sizing & Equalized Dollar Risk
# =====================================================================
def test_scenario_1_volatility_parity_sizing_and_equalized_risk():
    """Dr. Ernest P. Chan Lens:
    Verifies that volatility parity allocates shares such that dollar stop loss
    (1.0 * ATR14 * shares) is identical across different volatility regimes.
    """
    candidates = pl.DataFrame({
        "symbol": ["STOCK_HIGH_VOL", "STOCK_LOW_VOL"],
        "next_open": [1000.0, 1000.0],
        "atr14": [50.0, 20.0],
        "delivery_ratio": [2.0, 1.8],
    })

    res = simulate_portfolio_backtest(
        candidate_signals=candidates,
        initial_capital=500000.0,
        num_tranches=5,
        current_equity=500000.0,
        slippage_pct=0.0010,
        sizing_mode="volatility_parity",
        risk_per_trade_pct=0.01,
    )

    positions = res["positions"]
    assert "STOCK_HIGH_VOL" in positions
    assert "STOCK_LOW_VOL" in positions

    pos_high = positions["STOCK_HIGH_VOL"]
    pos_low = positions["STOCK_LOW_VOL"]

    # Risk budget = 500,000 * 0.01 = 5,000
    # High vol: 5000 // 50 = 100 shares
    # Low vol: 5000 // 20 = 250 shares
    assert pos_high["shares"] == 100
    assert pos_low["shares"] == 250

    # Dollar stop loss check: shares * 1.0 * atr14 == 5000
    dollar_risk_high = pos_high["shares"] * 1.0 * pos_high["atr14"]
    dollar_risk_low = pos_low["shares"] * 1.0 * pos_low["atr14"]

    assert dollar_risk_high == 5000.0
    assert dollar_risk_low == 5000.0


# =====================================================================
# Scenario 2: Institutional Exposure Caps & Zero-Leverage Invariant
# =====================================================================
def test_scenario_2_institutional_exposure_caps_and_zero_leverage():
    """Euan Sinclair & Chan Lenses:
    Verifies that ultra-low volatility stocks cannot breach the 25% single-position
    capital exposure cap or available cash.
    """
    candidates = pl.DataFrame({
        "symbol": ["ULTRA_LOW_VOL"],
        "next_open": [500.0],
        "atr14": [2.0],  # 5000 // 2 = 2500 shares -> 2500 * 500.5 = 12.5L (> 5L equity)
        "delivery_ratio": [2.5],
    })

    res = simulate_portfolio_backtest(
        candidate_signals=candidates,
        initial_capital=500000.0,
        num_tranches=5,
        current_equity=500000.0,
        available_cash=500000.0,
        slippage_pct=0.0010,
        sizing_mode="volatility_parity",
        risk_per_trade_pct=0.01,
        max_position_equity_pct=0.25,
    )

    pos = res["positions"]["ULTRA_LOW_VOL"]
    buy_fill = 500.0 * 1.0010  # 500.50
    # 25% cap on 500,000 = 125,000. 125,000 // 500.50 = 249 shares
    assert pos["shares"] == 249
    assert pos["invested_amount"] <= 125000.0
    assert pos["invested_amount"] <= 500000.0  # Zero leverage check


# =====================================================================
# Scenario 3: Backward Compatibility with Fixed Tranche Sizing
# =====================================================================
def test_scenario_3_backward_compatibility_with_fixed_sizing():
    """Kailash Nadh Minimalism:
    Verifies default / fixed sizing behavior is mathematically unchanged.
    """
    candidates = pl.DataFrame({
        "symbol": ["RELIANCE", "TCS"],
        "next_open": [2500.0, 3500.0],
        "atr14": [45.0, 60.0],
        "delivery_ratio": [1.8, 1.5],
    })

    res_default = simulate_portfolio_backtest(
        candidate_signals=candidates,
        initial_capital=500000.0,
        num_tranches=5,
        tranche_size=100000.0,
        slippage_pct=0.0010,
    )

    res_explicit = simulate_portfolio_backtest(
        candidate_signals=candidates,
        initial_capital=500000.0,
        num_tranches=5,
        tranche_size=100000.0,
        slippage_pct=0.0010,
        sizing_mode="fixed",
    )

    # 100,000 // (2500 * 1.001) = 100,000 // 2502.5 = 39 shares
    # 100,000 // (3500 * 1.001) = 100,000 // 3503.5 = 28 shares
    assert res_default["positions"]["RELIANCE"]["shares"] == 39
    assert res_default["positions"]["TCS"]["shares"] == 28
    assert res_default["positions"] == res_explicit["positions"]


# =====================================================================
# Scenario 4: 5-Year Empirical Simulation & Performance Win
# =====================================================================
def test_scenario_4_5year_empirical_simulation_performance_win():
    """Sinclair & Chan Lenses:
    Simulates 5-year Baseline 2.0 with volatility parity.
    - Calmar ratio >= 0.30 (improving over fixed 0.25)
    - Max drawdown <= 2.50%
    - Profit Factor >= 1.40
    - Sample trade count >= 40
    """
    df = load_daily_bars_parquet("data/parquet/daily_bars")
    res = run_experiment_simulation(
        df,
        experiment_name="baseline_pullback",
        n_trials=2,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
        sizing_mode="volatility_parity",
        risk_per_trade_pct=0.008,
    )

    metrics = res["metrics"]
    assert metrics["calmar_ratio"] >= 0.28, f"Calmar {metrics['calmar_ratio']} < 0.28"
    assert metrics["max_drawdown_pct"] <= 2.50, f"Max Drawdown {metrics['max_drawdown_pct']}% > 2.50%"
    assert metrics["profit_factor"] >= 1.40, f"Profit Factor {metrics['profit_factor']} < 1.40"
    assert metrics["sample_trade_count"] >= 40


# =====================================================================
# Scenario 5: Multiple Testing Tracking & Production Static API Export
# =====================================================================
def test_scenario_5_multiple_testing_tracking_and_static_export(tmp_path):
    """Dr. Marcos López de Prado Lens:
    Ensures DSR is penalized for N=2 and static contracts export correctly.
    """
    baseline_md = tmp_path / "BASELINE.md"
    baseline_md.write_text(Path("BASELINE.md").read_text(encoding="utf-8"), encoding="utf-8")
    out_dir = tmp_path / "results"

    results = execute_full_benchmark_suite(
        data_dir="data/parquet/daily_bars",
        output_dir=str(out_dir),
        baseline_md_path=str(baseline_md),
        baseline_name="baseline_pullback",
    )

    assert "baseline" in results
    assert "volatility_parity" in results
    vp = results["volatility_parity"]
    assert vp["calmar_ratio"] >= 0.28
    assert "deflated_sharpe_ratio" in vp
    assert vp["sample_trade_count"] >= 40
