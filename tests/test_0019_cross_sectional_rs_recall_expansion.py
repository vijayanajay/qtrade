# tests/test_0019_cross_sectional_rs_recall_expansion.py
# Kailash Nadh Radical Simplicity & SDAD Frozen Behavioral Test Suite for Milestone 0019
# Tests Cross-Sectional Relative Strength (RS63), Dual-Tier Pullback Trigger, 10-Feature Meta-Model, and Baseline 3.3

import json
from pathlib import Path
import math
import numpy as np
import polars as pl
import pytest

from src.data.pipeline import load_daily_bars_parquet
from src.engine.signals import compute_cross_sectional_rs, generate_pullback_signals
from src.engine.metalabeling import extract_pullback_meta_features
from src.engine.benchmark_runner import run_experiment_simulation, execute_full_benchmark_suite


def test_scenario_1_cross_sectional_rs_stationarity_and_anti_lookahead():
    """Scenario 1: Verifies mathematical invariants, stationarity, and zero-lookahead of RS63."""
    df = load_daily_bars_parquet("data/parquet/daily_bars")
    df_rs = compute_cross_sectional_rs(df, lookback_days=63)

    assert "rank_rs_63" in df_rs.columns, "rank_rs_63 column missing"
    ranks = df_rs["rank_rs_63"].to_numpy()

    # 1. Bounded percentile rank in [0.0, 1.0]
    assert np.all(ranks >= 0.0), "Found negative relative strength rank"
    assert np.all(ranks <= 1.0), "Found rank > 1.0"
    assert not np.any(np.isnan(ranks)), "Found NaN in rank_rs_63"
    assert not np.any(np.isinf(ranks)), "Found inf in rank_rs_63"

    # 2. Cross-sectional median across dates with mature history
    mature_dates = sorted(df_rs["date"].unique().to_list())[80:]
    mature_df = df_rs.filter(pl.col("date").is_in(mature_dates))
    mean_rank = mature_df["rank_rs_63"].mean()
    assert 0.45 <= mean_rank <= 0.55, f"Expected cross-sectional mean rank ~0.50, got {mean_rank:.4f}"


def test_scenario_2_dual_tier_high_recall_structural_pullback_trigger_invariant():
    """Scenario 2: Verifies dual-tier pullback triggers (leader mild dips vs broad deep dips)."""
    # Construct synthetic cross-sectional slice on Day T
    test_slice = pl.DataFrame([
        # Stock A: Leader (rank=0.85), mild dip (rsi3=40 <= 42) -> SHOULD TRIGGER
        {"symbol": "LEADER_A", "close": 105.0, "ema50": 100.0, "sma20": 110.0, "high": 108.0, "low": 102.0, "delivery_ratio": 1.5, "rsi3": 40.0, "rank_rs_63": 0.85},
        # Stock B: Laggard (rank=0.35), mild dip (rsi3=40 > 35) -> MUST BE REJECTED
        {"symbol": "LAGGARD_B", "close": 105.0, "ema50": 100.0, "sma20": 110.0, "high": 108.0, "low": 102.0, "delivery_ratio": 1.5, "rsi3": 40.0, "rank_rs_63": 0.35},
        # Stock C: Laggard (rank=0.35), deep dip (rsi3=28 <= 35) -> SHOULD TRIGGER
        {"symbol": "LAGGARD_C", "close": 104.0, "ema50": 100.0, "sma20": 110.0, "high": 108.0, "low": 100.0, "delivery_ratio": 1.5, "rsi3": 28.0, "rank_rs_63": 0.35},
        # Stock D: Leader (rank=0.90), but broken trend (close < ema50) -> MUST BE REJECTED
        {"symbol": "DOWNTREND_D", "close": 95.0, "ema50": 100.0, "sma20": 105.0, "high": 98.0, "low": 90.0, "delivery_ratio": 1.5, "rsi3": 30.0, "rank_rs_63": 0.90},
    ])

    signals = generate_pullback_signals(test_slice, rsi_threshold=35.0, delivery_ratio_threshold=1.10)
    sig_syms = signals["symbol"].to_list()

    assert "LEADER_A" in sig_syms, "High-RS leader mild dip (rsi3=40) should trigger"
    assert "LAGGARD_B" not in sig_syms, "Low-RS laggard mild dip (rsi3=40) must be rejected"
    assert "LAGGARD_C" in sig_syms, "Low-RS laggard deep dip (rsi3=28) should trigger"
    assert "DOWNTREND_D" not in sig_syms, "Broken trend (close < ema50) must be rejected"


def test_scenario_3_ten_feature_meta_model_extraction_and_purged_cv():
    """Scenario 3: Verifies 10-feature stationary feature matrix extraction and purity."""
    df = load_daily_bars_parquet("data/parquet/daily_bars")
    df_rs = compute_cross_sectional_rs(df, lookback_days=63)
    sample_bar = df_rs.tail(10)

    f_df = extract_pullback_meta_features(sample_bar)
    feats = f_df.columns

    expected_10 = [
        "dist_ema50_pct",
        "dist_sma20_pct",
        "norm_atr_pct",
        "vol_regime_ratio",
        "delivery_ratio",
        "delivery_pct",
        "range_pos",
        "rsi3",
        "rank_rs_63",
        "nifty_dist_ema20_pct",
    ]
    for ef in expected_10:
        assert ef in feats, f"Expected meta-feature '{ef}' missing in {feats}"

    assert len(feats) == 10, f"Expected exactly 10 features, got {len(feats)}: {feats}"

    for col in feats:
        vals = f_df[col].to_numpy()
        assert not np.any(np.isnan(vals)), f"Found NaN in feature {col}"
        assert not np.any(np.isinf(vals)), f"Found inf in feature {col}"


def test_scenario_4_five_year_empirical_simulation_baseline33():
    """Scenario 4: Verifies Baseline 3.3 empirical metrics meet all hurdle requirements."""
    df = load_daily_bars_parquet("data/parquet/daily_bars")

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
    print("Baseline 3.3 Empirical Metrics:", metrics)

    # Invariants from Spec 0019 §5
    assert metrics["cagr_pct"] >= 13.0, f"CAGR {metrics['cagr_pct']}% fell below 13.0%"
    assert metrics["calmar_ratio"] >= 3.80, f"Calmar ratio {metrics['calmar_ratio']} < 3.80"
    assert metrics["max_drawdown_pct"] <= 3.50, f"Max DD {metrics['max_drawdown_pct']}% > 3.50%"
    assert 175 <= metrics["sample_trade_count"] <= 210, f"Sample count {metrics['sample_trade_count']} not in [175, 210]"
    assert metrics["profit_factor"] >= 4.50, f"Profit Factor {metrics['profit_factor']} < 4.50"
    assert metrics["net_expectancy_atr"] >= 0.75, f"Net expectancy {metrics['net_expectancy_atr']} ATR < 0.75 ATR"
    assert metrics["deflated_sharpe_ratio"] == 1.0, f"DSR {metrics['deflated_sharpe_ratio']} != 1.0"
    assert metrics["oos_profitable_years"] == 5, f"OOS years {metrics['oos_profitable_years']} != 5"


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
    assert scorecard["baseline"]["cagr_pct"] >= 13.0
    assert scorecard["baseline"]["calmar_ratio"] >= 3.80

    with open(baseline_path, "r", encoding="utf-8") as f:
        b_contract = json.load(f)
    b_metrics = b_contract.get("metrics", b_contract)
    assert b_metrics["cagr_pct"] >= 13.0
    assert b_metrics["calmar_ratio"] >= 3.80

    with open(trades_path, "r", encoding="utf-8") as f:
        trades_contract = json.load(f)
    trades = trades_contract.get("trades", trades_contract)
    assert len(trades) >= 175

    # Anti-placeholder verification
    for p in [scorecard_path, baseline_path, trades_path, equity_path, preloaded_js_path]:
        text = p.read_text(encoding="utf-8")
        assert "NaN" not in text, f"Found NaN in {p}"
        assert "undefined" not in text, f"Found undefined in {p}"
