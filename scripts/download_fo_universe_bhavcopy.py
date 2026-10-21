# scripts/download_fo_universe_bhavcopy.py
# Kailash Nadh Radical Simplicity & SDAD Resilient Historical Data Ingestion Engine
# Downloads, parses, and enriches 5 years of official NSE Bhavcopy, Delivery, and F&O data for the 178 F&O stocks

import argparse
import datetime
import os
from pathlib import Path
import random
import sys
import time
import zipfile
from typing import Dict, List, Optional, Set, Tuple

import polars as pl

# Ensure repo root is on sys.path
REPO_ROOT = Path(__file__).resolve().parent.parent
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
from src.data.universe import get_fo_universe_symbols
from src.data.pipeline import compute_rolling_features, save_daily_bars_parquet


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Download 5 years of official NSE Bhavcopy, Delivery, and F&O data for 178 liquid F&O stocks."
    )
    parser.add_argument(
        "--start-date",
        type=str,
        default="2021-10-11",
        help="Start date in YYYY-MM-DD format (default: 5 years back from Oct 10 2026: 2021-10-11).",
    )
    parser.add_argument(
        "--end-date",
        type=str,
        default="2026-10-10",
        help="End date in YYYY-MM-DD format (default: 2026-10-10).",
    )
    parser.add_argument(
        "--raw-dir",
        type=str,
        default="data/raw",
        help="Directory to cache raw downloaded archives (default: data/raw).",
    )
    parser.add_argument(
        "--output-dir",
        type=str,
        default="data/parquet/fo_daily_bars",
        help="Directory to store partitioned Parquet datasets (default: data/parquet/fo_daily_bars).",
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=15,
        help="HTTP request timeout in seconds (default: 15).",
    )
    parser.add_argument(
        "--retries",
        type=int,
        default=3,
        help="Number of download retries on timeout/failure (default: 3).",
    )
    parser.add_argument(
        "--min-delay",
        type=float,
        default=0.35,
        help="Minimum polite delay between server requests in seconds (default: 0.35).",
    )
    parser.add_argument(
        "--max-delay",
        type=float,
        default=0.60,
        help="Maximum polite delay between server requests in seconds (default: 0.60).",
    )
    parser.add_argument(
        "--batch-save-every",
        type=int,
        default=60,
        help="Save intermediate Parquet checkpoints every N trading sessions (default: 60).",
    )
    return parser.parse_args()


def get_weekday_dates(start_date: datetime.date, end_date: datetime.date) -> List[datetime.date]:
    """Generates all weekday dates between start_date and end_date."""
    dates = []
    curr = start_date
    while curr <= end_date:
        if curr.weekday() < 5:  # Monday to Friday
            dates.append(curr)
        curr += datetime.timedelta(days=1)
    return dates


def download_and_ingest_single_day(
    target_date: datetime.date,
    fo_symbols: Set[str],
    raw_path: Path,
    timeout: int,
    retries: int,
    min_delay: float,
    max_delay: float,
) -> Tuple[Optional[pl.DataFrame], str]:
    """Downloads and merges Cash, Delivery, and F&O data for a single trading date.
    
    Returns (DataFrame, status_code) where status_code is 'CACHED', 'DOWNLOADED', 'HOLIDAY', or 'ERROR'.
    """
    d_str = target_date.strftime("%Y%m%d")
    
    cm_dir = raw_path / "cm"
    deliv_dir = raw_path / "deliv"
    fo_dir = raw_path / "fo"
    cm_dir.mkdir(parents=True, exist_ok=True)
    deliv_dir.mkdir(parents=True, exist_ok=True)
    fo_dir.mkdir(parents=True, exist_ok=True)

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
        holiday_marker.touch()
        return None, "HOLIDAY"  # Exchange holiday or closed session

    # Respectful rate limiting if a network call was made
    if not was_cached:
        time.sleep(random.uniform(min_delay, max_delay))

    # 2. Download Delivery Position
    ok_deliv = download_file_with_retry(
        get_delivery_bhavcopy_url(target_date), deliv_file, max_retries=retries, timeout_sec=timeout
    )
    if not was_cached:
        time.sleep(random.uniform(min_delay, max_delay))

    # 3. Download F&O Bhavcopy (Optional for cash stocks, but enriched if present)
    ok_fo = download_file_with_retry(
        get_fo_bhavcopy_url(target_date), fo_file, max_retries=retries, timeout_sec=timeout
    )
    if not was_cached:
        time.sleep(random.uniform(min_delay, max_delay))

    # 4. Parse Cash Bhavcopy
    try:
        with zipfile.ZipFile(cm_file) as z:
            name = z.namelist()[0]
            df_cash = parse_cash_bhavcopy(z.open(name))
    except Exception as e:
        return None, f"ERROR_CM: {e}"

    # Filter strictly for the 178 liquid F&O stocks
    df_cash = df_cash.filter(pl.col("symbol").is_in(fo_symbols))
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

    # 6. Parse F&O Bhavcopy (Extract near-month futures)
    if ok_fo and fo_file.exists():
        try:
            with zipfile.ZipFile(fo_file) as z_fo:
                name_fo = z_fo.namelist()[0]
                df_fo = parse_fo_bhavcopy(z_fo.open(name_fo))
            
            # Select near-month futures (earliest expiry >= target_date)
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

    # Enforce strict canonical schema across all daily frames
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


def run_pipeline():
    args = parse_args()
    start_dt = datetime.datetime.strptime(args.start_date, "%Y-%m-%d").date()
    end_dt = datetime.datetime.strptime(args.end_date, "%Y-%m-%d").date()

    print("=" * 80)
    print("5-YEAR OFFICIAL NSE BHAVCOPY & F&O DOWNLOADER")
    print(f"Date Range:       {start_dt} to {end_dt}")
    print(f"Raw Cache Dir:    {args.raw_dir}")
    print(f"Parquet Out Dir:  {args.output_dir}")
    print(f"Timeout:          {args.timeout}s (Retries: {args.retries})")
    print("=" * 80)

    fo_symbols = set(get_fo_universe_symbols())
    print(f"[Universe] Loaded {len(fo_symbols)} liquid NSE F&O-linked stocks.")

    weekday_dates = get_weekday_dates(start_dt, end_dt)
    total_dates = len(weekday_dates)
    print(f"[Calendar] Identified {total_dates} potential trading days (excluding weekends).\n")

    raw_path = Path(args.raw_dir)
    all_daily_frames: List[pl.DataFrame] = []

    count_downloaded = 0
    count_cached = 0
    count_holidays = 0
    count_errors = 0

    t_start = time.time()

    for idx, target_date in enumerate(weekday_dates, 1):
        df_day, status = download_and_ingest_single_day(
            target_date=target_date,
            fo_symbols=fo_symbols,
            raw_path=raw_path,
            timeout=args.timeout,
            retries=args.retries,
            min_delay=args.min_delay,
            max_delay=args.max_delay,
        )

        if df_day is not None:
            all_daily_frames.append(df_day)
            if status == "CACHED":
                count_cached += 1
            else:
                count_downloaded += 1
            n_stocks = len(df_day)
        else:
            if status == "HOLIDAY":
                count_holidays += 1
            else:
                count_errors += 1
            n_stocks = 0

        # Progress reporting
        pct = (idx / total_dates) * 100.0
        elapsed = time.time() - t_start
        speed = idx / max(1.0, elapsed)
        remaining_sec = (total_dates - idx) / speed if speed > 0 else 0
        eta_min = remaining_sec / 60.0

        status_str = f"[{status}]"
        print(
            f"[{idx:4d}/{total_dates:4d} | {pct:5.1f}%] {target_date} "
            f"{status_str:12s} Stocks: {n_stocks:3d} | "
            f"DL: {count_downloaded} Cache: {count_cached} Hol: {count_holidays} Err: {count_errors} | "
            f"ETA: {eta_min:4.1f}m",
            end="\r",
            flush=True,
        )

        # Batch checkpointing
        if idx % args.batch_save_every == 0 and all_daily_frames:
            print(f"\n[Checkpoint] Consolidating {len(all_daily_frames)} trading sessions into Parquet...")
            temp_df = pl.concat(all_daily_frames).sort(["symbol", "date"])
            enriched_df = compute_rolling_features(temp_df)
            save_daily_bars_parquet(enriched_df, args.output_dir)

    print("\n" + "=" * 80)
    print("INGESTION COMPLETE — COMPILING FINAL PARQUET DATASET")
    print("=" * 80)

    if all_daily_frames:
        print(f"[Processing] Merging all {len(all_daily_frames)} sessions...")
        full_df = pl.concat(all_daily_frames).sort(["symbol", "date"])

        print("[Processing] Computing rolling indicators (Donchian 20, ATR14, Delivery SMA, EMA50)...")
        enriched_df = compute_rolling_features(full_df)

        print(f"[Export] Writing year-partitioned Parquet files to {args.output_dir}...")
        save_daily_bars_parquet(enriched_df, args.output_dir)

        total_rows = len(enriched_df)
        unique_syms = len(enriched_df["symbol"].unique())
        unique_dates_cnt = len(enriched_df["date"].unique())

        print("\n" + "=" * 80)
        print("SUMMARY REPORT")
        print(f"- Total Weekdays Evaluated: {total_dates}")
        print(f"- Trading Sessions Ingested: {unique_dates_cnt}")
        print(f"- Exchange Holidays Skipped: {count_holidays}")
        print(f"- Files Downloaded:         {count_downloaded}")
        print(f"- Files Cached (Resumed):   {count_cached}")
        print(f"- Unique F&O Stocks:        {unique_syms}")
        print(f"- Total Daily Bars Written: {total_rows:,}")
        print(f"- Total Elapsed Time:       {elapsed / 60.0:.2f} minutes")
        print("=" * 80)
    else:
        print("[Warning] No daily frames were ingested. Check network connection or date ranges.")


if __name__ == "__main__":
    run_pipeline()
