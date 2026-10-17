# Gate 3: Ponytail TDD Test Suite for 0001-bhavcopy-pipeline
# Directly reflects Frozen Test Spec: specs/tests/0001-bhavcopy-pipeline.md
# Quantitative Triumvirate Audit: Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

import io
import datetime
import pytest
import polars as pl
import numpy as np

# Modules to import from src.data (to be implemented in Gate 3)
from src.data.bhavcopy_parser import (
    parse_cash_bhavcopy,
    parse_delivery_bhavcopy,
    parse_fo_bhavcopy,
)
from src.data.corporate_actions import adjust_prices_and_volumes
from src.data.universe import compute_dynamic_top100_eligibility
from src.data.fo_roll import compute_contract_expiry_metrics
from src.data.pipeline import (
    compute_rolling_features,
    save_daily_bars_parquet,
    load_daily_bars_parquet,
)


# ==============================================================================
# Scenario 1: Raw NSE Bhavcopy Format Parsing & Normalization
# ==============================================================================

def test_parse_legacy_2020_cash_bhavcopy():
    """Given 2020 legacy cash bhavcopy CSV with SYMBOL, SERIES, OPEN, etc."""
    csv_data = """SYMBOL,SERIES,OPEN,HIGH,LOW,CLOSE,LAST,PREVCLOSE,TOTTRDQTY,TOTTRDVAL,TIMESTAMP,TOTALTRADES,ISIN
RELIANCE,EQ,1500.0,1520.0,1490.0,1510.0,1512.0,1495.0,5000000,7550000000.0,01-JAN-2020,120000,INE002A01018
TCS,EQ,2100.0,2130.0,2090.0,2125.0,2120.0,2105.0,2000000,4240000000.0,01-JAN-2020,80000,INE467B01029
HDFCBANK,EQ,1200.0,1215.0,1195.0,1210.0,1210.0,1200.0,3500000,4220000000.0,01-JAN-2020,95000,INE040A01034
RELIANCE,BL,1505.0,1505.0,1505.0,1505.0,1505.0,1495.0,100000,150500000.0,01-JAN-2020,1,INE002A01018
"""
    df = parse_cash_bhavcopy(io.StringIO(csv_data))
    
    # Must filter strictly for SERIES == 'EQ'
    assert len(df) == 3
    assert "RELIANCE" in df["symbol"].to_list()
    assert "TCS" in df["symbol"].to_list()
    assert "HDFCBANK" in df["symbol"].to_list()
    
    rel = df.filter(pl.col("symbol") == "RELIANCE").to_dicts()[0]
    assert rel["open"] == 1500.0
    assert rel["high"] == 1520.0
    assert rel["low"] == 1490.0
    assert rel["close"] == 1510.0
    assert rel["volume"] == 5000000
    assert rel["date"] == datetime.date(2020, 1, 1)


def test_parse_modern_2024_cash_bhavcopy():
    """Given 2024 modern unified cash bhavcopy CSV with new column names."""
    csv_data = """TradgS symb,SctySrs,OpnPric,HghPric,LwPric,ClsPric,LastPric,PrvsClsgPric,TtlTradgVol,TtlTrfVal,TradDt,TtlNbOfTxsExctd,ISIN
INFY,EQ,1550.0,1565.0,1540.0,1560.0,1561.0,1545.0,4000000,6220000000.0,2024-01-01,110000,INE009A01021
SBIN,EQ,620.0,632.0,618.0,630.0,631.0,619.0,8000000,5010000000.0,2024-01-01,150000,INE062A01020
SBIN,BE,615.0,625.0,615.0,620.0,620.0,615.0,50000,31000000.0,2024-01-01,200,INE062A01020
"""
    df = parse_cash_bhavcopy(io.StringIO(csv_data))
    
    assert len(df) == 2  # BE series filtered out, only EQ retained
    infy = df.filter(pl.col("symbol") == "INFY").to_dicts()[0]
    assert infy["open"] == 1550.0
    assert infy["close"] == 1560.0
    assert infy["volume"] == 4000000
    assert infy["date"] == datetime.date(2024, 1, 1)


def test_parse_legacy_and_modern_delivery_reports():
    """Given 2020 legacy MTO.DAT format and 2024 sec_bhavdata_full format."""
    # 2020 MTO DAT record type 20
    mto_dat = """10,MTO,01012020,01012020,1234
20,1,RELIANCE,EQ,5000000,2500000,50.00
20,2,TCS,EQ,2000000,1200000,60.00
20,3,TCS,BL,100000,100000,100.00
"""
    df_mto = parse_delivery_bhavcopy(io.StringIO(mto_dat), date_hint=datetime.date(2020, 1, 1))
    assert len(df_mto) == 2
    rel = df_mto.filter(pl.col("symbol") == "RELIANCE").to_dicts()[0]
    assert rel["delivery_qty"] == 2500000
    assert rel["delivery_pct"] == 50.00
    assert rel["date"] == datetime.date(2020, 1, 1)

    # 2024 modern delivery CSV
    sec_csv = """SYMBOL,SERIES,DELIV_QTY,DELIV_PER,DATE
INFY,EQ,2400000,60.00,2024-01-01
SBIN,EQ,3200000,40.00,2024-01-01
"""
    df_sec = parse_delivery_bhavcopy(io.StringIO(sec_csv))
    assert len(df_sec) == 2
    infy = df_sec.filter(pl.col("symbol") == "INFY").to_dicts()[0]
    assert infy["delivery_qty"] == 2400000
    assert infy["delivery_pct"] == 60.00


def test_parse_fo_bhavcopy_extracts_near_month_futures():
    """Given F&O Bhavcopy, extracts stock and index futures with EXPIRY_DT."""
    fo_csv = """INSTRUMENT,SYMBOL,EXPIRY_DT,STRIKE_PR,OPTION_TYP,OPEN,HIGH,LOW,CLOSE,SETTLE_PR,CONTRACTS,VAL_INLAKH,OPEN_INT,CHG_IN_OI,TIMESTAMP
FUTSTK,RELIANCE,30-Jan-2020,0.0,XX,1505.0,1525.0,1495.0,1515.0,1515.0,25000,18900.0,30000000,1500000,01-JAN-2020
FUTSTK,RELIANCE,27-Feb-2020,0.0,XX,1515.0,1535.0,1505.0,1525.0,1525.0,5000,3800.0,5000000,200000,01-JAN-2020
OPTSTK,RELIANCE,30-Jan-2020,1500.0,CE,35.0,45.0,30.0,40.0,40.0,15000,11500.0,2000000,500000,01-JAN-2020
FUTIDX,NIFTY,30-Jan-2020,0.0,XX,12200.0,12250.0,12180.0,12220.0,12220.0,80000,73300.0,15000000,-250000,01-JAN-2020
"""
    df = parse_fo_bhavcopy(io.StringIO(fo_csv))
    
    # Must only keep Futures (FUTSTK, FUTIDX), filtering out options
    assert len(df) == 3
    rel_near = df.filter((pl.col("symbol") == "RELIANCE") & (pl.col("expiry_date") == datetime.date(2020, 1, 30))).to_dicts()[0]
    assert rel_near["futures_close"] == 1515.0
    assert rel_near["futures_oi"] == 30000000
    assert rel_near["futures_change_oi"] == 1500000
    assert rel_near["expiry_date"] == datetime.date(2020, 1, 30)


# ==============================================================================
# Scenario 2: Corporate Action Ratio Invariance (Dr. Ernest P. Chan Lens)
# ==============================================================================

def test_corporate_action_split_ratio_invariance_chan_lens():
    """A 5:1 stock split divides prices by 5, multiplies volume by 5, leaving delivery_ratio invariant."""
    n_days = 30
    dates = [datetime.date(2021, 6, 1) + datetime.timedelta(days=i) for i in range(n_days)]
    split_date = dates[25]  # Split on day 25
    
    # Pre-split: Close = 2500, Vol = 200000, Delivery = 100000
    # Post-split: Close = 505, Vol = 1000000, Delivery = 500000
    closes = [2500.0 if d < split_date else 505.0 for d in dates]
    highs = [2550.0 if d < split_date else 515.0 for d in dates]
    lows = [2480.0 if d < split_date else 495.0 for d in dates]
    opens = [2490.0 if d < split_date else 500.0 for d in dates]
    volumes = [200000 if d < split_date else 1000000 for d in dates]
    deliv_qtys = [100000 if d < split_date else 500000 for d in dates]
    deliv_pcts = [50.0 for _ in dates]
    
    df = pl.DataFrame({
        "date": dates,
        "symbol": ["ABC"] * n_days,
        "open": opens,
        "high": highs,
        "low": lows,
        "close": closes,
        "volume": volumes,
        "delivery_qty": deliv_qtys,
        "delivery_pct": deliv_pcts,
    })
    
    # Split event: 5:1 on split_date
    corporate_actions = [
        {"symbol": "ABC", "ex_date": split_date, "action_type": "SPLIT", "ratio": 5.0}
    ]
    
    adjusted_df = adjust_prices_and_volumes(df, corporate_actions)
    
    # 1. Historical raw_close remains ₹2500 for actual tick slippage
    pre_split_raw = adjusted_df.filter(pl.col("date") == dates[24])["close"][0]
    assert pre_split_raw == 2500.0
    
    # 2. Historical adj_close for day 24 is divided by 5 -> 500.0
    pre_split_adj = adjusted_df.filter(pl.col("date") == dates[24])["adj_close"][0]
    assert pre_split_adj == 500.0
    
    # 3. Delivery Volume is adjusted inversely (multiplied by 5) for pre-split
    pre_split_adj_deliv = adjusted_df.filter(pl.col("date") == dates[24])["adj_delivery_qty"][0]
    assert pre_split_adj_deliv == 500000
    
    # 4. Invariant: Delivery Ratio is identical pre-split and post-split
    # Delivery Ratio = Delivery Qty / SMA20(Delivery Qty)
    df_with_sma = adjusted_df.with_columns(
        pl.col("adj_delivery_qty").rolling_mean(window_size=20).alias("delivery_sma20")
    ).with_columns(
        (pl.col("adj_delivery_qty") / pl.col("delivery_sma20")).alias("delivery_ratio")
    )
    
    ratio_pre = df_with_sma.filter(pl.col("date") == dates[24])["delivery_ratio"][0]
    ratio_post = df_with_sma.filter(pl.col("date") == split_date)["delivery_ratio"][0]
    
    assert abs(ratio_pre - 1.0) < 1e-4
    assert abs(ratio_post - 1.0) < 1e-4
    assert abs(ratio_pre - ratio_post) < 1e-4  # Zero artificial distortion!


# ==============================================================================
# Scenario 3: Point-in-Time Anti-Survivorship Selection (Dr. Ernest P. Chan Lens)
# ==============================================================================

def test_dynamic_point_in_time_universe_selection():
    """Point-in-time Top 100 ADT eligibility prevents survivorship leakage."""
    # Create 120 symbols over two distinct 6-month semesters: 2020-H1 and 2023-H2
    symbols = [f"SYM_{i:03d}" for i in range(120)]
    
    # In 2020-H1:
    # SYM_000 (OLD_LEADER) has huge turnover (Rank #10, ₹65 Cr)
    # SYM_119 (NEW_LEADER) has tiny turnover (Rank #115, ₹5 Cr)
    # In 2023-H2:
    # SYM_000 drops to tiny turnover (Rank #115, ₹8 Cr)
    # SYM_119 rises to huge turnover (Rank #10, ₹85 Cr)
    
    dates_h1 = [datetime.date(2020, 1, 1), datetime.date(2020, 6, 30)]
    dates_h2 = [datetime.date(2023, 7, 1), datetime.date(2023, 12, 31)]
    
    records = []
    # 120 symbols with descending baseline ADT from 200 Cr down to 21 Cr (all > 20 Cr)
    for d in dates_h1:
        for i, sym in enumerate(symbols):
            adt = 200.0 - i * 1.5  # ranks 1 to 120: 200, 198.5, ... 21.5
            if sym == "SYM_000":
                adt = 65.0  # OLD_LEADER: Rank #32 in 2020 (within top 100)
            elif sym == "SYM_119":
                adt = 5.0   # NEW_LEADER: Rank #120 in 2020 (below top 100)
            records.append({"date": d, "symbol": sym, "adt_cr": adt})
            
    for d in dates_h2:
        for i, sym in enumerate(symbols):
            adt = 200.0 - i * 1.5
            if sym == "SYM_000":
                adt = 8.0   # OLD_LEADER: Rank #115 in 2023 (below top 100)
            elif sym == "SYM_119":
                adt = 85.0  # NEW_LEADER: Rank #18 in 2023 (within top 100)
            records.append({"date": d, "symbol": sym, "adt_cr": adt})
            
    df = pl.DataFrame(records)
    df_eligible = compute_dynamic_top100_eligibility(df, top_n=100)
    
    # 2020 check
    h1_old = df_eligible.filter((pl.col("date") == dates_h1[0]) & (pl.col("symbol") == "SYM_000"))["is_top100_eligible"][0]
    h1_new = df_eligible.filter((pl.col("date") == dates_h1[0]) & (pl.col("symbol") == "SYM_119"))["is_top100_eligible"][0]
    assert h1_old is True
    assert h1_new is False
    
    # 2023 check
    h2_old = df_eligible.filter((pl.col("date") == dates_h2[0]) & (pl.col("symbol") == "SYM_000"))["is_top100_eligible"][0]
    h2_new = df_eligible.filter((pl.col("date") == dates_h2[0]) & (pl.col("symbol") == "SYM_119"))["is_top100_eligible"][0]
    assert h2_old is False
    assert h2_new is True
    
    # Exactly 100 eligible per date
    for d in [dates_h1[0], dates_h2[0]]:
        count = df_eligible.filter((pl.col("date") == d) & (pl.col("is_top100_eligible") == True)).height
        assert count == 100


# ==============================================================================
# Scenario 4: Dynamic Contract Expiry Day & Expiry Roll Aggregation (Euan Sinclair Lens)
# ==============================================================================

def test_dynamic_contract_expiry_metrics_sinclair_lens():
    """Extracts EXPIRY_DT dynamically (Thursday, Tuesday, Wednesday), handling roll aggregation."""
    # Case A: Thursday expiry (2020-01-30)
    # Case B: Tuesday expiry (2024-02-27)
    # Case C: Wednesday holiday-shifted expiry (2023-01-25)
    records = [
        # Case A: 4 days leading to Thursday expiry
        {"date": datetime.date(2020, 1, 27), "symbol": "RELIANCE", "expiry_date": datetime.date(2020, 1, 30), "near_oi": 30000000, "next_oi": 5000000},
        {"date": datetime.date(2020, 1, 28), "symbol": "RELIANCE", "expiry_date": datetime.date(2020, 1, 30), "near_oi": 25000000, "next_oi": 10500000},
        {"date": datetime.date(2020, 1, 29), "symbol": "RELIANCE", "expiry_date": datetime.date(2020, 1, 30), "near_oi": 15000000, "next_oi": 21000000},
        {"date": datetime.date(2020, 1, 30), "symbol": "RELIANCE", "expiry_date": datetime.date(2020, 1, 30), "near_oi": 3000000,  "next_oi": 33000000},

        # Case B: Tuesday Expiry
        {"date": datetime.date(2024, 2, 27), "symbol": "TCS", "expiry_date": datetime.date(2024, 2, 27), "near_oi": 2000000, "next_oi": 25000000},

        # Case C: Holiday-shifted Wednesday Expiry
        {"date": datetime.date(2023, 1, 25), "symbol": "INFY", "expiry_date": datetime.date(2023, 1, 25), "near_oi": 1500000, "next_oi": 18000000},
    ]
    df = pl.DataFrame(records)
    df_metrics = compute_contract_expiry_metrics(df)
    
    # 1. Tuesday expiry identification
    tcs = df_metrics.filter((pl.col("symbol") == "TCS") & (pl.col("date") == datetime.date(2024, 2, 27))).to_dicts()[0]
    assert tcs["is_expiry_day"] is True
    assert tcs["days_to_expiry"] == 0
    assert tcs["is_roll_window"] is True
    
    # 2. Wednesday holiday-shifted expiry identification
    infy = df_metrics.filter((pl.col("symbol") == "INFY") & (pl.col("date") == datetime.date(2023, 1, 25))).to_dicts()[0]
    assert infy["is_expiry_day"] is True
    assert infy["days_to_expiry"] == 0
    assert infy["is_roll_window"] is True
    
    # 3. Roll aggregation prevents -90% drop in combined OI
    rel_t0 = df_metrics.filter((pl.col("symbol") == "RELIANCE") & (pl.col("date") == datetime.date(2020, 1, 27))).to_dicts()[0]
    rel_t3 = df_metrics.filter((pl.col("symbol") == "RELIANCE") & (pl.col("date") == datetime.date(2020, 1, 30))).to_dicts()[0]
    
    assert rel_t0["days_to_expiry"] == 3
    assert rel_t0["is_roll_window"] is True
    assert rel_t3["is_expiry_day"] is True
    assert rel_t3["days_to_expiry"] == 0
    
    # Combined OI on T0 = 30M + 5M = 35M
    # Combined OI on T3 = 3M + 33M = 36M
    assert rel_t0["futures_oi"] == 35000000
    assert rel_t3["futures_oi"] == 36000000
    
    pct_change_3d = (rel_t3["futures_oi"] - rel_t0["futures_oi"]) / rel_t0["futures_oi"] * 100
    assert abs(pct_change_3d - 2.857) < 0.1  # Continuous flow (+2.86%), NOT -90% collapse!


# ==============================================================================
# Scenario 5: Strict Anti-Lookahead Isolation (Dr. Marcos López de Prado Lens)
# ==============================================================================

def test_strict_anti_lookahead_isolation_lopez_de_prado_lens():
    """Rolling Donchian and ATR use closed window [T-20, T-1], sealed at 15:30 IST."""
    n_days = 25
    dates = [datetime.date(2022, 1, 1) + datetime.timedelta(days=i) for i in range(n_days)]
    
    # Prices: 100 for first 20 days, then Day 20 (Day T) has high=120, close=115
    # Future Day 21 (T+1) has high=180, close=175
    highs = [100.0] * 20 + [120.0, 180.0, 105.0, 105.0, 105.0]
    lows = [90.0] * 20 + [100.0, 140.0, 95.0, 95.0, 95.0]
    closes = [95.0] * 20 + [115.0, 175.0, 100.0, 100.0, 100.0]
    opens = [92.0] * 20 + [105.0, 145.0, 98.0, 98.0, 98.0]
    volumes = [100000] * n_days
    
    df = pl.DataFrame({
        "date": dates,
        "symbol": ["XYZ"] * n_days,
        "open": opens,
        "high": highs,
        "low": lows,
        "close": closes,
        "volume": volumes,
        "adj_open": opens,
        "adj_high": highs,
        "adj_low": lows,
        "adj_close": closes,
        "delivery_qty": [50000] * n_days,
        "delivery_pct": [50.0] * n_days,
        "futures_oi": [1000000] * n_days,
        "futures_change_oi": [0] * n_days,
        "futures_change_oi_3d_pct": [0.0] * n_days,
        "expiry_date": [dates[-1]] * n_days,
        "days_to_expiry": [10] * n_days,
        "is_expiry_day": [False] * n_days,
        "is_roll_window": [False] * n_days,
        "is_top100_eligible": [True] * n_days,
    })
    
    df_features = compute_rolling_features(df)
    
    # Day T (index 20):
    # Donchian High of previous 20 sessions {T-20 ... T-1} must be exactly 100.0
    # It must NOT include Day T High (120.0) or Day T+1 High (180.0)
    day_t = df_features.filter(pl.col("date") == dates[20]).to_dicts()[0]
    assert day_t["donchian_high20"] == 100.0
    
    # Verification of zero lookahead: If Day T+1 is mutated, Day T values must remain invariant
    df_mutated = df.clone()
    df_mutated = df_mutated.with_columns(
        pl.when(pl.col("date") == dates[21])
        .then(999.0)
        .otherwise(pl.col("high"))
        .alias("high")
    )
    df_mutated_features = compute_rolling_features(df_mutated)
    day_t_mutated = df_mutated_features.filter(pl.col("date") == dates[20]).to_dicts()[0]
    
    assert day_t_mutated["donchian_high20"] == day_t["donchian_high20"]
    assert day_t_mutated["atr14"] == day_t["atr14"]


# ==============================================================================
# Scenario 6: Parquet Storage & Deterministic Schema Verification
# ==============================================================================

def test_parquet_storage_and_deterministic_schema(tmp_path):
    """Parquet dataset partitions by year, matches 23 typed fields with zero nulls."""
    n_rows = 100
    dates = [datetime.date(2023, 1, 1) + datetime.timedelta(days=i % 20) for i in range(n_rows)]
    
    df = pl.DataFrame({
        "date": dates,
        "symbol": [f"STOCK_{i % 5}" for i in range(n_rows)],
        "open": [100.0 + i for i in range(n_rows)],
        "high": [105.0 + i for i in range(n_rows)],
        "low": [98.0 + i for i in range(n_rows)],
        "close": [103.0 + i for i in range(n_rows)],
        "volume": [100000 + i * 10 for i in range(n_rows)],
        "adj_open": [100.0 + i for i in range(n_rows)],
        "adj_high": [105.0 + i for i in range(n_rows)],
        "adj_low": [98.0 + i for i in range(n_rows)],
        "adj_close": [103.0 + i for i in range(n_rows)],
        "delivery_qty": [50000 + i * 5 for i in range(n_rows)],
        "delivery_pct": [50.0 for _ in range(n_rows)],
        "delivery_sma20": [50000.0 for _ in range(n_rows)],
        "delivery_ratio": [1.0 for _ in range(n_rows)],
        "futures_oi": [1000000 for _ in range(n_rows)],
        "futures_change_oi": [5000 for _ in range(n_rows)],
        "futures_change_oi_3d_pct": [0.5 for _ in range(n_rows)],
        "expiry_date": [datetime.date(2023, 1, 26) for _ in range(n_rows)],
        "days_to_expiry": [5 for _ in range(n_rows)],
        "is_expiry_day": [False for _ in range(n_rows)],
        "is_roll_window": [False for _ in range(n_rows)],
        "atr14": [2.5 for _ in range(n_rows)],
        "donchian_high20": [102.0 for _ in range(n_rows)],
        "donchian_low20": [95.0 for _ in range(n_rows)],
        "is_top100_eligible": [True for _ in range(n_rows)],
    })
    
    storage_dir = tmp_path / "parquet" / "daily_bars"
    save_daily_bars_parquet(df, str(storage_dir))
    
    # Check partition directory
    year_dir = storage_dir / "year=2023"
    assert year_dir.exists()
    parquet_files = list(year_dir.glob("*.parquet"))
    assert len(parquet_files) > 0
    
    # Load back using duckdb/polars
    loaded_df = load_daily_bars_parquet(str(storage_dir), year=2023)
    assert len(loaded_df) == n_rows
    assert loaded_df.schema == df.schema
    
    # Zero nulls check
    for col in ["open", "high", "low", "close", "volume", "date", "symbol"]:
        assert loaded_df[col].null_count() == 0
