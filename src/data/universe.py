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

# Official NIFTY 50 Equities with Active Linked NSE Stock Futures (49 Liquid Leaders)
NIFTY50_FO_SYMBOLS: List[str] = [
    'ADANIENT', 'ADANIPORTS', 'APOLLOHOSP', 'AXISBANK', 'BAJAJ-AUTO', 'BAJAJFINSV', 'BAJFINANCE',
    'BEL', 'BHARTIARTL', 'BPCL', 'BRITANNIA', 'CIPLA', 'COALINDIA', 'DRREDDY', 'EICHERMOT',
    'GRASIM', 'HCLTECH', 'HDFCBANK', 'HDFCLIFE', 'HEROMOTOCO', 'HINDALCO', 'HINDUNILVR',
    'ICICIBANK', 'INDUSINDBK', 'INFY', 'ITC', 'JSWSTEEL', 'KOTAKBANK', 'LT', 'M&M', 'MARUTI',
    'NESTLEIND', 'NTPC', 'ONGC', 'POWERGRID', 'RELIANCE', 'SBILIFE', 'SBIN', 'SHRIRAMFIN',
    'SUNPHARMA', 'TATACONSUM', 'TATAMOTORS', 'TATASTEEL', 'TCS', 'TECHM', 'TITAN', 'TRENT',
    'ULTRACEMCO', 'WIPRO'
]

# Official NIFTY 100 Equities with Active Linked NSE Stock Futures (91 Institutional Equities)
NIFTY100_FO_SYMBOLS: List[str] = [
    'ABB', 'ADANIENT', 'ADANIGREEN', 'ADANIPORTS', 'ADANIPOWER', 'AMBUJACEM', 'APOLLOHOSP',
    'AXISBANK', 'BAJAJ-AUTO', 'BAJAJFINSV', 'BAJFINANCE', 'BANKBARODA', 'BEL', 'BHARTIARTL',
    'BOSCHLTD', 'BPCL', 'BRITANNIA', 'CANBK', 'CHOLAFIN', 'CIPLA', 'COALINDIA', 'COLPAL',
    'CONCOR', 'CUMMINSIND', 'DLF', 'DRREDDY', 'EICHERMOT', 'GAIL', 'GODREJCP', 'GRASIM',
    'HAL', 'HAVELLS', 'HCLTECH', 'HDFCAMC', 'HDFCBANK', 'HDFCLIFE', 'HEROMOTOCO', 'HINDALCO',
    'HINDUNILVR', 'ICICIBANK', 'ICICIPRULI', 'INDUSINDBK', 'INFY', 'IOC', 'IRCTC', 'ITC',
    'JINDALSTEL', 'JSWSTEEL', 'KOTAKBANK', 'LT', 'LTIM', 'LUPIN', 'M&M', 'MARUTI', 'MOTHERSON',
    'NAUKRI', 'NESTLEIND', 'NTPC', 'ONGC', 'PAGEIND', 'PFC', 'PIDILITIND', 'POLYCAB', 'POWERGRID',
    'RECLTD', 'RELIANCE', 'SBICARD', 'SBILIFE', 'SBIN', 'SHREECEM', 'SHRIRAMFIN', 'SIEMENS',
    'SRF', 'SUNPHARMA', 'TATACONSUM', 'TATAELXSI', 'TATAMOTORS', 'TATAPOWER', 'TATASTEEL',
    'TCS', 'TECHM', 'TITAN', 'TORNTPHARM', 'TRENT', 'TVSMOTOR', 'ULTRACEMCO', 'UNITDSPR',
    'VEDL', 'VOLTAS', 'WIPRO', 'ZYDUSLIFE'
]


def get_fo_universe_symbols() -> List[str]:
    """Returns the list of all official NSE F&O-linked stocks."""
    return list(NSE_FO_UNIVERSE_SYMBOLS)


def get_nifty50_fo_symbols() -> List[str]:
    """Returns the list of official NIFTY 50 stocks with linked NSE Stock Futures (49 liquid leaders)."""
    return list(NIFTY50_FO_SYMBOLS)


def get_nifty100_fo_symbols() -> List[str]:
    """Returns the list of official NIFTY 100 stocks with linked NSE Stock Futures (91 institutional equities)."""
    return list(NIFTY100_FO_SYMBOLS)


# Official Top 65 Liquid F&O Universe for Baseline 6.0 (Top 65 Highest Turnover F&O Equities)
TOP65_LIQUID_FO_SYMBOLS: List[str] = [
    'ADANIENT', 'ADANIGREEN', 'ADANIPORTS', 'ADANIPOWER', 'APOLLOHOSP', 'AXISBANK',
    'BAJAJ-AUTO', 'BAJAJFINSV', 'BAJFINANCE', 'BANKBARODA', 'BEL', 'BHARTIARTL',
    'BHEL', 'BPCL', 'CANBK', 'COALINDIA', 'COFORGE', 'DIXON', 'DLF', 'EICHERMOT',
    'HAL', 'HCLTECH', 'HDFCBANK', 'HEROMOTOCO', 'HINDALCO', 'HINDCOPPER',
    'HINDUNILVR', 'ICICIBANK', 'IDEA', 'INDUSINDBK', 'INDUSTOWER', 'INFY', 'ITC',
    'KOTAKBANK', 'LT', 'M&M', 'MARUTI', 'NATIONALUM', 'NTPC', 'ONGC', 'PAYTM',
    'PERSISTENT', 'PFC', 'PNB', 'POLYCAB', 'POWERGRID', 'RECLTD', 'RELIANCE',
    'SAIL', 'SBIN', 'SHRIRAMFIN', 'SUNPHARMA', 'TATAMOTORS', 'TATAPOWER',
    'TATASTEEL', 'TCS', 'TECHM', 'TITAN', 'TRENT', 'ULTRACEMCO', 'VBL', 'VEDL',
    'WIPRO', 'ZEEL', 'ZOMATO'
]


def get_top65_liquid_fo_symbols() -> List[str]:
    """Returns the official Top 65 liquid F&O stocks with linked NSE Stock Futures."""
    return list(TOP65_LIQUID_FO_SYMBOLS)


# Official 29 Bedrock Mega-Cap Blue Chips for Baseline 3.5 Production Standard
MEGACAP_29_SYMBOLS: List[str] = [
    'ADANIENT', 'AXISBANK', 'BAJAJ-AUTO', 'BRITANNIA', 'CIPLA', 'DIVISLAB', 'DRREDDY',
    'HCLTECH', 'HDFCBANK', 'HINDALCO', 'HINDUNILVR', 'ICICIBANK', 'INFY', 'ITC',
    'JINDALSTEL', 'JSWSTEEL', 'KOTAKBANK', 'LT', 'M&M', 'MARUTI', 'NESTLEIND',
    'RELIANCE', 'SBIN', 'SUNPHARMA', 'TATAMOTORS', 'TATASTEEL', 'TCS', 'TECHM', 'WIPRO'
]


def get_megacap29_symbols() -> List[str]:
    """Returns the official 29 mega-cap blue chips for Baseline 3.5."""
    return list(MEGACAP_29_SYMBOLS)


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
