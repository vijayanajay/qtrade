# tests/test_regime_filter.py
# Frozen Golden Eval & Test Suite for Experiment 3: Dynamic Market Regime Filter
# Strictly reflecting specs/tests/0006-regime-filter-experiment.md

import datetime
import math
import numpy as np
import polars as pl
import pytest

from src.engine.regime import (
    compute_nifty_regime_features,
    is_market_regime_favorable,
    filter_by_market_regime,
    evaluate_regime_filter_experiment,
)
from src.engine.metrics import compute_deflated_sharpe_ratio


# =====================================================================
# Scenario 1: Macro Trend Alignment Gate (Chan & Sinclair Lenses)
# =====================================================================
def test_macro_trend_alignment_gate():
    """Dr. Ernest P. Chan & Euan Sinclair Lenses:

    Breakouts occurring during NIFTY uptrends (Close > EMA50) are retained.
    Breakouts occurring during NIFTY downtrends (Close <= EMA50) are rejected with
    explicit reason 'REJECT_MACRO_DOWNTREND'.
    """
    dates = [
        datetime.date(2023, 5, 10),
        datetime.date(2023, 5, 11),
    ]

    # Day 1: Close 22,500 > EMA50 22,000 (Uptrend)
    # Day 2: Close 21,200 <= EMA50 21,800 (Downtrend)
    nifty_df = pl.DataFrame({
        "date": dates,
        "close": [22500.0, 21200.0],
        "ema50": [22000.0, 21800.0],
        "atr14": [220.0, 210.0],
    })

    candidate_trades = pl.DataFrame({
        "trade_id": [101, 102],
        "symbol": ["RELIANCE", "INFY"],
        "date": dates,
        "entry_price": [2500.0, 1500.0],
    })

    filtered_df, rejections, rejection_log = filter_by_market_regime(candidate_trades, nifty_df)

    # Day 1 trade retained, Day 2 trade rejected
    assert len(filtered_df) == 1
    assert filtered_df["symbol"][0] == "RELIANCE"
    assert rejections == 1
    assert len(rejection_log) == 1
    assert rejection_log[0]["trade_id"] == 102
    assert rejection_log[0]["reason"] == "REJECT_MACRO_DOWNTREND"


# =====================================================================
# Scenario 2: Normalized Realized Volatility Regime Gate (Sinclair Lens)
# =====================================================================
def test_normalized_realized_volatility_regime_gate():
    """Euan Sinclair Lens:

    Even if NIFTY is above EMA50, extreme panic volatility (ATR14 / Close > 2.5%)
    triggers rejection with 'REJECT_HIGH_VOLATILITY'.
    """
    dates = [
        datetime.date(2023, 6, 1),
        datetime.date(2023, 6, 2),
    ]

    # Day 1: Close 22,000 > EMA50 21,500, ATR 220 -> Ratio 1.0% (Normal)
    # Day 2: Close 22,000 > EMA50 21,500, ATR 660 -> Ratio 3.0% (Panic Volatility)
    nifty_df = pl.DataFrame({
        "date": dates,
        "close": [22000.0, 22000.0],
        "ema50": [21500.0, 21500.0],
        "atr14": [220.0, 660.0],
    })

    candidate_trades = pl.DataFrame({
        "trade_id": [201, 202],
        "symbol": ["TCS", "HDFCBANK"],
        "date": dates,
        "entry_price": [3300.0, 1600.0],
    })

    filtered_df, rejections, rejection_log = filter_by_market_regime(candidate_trades, nifty_df)

    assert len(filtered_df) == 1
    assert filtered_df["symbol"][0] == "TCS"
    assert rejections == 1
    assert rejection_log[0]["trade_id"] == 202
    assert rejection_log[0]["reason"] == "REJECT_HIGH_VOLATILITY"


# =====================================================================
# Scenario 3: Closed-Window Anti-Lookahead Isolation Seam (López de Prado)
# =====================================================================
def test_closed_window_anti_lookahead_isolation():
    """Dr. Marcos López de Prado Lens:

    Day T regime features (EMA50, ATR14) computed up to 15:30 IST must remain
    strictly invariant when Day T+1 bar is appended or mutated.
    """
    n_days = 60
    dates = [datetime.date(2023, 1, 1) + datetime.timedelta(days=i) for i in range(n_days)]
    close_prices = [18000.0 + (i * 20.0) for i in range(n_days)]
    high_prices = [c + 100.0 for c in close_prices]
    low_prices = [c - 100.0 for c in close_prices]

    raw_df_t = pl.DataFrame({
        "date": dates,
        "close": close_prices,
        "high": high_prices,
        "low": low_prices,
    })

    features_t = compute_nifty_regime_features(raw_df_t)
    day_t_ema50 = features_t.filter(pl.col("date") == dates[-1])["ema50"][0]
    day_t_atr14 = features_t.filter(pl.col("date") == dates[-1])["atr14"][0]

    # Mutate Day T+1 with a 1,000 pt gap down
    future_date = dates[-1] + datetime.timedelta(days=1)
    raw_df_t_plus_1 = pl.concat([
        raw_df_t,
        pl.DataFrame({
            "date": [future_date],
            "close": [close_prices[-1] - 1000.0],
            "high": [close_prices[-1] - 800.0],
            "low": [close_prices[-1] - 1200.0],
        })
    ])

    features_t_plus_1 = compute_nifty_regime_features(raw_df_t_plus_1)
    day_t_ema50_post = features_t_plus_1.filter(pl.col("date") == dates[-1])["ema50"][0]
    day_t_atr14_post = features_t_plus_1.filter(pl.col("date") == dates[-1])["atr14"][0]

    assert math.isclose(day_t_ema50, day_t_ema50_post, abs_tol=1e-6)
    assert math.isclose(day_t_atr14, day_t_atr14_post, abs_tol=1e-6)


# =====================================================================
# Scenario 4: Multi-Trial Deflated Sharpe Ratio Accounting (N_trials = 4)
# =====================================================================
def test_multi_trial_deflated_sharpe_ratio_accounting():
    """Dr. Marcos López de Prado Lens:

    Experiment 3 represents trial #4 (Baseline, Meta-Labeling, Sector Momentum, Regime Filter).
    Bailey & López de Prado (2014) DSR with N_trials = 4 must penalize Sharpe ratio
    relative to single-trial N_trials = 1.
    """
    dsr_single = compute_deflated_sharpe_ratio(
        sharpe_ratio=1.50,
        num_observations=400,
        skewness=-0.25,
        kurtosis=3.60,
        num_trials=1,
    )

    dsr_multi = compute_deflated_sharpe_ratio(
        sharpe_ratio=1.50,
        num_observations=400,
        skewness=-0.25,
        kurtosis=3.60,
        num_trials=4,
    )

    assert dsr_multi < dsr_single
    assert 0.0 <= dsr_multi <= 1.0


# =====================================================================
# Scenario 5: End-to-End Scientific Scorecard Evaluation (BASELINE.md §4)
# =====================================================================
def test_end_to_end_scientific_scorecard_evaluation():
    """Dr. Marcos López de Prado, Dr. Ernest P. Chan & Euan Sinclair Lenses:

    Evaluates exact BASELINE.md §4 scientific adoption criteria and fatal disqualifications:
    - Case A: Decisive Win -> ADOPT
    - Case B: Drawdown Blowout (> 12%) -> REJECT
    - Case C: Negative Skew / Tail Risk (Loss-to-Win > 2.5x) -> REJECT
    """
    baseline_metrics = {
        "calmar_ratio": 2.0,
        "max_drawdown_pct": 9.0,
        "net_expectancy_atr": 0.25,
        "cagr_pct": 18.0,
        "profit_factor": 1.50,
        "deflated_sharpe_ratio": 0.96,
        "oos_profitable_years": 4,
        "historical_positive_frequency": 55.0,
    }

    # Case A: Win (Calmar +40%, Max DD lower, Net Expectancy high, DSR > 0.95)
    exp_win = {
        "calmar_ratio": 2.80,
        "max_drawdown_pct": 5.5,
        "net_expectancy_atr": 0.30,
        "cagr_pct": 17.5,
        "profit_factor": 1.65,
        "deflated_sharpe_ratio": 0.97,
        "oos_profitable_years": 5,
        "historical_positive_frequency": 58.0,
        "avg_loss_to_win_ratio": 1.4,
    }
    decision_win = evaluate_regime_filter_experiment(baseline_metrics, exp_win)
    assert decision_win["is_win"] is True
    assert decision_win["decision"] == "ADOPT"

    # Case B: Drawdown Blowout (> 12%)
    exp_dd_blowout = {
        "calmar_ratio": 2.50,
        "max_drawdown_pct": 13.5,
        "net_expectancy_atr": 0.28,
        "cagr_pct": 20.0,
        "profit_factor": 1.55,
        "deflated_sharpe_ratio": 0.96,
        "oos_profitable_years": 4,
        "historical_positive_frequency": 55.0,
        "avg_loss_to_win_ratio": 1.5,
    }
    decision_dd = evaluate_regime_filter_experiment(baseline_metrics, exp_dd_blowout)
    assert decision_dd["is_win"] is False
    assert decision_dd["decision"] == "REJECT"
    assert decision_dd["disqualification"] == "DRAWDOWN_BLOWOUT"

    # Case C: Tail Risk Negative Skew (Avg Loss > 2.5x Avg Win)
    exp_tail_risk = {
        "calmar_ratio": 2.60,
        "max_drawdown_pct": 7.0,
        "net_expectancy_atr": 0.22,
        "cagr_pct": 18.2,
        "profit_factor": 1.52,
        "deflated_sharpe_ratio": 0.96,
        "oos_profitable_years": 4,
        "historical_positive_frequency": 65.0,
        "avg_loss_to_win_ratio": 2.8,
    }
    decision_tail = evaluate_regime_filter_experiment(baseline_metrics, exp_tail_risk)
    assert decision_tail["is_win"] is False
    assert decision_tail["decision"] == "REJECT"
    assert decision_tail["disqualification"] == "TAIL_RISK_NEGATIVE_SKEW"
