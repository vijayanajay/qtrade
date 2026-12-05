# src/engine/metalabeling.py
# Kailash Nadh Radical Simplicity & Dr. Marcos López de Prado Meta-Labeling Framework
# Secondary regularized LightGBM classifier predicting P(y_meta = 1 | X_T) to filter false breakouts

from typing import Any, Dict, List, Optional, Tuple
import numpy as np
import polars as pl

# ponytail: ceiling is shallow LightGBM binary classifier with fixed 0.55 threshold, upgrade path is dynamic probability threshold tuned to market regime


def build_meta_labels(trades_df: pl.DataFrame) -> pl.Series:
    """Constructs binary meta-labels from path-dependent Triple Barrier outcomes.
    
    In accordance with Dr. Marcos López de Prado:
    - y_meta = 1 if y == +1 (Upper Barrier touched)
    - y_meta = 0 if y in {-1, 0} (Lower Barrier / Stop touched or Vertical Horizon reached)
    """
    expr = (
        pl.when(pl.col("outcome_label") == 1)
        .then(1)
        .otherwise(0)
        .cast(pl.Int64)
        .alias("y_meta")
    )
    return trades_df.select(expr)["y_meta"]


def extract_meta_features(df: pl.DataFrame) -> pl.DataFrame:
    """Extracts 7 dimensionless, stationary market context & microstructure features.
    
    In accordance with Dr. Ernest P. Chan:
    - Features are stationary, scale-invariant, and bounded.
    - Zero raw rupee price levels are passed to the ML model.
    """
    exprs = []

    # 1. 20-Day Range Location: (close - donchian_low20) / (donchian_high20 - donchian_low20)
    range_span = pl.col("donchian_high20") - pl.col("donchian_low20")
    exprs.append(
        pl.when(range_span > 0)
        .then((pl.col("close") - pl.col("donchian_low20")) / range_span)
        .otherwise(0.5)
        .cast(pl.Float64)
        .alias("range_pos_20")
    )

    # 2. Delivery Ratio
    if "delivery_ratio" in df.columns:
        exprs.append(pl.col("delivery_ratio").cast(pl.Float64).alias("delivery_ratio"))
    elif "delivery_sma20" in df.columns and "delivery_qty" in df.columns:
        exprs.append(
            (pl.col("delivery_qty").cast(pl.Float64) / pl.col("delivery_sma20"))
            .cast(pl.Float64)
            .alias("delivery_ratio")
        )
    else:
        exprs.append(pl.lit(1.0).alias("delivery_ratio"))

    # 3. Delivery %
    if "delivery_pct" in df.columns:
        exprs.append(pl.col("delivery_pct").cast(pl.Float64).alias("delivery_pct"))
    elif "delivery_qty" in df.columns and "volume" in df.columns:
        exprs.append(
            ((pl.col("delivery_qty").cast(pl.Float64) / pl.col("volume")) * 100.0)
            .cast(pl.Float64)
            .alias("delivery_pct")
        )
    else:
        exprs.append(pl.lit(50.0).alias("delivery_pct"))

    # 4. Normalized Daily ATR: (ATR14 / Close) * 100
    if "atr14" in df.columns:
        exprs.append(
            ((pl.col("atr14") / pl.col("close")) * 100.0).cast(pl.Float64).alias("norm_atr")
        )
    else:
        exprs.append(pl.lit(2.0).alias("norm_atr"))

    # 5. 3-Day OI Expansion %
    if "futures_change_oi_3d_pct" in df.columns:
        exprs.append(
            pl.col("futures_change_oi_3d_pct").cast(pl.Float64).alias("oi_expansion_3d")
        )
    elif "oi_expansion_3d" in df.columns:
        exprs.append(pl.col("oi_expansion_3d").cast(pl.Float64).alias("oi_expansion_3d"))
    else:
        exprs.append(pl.lit(0.0).alias("oi_expansion_3d"))

    # 6. Relative Volume: Volume / SMA20(Volume)
    if "volume_sma20" in df.columns:
        exprs.append(
            (pl.col("volume").cast(pl.Float64) / pl.col("volume_sma20"))
            .cast(pl.Float64)
            .alias("rel_volume")
        )
    else:
        exprs.append(pl.lit(1.0).alias("rel_volume"))

    # 7. 5-Day Momentum: (Close - Close_t-5) / Close_t-5
    if "close_lag5" in df.columns:
        exprs.append(
            ((pl.col("close") - pl.col("close_lag5")) / pl.col("close_lag5"))
            .cast(pl.Float64)
            .alias("momentum_5d")
        )
    else:
        exprs.append(pl.lit(0.0).alias("momentum_5d"))

    return df.select(exprs)


def extract_pullback_meta_features(df: pl.DataFrame) -> pl.DataFrame:
    """Extracts 8 stationary, scale-invariant pullback market context features.
    
    In accordance with Dr. Ernest P. Chan & Euan Sinclair:
    - Features are dimensionless ratios and percentage offsets.
    - Zero raw rupee price levels are passed to the ML model.
    - Strict anti-lookahead invariance on Day T close.
    - Complete fill_null / fill_nan safety for initial indicator warm-up bars.
    """
    exprs = []
    cols = df.columns

    # 1. Distance to 50 EMA %: (Close - EMA50) / EMA50 * 100
    if "dist_ema50_pct" in cols:
        exprs.append(pl.col("dist_ema50_pct").fill_null(0.0).fill_nan(0.0).cast(pl.Float64).alias("dist_ema50_pct"))
    elif "close" in cols and "ema50" in cols:
        exprs.append(
            (((pl.col("close") - pl.col("ema50")) / (pl.col("ema50") + 1e-9)) * 100.0)
            .fill_null(0.0)
            .fill_nan(0.0)
            .cast(pl.Float64)
            .alias("dist_ema50_pct")
        )
    else:
        exprs.append(pl.lit(0.0).alias("dist_ema50_pct"))

    # 2. Distance to 20 SMA %: (Close - SMA20) / SMA20 * 100
    if "dist_sma20_pct" in cols:
        exprs.append(pl.col("dist_sma20_pct").fill_null(0.0).fill_nan(0.0).cast(pl.Float64).alias("dist_sma20_pct"))
    elif "close" in cols and "sma20" in cols:
        exprs.append(
            (((pl.col("close") - pl.col("sma20")) / (pl.col("sma20") + 1e-9)) * 100.0)
            .fill_null(0.0)
            .fill_nan(0.0)
            .cast(pl.Float64)
            .alias("dist_sma20_pct")
        )
    else:
        exprs.append(pl.lit(0.0).alias("dist_sma20_pct"))

    # 3. Normalized ATR %: (ATR14 / Close) * 100
    if "norm_atr_pct" in cols:
        exprs.append(pl.col("norm_atr_pct").fill_null(2.0).fill_nan(2.0).cast(pl.Float64).alias("norm_atr_pct"))
    elif "close" in cols and "atr14" in cols:
        exprs.append(
            (((pl.col("atr14")) / (pl.col("close") + 1e-9)) * 100.0)
            .fill_null(2.0)
            .fill_nan(2.0)
            .cast(pl.Float64)
            .alias("norm_atr_pct")
        )
    else:
        exprs.append(pl.lit(2.0).alias("norm_atr_pct"))

    # 4. Volatility Regime Ratio: HV10 / HV30
    if "vol_regime_ratio" in cols:
        exprs.append(pl.col("vol_regime_ratio").fill_null(1.0).fill_nan(1.0).cast(pl.Float64).alias("vol_regime_ratio"))
    elif "close" in cols:
        over_expr = pl.col("close").shift(1).over("symbol") if "symbol" in cols else pl.col("close").shift(1)
        log_ret = (pl.col("close") / (over_expr + 1e-9)).log()
        std10 = log_ret.rolling_std(window_size=10).over("symbol") if "symbol" in cols else log_ret.rolling_std(window_size=10)
        std30 = log_ret.rolling_std(window_size=30).over("symbol") if "symbol" in cols else log_ret.rolling_std(window_size=30)
        ratio = pl.when(std30 > 0).then(std10 / std30).otherwise(1.0).clip(0.2, 5.0)
        exprs.append(ratio.fill_null(1.0).fill_nan(1.0).cast(pl.Float64).alias("vol_regime_ratio"))
    else:
        exprs.append(pl.lit(1.0).alias("vol_regime_ratio"))

    # 5. Delivery Ratio: delivery_qty / delivery_sma20
    if "delivery_ratio" in cols:
        exprs.append(pl.col("delivery_ratio").fill_null(1.0).fill_nan(1.0).clip(0.1, 10.0).cast(pl.Float64).alias("delivery_ratio"))
    elif "delivery_qty" in cols and "delivery_sma20" in cols:
        exprs.append(
            (pl.col("delivery_qty").cast(pl.Float64) / (pl.col("delivery_sma20") + 1e-9))
            .fill_null(1.0)
            .fill_nan(1.0)
            .clip(0.1, 10.0)
            .cast(pl.Float64)
            .alias("delivery_ratio")
        )
    else:
        exprs.append(pl.lit(1.0).alias("delivery_ratio"))

    # 6. Delivery %: (delivery_qty / volume) * 100
    if "delivery_pct" in cols:
        exprs.append(pl.col("delivery_pct").fill_null(50.0).fill_nan(50.0).clip(0.0, 100.0).cast(pl.Float64).alias("delivery_pct"))
    elif "delivery_qty" in cols and "volume" in cols:
        exprs.append(
            pl.when(pl.col("volume") > 0)
            .then((pl.col("delivery_qty").cast(pl.Float64) / pl.col("volume")) * 100.0)
            .otherwise(50.0)
            .fill_null(50.0)
            .fill_nan(50.0)
            .clip(0.0, 100.0)
            .cast(pl.Float64)
            .alias("delivery_pct")
        )
    else:
        exprs.append(pl.lit(50.0).alias("delivery_pct"))

    # 7. Range Position: (close - low) / (high - low)
    if "range_pos" in cols:
        exprs.append(pl.col("range_pos").fill_null(0.50).fill_nan(0.50).clip(0.0, 1.0).cast(pl.Float64).alias("range_pos"))
    elif "close" in cols and "high" in cols and "low" in cols:
        span = pl.col("high") - pl.col("low")
        exprs.append(
            pl.when(span > 0)
            .then((pl.col("close") - pl.col("low")) / span)
            .otherwise(0.50)
            .fill_null(0.50)
            .fill_nan(0.50)
            .clip(0.0, 1.0)
            .cast(pl.Float64)
            .alias("range_pos")
        )
    else:
        exprs.append(pl.lit(0.50).alias("range_pos"))

    # 8. 3-Day RSI on dip day
    if "rsi3" in cols:
        exprs.append(pl.col("rsi3").fill_null(50.0).fill_nan(50.0).clip(0.0, 100.0).cast(pl.Float64).alias("rsi3"))
    else:
        exprs.append(pl.lit(50.0).alias("rsi3"))

    # 9. Cross-Sectional Relative Strength Rank (RS63): rank_rs_63
    if "rank_rs_63" in cols:
        exprs.append(pl.col("rank_rs_63").fill_null(0.50).fill_nan(0.50).clip(0.0, 1.0).cast(pl.Float64).alias("rank_rs_63"))
    else:
        exprs.append(pl.lit(0.50).alias("rank_rs_63"))

    # 10. NIFTY Benchmark Distance to 20 EMA %
    if "nifty_dist_ema20_pct" in cols:
        exprs.append(pl.col("nifty_dist_ema20_pct").fill_null(0.0).fill_nan(0.0).cast(pl.Float64).alias("nifty_dist_ema20_pct"))
    else:
        exprs.append(pl.lit(0.0).alias("nifty_dist_ema20_pct"))

    return df.select(exprs)


def train_metalabel_model(
    X: np.ndarray,
    y: np.ndarray,
    sample_weights: Optional[np.ndarray] = None,
    max_depth: int = 3,
    num_leaves: int = 7,
    reg_alpha: float = 0.5,
    reg_lambda: float = 2.0,
    learning_rate: float = 0.05,
    n_estimators: int = 100,
) -> Any:
    """Trains a shallow regularized LightGBM binary classifier on meta-labels.
    
    In accordance with Dr. Marcos López de Prado:
    - Shallow depth (3 <= max_depth <= 5) and small leaf count to cancel noise.
    - Strict L1 (reg_alpha) and L2 (reg_lambda) regularization.
    - Ingests harmonic sample uniqueness weights (sample_weight) from Milestone 3.
    """
    import lightgbm as lgb

    bounded_depth = max(3, min(5, max_depth))
    bounded_leaves = max(4, min(15, num_leaves))

    model = lgb.LGBMClassifier(
        max_depth=bounded_depth,
        num_leaves=bounded_leaves,
        reg_alpha=max(0.1, reg_alpha),
        reg_lambda=max(1.0, reg_lambda),
        learning_rate=learning_rate,
        n_estimators=n_estimators,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42,
        verbose=-1,
    )

    model.fit(X, y, sample_weight=sample_weights)
    return model


def train_pullback_metalabel_model(
    X: np.ndarray,
    y: np.ndarray,
    sample_weights: Optional[np.ndarray] = None,
    max_depth: int = 3,
    num_leaves: int = 6,
    reg_alpha: float = 0.5,
    reg_lambda: float = 2.0,
    learning_rate: float = 0.05,
    n_estimators: int = 50,
) -> Any:
    """Trains a shallow regularized LightGBM binary classifier for pullback trade proposals.
    
    In accordance with Dr. Marcos López de Prado:
    - Shallow depth (max_depth=3, num_leaves=6) to prevent noise overfitting.
    - Strict L1 (reg_alpha=0.5) and L2 (reg_lambda=2.0) penalties.
    """
    import lightgbm as lgb

    bounded_depth = min(3, max_depth)
    bounded_leaves = min(6, num_leaves)

    model = lgb.LGBMClassifier(
        max_depth=bounded_depth,
        num_leaves=bounded_leaves,
        reg_alpha=max(0.5, reg_alpha),
        reg_lambda=max(2.0, reg_lambda),
        learning_rate=learning_rate,
        n_estimators=n_estimators,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42,
        verbose=-1,
    )

    model.fit(X, y, sample_weight=sample_weights)
    return model


def predict_metalabel_probabilities(model: Any, X: np.ndarray) -> np.ndarray:
    """Predicts the out-of-sample probability P(y_meta = 1 | X)."""
    probs = model.predict_proba(X)
    if probs.ndim == 2 and probs.shape[1] >= 2:
        return probs[:, 1]
    return probs.flatten()


def filter_candidates_by_metalabel(
    candidates_df: pl.DataFrame,
    probabilities: np.ndarray,
    threshold: float = 0.55,
) -> Tuple[pl.DataFrame, int]:
    """Filters candidate breakout proposals using model predicted probability.
    
    Executes a trade if and only if P(y_meta = 1 | X_T) >= threshold.
    """
    n_initial = len(candidates_df)
    df_with_probs = candidates_df.with_columns(
        pl.Series("meta_prob", probabilities, dtype=pl.Float64)
    )

    filtered = df_with_probs.filter(pl.col("meta_prob") >= threshold)
    rejections = n_initial - len(filtered)
    return filtered, rejections


def evaluate_experiment_win_rule(
    baseline_metrics: Dict[str, Any],
    experiment_metrics: Dict[str, Any],
) -> Dict[str, Any]:
    """Evaluates the scientific Win Rule per BASELINE.md §4 & §5.
    
    WIN <=> Delta Calmar >= +20% AND Max Drawdown <= Baseline Max Drawdown.
    Instant Disqualifications:
    1. Drawdown Blowout: Max Drawdown > 12.0%.
    2. Negative Skewness / Tail Risk: Loss to Win ratio > 2.5.
    3. Frictional Degradation: Net Expectancy < +0.15 ATR.
    4. DSR Failure: Deflated Sharpe Ratio < 0.90.
    """
    exp_max_dd = float(experiment_metrics.get("max_drawdown_pct", 0.0))
    exp_net_exp = float(experiment_metrics.get("net_expectancy_atr", 0.0))
    exp_dsr = float(experiment_metrics.get("deflated_sharpe_ratio", 0.0))
    exp_loss_win_ratio = float(experiment_metrics.get("avg_loss_to_win_ratio", 1.0))

    # 1. Fatal Failure Checks
    if exp_max_dd > 12.0:
        return {
            "verdict": "REJECT",
            "is_win": False,
            "rejection_reason": f"Drawdown Blowout: Max Drawdown ({exp_max_dd:.2f}%) exceeds 12.0%",
            "delta_calmar_pct": 0.0,
        }

    if exp_loss_win_ratio > 2.5:
        return {
            "verdict": "REJECT",
            "is_win": False,
            "rejection_reason": f"Negative Skewness / Tail Risk: Loss to Win ratio ({exp_loss_win_ratio:.2f}) > 2.5",
            "delta_calmar_pct": 0.0,
        }

    if exp_net_exp < 0.15:
        return {
            "verdict": "REJECT",
            "is_win": False,
            "rejection_reason": f"Frictional Degradation: Net Expectancy ({exp_net_exp:.4f} ATR) < 0.15 ATR",
            "delta_calmar_pct": 0.0,
        }

    if exp_dsr < 0.90:
        return {
            "verdict": "REJECT",
            "is_win": False,
            "rejection_reason": f"DSR Failure: Deflated Sharpe Ratio ({exp_dsr:.4f}) < 0.90",
            "delta_calmar_pct": 0.0,
        }

    # 2. Win Rule Evaluation
    base_calmar = float(baseline_metrics.get("calmar_ratio", 1.0))
    exp_calmar = float(experiment_metrics.get("calmar_ratio", 0.0))
    base_max_dd = float(baseline_metrics.get("max_drawdown_pct", 10.0))

    delta_calmar = ((exp_calmar - base_calmar) / base_calmar) * 100.0 if base_calmar > 0 else 0.0

    is_calmar_win = delta_calmar >= 20.0
    is_dd_win = exp_max_dd <= base_max_dd

    if is_calmar_win and is_dd_win:
        return {
            "verdict": "ADOPT",
            "is_win": True,
            "rejection_reason": None,
            "delta_calmar_pct": round(delta_calmar, 2),
        }
    else:
        reasons = []
        if not is_calmar_win:
            reasons.append(f"Delta Calmar ({delta_calmar:.1f}%) < +20%")
        if not is_dd_win:
            reasons.append(f"Max Drawdown ({exp_max_dd:.2f}%) > Baseline ({base_max_dd:.2f}%)")
        return {
            "verdict": "REJECT",
            "is_win": False,
            "rejection_reason": ", ".join(reasons),
            "delta_calmar_pct": round(delta_calmar, 2),
        }


def compute_combined_sample_weights(events_df: pl.DataFrame) -> pl.DataFrame:
    """Computes AFML Ch. 4 harmonic sample uniqueness combined with linear chronological time-decay.

    For N training events:
      - u_i = harmonic sample uniqueness in (0, 1] via src.engine.uniqueness.compute_sample_uniqueness()
      - d_i = 0.5 + 0.5 * (rank(entry_date) / N) in [0.5, 1.0]
      - w_i = N * (u_i * d_i) / sum(u_j * d_j), guaranteeing sum(w_i) == N
    """
    from src.engine.uniqueness import compute_sample_uniqueness

    n = len(events_df)
    if n == 0:
        return events_df.with_columns([
            pl.lit(0.0).alias("uniqueness"),
            pl.lit(0.0).alias("time_decay"),
            pl.lit(0.0).alias("sample_weight"),
        ])

    df_u = compute_sample_uniqueness(events_df)
    ranks = df_u.select(
        pl.col("entry_date").cast(pl.Date).rank(method="average").alias("_rank")
    )["_rank"].to_numpy()
    d = np.clip(0.5 + 0.5 * (ranks / float(n)), 0.5, 1.0)
    u = df_u["uniqueness"].to_numpy()

    raw_w = u * d
    total_w = float(np.sum(raw_w))
    if total_w > 0.0:
        w = (raw_w / total_w) * float(n)
    else:
        w = np.ones(n, dtype=np.float64)

    return df_u.with_columns([
        pl.Series("time_decay", d, dtype=pl.Float64),
        pl.Series("sample_weight", w, dtype=pl.Float64),
    ])

