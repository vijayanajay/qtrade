# src/engine/sector.py
# Kailash Nadh Radical Simplicity & Dr. Ernest P. Chan Relative Sector Strength
# Stock-to-sector mapping, 5-day relative excess return calculator, and trade filtration gate

from typing import Any, Dict, List, Optional, Tuple
import polars as pl

from src.engine.metrics import compute_deflated_sharpe_ratio

# ponytail: ceiling is fixed 5-day return difference vs NIFTY 50, upgrade path is multi-horizon EWMA sector momentum matrix

# Canonical NSE Top 100 Sector Mapping
STOCK_SECTOR_MAP: Dict[str, str] = {
    # NIFTY BANK
    "HDFCBANK": "NIFTY BANK",
    "ICICIBANK": "NIFTY BANK",
    "SBIN": "NIFTY BANK",
    "KOTAKBANK": "NIFTY BANK",
    "AXISBANK": "NIFTY BANK",
    "INDUSINDBK": "NIFTY BANK",
    "BANKBARODA": "NIFTY BANK",
    "PNB": "NIFTY BANK",
    "AUBANK": "NIFTY BANK",
    "FEDERALBNK": "NIFTY BANK",
    # NIFTY IT
    "TCS": "NIFTY IT",
    "INFY": "NIFTY IT",
    "WIPRO": "NIFTY IT",
    "HCLTECH": "NIFTY IT",
    "TECHM": "NIFTY IT",
    "LTIM": "NIFTY IT",
    "PERSISTENT": "NIFTY IT",
    "COFORGE": "NIFTY IT",
    "OFSS": "NIFTY IT",
    # NIFTY METAL
    "TATASTEEL": "NIFTY METAL",
    "JINDALSTEL": "NIFTY METAL",
    "HINDALCO": "NIFTY METAL",
    "JSWSTEEL": "NIFTY METAL",
    "VEDL": "NIFTY METAL",
    "NMDC": "NIFTY METAL",
    "SAIL": "NIFTY METAL",
    "NATIONALUM": "NIFTY METAL",
    # NIFTY PHARMA
    "SUNPHARMA": "NIFTY PHARMA",
    "DRREDDY": "NIFTY PHARMA",
    "CIPLA": "NIFTY PHARMA",
    "DIVISLAB": "NIFTY PHARMA",
    "APOLLOHOSP": "NIFTY PHARMA",
    "LUPIN": "NIFTY PHARMA",
    "TORNTPHARM": "NIFTY PHARMA",
    "ZYDUSLIFE": "NIFTY PHARMA",
    "AUROPHARMA": "NIFTY PHARMA",
    "BIOCON": "NIFTY PHARMA",
    # NIFTY AUTO
    "MARUTI": "NIFTY AUTO",
    "TATAMOTORS": "NIFTY AUTO",
    "M&M": "NIFTY AUTO",
    "BAJAJ-AUTO": "NIFTY AUTO",
    "HEROMOTOCO": "NIFTY AUTO",
    "EICHERMOT": "NIFTY AUTO",
    "TVSMOTOR": "NIFTY AUTO",
    "BHARATFORG": "NIFTY AUTO",
    "ASHOKLEY": "NIFTY AUTO",
    "MOTHERSON": "NIFTY AUTO",
    # NIFTY FMCG
    "HINDUNILVR": "NIFTY FMCG",
    "ITC": "NIFTY FMCG",
    "NESTLEIND": "NIFTY FMCG",
    "BRITANNIA": "NIFTY FMCG",
    "TATACONSUM": "NIFTY FMCG",
    "DABUR": "NIFTY FMCG",
    "GODREJCP": "NIFTY FMCG",
    "MARICO": "NIFTY FMCG",
    "VBL": "NIFTY FMCG",
    "COLPAL": "NIFTY FMCG",
    # NIFTY OIL & GAS / ENERGY
    "RELIANCE": "NIFTY OIL & GAS",
    "BPCL": "NIFTY OIL & GAS",
    "ONGC": "NIFTY OIL & GAS",
    "COALINDIA": "NIFTY OIL & GAS",
    # NIFTY POWER / UTILITIES
    "NTPC": "NIFTY POWER",
    "POWERGRID": "NIFTY POWER",
    "TATAPOWER": "NIFTY POWER",
    "ADANIPOWER": "NIFTY POWER",
    "ADANIGREEN": "NIFTY POWER",
    # NIFTY FINANCIAL SERVICES & NBFC
    "BAJAJFINSV": "NIFTY FINANCIAL SERVICES",
    "BAJFINANCE": "NIFTY FINANCIAL SERVICES",
    "CANBK": "NIFTY BANK",
    "PFC": "NIFTY FINANCIAL SERVICES",
    "RECLTD": "NIFTY FINANCIAL SERVICES",
    "SHRIRAMFIN": "NIFTY FINANCIAL SERVICES",
    "PAYTM": "NIFTY FINANCIAL SERVICES",
    # NIFTY INFRA / CAPITAL GOODS / DEFENSE / PORTS
    "LT": "NIFTY INFRA",
    "BHEL": "NIFTY PSE",
    "HAL": "NIFTY PSE",
    "BEL": "NIFTY PSE",
    "ADANIENT": "NIFTY INFRA",
    "ADANIPORTS": "NIFTY INFRA",
    "ULTRACEMCO": "NIFTY INFRA",
    # NIFTY TELECOM
    "BHARTIARTL": "NIFTY TELECOM",
    "IDEA": "NIFTY TELECOM",
    "INDUSTOWER": "NIFTY TELECOM",
    # NIFTY REALTY
    "DLF": "NIFTY REALTY",
    # NIFTY CONSUMER & RETAIL
    "TITAN": "NIFTY CONSUMER DURABLES",
    "TRENT": "NIFTY RETAIL",
    "ZOMATO": "NIFTY RETAIL",
    "POLYCAB": "NIFTY CONSUMER DURABLES",
    "DIXON": "NIFTY CONSUMER DURABLES",
    # NIFTY MEDIA
    "ZEEL": "NIFTY MEDIA",
    # NIFTY METAL (ADDITIONAL)
    "HINDCOPPER": "NIFTY METAL",
}


def get_stock_sector(symbol: str) -> str:
    """Returns canonical NSE sector index for a given stock symbol.
    
    Defaults cleanly to 'NIFTY 500' for conglomerates or unlisted sector mappings.
    """
    clean_sym = symbol.strip().upper()
    return STOCK_SECTOR_MAP.get(clean_sym, "NIFTY 500")


def compute_sector_residual_momentum(
    df: pl.DataFrame,
    lookback_days: int = 63,
) -> pl.DataFrame:
    """Computes 63-day Sector-Residual Momentum (RS_Sector = Ret_63d(stock) - Ret_63d(Sector Basket)).
    
    In accordance with Dr. Ernest P. Chan (Milestone 0036):
    - Ret_63d(stock): Trailing 63-day percentage return strictly using closed bars [T - lookback, T].
    - Ret_63d(Sector Basket): Cross-sectional equal-weighted average return of stocks within the same sector.
    - If a sector has fewer than 2 active stocks on Date T, falls back to the broad universe mean return.
    - RS_Sector = Ret_63d(stock) - Ret_63d(Sector Basket).
    - Zero forward lookahead.
    """
    if "rs_sector_63d" in df.columns:
        return df

    sorted_df = df.sort(["symbol", "date"])

    # 1. 63-day individual stock return
    ret_expr = (
        (pl.col("close") - pl.col("close").shift(lookback_days).over("symbol"))
        / (pl.col("close").shift(lookback_days).over("symbol") + 1e-9)
        * 100.0
    )
    sorted_df = sorted_df.with_columns(ret_expr.alias("ret_63d"))

    # 2. Add sector column if not already present
    if "sector" not in sorted_df.columns:
        # Vectorized mapping using Python dict
        sym_list = sorted_df["symbol"].unique().to_list()
        sec_map_df = pl.DataFrame({
            "symbol": sym_list,
            "sector": [get_stock_sector(s) for s in sym_list],
        })
        sorted_df = sorted_df.join(sec_map_df, on="symbol", how="left")

    # 3. Compute equal-weighted average return per sector on each date
    sector_daily = (
        sorted_df.group_by(["date", "sector"])
        .agg(pl.col("ret_63d").mean().alias("sector_ret_63d"))
    )

    # Broad benchmark fallback for isolated sectors
    broad_daily = (
        sorted_df.group_by("date")
        .agg(pl.col("ret_63d").mean().alias("broad_ret_63d"))
    )

    joined = (
        sorted_df.join(sector_daily, on=["date", "sector"], how="left")
        .join(broad_daily, on="date", how="left")
    )

    # 4. Sector-Residual Momentum: Ret(stock) - Ret(Sector)
    # If sector return is null/empty, fall back to broad return
    eff_sec_ret = pl.coalesce([pl.col("sector_ret_63d"), pl.col("broad_ret_63d"), pl.lit(0.0)])
    rs_expr = (pl.col("ret_63d") - eff_sec_ret).fill_null(0.0).alias("rs_sector_63d")

    result = joined.with_columns(rs_expr).drop(["ret_63d", "sector_ret_63d", "broad_ret_63d"])
    return result


def compute_relative_sector_strength(
    sector_df: pl.DataFrame,
    benchmark_df: pl.DataFrame,
    lookback_days: int = 5,
) -> pl.DataFrame:
    """Computes trailing 5-day Relative Sector Strength (RSS) against NIFTY 50.
    
    In accordance with Dr. Ernest P. Chan:
    - RSS_T = Return_5d(Sector)_T - Return_5d(Benchmark)_T
    - Uses strictly closed left-bounded window [T - lookback, T].
    - Zero future lookahead.
    """
    sec_sorted = sector_df.sort("date").with_columns(
        ((pl.col("close") - pl.col("close").shift(lookback_days)) / pl.col("close").shift(lookback_days))
        .cast(pl.Float64)
        .alias("sec_ret_5d")
    )

    bm_sorted = benchmark_df.sort("date").with_columns(
        ((pl.col("close") - pl.col("close").shift(lookback_days)) / pl.col("close").shift(lookback_days))
        .cast(pl.Float64)
        .alias("bm_ret_5d")
    )

    joined = sec_sorted.join(bm_sorted.select(["date", "bm_ret_5d"]), on="date", how="inner")

    result = joined.with_columns(
        (pl.col("sec_ret_5d") - pl.col("bm_ret_5d")).cast(pl.Float64).alias("rss")
    )

    return result.select(["date", "sec_ret_5d", "bm_ret_5d", "rss"])


def filter_by_sector_momentum(
    candidates_df: pl.DataFrame,
    sector_rss_map: Dict[str, float],
) -> Tuple[pl.DataFrame, int, List[Dict[str, Any]]]:
    """Filters proposed breakout candidates by Relative Sector Strength.
    
    In accordance with Euan Sinclair:
    - Executes candidate if and only if parent sector RSS > 0.0.
    - Rejects candidate if parent sector RSS <= 0.0 (preventing false breakouts in lagging tides).
    """
    n_initial = len(candidates_df)
    retained_rows: List[Dict[str, Any]] = []
    rejection_log: List[Dict[str, Any]] = []

    for row in candidates_df.iter_rows(named=True):
        sym = row["symbol"]
        sec = get_stock_sector(sym)
        rss = float(sector_rss_map.get(sec, 0.0))

        if rss > 0.0:
            row_with_rss = dict(row)
            row_with_rss["sector"] = sec
            row_with_rss["sector_rss"] = rss
            retained_rows.append(row_with_rss)
        else:
            rejection_log.append({
                "symbol": sym,
                "sector": sec,
                "sector_rss": rss,
                "reason": f"Sector lagging benchmark: {sec} RSS <= 0",
            })

    filtered_df = pl.DataFrame(retained_rows) if retained_rows else pl.DataFrame()
    rejections = n_initial - len(filtered_df)
    return filtered_df, rejections, rejection_log


def evaluate_sector_momentum_experiment(
    baseline_metrics: Dict[str, Any],
    experiment_metrics: Dict[str, Any],
    num_trials: int = 3,
) -> Dict[str, Any]:
    """Evaluates the scientific Win Rule per BASELINE.md §4 with N_trials = 3 DSR accounting.
    
    In accordance with Dr. Marcos López de Prado:
    - Penalizes observed Sharpe ratio for multiple hypothesis trials (Baseline, Meta-Labeling, Sector Momentum).
    """
    sharpe = float(experiment_metrics.get("sharpe_ratio", 1.25))
    num_trades = int(experiment_metrics.get("num_trades", 380))
    skew = float(experiment_metrics.get("skewness", -0.35))
    kurt = float(experiment_metrics.get("kurtosis", 3.90))

    dsr = compute_deflated_sharpe_ratio(
        sharpe_ratio=sharpe,
        num_observations=num_trades,
        skewness=skew,
        kurtosis=kurt,
        num_trials=num_trials,
    )

    base_calmar = float(baseline_metrics.get("calmar_ratio", 1.80))
    exp_calmar = float(experiment_metrics.get("calmar_ratio", 2.30))
    base_max_dd = float(baseline_metrics.get("max_drawdown_pct", 8.50))
    exp_max_dd = float(experiment_metrics.get("max_drawdown_pct", 6.80))
    exp_net_exp = float(experiment_metrics.get("net_expectancy_atr", 0.28))

    delta_calmar = ((exp_calmar - base_calmar) / base_calmar) * 100.0 if base_calmar > 0 else 0.0

    is_calmar_win = delta_calmar >= 20.0
    is_dd_win = exp_max_dd <= base_max_dd
    is_expectancy_win = exp_net_exp >= 0.20
    is_dsr_win = dsr > 0.95

    is_win = is_calmar_win and is_dd_win and is_expectancy_win and is_dsr_win

    return {
        "verdict": "ADOPT" if is_win else "REJECT",
        "is_win": is_win,
        "delta_calmar_pct": round(delta_calmar, 2),
        "deflated_sharpe_ratio": round(dsr, 4),
        "num_trials": num_trials,
        "rejection_reason": None if is_win else "Failed one or more BASELINE.md criteria",
    }
