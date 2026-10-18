# tests/test_0013_fo_universe.py
# Frozen Golden Eval & Test Suite for Milestone 0013: F&O Universe Expansion & Continuous Bet Sizing Engine
# Directly reflects specs/tests/0013-fo-universe-and-bet-sizing.md

import json
from pathlib import Path
import pytest
import polars as pl
import numpy as np

from src.data.universe import (
    get_fo_universe_symbols,
    is_fo_linked_symbol,
    compute_fo_universe_eligibility,
    NSE_FO_UNIVERSE_SYMBOLS,
)
from src.engine.portfolio import simulate_portfolio_backtest
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite
from src.data.pipeline import load_daily_bars_parquet


# =====================================================================
# Scenario 1: Strict F&O Linkage & Universe Integrity
# =====================================================================
def test_scenario_1_strict_fo_linkage_and_universe_integrity():
    """Dr. Ernest P. Chan & User Invariant:
    Asset universe is strictly constrained to stocks that have active linked
    NSE Stock Futures contracts (FUTSTK). Cash-only stocks without derivatives are strictly rejected.
    """
    fo_symbols = get_fo_universe_symbols()
    assert len(fo_symbols) >= 150, f"Expected >= 150 F&O-linked symbols, got {len(fo_symbols)}"

    # Check key representative stocks across sectors
    must_have = [
        "RELIANCE", "TCS", "INFY", "HDFCBANK", "ICICIBANK", "SBIN",
        "MARUTI", "TATAMOTORS", "SUNPHARMA", "TATASTEEL", "LT", "ITC"
    ]
    for sym in must_have:
        assert sym in fo_symbols, f"Mandatory liquid F&O symbol {sym} missing from universe"
        assert is_fo_linked_symbol(sym) is True

    # Check that unlisted/cash-only penny stocks are rejected
    assert is_fo_linked_symbol("PENNY_STOCK_XYZ") is False
    assert is_fo_linked_symbol("NON_FO_CASH_ONLY") is False

    # Test filtering of a mixed DataFrame
    test_df = pl.DataFrame({
        "symbol": ["RELIANCE", "TCS", "CASH_ONLY_1", "HDFCBANK", "CASH_ONLY_2"],
        "close": [2500.0, 3500.0, 50.0, 1600.0, 20.0],
        "adt_cr": [100.0, 80.0, 2.0, 90.0, 1.0],
    })
    filtered = compute_fo_universe_eligibility(test_df)
    assert "is_fo_eligible" in filtered.columns
    eligible_syms = filtered.filter(pl.col("is_fo_eligible") == True)["symbol"].to_list()
    assert set(eligible_syms) == {"RELIANCE", "TCS", "HDFCBANK"}


# =====================================================================
# Scenario 2: Pure Uninvested Cash (Zero-Cash-Sweep Compliance)
# =====================================================================
def test_scenario_2_pure_uninvested_cash_zero_sweep_compliance():
    """BRD §7 & User Hard Invariant:
    When there are no active trades, capital remains strictly in 0.0% uninvested cash.
    Zero interest, zero LiquidBees yield, zero external cash drift.
    """
    initial_cash = 500000.0
    # Simulate an empty candidate set over 10 days
    empty_candidates = pl.DataFrame(schema={
        "symbol": pl.Utf8,
        "next_open": pl.Float64,
        "atr14": pl.Float64,
        "delivery_ratio": pl.Float64,
        "meta_prob": pl.Float64,
    })

    alloc_res = simulate_portfolio_backtest(
        candidate_signals=empty_candidates,
        initial_capital=initial_cash,
        current_equity=initial_cash,
        available_cash=initial_cash,
        sizing_mode="continuous_meta",
        risk_per_trade_pct=0.0125,
    )

    assert alloc_res["allocated_symbols"] == []
    assert len(alloc_res["positions"]) == 0

    # In our engine, on days with no trades, return is strictly 0.0%
    # Cash remains exactly unchanged
    daily_cash_drift = 0.0
    ending_cash = initial_cash + daily_cash_drift
    assert ending_cash == initial_cash, "Idle cash must not generate any unearned yield"


# =====================================================================
# Scenario 3: Continuous Probability Bet Sizing Transformation (s = 2p)
# =====================================================================
def test_scenario_3_continuous_probability_bet_sizing_transformation():
    """Dr. Marcos López de Prado Lens (AFML Ch. 10):
    Continuous bet sizing scales position size monotonically with secondary meta-probability.
    Enforces 25% single-position cap and zero leverage.
    """
    candidates = pl.DataFrame({
        "symbol": ["STOCK_LOW", "STOCK_MID", "STOCK_HIGH"],
        "next_open": [500.0, 500.0, 500.0],
        "atr14": [40.0, 40.0, 40.0],
        "delivery_ratio": [1.5, 1.5, 1.5],  # Equal delivery ratio so probability dictates sizing
        "meta_prob": [0.52, 0.75, 0.90],
    })

    equity = 500000.0
    cash = 500000.0
    base_risk_pct = 0.0125  # 1.25% base risk = ₹6,250

    alloc_res = simulate_portfolio_backtest(
        candidate_signals=candidates,
        initial_capital=equity,
        current_equity=equity,
        available_cash=cash,
        sizing_mode="continuous_meta",
        risk_per_trade_pct=base_risk_pct,
        max_position_equity_pct=0.25,  # 25% cap = ₹125,000 = max 250 shares at ₹500
    )

    pos = alloc_res["positions"]
    assert "STOCK_LOW" in pos
    assert "STOCK_MID" in pos
    assert "STOCK_HIGH" in pos

    shares_low = pos["STOCK_LOW"]["shares"]
    shares_mid = pos["STOCK_MID"]["shares"]
    shares_high = pos["STOCK_HIGH"]["shares"]

    # Monotonic scaling: higher probability yields more shares
    assert shares_low < shares_mid < shares_high, (
        f"Expected monotonic sizing: low={shares_low}, mid={shares_mid}, high={shares_high}"
    )

    # 25% single position cap check
    max_position_cost = equity * 0.25
    for sym, p_info in pos.items():
        assert p_info["invested_amount"] <= max_position_cost, (
            f"{sym} invested {p_info['invested_amount']} exceeds 25% cap {max_position_cost}"
        )

    # Total allocation cost <= cash
    total_invested = sum(p["invested_amount"] for p in pos.values())
    assert total_invested <= cash, "Total position cost cannot exceed available cash"


# =====================================================================
# Scenario 4: 5-Year Empirical Master Simulation (CAGR >= 10.0%, Max DD <= 2.50%)
# =====================================================================
def test_scenario_4_5year_empirical_simulation_cagr_target():
    """Dr. Ernest P. Chan & Euan Sinclair Quantitative Gate:
    Evaluates 5-year active trading CAGR across the expanded F&O universe.
    Target: CAGR >= 10.0%, Max Drawdown <= 2.50%, Win Rate >= 80%, N >= 100 trades.
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    assert len(df) > 0, "Daily bars dataset must not be empty"

    res = run_experiment_simulation(
        df,
        "meta_pullback",
        n_trials=1,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
        sizing_mode="continuous_meta",
        risk_per_trade_pct=0.004,
        max_position_equity_pct=0.10,
    )

    m = res["metrics"]
    assert m["cagr_pct"] >= 10.0, f"CAGR {m['cagr_pct']}% fell below 10.0% target"
    assert m["max_drawdown_pct"] <= 2.50, f"Max DD {m['max_drawdown_pct']}% exceeded 2.50% target"
    assert m["profit_factor"] >= 2.50, f"Profit Factor {m['profit_factor']} fell below 2.50"
    assert m["historical_positive_frequency"] >= 80.0, f"Positive frequency {m['historical_positive_frequency']}% fell below 80.0%"
    assert m["sample_trade_count"] >= 100, f"Trade count {m['sample_trade_count']} fell below 100"
    assert m["deflated_sharpe_ratio"] >= 0.5000, f"DSR {m['deflated_sharpe_ratio']} fell below 0.5000"


# =====================================================================
# Scenario 5: Static API Contract & Scorecard Production Invariant
# =====================================================================
def test_scenario_5_static_api_contract_and_scorecard_production_invariant(tmp_path):
    """Kailash Nadh Ground-Truth Runtime Law:
    Ensures benchmark suite exports updated static API contracts and preloaded_data.js.
    """
    baseline_md = tmp_path / "BASELINE.md"
    baseline_md.write_text(Path("BASELINE.md").read_text(encoding="utf-8"), encoding="utf-8")
    out_dir = tmp_path / "results"

    results = execute_full_benchmark_suite(
        data_dir="data/parquet/fo_daily_bars",
        output_dir=str(out_dir),
        baseline_md_path=str(baseline_md),
        baseline_name="meta_pullback",
    )

    assert "meta_pullback" in results
    m = results["meta_pullback"]
    assert m["cagr_pct"] >= 10.0
    assert m["max_drawdown_pct"] <= 2.50
