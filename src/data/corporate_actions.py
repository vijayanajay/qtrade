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


_STANDARD_SPLIT_FACTORS = (1.5, 2.0, 2.5, 3.0, 4.0, 5.0, 10.0)


def _snap_split_factor(raw_factor: float) -> float:
    """Snaps an observed overnight split ratio to standard NSE split/bonus factors when within 15%."""
    for candidate in _STANDARD_SPLIT_FACTORS:
        if abs(raw_factor - candidate) / candidate <= 0.15:
            return candidate
    return raw_factor


def adjust_corporate_splits(df: pl.DataFrame) -> pl.DataFrame:
    """Detects and backward-adjusts discrete overnight stock splits/bonuses per symbol.

    In accordance with Euan Sinclair & Dr. Ernest P. Chan:
    - Detects overnight discontinuities where open_t / close_{t-1} < 0.65 (forward split/bonus)
      or > 1.60 (reverse split), ignoring intraday crashes where open_t is continuous.
    - Backward-scales pre-split OHLC (and atr14/futures_close if present) by cum_factor.
    - Inversely scales pre-split volume and delivery_qty so delivery_ratio and delivery_pct
      remain mathematically invariant.
    - Strictly idempotent: running twice produces identical output.
    """
    if df.is_empty() or "open" not in df.columns or "close" not in df.columns:
        return df

    # ponytail: ceiling is overnight open/prev_close split detection; upgrade path is NSE corporate action calendar feed
    sorted_df = df.sort(["symbol", "date"])
    prev_close = pl.col("close").shift(1).over("symbol")
    overnight_ratio = pl.when(prev_close > 0).then(pl.col("open") / prev_close).otherwise(1.0)

    split_events = (
        sorted_df.with_columns(overnight_ratio.alias("_ov_ratio"))
        .filter((pl.col("_ov_ratio") < 0.65) | (pl.col("_ov_ratio") > 1.60))
        .select(["symbol", "date", "_ov_ratio"])
    )

    if split_events.is_empty():
        return sorted_df

    result = sorted_df
    price_cols = [c for c in ("open", "high", "low", "close", "atr14", "futures_close") if c in result.columns]
    vol_cols = [c for c in ("volume", "delivery_qty") if c in result.columns]

    for ev in split_events.iter_rows(named=True):
        sym = ev["symbol"]
        ex_date = ev["date"]
        ov = float(ev["_ov_ratio"])
        if ov <= 0:
            continue

        if ov < 0.65:
            snapped = _snap_split_factor(1.0 / ov)
            price_mult = 1.0 / snapped
            vol_mult = snapped
        else:
            snapped = _snap_split_factor(ov)
            price_mult = snapped
            vol_mult = 1.0 / snapped

        is_pre = (pl.col("symbol") == sym) & (pl.col("date") < ex_date)
        exprs = [
            pl.when(is_pre)
            .then(pl.col(c).cast(pl.Float64) * price_mult)
            .otherwise(pl.col(c).cast(pl.Float64))
            .alias(c)
            for c in price_cols
        ]
        exprs.extend([
            pl.when(is_pre)
            .then(pl.col(c).cast(pl.Float64) * vol_mult)
            .otherwise(pl.col(c).cast(pl.Float64))
            .alias(c)
            for c in vol_cols
        ])
        result = result.with_columns(exprs)

    return result


def compute_equal_weight_benchmark(df: pl.DataFrame) -> pl.DataFrame:
    """Computes a split-adjusted equal-weighted compounded benchmark index (base = 100.0).

    Replaces raw price-weighted `close.mean()` so high-priced stocks and corporate splits
    cannot distort benchmark returns, realized volatility, or EMA200 macro gates.
    """
    adj = adjust_corporate_splits(df).sort(["symbol", "date"])
    prev_c = pl.col("close").shift(1).over("symbol")
    stock_log_ret = (
        pl.when((prev_c > 0) & (pl.col("close") > 0))
        .then((pl.col("close") / prev_c).log())
        .otherwise(None)
    )

    daily = (
        adj.with_columns(stock_log_ret.alias("_s_log_ret"))
        .group_by("date")
        .agg(pl.col("_s_log_ret").mean().fill_null(0.0).alias("nifty_log_ret"))
        .sort("date")
    )

    daily = daily.with_columns(
        (pl.lit(100.0) * pl.col("nifty_log_ret").cum_sum().exp()).alias("nifty_close")
    )
    return daily

