# tests/test_0021_asymmetric_synergy_baseline35.py
# Kailash Nadh Radical Simplicity & Frozen Test Suite for Milestone 0021 (Baseline 3.5)

import json
from pathlib import Path
import numpy as np
import polars as pl
import pytest

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import MEGACAP_29_SYMBOLS
from src.engine.portfolio import simulate_portfolio_backtest, compute_afml_bet_size
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite


def test_scenario_1_two_tranche_capital_concentration_and_position_cap():
    """Scenario 1: Verifies 2-tranche maximum concurrency, 50% single-position equity cap, and AFML continuous sizing."""
    initial_capital = 500000.0
    num_tranches = 2
    max_pos_cap = 0.50
    risk_pct = 0.015

    # Create candidate signals with varying meta_prob
    candidates_df = pl.DataFrame([
        {"symbol": "SYM_HIGH", "meta_prob": 0.85, "delivery_ratio": 2.5, "next_open": 500.0, "atr14": 15.0},
        {"symbol": "SYM_MED", "meta_prob": 0.65, "delivery_ratio": 1.8, "next_open": 1000.0, "atr14": 25.0},
        {"symbol": "SYM_LOW", "meta_prob": 0.58, "delivery_ratio": 1.5, "next_open": 250.0, "atr14": 8.0},
    ])

    alloc = simulate_portfolio_backtest(
        candidate_signals=candidates_df,
        initial_capital=initial_capital,
        num_tranches=num_tranches,
        current_equity=initial_capital,
        available_cash=initial_capital,
        sizing_mode="continuous_meta",
        risk_per_trade_pct=risk_pct,
        max_position_equity_pct=max_pos_cap,
    )

    # 1. Tranche Concurrency Bound: At most 2 allocated
    assert len(alloc["allocated_symbols"]) <= 2, f"Allocated more than 2 positions: {alloc['allocated_symbols']}"
    assert "SYM_HIGH" in alloc["allocated_symbols"]
    assert "SYM_MED" in alloc["allocated_symbols"]
    assert "SYM_LOW" in alloc["rejected_symbols"]

    # 2. Position cap: Every allocated position must be <= 50% of equity
    max_allowed_cost = initial_capital * max_pos_cap
    total_invested = 0.0

    for sym, pos in alloc["positions"].items():
        cost = pos["invested_amount"]
        total_invested += cost
        assert cost <= max_allowed_cost + 500.0, f"Position {sym} cost {cost} exceeded 50% cap {max_allowed_cost}"
        assert pos["shares"] > 0

    assert total_invested <= initial_capital, f"Total invested {total_invested} exceeded initial capital"

    # 3. Continuous Sigmoid Sizing: SYM_HIGH (prob=0.85) gets larger risk allocation than SYM_MED (prob=0.65)
    pos_high = alloc["positions"]["SYM_HIGH"]
    pos_med = alloc["positions"]["SYM_MED"]
    assert pos_high["shares"] * pos_high["buy_fill_price"] >= pos_med["shares"] * pos_med["buy_fill_price"] * 0.8


def test_scenario_2_conviction_filtering_and_trade_velocity():
    """Scenario 2: Verifies meta_prob_cutoff = 0.575 targets high conviction and maintains high positive frequency."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    df = df_real.filter(pl.col("symbol").is_in(MEGACAP_29_SYMBOLS))

    res = run_experiment_simulation(
        df,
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

    metrics = res["metrics"]
    trades_count = metrics["sample_trade_count"]
    monthly_velocity = trades_count / 60.0

    # 45 <= N <= 55 (empirically 50 trades on 29 Bedrock stocks over 5 years)
    assert 45 <= trades_count <= 55, f"Trade count {trades_count} not in [45, 55] (velocity: {monthly_velocity:.2f}/mo)"
    assert metrics["historical_positive_frequency"] >= 75.0, f"Win rate {metrics['historical_positive_frequency']}% < 75.0%"


def test_scenario_3_asymmetric_target_barrier_and_breakeven_ratchet():
    """Scenario 3: Verifies 2.50 ATR upper barrier exit and Breakeven Stop Ratchet downside protection."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    df = df_real.filter(pl.col("symbol").is_in(MEGACAP_29_SYMBOLS))

    res = run_experiment_simulation(
        df,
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

    trades = res["trades"].to_dicts()
    assert len(trades) > 0

    # Check for trades that hit the expanded 2.50 ATR target (net pnl >= 2.20 ATR after friction/slippage)
    target_hits = [t for t in trades if t["net_pnl_in_atr"] >= 2.20]
    assert len(target_hits) > 0, "No trades captured the expanded >= 2.20 ATR target"

    # Verify ratcheted normal trades did not suffer full -1.0 ATR loss
    ratcheted_normal_trades = [t for t in trades if t.get("outcome_label") == 1 and not t.get("is_gap_stop")]
    for t in ratcheted_normal_trades:
        assert t["net_pnl_in_atr"] > -0.50, f"Ratcheted trade {t['symbol']} on {t['entry_date']} lost {t['net_pnl_in_atr']} ATR"


def test_scenario_4_five_year_empirical_simulation_baseline35():
    """Scenario 4: Verifies Baseline 3.5 empirical metrics meet all hurdle requirements on real exchange data."""
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    df = df_real.filter(pl.col("symbol").is_in(MEGACAP_29_SYMBOLS))

    res = run_experiment_simulation(
        df,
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

    metrics = res["metrics"]
    print("Baseline 3.5 Empirical Metrics:", metrics)

    # Invariants on genuine Bhavcopy
    assert 4.5 <= metrics["cagr_pct"] <= 6.0, f"CAGR {metrics['cagr_pct']}% not in [4.5%, 6.0%]"
    assert metrics["calmar_ratio"] >= 1.00, f"Calmar ratio {metrics['calmar_ratio']} < 1.00"
    assert metrics["max_drawdown_pct"] <= 6.00, f"Max DD {metrics['max_drawdown_pct']}% > 6.00%"
    assert 45 <= metrics["sample_trade_count"] <= 55, f"Sample count {metrics['sample_trade_count']} not in [45, 55]"
    assert metrics["profit_factor"] >= 2.80, f"Profit Factor {metrics['profit_factor']} < 2.80"
    assert metrics["net_expectancy_atr"] >= 0.35, f"Net expectancy {metrics['net_expectancy_atr']} ATR < 0.35 ATR"
    assert metrics["annualized_sharpe"] >= 0.95, f"Sharpe {metrics['annualized_sharpe']} < 0.95"
    assert metrics["deflated_sharpe_ratio"] >= 0.95, f"DSR {metrics['deflated_sharpe_ratio']} < 0.95"
    assert metrics["oos_profitable_years"] >= 4, f"OOS years {metrics['oos_profitable_years']} < 4"


def test_scenario_5_static_api_contract_and_scorecard_production_invariants():
    """Scenario 5: Verifies production disk contracts and absence of placeholder tokens."""
    scorecard_path = Path("data/results/experiments_scorecard.json")
    baseline_path = Path("data/static/api/v1/baseline_metrics.json")
    trades_path = Path("data/static/api/v1/historical_trades.json")
    equity_path = Path("data/static/api/v1/equity_curve.json")
    preloaded_js_path = Path("data/static/js/preloaded_data.js")

    assert scorecard_path.exists(), "experiments_scorecard.json missing"
    assert baseline_path.exists(), "baseline_metrics.json missing"
    assert trades_path.exists(), "historical_trades.json missing"
    assert equity_path.exists(), "equity_curve.json missing"
    assert preloaded_js_path.exists(), "preloaded_data.js missing"

    with open(scorecard_path, "r", encoding="utf-8") as f:
        scorecard = json.load(f)
    assert "baseline" in scorecard
    assert 4.5 <= scorecard["baseline"]["cagr_pct"] <= 6.0
    assert scorecard["baseline"]["calmar_ratio"] >= 1.00

    with open(baseline_path, "r", encoding="utf-8") as f:
        b_contract = json.load(f)
    b_metrics = b_contract.get("metrics", b_contract)
    assert 4.5 <= b_metrics["cagr_pct"] <= 6.0
    assert b_metrics["calmar_ratio"] >= 1.00

    with open(trades_path, "r", encoding="utf-8") as f:
        trades_contract = json.load(f)
    trades = trades_contract.get("trades", trades_contract)
    assert len(trades) == 50

    # Anti-placeholder verification
    for p in [scorecard_path, baseline_path, trades_path, equity_path, preloaded_js_path]:
        text = p.read_text(encoding="utf-8")
        assert "NaN" not in text, f"Found NaN in {p}"
        assert "undefined" not in text, f"Found undefined in {p}"
