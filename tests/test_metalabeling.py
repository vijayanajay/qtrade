# tests/test_metalabeling.py
# Frozen Golden Eval & Test Suite for Milestone 4: Meta-Labeling Machine Learning Experiment
# Strictly reflecting specs/tests/0004-metalabeling-experiment.md

import math
import numpy as np
import polars as pl
import pytest

from src.engine.metalabeling import (
    build_meta_labels,
    extract_meta_features,
    train_metalabel_model,
    predict_metalabel_probabilities,
    filter_candidates_by_metalabel,
    evaluate_experiment_win_rule,
)


# =====================================================================
# Scenario 1: Binary Meta-Label Formulation
# =====================================================================
def test_binary_meta_label_formulation():
    """Dr. Marcos López de Prado Lens:

    y_meta = 1 if Triple Barrier y == +1 (Upper Barrier touched),
    y_meta = 0 if y in {-1, 0} (Lower Barrier touched or Vertical Horizon reached).
    """
    trades_df = pl.DataFrame({
        "trade_id": [0, 1, 2, 3, 4],
        "outcome_label": [1, -1, 0, -1, 1],
    })

    meta_labels = build_meta_labels(trades_df)

    assert isinstance(meta_labels, (pl.Series, np.ndarray))
    labels_list = meta_labels.to_list() if isinstance(meta_labels, pl.Series) else meta_labels.tolist()
    assert labels_list == [1, 0, 0, 0, 1], f"Expected [1, 0, 0, 0, 1], got {labels_list}"


# =====================================================================
# Scenario 2: Stationary Microstructure Feature Extraction
# =====================================================================
def test_stationary_microstructure_feature_extraction():
    """Dr. Ernest P. Chan Lens:

    Extracts 7 dimensionless, scale-invariant stationary features. Zero raw price levels.
    """
    df = pl.DataFrame({
        "symbol": ["RELIANCE"],
        "close": [2550.0],
        "high": [2570.0],
        "low": [2530.0],
        "open": [2540.0],
        "volume": [500000],
        "delivery_qty": [250000],
        "delivery_pct": [50.0],
        "delivery_sma20": [125000.0],
        "delivery_ratio": [2.0],
        "donchian_high20": [2580.0],
        "donchian_low20": [2480.0],
        "atr14": [51.0],
        "futures_change_oi_3d_pct": [6.5],
        "volume_sma20": [250000.0],
        "close_lag5": [2500.0],
    })

    features_df = extract_meta_features(df)

    expected_cols = [
        "range_pos_20",
        "delivery_ratio",
        "delivery_pct",
        "norm_atr",
        "oi_expansion_3d",
        "rel_volume",
        "momentum_5d",
    ]
    for col in expected_cols:
        assert col in features_df.columns, f"Missing feature column: {col}"

    row = next(features_df.iter_rows(named=True))
    # range_pos_20 = (2550 - 2480) / (2580 - 2480) = 70 / 100 = 0.70
    assert math.isclose(row["range_pos_20"], 0.7000, abs_tol=1e-4)
    # delivery_ratio = 250000 / 125000 = 2.0
    assert math.isclose(row["delivery_ratio"], 2.0000, abs_tol=1e-4)
    # delivery_pct = 50.0
    assert math.isclose(row["delivery_pct"], 50.0000, abs_tol=1e-4)
    # norm_atr = (51.0 / 2550) * 100 = 2.0%
    assert math.isclose(row["norm_atr"], 2.0000, abs_tol=1e-4)
    # oi_expansion_3d = 6.5
    assert math.isclose(row["oi_expansion_3d"], 6.5000, abs_tol=1e-4)
    # rel_volume = 500000 / 250000 = 2.0
    assert math.isclose(row["rel_volume"], 2.0000, abs_tol=1e-4)
    # momentum_5d = (2550 - 2500) / 2500 = 0.02
    assert math.isclose(row["momentum_5d"], 0.0200, abs_tol=1e-4)


# =====================================================================
# Scenario 3: Shallow Regularized LightGBM Training & Prediction
# =====================================================================
def test_shallow_regularized_lightgbm_training_and_prediction():
    """Dr. Marcos López de Prado Lens:

    Shallow trees (depth 3-5), strict L1/L2 regularization, sample uniqueness weighting.
    """
    np.random.seed(42)
    n_samples = 200
    n_features = 7
    X = np.random.randn(n_samples, n_features)
    y = np.random.binomial(n=1, p=0.45, size=n_samples)
    weights = np.random.uniform(0.5, 1.5, size=n_samples)

    model = train_metalabel_model(
        X=X,
        y=y,
        sample_weights=weights,
        max_depth=3,
        num_leaves=7,
        reg_alpha=0.5,
        reg_lambda=2.0,
    )

    # Check model architecture bounds
    assert model.max_depth <= 5 and model.max_depth >= 3
    assert model.num_leaves <= 15
    assert model.reg_alpha >= 0.1
    assert model.reg_lambda >= 1.0

    # Predictions
    X_test = np.random.randn(20, n_features)
    probs = predict_metalabel_probabilities(model, X_test)

    assert len(probs) == 20
    assert isinstance(probs, np.ndarray)
    assert np.all(probs >= 0.0) and np.all(probs <= 1.0)
    assert not np.isnan(probs).any()


# =====================================================================
# Scenario 4: Out-Of-Sample Trade Filtration
# =====================================================================
def test_out_of_sample_trade_filtration():
    """Candidate proposals filtered by predicted barrier probability >= threshold."""
    candidates_df = pl.DataFrame({
        "symbol": ["SYM_1", "SYM_2", "SYM_3", "SYM_4"],
        "delivery_ratio": [2.5, 1.8, 2.1, 1.9],
        "next_open": [500.0, 1000.0, 750.0, 300.0],
    })
    probs = np.array([0.75, 0.42, 0.58, 0.51])

    filtered_df, rejections = filter_candidates_by_metalabel(
        candidates_df=candidates_df,
        probabilities=probs,
        threshold=0.55,
    )

    assert len(filtered_df) == 2
    assert rejections == 2
    retained_symbols = filtered_df["symbol"].to_list()
    assert retained_symbols == ["SYM_1", "SYM_3"]


# =====================================================================
# Scenario 5: Scientific Scorecard Evaluation & Adoption Decision
# =====================================================================
def test_scientific_scorecard_evaluation_and_adoption_decision():
    """BASELINE.md §4 Scientific Win Rule:

    WIN <=> Delta Calmar >= +20% AND Max DD <= Baseline Max DD.
    Disqualifications: Drawdown Blowout (>12%) or Tail Risk (Loss to Win > 2.5x).
    """
    baseline_metrics = {
        "calmar_ratio": 1.80,
        "max_drawdown_pct": 8.50,
        "net_expectancy_atr": 0.22,
        "deflated_sharpe_ratio": 0.96,
        "cagr_pct": 15.30,
        "profit_factor": 1.45,
        "historical_positive_frequency": 55.0,
        "oos_profitable_years": 4,
    }

    # Case 5A: Clean Win (ADOPT)
    exp_win = {
        "calmar_ratio": 2.40,  # Delta = +33.3% >= +20%
        "max_drawdown_pct": 6.20,  # <= 8.50%
        "net_expectancy_atr": 0.31,  # >= +0.20 ATR
        "deflated_sharpe_ratio": 0.97,  # > 0.95
        "avg_loss_to_win_ratio": 1.40,  # <= 2.5
        "oos_profitable_years": 5,  # >= 4
    }
    decision_5a = evaluate_experiment_win_rule(baseline_metrics, exp_win)
    assert decision_5a["verdict"] == "ADOPT"
    assert decision_5a["is_win"] is True
    assert decision_5a["delta_calmar_pct"] >= 20.0

    # Case 5B: Drawdown Blowout (REJECT)
    exp_blowout = {
        "calmar_ratio": 2.50,
        "max_drawdown_pct": 13.20,  # > 12.0% FATAL
        "net_expectancy_atr": 0.32,
        "deflated_sharpe_ratio": 0.97,
        "avg_loss_to_win_ratio": 1.50,
        "oos_profitable_years": 4,
    }
    decision_5b = evaluate_experiment_win_rule(baseline_metrics, exp_blowout)
    assert decision_5b["verdict"] == "REJECT"
    assert decision_5b["is_win"] is False
    assert "Drawdown Blowout" in decision_5b["rejection_reason"]

    # Case 5C: Tail Risk / Negative Skew (REJECT)
    exp_tail_risk = {
        "calmar_ratio": 2.20,
        "max_drawdown_pct": 7.50,
        "net_expectancy_atr": 0.25,
        "deflated_sharpe_ratio": 0.96,
        "avg_loss_to_win_ratio": 2.80,  # > 2.5 FATAL
        "oos_profitable_years": 4,
    }
    decision_5c = evaluate_experiment_win_rule(baseline_metrics, exp_tail_risk)
    assert decision_5c["verdict"] == "REJECT"
    assert decision_5c["is_win"] is False
    assert "Negative Skewness" in decision_5c["rejection_reason"]
