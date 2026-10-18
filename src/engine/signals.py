# src/engine/signals.py
# Kailash Nadh Radical Simplicity & Dr. Marcos López de Prado Anti-Lookahead Signal Engine
# Evaluates purely on Day T Close data, sealed at 15:30 IST

from typing import Any, Optional
import polars as pl

# ponytail: ceiling is fixed 20d Donchian + 1.5x delivery + 5% OI, upgrade path is dynamic parameter surface in Phase 2


def generate_baseline_signals(
    df: pl.DataFrame,
    delivery_ratio_threshold: float = 1.5,
    oi_expansion_threshold_pct: float = 5.0,
) -> pl.DataFrame:
    """Evaluates the un-optimized Zero-ML baseline breakout conditions on Day T Close.
    
    In accordance with Dr. Marcos López de Prado:
    - Evaluated strictly using finalized historical indicators up to Day T close.
    - Future bars (Day T+1 open/close) are never referenced in signal logic.
    - Conditions:
        1. 20-day Donchian High breakout: close > donchian_high20
        2. Institutional delivery volume ratio > 1.5x
        3. Futures 3-day Open Interest expansion > +5.0%
        4. Dynamic Top 100 liquidity eligibility (is_top100_eligible == True)
    """
    oi_col = "futures_change_oi_3d_pct" if "futures_change_oi_3d_pct" in df.columns else "oi_expansion_3d"
    
    cond_breakout = pl.col("close") > pl.col("donchian_high20")
    cond_delivery = pl.col("delivery_ratio") > delivery_ratio_threshold
    cond_oi = pl.col(oi_col) > oi_expansion_threshold_pct
    
    if "is_top100_eligible" in df.columns:
        cond_eligible = pl.col("is_top100_eligible") == True
    else:
        cond_eligible = pl.lit(True)
        
    signal_expr = cond_breakout & cond_delivery & cond_oi & cond_eligible
    
    df_with_signal = df.with_columns(signal_expr.alias("signal_triggered"))
    
    # Return rows where signal is triggered, preserving the signal_triggered column
    return df_with_signal.filter(pl.col("signal_triggered") == True)


def generate_pullback_signals(
    df: pl.DataFrame,
    rsi_threshold: float = 30.0,
    delivery_ratio_threshold: float = 1.25,
) -> pl.DataFrame:
    """Evaluates institutional dip-buying / mean-reversion conditions on Day T Close.
    
    In accordance with Dr. Ernest P. Chan & Euan Sinclair:
    - Primary trend: Stock is in an established primary uptrend (Close > EMA50).
    - Deep Pullback trigger: 3-day RSI <= rsi_threshold OR Close < Lower Bollinger Band (20, 2.0).
    - Institutional absorption: Delivery volume ratio > delivery_ratio_threshold.
    - Eligibility: is_top100_eligible == True.
    """
    cols = df.columns
    
    # 1. Primary trend filter
    if "ema50" in cols:
        cond_trend = pl.col("close") > pl.col("ema50")
    elif "sma50" in cols:
        cond_trend = pl.col("close") > pl.col("sma50")
    else:
        cond_trend = pl.lit(True)
        
    # 2. Pullback trigger: RSI3 <= rsi_threshold OR Close < Lower Bollinger Band (20, 2.0) OR Close < SMA20
    bb_cols = [c for c in ["bb_lower20", "bollinger_lower20"] if c in cols]
    dip_conditions = []
    if "rsi3" in cols:
        dip_conditions.append(pl.col("rsi3") <= rsi_threshold)
    if bb_cols:
        dip_conditions.append(pl.col("close") < pl.col(bb_cols[0]))
    if "sma20" in cols:
        dip_conditions.append(pl.col("close") < pl.col("sma20"))

    if dip_conditions:
        cond_dip = dip_conditions[0]
        for c in dip_conditions[1:]:
            cond_dip = cond_dip | c
    else:
        cond_dip = pl.lit(True)
        
    # 3. Institutional absorption / delivery spike on the dip
    if "delivery_ratio" in cols:
        cond_delivery = pl.col("delivery_ratio") > delivery_ratio_threshold
    else:
        cond_delivery = pl.lit(True)
        
    # 4. Liquidity eligibility
    if "is_top100_eligible" in cols:
        cond_eligible = pl.col("is_top100_eligible") == True
    else:
        cond_eligible = pl.lit(True)
        
    signal_expr = cond_trend & cond_dip & cond_delivery & cond_eligible
    df_with_signal = df.with_columns(signal_expr.alias("signal_triggered"))
    
    return df_with_signal.filter(pl.col("signal_triggered") == True)


def generate_meta_pullback_signals(
    df: pl.DataFrame,
    meta_model: Optional[Any] = None,
    prob_threshold: float = 0.50,
    rsi_threshold: float = 30.0,
    delivery_ratio_threshold: float = 1.25,
) -> pl.DataFrame:
    """Evaluates Baseline 2.1 institutional pullback signals filtered through the LightGBM meta-model.
    
    In accordance with Dr. Marcos López de Prado:
    1. Primary signal: generate_pullback_signals evaluates trend, dip, delivery absorption on Day T close.
    2. Secondary meta-filter: 6 stationary pre-trade meta-features are evaluated with shallow LightGBM.
    3. Retains candidates strictly where P(Success) >= prob_threshold (default 0.50).
    """
    primary_signals = generate_pullback_signals(
        df,
        rsi_threshold=rsi_threshold,
        delivery_ratio_threshold=delivery_ratio_threshold,
    )
    if len(primary_signals) == 0 or meta_model is None:
        return primary_signals

    from src.engine.metalabeling import extract_pullback_meta_features
    X_meta = extract_pullback_meta_features(primary_signals)
    probs = meta_model.predict_proba(X_meta)[:, 1]
    
    return primary_signals.filter(pl.Series("meta_prob", probs) >= prob_threshold)

