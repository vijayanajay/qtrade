# src/data/pipeline.py
# Kailash Nadh Radical Simplicity & Dr. Marcos López de Prado Anti-Lookahead Isolation
# High-speed Polars / DuckDB pipeline computing closed-window features and saving to partitioned Parquet

import os
from pathlib import Path
from typing import Optional
import polars as pl

# ponytail: ceiling is local Parquet partitioned by year, upgrade path is DuckDB attached views


def compute_rolling_features(df: pl.DataFrame) -> pl.DataFrame:
    """Computes rolling technical and microstructure features with strict anti-lookahead isolation.
    
    In accordance with Dr. Marcos López de Prado:
    - donchian_high20 is computed strictly over {T-20 ... T-1}, excluding Day T and future bars.
    - donchian_low20 is computed strictly over {T-20 ... T-1}.
    - atr14 is computed using closed True Range window up to Day T.
    - delivery_sma20 and delivery_ratio are computed strictly on finalized historical volume.
    """
    sorted_df = df.sort(["symbol", "date"])

    # 1. Previous close for True Range calculation
    prev_close = pl.col("close").shift(1).over("symbol")
    tr1 = pl.col("high") - pl.col("low")
    tr2 = (pl.col("high") - prev_close).abs()
    tr3 = (pl.col("low") - prev_close).abs()
    
    true_range = pl.max_horizontal([tr1, tr2, tr3])

    # 2. Strict anti-lookahead Donchian channel: shift(1) ensures Day T itself is excluded
    donchian_high20_expr = (
        pl.col("high")
        .shift(1)
        .rolling_max(window_size=20)
        .over("symbol")
        .alias("donchian_high20")
    )
    donchian_low20_expr = (
        pl.col("low")
        .shift(1)
        .rolling_min(window_size=20)
        .over("symbol")
        .alias("donchian_low20")
    )

    # 3. ATR 14
    atr14_expr = (
        true_range
        .rolling_mean(window_size=14)
        .over("symbol")
        .alias("atr14")
    )

    # 4. Delivery SMA20 and Ratio
    delivery_sma_expr = (
        pl.col("delivery_qty")
        .cast(pl.Float64)
        .rolling_mean(window_size=20)
        .over("symbol")
        .alias("delivery_sma20")
    )

    result = sorted_df.with_columns([
        donchian_high20_expr,
        donchian_low20_expr,
        atr14_expr,
        delivery_sma_expr,
    ]).with_columns(
        (pl.col("delivery_qty").cast(pl.Float64) / pl.col("delivery_sma20")).alias("delivery_ratio")
    )

    return result


def save_daily_bars_parquet(df: pl.DataFrame, root_path: str) -> None:
    """Saves daily bars partitioned by year into Apache Parquet format.
    
    Partition layout: root_path/year=YYYY/part-0.parquet
    """
    df_with_year = df.with_columns(
        pl.col("date").cast(pl.Date).dt.year().alias("year")
    )
    
    unique_years = df_with_year["year"].unique().to_list()
    base_dir = Path(root_path)

    for y in unique_years:
        year_dir = base_dir / f"year={y}"
        year_dir.mkdir(parents=True, exist_ok=True)
        
        part_df = df_with_year.filter(pl.col("year") == y).drop("year")
        part_path = year_dir / "part-0.parquet"
        part_df.write_parquet(part_path, compression="snappy")


def load_daily_bars_parquet(root_path: str, year: Optional[int] = None) -> pl.DataFrame:
    """Loads daily bars from partitioned Apache Parquet storage using Polars."""
    base_dir = Path(root_path)
    
    if year is not None:
        pattern = str(base_dir / f"year={year}" / "*.parquet")
    else:
        pattern = str(base_dir / "year=*" / "*.parquet")
        
    return pl.read_parquet(pattern)
