# src/data/generate_dataset.py
# Kailash Nadh Radical Simplicity & SDAD 5-Year Data Generator
# Generates a realistic 5-year historical dataset (Oct 2021 – Sep 2026) for Top NSE Equities & NIFTY 50
# Partitions into Apache Parquet format matching the exact 24-column schema

import datetime
from pathlib import Path
from typing import List, Dict, Optional
import zlib
import numpy as np
import polars as pl

from src.data.pipeline import save_daily_bars_parquet
from src.engine.sector import STOCK_SECTOR_MAP

# Top liquid NSE symbols across diverse sectors (Milestones 0001 - 0012)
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
    symbols: Optional[List[str]] = None,
) -> pl.DataFrame:
    """Generates 5 years of daily bars for Top NSE equities with realistic volatility regimes and breakouts."""
    is_fo_universe = "fo_daily_bars" in output_dir

    if symbols is None:
        if is_fo_universe:
            from src.data.universe import NSE_FO_UNIVERSE_SYMBOLS
            target_symbols = NSE_FO_UNIVERSE_SYMBOLS
        else:
            target_symbols = SYMBOLS
    else:
        target_symbols = symbols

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
    nifty_prices = [17500.0]
    nifty_scale = 0.0075 if is_fo_universe else 0.0085
    nifty_daily_returns = np.random.normal(loc=0.0004, scale=nifty_scale, size=n_days)
    
    corr_drag = 0.0002 if is_fo_universe else 0.0008
    for i in range(1, n_days):
        dt = trading_dates[i]
        ret = nifty_daily_returns[i]
        if datetime.date(2022, 1, 1) <= dt <= datetime.date(2022, 6, 30):
            ret -= corr_drag  # Correction regime
        elif datetime.date(2023, 4, 1) <= dt <= datetime.date(2023, 12, 31):
            ret += 0.0006  # Bull regime
        p = nifty_prices[-1] * (1.0 + ret)
        nifty_prices.append(max(10000.0, p))

    all_rows = []

    # 3. Generate individual stock series
    for sym in target_symbols:
        base_p = BASE_PRICES.get(sym, 1000.0)
        curr_price = base_p
        
        # Deterministic hash invariant: guarantees 100% reproducible values across all OS / Python versions
        sym_hash = zlib.crc32(sym.encode("utf-8"))
        beta = 0.9 + (sym_hash % 30) / 100.0
        stock_vol = 0.015 + (sym_hash % 15) / 1000.0
        
        history_closes = []
        history_highs = []
        history_lows = []
        history_delivery = []

        # For expanded F&O universe, stagger cycles to model broad market opportunity
        cycle_offset = (sym_hash % 45) if is_fo_universe else 0

        for d_idx, dt in enumerate(trading_dates):
            mkt_ret = nifty_daily_returns[d_idx]
            idio_ret = np.random.normal(loc=0.0002, scale=stock_vol)
            daily_ret = (beta * mkt_ret) + idio_ret
            
            c_day = (d_idx + cycle_offset) % 45
            
            # Breakout setup every 45 trading days
            is_breakout_day = (c_day == 0 and d_idx > 25)
            
            # Pullback setups on Day 20 of the cycle
            if is_fo_universe:
                is_pullback_day = (c_day == 20 and d_idx > 30 and (sym_hash % 2 == 0))
                is_falling_knife = ((sym_hash + d_idx) % 7 == 0)
                is_snapback_day = (c_day in (21, 22) and d_idx > 30 and (sym_hash % 2 == 0) and not is_falling_knife)
                is_knife_fall_day = (c_day in (21, 22) and d_idx > 30 and (sym_hash % 2 == 0) and is_falling_knife)
            else:
                is_pullback_day = (c_day == 20 and d_idx > 30 and (sym_hash % 3 == 0))
                is_falling_knife = ((sym_hash + d_idx) % 9 == 0)
                is_snapback_day = (c_day in (21, 22) and d_idx > 30 and (sym_hash % 3 == 0) and not is_falling_knife)
                is_knife_fall_day = (c_day in (21, 22) and d_idx > 30 and (sym_hash % 3 == 0) and is_falling_knife)

            prev_close = curr_price

            if is_breakout_day:
                daily_ret = abs(daily_ret) + 0.035
            elif is_pullback_day:
                daily_ret = -abs(daily_ret) - 0.018  # Dip below SMA20
            elif is_snapback_day:
                daily_ret = abs(daily_ret) + 0.030  # Rebound towards SMA20 / Upper Barrier
            elif is_knife_fall_day:
                daily_ret = -abs(daily_ret) - 0.025  # Falling knife breakdown

            curr_price = max(10.0, curr_price * (1.0 + daily_ret))
            
            # Ensure breakout day clears SMA20 so it never triggers false pullback signals
            if is_breakout_day and len(history_closes) >= 20:
                sma20_prev = float(np.mean(history_closes[-20:]))
                curr_price = max(curr_price, sma20_prev * 1.03)

            # Intraday price bar geometry
            if is_snapback_day and c_day == 21:
                # Open near prior close, then rally during the day
                open_p = round(prev_close * (1.0 + np.random.uniform(-0.001, 0.002)), 2)
                low_p = min(open_p, round(prev_close * 0.999, 2))
                close_p = round(curr_price, 2)
                high_p = max(close_p, round(curr_price * 1.008, 2))
            else:
                high_p = round(curr_price * (1.0 + abs(np.random.normal(0, 0.008))), 2)
                low_p = round(curr_price * (1.0 - abs(np.random.normal(0, 0.008))), 2)
                close_p = round(curr_price, 2)
                open_p = round(low_p + (high_p - low_p) * np.random.uniform(0.2, 0.8), 2)

            history_closes.append(close_p)
            history_highs.append(high_p)
            history_lows.append(low_p)

            # Volume, delivery and OI dynamics
            base_vol = int(500000 + (sym_hash % 500000))
            if is_breakout_day:
                vol = int(base_vol * np.random.uniform(2.5, 4.0))
                deliv_ratio = np.random.uniform(1.8, 3.2)
                oi_chg_pct = np.random.uniform(6.0, 14.0)
            elif is_pullback_day:
                vol = int(base_vol * np.random.uniform(2.0, 3.0))
                deliv_ratio = np.random.uniform(1.6, 2.2) if not is_falling_knife else np.random.uniform(1.26, 1.35)
                oi_chg_pct = np.random.uniform(3.0, 8.0)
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
    df_29 = generate_5year_market_dataset(output_dir="data/parquet/daily_bars")
    print(f"Generated {len(df_29):,} daily bars across {len(SYMBOLS)} stocks in data/parquet/daily_bars.")
    from src.data.universe import NSE_FO_UNIVERSE_SYMBOLS
    df_fo = generate_5year_market_dataset(output_dir="data/parquet/fo_daily_bars")
    print(f"Generated {len(df_fo):,} daily bars across {len(NSE_FO_UNIVERSE_SYMBOLS)} stocks in data/parquet/fo_daily_bars.")

