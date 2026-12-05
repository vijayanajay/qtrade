# tests/test_0042_monthly_yearly_performance.py
# Frozen Test Implementation: Milestone 0042 (Monthly & Yearly Performance Scorecard)
# Reflects specs/tests/0042-monthly-yearly-performance-tracking.md

import pytest
import datetime
import json
from pathlib import Path
import polars as pl

from src.engine.metrics import compute_monthly_yearly_performance
from src.execution.portfolio_ledger import PortfolioLedger
from src.execution.daily_scanner import export_papertrade_dashboard


def test_scenario_1_yearly_performance_aggregation():
    """Scenario 1: Yearly Performance Aggregation (Dr. Ernest P. Chan Lens)."""
    sample_trades = [
        {"symbol": "INFY", "exit_date": "2024-03-15", "net_pnl": 15000.0, "net_pnl_in_atr": 1.5, "gross_gain": 15500.0, "gross_loss": 0.0},
        {"symbol": "TCS", "exit_date": "2024-06-20", "net_pnl": -5000.0, "net_pnl_in_atr": -0.5, "gross_gain": 0.0, "gross_loss": 5000.0},
        {"symbol": "RELIANCE", "exit_date": "2025-01-10", "net_pnl": 20000.0, "net_pnl_in_atr": 2.0, "gross_gain": 20500.0, "gross_loss": 0.0},
        {"symbol": "SBIN", "exit_date": "2025-04-12", "net_pnl": 10000.0, "net_pnl_in_atr": 1.0, "gross_gain": 10500.0, "gross_loss": 0.0},
    ]

    res = compute_monthly_yearly_performance(sample_trades, initial_capital=500000.0)

    # 1. Summary checks
    summary = res["summary"]
    assert summary["total_trades"] == 4
    assert summary["wins"] == 3
    assert summary["losses"] == 1
    assert summary["win_rate_pct"] == 75.0
    assert summary["total_net_pnl"] == 40000.0
    assert summary["total_return_pct"] == 8.0

    # 2. Yearly checks
    yearly = {y["year"]: y for y in res["yearly"]}
    assert "2024" in yearly
    assert "2025" in yearly

    assert yearly["2024"]["trades_count"] == 2
    assert yearly["2024"]["wins"] == 1
    assert yearly["2024"]["losses"] == 1
    assert yearly["2024"]["win_rate_pct"] == 50.0
    assert yearly["2024"]["net_pnl"] == 10000.0
    assert yearly["2024"]["return_pct"] == 2.0

    assert yearly["2025"]["trades_count"] == 2
    assert yearly["2025"]["wins"] == 2
    assert yearly["2025"]["losses"] == 0
    assert yearly["2025"]["win_rate_pct"] == 100.0
    assert yearly["2025"]["net_pnl"] == 30000.0
    assert yearly["2025"]["return_pct"] == 6.0


def test_scenario_2_monthly_breakdown_and_expectancy():
    """Scenario 2: Monthly Breakdown & Net Expectancy in ATR (Euan Sinclair Lens)."""
    sample_trades = [
        {"symbol": "TCS", "exit_date": "2026-07-10", "net_pnl": 25000.0, "net_pnl_in_atr": 2.50, "gross_gain": 25500.0, "gross_loss": 0.0},
        {"symbol": "INFY", "exit_date": "2026-07-22", "net_pnl": 15000.0, "net_pnl_in_atr": 1.50, "gross_gain": 15500.0, "gross_loss": 0.0},
        {"symbol": "RELIANCE", "exit_date": "2026-08-05", "net_pnl": -8000.0, "net_pnl_in_atr": -0.80, "gross_gain": 0.0, "gross_loss": 8000.0},
    ]

    res = compute_monthly_yearly_performance(sample_trades, initial_capital=500000.0)
    monthly = {m["month"]: m for m in res["monthly"]}

    assert "2026-07" in monthly
    assert "2026-08" in monthly

    assert monthly["2026-07"]["trades_count"] == 2
    assert monthly["2026-07"]["wins"] == 2
    assert monthly["2026-07"]["losses"] == 0
    assert monthly["2026-07"]["win_rate_pct"] == 100.0
    assert monthly["2026-07"]["net_pnl"] == 40000.0
    assert abs(monthly["2026-07"]["net_expectancy_atr"] - 2.00) <= 0.01

    assert monthly["2026-08"]["trades_count"] == 1
    assert monthly["2026-08"]["wins"] == 0
    assert monthly["2026-08"]["losses"] == 1
    assert monthly["2026-08"]["win_rate_pct"] == 0.0
    assert monthly["2026-08"]["net_pnl"] == -8000.0
    assert abs(monthly["2026-08"]["net_expectancy_atr"] - (-0.80)) <= 0.01


def test_scenario_3_monthly_setup_cadence_tracking(tmp_path):
    """Scenario 3: Monthly Setup Identification Cadence Tracking."""
    ledger = PortfolioLedger(data_dir=str(tmp_path))

    # Log setup identified counts for November 2026
    ledger.record_scan_cadence(
        scan_date="2026-11-09",
        tier1_count=1,
        tier2_count=1,
    )
    ledger.record_scan_cadence(
        scan_date="2026-11-11",
        tier1_count=0,
        tier2_count=0,
    )

    cadence = ledger.get_monthly_cadence()
    assert "2026-11" in cadence
    assert cadence["2026-11"]["tier1_count"] == 1
    assert cadence["2026-11"]["tier2_count"] == 1
    assert cadence["2026-11"]["total_setups"] == 2


def test_scenario_4_cli_stats_generation(tmp_path):
    """Scenario 4: CLI --stats Reporting Output."""
    ledger = PortfolioLedger(data_dir=str(tmp_path))
    # Close 1 paper trade
    ledger.open_position("TESTSTOCK", 100.0, 100, 5.0, "2026-11-01")
    ledger.close_position("TESTSTOCK", 115.0, "2026-11-05", reason="TARGET")

    scorecard = ledger.get_performance_scorecard(include_historical=True)
    assert "paper" in scorecard
    assert "historical" in scorecard
    assert scorecard["paper"]["summary"]["total_trades"] == 1
    assert scorecard["paper"]["summary"]["wins"] == 1
    assert scorecard["historical"]["summary"]["total_trades"] >= 100


def test_scenario_5_dashboard_contract_export_with_performance(tmp_path):
    """Scenario 5: Dashboard Contract Export & Offline UI Schema."""
    ledger = PortfolioLedger(data_dir=str(tmp_path))

    scan_result = {
        "scan_date": "2026-11-11",
        "market_realized_vol20": 14.5,
        "vol_regime": "normal",
        "vol_scaler": 1.0,
        "tier1_actionable_buys": [],
        "tier2_close_to_buy_radar": [],
        "tier3_conviction_radar": [],
        "tier4_dormant": [],
        "actionable_sells": [],
        "candidate_audit_log": [],
        "replay_summary": {},
    }

    out_json = export_papertrade_dashboard(
        ledger=ledger,
        scan_result=scan_result,
        output_dir=str(tmp_path / "api"),
        js_output_dir=str(tmp_path / "js"),
    )

    with open(out_json, "r", encoding="utf-8") as f:
        data = json.load(f)

    assert "performance_scorecard" in data
    assert "paper" in data["performance_scorecard"]
    assert "historical" in data["performance_scorecard"]
    assert "yearly" in data["performance_scorecard"]["historical"]
    assert "monthly" in data["performance_scorecard"]["historical"]

    js_file = tmp_path / "js" / "papertrade_preloaded.js"
    assert js_file.exists()
    assert "performance_scorecard" in js_file.read_text(encoding="utf-8")

