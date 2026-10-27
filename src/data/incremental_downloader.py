# src/data/incremental_downloader.py
# Kailash Nadh Radical Simplicity & SDAD Resilient Incremental Data Pipeline
# Incrementally retrieves, parses, and enriches official NSE Bhavcopy & Delivery archives

import datetime
from pathlib import Path
import random
import sys
import time
from typing import Any, Dict, List, Optional, Set, Tuple, Union
import zipfile
import polars as pl

REPO_ROOT = Path(__file__).resolve().parent.parent.parent
if str(REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(REPO_ROOT))

from src.data.nse_fetcher import (
    get_cash_bhavcopy_url,
    get_delivery_bhavcopy_url,
    get_fo_bhavcopy_url,
    download_file_with_retry,
)
from src.data.bhavcopy_parser import (
    parse_cash_bhavcopy,
    parse_delivery_bhavcopy,
    parse_fo_bhavcopy,
)
from src.data.universe import get_top65_liquid_fo_symbols, get_fo_universe_symbols
from src.data.pipeline import compute_rolling_features, save_daily_bars_parquet


def get_missing_trading_days(
    start_date: datetime.date,
    end_date: datetime.date,
) -> List[datetime.date]:
    """Generates all weekday dates strictly between start_date + 1 day and end_date."""
    dates: List[datetime.date] = []
    curr = start_date + datetime.timedelta(days=1)
    while curr <= end_date:
        if curr.weekday() < 5:  # Monday to Friday
            dates.append(curr)
        curr += datetime.timedelta(days=1)
    return dates


def parse_and_enrich_daily_session(
    target_date: datetime.date,
    raw_dir: str = "data/raw",
    target_symbols: Optional[Set[str]] = None,
    timeout: int = 15,
    retries: int = 3,
) -> Tuple[Optional[pl.DataFrame], str]:
    """Downloads, parses, and enriches Cash, Delivery, and F&O data for a single date."""
    symbols = target_symbols or set(get_fo_universe_symbols())
    d_str = target_date.strftime("%Y%m%d")
    raw_path = Path(raw_dir)

    cm_dir = raw_path / "cm"
    deliv_dir = raw_path / "deliv"
    fo_dir = raw_path / "fo"
    for p in (cm_dir, deliv_dir, fo_dir):
        p.mkdir(parents=True, exist_ok=True)

    cm_file = cm_dir / f"cm_{d_str}.zip"
    deliv_ext = "csv" if target_date >= datetime.date(2024, 7, 8) else "dat"
    deliv_file = deliv_dir / f"deliv_{d_str}.{deliv_ext}"
    fo_file = fo_dir / f"fo_{d_str}.zip"

    holiday_marker = cm_dir / f"cm_{d_str}.holiday"
    if holiday_marker.exists():
        return None, "HOLIDAY"

    was_cached = (
        cm_file.exists() and cm_file.stat().st_size > 1000 and
        deliv_file.exists() and deliv_file.stat().st_size > 1000
    )

    # 1. Download Cash Bhavcopy
    ok_cm = download_file_with_retry(
        get_cash_bhavcopy_url(target_date), cm_file, max_retries=retries, timeout_sec=timeout
    )
    if not ok_cm:
        # If it's a past date and failed all retries, mark as closed/holiday
        if target_date < datetime.date.today():
            holiday_marker.touch()
        return None, "ARCHIVE_UNAVAILABLE"

    # 2. Download Delivery Position
    ok_deliv = download_file_with_retry(
        get_delivery_bhavcopy_url(target_date), deliv_file, max_retries=retries, timeout_sec=timeout
    )

    # 3. Download F&O Bhavcopy
    ok_fo = download_file_with_retry(
        get_fo_bhavcopy_url(target_date), fo_file, max_retries=retries, timeout_sec=timeout
    )

    # 4. Parse Cash Bhavcopy
    try:
        with zipfile.ZipFile(cm_file) as z:
            name = z.namelist()[0]
            df_cash = parse_cash_bhavcopy(z.open(name))
    except Exception as e:
        return None, f"ERROR_CM: {e}"

    df_cash = df_cash.filter(pl.col("symbol").is_in(list(symbols)))
    if len(df_cash) == 0:
        return None, "EMPTY"

    # 5. Parse Delivery Reports
    if ok_deliv and deliv_file.exists():
        try:
            df_deliv = parse_delivery_bhavcopy(str(deliv_file), date_hint=target_date)
            df_cash = df_cash.join(
                df_deliv.select(["symbol", "delivery_qty", "delivery_pct"]),
                on="symbol",
                how="left",
            )
        except Exception:
            pass

    if "delivery_qty" not in df_cash.columns:
        df_cash = df_cash.with_columns(pl.lit(0, dtype=pl.Int64).alias("delivery_qty"))
    if "delivery_pct" not in df_cash.columns:
        df_cash = df_cash.with_columns(pl.lit(0.0, dtype=pl.Float64).alias("delivery_pct"))

    # 6. Parse F&O Bhavcopy
    if ok_fo and fo_file.exists():
        try:
            with zipfile.ZipFile(fo_file) as z_fo:
                name_fo = z_fo.namelist()[0]
                df_fo = parse_fo_bhavcopy(z_fo.open(name_fo))

            df_fo_near = (
                df_fo.filter(pl.col("expiry_date") >= target_date)
                .sort(["symbol", "expiry_date"])
                .group_by("symbol")
                .first()
            )

            df_cash = df_cash.join(
                df_fo_near.select(["symbol", "futures_close", "futures_oi", "futures_change_oi"]),
                on="symbol",
                how="left",
            )
        except Exception:
            pass

    if "futures_close" not in df_cash.columns:
        df_cash = df_cash.with_columns(pl.col("close").alias("futures_close"))
    if "futures_oi" not in df_cash.columns:
        df_cash = df_cash.with_columns(pl.lit(0, dtype=pl.Int64).alias("futures_oi"))
    if "futures_change_oi" not in df_cash.columns:
        df_cash = df_cash.with_columns(pl.lit(0, dtype=pl.Int64).alias("futures_change_oi"))

    df_cash = df_cash.select([
        pl.col("date").cast(pl.Date),
        pl.col("symbol").cast(pl.Utf8),
        pl.col("open").cast(pl.Float64),
        pl.col("high").cast(pl.Float64),
        pl.col("low").cast(pl.Float64),
        pl.col("close").cast(pl.Float64),
        pl.col("volume").cast(pl.Int64),
        pl.col("delivery_qty").fill_null(0).cast(pl.Int64),
        pl.col("delivery_pct").fill_null(0.0).cast(pl.Float64),
        pl.col("futures_close").fill_null(pl.col("close")).cast(pl.Float64),
        pl.col("futures_oi").fill_null(0).cast(pl.Int64),
        pl.col("futures_change_oi").fill_null(0).cast(pl.Int64),
    ])

    status = "CACHED" if was_cached else "DOWNLOADED"
    return df_cash, status


def update_fo_daily_bars_incrementally(
    bars_dir: str = "data/parquet/fo_daily_bars",
    raw_dir: str = "data/raw",
    end_date: Optional[datetime.date] = None,
    target_symbols: Optional[Set[str]] = None,
) -> Dict[str, Any]:
    """Inspects existing Parquet partitions, fetches any missing weekday sessions, and appends them cleanly."""
    bars_path = Path(bars_dir)
    target_end = end_date or datetime.date.today()
    symbols = target_symbols or set(get_fo_universe_symbols())

    # 1. Determine latest existing date
    if not bars_path.exists():
        return {"updated": False, "new_days_count": 0, "latest_date": None, "message": "Dataset not found"}

    try:
        existing_df = pl.read_parquet(str(bars_path))
        latest_date = existing_df["date"].max()
    except Exception as e:
        return {"updated": False, "new_days_count": 0, "latest_date": None, "message": f"Read error: {e}"}

    if latest_date >= target_end:
        return {
            "updated": False,
            "new_days_count": 0,
            "latest_date": str(latest_date),
            "message": f"Dataset is already up to date ({latest_date})",
        }

    # 2. Determine missing weekday sessions
    missing_dates = get_missing_trading_days(latest_date, target_end)
    if not missing_dates:
        return {
            "updated": False,
            "new_days_count": 0,
            "latest_date": str(latest_date),
            "message": f"No missing trading days between {latest_date} and {target_end}",
        }

    print(f"\n[Incremental Sync] Checking {len(missing_dates)} missing dates: {missing_dates[0]} to {missing_dates[-1]}...")
    new_frames: List[pl.DataFrame] = []

    for d in missing_dates:
        df_day, status = parse_and_enrich_daily_session(
            target_date=d,
            raw_dir=raw_dir,
            target_symbols=symbols,
        )
        if df_day is not None and len(df_day) > 0:
            print(f"  + Ingested {d} ({status}): {len(df_day)} stocks")
            new_frames.append(df_day)
        else:
            print(f"  - Session {d}: {status}")

    if not new_frames:
        return {
            "updated": False,
            "new_days_count": 0,
            "latest_date": str(latest_date),
            "message": "No new session archives published yet by NSE",
        }

    # 3. Combine with existing dataset and recompute closed-window rolling features
    print(f"[Incremental Sync] Merging {len(new_frames)} new session(s) into historical dataset...")
    combined_raw = pl.concat([
        existing_df.select([
            "date", "symbol", "open", "high", "low", "close", "volume",
            "delivery_qty", "delivery_pct", "futures_close", "futures_oi", "futures_change_oi"
        ]),
        pl.concat(new_frames)
    ]).unique(subset=["symbol", "date"]).sort(["symbol", "date"])

    enriched = compute_rolling_features(combined_raw)
    save_daily_bars_parquet(enriched, bars_dir)

    new_latest = str(enriched["date"].max())
    print(f"[Incremental Sync] Dataset successfully updated! New latest date: {new_latest}\n")

    return {
        "updated": True,
        "new_days_count": len(new_frames),
        "latest_date": new_latest,
        "message": f"Successfully updated with {len(new_frames)} session(s)",
    }
