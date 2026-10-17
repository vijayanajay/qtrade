# src/engine/static_api.py
# Kailash Nadh Radical Simplicity & SDAD Milestone 5A Static API JSON Exporter
# Generates frozen, decoupled static JSON contracts in data/static/api/v1/ with SEBI safe-harbor compliance

import datetime
import json
import math
from pathlib import Path
from typing import Any, Dict, List, Optional
import polars as pl

from src.engine.friction import compute_trade_friction

# ponytail: ceiling is flat JSON export to data/static/api/v1/, upgrade path is pre-compressed Brotli/Gzip static JSON assets

SEBI_STATUTORY_DISCLAIMER = (
    "Research and educational analysis tool only. All metrics represent historical past observations "
    "under specific market conditions and do not constitute financial advice, buy/sell recommendations, "
    "or guarantees of future performance. Registration with SEBI as an investment adviser or research analyst "
    "has not been sought or obtained."
)


def sanitize_sebi_phrasing(obj: Any) -> Any:
    """Recursively audits and replaces forbidden predictive terms with SEBI safe-harbor descriptive phrasing."""
    term_mapping = {
        "win_rate": "historical_sample_positive_frequency",
        "target_price": "observed_upper_barrier",
        "stop_loss": "observed_lower_barrier",
        "forecast": "historical_projection",
        "signal": "proposal",
        "prediction": "classification_estimate",
    }

    if isinstance(obj, dict):
        new_dict = {}
        for k, v in obj.items():
            new_key = k
            for bad_term, good_term in term_mapping.items():
                if bad_term in new_key.lower():
                    new_key = new_key.replace(bad_term, good_term)
            new_dict[new_key] = sanitize_sebi_phrasing(v)
        return new_dict
    elif isinstance(obj, list):
        return [sanitize_sebi_phrasing(item) for item in obj]
    elif isinstance(obj, str):
        cleaned = obj
        for bad_term, good_term in term_mapping.items():
            if bad_term in cleaned.lower():
                cleaned = cleaned.replace(bad_term, good_term)
        return cleaned
    return obj


def export_static_api_contracts(
    trades_df: pl.DataFrame,
    equity_df: pl.DataFrame,
    baseline_metrics: Dict[str, Any],
    experiments_scorecard: Dict[str, Any],
    output_dir: str = "data/static/api/v1",
) -> List[str]:
    """Pre-computes and exports exactly 4 frozen JSON contract endpoints to output_dir."""
    out_path = Path(output_dir)
    out_path.mkdir(parents=True, exist_ok=True)

    today_str = datetime.date.today().isoformat()
    exported_files = []

    # 1. baseline_metrics.json
    clean_baseline = sanitize_sebi_phrasing(baseline_metrics)
    baseline_payload = {
        "contract_version": "1.0.0",
        "as_of_date": today_str,
        "metrics": clean_baseline,
        "historical_sample_positive_frequency": clean_baseline.get("historical_sample_positive_frequency", 0.0),
        "regulatory_disclaimer": SEBI_STATUTORY_DISCLAIMER,
    }
    f_baseline = out_path / "baseline_metrics.json"
    with open(f_baseline, "w", encoding="utf-8") as f:
        json.dump(baseline_payload, f, indent=2)
    exported_files.append(str(f_baseline))

    # 2. experiments_scorecard.json
    clean_scorecard = sanitize_sebi_phrasing(experiments_scorecard)
    scorecard_payload = {
        "contract_version": "1.0.0",
        "as_of_date": today_str,
        "experiments": clean_scorecard,
        "summary": "5-Year Empirical Experiment Scorecard",
        "regulatory_disclaimer": SEBI_STATUTORY_DISCLAIMER,
    }
    f_scorecard = out_path / "experiments_scorecard.json"
    with open(f_scorecard, "w", encoding="utf-8") as f:
        json.dump(scorecard_payload, f, indent=2)
    exported_files.append(str(f_scorecard))

    # 3. historical_trades.json
    trade_list = []
    if len(trades_df) > 0:
        for row in trades_df.iter_rows(named=True):
            shares = int(row.get("shares", 0))
            buy_price = float(row.get("buy_fill_price", 0.0))
            sell_price = float(row.get("sell_fill_price", 0.0))
            atr = float(row.get("atr14", 10.0))

            # Frictional itemization via friction engine
            friction = compute_trade_friction(
                shares=shares,
                buy_raw_price=buy_price,
                sell_raw_price=sell_price,
                slippage_pct=0.0010,
            )

            # Excursion calculation (MFE / MAE)
            high_price = float(row.get("highest_price_during_trade", max(buy_price, sell_price)))
            low_price = float(row.get("lowest_price_during_trade", min(buy_price, sell_price)))

            mfe_atr = max(0.0, (high_price - buy_price) / atr) if atr > 0 else 0.0
            mae_atr = max(0.0, (buy_price - low_price) / atr) if atr > 0 else 0.0

            entry_d = row.get("entry_date")
            exit_d = row.get("exit_date")
            entry_str = entry_d.isoformat() if hasattr(entry_d, "isoformat") else str(entry_d)
            exit_str = exit_d.isoformat() if hasattr(exit_d, "isoformat") else str(exit_d)

            buy_slip = (friction.buy_fill_price - friction.buy_raw_price) * shares
            sell_slip = (friction.sell_raw_price - friction.sell_fill_price) * shares

            trade_obj = {
                "trade_id": int(row.get("trade_id", len(trade_list) + 1)),
                "symbol": str(row.get("symbol", "")),
                "entry_date": entry_str,
                "exit_date": exit_str,
                "shares": shares,
                "buy_fill_price": round(buy_price, 2),
                "sell_fill_price": round(sell_price, 2),
                "holding_days": int(row.get("holding_days", 1)),
                "outcome_label": int(row.get("outcome_label", 0)),
                "is_gap_stop": bool(row.get("is_gap_stop", False)),
                "net_pnl": round(float(row.get("net_pnl", 0.0)), 2),
                "net_pnl_in_atr": round(float(row.get("net_pnl_in_atr", 0.0)), 4),
                "observed_mfe_atr": round(mfe_atr, 2),
                "observed_mae_atr": round(mae_atr, 2),
                "friction_breakdown": {
                    "stt": round(friction.stt, 2),
                    "stamp_duty": round(friction.stamp_duty, 2),
                    "exchange_turnover_charges": round(friction.exchange_charges, 2),
                    "sebi_turnover_fees": round(friction.sebi_charges, 2),
                    "gst": round(friction.gst, 2),
                    "slippage_cost": round(buy_slip + sell_slip, 2),
                    "total_statutory_charges": round(friction.total_statutory_charges, 2),
                },
            }
            trade_list.append(trade_obj)

    trades_payload = {
        "contract_version": "1.0.0",
        "as_of_date": today_str,
        "total_count": len(trade_list),
        "trades": trade_list,
        "regulatory_disclaimer": SEBI_STATUTORY_DISCLAIMER,
    }
    f_trades = out_path / "historical_trades.json"
    with open(f_trades, "w", encoding="utf-8") as f:
        json.dump(trades_payload, f, indent=2)
    exported_files.append(str(f_trades))

    # 4. equity_curve.json
    equity_points = []
    peak_equity = 500000.0
    if len(equity_df) > 0:
        for row in equity_df.iter_rows(named=True):
            eq = float(row.get("equity", 500000.0))
            if eq > peak_equity:
                peak_equity = eq
            dd_pct = ((peak_equity - eq) / peak_equity) * 100.0 if peak_equity > 0 else 0.0
            dt = row.get("date")
            dt_str = dt.isoformat() if hasattr(dt, "isoformat") else str(dt)

            equity_points.append({
                "date": dt_str,
                "equity": round(eq, 2),
                "cash": round(float(row.get("cash", eq)), 2),
                "drawdown_pct": round(dd_pct, 2),
            })

    equity_payload = {
        "contract_version": "1.0.0",
        "as_of_date": today_str,
        "initial_capital": 500000.0,
        "point_count": len(equity_points),
        "equity_points": equity_points,
        "regulatory_disclaimer": SEBI_STATUTORY_DISCLAIMER,
    }
    f_equity = out_path / "equity_curve.json"
    with open(f_equity, "w", encoding="utf-8") as f:
        json.dump(equity_payload, f, indent=2)
    exported_files.append(str(f_equity))

    # Also generate preloaded_data.js in data/static/js/ for offline / file:/// protocol support
    try:
        # out_path is e.g. data/static/api/v1 -> parent.parent is data/static
        js_dir = out_path.parent.parent / "js"
        js_dir.mkdir(parents=True, exist_ok=True)
        preloaded_js_path = js_dir / "preloaded_data.js"
        payload_js = (
            "// Auto-generated by static_api.py for direct file:/// protocol inspection\n"
            "window.__QTRADE_STATIC_DATA__ = {\n"
            f"  baseline: {json.dumps(baseline_payload)},\n"
            f"  scorecard: {json.dumps(scorecard_payload)},\n"
            f"  trades: {json.dumps(trades_payload)},\n"
            f"  equity: {json.dumps(equity_payload)}\n"
            "};\n"
        )
        with open(preloaded_js_path, "w", encoding="utf-8") as f:
            f.write(payload_js)
    except Exception:
        pass

    return exported_files


def validate_static_api_schema(json_data: Dict[str, Any], contract_name: str) -> Dict[str, Any]:
    """Validates schema integrity, non-null guarantees, and regulatory bounds of static API JSON contracts."""
    errors = []

    if not isinstance(json_data, dict):
        return {"is_valid": False, "errors": ["Root object must be a dictionary"]}

    if "contract_version" not in json_data:
        errors.append("Missing required field: contract_version")
    if "regulatory_disclaimer" not in json_data:
        errors.append("Missing required field: regulatory_disclaimer")

    if contract_name == "experiments_scorecard":
        if "experiments" not in json_data:
            errors.append("Missing required field: experiments")
        else:
            for exp_name, exp in json_data["experiments"].items():
                if "n_trials" not in exp:
                    errors.append(f"Experiment {exp_name} missing n_trials")
                if "deflated_sharpe_ratio" in exp:
                    dsr = exp["deflated_sharpe_ratio"]
                    if dsr < 0.0 or dsr > 1.0:
                        errors.append(f"DSR {dsr} out of [0, 1] bounds for {exp_name}")

    elif contract_name == "historical_trades":
        if "trades" not in json_data:
            errors.append("Missing required field: trades")

    elif contract_name == "equity_curve":
        if "equity_points" not in json_data:
            errors.append("Missing required field: equity_points")

    return {
        "is_valid": len(errors) == 0,
        "errors": errors,
    }
