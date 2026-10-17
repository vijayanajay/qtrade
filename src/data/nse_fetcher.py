# src/data/nse_fetcher.py
# Kailash Nadh Radical Simplicity: Pure Python standard library downloader
# Downloads official NSE historical Bhavcopy, Delivery, and F&O archives with caching

import os
import time
import zipfile
import datetime
from pathlib import Path
from typing import Optional
import urllib.request
import urllib.error

# ponytail: ceiling is direct HTTPS archive fetches with caching, upgrade path is concurrent connection pools

NSE_HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.5",
}


def download_file_with_retry(
    url: str, dest_path: Path, max_retries: int = 3, timeout_sec: int = 15
) -> bool:
    """Downloads a file with exponential backoff and browser headers."""
    if dest_path.exists() and dest_path.stat().st_size > 0:
        return True  # Already cached

    dest_path.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers=NSE_HEADERS)

    for attempt in range(max_retries):
        try:
            with urllib.request.urlopen(req, timeout=timeout_sec) as response:
                if response.status == 200:
                    data = response.read()
                    with open(dest_path, "wb") as f:
                        f.write(data)
                    return True
        except (urllib.error.HTTPError, urllib.error.URLError, TimeoutError) as e:
            if attempt == max_retries - 1:
                return False
            time.sleep(1.0 * (2 ** attempt))

    return False


def get_cash_bhavcopy_url(date: datetime.date) -> str:
    """Builds official NSE Cash Bhavcopy archive URL."""
    # Prior to July 8, 2024: legacy format
    # https://archives.nseindia.com/content/historical/EQUITIES/{YYYY}/{MMM}/cm{dd}{MMM}{YYYY}bhav.csv.zip
    cutoff_2024 = datetime.date(2024, 7, 8)
    dd = f"{date.day:02d}"
    mmm = date.strftime("%b").upper()
    yyyy = f"{date.year}"
    
    if date < cutoff_2024:
        return f"https://archives.nseindia.com/content/historical/EQUITIES/{yyyy}/{mmm}/cm{dd}{mmm}{yyyy}bhav.csv.zip"
    else:
        yyyymmdd = date.strftime("%Y%m%d")
        return f"https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_{yyyymmdd}_F_0000.csv.zip"


def get_delivery_bhavcopy_url(date: datetime.date) -> str:
    """Builds official NSE Delivery position report URL."""
    dd = f"{date.day:02d}"
    mm = f"{date.month:02d}"
    yyyy = f"{date.year}"
    cutoff_2024 = datetime.date(2024, 7, 8)
    
    if date < cutoff_2024:
        return f"https://archives.nseindia.com/archives/equities/mto/MTO_{dd}{mm}{yyyy}.DAT"
    else:
        return f"https://nsearchives.nseindia.com/products/content/sec_bhavdata_full_{dd}{mm}{yyyy}.csv"


def get_fo_bhavcopy_url(date: datetime.date) -> str:
    """Builds official NSE F&O Bhavcopy archive URL."""
    cutoff_2024 = datetime.date(2024, 7, 8)
    dd = f"{date.day:02d}"
    mmm = date.strftime("%b").upper()
    yyyy = f"{date.year}"
    
    if date < cutoff_2024:
        return f"https://archives.nseindia.com/content/historical/DERIVATIVES/{yyyy}/{mmm}/fo{dd}{mmm}{yyyy}bhav.csv.zip"
    else:
        yyyymmdd = date.strftime("%Y%m%d")
        return f"https://nsearchives.nseindia.com/content/fo/BhavCopy_NSE_FO_0_0_0_{yyyymmdd}_F_0000.csv.zip"
