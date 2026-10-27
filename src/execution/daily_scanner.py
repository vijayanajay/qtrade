# src/execution/daily_scanner.py
# Kailash Nadh Radical Simplicity & 4-Tier Conviction Radar Engine
# Ingests daily bars, scores 29 mega-cap blue chips with frozen LightGBM meta-model, and serializes paper dashboard state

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

from src.data.universe import get_megacap29_symbols, get_nifty50_fo_symbols
from src.engine.portfolio import compute_afml_bet_size
from src.engine.benchmark_runner import get_or_train_pullback_meta_model
from src.engine.signals import compute_cross_sectional_rs
from src.engine.regime import compute_nifty_regime_features
from src.execution.portfolio_ledger import PortfolioLedger


def update_daily_session_data(df: pl.DataFrame) -> pl.DataFrame:
    """Filters strictly to the official Top 65 liquid F&O equities and computes all rolling indicators."""
    from src.data.universe import get_top65_liquid_fo_symbols
    top65_syms = set(get_top65_liquid_fo_symbols())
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
) -> Dict[str, Any]:
    """Scores candidate setups on the latest session using the frozen LightGBM meta-model.
    
    Applies Baseline 6.1 Volatility-Regime Position Scaling (Calm: 1.25x, Normal: 1.00x, Turbulent: 0.70x).
    Categorizes the Top 65 liquid F&O universe into 4 clean tiers:
    - Tier 1: Actionable Buys (Tier 1A Sleeve A Swing Core + Tier 1B Sleeve B Tactical Quick Exit)
    - Tier 2: Conviction Radar (Near-miss 0.460 <= prob < 0.480)
    - Tier 3: Coiling Watchlist (pre-signal consolidation near 20 EMA)
    - Tier 4: Dormant (no setup)
    """
    from src.engine.dual_sleeve_runner import compute_benchmark_realized_volatility
    df = update_daily_session_data(df)
    meta_model = get_or_train_pullback_meta_model(df)

    latest_date = df["date"].max()
    latest_df = df.filter(pl.col("date") == latest_date)

    # Compute trailing realized volatility of benchmark proxy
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

    tier1: List[Dict[str, Any]] = []
    tier1a: List[Dict[str, Any]] = []
    tier1b: List[Dict[str, Any]] = []
    tier2: List[Dict[str, Any]] = []
    tier3: List[Dict[str, Any]] = []
    tier4: List[Dict[str, Any]] = []

    for row in latest_df.iter_rows(named=True):
        sym = row["symbol"]
        close_p = float(row["close"])
        ema20_p = float(row["ema20"])
        rsi3_val = float(row["rsi3"])
        deliv_ratio = float(row["delivery_ratio"])
        range_pos = float(row["range_pos"])
        atr14_val = float(row["atr14"])
        dist_ema20 = float(row["dist_ema20_pct"])
        rank_rs = float(row.get("rank_rs_63", 0.50))
        norm_atr = float(row.get("norm_atr_pct", 2.0))

        # Primary Dip Absorption Condition (Baseline 7.2 Multi-Tier RS Leader Dip)
        # Tier 1 (Super-Leaders RS >= 0.80): RSI3 <= 48.0, deliv >= 1.08
        # Tier 2 (Leaders RS >= 0.65): RSI3 <= 44.0, deliv >= 1.10
        # Tier 3 (Broad): RSI3 <= 40.0, deliv >= 1.10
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

            low_p = float(row.get("low", close_p))
            if prob >= 0.500:
                # Setup qualifies for High-Conviction Actionable Execution (P >= 0.500)
                from src.engine.dual_sleeve_runner import compute_convex_conviction_scalar
                m = compute_convex_conviction_scalar(prob)

                # Sleeve A Swing Core candidate sizing (32.5% equity cap, 1.65% base risk)
                base_risk = 0.0165 * latest_scaler
                risk_budget = portfolio_equity * base_risk * (1.0 + m)
                shares = int(risk_budget // (1.00 * atr14_val)) if atr14_val > 0 else 1

                max_cost = portfolio_equity * 0.325 * latest_scaler
                if shares * close_p > max_cost:
                    shares = int(max_cost // close_p)

                if shares > 0:
                    target_p = round(close_p + (3.00 * atr14_val), 2)
                    stop_p = round(close_p - (1.00 * atr14_val), 2)
                    opening_ceiling_p = round(close_p + (0.60 * atr14_val), 2)

                    tier1.append({
                        "symbol": sym,
                        "close_p": close_p,
                        "low_p": low_p,
                        "atr14_val": atr14_val,
                        "meta_prob": prob,
                        "shares": shares,
                        "invested_amount": round(shares * close_p, 2),
                        "target_price": target_p,
                        "initial_stop_price": stop_p,
                        "opening_ceiling_price": opening_ceiling_p,
                        "risk_budget": round(risk_budget, 2),
                    })
                    continue
                else:
                    tier4.append({
                        "symbol": sym,
                        "tier": "TIER_4_DORMANT",
                        "close": close_p,
                        "dist_ema20_pct": round(dist_ema20, 2),
                        "status_note": f"Setup qualified (prob={round(prob, 4)}), but single share price Rs.{close_p} exceeds equity cap.",
                    })
                    continue
            elif 0.460 <= prob < 0.500:
                # Tier 2: Conviction Radar Near-Miss (sub-0.50 setups are pruned from actionable execution by Council mandate)
                tier2.append({
                    "symbol": sym,
                    "tier": "TIER_2_CONVICTION_RADAR",
                    "meta_prob": round(prob, 4),
                    "entry_price": close_p,
                    "atr14": round(atr14_val, 2),
                    "status_note": "Near-miss setup (0.460 <= prob < 0.500), pruned from actionable buys to preserve expectancy.",
                })
                continue

        # Check Tier 3: Coiling Watchlist (Pre-Signal Coiling)
        # Stock within 0.5 ATR of 20 EMA with compressed 3-day RSI and strong relative strength
        is_coiling = (
            abs(dist_ema20) <= max(0.5 * norm_atr, 1.5)
            and rsi3_val <= 42.0
            and rank_rs >= 0.60
        )

        if is_coiling:
            tier3.append({
                "symbol": sym,
                "tier": "TIER_3_COILING_WATCHLIST",
                "dist_ema20_pct": round(dist_ema20, 2),
                "rsi3": round(rsi3_val, 2),
                "rank_rs_63": round(rank_rs, 4),
                "close": close_p,
                "atr14": round(atr14_val, 2),
                "status_note": "Coiling near 20 EMA support with compressed RSI3. Watch for bounce trigger.",
            })
        else:
            tier4.append({
                "symbol": sym,
                "tier": "TIER_4_DORMANT",
                "close": close_p,
                "dist_ema20_pct": round(dist_ema20, 2),
            })

    # Sort actionable candidates by conviction descending
    tier1.sort(key=lambda x: x["meta_prob"], reverse=True)
    all_actionable = []

    # Assign top 4 candidates to Sleeve A (Swing Core) and overflow candidates to Sleeve B (Tactical Quick Exit)
    for idx, c in enumerate(tier1):
        sym = c["symbol"]
        close_p = c["close_p"]
        low_p = c["low_p"]
        atr14_val = c["atr14_val"]
        prob = c["meta_prob"]

        if idx < 4:
            # Primary Sleeve A Swing Core
            item = {
                "symbol": sym,
                "sleeve": "sleeve_a_swing",
                "tier": "TIER_1A_SLEEVE_A_SWING",
                "meta_prob": round(prob, 4),
                "entry_price": close_p,
                "opening_confirmation_floor": round(low_p, 2),
                "opening_ceiling_price": c.get("opening_ceiling_price", round(close_p + 0.60 * atr14_val, 2)),
                "shares": c["shares"],
                "invested_amount": c["invested_amount"],
                "atr14": round(atr14_val, 2),
                "target_price": c["target_price"],
                "initial_stop_price": c["initial_stop_price"],
                "risk_budget": c["risk_budget"],
                "expected_holding_days": 6,
                "gtt_guidance": f"Buy at Open if Low_T (Rs.{round(low_p, 2)}) <= Open <= Ceiling (Rs.{c.get('opening_ceiling_price', round(close_p + 0.60 * atr14_val, 2))}). Place GTT/SL order at Rs.{c['initial_stop_price']} immediately upon entry. Breakeven ratchet armed at +1.00 ATR (Rs.{round(close_p + atr14_val, 2)}); Dynamic trailing profit lock (Highest High - 0.50 ATR) armed at +1.50 ATR (Rs.{round(close_p + 1.50 * atr14_val, 2)}). Target (+3.00 ATR): Rs.{c['target_price']}.",
            }
            tier1a.append(item)
            all_actionable.append(item)
        elif idx < 7:
            # Sleeve B Tactical Quick Exit (High-Conviction Overflow)
            base_risk_b = 0.010 * latest_scaler
            risk_budget_b = portfolio_equity * base_risk_b
            shares_b = int(risk_budget_b // (0.80 * atr14_val)) if atr14_val > 0 else 1
            max_cost_b = portfolio_equity * 0.18 * latest_scaler
            if shares_b * close_p > max_cost_b:
                shares_b = int(max_cost_b // close_p)

            target_b = round(close_p + (1.75 * atr14_val), 2)
            stop_b = round(close_p - (0.80 * atr14_val), 2)
            opening_ceiling_b = round(close_p + (0.60 * atr14_val), 2)

            item = {
                "symbol": sym,
                "sleeve": "sleeve_b_tactical",
                "tier": "TIER_1B_SLEEVE_B_TACTICAL",
                "meta_prob": round(prob, 4),
                "entry_price": close_p,
                "opening_confirmation_floor": round(low_p, 2),
                "opening_ceiling_price": opening_ceiling_b,
                "shares": shares_b,
                "invested_amount": round(shares_b * close_p, 2),
                "atr14": round(atr14_val, 2),
                "target_price": target_b,
                "initial_stop_price": stop_b,
                "risk_budget": round(risk_budget_b, 2),
                "expected_holding_days": 3,
                "gtt_guidance": f"Buy at Open if Low_T (Rs.{round(low_p, 2)}) <= Open <= Ceiling (Rs.{opening_ceiling_b}). Place GTT/SL order at Rs.{stop_b} immediately upon entry. Tactical exit horizon is 3 days.",
            }
            tier1b.append(item)
            all_actionable.append(item)

    tier1 = all_actionable
    tier2.sort(key=lambda x: x["meta_prob"], reverse=True)

    scan_result = {
        "scan_date": str(latest_date),
        "total_universe_scanned": len(latest_df),
        "market_realized_vol20": round(float(latest_vol20), 2),
        "vol_regime": latest_regime.lower(),
        "vol_scaler": latest_scaler,
        "tier1_actionable_buys": tier1,
        "tier1a_sleeve_a_swing": tier1a,
        "tier1b_sleeve_b_tactical": tier1b,
        "tier2_conviction_radar": tier2,
        "tier3_coiling_watchlist": tier3,
        "tier4_dormant": tier4,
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
        "conviction_radar_near_misses": scan_result.get("tier2_conviction_radar", []),
        "coiling_watchlist": scan_result.get("tier3_coiling_watchlist", []),
        "dormant_count": len(scan_result.get("tier4_dormant", [])),
    }

    target_file = out_path / "papertrade_status.json"
    with open(target_file, "w", encoding="utf-8") as f:
        json.dump(contract, f, indent=2)

    # Preloaded JS for native zero-server file:/// execution
    if js_output_dir:
        js_path = Path(js_output_dir)
        js_path.mkdir(parents=True, exist_ok=True)
        preloaded_file = js_path / "papertrade_preloaded.js"
        with open(preloaded_file, "w", encoding="utf-8") as f:
            f.write(f"window.__PAPERTRADE_STATUS__ = {json.dumps(contract, indent=2)};\n")

    # Also persist to data/papertrade/daily_scan.json
    scan_file = ledger.data_dir / "daily_scan.json"
    with open(scan_file, "w", encoding="utf-8") as f:
        json.dump(scan_result, f, indent=2)

    return str(target_file)


def main():
    import argparse
    parser = argparse.ArgumentParser(description="Qtrade Baseline 6.2 Dynamic Trailing Profit Lock Daily Scanner & Cockpit")
    parser.add_argument("--buy", type=str, help="1-Line Buy: open position for SYMBOL using today's scan")
    parser.add_argument("--close", type=str, help="1-Line Close: close open position for SYMBOL")
    parser.add_argument("--watch", action="store_true", help="Keep running sentinel daemon in 15m loop during market hours")
    parser.add_argument("--interval", type=int, default=900, help="Sentinel polling interval in seconds (default: 900 = 15m)")
    args = parser.parse_args()

    ledger = PortfolioLedger()

    # 1. 1-Line Trade Execution Actions
    if args.buy:
        ledger.execute_cli_buy(args.buy)
        from src.execution.intraday_sentinel import run_sentinel_cycle
        run_sentinel_cycle(ledger)
        print("\n  Dashboard updated: file:///D:/Code/qtrade/data/static/papertrade.html")
        return
    elif args.close:
        ledger.execute_cli_close(args.close)
        from src.execution.intraday_sentinel import run_sentinel_cycle
        run_sentinel_cycle(ledger)
        print("\n  Dashboard updated: file:///D:/Code/qtrade/data/static/papertrade.html")
        return

    print("=" * 70)
    print("  QTRADE BASELINE 6.5 OPENING GAP ENVELOPE & ASYMMETRIC TARGET SCANNER")
    print("  Top 65 Liquid F&O Universe | Sleeve A (6d Swing) + Sleeve B (3d Quick)")
    print("=" * 70)

    # 2. Load latest ground-truth daily market bars (official NSE Bhavcopy)
    from src.data.pipeline import load_daily_bars_parquet
    bars_path = "data/parquet/fo_daily_bars"
    print(f"\n[1/4] Loading real exchange market bars from {bars_path}...")
    df = load_daily_bars_parquet(bars_path)

    # 3. Initialize Portfolio Ledger
    print(f"[2/4] Paper Portfolio Loaded: Equity = Rs.{ledger.total_equity:,.2f} | Cash = Rs.{ledger.cash:,.2f} | Open Positions = {len(ledger.open_positions)}/7")

    # 4. Run Conviction Scan
    print(f"[3/4] Evaluating Top 65 Liquid F&O Stocks against Baseline 6.1 Volatility-Regime Scaling Engine...")
    scan_result = run_daily_conviction_scan(df, portfolio_equity=ledger.total_equity)
    print(f"      Active Volatility Regime: {scan_result['vol_regime'].upper()} (Realized Vol: {scan_result['market_realized_vol20']}%, Position Scaler: {scan_result['vol_scaler']}x)")

    # 5. Export Dashboard Contracts (JSON + Preloaded JS)
    export_path = export_papertrade_dashboard(ledger, scan_result)
    print(f"[4/4] Exported Cockpit State to: {export_path}")

    # 6. Live Sentinel Surveillance Check for Active Positions
    if ledger.open_positions:
        print("\n" + "-" * 70)
        print("  [LIVE SURVEILLANCE] Active Positions Detected in Portfolio")
        print("-" * 70)
        from src.execution.intraday_sentinel import run_sentinel_cycle, start_sentinel_daemon
        sentinel_res = run_sentinel_cycle(ledger)
        for ev in sentinel_res.get("events", []):
            ratchet_tag = " [RATCHET ARMED]" if ev.get("ratchet") else ""
            pnl_sign = "+" if ev.get("unrealized_pnl", 0) >= 0 else ""
            print(f"  * {ev['symbol']}: LTP Rs.{ev['ltp']:,.2f} | P&L: {pnl_sign}Rs.{ev['unrealized_pnl']:,.2f} | Stop: Rs.{ev['stop']:,.2f}{ratchet_tag} | Target: Rs.{ev['target']:,.2f}")
        
        if args.watch:
            print("\n[Watch Mode] Entering persistent 15-minute sentinel surveillance loop...")
            start_sentinel_daemon(poll_interval_sec=args.interval)
            return

    # 7. Display Formatted Radar Output
    t1a = scan_result.get("tier1a_sleeve_a_swing", [])
    t1b = scan_result.get("tier1b_sleeve_b_tactical", [])
    t2 = scan_result["tier2_conviction_radar"]
    t3 = scan_result["tier3_coiling_watchlist"]
    t4 = scan_result["tier4_dormant"]

    print("\n" + "=" * 70)
    print(f"  TIER 1A: SLEEVE A SWING PULLBACK CORE (P >= 0.510, 6d Horizon) - Count: {len(t1a)}")
    print("=" * 70)
    if not t1a:
        print("  No Tier 1A swing setups triggered today. Sizing capacity stays protected.")
    for item in t1a:
        print(f"  * {item['symbol']}: Conviction {item['meta_prob']:.4f} | Entry ~Rs.{item['entry_price']} | Shares: {item['shares']} (Rs.{item['invested_amount']:,.2f})")
        print(f"    Target: Rs.{item['target_price']} (+3.00 ATR) | Initial Stop: Rs.{item['initial_stop_price']} (-1.0 ATR) | 6-Day Horizon")
        print(f"    GTT Guidance: {item['gtt_guidance']}")

    print("\n" + "=" * 70)
    print(f"  TIER 1B: SLEEVE B TACTICAL QUICK EXIT (0.495 <= P < 0.510, 3d Horizon) - Count: {len(t1b)}")
    print("=" * 70)
    if not t1b:
        print("  No Tier 1B tactical setups triggered today.")
    for item in t1b:
        print(f"  * {item['symbol']}: Conviction {item['meta_prob']:.4f} | Entry ~Rs.{item['entry_price']} | Shares: {item['shares']} (Rs.{item['invested_amount']:,.2f})")
        print(f"    Target: Rs.{item['target_price']} (+1.75 ATR) | Initial Stop: Rs.{item['initial_stop_price']} (-0.80 ATR) | 3-Day Horizon")
        print(f"    GTT Guidance: {item['gtt_guidance']}")

    print("\n" + "-" * 70)
    print(f"  TIER 2: CONVICTION RADAR (Near-Miss 0.480 <= P < 0.495) - Count: {len(t2)}")
    print("-" * 70)
    if not t2:
        print("  None.")
    for item in t2:
        print(f"  * {item['symbol']}: Conviction {item['meta_prob']:.4f} | Close Rs.{item['entry_price']} | {item['status_note']}")

    print("\n" + "-" * 70)
    print(f"  TIER 3: COILING WATCHLIST (Pre-Signal 20 EMA Coiling) - Count: {len(t3)}")
    print("-" * 70)
    if not t3:
        print("  None.")
    for item in t3:
        print(f"  * {item['symbol']}: Close Rs.{item['close']} | Dist EMA20: {item['dist_ema20_pct']}% | RSI3: {item['rsi3']} | RS63 Rank: {item['rank_rs_63']}")

    print("\n" + "-" * 70)
    print(f"  TIER 4: DORMANT / INELIGIBLE - Count: {len(t4)} stocks")
    print("-" * 70)
    total_eval = len(t1a) + len(t1b) + len(t2) + len(t3) + len(t4)
    print(f"  Partition Check: {total_eval} universe stocks evaluated.")
    print("=" * 70)
    print("  Offline Paper Cockpit: double-click file:///D:/Code/qtrade/data/static/papertrade.html")
    print("  Historical Research:   double-click file:///D:/Code/qtrade/data/static/index.html")
    print("=" * 70)


if __name__ == "__main__":
    main()

