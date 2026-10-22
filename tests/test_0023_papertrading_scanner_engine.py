# tests/test_0023_papertrading_scanner_engine.py
# Kailash Nadh Radical Simplicity & Frozen Test Suite for Milestone 0023 (Paper Trading Engine)

import json
from pathlib import Path
from datetime import date
import polars as pl
import pytest

from src.data.universe import (
    get_megacap29_symbols,
    NSE_FO_UNIVERSE_SYMBOLS,
)
from src.data.pipeline import load_daily_bars_parquet
from src.execution.portfolio_ledger import PortfolioLedger
from src.execution.intraday_sentinel import evaluate_position_barriers
from src.execution.daily_scanner import (
    update_daily_session_data,
    run_daily_conviction_scan,
    export_papertrade_dashboard,
)


def test_scenario_1_daily_eod_ingestion_and_29_stock_universe_invariant():
    """Scenario 1: Verifies exactly 29 mega-cap blue chips processed with non-null indicators."""
    df_raw = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    df_processed = update_daily_session_data(df_raw)

    processed_syms = sorted(df_processed["symbol"].unique().to_list())
    expected_syms = sorted(get_megacap29_symbols())

    # 1. Strict 29-stock universe invariant
    assert len(processed_syms) == 29, f"Processed {len(processed_syms)} symbols instead of 29"
    assert processed_syms == expected_syms, "Symbols do not match 29 mega-cap blue-chip standard"

    # 2. Strict F&O Permitted Linkage
    all_fo_set = set(NSE_FO_UNIVERSE_SYMBOLS)
    for sym in processed_syms:
        assert sym in all_fo_set, f"Symbol {sym} is not in official NSE F&O permitted universe"

    # 3. Rolling indicator computation and non-null integrity
    latest_date = df_processed["date"].max()
    latest_bars = df_processed.filter(pl.col("date") == latest_date)

    required_cols = ["atr14", "ema20", "sma20", "rsi3", "delivery_ratio", "rank_rs_63", "dist_ema20_pct"]
    for col in required_cols:
        assert col in df_processed.columns, f"Missing required indicator column {col}"
        null_count = latest_bars[col].null_count()
        nan_count = latest_bars[col].is_nan().sum()
        assert null_count == 0, f"Found {null_count} nulls in {col} on latest date"
        assert nan_count == 0, f"Found {nan_count} NaNs in {col} on latest date"


def test_scenario_2_multi_stage_conviction_radar_categorization():
    """Scenario 2: Verifies 4-tier conviction radar categorization and exact sizing parameters."""
    df_raw = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    df_processed = update_daily_session_data(df_raw)

    portfolio_equity = 500000.0
    scan_results = run_daily_conviction_scan(df_processed, portfolio_equity=portfolio_equity)

    tier1 = scan_results["tier1_actionable_buys"]
    tier2 = scan_results["tier2_conviction_radar"]
    tier3 = scan_results["tier3_coiling_watchlist"]
    tier4 = scan_results["tier4_dormant"]

    total_categorized = len(tier1) + len(tier2) + len(tier3) + len(tier4)
    assert 28 <= total_categorized <= 29, f"Total categorized stocks {total_categorized} not in [28, 29]"

    # Ensure no duplicates across tiers
    all_categorized = [s["symbol"] for s in tier1] + [s["symbol"] for s in tier2] + [s["symbol"] for s in tier3] + [s["symbol"] for s in tier4]
    assert len(set(all_categorized)) == total_categorized, "Duplicate symbols found across radar tiers"

    # Verify Tier 1 mathematical sizing invariants
    for buy in tier1:
        assert buy["meta_prob"] >= 0.575, f"Tier 1 setup {buy['symbol']} prob {buy['meta_prob']} < 0.575"
        cost = buy["shares"] * buy["entry_price"]
        max_allowed_cost = portfolio_equity * 0.50
        assert cost <= max_allowed_cost + 500.0, f"Cost {cost} exceeded 50% equity cap {max_allowed_cost}"
        assert buy["target_price"] > buy["entry_price"], "Target price must be above entry"
        assert buy["initial_stop_price"] < buy["entry_price"], "Stop price must be below entry"
        # Verify 2.50 ATR target and 1.00 ATR stop
        expected_target = buy["entry_price"] + (2.50 * buy["atr14"])
        expected_stop = buy["entry_price"] - (1.00 * buy["atr14"])
        assert abs(buy["target_price"] - expected_target) < 1.0
        assert abs(buy["initial_stop_price"] - expected_stop) < 1.0

    # Verify Tier 2 conviction bounds (Baseline 3.4 Fallback)
    for setup in tier2:
        assert 0.550 <= setup["meta_prob"] < 0.575, f"Tier 2 setup {setup['symbol']} prob {setup['meta_prob']} not in [0.55, 0.575)"


def test_scenario_3_intraday_barrier_sentinel_lifecycle():
    """Scenario 3: Verifies sentinel detects Ratchet (+1.0 ATR), Target (+2.5 ATR), Stop (-1.0 ATR), and Time (Day 6)."""
    entry_price = 1000.0
    atr14 = 20.0
    initial_stop = 980.0
    target_price = 1050.0

    position = {
        "symbol": "TEST_SYM",
        "entry_date": "2026-10-15",
        "entry_price": entry_price,
        "shares": 100,
        "atr14": atr14,
        "initial_stop_price": initial_stop,
        "current_stop_price": initial_stop,
        "target_price": target_price,
        "ratchet_active": False,
        "holding_days": 1,
    }

    # Subcase A: High reaches +1.0 ATR (₹1020.0) -> Ratchet triggered
    bar_ratchet = {"high": 1022.0, "low": 995.0, "close": 1015.0}
    action_a = evaluate_position_barriers(position, bar_ratchet, current_holding_days=2)
    assert action_a["event"] == "RATCHET_TRIGGERED"
    assert abs(action_a["new_stop_price"] - round(entry_price * 1.0050, 2)) < 1e-4  # ₹1005.0 breakeven floor

    # Update position with active ratchet
    position["ratchet_active"] = True
    position["current_stop_price"] = action_a["new_stop_price"]

    # Subcase B: High reaches +2.50 ATR (₹1050.0) -> Target hit
    bar_target = {"high": 1052.0, "low": 1010.0, "close": 1048.0}
    action_b = evaluate_position_barriers(position, bar_target, current_holding_days=3)
    assert action_b["event"] == "TARGET_EXIT"
    assert action_b["exit_price"] == target_price
    assert action_b["outcome_label"] == 1

    # Subcase C: Low breaches Stop (ratcheted stop at ₹1005.0) -> Stop breach
    bar_stop = {"high": 1010.0, "low": 1000.0, "close": 1002.0}
    action_c = evaluate_position_barriers(position, bar_stop, current_holding_days=4)
    assert action_c["event"] == "STOP_EXIT"
    assert action_c["exit_price"] == position["current_stop_price"]

    # Subcase D: Day 6 close reached without barrier touch -> Time exit
    position_unhit = dict(position)
    bar_normal = {"high": 1030.0, "low": 1010.0, "close": 1025.0}
    action_d = evaluate_position_barriers(position_unhit, bar_normal, current_holding_days=6)
    assert action_d["event"] == "TIME_HORIZON_EXIT"
    assert action_d["exit_price"] == bar_normal["close"]


def test_scenario_4_flat_file_portfolio_ledger_and_friction(tmp_path):
    """Scenario 4: Verifies cash accounting, 2-tranche concurrency bound, and friction deduction."""
    data_dir = tmp_path / "papertrade"
    ledger = PortfolioLedger(data_dir=str(data_dir), initial_capital=500000.0)

    assert ledger.cash == 500000.0
    assert ledger.total_equity == 500000.0
    assert len(ledger.open_positions) == 0

    # 1. Open Position 1 (HDFCBANK)
    pos1 = ledger.open_position(
        symbol="HDFCBANK",
        entry_price=1500.0,
        shares=150,  # ₹2,25,000 (45% equity, within 50% cap)
        atr14=25.0,
        entry_date="2026-10-20",
    )
    assert pos1 is not None
    assert "HDFCBANK" in ledger.open_positions
    assert ledger.cash < 500000.0 - 225000.0  # Cost + friction deducted
    assert len(ledger.open_positions) == 1

    # 2. Open Position 2 (TCS)
    pos2 = ledger.open_position(
        symbol="TCS",
        entry_price=3000.0,
        shares=75,  # ₹2,25,000 (within remaining cash and 50% cap)
        atr14=50.0,
        entry_date="2026-10-20",
    )
    assert pos2 is not None
    assert "TCS" in ledger.open_positions
    assert len(ledger.open_positions) == 2

    # 3. Concurrency Bound: Attempt to open 3rd position (RELIANCE) -> Must be rejected
    pos3 = ledger.open_position(
        symbol="RELIANCE",
        entry_price=2400.0,
        shares=50,
        atr14=40.0,
        entry_date="2026-10-20",
    )
    assert pos3 is None, "Should reject 3rd concurrent position (max 2 tranches allowed)"
    assert len(ledger.open_positions) == 2

    # 4. Close Position 1 at Target (₹1562.50 = +2.50 ATR)
    closed = ledger.close_position(
        symbol="HDFCBANK",
        exit_price=1562.50,
        exit_date="2026-10-22",
        reason="TARGET_EXIT",
    )
    assert closed is not None
    assert "HDFCBANK" not in ledger.open_positions
    assert len(ledger.open_positions) == 1
    assert closed["gross_gain"] > 0
    assert closed["net_pnl"] > 0
    assert closed["net_pnl_in_atr"] > 2.0
    assert closed["total_friction"] > 0

    # 5. Verify persistence on disk
    portfolio_file = data_dir / "portfolio.json"
    trades_file = data_dir / "trades.json"
    assert portfolio_file.exists()
    assert trades_file.exists()

    with open(trades_file, "r", encoding="utf-8") as f:
        trades = json.load(f)
    assert len(trades) == 1
    assert trades[0]["symbol"] == "HDFCBANK"


def test_scenario_5_dashboard_production_contract_and_zero_placeholder(tmp_path):
    """Scenario 5: Kailash Nadh Ground-Truth Law - Verifies clean dashboard JSON contracts."""
    data_dir = tmp_path / "papertrade"
    static_api_dir = tmp_path / "static_api"
    static_api_dir.mkdir(parents=True, exist_ok=True)

    ledger = PortfolioLedger(data_dir=str(data_dir), initial_capital=500000.0)
    
    # Fake a scan result
    scan_result = {
        "scan_date": "2026-10-22",
        "tier1_actionable_buys": [{
            "symbol": "INFY", "meta_prob": 0.65, "entry_price": 1500.0,
            "shares": 140, "atr14": 25.0, "target_price": 1562.5, "initial_stop_price": 1475.0,
        }],
        "tier2_conviction_radar": [{
            "symbol": "HDFCBANK", "meta_prob": 0.56, "entry_price": 1520.0, "atr14": 22.0,
        }],
        "tier3_coiling_watchlist": [{
            "symbol": "TATAMOTORS", "dist_ema20_pct": 0.35, "rsi3": 38.0, "rank_rs_63": 0.72,
        }],
        "tier4_dormant": [{"symbol": "TCS"}],
    }

    out_file = export_papertrade_dashboard(ledger, scan_result, output_dir=str(static_api_dir))

    assert Path(out_file).exists(), f"Dashboard contract {out_file} missing"

    with open(out_file, "r", encoding="utf-8") as f:
        contract = json.load(f)

    # Required top-level keys
    assert "portfolio" in contract
    assert "open_positions" in contract
    assert "today_actionable_buys" in contract
    assert "conviction_radar_near_misses" in contract
    assert "coiling_watchlist" in contract

    # Anti-placeholder verification
    text = Path(out_file).read_text(encoding="utf-8")
    assert "NaN" not in text, "Found NaN in papertrade dashboard contract"
    assert "undefined" not in text, "Found undefined in papertrade dashboard contract"
