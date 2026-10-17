# tests/test_sector_momentum.py
# Frozen Golden Eval & Test Suite for Experiment 2: Relative Sector Strength Filter (RSS)
# Strictly reflecting specs/tests/0005-sector-momentum-experiment.md

import datetime
import math
import numpy as np
import polars as pl
import pytest

from src.engine.sector import (
    get_stock_sector,
    compute_relative_sector_strength,
    filter_by_sector_momentum,
    evaluate_sector_momentum_experiment,
)
from src.engine.metrics import compute_deflated_sharpe_ratio


# =====================================================================
# Scenario 1: Canonical Stock-to-Sector Index Mapping
# =====================================================================
def test_canonical_stock_to_sector_index_mapping():
    """Dr. Ernest P. Chan Lens:

    Top 100 NSE stocks map deterministically to canonical sector indices.
    Unmapped stocks fallback cleanly to 'NIFTY 500'.
    """
    banks = ["HDFCBANK", "ICICIBANK", "SBIN", "KOTAKBANK", "AXISBANK"]
    it_stocks = ["TCS", "INFY", "WIPRO", "HCLTECH"]
    metals = ["TATASTEEL", "JINDALSTEL", "HINDALCO"]
    pharma = ["SUNPHARMA", "DRREDDY", "CIPLA"]
    auto = ["MARUTI", "TATAMOTORS", "M&M"]
    fmcg = ["HINDUNILVR", "ITC", "NESTLEIND"]
    diversified = ["LT", "RELIANCE", "UNKNOWN_CORP"]

    for sym in banks:
        assert get_stock_sector(sym) == "NIFTY BANK"
    for sym in it_stocks:
        assert get_stock_sector(sym) == "NIFTY IT"
    for sym in metals:
        assert get_stock_sector(sym) == "NIFTY METAL"
    for sym in pharma:
        assert get_stock_sector(sym) == "NIFTY PHARMA"
    for sym in auto:
        assert get_stock_sector(sym) == "NIFTY AUTO"
    for sym in fmcg:
        assert get_stock_sector(sym) == "NIFTY FMCG"
    for sym in diversified:
        assert get_stock_sector(sym) == "NIFTY 500"


# =====================================================================
# Scenario 2: Relative Sector Strength (RSS) Mathematical Precision
# =====================================================================
def test_relative_sector_strength_mathematical_precision():
    """Dr. Ernest P. Chan Lens:

    RSS_T = Return_5d(Sector)_T - Return_5d(NIFTY)_T.
    Verifies NIFTY IT RSS = +3.0%, NIFTY AUTO RSS = -3.0%.
    """
    dates = [datetime.date(2023, 1, 1) + datetime.timedelta(days=i) for i in range(6)]

    # NIFTY IT: 30000 -> 31500 (+5.0%)
    sector_it_df = pl.DataFrame({
        "date": dates,
        "close": [30000.0, 30200.0, 30500.0, 30800.0, 31200.0, 31500.0],
    })

    # NIFTY AUTO: 15000 -> 14850 (-1.0%)
    sector_auto_df = pl.DataFrame({
        "date": dates,
        "close": [15000.0, 15100.0, 15050.0, 14950.0, 14900.0, 14850.0],
    })

    # Benchmark NIFTY 50: 20000 -> 20400 (+2.0%)
    nifty_df = pl.DataFrame({
        "date": dates,
        "close": [20000.0, 20100.0, 20200.0, 20250.0, 20350.0, 20400.0],
    })

    rss_it = compute_relative_sector_strength(sector_it_df, nifty_df, lookback_days=5)
    rss_auto = compute_relative_sector_strength(sector_auto_df, nifty_df, lookback_days=5)

    last_it_rss = rss_it.filter(pl.col("date") == dates[-1])["rss"][0]
    last_auto_rss = rss_auto.filter(pl.col("date") == dates[-1])["rss"][0]

    # RSS IT: +0.0500 - 0.0200 = +0.0300 (+3.0%)
    assert math.isclose(last_it_rss, 0.0300, abs_tol=1e-5)
    # RSS AUTO: -0.0100 - 0.0200 = -0.0300 (-3.0%)
    assert math.isclose(last_auto_rss, -0.0300, abs_tol=1e-5)


# =====================================================================
# Scenario 3: Anti-Lookahead Closed-Window Seam
# =====================================================================
def test_anti_lookahead_closed_window_seam():
    """Dr. Marcos López de Prado Lens:

    Mutating Day T+1 data has zero effect on Day T RSS values.
    """
    dates = [datetime.date(2023, 1, 1) + datetime.timedelta(days=i) for i in range(10)]
    sector_closes = [100.0 + i for i in range(10)]
    nifty_closes = [200.0 + (i * 2.0) for i in range(10)]

    sec_df = pl.DataFrame({"date": dates, "close": sector_closes})
    nifty_df = pl.DataFrame({"date": dates, "close": nifty_closes})

    rss_clean = compute_relative_sector_strength(sec_df, nifty_df, lookback_days=5)
    day_t_clean = rss_clean.filter(pl.col("date") == dates[5])["rss"][0]

    # Mutate Day T+1 (index 6)
    mutated_nifty = nifty_df.clone().with_columns(
        pl.when(pl.col("date") == dates[6])
        .then(pl.lit(150.0))
        .otherwise(pl.col("close"))
        .alias("close")
    )

    rss_mutated = compute_relative_sector_strength(sec_df, mutated_nifty, lookback_days=5)
    day_t_mutated = rss_mutated.filter(pl.col("date") == dates[5])["rss"][0]

    assert math.isclose(day_t_clean, day_t_mutated, abs_tol=1e-7), (
        "Day T RSS must be invariant to Day T+1 mutations"
    )


# =====================================================================
# Scenario 4: Breakout Trade Filtration by Relative Sector Tide
# =====================================================================
def test_breakout_trade_filtration_by_relative_sector_tide():
    """Euan Sinclair Lens:

    Candidate stocks in lagging sectors (RSS <= 0) are strictly rejected.
    """
    candidates_df = pl.DataFrame({
        "symbol": ["TCS", "MARUTI", "ICICIBANK"],
        "delivery_ratio": [2.5, 2.1, 1.9],
        "next_open": [3500.0, 10000.0, 950.0],
    })

    # Sector RSS map on Day T
    sector_rss_map = {
        "NIFTY IT": 0.0300,       # Leading (> 0)
        "NIFTY AUTO": -0.0300,    # Lagging (<= 0)
        "NIFTY BANK": 0.0150,     # Leading (> 0)
    }

    filtered_df, rejections, rejection_log = filter_by_sector_momentum(
        candidates_df=candidates_df,
        sector_rss_map=sector_rss_map,
    )

    assert len(filtered_df) == 2
    assert rejections == 1

    accepted_syms = filtered_df["symbol"].to_list()
    assert "TCS" in accepted_syms
    assert "ICICIBANK" in accepted_syms
    assert "MARUTI" not in accepted_syms

    # Verify rejection log
    assert len(rejection_log) == 1
    assert rejection_log[0]["symbol"] == "MARUTI"
    assert "NIFTY AUTO" in rejection_log[0]["reason"]


# =====================================================================
# Scenario 5: Multi-Trial DSR Accounting (N_trials = 3) & Win Rule
# =====================================================================
def test_multi_trial_dsr_accounting_and_win_rule():
    """Dr. Marcos López de Prado Lens:

    Experiment 2 sets N_trials = 3, penalizing observed Sharpe for multi-testing trials.
    """
    # 1. Verify DSR penalty increases with N_trials = 3 vs N_trials = 1
    dsr_1 = compute_deflated_sharpe_ratio(
        sharpe_ratio=1.25,
        num_observations=380,
        skewness=-0.35,
        kurtosis=3.90,
        num_trials=1,
    )
    dsr_3 = compute_deflated_sharpe_ratio(
        sharpe_ratio=1.25,
        num_observations=380,
        skewness=-0.35,
        kurtosis=3.90,
        num_trials=3,
    )

    # Multi-trial DSR must be strictly lower than single-trial DSR
    assert dsr_3 < dsr_1, f"DSR with 3 trials ({dsr_3}) must be penalized relative to 1 trial ({dsr_1})"
    assert dsr_3 >= 0.0 and dsr_3 <= 1.0

    # 2. Evaluate win rule with N_trials = 3
    baseline_metrics = {
        "calmar_ratio": 1.80,
        "max_drawdown_pct": 8.50,
        "net_expectancy_atr": 0.22,
        "deflated_sharpe_ratio": 0.96,
    }

    exp_metrics = {
        "calmar_ratio": 2.30,  # +27.8% >= +20%
        "max_drawdown_pct": 6.80,  # <= 8.50%
        "net_expectancy_atr": 0.28,  # >= +0.20 ATR
        "sharpe_ratio": 1.45,
        "num_trades": 380,
        "skewness": -0.35,
        "kurtosis": 3.90,
        "oos_profitable_years": 4,
    }

    decision = evaluate_sector_momentum_experiment(
        baseline_metrics=baseline_metrics,
        experiment_metrics=exp_metrics,
        num_trials=3,
    )

    assert "verdict" in decision
    assert "deflated_sharpe_ratio" in decision
    assert decision["num_trials"] == 3
    assert decision["is_win"] is True
    assert decision["verdict"] == "ADOPT"
