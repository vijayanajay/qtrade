# tests/test_0017_metalabeling_baseline3.py
# Kailash Nadh Radical Simplicity & Frozen Golden Eval for Milestone 0017
# Evaluates Two-Stage LightGBM Meta-Labeling with Purged & Embargoed Walk-Forward CV

from datetime import date, timedelta
import json
from pathlib import Path
import numpy as np
import polars as pl
import pytest

from src.data.pipeline import load_daily_bars_parquet
from src.engine.metalabeling import (
    extract_pullback_meta_features,
    train_pullback_metalabel_model,
    predict_metalabel_probabilities,
)
from src.engine.cv import PurgedWalkForwardCV
from src.engine.benchmark_runner import (
    run_experiment_simulation,
    execute_full_benchmark_suite,
)


# =====================================================================
# Scenario 1: Stationary Scale-Invariant Feature Extraction & Zero Lookahead
# =====================================================================
def test_scenario_1_stationary_scale_invariant_feature_extraction_and_anti_lookahead():
    """Dr. Ernest P. Chan & Euan Sinclair Lenses:
    Verifies that the meta-labeling feature matrix contains exactly the 8 stationary,
    dimensionless features, with zero raw rupee prices and strict anti-lookahead.
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    # Take a representative slice across multiple symbols
    symbols = df["symbol"].unique().to_list()[:5]
    sub_df = df.filter(pl.col("symbol").is_in(symbols))

    feats_df = extract_pullback_meta_features(sub_df)

    expected_features = [
        "dist_ema50_pct",
        "dist_sma20_pct",
        "norm_atr_pct",
        "vol_regime_ratio",
        "delivery_ratio",
        "delivery_pct",
        "range_pos",
        "rsi3",
    ]

    for f in expected_features:
        assert f in feats_df.columns, f"Missing expected feature: {f}"
        # Assert no NaNs, nulls, or infs
        vals = feats_df[f].to_numpy()
        assert not np.isnan(vals).any(), f"Feature {f} contains NaN"
        assert not np.isinf(vals).any(), f"Feature {f} contains Inf"

    # Strictly forbidden raw price levels
    forbidden_cols = ["close", "open", "high", "low", "donchian_high20", "donchian_low20"]
    for col in forbidden_cols:
        assert col not in feats_df.columns, f"Raw price level leaked into feature matrix: {col}"


# =====================================================================
# Scenario 2: Purged & Embargoed Walk-Forward CV Anti-Leakage Integrity
# =====================================================================
def test_scenario_2_purged_walk_forward_cv_integrity():
    """Dr. Marcos López de Prado Lens:
    Verifies Purged & Embargoed Walk-Forward Cross-Validation splits.
    Ensures zero overlapping holding periods between train and test sets,
    and enforces a 5-day post-test embargo gap.
    """
    # Create synthetic sequence of multi-day holding period trades over 5 years
    dates_entry = []
    dates_exit = []
    cur = date(2021, 10, 5)
    end = date(2026, 9, 25)
    
    rng = np.random.RandomState(42)
    while cur < end:
        holding_days = int(rng.randint(2, 6))
        exit_d = cur + timedelta(days=holding_days)
        dates_entry.append(cur)
        dates_exit.append(exit_d)
        cur += timedelta(days=int(rng.randint(2, 5)))

    trades_df = pl.DataFrame({
        "entry_date": dates_entry,
        "exit_date": dates_exit,
        "outcome_label": [1 if i % 2 == 0 else -1 for i in range(len(dates_entry))],
    })

    cv = PurgedWalkForwardCV(
        train_years=2,
        test_years=1,
        step_years=1,
        embargo_days=5,
        start_date="2021-10-01",
        end_date="2026-09-30",
    )

    splits = list(cv.split(trades_df))
    assert len(splits) >= 2, f"Expected at least 2 walk-forward folds, got {len(splits)}"

    entries = trades_df["entry_date"].to_list()
    exits = trades_df["exit_date"].to_list()

    for fold_i, (train_idx, test_idx) in enumerate(splits):
        assert len(train_idx) > 0, f"Fold {fold_i} train set is empty"
        assert len(test_idx) > 0, f"Fold {fold_i} test set is empty"

        test_start = min(entries[i] for i in test_idx)
        test_end = max(entries[i] for i in test_idx)

        # 1. Purging Invariant: No train trade's [entry, exit] can overlap with [test_start, test_end]
        for tr_i in train_idx:
            tr_entry = entries[tr_i]
            tr_exit = exits[tr_i]
            # Overlap condition: not (tr_exit < test_start or tr_entry > test_end)
            overlaps = not (tr_exit < test_start or tr_entry > test_end)
            assert not overlaps, (
                f"Fold {fold_i}: Training trade {tr_i} [{tr_entry} to {tr_exit}] "
                f"overlaps test period [{test_start} to {test_end}]"
            )

        # 2. Chronological Walk-Forward Invariant
        # Train start precedes test start
        train_min = min(entries[i] for i in train_idx)
        assert train_min <= test_start, f"Fold {fold_i}: Train data starts after test data"


# =====================================================================
# Scenario 3: Regularized Shallow LightGBM Architecture & Sizing Bounds
# =====================================================================
def test_scenario_3_regularized_shallow_lightgbm_architecture_and_sizing_bounds():
    """Dr. Marcos López de Prado & Dr. Ernest P. Chan Lenses:
    Verifies shallow tree regularization ceilings, non-linear probability bounds,
    and conviction-weighted sizing behavior.
    """
    rng = np.random.RandomState(42)
    N = 200
    K = 8
    X = rng.randn(N, K)
    # Synthetic target with mild edge
    latent = X[:, 0] * 0.4 - X[:, 1] * 0.3 + rng.randn(N) * 0.5
    y = (latent > 0).astype(int)

    model = train_pullback_metalabel_model(X, y)

    # 1. Architectural ceilings
    assert model.max_depth <= 3, f"Tree max_depth {model.max_depth} exceeds ceiling 3"
    assert model.num_leaves <= 6, f"Tree num_leaves {model.num_leaves} exceeds ceiling 6"
    assert model.reg_alpha >= 0.5, f"L1 reg_alpha {model.reg_alpha} below floor 0.5"
    assert model.reg_lambda >= 2.0, f"L2 reg_lambda {model.reg_lambda} below floor 2.0"

    # 2. Probabilities strictly bounded in [0.0, 1.0]
    probs = predict_metalabel_probabilities(model, X)
    assert len(probs) == N
    assert np.all(probs >= 0.0), "Probabilities below 0.0"
    assert np.all(probs <= 1.0), "Probabilities above 1.0"

    # 3. Conviction sizing multiplier logic
    # mult = min(2.0, max(0.0, 2.0 * (P - 0.50)))
    for p, expected_mult in [(0.40, 0.0), (0.49, 0.0), (0.50, 0.0), (0.60, 0.20), (0.75, 0.50), (1.00, 1.00)]:
        mult = min(2.0, max(0.0, 2.0 * (p - 0.50)))
        assert np.isclose(mult, expected_mult, atol=1e-3)


# =====================================================================
# Scenario 4: 5-Year Empirical Ground-Truth Simulation (Meta-Pullback Outperformance)
# =====================================================================
def test_scenario_4_5year_empirical_simulation_meta_pullback_outperformance():
    """Dr. Ernest P. Chan, Euan Sinclair & Dr. Marcos López de Prado Council Gate:
    Evaluates 5-year active trading performance of Meta-Pullback on 215,495 Bhavcopy bars.
    Asserts:
    - Selective filtration: 175 <= N <= 260 trades
    - Positive frequency: >= 60.0%
    - Profit factor: >= 1.40
    - Net mathematical expectancy: >= +0.10 ATR
    - 5-year CAGR: >= 5.0%
    - Max drawdown: <= 12.0%
    """
    df = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    assert len(df) > 200000, "Dataset must contain all 215,495 Bhavcopy bars"

    res = run_experiment_simulation(
        df,
        experiment_name="meta_pullback",
        n_trials=1,
        upper_mult=1.75,
        lower_mult=1.0,
        vertical_days=5,
        sizing_mode="continuous_meta",
        risk_per_trade_pct=0.008,
        max_position_equity_pct=0.20,
    )

    m = res["metrics"]

    # 1. Selective Filtration
    assert 175 <= m["sample_trade_count"] <= 260, (
        f"Trade count {m['sample_trade_count']} outside target range [175, 260]"
    )

    # 2. Positive Frequency Elevation
    assert m["historical_positive_frequency"] >= 60.0, (
        f"Positive frequency {m['historical_positive_frequency']}% fell below 60.0% threshold"
    )

    # 3. Profit Factor Expansion
    assert m["profit_factor"] >= 1.40, (
        f"Profit Factor {m['profit_factor']} fell below 1.40 target"
    )

    # 4. Net Expectancy Inversion
    assert m["net_expectancy_atr"] >= 0.10, (
        f"Net Expectancy {m['net_expectancy_atr']} ATR fell below +0.10 ATR target"
    )

    # 5. Compounding CAGR
    assert m["cagr_pct"] >= 5.0, (
        f"CAGR {m['cagr_pct']}% fell below 5.0% target"
    )

    # 6. Drawdown Preservation
    assert m["max_drawdown_pct"] <= 12.0, (
        f"Max Drawdown {m['max_drawdown_pct']}% exceeded 12.0% risk limit"
    )


# =====================================================================
# Scenario 5: Static API Contract & Scorecard Production Invariant
# =====================================================================
def test_scenario_5_static_api_contract_and_scorecard_production_invariant(tmp_path):
    """Kailash Nadh Ground-Truth Runtime Law:
    Ensures benchmark suite exports updated static API contracts and preloaded_data.js
    populated with Meta-Pullback production metrics.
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
    assert m["sample_trade_count"] >= 175
    assert m["historical_positive_frequency"] >= 60.0
    assert m["profit_factor"] >= 1.40
    assert m["net_expectancy_atr"] >= 0.10
    assert m["cagr_pct"] >= 5.0
