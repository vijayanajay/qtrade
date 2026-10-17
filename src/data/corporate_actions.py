# src/data/corporate_actions.py
# Dr. Ernest P. Chan Lens: Continuous corporate action adjustments
# Backward adjusts historical prices and inversely adjusts historical delivery volume
# Preserves raw execution prices and guarantees delivery_ratio invariance

import datetime
from typing import List, Dict, Any
import polars as pl

# ponytail: ceiling is split and bonus ratio adjustments, upgrade path is cash dividend total-return series


def adjust_prices_and_volumes(
    df: pl.DataFrame, corporate_actions: List[Dict[str, Any]]
) -> pl.DataFrame:
    """Adjusts historical OHLC prices and volumes for corporate actions (splits, bonuses).
    
    In accordance with Dr. Ernest P. Chan:
    - Pre-split OHLC prices are divided by the split ratio.
    - Pre-split volumes and delivery quantities are multiplied by the split ratio.
    - Unadjusted prices are retained for true tick slippage and fill simulation.
    - The delivery ratio (Delivery / SMA20) remains mathematically invariant.
    """
    if not corporate_actions:
        return df.with_columns([
            pl.col("open").alias("adj_open"),
            pl.col("high").alias("adj_high"),
            pl.col("low").alias("adj_low"),
            pl.col("close").alias("adj_close"),
            pl.col("delivery_qty").alias("adj_delivery_qty"),
            pl.col("volume").alias("adj_volume"),
        ])

    result = df.clone()
    
    # Initialize adjusted columns with current values
    result = result.with_columns([
        pl.col("open").cast(pl.Float64).alias("adj_open"),
        pl.col("high").cast(pl.Float64).alias("adj_high"),
        pl.col("low").cast(pl.Float64).alias("adj_low"),
        pl.col("close").cast(pl.Float64).alias("adj_close"),
        pl.col("delivery_qty").cast(pl.Int64).alias("adj_delivery_qty"),
        pl.col("volume").cast(pl.Int64).alias("adj_volume"),
    ])

    for ca in corporate_actions:
        sym = ca["symbol"]
        ex_date = ca["ex_date"]
        ratio = float(ca.get("ratio", 1.0))
        
        if ratio <= 0 or ratio == 1.0:
            continue

        # Condition for pre-split historical rows for this symbol
        is_pre = (pl.col("symbol") == sym) & (pl.col("date") < ex_date)

        result = result.with_columns([
            pl.when(is_pre)
            .then(pl.col("adj_open") / ratio)
            .otherwise(pl.col("adj_open"))
            .alias("adj_open"),

            pl.when(is_pre)
            .then(pl.col("adj_high") / ratio)
            .otherwise(pl.col("adj_high"))
            .alias("adj_high"),

            pl.when(is_pre)
            .then(pl.col("adj_low") / ratio)
            .otherwise(pl.col("adj_low"))
            .alias("adj_low"),

            pl.when(is_pre)
            .then(pl.col("adj_close") / ratio)
            .otherwise(pl.col("adj_close"))
            .alias("adj_close"),

            pl.when(is_pre)
            .then((pl.col("adj_delivery_qty").cast(pl.Float64) * ratio).round(0).cast(pl.Int64))
            .otherwise(pl.col("adj_delivery_qty"))
            .alias("adj_delivery_qty"),

            pl.when(is_pre)
            .then((pl.col("adj_volume").cast(pl.Float64) * ratio).round(0).cast(pl.Int64))
            .otherwise(pl.col("adj_volume"))
            .alias("adj_volume"),
        ])

    return result
