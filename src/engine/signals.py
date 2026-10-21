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
    cond_breakout = pl.col("close") > pl.col("donchian_high20")
    cond_delivery = pl.col("delivery_ratio") > delivery_ratio_threshold

    if "futures_change_oi_3d_pct" in df.columns:
        cond_oi = pl.col("futures_change_oi_3d_pct") > oi_expansion_threshold_pct
    elif "oi_expansion_3d" in df.columns:
        cond_oi = pl.col("oi_expansion_3d") > oi_expansion_threshold_pct
    elif "futures_change_oi" in df.columns and "futures_oi" in df.columns:
        cond_oi = (pl.col("futures_change_oi") / (pl.col("futures_oi") + 1e-9) * 100.0) > oi_expansion_threshold_pct
    else:
        cond_oi = pl.lit(True)
    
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
    rsi_threshold: float = 35.0,
    delivery_ratio_threshold: float = 1.10,
    min_range_loc: Optional[float] = None,
) -> pl.DataFrame:
    """Evaluates institutional dip-buying / mean-reversion conditions on Day T Close.
    
    In accordance with Dr. Ernest P. Chan & Euan Sinclair:
    - Primary trend: Stock is in an established primary uptrend (Close > EMA50).
    - Deep Pullback trigger: Close < SMA20 AND (3-day RSI <= rsi_threshold OR Close < Lower Bollinger Band).
    - Institutional absorption: Delivery volume ratio > delivery_ratio_threshold.
    - Candle absorption footprint: (Close - Low) / (High - Low) >= min_range_loc (rejection tail).
    - Eligibility: is_top100_eligible == True (if present).
    """
    cols = df.columns
    
    # 1. Primary trend filter
    if "ema50" in cols:
        cond_trend = pl.col("close") > pl.col("ema50")
    elif "sma50" in cols:
        cond_trend = pl.col("close") > pl.col("sma50")
    else:
        cond_trend = pl.lit(True)
        
    # 2. Pullback trigger:
    bb_cols = [c for c in ["bb_lower20", "bollinger_lower20"] if c in cols]
    dip_sub_conditions = []
    if "rsi3" in cols:
        dip_sub_conditions.append(pl.col("rsi3") <= rsi_threshold)
    if bb_cols:
        dip_sub_conditions.append(pl.col("close") < pl.col(bb_cols[0]))

    if dip_sub_conditions:
        cond_oversold = dip_sub_conditions[0]
        for c in dip_sub_conditions[1:]:
            cond_oversold = cond_oversold | c
    else:
        cond_oversold = pl.lit(True)
        
    if rsi_threshold <= 30.0:
        # Milestone 0010 backward-compatible union condition
        cond_below_sma = pl.col("close") < pl.col("sma20") if "sma20" in cols else pl.lit(False)
        cond_dip = cond_oversold | cond_below_sma
    else:
        # Milestone 0016 High-Recall structural pullback: Close < SMA20 AND oversold
        cond_below_sma = pl.col("close") < pl.col("sma20") if "sma20" in cols else pl.lit(True)
        cond_dip = cond_below_sma & cond_oversold
        
    # 3. Institutional absorption / delivery spike on the dip
    if "delivery_ratio" in cols:
        cond_delivery = pl.col("delivery_ratio") > delivery_ratio_threshold
    else:
        cond_delivery = pl.lit(True)
        
    # 4. Candle absorption footprint: Close in upper portion of daily range
    effective_range_loc = min_range_loc if min_range_loc is not None else (0.40 if rsi_threshold > 30.0 else None)
    if effective_range_loc is not None and "high" in cols and "low" in cols:
        range_span = pl.col("high") - pl.col("low")
        range_loc = pl.when(range_span > 0).then((pl.col("close") - pl.col("low")) / range_span).otherwise(0.50)
        cond_absorption = range_loc >= effective_range_loc
    else:
        cond_absorption = pl.lit(True)

    # 5. Liquidity eligibility
    if "is_top100_eligible" in cols:
        cond_eligible = pl.col("is_top100_eligible") == True
    else:
        cond_eligible = pl.lit(True)
        
    signal_expr = cond_trend & cond_dip & cond_delivery & cond_absorption & cond_eligible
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

