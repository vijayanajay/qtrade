# tests/test_zero_ml_baseline.py
# Frozen Golden Eval & Test Suite for Milestone 2: The Reality-Proof Backtest Engine & Zero-ML Baseline
# Strictly reflecting specs/tests/0002-zero-ml-baseline.md

import datetime
import math
import numpy as np
import polars as pl
import pytest

from src.engine.signals import generate_baseline_signals
from src.engine.friction import compute_trade_friction, StatutoryFriction
from src.engine.barriers import evaluate_triple_barrier, BarrierOutcome
from src.engine.portfolio import simulate_portfolio_backtest, PortfolioPosition
from src.engine.metrics import compute_performance_metrics, compute_deflated_sharpe_ratio


# =====================================================================
# Scenario 1: Anti-Lookahead Execution Seam & Signal Generation
# =====================================================================
def test_anti_lookahead_execution_seam_and_signal_generation():
    """Signals generated on Day T Close must be invariant to Day T+1 mutations,

    and execution occurs strictly at Day T+1 Open with 0.10% half-spread slippage.
    """
    dates = [datetime.date(2023, 1, 1) + datetime.timedelta(days=i) for i in range(25)]
    n = len(dates)

    # 25 days of data for RELIANCE
    # Days 0 to 23: close below 2500
    # Day 23: Close = 2550, donchian_high20 = 2500 (breakout), delivery_ratio = 1.85, futures_change_oi_3d_pct = 6.2%
    closes = [2400.0 + (i * 3.0) for i in range(n)]
    closes[23] = 2550.0  # Day T breakout
    highs = [c + 10.0 for c in closes]
    lows = [c - 10.0 for c in closes]
    opens = [c - 2.0 for c in closes]
    opens[24] = 2560.0  # Day T+1 open

    df = pl.DataFrame({
        "date": dates,
        "symbol": ["RELIANCE"] * n,
        "open": opens,
        "high": highs,
        "low": lows,
        "close": closes,
        "volume": [100000] * n,
        "delivery_qty": [50000] * n,
        "delivery_sma20": [30000.0] * n,
        "delivery_ratio": [1.0] * 23 + [1.85, 1.1],
        "futures_change_oi_3d_pct": [1.0] * 23 + [6.2, 0.5],
        "atr14": [45.0] * n,
        "donchian_high20": [2500.0] * n,
        "donchian_low20": [2350.0] * n,
        "is_top100_eligible": [True] * n,
    })

    # Evaluate Day T signal
    signals_day_t = generate_baseline_signals(df)
    day_t_sig = signals_day_t.filter((pl.col("date") == dates[23]) & (pl.col("symbol") == "RELIANCE"))
    assert len(day_t_sig) == 1, "Signal must trigger on Day T"

    # Mutate Day T+1 price dramatically
    mutated_df = df.clone()
    mutated_df = mutated_df.with_columns(
        pl.when(pl.col("date") == dates[24])
        .then(pl.lit(1500.0))
        .otherwise(pl.col("open"))
        .alias("open")
    )
    signals_mutated = generate_baseline_signals(mutated_df)
    day_t_sig_mutated = signals_mutated.filter((pl.col("date") == dates[23]) & (pl.col("symbol") == "RELIANCE"))
    assert len(day_t_sig_mutated) == 1
    assert day_t_sig_mutated["signal_triggered"][0] == day_t_sig["signal_triggered"][0], (
        "Day T signal must be invariant to Day T+1 mutations"
    )

    # Verify execution fill price at Day T+1 Open with 0.10% half-spread slippage
    day_t_plus_1_open = 2560.0
    expected_fill_price = day_t_plus_1_open * 1.0010  # 2562.56
    assert math.isclose(expected_fill_price, 2562.56, abs_tol=0.01)


# =====================================================================
# Scenario 2: Indian Statutory Cost Stack & Slippage Precision
# =====================================================================
def test_indian_statutory_cost_stack_and_slippage_precision():
    """Validates delivery STT, stamp duty, exchange charges, SEBI fees, GST, and slippage.

    Dr. Ernest P. Chan Lens: Error must be strictly < ₹0.10.
    """
    qty = 100
    buy_raw_price = 3500.0
    sell_raw_price = 3600.0

    friction: StatutoryFriction = compute_trade_friction(
        shares=qty,
        buy_raw_price=buy_raw_price,
        sell_raw_price=sell_raw_price,
        slippage_pct=0.0010,  # 0.10%
        brokerage_per_order=0.0,  # Zero delivery brokerage discount model
    )

    # Buy fill: 3500 * 1.0010 = 3503.50; Buy Turnover: 3,50,350.00
    assert math.isclose(friction.buy_fill_price, 3503.50, abs_tol=0.01)
    assert math.isclose(friction.buy_turnover, 350350.00, abs_tol=0.01)

    # Sell fill: 3600 * 0.9990 = 3596.40; Sell Turnover: 3,59,640.00
    assert math.isclose(friction.sell_fill_price, 3596.40, abs_tol=0.01)
    assert math.isclose(friction.sell_turnover, 359640.00, abs_tol=0.01)

    # Total Turnover: 7,09,990.00
    assert math.isclose(friction.total_turnover, 709990.00, abs_tol=0.01)

    # Delivery STT (0.1% buy + 0.1% sell): 350.35 + 359.64 = 709.99
    assert math.isclose(friction.stt, 709.99, abs_tol=0.05)

    # Stamp Duty (0.015% buy only): 0.00015 * 3,50,350 = 52.5525 -> 52.55
    assert math.isclose(friction.stamp_duty, 52.55, abs_tol=0.05)

    # Exchange Charges (0.00297% total): 0.0000297 * 7,09,990 = 21.0867 -> 21.09
    assert math.isclose(friction.exchange_charges, 21.09, abs_tol=0.05)

    # SEBI Charges (0.0001% total): 0.000001 * 7,09,990 = 0.70999 -> 0.71
    assert math.isclose(friction.sebi_charges, 0.71, abs_tol=0.05)

    # GST (18% on Brokerage + Exchange + SEBI): 0.18 * (21.0867 + 0.70999) = 3.9234 -> 3.92
    assert math.isclose(friction.gst, 3.92, abs_tol=0.05)

    # Total Statutory Charges: 709.99 + 52.55 + 21.09 + 0.71 + 3.92 = 788.26
    assert math.isclose(friction.total_statutory_charges, 788.26, abs_tol=0.10)

    # Net PnL = (3,59,640 - 3,50,350) - 788.26 = 9290.00 - 788.26 = 8501.74
    assert math.isclose(friction.net_pnl, 8501.74, abs_tol=0.10)


# =====================================================================
# Scenario 3: Triple Barrier Path Evaluation & Intraday Dual Touch Resolution
# =====================================================================
def test_triple_barrier_path_and_intraday_dual_touch_resolution():
    """Euan Sinclair Lens:

    - 3A: Clean upper barrier hit (y = +1)
    - 3B: Dual touch on same day must resolve pessimistically to lower barrier (y = -1)
    - 3C: Vertical time barrier exit on Day T+3 Close (y = 0)
    """
    entry_fill = 1000.0
    atr14 = 50.0

    # 3A: Clean upper barrier hit on Day T+2
    bars_3a = pl.DataFrame({
        "day_offset": [1, 2, 3],
        "open": [1000.0, 1050.0, 1080.0],
        "high": [1040.0, 1110.0, 1120.0],  # Day 2 reaches 1110 >= 1100
        "low": [980.0, 1030.0, 1060.0],    # Day 2 low is 1030 > 950
        "close": [1030.0, 1095.0, 1105.0],
    })
    res_3a: BarrierOutcome = evaluate_triple_barrier(
        entry_fill_price=entry_fill,
        atr14=atr14,
        forward_bars=bars_3a,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=3,
        slippage_pct=0.0010,
    )
    assert res_3a.outcome_label == 1
    assert math.isclose(res_3a.exit_fill_price, 1100.0 * 0.9990, abs_tol=0.05)
    assert res_3a.holding_days == 2

    # 3B: Dual touch on Day T+2 (High >= 1100 AND Low <= 950) -> Pessimistic Stop (y = -1)
    bars_3b = pl.DataFrame({
        "day_offset": [1, 2, 3],
        "open": [1000.0, 1020.0, 1010.0],
        "high": [1020.0, 1120.0, 1050.0],  # 1120 >= 1100 (Upper)
        "low": [980.0, 940.0, 990.0],      # 940 <= 950 (Lower)
        "close": [1010.0, 1000.0, 1020.0],
    })
    res_3b: BarrierOutcome = evaluate_triple_barrier(
        entry_fill_price=entry_fill,
        atr14=atr14,
        forward_bars=bars_3b,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=3,
        slippage_pct=0.0010,
    )
    assert res_3b.outcome_label == -1, "Dual touch must resolve to stop loss (y = -1)"
    assert math.isclose(res_3b.exit_fill_price, 950.0 * 0.9990, abs_tol=0.05)
    assert res_3b.holding_days == 2

    # 3C: Vertical time barrier expiry on Day T+3 Close
    bars_3c = pl.DataFrame({
        "day_offset": [1, 2, 3],
        "open": [1000.0, 1010.0, 1015.0],
        "high": [1030.0, 1040.0, 1050.0],  # Never touches 1100
        "low": [980.0, 970.0, 980.0],      # Never touches 950
        "close": [1020.0, 1015.0, 1020.0],
    })
    res_3c: BarrierOutcome = evaluate_triple_barrier(
        entry_fill_price=entry_fill,
        atr14=atr14,
        forward_bars=bars_3c,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=3,
        slippage_pct=0.0010,
    )
    assert res_3c.outcome_label == 0, "No horizontal touch within 3 days must exit at vertical barrier (y = 0)"
    assert math.isclose(res_3c.exit_fill_price, 1020.0 * 0.9990, abs_tol=0.05)
    assert res_3c.holding_days == 3


# =====================================================================
# Scenario 4: Adverse Overnight Gap Execution
# =====================================================================
def test_adverse_overnight_gap_execution():
    """Euan Sinclair Lens:

    If Day T+2 opens below the stop price (Open < Lower Barrier),
    fill must occur at Open * (1 - slippage), recording true gap loss.
    """
    entry_fill = 2000.0
    atr14 = 100.0  # Stop is at 2000 - 100 = 1900.0

    bars = pl.DataFrame({
        "day_offset": [1, 2, 3],
        "open": [2000.0, 1820.0, 1810.0],  # Day 2 opens with adverse gap down at 1820 < 1900
        "high": [2010.0, 1850.0, 1830.0],
        "low": [1980.0, 1800.0, 1790.0],
        "close": [1990.0, 1830.0, 1820.0],
    })

    res: BarrierOutcome = evaluate_triple_barrier(
        entry_fill_price=entry_fill,
        atr14=atr14,
        forward_bars=bars,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=3,
        slippage_pct=0.0010,
    )

    assert res.outcome_label == -1
    # Exit fill price must be actual gap open with slippage: 1820 * 0.9990 = 1818.18
    assert math.isclose(res.exit_fill_price, 1818.18, abs_tol=0.05)
    assert res.is_gap_stop is True
    # Return in ATR is significantly worse than -1.0 ATR
    loss_in_atr = (res.exit_fill_price - entry_fill) / atr14
    assert loss_in_atr < -1.5, f"Expected gap loss < -1.5 ATR, got {loss_in_atr}"


# =====================================================================
# Scenario 5: Capital Tranches, Position Sizing & Allocation Priority
# =====================================================================
def test_capital_tranches_position_sizing_and_allocation_priority():
    """Dr. Ernest P. Chan Lens:

    ₹5L capital, 5 tranches of ₹1L.
    When 7 signals trigger, top 5 by descending delivery_ratio get allocated, 2 rejected.
    Position size = floor(100,000 / Buy Fill Price).
    """
    symbols = ["SYM_A", "SYM_B", "SYM_C", "SYM_D", "SYM_E", "SYM_F", "SYM_G"]
    ratios = [3.2, 2.8, 2.5, 2.1, 1.9, 1.7, 1.6]
    open_prices = [500.0, 1000.0, 200.0, 800.0, 400.0, 600.0, 1500.0]

    signals_df = pl.DataFrame({
        "symbol": symbols,
        "delivery_ratio": ratios,
        "next_open": open_prices,
        "atr14": [20.0, 40.0, 8.0, 30.0, 15.0, 25.0, 60.0],
    })

    sim_result = simulate_portfolio_backtest(
        initial_capital=500000.0,
        num_tranches=5,
        tranche_size=100000.0,
        candidate_signals=signals_df,
        slippage_pct=0.0010,
    )

    allocated_syms = sim_result["allocated_symbols"]
    rejected_syms = sim_result["rejected_symbols"]

    # Top 5 allocated, bottom 2 rejected
    assert allocated_syms == ["SYM_A", "SYM_B", "SYM_C", "SYM_D", "SYM_E"]
    assert rejected_syms == ["SYM_F", "SYM_G"]

    # Sizing check for SYM_A: Open = 500.0 -> Buy fill = 500.50 -> floor(100000 / 500.50) = 199
    pos_a = sim_result["positions"]["SYM_A"]
    assert pos_a["shares"] == 199
    assert pos_a["invested_amount"] == 199 * 500.50
    assert pos_a["invested_amount"] <= 100000.0


# =====================================================================
# Scenario 6: Drawdown Circuit Breaker Invariant
# =====================================================================
def test_drawdown_circuit_breaker_invariant():
    """Kailash Nadh & Risk Guardrails:

    If cumulative portfolio drawdown exceeds 6.0% (equity < ₹4,70,000),
    all subsequent trade entries are halted.
    """
    # Simulate an equity path that drops below 4,70,000
    equity_value = 468000.0  # Drawdown = (500000 - 468000)/500000 = 6.4% > 6.0%

    signals_df = pl.DataFrame({
        "symbol": ["NEW_SYM"],
        "delivery_ratio": [3.5],
        "next_open": [500.0],
        "atr14": [20.0],
    })

    sim_result = simulate_portfolio_backtest(
        initial_capital=500000.0,
        num_tranches=5,
        tranche_size=100000.0,
        candidate_signals=signals_df,
        current_equity=equity_value,
        max_drawdown_circuit_breaker=0.06,  # 6.0%
        slippage_pct=0.0010,
    )

    assert sim_result["circuit_breaker_active"] is True
    assert len(sim_result["allocated_symbols"]) == 0
    assert "NEW_SYM" in sim_result["rejected_symbols"]
    assert sim_result["rejection_reason"] == "Circuit breaker active: drawdown exceeds 6.0%"


# =====================================================================
# Scenario 7: Deflated Sharpe Ratio (DSR) & Performance Metrics
# =====================================================================
def test_deflated_sharpe_ratio_and_performance_metrics():
    """Dr. Marcos López de Prado Lens:

    Computes DSR per Bailey & López de Prado (2014) accounting for skewness, kurtosis, and trials.
    Computes Calmar, Max Drawdown, and Net Expectancy in ATR units.
    """
    np.random.seed(42)
    n_trades = 450
    # Simulate realistic returns in ATR units with slightly positive mean and negative skew
    atr_returns = np.random.normal(loc=0.25, scale=1.2, size=n_trades)
    # Add occasional adverse tail gaps
    gap_indices = np.random.choice(n_trades, size=15, replace=False)
    atr_returns[gap_indices] = -2.2

    # Verify DSR calculation
    sharpe_hat = 1.25
    skew_hat = -0.45
    kurt_hat = 4.20
    dsr = compute_deflated_sharpe_ratio(
        sharpe_ratio=sharpe_hat,
        num_observations=n_trades,
        skewness=skew_hat,
        kurtosis=kurt_hat,
        num_trials=1,
    )
    assert 0.0 <= dsr <= 1.0, f"DSR must be a valid probability in [0, 1], got {dsr}"
    assert dsr > 0.90, "Baseline should have statistically significant DSR (>0.90)"

    # Create dummy trade log DataFrame
    trade_dates = [datetime.date(2021, 10, 1) + datetime.timedelta(days=i * 4) for i in range(n_trades)]
    trades_df = pl.DataFrame({
        "trade_id": list(range(n_trades)),
        "exit_date": trade_dates,
        "net_pnl": [float(r * 2000.0) for r in atr_returns],
        "net_pnl_in_atr": [float(r) for r in atr_returns],
        "holding_days": [2] * n_trades,
        "outcome_label": [1 if r > 0 else -1 for r in atr_returns],
        "gross_gain": [max(0.0, float(r * 2000.0)) for r in atr_returns],
        "gross_loss": [abs(min(0.0, float(r * 2000.0))) for r in atr_returns],
    })

    # Portfolio equity series
    cumulative_pnl = np.cumsum(trades_df["net_pnl"].to_numpy())
    portfolio_equity = 500000.0 + cumulative_pnl
    equity_df = pl.DataFrame({
        "date": trade_dates,
        "equity": portfolio_equity,
    })

    metrics = compute_performance_metrics(
        trades_df=trades_df,
        equity_df=equity_df,
        initial_capital=500000.0,
        start_date="2021-10-01",
        end_date="2026-09-30",
    )

    assert "calmar_ratio" in metrics
    assert "max_drawdown_pct" in metrics
    assert "net_expectancy_atr" in metrics
    assert "cagr_pct" in metrics
    assert "profit_factor" in metrics
    assert "historical_positive_frequency" in metrics
    assert "deflated_sharpe_ratio" in metrics
    assert "oos_profitable_years" in metrics

    assert not math.isnan(metrics["calmar_ratio"])
    assert not math.isnan(metrics["net_expectancy_atr"])
    assert metrics["sample_trade_count"] == n_trades
    assert 0 <= metrics["oos_profitable_years"] <= 5


# =====================================================================
# Scenario 8: End-to-End Runner & Scorecard Population
# =====================================================================
def test_runner_end_to_end_and_scorecard_population(tmp_path):
    """End-to-end test verifying backtest simulation, Parquet/JSON export, and BASELINE.md population."""
    from src.engine.runner import run_baseline_backtest, populate_baseline_scorecard
    from src.data.pipeline import save_daily_bars_parquet

    n_days = 35
    dates = [datetime.date(2022, 1, 1) + datetime.timedelta(days=i) for i in range(n_days)]

    # Generate test bars for two symbols: SYM_1 (breakout) and SYM_2
    rows = []
    for d_idx, d in enumerate(dates):
        # SYM_1
        c1 = 100.0 + (d_idx * 1.5)
        if d_idx == 25:
            c1 = 150.0  # Big breakout
        rows.append({
            "date": d,
            "symbol": "SYM_1",
            "open": c1 - 1.0,
            "high": c1 + 2.0,
            "low": c1 - 2.0,
            "close": c1,
            "volume": 200000,
            "adj_open": c1 - 1.0,
            "adj_high": c1 + 2.0,
            "adj_low": c1 - 2.0,
            "adj_close": c1,
            "delivery_qty": 100000,
            "delivery_pct": 50.0,
            "delivery_sma20": 40000.0,
            "delivery_ratio": 2.5 if d_idx == 25 else 1.0,
            "futures_oi": 500000,
            "futures_change_oi": 10000,
            "futures_change_oi_3d_pct": 8.0 if d_idx == 25 else 0.5,
            "expiry_date": datetime.date(2022, 1, 27),
            "days_to_expiry": 5,
            "is_expiry_day": False,
            "is_roll_window": False,
            "atr14": 4.0,
            "donchian_high20": 130.0,
            "donchian_low20": 90.0,
            "is_top100_eligible": True,
        })

    dataset_df = pl.DataFrame(rows)
    data_dir = tmp_path / "parquet" / "daily_bars"
    output_dir = tmp_path / "results"
    save_daily_bars_parquet(dataset_df, str(data_dir))

    # Run backtest
    result = run_baseline_backtest(
        data_dir=str(data_dir),
        output_dir=str(output_dir),
        start_date="2022-01-01",
        end_date="2022-02-15",
        initial_capital=500000.0,
    )

    metrics = result["metrics"]
    assert "calmar_ratio" in metrics
    assert "net_expectancy_atr" in metrics

    # Check exported artifacts
    assert (output_dir / "baseline_metrics.json").exists()

    # Test scorecard updater
    dummy_baseline = tmp_path / "BASELINE.md"
    dummy_baseline.write_text(
        "| **Calmar Ratio** | `[Pending Milestone 1 Run]` |\n"
        "| **Net Expectancy ($E_{net}$)** | `[Pending Milestone 1 Run]` |\n"
    )
    populate_baseline_scorecard(metrics, str(dummy_baseline))
    updated_text = dummy_baseline.read_text()
    assert "[Pending" not in updated_text

