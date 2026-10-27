# src/execution/daily_scanner.py
# Kailash Nadh Radical Simplicity & Baseline 7.2 Multi-Tier RS Conviction Radar Engine
# Ingests daily bars, scores Top 65 liquid F&O stocks with frozen LightGBM meta-model, and serializes paper dashboard state

import sys
from datetime import datetime, date
import json
from pathlib import Path
from typing import Any, Dict, List, Optional
import numpy as np
import polars as pl

# Kailash Nadh Zero-Server Simplicity: bootstrap repo root to sys.path
_REPO_ROOT = Path(__file__).resolve().parent.parent.parent
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

from src.data.universe import get_top65_liquid_fo_symbols
from src.engine.benchmark_runner import get_or_train_pullback_meta_model
from src.engine.signals import compute_cross_sectional_rs
from src.execution.portfolio_ledger import PortfolioLedger
from src.data.incremental_downloader import update_fo_daily_bars_incrementally


def update_daily_session_data(df: pl.DataFrame) -> pl.DataFrame:
    """Filters strictly to the official Top 65 liquid F&O equities and computes all rolling indicators."""
    top65_syms = set(get_top65_liquid_fo_symbols())
    syms_in_df = set(df["symbol"].unique().to_list())
    common = syms_in_df.intersection(top65_syms)
    if common:
        df = df.filter(pl.col("symbol").is_in(list(top65_syms)))

    df = df.sort(["symbol", "date"])

    # Core rolling indicators
    new_cols = []
    if "ema20" not in df.columns:
        new_cols.append(pl.col("close").ewm_mean(span=20).over("symbol").alias("ema20"))
    if "sma20" not in df.columns:
        new_cols.append(pl.col("close").rolling_mean(window_size=20).over("symbol").alias("sma20"))
    if "ema50" not in df.columns:
        new_cols.append(pl.col("close").ewm_mean(span=50).over("symbol").alias("ema50"))
    if "delivery_sma20" not in df.columns:
        new_cols.append(pl.col("delivery_qty").rolling_mean(window_size=20).over("symbol").alias("delivery_sma20"))

    if new_cols:
        df = df.with_columns(new_cols)

    # Derived ratios and stationary percentages
    second_cols = []
    if "delivery_ratio" not in df.columns or df["delivery_ratio"].null_count() > 0:
        second_cols.append(
            (pl.col("delivery_qty") / (pl.col("delivery_sma20") + 1e-9)).fill_null(1.0).alias("delivery_ratio")
        )
    if "delivery_pct" not in df.columns:
        second_cols.append(
            (((pl.col("delivery_qty") / (pl.col("volume") + 1e-9)) * 100.0)).fill_null(50.0).alias("delivery_pct")
        )
    if "dist_ema20_pct" not in df.columns:
        second_cols.append(
            (((pl.col("close") - pl.col("ema20")) / (pl.col("ema20") + 1e-9)) * 100.0).fill_null(0.0).alias("dist_ema20_pct")
        )
    if "dist_sma20_pct" not in df.columns:
        second_cols.append(
            (((pl.col("close") - pl.col("sma20")) / (pl.col("sma20") + 1e-9)) * 100.0).fill_null(0.0).alias("dist_sma20_pct")
        )
    if "dist_ema50_pct" not in df.columns:
        second_cols.append(
            (((pl.col("close") - pl.col("ema50")) / (pl.col("ema50") + 1e-9)) * 100.0).fill_null(0.0).alias("dist_ema50_pct")
        )
    if "norm_atr_pct" not in df.columns:
        second_cols.append(
            ((pl.col("atr14") / (pl.col("close") + 1e-9)) * 100.0).fill_null(2.0).alias("norm_atr_pct")
        )
    if "range_pos" not in df.columns:
        second_cols.append(
            ((pl.col("close") - pl.col("low")) / ((pl.col("high") - pl.col("low")) + 1e-9)).fill_null(0.5).alias("range_pos")
        )
    if "vol_regime_ratio" not in df.columns:
        second_cols.append(
            (pl.col("atr14") / (pl.col("atr14").rolling_mean(window_size=50).over("symbol") + 1e-9)).fill_null(1.0).alias("vol_regime_ratio")
        )

    if second_cols:
        df = df.with_columns(second_cols)

    # 3-Day RSI
    if "rsi3" not in df.columns:
        diff_col = pl.col("close").diff(1).over("symbol")
        gain = pl.when(diff_col > 0).then(diff_col).otherwise(0.0)
        loss = pl.when(diff_col < 0).then(-diff_col).otherwise(0.0)
        avg_gain = gain.rolling_mean(window_size=3).over("symbol")
        avg_loss = loss.rolling_mean(window_size=3).over("symbol")
        rs = avg_gain / (avg_loss + 1e-9)
        rsi3 = (100.0 - (100.0 / (1.0 + rs))).fill_null(50.0).alias("rsi3")
        df = df.with_columns([rsi3])

    # 63-Day Relative Strength
    if "rank_rs_63" not in df.columns:
        df = compute_cross_sectional_rs(df, lookback_days=63)

    # Market Benchmark NIFTY distance to 20 EMA
    if "nifty_dist_ema20_pct" not in df.columns:
        nifty_daily = df.group_by("date").agg([
            pl.col("close").mean().alias("nifty_close")
        ]).sort("date")
        nifty_daily = nifty_daily.with_columns(
            pl.col("nifty_close").ewm_mean(span=20).alias("nifty_ema20")
        )
        nifty_daily = nifty_daily.with_columns(
            (((pl.col("nifty_close") - pl.col("nifty_ema20")) / (pl.col("nifty_ema20") + 1e-9)) * 100.0).fill_null(0.0).alias("nifty_dist_ema20_pct")
        )
        df = df.join(nifty_daily.select(["date", "nifty_dist_ema20_pct"]), on="date", how="left")

    # Milestone 0036: F&O Microstructure Envelopes (Basis & Open Interest)
    if "futures_close" in df.columns and "basis_pct" not in df.columns:
        df = df.with_columns(
            (((pl.col("futures_close") - pl.col("close")) / (pl.col("close") + 1e-9)) * 100.0).fill_null(0.0).alias("basis_pct")
        )
    if "futures_oi" in df.columns and "futures_change_oi" in df.columns and "oi_change_pct" not in df.columns:
        prev_oi = pl.col("futures_oi") - pl.col("futures_change_oi")
        df = df.with_columns(
            (
                (pl.col("futures_change_oi") / pl.when(prev_oi > 0).then(prev_oi).otherwise(pl.col("futures_oi") + 1e-9)) * 100.0
            ).fill_null(0.0).alias("oi_change_pct")
        )

    # Milestone 0036: Sector-Residual Momentum
    if "rs_sector_63d" not in df.columns:
        from src.engine.sector import compute_sector_residual_momentum
        df = compute_sector_residual_momentum(df, lookback_days=63)

    # Final cleanup of nulls / NaNs
    fill_expressions = [
        pl.col(c).fill_nan(0.0).fill_null(0.0).alias(c)
        for c in df.columns if df[c].dtype in (pl.Float64, pl.Float32)
    ]
    df = df.with_columns(fill_expressions)
    return df


def run_daily_conviction_scan(
    df: pl.DataFrame,
    portfolio_equity: float = 500000.0,
    active_position_count: int = 0,
    available_cash: Optional[float] = None,
    meta_model_or_fn: Optional[Any] = None,
) -> Dict[str, Any]:
    """Scores candidate setups on the latest session using the Baseline 7.2 Multi-Tier RS Engine.
    
    Categorizes the Top 65 liquid F&O universe into 4 clean tiers:
    - Tier 1: Actionable Buys (Multi-tier RS dip, ML prob >= 0.500, 3-slot elastic sizing)
    - Tier 2: Advance Radar (Close to Buy: Decile 8-10 leaders coiling near 20 EMA with cooling RSI3)
    - Tier 3: Conviction Radar (Near-miss: 0.460 <= prob < 0.500)
    - Tier 4: Dormant (no setup)
    """
    from src.engine.dual_sleeve_runner import compute_convex_conviction_scalar, compute_benchmark_realized_volatility
    df = update_daily_session_data(df)
    if meta_model_or_fn is not None:
        meta_model = meta_model_or_fn
    else:
        try:
            if len(df["date"].unique()) >= 20:
                meta_model = get_or_train_pullback_meta_model(df)
            else:
                from src.data.pipeline import load_daily_bars_parquet
                df_full = load_daily_bars_parquet("data/parquet/fo_daily_bars")
                meta_model = get_or_train_pullback_meta_model(df_full)
        except Exception:
            meta_model = None

    latest_date = df["date"].max()
    latest_df = df.filter(pl.col("date") == latest_date)

    # Trailing realized volatility of benchmark proxy
    vol_df = compute_benchmark_realized_volatility(df)
    vol_row = vol_df.filter(pl.col("date") == latest_date)
    if len(vol_row) > 0 and vol_row["nifty_vol20"][0] is not None:
        latest_vol20 = float(vol_row["nifty_vol20"][0])
        latest_regime = str(vol_row["vol_regime"][0])
        latest_scaler = float(vol_row["vol_scaler"][0])
    else:
        latest_vol20 = 15.0
        latest_regime = "normal"
        latest_scaler = 1.00

    # Baseline 7.2 3-Slot Elastic Allocation Parameters
    if active_position_count == 0:
        alloc_cap = 0.55 * latest_scaler
        base_risk = 0.028 * latest_scaler
    elif active_position_count == 1:
        alloc_cap = 0.40 * latest_scaler
        base_risk = 0.022 * latest_scaler
    else:
        alloc_cap = 0.30 * latest_scaler
        base_risk = 0.018 * latest_scaler

    cash_pool = available_cash if available_cash is not None else portfolio_equity

    tier1: List[Dict[str, Any]] = []
    tier2: List[Dict[str, Any]] = []
    tier3: List[Dict[str, Any]] = []
    tier4: List[Dict[str, Any]] = []

    for row in latest_df.iter_rows(named=True):
        sym = row["symbol"]
        close_p = float(row["close"])
        low_p = float(row.get("low", close_p))
        ema20_p = float(row["ema20"])
        ema50_p = float(row.get("ema50", close_p * 0.95))
        rsi3_val = float(row["rsi3"])
        deliv_ratio = float(row["delivery_ratio"])
        range_pos = float(row["range_pos"])
        atr14_val = float(row["atr14"])
        dist_ema20 = float(row["dist_ema20_pct"])
        rank_rs = float(row.get("rank_rs_63", 0.50))
        norm_atr = float(row.get("norm_atr_pct", 2.0))

        # Baseline 7.2 Multi-Tier RS Leader Dip Logic
        if rank_rs >= 0.80:
            oversold = (rsi3_val <= 48.0 or close_p <= ema20_p * 1.01)
            deliv_req = 1.08
        elif rank_rs >= 0.65:
            oversold = (rsi3_val <= 44.0 or close_p <= ema20_p * 1.01)
            deliv_req = 1.10
        else:
            oversold = (rsi3_val <= 40.0 or close_p <= ema20_p * 1.01)
            deliv_req = 1.10

        is_primary_dip = (
            oversold
            and deliv_ratio >= deliv_req
            and range_pos >= 0.35
            and close_p > ema50_p
        )

        if is_primary_dip and meta_model is not None:
            # Build 10-feature vector
            d_ema50 = float(row.get("dist_ema50_pct", 0.0))
            d_sma20 = float(row.get("dist_sma20_pct", 0.0))
            n_atr = norm_atr
            v_reg = float(row.get("vol_regime_ratio", 1.0))
            deliv_q = float(row.get("delivery_qty", 100000.0))
            deliv_p = float(row.get("delivery_pct", 50.0))
            r_pos = range_pos
            r3 = rsi3_val
            r_rs = rank_rs
            n_dist = float(row.get("nifty_dist_ema20_pct", 0.0))

            f_vec = np.array([[d_ema50, d_sma20, n_atr, v_reg, deliv_q, deliv_p, r_pos, r3, r_rs, n_dist]])
            prob = float(meta_model.predict_proba(f_vec)[0, 1])

            if prob >= 0.500:
                m = compute_convex_conviction_scalar(prob)
                risk_budget = portfolio_equity * base_risk * (1.0 + m)
                shares = int(risk_budget // (1.00 * atr14_val)) if atr14_val > 0 else 1

                max_cost = portfolio_equity * alloc_cap
                if shares * close_p > max_cost:
                    shares = int(max_cost // close_p)

                # Opportunistic residual cash sizing
                if shares * close_p > cash_pool and cash_pool >= 0.06 * portfolio_equity:
                    shares = int(cash_pool // close_p)

                if shares > 0:
                    target_p = round(close_p + (3.00 * atr14_val), 2)
                    stop_p = round(close_p - (1.00 * atr14_val), 2)
                    opening_ceiling_p = round(close_p + (0.60 * atr14_val), 2)
                    opening_floor_p = round(low_p, 2)
                    accel_trigger_p = round(close_p + (2.00 * atr14_val), 2)

                    tier1.append({
                        "symbol": sym,
                        "tier": "TIER_1_ACTIONABLE_BUY",
                        "close_p": close_p,
                        "entry_price": close_p,
                        "low_p": low_p,
                        "atr14": round(atr14_val, 2),
                        "atr14_val": atr14_val,
                        "meta_prob": round(prob, 4),
                        "shares": shares,
                        "invested_amount": round(shares * close_p, 2),
                        "target_price": target_p,
                        "initial_stop_price": stop_p,
                        "opening_confirmation_floor": opening_floor_p,
                        "opening_ceiling_price": opening_ceiling_p,
                        "acceleration_ratchet_trigger": accel_trigger_p,
                        "risk_budget": round(risk_budget, 2),
                        "expected_holding_days": 6,
                        "gtt_guidance": (
                            f"Buy at Open if Low_T (Rs.{opening_floor_p}) <= Open <= Ceiling (Rs.{opening_ceiling_p}). "
                            f"SL: Rs.{stop_p} (-1.0 ATR). Target: Rs.{target_p} (+3.0 ATR). "
                            f"Acceleration Ratchet armed at +2.0 ATR (Rs.{accel_trigger_p}): locks min +1.0 ATR and trails at 0.50 ATR."
                        ),
                    })
                    continue
                else:
                    tier4.append({
                        "symbol": sym,
                        "tier": "TIER_4_DORMANT",
                        "close": close_p,
                        "status_note": f"Qualified (prob={round(prob, 4)}), but single share price Rs.{close_p} exceeds cap.",
                    })
                    continue
            elif 0.460 <= prob < 0.500:
                tier3.append({
                    "symbol": sym,
                    "tier": "TIER_3_CONVICTION_RADAR",
                    "meta_prob": round(prob, 4),
                    "entry_price": close_p,
                    "atr14": round(atr14_val, 2),
                    "status_note": "Near-miss setup (0.460 <= prob < 0.500), pruned to preserve expectancy.",
                })
                continue

        # Check Tier 2: Advance "Close-to-Buy" Radar (1-2 Days Early Warning)
        # Decile 8-10 Leaders coiling within 1.0% of 20 EMA with cooling RSI3
        is_close_to_buy = (
            rank_rs >= 0.65
            and close_p > ema50_p
            and abs(dist_ema20) <= max(0.5 * norm_atr, 1.0)
            and 35.0 <= rsi3_val <= 55.0
        )

        if is_close_to_buy:
            tier2.append({
                "symbol": sym,
                "tier": "TIER_2_CLOSE_TO_BUY_RADAR",
                "dist_ema20_pct": round(dist_ema20, 2),
                "rsi3": round(rsi3_val, 2),
                "rank_rs_63": round(rank_rs, 4),
                "close": close_p,
                "atr14": round(atr14_val, 2),
                "status_note": "Coiling near 20 EMA with cooling RSI3. 1-2 days heads-up for dip trigger.",
            })
        else:
            tier4.append({
                "symbol": sym,
                "tier": "TIER_4_DORMANT",
                "close": close_p,
                "dist_ema20_pct": round(dist_ema20, 2),
            })

    tier1.sort(key=lambda x: x["meta_prob"], reverse=True)
    tier2.sort(key=lambda x: x["rank_rs_63"], reverse=True)
    tier3.sort(key=lambda x: x["meta_prob"], reverse=True)

    scan_result = {
        "scan_date": str(latest_date),
        "total_universe_scanned": len(latest_df),
        "market_realized_vol20": round(float(latest_vol20), 2),
        "vol_regime": latest_regime.lower(),
        "vol_scaler": latest_scaler,
        "tier1_actionable_buys": tier1,
        "tier2_close_to_buy_radar": tier2,
        "tier3_conviction_radar": tier3,
        "tier4_dormant": tier4,
        # Backward-compatibility aliases
        "tier2_conviction_radar": tier3,
        "tier3_coiling_watchlist": tier2,
    }

    return scan_result


def export_papertrade_dashboard(
    ledger: PortfolioLedger,
    scan_result: Dict[str, Any],
    output_dir: str = "data/static/api/v1",
    js_output_dir: str = "data/static/js",
) -> str:
    """Exports unified paper-trading portfolio state and conviction radar into static dashboard JSON and preloaded JS."""
    out_path = Path(output_dir)
    out_path.mkdir(parents=True, exist_ok=True)

    contract = {
        "timestamp": datetime.now().isoformat(),
        "scan_date": scan_result.get("scan_date", str(date.today())),
        "market_realized_vol20": scan_result.get("market_realized_vol20", 15.0),
        "vol_regime": scan_result.get("vol_regime", "normal"),
        "vol_scaler": scan_result.get("vol_scaler", 1.00),
        "portfolio": {
            "initial_capital": ledger.initial_capital,
            "cash": round(ledger.cash, 2),
            "total_equity": round(ledger.total_equity, 2),
            "active_position_count": len(ledger.open_positions),
            "max_tranches": ledger.num_tranches,
            "unrealized_pnl_rupees": round(
                sum(pos.get("unrealized_pnl", 0.0) for pos in ledger.open_positions.values()), 2
            ),
            "market_realized_vol20": scan_result.get("market_realized_vol20", 15.0),
            "vol_regime": scan_result.get("vol_regime", "normal"),
            "vol_scaler": scan_result.get("vol_scaler", 1.00),
        },
        "open_positions": list(ledger.open_positions.values()),
        "today_actionable_buys": scan_result.get("tier1_actionable_buys", []),
        "tier2_close_to_buy_radar": scan_result.get("tier2_close_to_buy_radar", []),
        "tier3_conviction_radar": scan_result.get("tier3_conviction_radar", []),
        "conviction_radar_near_misses": scan_result.get("tier3_conviction_radar", []),
        "coiling_watchlist": scan_result.get("tier2_close_to_buy_radar", []),
        "actionable_sells": scan_result.get("actionable_sells", []),
        "dormant_count": len(scan_result.get("tier4_dormant", [])),
    }

    target_file = out_path / "papertrade_status.json"
    with open(target_file, "w", encoding="utf-8") as f:
        json.dump(contract, f, indent=2)

    if js_output_dir:
        js_path = Path(js_output_dir)
        js_path.mkdir(parents=True, exist_ok=True)
        preloaded_file = js_path / "papertrade_preloaded.js"
        with open(preloaded_file, "w", encoding="utf-8") as f:
            f.write(f"window.__PAPERTRADE_STATUS__ = {json.dumps(contract, indent=2)};\n")

    scan_file = ledger.data_dir / "daily_scan.json"
    with open(scan_file, "w", encoding="utf-8") as f:
        json.dump(scan_result, f, indent=2)

    return str(target_file)


def run_full_daily_cycle(update_data: bool = True) -> Dict[str, Any]:
    """1-Command execution of the entire daily paper trading cycle."""
    print("=" * 75)
    print("  QTRADE BASELINE 7.2 DAILY PAPER TRADING & ADVANCE RADAR ENGINE")
    print("  Top 65 Liquid F&O Universe | 3-Slot Elastic Sizing | Acceleration Ratchet")
    print("=" * 75)

    # 1. Incremental Data Synchronization
    if update_data:
        print("\n[1/4] Checking official NSE archives for fresh sessions...")
        sync_res = update_fo_daily_bars_incrementally(
            bars_dir="data/parquet/fo_daily_bars",
            raw_dir="data/raw",
        )
        print(f"      Sync Status: {sync_res['message']}")
    else:
        print("\n[1/4] Skipping incremental download (--skip-update requested).")

    # 2. Load latest exchange market bars
    from src.data.pipeline import load_daily_bars_parquet
    bars_path = "data/parquet/fo_daily_bars"
    df = load_daily_bars_parquet(bars_path)
    latest_dt = df["date"].max()
    print(f"      Active Exchange Date: {latest_dt}")

    # 3. Portfolio Ledger & Open Positions Surveillance
    ledger = PortfolioLedger()
    print(f"\n[2/4] Paper Portfolio: Equity = Rs.{ledger.total_equity:,.2f} | Cash = Rs.{ledger.cash:,.2f} | Active Positions = {len(ledger.open_positions)}/3")

    actionable_sells = []
    if ledger.open_positions:
        print("\n" + "-" * 75)
        print("  [SURVEILLANCE] Evaluating Open Positions against Baseline 7.2 Exits")
        print("-" * 75)
        latest_bars_map = {}
        for row in df.filter(pl.col("date") == latest_dt).iter_rows(named=True):
            latest_bars_map[row["symbol"]] = row

        sells, updates = ledger.evaluate_active_positions(latest_bars_map)
        actionable_sells = sells

        for sym, pos in ledger.open_positions.items():
            r_tag = " [ACCELERATION RATCHET ARMED]" if pos.get("ratchet_active") else ""
            pnl_sign = "+" if pos.get("unrealized_pnl", 0) >= 0 else ""
            print(f"  * {sym}: {pos['shares']} shares @ Entry Rs.{pos['entry_price']:,.2f} | Close: Rs.{pos.get('current_price', pos['entry_price']):,.2f}")
            print(f"    P&L: {pnl_sign}Rs.{pos.get('unrealized_pnl', 0.0):,.2f} ({pos.get('unrealized_pnl_in_atr', 0.0):.2f} ATR) | Stop: Rs.{pos['current_stop_price']:,.2f}{r_tag} | Target (+3.0 ATR): Rs.{pos['target_price']:,.2f} | Day {pos.get('holding_days', 1)}/6")

        if actionable_sells:
            print("\n  " + "!" * 71)
            print("  [ACTIONABLE SELLS TRIGGERED FOR TOMORROW OPEN]")
            print("  " + "!" * 71)
            for s in actionable_sells:
                print(f"  * SELL {s['symbol']} x {s['shares']} shares -> {s['target_action']}")

    # 4. Conviction Scan & Advance Radar
    print(f"\n[3/4] Scanning Top 65 Liquid F&O Stocks on Baseline 7.2 Multi-Tier RS Engine...")
    scan_result = run_daily_conviction_scan(
        df=df,
        portfolio_equity=ledger.total_equity,
        active_position_count=len(ledger.open_positions),
        available_cash=ledger.cash,
    )
    scan_result["actionable_sells"] = actionable_sells
    print(f"      Regime: {scan_result['vol_regime'].upper()} (Vol20: {scan_result['market_realized_vol20']}%, Position Scaler: {scan_result['vol_scaler']}x)")

    # 5. Export Dashboard Contracts
    export_path = export_papertrade_dashboard(ledger, scan_result)
    print(f"\n[4/4] Exported Paper Cockpit State: {export_path}")

    # Display Terminal Output
    t1 = scan_result.get("tier1_actionable_buys", [])
    t2 = scan_result.get("tier2_close_to_buy_radar", [])
    t3 = scan_result.get("tier3_conviction_radar", [])

    print("\n" + "=" * 75)
    print(f"  [TIER 1] ACTIONABLE BUY ORDERS FOR TOMORROW OPEN (Count: {len(t1)})")
    print("=" * 75)
    if not t1:
        print("  No Tier 1 dip setups triggered today. Sizing capacity stays protected.")
    else:
        for item in t1:
            print(f"  * BUY {item['symbol']} | Conviction {item['meta_prob']:.4f} | Shares: {item['shares']} (~Rs.{item['invested_amount']:,.2f})")
            print(f"    GTT Bracket Guidance: {item['gtt_guidance']}")

    print("\n" + "=" * 75)
    print(f"  [TIER 2] ADVANCE RADAR: CLOSE TO BUY (1-2 Days Heads-Up) (Count: {len(t2)})")
    print("=" * 75)
    if not t2:
        print("  None.")
    else:
        for item in t2:
            print(f"  * {item['symbol']}: Close Rs.{item['close']:,.2f} | Dist 20 EMA: {item['dist_ema20_pct']:+.2f}% | RSI3: {item['rsi3']:.1f} | RS Rank: {item['rank_rs_63']:.2f}")
            print(f"    {item['status_note']}")

    print("\n" + "-" * 75)
    print(f"  [TIER 3] CONVICTION RADAR (Near-Miss 0.460 <= P < 0.500) (Count: {len(t3)})")
    print("-" * 75)
    if not t3:
        print("  None.")
    else:
        for item in t3:
            print(f"  * {item['symbol']}: Conviction {item['meta_prob']:.4f} | Close Rs.{item['entry_price']:,.2f} | {item['status_note']}")

    print("\n" + "=" * 75)
    print("  Offline Paper Cockpit: double-click file:///D:/Code/qtrade/data/static/papertrade.html")
    print("=" * 75)

    return scan_result


def main():
    import argparse
    parser = argparse.ArgumentParser(description="Qtrade Baseline 7.2 Paper Trading Scanner & Cockpit")
    parser.add_argument("--buy", type=str, help="1-Line Buy: open position for SYMBOL using today's scan")
    parser.add_argument("--close", type=str, help="1-Line Close: close open position for SYMBOL")
    parser.add_argument("--status", action="store_true", help="Display current portfolio holdings and balance")
    parser.add_argument("--skip-update", action="store_true", help="Skip incremental Bhavcopy check from NSE")
    args = parser.parse_args()

    ledger = PortfolioLedger()

    if args.buy:
        ledger.execute_cli_buy(args.buy)
        return
    elif args.close:
        ledger.execute_cli_close(args.close)
        return
    elif args.status:
        print("=" * 60)
        print("  QTRADE PAPER-TRADING PORTFOLIO STATUS")
        print("=" * 60)
        print(f"  Total Portfolio Equity: Rs.{ledger.total_equity:,.2f}")
        print(f"  Uninvested Cash:        Rs.{ledger.cash:,.2f}")
        print(f"  Active Positions:       {len(ledger.open_positions)} / 3")
        print("-" * 60)
        if not ledger.open_positions:
            print("  No active positions. 100% capital safe in cash.")
        for sym, p in ledger.open_positions.items():
            r_tag = " [ACCELERATION RATCHET ARMED]" if p.get("ratchet_active") else ""
            print(f"  * {sym}: {p['shares']} shares @ Rs.{p['entry_price']:,.2f} | Current: Rs.{p.get('current_price', p['entry_price']):,.2f}")
            print(f"    Stop: Rs.{p['current_stop_price']:,.2f}{r_tag} | Target (+3.0 ATR): Rs.{p['target_price']:,.2f} | Day {p.get('holding_days', 1)}/6")
        print("=" * 60)
        return

    run_full_daily_cycle(update_data=not args.skip_update)


if __name__ == "__main__":
    main()
