# tests/test_0014_downloader.py
# Frozen Golden Eval & Test Suite for Milestone 0014: 5-Year Historical NSE Bhavcopy Downloader
# Strictly reflects specs/tests/0014-historical-bhavcopy-downloader.md

import io
import datetime
from pathlib import Path
import pytest
import polars as pl
import numpy as np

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
from src.data.pipeline import compute_rolling_features, save_daily_bars_parquet, load_daily_bars_parquet


# =====================================================================
# Scenario 1: Archive Download Resiliency, Retries & Disk Cache Invariance
# =====================================================================
def test_scenario_1_downloader_caching_and_retry_resilience(tmp_path):
    """Spec §2:
    - Pre-existing files > 1,000 bytes on disk are skipped (instant resume).
    - Failed/404 connections return False cleanly without fatal exceptions.
    """
    cached_file = tmp_path / "cached_cm.zip"
    cached_file.write_bytes(b"x" * 2000)

    # Must immediately return True without making a network request
    assert download_file_with_retry("https://invalid-url-should-not-be-called.com/foo.zip", cached_file) is True

    # Non-existent invalid URL must fail gracefully after retries
    missing_dest = tmp_path / "missing.zip"
    res = download_file_with_retry("https://archives.nseindia.com/invalid_404_path_xyz.zip", missing_dest, max_retries=1, timeout_sec=2)
    assert res is False
    assert not missing_dest.exists()


# =====================================================================
# Scenario 2: Real-World Parser Schema Resilience (Float Strikes & MTO Headers)
# =====================================================================
def test_scenario_2_real_world_parser_resilience():
    """Spec §2:
    - F&O parser handles fractional strikes (e.g. 172.5) without integer cast errors.
    - Delivery parser handles MTO.DAT files with report title headers before 10,MTO.
    """
    # 1. F&O CSV with float strike
    fo_csv = """INSTRUMENT,SYMBOL,EXPIRY_DT,STRIKE_PR,OPTION_TYP,CLOSE,OPEN_INT,CHG_IN_OI,TIMESTAMP
FUTSTK,RELIANCE,27-JUN-2024,0,XX,2950.0,15000000,250000,14-JUN-2024
OPTSTK,RELIANCE,27-JUN-2024,172.5,CE,12.5,50000,5000,14-JUN-2024
OPTSTK,RELIANCE,27-JUN-2024,2950.0,PE,45.0,80000,-2000,14-JUN-2024
"""
    df_fo = parse_fo_bhavcopy(io.StringIO(fo_csv))
    assert len(df_fo) == 1  # Only FUTSTK retained
    rel_fo = df_fo.to_dicts()[0]
    assert rel_fo["symbol"] == "RELIANCE"
    assert rel_fo["futures_close"] == 2950.0
    assert rel_fo["futures_oi"] == 15000000

    # 2. MTO.DAT with report title header at row 0
    mto_dat = """Security Wise Delivery Position - Compulsory Rolling Settlement
10,MTO,14062024,2084694536,0002506
Trade Date <14-JUN-2024>,Settlement Type <N>
Record Type,Sr No,Name of Security,Quantity Traded,Deliverable Quantity(gross across client level),% of Deliverable Quantity to Traded Quantity
20,1,RELIANCE,EQ,5000000,2500000,50.00
20,2,TCS,EQ,2000000,1200000,60.00
20,3,TCS,BL,100000,100000,100.00
"""
    df_deliv = parse_delivery_bhavcopy(io.StringIO(mto_dat))
    assert len(df_deliv) == 2
    rel_deliv = df_deliv.filter(pl.col("symbol") == "RELIANCE").to_dicts()[0]
    assert rel_deliv["delivery_qty"] == 2500000
    assert rel_deliv["delivery_pct"] == 50.00
    assert rel_deliv["date"] == datetime.date(2024, 6, 14)


# =====================================================================
# Scenario 3: F&O Universe Filtration & Tri-Feed Alignment
# =====================================================================
def test_scenario_3_fo_universe_filtration_and_tri_feed_alignment():
    """Spec §2:
    Merges Cash, Delivery, and F&O dataframes, filtering strictly for the 178 F&O symbols.
    """
    fo_symbols = set(get_fo_universe_symbols())
    assert "RELIANCE" in fo_symbols
    assert "TCS" in fo_symbols

    # Simulated Cash market with 1 F&O stock and 1 non-F&O cash-only penny stock
    df_cash = pl.DataFrame({
        "date": [datetime.date(2024, 6, 14), datetime.date(2024, 6, 14)],
        "symbol": ["RELIANCE", "PENNY_CASH_ONLY"],
        "open": [2940.0, 15.0],
        "high": [2965.0, 15.5],
        "low": [2930.0, 14.8],
        "close": [2955.0, 15.2],
        "volume": [4500000, 10000],
    })

    df_deliv = pl.DataFrame({
        "date": [datetime.date(2024, 6, 14), datetime.date(2024, 6, 14)],
        "symbol": ["RELIANCE", "PENNY_CASH_ONLY"],
        "delivery_qty": [2250000, 8000],
        "delivery_pct": [50.0, 80.0],
    })

    df_fo = pl.DataFrame({
        "date": [datetime.date(2024, 6, 14)],
        "symbol": ["RELIANCE"],
        "expiry_date": [datetime.date(2024, 6, 27)],
        "futures_close": [2958.0],
        "futures_oi": [15000000],
        "futures_change_oi": [250000],
    })

    # Filter for F&O universe
    filtered_cash = df_cash.filter(pl.col("symbol").is_in(fo_symbols))
    assert len(filtered_cash) == 1
    assert filtered_cash["symbol"][0] == "RELIANCE"

    # Join Delivery & FO
    merged = filtered_cash.join(
        df_deliv.select(["symbol", "delivery_qty", "delivery_pct"]),
        on="symbol",
        how="left"
    ).join(
        df_fo.select(["symbol", "futures_close", "futures_oi", "futures_change_oi"]),
        on="symbol",
        how="left"
    )

    assert len(merged) == 1
    row = merged.to_dicts()[0]
    assert row["symbol"] == "RELIANCE"
    assert row["delivery_qty"] == 2250000
    assert row["futures_oi"] == 15000000


# =====================================================================
# Scenario 4: Closed-Window Rolling Indicator Invariance & Anti-Lookahead
# =====================================================================
def test_scenario_4_closed_window_rolling_indicator_invariance():
    """Spec §3:
    Verifies that indicators computed on Day T are strictly closed-window up to Day T.
    Mutating future bar T+1 does NOT change Day T indicators.
    """
    dates = [datetime.date(2024, 1, 1) + datetime.timedelta(days=i) for i in range(25)]
    bars = []
    for i, d in enumerate(dates):
        bars.append({
            "date": d,
            "symbol": "RELIANCE",
            "open": 2000.0 + i * 5,
            "high": 2020.0 + i * 5,
            "low": 1990.0 + i * 5,
            "close": 2010.0 + i * 5,
            "volume": 1000000,
            "delivery_qty": 500000,
            "delivery_pct": 50.0,
        })
    df_base = pl.DataFrame(bars)
    enriched_base = compute_rolling_features(df_base)

    day_20_base = enriched_base.filter(pl.col("date") == dates[20]).to_dicts()[0]

    # Add future bar Day 25 with extreme values
    future_bar = {
        "date": datetime.date(2024, 2, 1),
        "symbol": "RELIANCE",
        "open": 9999.0,
        "high": 9999.0,
        "low": 9999.0,
        "close": 9999.0,
        "volume": 99999999,
        "delivery_qty": 99999999,
        "delivery_pct": 100.0,
    }
    df_mutated = df_base.vstack(pl.DataFrame([future_bar]))
    enriched_mutated = compute_rolling_features(df_mutated)

    day_20_mutated = enriched_mutated.filter(pl.col("date") == dates[20]).to_dicts()[0]

    # Day 20 values must be bit-exact identical
    assert day_20_base["donchian_high20"] == day_20_mutated["donchian_high20"]
    assert day_20_base["donchian_low20"] == day_20_mutated["donchian_low20"]
    assert day_20_base["atr14"] == day_20_mutated["atr14"]
    assert day_20_base["delivery_ratio"] == day_20_mutated["delivery_ratio"]


# =====================================================================
# Scenario 5: Year-Partitioned Apache Parquet Storage & Reload
# =====================================================================
def test_scenario_5_year_partitioned_parquet_storage(tmp_path):
    """Spec §2:
    Verifies year-partitioned layout (year=YYYY/part-0.parquet) and Polars round-trip reload.
    """
    data = pl.DataFrame({
        "date": [datetime.date(2023, 6, 1), datetime.date(2024, 6, 1)],
        "symbol": ["RELIANCE", "RELIANCE"],
        "close": [2500.0, 2900.0],
        "volume": [1000000, 1200000],
    })

    out_dir = tmp_path / "parquet_store"
    save_daily_bars_parquet(data, str(out_dir))

    # Check partitions on disk
    assert (out_dir / "year=2023" / "part-0.parquet").exists()
    assert (out_dir / "year=2024" / "part-0.parquet").exists()

    # Load back
    loaded = load_daily_bars_parquet(str(out_dir))
    assert len(loaded) == 2
    assert set(loaded["date"].to_list()) == {datetime.date(2023, 6, 1), datetime.date(2024, 6, 1)}
