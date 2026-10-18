# tests/test_0012_metalabeling.py
# Frozen Golden Eval & Test Suite for Milestone 0012: Phase 2 LightGBM Meta-Labeling on Pullbacks
# Strictly reflecting specs/tests/0012-metalabeling-pullbacks.md

import datetime
import math
import numpy as np
import polars as pl
import pytest

from src.data.pipeline import load_daily_bars_parquet
from src.engine.metalabeling import (
    build_meta_labels,
    extract_pullback_meta_features,
    train_pullback_metalabel_model,
    predict_metalabel_probabilities,
    filter_candidates_by_metalabel,
)
from src.engine.cv import PurgedWalkForwardCV
from src.engine.benchmark_runner import run_experiment_simulation


# =====================================================================
# Scenario 1: Stationary Feature Extraction on Dip Day T (Dr. Ernest P. Chan Lens)
# =====================================================================
def test_scenario_1_stationary_feature_extraction_on_dip_day():
    """Dr. Ernest P. Chan Lens:
    Extracts 5 stationary, scale-invariant features on dip Day T close.
    Zero raw rupee price levels. Strict anti-lookahead invariance.
    """
    # Dip Day T: Close = 1000, EMA50 = 970, SMA20 = 1015, ATR14 = 25, Delivery Ratio = 1.5, RSI3 = 22.5
    df_t = pl.DataFrame({
        "symbol": ["RELIANCE", "RELIANCE"],
        "date": [datetime.date(2023, 1, 1), datetime.date(2023, 1, 2)],
        "close": [990.0, 1000.0],
        "ema50": [965.0, 970.0],
        "sma20": [1010.0, 1015.0],
        "atr14": [24.0, 25.0],
        "delivery_ratio": [1.2, 1.5],
        "rsi3": [35.0, 22.5],
    })

    features = extract_pullback_meta_features(df_t)

    expected_cols = [
        "dist_ema50_pct",
        "dist_sma20_pct",
        "norm_atr_pct",
        "delivery_ratio",
        "rsi3",
    ]
    for col in expected_cols:
        assert col in features.columns, f"Missing expected feature: {col}"

    # Verify Day T (index 1) values
    row_t = features.tail(1).to_dicts()[0]

    # dist_ema50_pct = (1000 - 970) / 970 * 100 = 30 / 970 * 100 = +3.0928%
    expected_dist_ema50 = ((1000.0 - 970.0) / 970.0) * 100.0
    assert math.isclose(row_t["dist_ema50_pct"], expected_dist_ema50, abs_tol=1e-3)

    # dist_sma20_pct = (1000 - 1015) / 1015 * 100 = -15 / 1015 * 100 = -1.4778%
    expected_dist_sma20 = ((1000.0 - 1015.0) / 1015.0) * 100.0
    assert math.isclose(row_t["dist_sma20_pct"], expected_dist_sma20, abs_tol=1e-3)

    # norm_atr_pct = (25 / 1000) * 100 = 2.5%
    assert math.isclose(row_t["norm_atr_pct"], 2.50, abs_tol=1e-3)

    # delivery_ratio = 1.5
    assert math.isclose(row_t["delivery_ratio"], 1.50, abs_tol=1e-3)

    # rsi3 = 22.5
    assert math.isclose(row_t["rsi3"], 22.5, abs_tol=1e-3)

    # Anti-lookahead check: adding future bar T+1 does not change Day T features
    df_with_future = df_t.vstack(
        pl.DataFrame({
            "symbol": ["RELIANCE"],
            "date": [datetime.date(2023, 1, 3)],
            "close": [1080.0],
            "ema50": [980.0],
            "sma20": [1025.0],
            "atr14": [30.0],
            "delivery_ratio": [3.0],
            "rsi3": [80.0],
        })
    )
    features_with_future = extract_pullback_meta_features(df_with_future)
    row_t_recalc = features_with_future.filter(pl.col("date") == datetime.date(2023, 1, 2)).to_dicts()[0]
    for col in expected_cols:
        assert math.isclose(row_t[col], row_t_recalc[col], abs_tol=1e-6), (
            f"Anti-lookahead violation on {col}: changed from {row_t[col]} to {row_t_recalc[col]}"
        )


# =====================================================================
# Scenario 2: Shallow Regularized LightGBM Architecture & Probability Calibration
# =====================================================================
def test_scenario_2_shallow_regularized_lightgbm_architecture():
    """Dr. Marcos López de Prado Lens:
    Shallow trees (max_depth=3, num_leaves=6), strict L1/L2 penalties,
    outputting calibrated probabilities in [0.0, 1.0].
    """
    np.random.seed(42)
    n_samples = 150
    X = np.random.randn(n_samples, 5)
    y_meta = np.random.binomial(n=1, p=0.60, size=n_samples)

    model = train_pullback_metalabel_model(
        X=X,
        y=y_meta,
        max_depth=3,
        num_leaves=6,
        reg_alpha=0.5,
        reg_lambda=2.0,
        n_estimators=50,
    )

    # Architectural checks
    assert model.max_depth <= 3
    assert model.num_leaves <= 6
    assert model.reg_alpha >= 0.5
    assert model.reg_lambda >= 2.0

    # Prediction checks
    X_test = np.random.randn(25, 5)
    probs = predict_metalabel_probabilities(model, X_test)

    assert len(probs) == 25
    assert np.all(probs >= 0.0) and np.all(probs <= 1.0)
    assert not np.isnan(probs).any()

    # Filter logic test
    candidates = pl.DataFrame({
        "symbol": [f"STOCK_{i}" for i in range(10)],
        "delivery_ratio": [2.0] * 10,
        "next_open": [500.0] * 10,
    })
    dummy_probs = np.array([0.70, 0.45, 0.62, 0.35, 0.58, 0.52, 0.81, 0.55, 0.49, 0.67])

    filtered, rejections = filter_candidates_by_metalabel(
        candidates_df=candidates,
        probabilities=dummy_probs,
        threshold=0.55,
    )

    # Expected retained: indices 0 (0.70), 2 (0.62), 4 (0.58), 6 (0.81), 7 (0.55), 9 (0.67) = 6 candidates
    assert len(filtered) == 6
    assert rejections == 4
    for prob in filtered["meta_prob"].to_list():
        assert prob >= 0.55


# =====================================================================
# Scenario 3: Purged & Embargoed Cross-Validation Invariant
# =====================================================================
def test_scenario_3_purged_embargoed_cross_validation_invariant():
    """Dr. Marcos López de Prado Lens:
    Purges overlapping forward holding periods and enforces 5-day embargo gap.
    """
    trades_df = pl.DataFrame({
        "trade_id": [0, 1, 2, 3],
        "entry_date": [
            datetime.date(2023, 9, 20),
            datetime.date(2023, 9, 28),  # overlaps test start 2023-10-01 -> PURGE
            datetime.date(2023, 10, 2),  # test trade
            datetime.date(2024, 10, 3),  # post-test within 5-day embargo -> EMBARGO
        ],
        "exit_date": [
            datetime.date(2023, 9, 25),
            datetime.date(2023, 10, 3),  # exits after 2023-10-01
            datetime.date(2023, 10, 7),
            datetime.date(2024, 10, 8),
        ],
    })

    cv = PurgedWalkForwardCV(
        train_years=2,
        test_years=1,
        step_years=1,
        embargo_days=5,
        start_date="2021-10-01",
        end_date="2025-10-01",
    )

    splits = list(cv.split(trades_df))
    assert len(splits) >= 1
    train_idx, test_idx = splits[0]

    # Clean train trade 0 must be included
    assert 0 in train_idx
    # Overlapping trade 1 must be strictly purged
    assert 1 not in train_idx
    # Test trade 2 must be in test
    assert 2 in test_idx


# =====================================================================
# Scenario 4: 5-Year Empirical Simulation & Pullback Filtering Win
# =====================================================================
def test_scenario_4_empirical_simulation_pullback_meta_win():
    """Euan Sinclair & Dr. Ernest P. Chan Lenses:
    5-Year empirical simulation of meta_pullback confirms win criteria:
    - Positive Frequency >= 75.0%
    - Profit Factor >= 1.80
    - Max Drawdown <= 1.80%
    - Net Expectancy >= +0.120 ATR
    - Calmar Ratio >= 0.40
    - Sample Count >= 25
    """
    df = load_daily_bars_parquet("data/parquet/daily_bars")

    res = run_experiment_simulation(
        df=df,
        experiment_name="meta_pullback",
        n_trials=3,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
    )

    metrics = res["metrics"]
    trades = res["trades"]

    assert len(trades) >= 25, f"Sample size {len(trades)} < 25"
    assert metrics["historical_positive_frequency"] >= 75.0, (
        f"Positive Frequency {metrics['historical_positive_frequency']}% < 75.0%"
    )
    assert metrics["profit_factor"] >= 1.80, (
        f"Profit Factor {metrics['profit_factor']} < 1.80"
    )
    assert metrics["max_drawdown_pct"] <= 1.80, (
        f"Max Drawdown {metrics['max_drawdown_pct']}% > 1.80%"
    )
    assert metrics["net_expectancy_atr"] >= 0.120, (
        f"Net Expectancy {metrics['net_expectancy_atr']} ATR < 0.120 ATR"
    )
    assert metrics["calmar_ratio"] >= 0.40, (
        f"Calmar Ratio {metrics['calmar_ratio']} < 0.40"
    )


# =====================================================================
# Scenario 5: Multiple Testing Tracking & Production Static API Export
# =====================================================================
def test_scenario_5_multiple_testing_tracking_and_static_api(tmp_path):
    """Dr. Marcos López de Prado Lens:
    DSR >= 0.90 after trial tracking, static API JSON artifacts updated.
    """
    df = load_daily_bars_parquet("data/parquet/daily_bars")

    res = run_experiment_simulation(
        df=df,
        experiment_name="meta_pullback",
        n_trials=2,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
    )

    metrics = res["metrics"]
    assert metrics["deflated_sharpe_ratio"] >= 0.90, (
        f"DSR {metrics['deflated_sharpe_ratio']} < 0.90"
    )

    # Verify static API export and experiments scorecard
    from src.engine.benchmark_runner import execute_full_benchmark_suite
    import json
    from pathlib import Path

    baseline_md = tmp_path / "BASELINE.md"
    baseline_md.write_text(Path("BASELINE.md").read_text(encoding="utf-8"), encoding="utf-8")
    out_dir = tmp_path / "results"

    results = execute_full_benchmark_suite(
        data_dir="data/parquet/daily_bars",
        output_dir=str(out_dir),
        baseline_md_path=str(baseline_md),
        baseline_name="baseline_pullback",
    )

    assert "meta_pullback" in results
    m_pull = results["meta_pullback"]
    assert m_pull["calmar_ratio"] >= 0.40
    assert m_pull["profit_factor"] >= 1.80
    assert m_pull["historical_positive_frequency"] >= 75.0
