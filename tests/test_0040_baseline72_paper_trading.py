# tests/test_0040_baseline72_paper_trading.py
# Frozen Test Implementation: Milestone 0040 (Baseline 7.2 Paper Trading & Advance Radar)
# Verifies incremental data fetcher, 100% Baseline 7.2 scan invariants, 3-slot elastic ledger with acceleration ratchet, advance radar, and root runner

import pytest
import datetime
from pathlib import Path
import polars as pl
import numpy as np

from src.data.universe import TOP65_LIQUID_FO_SYMBOLS
from src.execution.portfolio_ledger import PortfolioLedger
from src.execution.daily_scanner import run_daily_conviction_scan, update_daily_session_data, export_papertrade_dashboard
from src.data.incremental_downloader import get_missing_trading_days, parse_and_enrich_daily_session


def test_scenario_1_incremental_downloader_gap_detection():
    """Scenario 1: Automated Incremental NSE Bhavcopy & Delivery Ingestion (Dr. Ernest P. Chan Lens)."""
    # Verify missing weekday calculation
    start_d = datetime.date(2026, 10, 9)   # Friday
    end_d = datetime.date(2026, 10, 16)     # Following Friday
    missing_days = get_missing_trading_days(start_d, end_d)
    
    # Weekdays: Mon 12, Tue 13, Wed 14, Thu 15, Fri 16 = 5 days
    assert len(missing_days) == 5
    assert missing_days[0] == datetime.date(2026, 10, 12)
    assert missing_days[-1] == datetime.date(2026, 10, 16)
    for d in missing_days:
        assert d.weekday() < 5, f"Date {d} is a weekend day!"


def test_scenario_2_baseline72_scanner_invariants():
    """Scenario 2: 100% Baseline 7.2 Strategy Replication & Sizing Invariants (Dr. Marcos López de Prado Lens)."""
    # Create mock session data with 3 candidate tiers
    mock_df = pl.DataFrame({
        "symbol": ["RELIANCE", "TCS", "INFY", "HDFCBANK", "SBIN"],
        "date": [datetime.date(2026, 10, 26)] * 5,
        "open": [2500.0, 3500.0, 1500.0, 1600.0, 600.0],
        "high": [2520.0, 3530.0, 1515.0, 1610.0, 605.0],
        "low": [2470.0, 3460.0, 1480.0, 1580.0, 590.0],
        "close": [2500.0, 3500.0, 1500.0, 1600.0, 600.0],
        "volume": [2000000.0, 1000000.0, 1500000.0, 3000000.0, 4000000.0],
        "delivery_qty": [1200000.0, 600000.0, 900000.0, 1800000.0, 2400000.0],
        "ema20": [2490.0, 3480.0, 1495.0, 1650.0, 610.0],
        "sma20": [2520.0, 3520.0, 1510.0, 1620.0, 605.0],
        "ema50": [2400.0, 3300.0, 1450.0, 1550.0, 580.0],
        "delivery_sma20": [1000000.0, 500000.0, 800000.0, 1500000.0, 2000000.0],
        "delivery_ratio": [1.20, 1.20, 1.15, 1.20, 1.20],
        "delivery_pct": [60.0, 60.0, 60.0, 60.0, 60.0],
        "dist_ema20_pct": [0.40, 0.57, 0.33, -3.03, -1.64],
        "dist_sma20_pct": [-0.79, -0.57, -0.66, -1.23, -0.83],
        "dist_ema50_pct": [4.17, 6.06, 3.45, 3.23, 3.45],
        "norm_atr_pct": [1.8, 1.5, 2.0, 1.8, 2.2],
        "range_pos": [0.60, 0.57, 0.57, 0.67, 0.67],
        "vol_regime_ratio": [1.0, 1.0, 1.0, 1.0, 1.0],
        "rsi3": [46.0, 42.0, 38.0, 35.0, 35.0],
        "rank_rs_63": [0.85, 0.72, 0.55, 0.50, 0.50],
        "atr14": [45.0, 55.0, 30.0, 28.0, 13.0],
        "basis_pct": [0.05, 0.08, 0.02, 0.01, 0.03],
    })

    # Run conviction scan with ₹5,00,000 cash and 0 active positions (Solo)
    scan_result = run_daily_conviction_scan(
        mock_df,
        portfolio_equity=500000.0,
        active_position_count=0,
        available_cash=500000.0,
    )

    assert "tier1_actionable_buys" in scan_result
    assert "tier2_close_to_buy_radar" in scan_result
    assert "tier3_conviction_radar" in scan_result

    # Check actionable buy structure if triggered
    for buy in scan_result.get("tier1_actionable_buys", []):
        assert "symbol" in buy
        assert "shares" in buy and buy["shares"] > 0
        assert "opening_confirmation_floor" in buy
        assert "opening_ceiling_price" in buy
        assert "initial_stop_price" in buy
        assert "target_price" in buy
        # Target must be +3.00 ATR in Baseline 7.2
        assert abs(buy["target_price"] - round(buy["entry_price"] + 3.00 * buy["atr14"], 2)) <= 0.05
        # Stop must be -1.00 ATR
        assert abs(buy["initial_stop_price"] - round(buy["entry_price"] - 1.00 * buy["atr14"], 2)) <= 0.05


def test_scenario_3_portfolio_ledger_ratchet_and_exit_surveillance(tmp_path):
    """Scenario 3: Surveillance of Open Positions, Ratchets & Actionable Sells (Euan Sinclair Lens)."""
    ledger = PortfolioLedger(data_dir=str(tmp_path), initial_capital=500000.0, num_tranches=3)
    assert ledger.num_tranches == 3
    assert ledger.cash == 500000.0

    # 1. Open a position in RELIANCE
    pos = ledger.open_position(
        symbol="RELIANCE",
        entry_price=2500.0,
        shares=100,
        atr14=50.0,
        entry_date="2026-10-20",
    )
    assert pos is not None
    assert pos["target_price"] == round(2500.0 + 3.00 * 50.0, 2)  # Rs. 2650.0
    assert pos["initial_stop_price"] == round(2500.0 - 1.00 * 50.0, 2)  # Rs. 2450.0

    # 2. Evaluate price evolution where RELIANCE reaches +2.2 ATR (Rs. 2610)
    # This should trigger Dynamic Acceleration Ratchet (+2.0 ATR trigger -> locks min +1.0 ATR, trails at 0.50 ATR)
    session_data = {
        "RELIANCE": {
            "high": 2610.0,   # +2.2 ATR gain
            "low": 2580.0,
            "close": 2605.0,
            "date": "2026-10-23",
        }
    }
    sells, updates = ledger.evaluate_active_positions(session_data)
    assert len(sells) == 0, "Trade has not hit stop or target, should remain open"
    assert pos["symbol"] in updates
    updated_pos = ledger.open_positions["RELIANCE"]
    assert updated_pos["ratchet_active"] is True
    # Stop must be ratcheted to at least Highest Close - 0.50 ATR (2605 - 25 = 2580) or Entry + 1.0 ATR (2550)
    assert updated_pos["current_stop_price"] >= 2550.0

    # 3. Next session, price gaps below ratcheted stop -> Generates ACTIONABLE SELL
    next_session_data = {
        "RELIANCE": {
            "high": 2570.0,
            "low": 2530.0,
            "close": 2540.0,
            "date": "2026-10-26",
        }
    }
    sells, _ = ledger.evaluate_active_positions(next_session_data)
    assert len(sells) == 1
    assert sells[0]["symbol"] == "RELIANCE"
    assert "ACCELERATION_RATCHET" in sells[0]["reason"] or "STOP" in sells[0]["reason"]


def test_scenario_4_advance_close_to_buy_radar_hierarchy():
    """Scenario 4: Advance 'Close-to-Buy' Radar Hierarchy (Sinclair Early-Warning Lens)."""
    # Create stocks testing Tier 2 (coiling within 1% of EMA20 with RSI3 in 35-55) vs Tier 4 (dormant)
    mock_df = pl.DataFrame({
        "symbol": ["COILING_LEADER", "DORMANT_STOCK"],
        "date": [datetime.date(2026, 10, 26)] * 2,
        "open": [1000.0, 500.0],
        "high": [1005.0, 502.0],
        "low": [995.0, 480.0],
        "close": [1001.0, 485.0],
        "volume": [1000000.0, 1000000.0],
        "delivery_qty": [500000.0, 500000.0],
        "ema20": [1000.0, 520.0],        # COILING dist = +0.1%, DORMANT dist = -6.7%
        "sma20": [1005.0, 525.0],
        "ema50": [950.0, 540.0],         # COILING close > ema50, DORMANT close < ema50
        "delivery_sma20": [500000.0, 500000.0],
        "delivery_ratio": [1.00, 1.00],
        "delivery_pct": [50.0, 50.0],
        "dist_ema20_pct": [0.10, -6.73],
        "dist_sma20_pct": [-0.40, -7.62],
        "dist_ema50_pct": [5.37, -10.19],
        "norm_atr_pct": [1.8, 2.5],
        "range_pos": [0.60, 0.23],
        "vol_regime_ratio": [1.0, 1.0],
        "rsi3": [45.0, 20.0],            # COILING rsi3=45 (in 35-55), DORMANT rsi3=20
        "rank_rs_63": [0.82, 0.30],      # COILING rank=0.82 (leader), DORMANT rank=0.30
        "atr14": [20.0, 15.0],
        "basis_pct": [0.05, -0.50],
    })

    scan_result = run_daily_conviction_scan(mock_df, portfolio_equity=500000.0)
    tier2_syms = [item["symbol"] for item in scan_result.get("tier2_close_to_buy_radar", [])]
    assert "COILING_LEADER" in tier2_syms, "COILING_LEADER must be flagged in Tier 2 Close-to-Buy Radar"
    assert "DORMANT_STOCK" not in tier2_syms, "DORMANT_STOCK must NOT be in Tier 2 Close-to-Buy Radar"


def test_scenario_5_root_runner_and_zero_server_dashboard_export(tmp_path):
    """Scenario 5: Root Runner (run.py) 1-Command Execution & Zero-Server Cockpit Export."""
    # Verify export_papertrade_dashboard produces the contract and preloaded JS
    ledger = PortfolioLedger(data_dir=str(tmp_path), initial_capital=500000.0)
    mock_scan = {
        "scan_date": "2026-10-26",
        "market_realized_vol20": 14.5,
        "vol_regime": "normal",
        "vol_scaler": 1.0,
        "tier1_actionable_buys": [],
        "tier2_close_to_buy_radar": [{"symbol": "RELIANCE", "note": "Coiling"}],
        "tier3_conviction_radar": [],
        "tier4_dormant": [],
        "actionable_sells": [],
    }

    out_file = export_papertrade_dashboard(
        ledger=ledger,
        scan_result=mock_scan,
        output_dir=str(tmp_path),
        js_output_dir=str(tmp_path),
    )
    assert Path(out_file).exists()
    assert (tmp_path / "papertrade_preloaded.js").exists()

    # Verify run.py exists at repo root
    root_run_py = Path("run.py")
    assert root_run_py.exists(), "run.py must exist at repository root!"
