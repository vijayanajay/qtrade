# tests/test_0041_papertrade_catchup_and_audit.py
# Frozen Test Implementation: Milestone 0041 (Catch-Up Replay, Auto-Order Execution & Candidate Audit)
# Reflects specs/tests/0041-papertrade-catchup-replay-and-audit.md

import pytest
import datetime
from pathlib import Path
import polars as pl
import json

from src.execution.portfolio_ledger import PortfolioLedger
from src.execution.daily_scanner import (
    run_daily_conviction_scan,
    update_daily_session_data,
    export_papertrade_dashboard,
    run_catchup_replay,
    evaluate_candidate_disqualifications,
)


def test_scenario_1_automated_pending_order_queue_and_gtt_opening_fill(tmp_path):
    """Scenario 1: Automated Pending Order Queue & GTT Opening Fill (Dr. Ernest P. Chan Lens)."""
    ledger = PortfolioLedger(data_dir=str(tmp_path), initial_capital=500000.0, num_tranches=3)
    assert ledger.cash == 500000.0

    # Queue an actionable buy order generated on 2026-11-09
    pending_order = {
        "symbol": "INDUSTOWER",
        "scan_date": "2026-11-09",
        "target_open_date": "2026-11-11",
        "shares": 716,
        "entry_price": 383.55,
        "atr14": 10.26,
        "opening_floor": 377.10,
        "opening_ceiling": 389.71,
        "initial_stop": 373.29,
        "target_price": 414.33,
    }
    ledger.queue_pending_order(pending_order)
    assert len(ledger.get_pending_orders()) == 1

    # Simulate 2026-11-11 morning open where INDUSTOWER opens at 387.90 (within bracket)
    opening_bars = {
        "INDUSTOWER": {
            "open": 387.90,
            "date": "2026-11-11",
        }
    }
    executed_fills, expired_orders = ledger.execute_pending_orders_at_open(
        opening_bars=opening_bars,
        current_date="2026-11-11",
    )

    assert len(executed_fills) == 1
    assert len(expired_orders) == 0
    assert executed_fills[0]["symbol"] == "INDUSTOWER"
    assert executed_fills[0]["fill_price"] == 387.90

    # Verify ledger state
    assert "INDUSTOWER" in ledger.open_positions
    pos = ledger.open_positions["INDUSTOWER"]
    assert pos["shares"] == 716
    assert pos["entry_price"] == 387.90
    assert pos["initial_stop_price"] == round(387.90 - 1.00 * 10.26, 2)  # 377.64
    assert pos["target_price"] == round(387.90 + 3.00 * 10.26, 2)        # 418.68
    assert ledger.cash < 500000.0 - 277000.0  # Cash correctly deducted
    assert len(ledger.get_pending_orders()) == 0  # Queue cleared


def test_scenario_2_gtt_envelope_rejection_on_adverse_gap(tmp_path):
    """Scenario 2: GTT Envelope Rejection on Adverse Opening Gap (Euan Sinclair Lens)."""
    ledger = PortfolioLedger(data_dir=str(tmp_path), initial_capital=500000.0, num_tranches=3)

    pending_order = {
        "symbol": "RELIANCE",
        "scan_date": "2026-11-09",
        "target_open_date": "2026-11-11",
        "shares": 100,
        "entry_price": 2500.0,
        "atr14": 50.0,
        "opening_floor": 2470.0,
        "opening_ceiling": 2530.0,
        "initial_stop": 2450.0,
        "target_price": 2650.0,
    }
    ledger.queue_pending_order(pending_order)

    # RELIANCE gaps up to 2545.0 (> 2530.0 Ceiling)
    opening_bars = {
        "RELIANCE": {
            "open": 2545.0,
            "date": "2026-11-11",
        }
    }
    executed_fills, expired_orders = ledger.execute_pending_orders_at_open(
        opening_bars=opening_bars,
        current_date="2026-11-11",
    )

    assert len(executed_fills) == 0
    assert len(expired_orders) == 1
    assert expired_orders[0]["symbol"] == "RELIANCE"
    assert expired_orders[0]["reason"] == "EXPIRED_GAP_UP"
    assert "RELIANCE" not in ledger.open_positions
    assert ledger.cash == 500000.0  # Cash 100% preserved
    assert len(ledger.get_pending_orders()) == 0


def test_scenario_3_candidate_rejection_audit_falling_knife():
    """Scenario 3: Candidate Rejection & Near-Miss Audit (Sinclair / Chan Falling Knife Lens)."""
    mock_row = {
        "symbol": "HCLTECH",
        "date": "2026-11-11",
        "open": 1431.2,
        "high": 1431.2,
        "low": 1389.2,
        "close": 1395.0,
        "rsi3": 17.43,
        "delivery_ratio": 0.846,
        "range_pos": 0.138,
        "dist_ema20_pct": 0.50,
        "rank_rs_63": 0.71,
        "ema20": 1388.0,
        "ema50": 1338.0,
        "norm_atr_pct": 2.0,
    }

    audit_entry = evaluate_candidate_disqualifications(
        row=mock_row,
        was_on_radar=True,
    )

    assert audit_entry is not None
    assert audit_entry["symbol"] == "HCLTECH"
    assert audit_entry["status"] == "DISQUALIFIED"
    assert audit_entry["date"] == "2026-11-11"
    assert "REJECTED_FALLING_KNIFE" in audit_entry["rejection_codes"]
    assert "REJECTED_WEAK_DELIVERY" in audit_entry["rejection_codes"]
    assert "falling knife" in audit_entry["audit_note"].lower()


def test_scenario_4_multiday_sequential_catchup_replay(tmp_path):
    """Scenario 4: Multi-Day Sequential Catch-Up Replay Loop (Dr. Marcos López de Prado Lens)."""
    ledger = PortfolioLedger(data_dir=str(tmp_path), initial_capital=500000.0, num_tranches=3)
    ledger.last_processed_date = "2026-11-06"
    ledger._save_state()

    # Create mock dataset with 2 missing dates: 2026-11-09 and 2026-11-11
    # On 2026-11-06 close, queue a pending buy for INDUSTOWER to be filled on 2026-11-09
    ledger.queue_pending_order({
        "symbol": "INDUSTOWER",
        "scan_date": "2026-11-06",
        "target_open_date": "2026-11-09",
        "shares": 500,
        "entry_price": 380.0,
        "atr14": 10.0,
        "opening_floor": 375.0,
        "opening_ceiling": 386.0,
        "initial_stop": 370.0,
        "target_price": 410.0,
    })

    mock_df = pl.DataFrame({
        "symbol": ["INDUSTOWER", "INDUSTOWER"],
        "date": [datetime.date(2026, 11, 9), datetime.date(2026, 11, 11)],
        "open": [382.0, 388.0],
        "high": [386.0, 398.0],
        "low": [378.0, 385.0],
        "close": [384.0, 397.0],
        "volume": [1000000.0, 1500000.0],
        "delivery_qty": [600000.0, 900000.0],
        "delivery_pct": [60.0, 60.0],
        "ema20": [380.0, 382.0],
        "sma20": [380.0, 382.0],
        "ema50": [360.0, 362.0],
        "delivery_sma20": [500000.0, 500000.0],
        "delivery_ratio": [1.2, 1.8],
        "dist_ema20_pct": [1.0, 3.9],
        "dist_sma20_pct": [1.0, 3.9],
        "dist_ema50_pct": [6.6, 9.6],
        "norm_atr_pct": [2.6, 2.5],
        "range_pos": [0.75, 0.92],
        "vol_regime_ratio": [1.0, 1.0],
        "rsi3": [45.0, 90.0],
        "rank_rs_63": [0.85, 0.88],
        "atr14": [10.0, 10.0],
        "basis_pct": [0.05, 0.05],
    })

    replay_summary = run_catchup_replay(
        ledger=ledger,
        df=mock_df,
        target_end_date="2026-11-11",
    )

    assert replay_summary["replayed_sessions_count"] == 2
    assert "INDUSTOWER" in ledger.open_positions
    pos = ledger.open_positions["INDUSTOWER"]
    assert pos["entry_price"] == 382.0
    assert pos["holding_days"] == 2  # Held across 11-09 and 11-11
    assert ledger.last_processed_date == "2026-11-11"


def test_scenario_5_dashboard_contract_export_with_audit(tmp_path):
    """Scenario 5: Dashboard Contract Schema & Offline Replay Export."""
    ledger = PortfolioLedger(data_dir=str(tmp_path), initial_capital=500000.0)
    pos = ledger.open_position("INDUSTOWER", 387.90, 716, 10.26, "2026-11-11")
    assert pos is not None

    scan_result = {
        "scan_date": "2026-11-11",
        "total_universe_scanned": 65,
        "market_realized_vol20": 14.5,
        "vol_regime": "normal",
        "vol_scaler": 1.0,
        "tier1_actionable_buys": [],
        "tier2_close_to_buy_radar": [],
        "tier3_conviction_radar": [],
        "tier4_dormant": [],
        "actionable_sells": [],
        "candidate_audit_log": [
            {
                "symbol": "HCLTECH",
                "status": "DISQUALIFIED",
                "rejection_codes": ["REJECTED_FALLING_KNIFE", "REJECTED_WEAK_DELIVERY"],
                "audit_note": "Avoided falling knife: closed near low with weak delivery (0.85x).",
            }
        ],
        "replay_summary": {
            "replayed_sessions_count": 1,
            "last_processed_date": "2026-11-11",
            "actions_logged": ["Filled INDUSTOWER @ 387.90"],
        },
    }

    out_json = export_papertrade_dashboard(
        ledger=ledger,
        scan_result=scan_result,
        output_dir=str(tmp_path / "api"),
        js_output_dir=str(tmp_path / "js"),
    )

    with open(out_json, "r", encoding="utf-8") as f:
        data = json.load(f)

    assert "candidate_audit_log" in data
    assert len(data["candidate_audit_log"]) == 1
    assert data["candidate_audit_log"][0]["symbol"] == "HCLTECH"
    assert "replay_summary" in data

    js_file = tmp_path / "js" / "papertrade_preloaded.js"
    assert js_file.exists()
    assert "window.__PAPERTRADE_STATUS__" in js_file.read_text(encoding="utf-8")

