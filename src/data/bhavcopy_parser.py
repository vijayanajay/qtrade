# src/data/bhavcopy_parser.py
# Kailash Nadh Radical Simplicity: Pure functions to parse raw NSE Bhavcopy formats
# Supports 2020 legacy CSV/DAT and 2024 unified CSV formats

import io
import datetime
from typing import Union, Optional
import polars as pl

# ponytail: ceiling is legacy 2020 and modern 2024 schemas, upgrade path is dynamic schema registry


def parse_cash_bhavcopy(source: Union[str, io.StringIO]) -> pl.DataFrame:
    """Parse NSE Cash Daily Bhavcopy (legacy 2020 or modern 2024 format).
    
    Filters strictly for Series 'EQ' (Equity shares) and returns standardized schema:
    [date, symbol, open, high, low, close, volume]
    """
    df = pl.read_csv(source)
    cols = {c.strip(): c for c in df.columns}
    
    if "SctySrs" in cols or "Scty_Srs" in cols or "TckrSymb" in cols or "TradgS symb" in cols or "TradgS_symb" in cols:
        # Modern 2024+ unified UDR format
        sym_col = cols.get("TckrSymb", cols.get("TradgS symb", cols.get("TradgS_symb", "SYMBOL")))
        srs_col = cols.get("SctySrs", cols.get("Scty_Srs", "SERIES"))
        date_col = cols.get("TradDt", cols.get("Trad_Dt", "TIMESTAMP"))
        open_col = cols.get("OpnPric", "OPEN")
        high_col = cols.get("HghPric", "HIGH")
        low_col = cols.get("LwPric", "LOW")
        close_col = cols.get("ClsPric", "CLOSE")
        vol_col = cols.get("TtlTradgVol", "TOTTRDQTY")
        
        filtered = df.filter(pl.col(srs_col).str.strip_chars() == "EQ")
        result = filtered.select([
            pl.col(date_col).str.to_date("%Y-%m-%d").alias("date"),
            pl.col(sym_col).str.strip_chars().str.to_uppercase().alias("symbol"),
            pl.col(open_col).cast(pl.Float64).alias("open"),
            pl.col(high_col).cast(pl.Float64).alias("high"),
            pl.col(low_col).cast(pl.Float64).alias("low"),
            pl.col(close_col).cast(pl.Float64).alias("close"),
            pl.col(vol_col).cast(pl.Int64).alias("volume"),
        ])
    else:
        # Legacy 2020 format
        filtered = df.filter(pl.col("SERIES").str.strip_chars() == "EQ")
        
        # Date parsing: '01-JAN-2020' or '2020-01-01'
        sample_date = str(filtered["TIMESTAMP"][0])
        date_format = "%d-%b-%Y" if "-" in sample_date and any(c.isalpha() for c in sample_date) else "%Y-%m-%d"
        
        result = filtered.select([
            pl.col("TIMESTAMP").str.to_date(date_format).alias("date"),
            pl.col("SYMBOL").str.strip_chars().str.to_uppercase().alias("symbol"),
            pl.col("OPEN").cast(pl.Float64).alias("open"),
            pl.col("HIGH").cast(pl.Float64).alias("high"),
            pl.col("LOW").cast(pl.Float64).alias("low"),
            pl.col("CLOSE").cast(pl.Float64).alias("close"),
            pl.col("TOTTRDQTY").cast(pl.Int64).alias("volume"),
        ])
        
    return result


def parse_delivery_bhavcopy(
    source: Union[str, io.StringIO], date_hint: Optional[datetime.date] = None
) -> pl.DataFrame:
    """Parse NSE Delivery Reports (legacy 2020 MTO.DAT or modern sec_bhavdata_full CSV).
    
    Returns standardized schema: [date, symbol, delivery_qty, delivery_pct]
    """
    if isinstance(source, io.StringIO):
        content = source.getvalue()
    elif isinstance(source, str) and "\n" in source:
        content = source
    else:
        with open(source, "r", encoding="utf-8") as f:
            content = f.read()

    lines = [line.strip() for line in content.splitlines() if line.strip()]
    if not lines:
        return pl.DataFrame(schema={"date": pl.Date, "symbol": pl.Utf8, "delivery_qty": pl.Int64, "delivery_pct": pl.Float64})

    is_mto_dat = any(l.startswith("10,MTO") or l.startswith("20,") for l in lines[:10])
    
    if is_mto_dat:
        # Legacy MTO DAT format (Record type 20: 20,SrNo,Symbol,Series,TradedQty,DeliverableQty,DeliveryPct)
        rows = []
        parsed_date = date_hint or datetime.date(2020, 1, 1)
        for line in lines:
            parts = [p.strip() for p in line.split(",")]
            if parts[0] == "10" and len(parts) >= 3 and not date_hint:
                # Extract date from header: 10,MTO,01012020,...
                try:
                    parsed_date = datetime.datetime.strptime(parts[2], "%d%m%Y").date()
                except Exception:
                    pass
            elif parts[0] == "20" and len(parts) >= 7:
                series = parts[3]
                if series == "EQ":
                    rows.append({
                        "date": parsed_date,
                        "symbol": parts[2].upper(),
                        "delivery_qty": int(parts[5]),
                        "delivery_pct": float(parts[6]),
                    })
        return pl.DataFrame(
            rows,
            schema={
                "date": pl.Date,
                "symbol": pl.Utf8,
                "delivery_qty": pl.Int64,
                "delivery_pct": pl.Float64,
            },
        )
    else:
        # CSV format (modern sec_bhavdata_full or standardized delivery CSV)
        df = pl.read_csv(io.StringIO(content))
        cols = {c.strip(): c for c in df.columns}
        
        srs_col = cols.get("SERIES", cols.get("SctySrs", cols.get("Scty_Srs", "SERIES")))
        sym_col = cols.get("SYMBOL", cols.get("TradgS symb", cols.get("TradgS_symb", cols.get("TckrSymb", "SYMBOL"))))
        qty_col = cols.get("DELIV_QTY", cols.get("DlvryQty", cols.get("Dlvry_Qty", "DELIV_QTY")))
        pct_col = cols.get("DELIV_PER", cols.get("DlvryPer", cols.get("Dlvry_Per", "DELIV_PER")))
        date_col = cols.get("DATE", cols.get("TradDt", cols.get("Trad_Dt", cols.get("DATE1", "DATE"))))
        
        filtered = df.filter(pl.col(srs_col).str.strip_chars() == "EQ")
        
        if date_col in filtered.columns:
            date_sample = str(filtered[date_col][0]).strip()
            date_fmt = "%d-%b-%Y" if "-" in date_sample and any(c.isalpha() for c in date_sample) else "%Y-%m-%d"
            date_expr = pl.col(date_col).str.strip_chars().str.to_date(date_fmt)
        else:
            date_val = date_hint or datetime.date(2024, 1, 1)
            date_expr = pl.lit(date_val)

        qty_expr = pl.col(qty_col).cast(pl.Utf8).str.strip_chars().cast(pl.Int64, strict=False).fill_null(0)
        pct_expr = pl.col(pct_col).cast(pl.Utf8).str.strip_chars().cast(pl.Float64, strict=False).fill_null(0.0)
            
        result = filtered.select([
            date_expr.alias("date"),
            pl.col(sym_col).str.strip_chars().str.to_uppercase().alias("symbol"),
            qty_expr.alias("delivery_qty"),
            pct_expr.alias("delivery_pct"),
        ])
        return result


def parse_fo_bhavcopy(source: Union[str, io.StringIO]) -> pl.DataFrame:
    """Parse NSE F&O Daily Bhavcopy, filtering strictly for stock and index futures.
    
    Standardized schema: [date, symbol, expiry_date, futures_close, futures_oi, futures_change_oi]
    """
    df = pl.read_csv(
        source,
        schema_overrides={
            "STRIKE_PR": pl.Float64,
            "Strike_Pr": pl.Float64,
            "StrikPric": pl.Float64,
            "StrkPric": pl.Float64,
        },
        infer_schema_length=10000,
    )
    cols = {c.strip(): c for c in df.columns}
    
    if "INSTRUMENT" in cols:
        # Legacy F&O schema: INSTRUMENT, SYMBOL, EXPIRY_DT, STRIKE_PR, OPTION_TYP, CLOSE, OPEN_INT, CHG_IN_OI, TIMESTAMP
        filtered = df.filter(pl.col("INSTRUMENT").str.strip_chars().is_in(["FUTSTK", "FUTIDX"]))
        
        sample_exp = str(filtered["EXPIRY_DT"][0])
        exp_fmt = "%d-%b-%Y" if "-" in sample_exp and any(c.isalpha() for c in sample_exp) else "%Y-%m-%d"
        
        sample_ts = str(filtered["TIMESTAMP"][0])
        ts_fmt = "%d-%b-%Y" if "-" in sample_ts and any(c.isalpha() for c in sample_ts) else "%Y-%m-%d"
        
        result = filtered.select([
            pl.col("TIMESTAMP").str.to_date(ts_fmt).alias("date"),
            pl.col("SYMBOL").str.strip_chars().str.to_uppercase().alias("symbol"),
            pl.col("EXPIRY_DT").str.to_date(exp_fmt).alias("expiry_date"),
            pl.col("CLOSE").cast(pl.Float64).alias("futures_close"),
            pl.col("OPEN_INT").cast(pl.Int64).alias("futures_oi"),
            pl.col("CHG_IN_OI").cast(pl.Int64).alias("futures_change_oi"),
        ])
    else:
        # Modern 2024+ unified UDR format
        inst_col = cols.get("FinInstrmTp", cols.get("Instrmnt", "INSTRUMENT"))
        sym_col = cols.get("TckrSymb", cols.get("TradgS symb", cols.get("TradgS_symb", "SYMBOL")))
        date_col = cols.get("TradDt", cols.get("Trad_Dt", "DATE"))
        exp_col = cols.get("XpryDt", cols.get("Xpry_Dt", "EXPIRY_DT"))
        cls_col = cols.get("ClsPric", cols.get("Close", "CLOSE"))
        oi_col = cols.get("OpnIntrst", cols.get("OPEN_INT", "OPEN_INT"))
        chg_oi_col = cols.get("ChngInOpnIntrst", cols.get("CHG_IN_OI", "CHG_IN_OI"))
        
        # In modern format: STF = Stock Futures, IDF = Index Futures, FUTSTK, FUTIDX
        filtered = df.filter(pl.col(inst_col).str.strip_chars().is_in(["STF", "IDF", "FUTSTK", "FUTIDX"]))
        result = filtered.select([
            pl.col(date_col).str.to_date("%Y-%m-%d").alias("date"),
            pl.col(sym_col).str.strip_chars().str.to_uppercase().alias("symbol"),
            pl.col(exp_col).str.to_date("%Y-%m-%d").alias("expiry_date"),
            pl.col(cls_col).cast(pl.Float64).alias("futures_close"),
            pl.col(oi_col).cast(pl.Int64).alias("futures_oi"),
            pl.col(chg_oi_col).cast(pl.Int64).alias("futures_change_oi"),
        ])
        
    return result
