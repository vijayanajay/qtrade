# src/data/fo_roll.py
# Euan Sinclair Lens: Dynamic Contract Expiry Day & Expiry Roll Aggregation
# Zero weekday hardcoding: dynamically evaluates expiry_date from exchange records
# Smooths near-to-next month OI transition to prevent false -90% contract expiration drops

import polars as pl

# ponytail: ceiling is near + next month OI summation, upgrade path is volume-weighted roll splines


def compute_contract_expiry_metrics(df: pl.DataFrame) -> pl.DataFrame:
    """Computes dynamic contract expiry metrics and handles roll-over OI aggregation.
    
    In accordance with Euan Sinclair:
    - Detects expiry dynamically from EXPIRY_DT with zero weekday hardcoding (Tuesday, Thursday, or holiday-shifted).
    - Flags is_expiry_day when date == expiry_date.
    - Activates is_roll_window when days_to_expiry <= 3.
    - Aggregates near_oi + next_oi during roll window to prevent artificial drops in ΔOI.
    """
    # Calculate days to expiry
    result = df.with_columns(
        (pl.col("expiry_date").cast(pl.Date) - pl.col("date").cast(pl.Date))
        .dt.total_days()
        .cast(pl.Int32)
        .alias("days_to_expiry")
    ).with_columns([
        (pl.col("days_to_expiry") == 0).alias("is_expiry_day"),
        (pl.col("days_to_expiry") <= 3).alias("is_roll_window"),
    ])

    # If near_oi and next_oi columns exist, compute combined futures_oi
    if "near_oi" in result.columns and "next_oi" in result.columns:
        result = result.with_columns(
            pl.when(pl.col("is_roll_window"))
            .then(pl.col("near_oi") + pl.col("next_oi"))
            .otherwise(pl.col("near_oi"))
            .cast(pl.Int64)
            .alias("futures_oi")
        )

    return result
