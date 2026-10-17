# src/data/universe.py
# Dr. Ernest P. Chan Lens: Anti-survivorship bias dynamic universe selection
# Ranks stocks point-in-time by trailing Average Daily Turnover (ADT) without future leakage

import polars as pl

# ponytail: ceiling is semi-annual/daily ADT ranking, upgrade path is free-float market cap joint filter


def compute_dynamic_top100_eligibility(
    df: pl.DataFrame, top_n: int = 100
) -> pl.DataFrame:
    """Computes point-in-time Top N eligibility based on Average Daily Turnover (ADT).
    
    Guarantees zero forward-looking survivorship bias:
    Stocks that dropped out of the top 100 in later years are NOT excluded from early years.
    Stocks added to the top 100 in later years are NOT retroactively included in early years.
    """
    # Rank within each date partition by adt_cr descending using ordinal ranking
    result = df.with_columns(
        pl.col("adt_cr")
        .rank(descending=True, method="ordinal")
        .over("date")
        .alias("adt_rank")
    ).with_columns(
        (pl.col("adt_rank") <= top_n).alias("is_top100_eligible")
    ).drop("adt_rank")
    
    return result
