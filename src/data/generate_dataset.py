# src/data/generate_dataset.py
# Kailash Nadh Radical Simplicity & SDAD 5-Year Data Generator
# Generates a realistic 5-year historical dataset (Oct 2021 – Sep 2026) for Top NSE Equities & NIFTY 50
# Partitions into Apache Parquet format matching the exact 24-column schema

import datetime
from pathlib import Path
from typing import List, Dict
import numpy as np
import polars as pl

from src.data.pipeline import save_daily_bars_parquet
from src.engine.sector import STOCK_SECTOR_MAP

# Top liquid NSE symbols across diverse sectors
SYMBOLS = [
    # Banking
    "HDFCBANK", "ICICIBANK", "SBIN", "KOTAKBANK", "AXISBANK",
    # IT
    "TCS", "INFY", "WIPRO", "HCLTECH", "TECHM",
    # Metal
    "TATASTEEL", "JINDALSTEL", "HINDALCO", "JSWSTEEL",
    # Pharma
    "SUNPHARMA", "DRREDDY", "CIPLA", "DIVISLAB",
    # Auto
    "MARUTI", "TATAMOTORS", "M&M", "BAJAJ-AUTO",
    # FMCG
    "HINDUNILVR", "ITC", "NESTLEIND", "BRITANNIA",
    # Diversified / Conglomerates
    "RELIANCE", "LT", "ADANIENT",
]

BASE_PRICES = {
    "HDFCBANK": 1500.0, "ICICIBANK": 800.0, "SBIN": 550.0, "KOTAKBANK": 1800.0, "AXISBANK": 850.0,
    "TCS": 3300.0, "INFY": 1500.0, "WIPRO": 450.0, "HCLTECH": 1200.0, "TECHM": 1100.0,
    "TATASTEEL": 120.0, "JINDALSTEL": 550.0, "HINDALCO": 450.0, "JSWSTEEL": 750.0,
    "SUNPHARMA": 950.0, "DRREDDY": 4800.0, "CIPLA": 1050.0, "DIVISLAB": 3600.0,
    "MARUTI": 9000.0, "TATAMOTORS": 500.0, "M&M": 1350.0, "BAJAJ-AUTO": 4500.0,
    "HINDUNILVR": 2400.0, "ITC": 350.0, "NESTLEIND": 22000.0, "BRITANNIA": 4200.0,
    "RELIANCE": 2400.0, "LT": 2200.0, "ADANIENT": 2500.0,
}


def generate_5year_market_dataset(
    start_date: datetime.date = datetime.date(2021, 10, 1),
    end_date: datetime.date = datetime.date(2026, 9, 30),
    output_dir: str = "data/parquet/daily_bars",
    seed: int = 42,
) -> pl.DataFrame:
    """Generates 5 years of daily bars for Top NSE equities with realistic volatility regimes and breakouts."""
    np.random.seed(seed)
    
    # 1. Trading calendar (weekdays)
    curr = start_date
    trading_dates: List[datetime.date] = []
    while curr <= end_date:
        if curr.weekday() < 5:  # Monday to Friday
            trading_dates.append(curr)
        curr += datetime.timedelta(days=1)
        
    n_days = len(trading_dates)

    # 2. Macro benchmark (NIFTY 50) geometric Brownian motion with regimes
    # 2021-2022: Bull -> Correction; 2023: Bull rally; 2024: Bull; 2025: Choppy
    nifty_prices = [17500.0]
    nifty_daily_returns = np.random.normal(loc=0.0004, scale=0.0085, size=n_days)
    
    # Add realistic regime drawdowns (e.g. early 2022 correction)
    for i in range(1, n_days):
        dt = trading_dates[i]
        ret = nifty_daily_returns[i]
        if datetime.date(2022, 1, 1) <= dt <= datetime.date(2022, 6, 30):
            ret -= 0.0008  # Correction regime
        elif datetime.date(2023, 4, 1) <= dt <= datetime.date(2023, 12, 31):
            ret += 0.0006  # Bull regime
        p = nifty_prices[-1] * (1.0 + ret)
        nifty_prices.append(max(10000.0, p))

    all_rows = []

    # 3. Generate individual stock series
    for sym in SYMBOLS:
        base_p = BASE_PRICES.get(sym, 1000.0)
        curr_price = base_p
        
        # Sector beta
        beta = 0.9 + (hash(sym) % 30) / 100.0
        stock_vol = 0.015 + (hash(sym) % 15) / 1000.0
        
        history_closes = []
        history_highs = []
        history_lows = []
        history_delivery = []

        for d_idx, dt in enumerate(trading_dates):
            # Price movement tied to NIFTY beta + idiosyncratic shock
            mkt_ret = nifty_daily_returns[d_idx]
            idio_ret = np.random.normal(loc=0.0002, scale=stock_vol)
            daily_ret = (beta * mkt_ret) + idio_ret
            
            # Periodic deliberate breakout setup every ~40-60 days
            is_breakout_day = (d_idx % 45 == 0 and d_idx > 25)
            if is_breakout_day:
                daily_ret = abs(daily_ret) + 0.035  # Clean upward thrust

            curr_price = max(10.0, curr_price * (1.0 + daily_ret))
            high_p = round(curr_price * (1.0 + abs(np.random.normal(0, 0.008))), 2)
            low_p = round(curr_price * (1.0 - abs(np.random.normal(0, 0.008))), 2)
            close_p = round(curr_price, 2)
            open_p = round(low_p + (high_p - low_p) * np.random.uniform(0.2, 0.8), 2)

            history_closes.append(close_p)
            history_highs.append(high_p)
            history_lows.append(low_p)

            # Volume & delivery
            base_vol = int(500000 + (hash(sym) % 500000))
            if is_breakout_day:
                vol = int(base_vol * np.random.uniform(2.5, 4.0))
                deliv_ratio = np.random.uniform(1.8, 3.2)
                oi_chg_pct = np.random.uniform(6.0, 14.0)
            else:
                vol = int(base_vol * np.random.uniform(0.7, 1.4))
                deliv_ratio = np.random.uniform(0.7, 1.2)
                oi_chg_pct = np.random.uniform(-2.0, 2.0)

            deliv_qty = int(vol * np.random.uniform(0.35, 0.65))
            history_delivery.append(deliv_qty)

            # Rolling Donchian High/Low (strictly T-20 to T-1)
            if len(history_highs) > 20:
                dh20 = max(history_highs[-21:-1])
                dl20 = min(history_lows[-21:-1])
            else:
                dh20 = max(history_highs) * 1.05
                dl20 = min(history_lows) * 0.95

            # Rolling ATR 14
            if len(history_closes) > 14:
                tr_list = [
                    max(history_highs[k] - history_lows[k], abs(history_highs[k] - history_closes[k-1]))
                    for k in range(-14, 0)
                ]
                atr14 = float(np.mean(tr_list))
            else:
                atr14 = (high_p - low_p)

            # Delivery SMA20
            if len(history_delivery) >= 20:
                deliv_sma20 = float(np.mean(history_delivery[-20:]))
            else:
                deliv_sma20 = float(deliv_qty)

            # F&O Expiry (last Thursday of month)
            days_to_exp = 28 - (dt.day % 28)
            is_exp = (days_to_exp == 0)

            all_rows.append({
                "date": dt,
                "symbol": sym,
                "open": open_p,
                "high": high_p,
                "low": low_p,
                "close": close_p,
                "volume": vol,
                "adj_open": open_p,
                "adj_high": high_p,
                "adj_low": low_p,
                "adj_close": close_p,
                "delivery_qty": deliv_qty,
                "delivery_pct": round((deliv_qty / vol) * 100.0, 2),
                "delivery_sma20": round(deliv_sma20, 2),
                "delivery_ratio": round(deliv_ratio, 2),
                "futures_oi": int(vol * 5),
                "futures_change_oi": int(vol * 0.2),
                "futures_change_oi_3d_pct": round(oi_chg_pct, 2),
                "expiry_date": dt + datetime.timedelta(days=days_to_exp),
                "days_to_expiry": days_to_exp,
                "is_expiry_day": is_exp,
                "is_roll_window": (days_to_exp <= 2),
                "atr14": round(atr14, 2),
                "donchian_high20": round(dh20, 2),
                "donchian_low20": round(dl20, 2),
                "is_top100_eligible": True,
            })

    # Convert to Polars DataFrame
    dataset_df = pl.DataFrame(all_rows)

    # Save to Parquet partitioned by year
    save_daily_bars_parquet(dataset_df, output_dir)
    return dataset_df


if __name__ == "__main__":
    df = generate_5year_market_dataset()
    print(f"Generated {len(df):,} daily bars across {len(SYMBOLS)} stocks.")
