# tests/test_0024_intraday_sentinel_live.py
# Kailash Nadh Radical Simplicity & Frozen Test Suite for Milestone 0024 (Sentinel Daemon & Dhan Live Feed)

import json
from pathlib import Path
import pytest

from src.execution.portfolio_ledger import PortfolioLedger
from src.execution.intraday_sentinel import (
    fetch_dhan_live_quote,
    run_sentinel_cycle,
    DHAN_SECURITY_MAP_29,
)


def test_scenario_1_dhan_api_quote_adapter():
    """Scenario 1: Verifies Dhan quote adapter mapping and fallback resilience."""
    # 1. Verify all 29 bedrock symbols have mapped security IDs
    assert len(DHAN_SECURITY_MAP_29) == 29
    assert "RELIANCE" in DHAN_SECURITY_MAP_29
    assert "HDFCBANK" in DHAN_SECURITY_MAP_29
    assert "TCS" in DHAN_SECURITY_MAP_29

    # 2. Test fallback when no live network / tokens are configured
    quote = fetch_dhan_live_quote("RELIANCE", mock_quote={"ltp": 2950.0, "high": 2965.0, "low": 2930.0, "close": 2940.0})
    assert quote["symbol"] == "RELIANCE"
    assert quote["ltp"] == 2950.0
    assert quote["high"] == 2965.0
    assert quote["low"] == 2930.0

    # 3. Test fallback with no mock and no credentials (must return fallback without crashing)
    safe_quote = fetch_dhan_live_quote("HDFCBANK", client_id=None, access_token=None)
    assert safe_quote["symbol"] == "HDFCBANK"
    assert safe_quote["ltp"] > 0
    assert "timestamp" in safe_quote


def test_scenario_2_sentinel_single_cycle_with_active_position(tmp_path):
    """Scenario 2: Verifies single-pass sentinel cycle updates unrealized PnL and dashboard contract."""
    data_dir = tmp_path / "papertrade"
    static_api_dir = tmp_path / "static_api"
    static_api_dir.mkdir(parents=True, exist_ok=True)

    ledger = PortfolioLedger(data_dir=str(data_dir), initial_capital=500000.0)
    ledger.open_position(
        symbol="HDFCBANK",
        entry_price=1500.0,
        shares=100,
        atr14=25.0,
        entry_date="2026-10-22",
    )

    mock_quotes = {
        "HDFCBANK": {"symbol": "HDFCBANK", "ltp": 1520.0, "high": 1522.0, "low": 1495.0, "close": 1520.0, "timestamp": "2026-10-22T10:15:00"}
    }

    results = run_sentinel_cycle(
        ledger=ledger,
        quote_provider=lambda sym: mock_quotes.get(sym),
        static_api_dir=str(static_api_dir),
    )

    assert results["active_positions_checked"] == 1
    assert len(results["events"]) == 1
    assert results["events"][0]["symbol"] == "HDFCBANK"
    assert results["events"][0]["status"] == "HOLD"

    # Check dashboard contract was exported
    contract_file = static_api_dir / "papertrade_status.json"
    assert contract_file.exists()
    with open(contract_file, "r", encoding="utf-8") as f:
        contract = json.load(f)
    assert len(contract["open_positions"]) == 1
    assert contract["open_positions"][0]["current_price"] == 1520.0
    assert contract["open_positions"][0]["unrealized_pnl"] == 2000.0  # (1520 - 1500) * 100


def test_scenario_3_automatic_ratchet_trigger_and_persistence(tmp_path):
    """Scenario 3: Verifies automatic ratchet trigger at +1.0 ATR and disk persistence."""
    data_dir = tmp_path / "papertrade"
    static_api_dir = tmp_path / "static_api"
    static_api_dir.mkdir(parents=True, exist_ok=True)

    ledger = PortfolioLedger(data_dir=str(data_dir), initial_capital=500000.0)
    pos = ledger.open_position(
        symbol="INFY",
        entry_price=1000.0,
        shares=100,
        atr14=20.0,
        entry_date="2026-10-22",
    )
    assert pos["current_stop_price"] == 980.0
    assert pos["ratchet_active"] is False

    # Live High reaches ₹1025 (>= entry + 1.0 ATR = 1020)
    mock_quotes = {
        "INFY": {"symbol": "INFY", "ltp": 1022.0, "high": 1025.0, "low": 995.0, "close": 1022.0, "timestamp": "2026-10-22T11:00:00"}
    }

    results = run_sentinel_cycle(
        ledger=ledger,
        quote_provider=lambda sym: mock_quotes.get(sym),
        static_api_dir=str(static_api_dir),
    )

    assert len(results["alerts"]) == 1
    assert results["alerts"][0]["event"] == "RATCHET_TRIGGERED"
    expected_new_stop = round(1000.0 * 1.0050, 2)  # ₹1005.0
    assert results["alerts"][0]["new_stop_price"] == expected_new_stop

    # Reload ledger from disk and verify persistence
    reloaded_ledger = PortfolioLedger(data_dir=str(data_dir))
    reloaded_pos = reloaded_ledger.open_positions["INFY"]
    assert reloaded_pos["ratchet_active"] is True
    assert reloaded_pos["current_stop_price"] == expected_new_stop


def test_scenario_4_graceful_zero_position_handling(tmp_path):
    """Scenario 4: Verifies clean idle status when no open positions exist."""
    data_dir = tmp_path / "papertrade"
    static_api_dir = tmp_path / "static_api"
    static_api_dir.mkdir(parents=True, exist_ok=True)

    ledger = PortfolioLedger(data_dir=str(data_dir), initial_capital=500000.0)
    results = run_sentinel_cycle(
        ledger=ledger,
        static_api_dir=str(static_api_dir),
    )

    assert results["active_positions_checked"] == 0
    assert results["status"] == "IDLE"
    assert len(results["events"]) == 0


def test_scenario_5_master_readme_runbook_integrity():
    """Scenario 5: Ground-truth verification of root README.md runbook."""
    readme_path = Path("README.md")
    assert readme_path.exists(), "README.md does not exist at project root!"
    text = readme_path.read_text(encoding="utf-8")

    assert len(text) > 2000, "README.md is too short to be an operational runbook"
    assert "daily_scanner" in text, "Missing daily_scanner in README.md"
    assert "intraday_sentinel" in text, "Missing intraday_sentinel in README.md"
    assert "DHAN_CLIENT_ID" in text or "dhan" in text.lower(), "Missing Dhan API setup instructions"
    assert "index.html" in text, "Missing dashboard link in README.md"
    assert "TODO" not in text, "Found TODO placeholder in README.md"
    assert "TBD" not in text, "Found TBD placeholder in README.md"
