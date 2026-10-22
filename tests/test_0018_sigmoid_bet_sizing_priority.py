# tests/test_0018_sigmoid_bet_sizing_priority.py
# Kailash Nadh Radical Simplicity & SDAD Frozen Behavioral Test Suite for Milestone 0018
# Tests AFML Chapter 10 Sigmoid Bet Sizing, Meta-Probability Candidate Priority, and Baseline 3.2 Invariants

import json
from pathlib import Path
import math
import numpy as np
import polars as pl
import pytest

from src.data.pipeline import load_daily_bars_parquet
from src.engine.portfolio import compute_afml_bet_size, simulate_portfolio_backtest
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite


def test_scenario_1_afml_sigmoid_sizing_mathematical_invariants():
    """Scenario 1: Verifies mathematical invariants of AFML Ch. 10 Normal CDF S-curve sizing."""
    # 1. Null hypothesis baseline: p = 0.50 -> m = 0.0
    assert compute_afml_bet_size(0.50) == 0.0

    # 2. Boundary invariance: p <= 0.50 -> m = 0.0, p >= 1.0 -> m <= 1.0
    for p_low in [0.0, 0.10, 0.30, 0.49, 0.50]:
        assert compute_afml_bet_size(p_low) == 0.0

    for p_high in [1.0, 1.05, 1.50]:
        assert compute_afml_bet_size(p_high) == 1.0

    # 3. Strict monotonicity for 0.50 < p1 < p2 < 1.0
    probs = [0.52, 0.55, 0.60, 0.70, 0.80, 0.85, 0.90, 0.95]
    sizes = [compute_afml_bet_size(p) for p in probs]
    for i in range(len(sizes) - 1):
        assert sizes[i] < sizes[i + 1], f"Monotonicity failed between {probs[i]} and {probs[i+1]}"

    # 4. Marginal suppression (S-curve flat zone near 0.5)
    m_55 = compute_afml_bet_size(0.55)
    assert m_55 < 0.15, f"Expected m < 0.15 at p=0.55, got {m_55}"
    assert pytest.approx(m_55, abs=0.01) == 0.0801

    # 5. Conviction acceleration (S-curve steep zone)
    m_85 = compute_afml_bet_size(0.85)
    assert m_85 >= 0.65, f"Expected m >= 0.65 at p=0.85, got {m_85}"
    assert pytest.approx(m_85, abs=0.01) == 0.6730

    m_95 = compute_afml_bet_size(0.95)
    assert m_95 >= 0.90, f"Expected m >= 0.90 at p=0.95, got {m_95}"

    # 6. Output bounds
    for p in np.linspace(0.0, 1.0, 101):
        m = compute_afml_bet_size(float(p))
        assert 0.0 <= m <= 1.0
        assert not math.isnan(m)
        assert not math.isinf(m)


def test_scenario_2_candidate_priority_queue_allocation_invariant():
    """Scenario 2: Verifies candidate queue allocation resolves priority inversion."""
    # 5 candidates competing for 2 available tranches
    candidates_df = pl.DataFrame([
        {"symbol": "STOCK_A", "next_open": 100.0, "atr14": 3.0, "delivery_ratio": 4.50, "meta_prob": 0.58},
        {"symbol": "STOCK_B", "next_open": 200.0, "atr14": 5.0, "delivery_ratio": 1.25, "meta_prob": 0.88},
        {"symbol": "STOCK_C", "next_open": 150.0, "atr14": 4.0, "delivery_ratio": 3.20, "meta_prob": 0.62},
        {"symbol": "STOCK_D", "next_open": 250.0, "atr14": 6.0, "delivery_ratio": 1.15, "meta_prob": 0.82},
        {"symbol": "STOCK_E", "next_open": 300.0, "atr14": 7.0, "delivery_ratio": 2.10, "meta_prob": 0.55},
    ])

    alloc = simulate_portfolio_backtest(
        candidate_signals=candidates_df,
        initial_capital=500000.0,
        num_tranches=2,
        tranche_size=100000.0,
        sizing_mode="continuous_meta",
        risk_per_trade_pct=0.008,
        max_position_equity_pct=0.20,
    )

    allocated = alloc["allocated_symbols"]
    rejected = alloc["rejected_symbols"]

    # Candidate B (p=0.88) and Candidate D (p=0.82) MUST be allocated
    assert "STOCK_B" in allocated, f"Expected STOCK_B in allocated, got {allocated}"
    assert "STOCK_D" in allocated, f"Expected STOCK_D in allocated, got {allocated}"
    assert len(allocated) == 2

    # Candidate A (delivery_ratio=4.50, p=0.58) MUST be rejected despite high delivery ratio
    assert "STOCK_A" in rejected, "STOCK_A should have been rejected due to lower meta_prob"

    # Legacy fallback: when meta_prob is absent, priority reverts to delivery_ratio
    legacy_candidates = candidates_df.drop("meta_prob")
    legacy_alloc = simulate_portfolio_backtest(
        candidate_signals=legacy_candidates,
        initial_capital=500000.0,
        num_tranches=2,
        tranche_size=100000.0,
        sizing_mode="fixed",
    )
    legacy_allocated = legacy_alloc["allocated_symbols"]
    assert legacy_allocated == ["STOCK_A", "STOCK_C"], f"Expected legacy order ['STOCK_A', 'STOCK_C'], got {legacy_allocated}"


def test_scenario_3_frictional_realism_exposure_caps_and_zero_leverage():
    """Scenario 3: Verifies exposure caps, integer sizing, and zero leverage."""
    candidate_df = pl.DataFrame([
        {"symbol": "HIGH_CONVICTION", "next_open": 500.0, "atr14": 10.0, "delivery_ratio": 2.0, "meta_prob": 0.95}
    ])

    equity = 500000.0
    cash = 500000.0
    max_pos_pct = 0.20  # 20% max single position (₹1,00,000)

    alloc = simulate_portfolio_backtest(
        candidate_signals=candidate_df,
        initial_capital=equity,
        current_equity=equity,
        available_cash=cash,
        num_tranches=5,
        sizing_mode="continuous_meta",
        risk_per_trade_pct=0.008,
        max_position_equity_pct=max_pos_pct,
        slippage_pct=0.0010,
    )

    pos = alloc["positions"]["HIGH_CONVICTION"]
    invested = pos["invested_amount"]
    shares = pos["shares"]

    # Single-position exposure cap (<= 20% of equity)
    assert invested <= equity * max_pos_pct, f"Position invested {invested} exceeded cap {equity * max_pos_pct}"
    assert shares >= 1
    assert isinstance(shares, int)
    assert invested <= cash


def test_scenario_4_five_year_empirical_simulation_baseline32():
    """Scenario 4: Verifies Baseline 3.2 on 215,495 real Bhavcopy bars satisfies all hurdle criteria."""
    data_dir = "data/parquet/daily_bars"
    df = load_daily_bars_parquet(data_dir)

    res = run_experiment_simulation(
        df,
        "meta_pullback",
        n_trials=1,
        upper_mult=1.75,
        lower_mult=1.0,
        vertical_days=5,
        sizing_mode="continuous_meta",
        risk_per_trade_pct=0.008,
        max_position_equity_pct=0.20,
    )

    metrics = res["metrics"]
    print("Baseline 3.2 Empirical Metrics:", metrics)

    # Invariants from Spec 0018 §5
    assert metrics["calmar_ratio"] >= 3.21, f"Calmar ratio {metrics['calmar_ratio']} < 3.21"
    assert metrics["max_drawdown_pct"] <= 3.50, f"Max DD {metrics['max_drawdown_pct']}% > 3.50%"
    assert metrics["net_expectancy_atr"] >= 0.70, f"Net expectancy {metrics['net_expectancy_atr']} < 0.70 ATR"
    assert metrics["profit_factor"] >= 3.60, f"Profit factor {metrics['profit_factor']} < 3.60"
    assert metrics["historical_positive_frequency"] >= 80.0, f"Positive frequency {metrics['historical_positive_frequency']}% < 80%"
    assert 140 <= metrics["sample_trade_count"] <= 200, f"Trade count {metrics['sample_trade_count']} not in [140, 200]"
    assert metrics["deflated_sharpe_ratio"] == 1.0, f"DSR {metrics['deflated_sharpe_ratio']} != 1.0"
    assert metrics["oos_profitable_years"] == 5, f"OOS years {metrics['oos_profitable_years']} != 5"


def test_scenario_5_static_api_contract_and_scorecard_production_invariants():
    """Scenario 5: Verifies production disk contracts and zero placeholder tokens."""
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
    assert scorecard["baseline"]["calmar_ratio"] >= 3.21

    with open(baseline_path, "r", encoding="utf-8") as f:
        b_contract = json.load(f)
    b_metrics = b_contract.get("metrics", b_contract)
    assert b_metrics["calmar_ratio"] >= 3.21

    with open(trades_path, "r", encoding="utf-8") as f:
        trades_contract = json.load(f)
    trades = trades_contract.get("trades", trades_contract)
    assert len(trades) >= 140

    # Anti-placeholder verification
    for p in [scorecard_path, baseline_path, trades_path, equity_path, preloaded_js_path]:
        text = p.read_text(encoding="utf-8")
        assert "NaN" not in text, f"Found NaN in {p}"
        assert "undefined" not in text, f"Found undefined in {p}"
