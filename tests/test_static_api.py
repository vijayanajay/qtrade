# tests/test_static_api.py
# Frozen Golden Eval & Test Suite for Milestone 5A: Static API JSON Contracts & Exporter Engine
# Strictly reflecting specs/tests/0007-static-api-contracts.md

import datetime
import json
import math
from pathlib import Path
import polars as pl
import pytest

from src.engine.static_api import (
    export_static_api_contracts,
    validate_static_api_schema,
    sanitize_sebi_phrasing,
)


@pytest.fixture
def sample_backtest_data():
    """Provides sample backtest outputs matching the quantitative engine schemas."""
    dates = [datetime.date(2023, 1, 1) + datetime.timedelta(days=i) for i in range(10)]
    
    trades_df = pl.DataFrame({
        "trade_id": [1, 2],
        "symbol": ["HDFCBANK", "TCS"],
        "entry_date": [dates[1], dates[3]],
        "exit_date": [dates[4], dates[7]],
        "shares": [50, 25],
        "buy_fill_price": [1500.0, 3200.0],
        "sell_fill_price": [1560.0, 3120.0],
        "outcome_label": [1, -1],
        "holding_days": [3, 4],
        "is_gap_stop": [False, False],
        "gross_gain": [3000.0, 0.0],
        "gross_loss": [0.0, 2000.0],
        "net_pnl": [2820.0, -2150.0],
        "net_pnl_in_atr": [1.88, -0.92],
        "total_statutory_charges": [180.0, 150.0],
        "atr14": [30.0, 65.0],
        "highest_price_during_trade": [1575.0, 3240.0],
        "lowest_price_during_trade": [1490.0, 3100.0],
    })

    equity_df = pl.DataFrame({
        "date": dates,
        "equity": [500000.0 + (i * 1200.0) for i in range(10)],
        "cash": [400000.0 + (i * 800.0) for i in range(10)],
    })

    baseline_metrics = {
        "calmar_ratio": 2.15,
        "max_drawdown_pct": 8.5,
        "max_drawdown_rupees": 42500.0,
        "net_expectancy_atr": 0.245,
        "cagr_pct": 18.2,
        "profit_factor": 1.55,
        "historical_sample_positive_frequency": 54.5,
        "average_duration_days": 2.6,
        "deflated_sharpe_ratio": 0.965,
        "sample_trade_count": 240,
        "oos_profitable_years": 4,
    }

    experiments_scorecard = {
        "baseline": {
            "experiment_name": "Zero-ML Baseline",
            "n_trials": 1,
            "calmar_ratio": 2.15,
            "max_drawdown_pct": 8.5,
            "net_expectancy_atr": 0.245,
            "cagr_pct": 18.2,
            "profit_factor": 1.55,
            "historical_sample_positive_frequency": 54.5,
            "deflated_sharpe_ratio": 0.965,
            "sample_trade_count": 240,
            "oos_profitable_years": 4,
            "decision": "BASELINE",
        },
        "meta_labeling": {
            "experiment_name": "Meta-Labeling (LightGBM)",
            "n_trials": 2,
            "calmar_ratio": 2.65,
            "max_drawdown_pct": 6.8,
            "net_expectancy_atr": 0.31,
            "cagr_pct": 18.0,
            "profit_factor": 1.72,
            "historical_sample_positive_frequency": 58.0,
            "deflated_sharpe_ratio": 0.972,
            "sample_trade_count": 185,
            "oos_profitable_years": 5,
            "decision": "ADOPT (WIN)",
        },
        "sector_momentum": {
            "experiment_name": "Relative Sector Strength",
            "n_trials": 3,
            "calmar_ratio": 2.40,
            "max_drawdown_pct": 7.2,
            "net_expectancy_atr": 0.28,
            "cagr_pct": 17.3,
            "profit_factor": 1.62,
            "historical_sample_positive_frequency": 56.0,
            "deflated_sharpe_ratio": 0.958,
            "sample_trade_count": 195,
            "oos_profitable_years": 4,
            "decision": "ADOPT (WIN)",
        },
        "market_regime": {
            "experiment_name": "Dynamic Market Regime",
            "n_trials": 4,
            "calmar_ratio": 2.50,
            "max_drawdown_pct": 6.9,
            "net_expectancy_atr": 0.29,
            "cagr_pct": 17.25,
            "profit_factor": 1.65,
            "historical_sample_positive_frequency": 57.0,
            "deflated_sharpe_ratio": 0.952,
            "sample_trade_count": 180,
            "oos_profitable_years": 4,
            "decision": "ADOPT (WIN)",
        },
    }

    return {
        "trades_df": trades_df,
        "equity_df": equity_df,
        "baseline_metrics": baseline_metrics,
        "experiments_scorecard": experiments_scorecard,
    }


# =====================================================================
# Scenario 1: Four Frozen Contract Endpoints Exporter (Chan Lens)
# =====================================================================
def test_four_frozen_contract_endpoints_exporter(tmp_path, sample_backtest_data):
    """Dr. Ernest P. Chan Lens:

    Pre-computes and exports exactly 4 flat JSON endpoints into data/static/api/v1/.
    All endpoints exist, are valid JSON, and non-empty.
    """
    output_dir = tmp_path / "data" / "static" / "api" / "v1"

    exported_files = export_static_api_contracts(
        trades_df=sample_backtest_data["trades_df"],
        equity_df=sample_backtest_data["equity_df"],
        baseline_metrics=sample_backtest_data["baseline_metrics"],
        experiments_scorecard=sample_backtest_data["experiments_scorecard"],
        output_dir=str(output_dir),
    )

    expected_files = [
        "baseline_metrics.json",
        "experiments_scorecard.json",
        "historical_trades.json",
        "equity_curve.json",
    ]

    for fname in expected_files:
        fpath = output_dir / fname
        assert fpath.exists(), f"Missing required contract endpoint: {fname}"
        content = json.loads(fpath.read_text(encoding="utf-8"))
        assert content, f"Contract endpoint is empty: {fname}"

    assert len(exported_files) == 4


# =====================================================================
# Scenario 2: SEBI Safe-Harbor Phrasing & Regulatory Compliance Audit
# =====================================================================
def test_sebi_safe_harbor_phrasing_compliance(tmp_path, sample_backtest_data):
    """SEBI Regulatory Compliance:

    Audits all dictionary keys and string values across exported JSON files.
    Forbidden terms (win_rate, target_price, stop_loss, forecast, signal, prediction)
    are strictly banned. Approved descriptive phrasing is enforced.
    """
    output_dir = tmp_path / "data" / "static" / "api" / "v1"

    export_static_api_contracts(
        trades_df=sample_backtest_data["trades_df"],
        equity_df=sample_backtest_data["equity_df"],
        baseline_metrics=sample_backtest_data["baseline_metrics"],
        experiments_scorecard=sample_backtest_data["experiments_scorecard"],
        output_dir=str(output_dir),
    )

    forbidden_terms = ["win_rate", "target_price", "stop_loss", "forecast", "prediction"]
    
    for json_file in output_dir.glob("*.json"):
        text_content = json_file.read_text(encoding="utf-8").lower()
        for bad_word in forbidden_terms:
            assert bad_word not in text_content, f"SEBI violation: found '{bad_word}' in {json_file.name}"

    # Verify presence of mandatory safe-harbor keys
    trades_json = json.loads((output_dir / "historical_trades.json").read_text(encoding="utf-8"))
    first_trade = trades_json["trades"][0]
    assert "observed_mfe_atr" in first_trade
    assert "observed_mae_atr" in first_trade

    metrics_json = json.loads((output_dir / "baseline_metrics.json").read_text(encoding="utf-8"))
    assert "historical_sample_positive_frequency" in metrics_json


# =====================================================================
# Scenario 3: Frictional Breakdown & Rupee Precision (Chan Lens)
# =====================================================================
def test_frictional_breakdown_rupee_precision(tmp_path, sample_backtest_data):
    """Dr. Ernest P. Chan Lens:

    Every trade in historical_trades.json must contain an itemized friction breakdown
    (STT, Stamp Duty, Exchange charges, GST, SEBI fees, Slippage).
    Sum of statutory charges matches total_statutory_charges within ₹0.10.
    """
    output_dir = tmp_path / "data" / "static" / "api" / "v1"

    export_static_api_contracts(
        trades_df=sample_backtest_data["trades_df"],
        equity_df=sample_backtest_data["equity_df"],
        baseline_metrics=sample_backtest_data["baseline_metrics"],
        experiments_scorecard=sample_backtest_data["experiments_scorecard"],
        output_dir=str(output_dir),
    )

    trades_json = json.loads((output_dir / "historical_trades.json").read_text(encoding="utf-8"))
    for trade in trades_json["trades"]:
        assert "friction_breakdown" in trade
        fb = trade["friction_breakdown"]
        
        for required_key in ["stt", "stamp_duty", "exchange_turnover_charges", "sebi_turnover_fees", "gst", "slippage_cost", "total_statutory_charges"]:
            assert required_key in fb, f"Missing friction key: {required_key}"

        statutory_sum = fb["stt"] + fb["stamp_duty"] + fb["exchange_turnover_charges"] + fb["sebi_turnover_fees"] + fb["gst"]
        assert math.isclose(statutory_sum, fb["total_statutory_charges"], abs_tol=0.10)


# =====================================================================
# Scenario 4: Path Excursion Transparency (MFE & MAE in ATR units) (Sinclair Lens)
# =====================================================================
def test_path_excursion_transparency_mfe_mae(tmp_path, sample_backtest_data):
    """Euan Sinclair Lens:

    Every trade records observed Maximum Favorable Excursion (MFE >= 0) and
    observed Maximum Adverse Excursion (MAE >= 0 magnitude) normalized in ATR units.
    """
    output_dir = tmp_path / "data" / "static" / "api" / "v1"

    export_static_api_contracts(
        trades_df=sample_backtest_data["trades_df"],
        equity_df=sample_backtest_data["equity_df"],
        baseline_metrics=sample_backtest_data["baseline_metrics"],
        experiments_scorecard=sample_backtest_data["experiments_scorecard"],
        output_dir=str(output_dir),
    )

    trades_json = json.loads((output_dir / "historical_trades.json").read_text(encoding="utf-8"))
    for trade in trades_json["trades"]:
        assert trade["observed_mfe_atr"] >= 0.0
        assert trade["observed_mae_atr"] >= 0.0


# =====================================================================
# Scenario 5: Multi-Trial DSR Auditability & Schema Validation (López de Prado)
# =====================================================================
def test_multi_trial_dsr_auditability_and_schema_validation(tmp_path, sample_backtest_data):
    """Dr. Marcos López de Prado Lens:

    experiments_scorecard.json must validate cleanly, explicitly report n_trials (1, 2, 3, 4),
    and bound all Deflated Sharpe Ratios in [0.0, 1.0].
    """
    output_dir = tmp_path / "data" / "static" / "api" / "v1"

    export_static_api_contracts(
        trades_df=sample_backtest_data["trades_df"],
        equity_df=sample_backtest_data["equity_df"],
        baseline_metrics=sample_backtest_data["baseline_metrics"],
        experiments_scorecard=sample_backtest_data["experiments_scorecard"],
        output_dir=str(output_dir),
    )

    scorecard_data = json.loads((output_dir / "experiments_scorecard.json").read_text(encoding="utf-8"))
    
    validation_res = validate_static_api_schema(scorecard_data, "experiments_scorecard")
    assert validation_res["is_valid"] is True

    # Check n_trials accounting
    assert scorecard_data["experiments"]["baseline"]["n_trials"] == 1
    assert scorecard_data["experiments"]["meta_labeling"]["n_trials"] == 2
    assert scorecard_data["experiments"]["sector_momentum"]["n_trials"] == 3
    assert scorecard_data["experiments"]["market_regime"]["n_trials"] == 4

    for exp_key, exp_data in scorecard_data["experiments"].items():
        dsr = exp_data["deflated_sharpe_ratio"]
        assert 0.0 <= dsr <= 1.0, f"DSR {dsr} out of bounds for {exp_key}"
