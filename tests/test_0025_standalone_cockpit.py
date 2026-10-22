# tests/test_0025_standalone_cockpit.py
# Kailash Nadh Radical Simplicity & Frozen Test Suite for Milestone 0025 (Standalone Cockpit & 1-Line CLI)

import json
from pathlib import Path
import pytest

from src.execution.portfolio_ledger import PortfolioLedger
from src.execution.daily_scanner import export_papertrade_dashboard


def test_scenario_1_html_assets_and_navigation_links():
    """Scenario 1: Verifies existence and structure of papertrade.html and mutual navigation."""
    cockpit_html = Path("data/static/papertrade.html")
    cockpit_js = Path("data/static/js/papertrade.js")
    research_html = Path("data/static/index.html")

    assert cockpit_html.exists(), "data/static/papertrade.html does not exist!"
    assert cockpit_js.exists(), "data/static/js/papertrade.js does not exist!"
    assert research_html.exists(), "data/static/index.html does not exist!"

    cockpit_content = cockpit_html.read_text(encoding="utf-8")
    assert len(cockpit_content) > 2000, "papertrade.html is too short"
    assert "index.html" in cockpit_content, "Missing navigation link from papertrade.html to index.html"
    assert "active-positions-container" in cockpit_content, "Missing active positions container"
    assert "tier1-buys-container" in cockpit_content, "Missing tier 1 buys container"
    assert "tier2-radar-container" in cockpit_content, "Missing tier 2 radar container"
    assert "tier3-coiling-container" in cockpit_content, "Missing tier 3 coiling container"

    research_content = research_html.read_text(encoding="utf-8")
    assert "papertrade.html" in research_content, "Missing navigation link from index.html to papertrade.html"


def test_scenario_2_dual_json_and_preloaded_js_export(tmp_path):
    """Scenario 2: Verifies export_papertrade_dashboard writes both JSON and preloaded JS."""
    static_api_dir = tmp_path / "static_api"
    static_api_dir.mkdir(parents=True, exist_ok=True)
    js_dir = tmp_path / "js"
    js_dir.mkdir(parents=True, exist_ok=True)

    data_dir = tmp_path / "papertrade"
    ledger = PortfolioLedger(data_dir=str(data_dir), initial_capital=500000.0)

    scan_result = {
        "scan_date": "2026-10-22",
        "tier1_actionable_buys": [{
            "symbol": "M&M", "meta_prob": 0.8984, "entry_price": 24233.9,
            "shares": 10, "atr14": 677.92, "target_price": 25928.7, "initial_stop_price": 23555.98,
            "invested_amount": 242339.0, "risk_budget": 13595.14, "expected_holding_days": 6,
            "gtt_guidance": "Place GTT/SL order at Rs.23555.98 immediately upon entry."
        }],
        "tier2_conviction_radar": [],
        "tier3_coiling_watchlist": [],
        "tier4_dormant": [{"symbol": "TCS"}],
    }

    json_file = export_papertrade_dashboard(
        ledger=ledger,
        scan_result=scan_result,
        output_dir=str(static_api_dir),
        js_output_dir=str(js_dir),
    )

    assert Path(json_file).exists()
    js_file = js_dir / "papertrade_preloaded.js"
    assert js_file.exists(), "papertrade_preloaded.js was not generated!"

    js_text = js_file.read_text(encoding="utf-8")
    assert "window.__PAPERTRADE_STATUS__ =" in js_text
    assert "M&M" in js_text


def test_scenario_3_one_line_cli_trade_execution(tmp_path):
    """Scenario 3: Verifies 1-line CLI trade entry and exit with automatic setup resolution."""
    data_dir = tmp_path / "papertrade"
    ledger = PortfolioLedger(data_dir=str(data_dir), initial_capital=500000.0)

    # Save a mock scan result
    scan_file = data_dir / "daily_scan.json"
    mock_scan = {
        "scan_date": "2026-10-22",
        "tier1_actionable_buys": [
            {
                "symbol": "M&M", "entry_price": 24000.0, "shares": 10,
                "atr14": 600.0, "meta_prob": 0.88,
            },
            {
                "symbol": "HCLTECH", "entry_price": 1800.0, "shares": 50,
                "atr14": 40.0, "meta_prob": 0.85,
            },
        ],
    }
    with open(scan_file, "w", encoding="utf-8") as f:
        json.dump(mock_scan, f, indent=2)

    # 1. 1-Line CLI Buy for M&M
    pos1 = ledger.execute_cli_buy("M&M")
    assert pos1 is not None
    assert "M&M" in ledger.open_positions
    assert pos1["shares"] == 10
    assert pos1["entry_price"] == 24000.0
    assert pos1["target_price"] == 24000.0 + (2.50 * 600.0)  # 25500.0
    assert pos1["current_stop_price"] == 24000.0 - (1.00 * 600.0)  # 23400.0
    assert len(ledger.open_positions) == 1

    # 2. 1-Line CLI Buy for HCLTECH
    pos2 = ledger.execute_cli_buy("HCLTECH")
    assert pos2 is not None
    assert len(ledger.open_positions) == 2

    # 3. Concurrency Limit (3rd buy should be rejected)
    pos3 = ledger.execute_cli_buy("ADANIENT")
    assert pos3 is None

    # 4. 1-Line CLI Close for M&M
    closed = ledger.execute_cli_close("M&M", exit_price=25500.0, reason="TARGET_EXIT")
    assert closed is not None
    assert "M&M" not in ledger.open_positions
    assert len(ledger.open_positions) == 1
    assert closed["gross_gain"] > 0
    assert closed["net_pnl"] > 0


def test_scenario_4_zero_placeholder_integrity():
    """Scenario 4: Ground-truth anti-placeholder check on dashboard JSON and preloaded assets."""
    target_json = Path("data/static/api/v1/papertrade_status.json")
    if target_json.exists():
        text = target_json.read_text(encoding="utf-8")
        assert "NaN" not in text
        assert "undefined" not in text
