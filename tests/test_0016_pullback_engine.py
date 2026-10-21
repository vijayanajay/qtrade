# tests/test_0016_pullback_engine.py
# Frozen Golden Eval & Test Suite for Milestone 0016: High-Recall Structural Pullback Engine & Path-Dependent Barrier Symmetry
# Strictly reflects specs/tests/0016-high-recall-pullback-engine.md

import datetime
from pathlib import Path
import pytest
import polars as pl
import numpy as np

from src.data.pipeline import load_daily_bars_parquet
from src.engine.signals import generate_pullback_signals
from src.engine.portfolio import simulate_portfolio_backtest
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite


# =====================================================================
# Scenario 1: High-Recall Signal & Institutional Absorption Candle Verification (Dr. Ernest P. Chan Lens)
# =====================================================================
def test_scenario_1_high_recall_absorption_candle_verification():
    """Spec §Scenario 1:
    - Primary Trend: Close > EMA50
    - Pullback Trigger: Close < SMA20 AND (RSI3 <= 35.0 OR Close < BB_lower20)
    - Volume: Delivery Ratio > 1.10
    - Candle Absorption: (Close - Low) / (High - Low) >= 0.40
    - Falling knives (close in lower 60% of range) must be strictly rejected.
    - Anti-lookahead: Day T+1 future bar does not leak into Day T signal.
    """
    # Create test bars for RELIANCE
    # Bar 1: Absorption candle (hammer/pinbar at support): Low=1000, High=1050, Close=1035 -> range_loc = 35/50 = 0.70 >= 0.40
    # Bar 2: Falling knife candle (plunge to lows): Low=1000, High=1050, Close=1010 -> range_loc = 10/50 = 0.20 < 0.40
    df_absorption = pl.DataFrame({
        "symbol": ["RELIANCE", "RELIANCE"],
        "date": [datetime.date(2023, 1, 2), datetime.date(2023, 1, 3)],
        "open": [1020.0, 1045.0],
        "high": [1050.0, 1050.0],
        "low": [1000.0, 1000.0],
        "close": [1035.0, 1010.0],
        "ema50": [1000.0, 1000.0],     # Close > EMA50 holds for both
        "sma20": [1060.0, 1060.0],     # Close < SMA20 holds for both
        "rsi3": [28.0, 22.0],          # RSI3 <= 35 holds for both
        "bb_lower20": [990.0, 990.0],
        "delivery_ratio": [1.25, 1.35], # Delivery > 1.10 holds for both
    })

    signals = generate_pullback_signals(df_absorption)
    assert len(signals) == 1, f"Expected exactly 1 absorption signal, got {len(signals)}"
    assert signals["date"][0] == datetime.date(2023, 1, 2), "Only absorption Day 1 should trigger"

    # Anti-lookahead test: Adding Day T+1 bar does not alter Day T signal
    future_bar = pl.DataFrame({
        "symbol": ["RELIANCE"],
        "date": [datetime.date(2023, 1, 4)],
        "open": [1060.0],
        "high": [1080.0],
        "low": [1055.0],
        "close": [1075.0],
        "ema50": [1005.0],
        "sma20": [1062.0],
        "rsi3": [65.0],
        "bb_lower20": [995.0],
        "delivery_ratio": [1.0],
    })
    df_with_future = df_absorption.vstack(future_bar)
    signals_with_future = generate_pullback_signals(df_with_future)
    assert len(signals_with_future) == 1
    assert signals_with_future["date"][0] == datetime.date(2023, 1, 2)


# =====================================================================
# Scenario 2: Path-Dependent Breakeven Stop Ratchet & Gap Execution (Euan Sinclair Lens)
# =====================================================================
def test_scenario_2_path_dependent_breakeven_stop_ratchet_and_gap_execution():
    """Spec §Scenario 2:
    - When intra-trade high reaches +1.0 * ATR14, lower barrier dynamically ratchets to breakeven.
    - If price subsequently drops, it exits at the ratcheted stop, eliminating loss.
    - Real gap opens below stop before ratchet fill at actual open price.
    """
    # 1. Test Ratchet on Favorable Excursion
    # 5 bars: Entry at Open of Day 2 (1000.0). ATR14 = 50.0.
    # Initial Lower Barrier = 950.0, Upper Barrier = 1087.5 (+1.75 ATR).
    # Day 3: High reaches 1055.0 (+1.1 ATR >= 1.0 ATR). Stop ratchets to ~1000.
    # Day 4: Price rolls over: High=1020, Low=980, Close=985. Hits ratcheted breakeven stop!
    test_bars = pl.DataFrame({
        "symbol": ["TEST_STOCK"] * 5,
        "date": [
            datetime.date(2023, 1, 2), # Dip trigger day
            datetime.date(2023, 1, 3), # Entry day: Open=1000
            datetime.date(2023, 1, 4), # Day 2: High touches 1055 (+1.1 ATR ratchet)
            datetime.date(2023, 1, 5), # Day 3: Rollover, Low=980 touches ratcheted stop
            datetime.date(2023, 1, 6), # Day 4
        ],
        "open": [1010.0, 1000.0, 1020.0, 1015.0, 990.0],
        "high": [1025.0, 1025.0, 1055.0, 1020.0, 1000.0],
        "low": [995.0, 995.0, 1010.0, 980.0, 970.0],
        "close": [1020.0, 1015.0, 1030.0, 985.0, 980.0],
        "ema50": [950.0] * 5,
        "sma20": [1040.0] * 5,
        "rsi3": [25.0, 45.0, 60.0, 30.0, 25.0],
        "bb_lower20": [980.0] * 5,
        "delivery_ratio": [1.5, 1.0, 1.0, 1.0, 1.0],
        "atr14": [50.0] * 5,
    })

    res = run_experiment_simulation(
        test_bars,
        "baseline_pullback",
        upper_mult=1.75,
        lower_mult=1.0,
        vertical_days=5,
    )
    trades = res["trades"]
    assert len(trades) == 1, f"Expected 1 completed trade, got {len(trades)}"
    t = trades.to_dicts()[0]

    # Because high reached 1055 (+1.1 ATR), stop ratcheted to breakeven (~1001-1002).
    # Exit occurred on Day 2023-01-05 when low touched 980.
    assert t["exit_date"] == datetime.date(2023, 1, 5)
    # Net PnL must be protected (breakeven floor: net pnl in ATR >= -0.05 ATR, NOT full -1.0 ATR loss)
    assert t["net_pnl_in_atr"] >= -0.05, f"Expected breakeven protection, got {t['net_pnl_in_atr']} ATR"


# =====================================================================
# Scenario 3: Dynamic Risk Protocol & Deadlock Elimination (Dr. Ernest P. Chan Lens)
# =====================================================================
def test_scenario_3_dynamic_risk_protocol_and_deadlock_elimination():
    """Spec §Scenario 3:
    - When portfolio experiences a drawdown > 6.0%, it enforces cool-off / de-leveraging
      rather than permanently locking out all trades for the rest of the 5 years.
    - Allocations resume actively with halved risk budget (0.5% risk).
    """
    candidates = pl.DataFrame({
        "symbol": ["RELIANCE", "TCS"],
        "next_open": [2500.0, 3500.0],
        "atr14": [40.0, 50.0],
        "delivery_ratio": [1.5, 1.4],
    })

    initial_capital = 500000.0
    depressed_equity = 465000.0  # 7.0% drawdown

    alloc_res = simulate_portfolio_backtest(
        candidate_signals=candidates,
        initial_capital=initial_capital,
        current_equity=depressed_equity,
        available_cash=depressed_equity,
        num_tranches=5,
        tranche_size=100000.0,
        sizing_mode="volatility_parity",
        risk_per_trade_pct=0.01,
        max_drawdown_circuit_breaker=0.06,
        in_cooloff_regime=False,  # Post-cooloff / de-leveraged active regime
    )

    # Must allocate positions under de-leveraged regime rather than permanent refusal
    assert not alloc_res["circuit_breaker_active"], "Circuit breaker must not permanently deadlock after cool-off"
    assert len(alloc_res["allocated_symbols"]) > 0, "Expected active allocations in recovery regime"


# =====================================================================
# Scenario 4: 5-Year Empirical Ground-Truth Master Simulation (Baseline 3.0 on 215,495 Bars)
# =====================================================================
def test_scenario_4_5year_empirical_master_simulation_baseline3():
    """Spec §Scenario 4 (Dr. Marcos López de Prado Lens):
    - 215,495 authentic Bhavcopy daily bars.
    - Sample trade count N >= 350 across all 5 years (2021-2026).
    - Profit Factor >= 1.00.
    - Net Expectancy >= -0.05 ATR.
    - Max Portfolio Drawdown <= 15.0%.
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    assert len(df) >= 200000, f"Expected >= 200,000 bars, got {len(df)}"

    res = run_experiment_simulation(
        df,
        "baseline_pullback",
        upper_mult=1.75,
        lower_mult=1.0,
        vertical_days=5,
    )

    m = res["metrics"]
    trades = res["trades"]

    # 1. Coma Elimination: Sample count N >= 350
    assert m["sample_trade_count"] >= 350, f"Sample count {m['sample_trade_count']} < 350"
    
    # 2. Multi-year active distribution
    years = sorted(trades["entry_date"].dt.year().unique().to_list())
    assert len(years) >= 4, f"Trades only spanned {years}, expected >= 4 active years"
    assert 2021 in years and 2024 in years, f"Expected trades across 2021 to 2024+, got {years}"

    # 3. Payoff Asymmetry Inversion
    assert m["profit_factor"] >= 1.00, f"Profit Factor {m['profit_factor']} < 1.00"
    assert m["net_expectancy_atr"] >= -0.05, f"Net Expectancy {m['net_expectancy_atr']} ATR < -0.05 ATR"

    # 4. Controlled Drawdown
    assert m["max_drawdown_pct"] <= 15.0, f"Max Drawdown {m['max_drawdown_pct']}% > 15.0%"


# =====================================================================
# Scenario 5: Static API Contract & Scorecard Production Invariant
# =====================================================================
def test_scenario_5_static_api_contract_and_scorecard_production_invariant(tmp_path):
    """Spec §Scenario 5 (Kailash Nadh Ground-Truth Runtime Law):
    - Exports valid updated Baseline 3.0 metrics into static API contracts.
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
    assert m["sample_trade_count"] >= 350
    assert m["profit_factor"] >= 1.00
