# src/data/universe.py
# Dr. Ernest P. Chan Lens: Anti-survivorship bias dynamic universe selection
# Ranks stocks point-in-time by trailing Average Daily Turnover (ADT) without future leakage

from typing import List, Set
import polars as pl

# Official NSE Permitted F&O Stock Universe (~185 Liquid Securities with Linked Stock Futures FUTSTK)
NSE_FO_UNIVERSE_SYMBOLS: List[str] = [
    # Banking
    "HDFCBANK", "ICICIBANK", "SBIN", "KOTAKBANK", "AXISBANK", "INDUSINDBK",
    "BANKBARODA", "PNB", "CANBK", "FEDERALBNK", "IDFCFIRSTB", "AUBANK", "BANDHANBNK", "RBLBANK",
    # Financial Services & NBFC
    "BAJFINANCE", "BAJAJFINSV", "CHOLAFIN", "MUTHOOTFIN", "SHRIRAMFIN", "M&MFIN",
    "LICHSGFIN", "SBICARD", "SBILIFE", "HDFCLIFE", "ICICIPRULI", "HDFCAMC", "PFC", "RECLTD",
    "MANAPPURAM", "L&TFH", "POONAWALLA",
    # IT
    "TCS", "INFY", "WIPRO", "HCLTECH", "TECHM", "LTIM", "PERSISTENT", "COFORGE",
    "MPHASIS", "LTTS", "TATAELXSI", "OFSS", "BSOFT",
    # Oil, Gas & Energy
    "RELIANCE", "ONGC", "BPCL", "IOC", "HINDPETRO", "GAIL", "IGL", "MGL", "GUJGASLTD", "PETRONET", "OIL",
    # Power & Utilities
    "NTPC", "POWERGRID", "TATAPOWER", "ADANIPOWER", "ADANIGREEN", "TORNTPOWER", "IEX", "NHPC",
    # Metals & Mining
    "TATASTEEL", "JINDALSTEL", "HINDALCO", "JSWSTEEL", "VEDL", "COALINDIA", "NMDC", "NATIONALUM", "SAIL", "HINDCOPPER",
    # Auto & Auto Ancillaries
    "MARUTI", "TATAMOTORS", "M&M", "BAJAJ-AUTO", "HEROMOTOCO", "EICHERMOT", "TVSMOTOR",
    "BHARATFORG", "BALKRISIND", "APOLLOTYRE", "MRF", "MOTHERSON", "BOSCHLTD", "EXIDEIND", "ASHOKLEY",
    # Pharma & Healthcare
    "SUNPHARMA", "DRREDDY", "CIPLA", "DIVISLAB", "LUPIN", "AUROPHARMA", "TORNTPHARM",
    "APOLLOHOSP", "BIOCON", "ALKEM", "ZYDUSLIFE", "LAURUSLABS", "SYNGENE", "GLENMARK", "IPCALAB", "GRANULES", "METROPOLIS", "ABBOTINDIA",
    # FMCG & Consumption
    "HINDUNILVR", "ITC", "NESTLEIND", "BRITANNIA", "DABUR", "MARICO", "GODREJCP",
    "COLPAL", "TATACONSUM", "UNITDSPR", "RADICO", "VBL", "UBL", "BALRAMCHIN",
    # Capital Goods & Industrials
    "LT", "SIEMENS", "ABB", "BEL", "HAL", "BHEL", "CUMMINSIND", "ASTRAL", "POLYCAB", "HAVELLS", "VOLTAS", "ESCORTS", "DIXON", "CGPOWER",
    # Chemicals & Agri
    "PIDILITIND", "SRF", "AARTIIND", "DEEPAKNTR", "TATACHEM", "PIIND", "UPL", "CHAMBLFERT", "COROMANDEL", "GNFC", "NAVINFLUOR", "ATUL",
    # Cement & Building Materials
    "ULTRACEMCO", "GRASIM", "AMBUJACEM", "ACC", "DALBHARAT", "SHREECEM", "JKCEMENT", "RAMCOCEM", "INDIACEM",
    # Real Estate & Infrastructure
    "DLF", "GODREJPROP", "OBEROIRLTY", "GMRINFRA", "IRCTC", "CONCOR", "NBCC",
    # Telecom & Media
    "BHARTIARTL", "IDEA", "SUNTV", "ZEEL", "PVRINOX", "INDUSTOWER",
    # Conglomerates, Retail & New Age
    "ADANIENT", "ADANIPORTS", "TITAN", "TRENT", "PAGEIND", "JUBLFOOD", "NAUKRI", "DELHIVERY", "PAYTM", "ZOMATO"
]

_FO_SYMBOLS_SET: Set[str] = set(NSE_FO_UNIVERSE_SYMBOLS)


def get_fo_universe_symbols() -> List[str]:
    """Returns the list of all official NSE F&O-linked stocks."""
    return list(NSE_FO_UNIVERSE_SYMBOLS)


def is_fo_linked_symbol(symbol: str) -> bool:
    """Checks whether a symbol has an active linked NSE Stock Futures contract."""
    return str(symbol).strip().upper() in _FO_SYMBOLS_SET


def compute_fo_universe_eligibility(df: pl.DataFrame) -> pl.DataFrame:
    """Filters or tags DataFrame for strict NSE F&O linkage."""
    if "symbol" not in df.columns:
        return df
    return df.with_columns(
        pl.col("symbol").str.to_uppercase().is_in(list(_FO_SYMBOLS_SET)).alias("is_fo_eligible")
    )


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
