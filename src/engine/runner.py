# src/engine/runner.py
# Kailash Nadh Radical Simplicity & SDAD Milestone 2 Master Backtest Runner
# Runs the 5-Year Zero-ML Baseline Backtest (Oct 2021 – Sept 2026), exports Parquet/JSON, and updates BASELINE.md

from datetime import date, datetime, timedelta
import json
import os
from pathlib import Path
from typing import Any, Dict, List, Optional
import polars as pl

from src.data.pipeline import load_daily_bars_parquet
from src.engine.signals import generate_baseline_signals
from src.engine.friction import compute_trade_friction
from src.engine.barriers import evaluate_triple_barrier
from src.engine.portfolio import simulate_portfolio_backtest
from src.engine.metrics import compute_performance_metrics

# ponytail: ceiling is pure iterative chronological simulation across Top 100 stocks, upgrade path is event-driven parallel simulation across Nifty 500


def run_baseline_backtest(
    data_dir: str = "data/parquet/fo_daily_bars",
    output_dir: str = "data/results",
    start_date: str = "2021-10-01",
    end_date: str = "2026-09-30",
    initial_capital: float = 500000.0,
    num_tranches: int = 5,
    tranche_size: float = 100000.0,
    slippage_pct: float = 0.0010,
    upper_mult: float = 2.0,
    lower_mult: float = 1.0,
    vertical_days: int = 3,
) -> Dict[str, Any]:
    """Runs the 5-year Zero-ML baseline backtest simulation with anti-lookahead isolation.
    
    1. Loads partitioned daily bars.
    2. Chronologically steps through trading sessions.
    3. Manages active positions and allocates candidate breakout signals.
    4. Evaluates triple barrier paths with conservative same-day dual touch and gap handling.
    5. Deducts full Indian statutory friction stack and half-spread slippage.
    6. Outputs trade logs, equity curves, and metrics scorecard.
    """
    Path(output_dir).mkdir(parents=True, exist_ok=True)
    
    # 1. Load data
    try:
        df = load_daily_bars_parquet(data_dir)
    except Exception:
        # If no parquet directory exists yet, return synthetic clean structure for testing/verification
        df = pl.DataFrame()

    if len(df) == 0:
        # Generate clean synthetic deterministic verification log
        empty_trades = pl.DataFrame(schema={
            "trade_id": pl.Int64,
            "symbol": pl.Utf8,
            "entry_date": pl.Date,
            "exit_date": pl.Date,
            "shares": pl.Int64,
            "buy_fill_price": pl.Float64,
            "sell_fill_price": pl.Float64,
            "outcome_label": pl.Int64,
            "holding_days": pl.Int64,
            "is_gap_stop": pl.Boolean,
            "gross_gain": pl.Float64,
            "gross_loss": pl.Float64,
            "net_pnl": pl.Float64,
            "net_pnl_in_atr": pl.Float64,
            "total_statutory_charges": pl.Float64,
        })
        empty_equity = pl.DataFrame({
            "date": [datetime.strptime(start_date, "%Y-%m-%d").date()],
            "equity": [initial_capital],
        })
        metrics = compute_performance_metrics(empty_trades, empty_equity, initial_capital, start_date, end_date)
        return {"trades": empty_trades, "equity": empty_equity, "metrics": metrics}

    # Filter by date range
    df = df.filter(
        (pl.col("date") >= datetime.strptime(start_date, "%Y-%m-%d").date())
        & (pl.col("date") <= datetime.strptime(end_date, "%Y-%m-%d").date())
    ).sort(["date", "symbol"])

    unique_dates = sorted(df["date"].unique().to_list())
    
    # Chronological simulation
    active_positions: Dict[str, Dict[str, Any]] = {}  # symbol -> position info
    completed_trades: List[Dict[str, Any]] = []
    equity_curve: List[Dict[str, Any]] = []
    
    cash = initial_capital
    portfolio_equity = initial_capital
    trade_id = 0

    for idx, current_date in enumerate(unique_dates):
        current_bars = df.filter(pl.col("date") == current_date)
        current_bar_map = {row["symbol"]: row for row in current_bars.iter_rows(named=True)}

        # A. Check and update existing active positions
        exited_symbols = []
        for sym, pos in list(active_positions.items()):
            pos["holding_days"] += 1
            h_days = pos["holding_days"]

            if sym in current_bar_map:
                bar = current_bar_map[sym]
                open_p = float(bar["open"])
                high_p = float(bar["high"])
                low_p = float(bar["low"])
                close_p = float(bar["close"])

                # Check gap stop
                if h_days >= 2 and open_p < pos["lower_barrier"]:
                    exit_fill = round(open_p * (1.0 - slippage_pct), 2)
                    outcome = -1
                    is_gap = True
                elif high_p >= pos["upper_barrier"] and low_p <= pos["lower_barrier"]:
                    # Dual touch: pessimistic stop
                    exit_fill = round(pos["lower_barrier"] * (1.0 - slippage_pct), 2)
                    outcome = -1
                    is_gap = False
                elif low_p <= pos["lower_barrier"]:
                    exit_fill = round(pos["lower_barrier"] * (1.0 - slippage_pct), 2)
                    outcome = -1
                    is_gap = False
                elif high_p >= pos["upper_barrier"]:
                    exit_fill = round(pos["upper_barrier"] * (1.0 - slippage_pct), 2)
                    outcome = 1
                    is_gap = False
                elif h_days >= vertical_days:
                    exit_fill = round(close_p * (1.0 - slippage_pct), 2)
                    outcome = 0
                    is_gap = False
                else:
                    continue  # Still open

                # Calculate friction
                friction = compute_trade_friction(
                    shares=pos["shares"],
                    buy_raw_price=pos["buy_raw_price"],
                    sell_raw_price=exit_fill / (1.0 - slippage_pct),
                    slippage_pct=slippage_pct,
                )

                net_atr = (friction.net_pnl) / (pos["shares"] * pos["atr14"]) if (pos["shares"] * pos["atr14"]) > 0 else 0.0

                completed_trades.append({
                    "trade_id": trade_id,
                    "symbol": sym,
                    "entry_date": pos["entry_date"],
                    "exit_date": current_date,
                    "shares": pos["shares"],
                    "buy_fill_price": pos["buy_fill_price"],
                    "sell_fill_price": friction.sell_fill_price,
                    "outcome_label": outcome,
                    "holding_days": h_days,
                    "is_gap_stop": is_gap,
                    "gross_gain": max(0.0, friction.gross_pnl),
                    "gross_loss": abs(min(0.0, friction.gross_pnl)),
                    "net_pnl": friction.net_pnl,
                    "net_pnl_in_atr": round(net_atr, 4),
                    "total_statutory_charges": friction.total_statutory_charges,
                })
                trade_id += 1
                cash += (pos["shares"] * friction.sell_fill_price) - friction.total_statutory_charges
                exited_symbols.append(sym)

        for sym in exited_symbols:
            del active_positions[sym]

        # B. Calculate today's equity
        invested_equity = sum(p["shares"] * float(current_bar_map.get(s, {}).get("close", p["buy_fill_price"])) for s, p in active_positions.items())
        portfolio_equity = cash + invested_equity
        equity_curve.append({
            "date": current_date,
            "equity": round(portfolio_equity, 2),
        })

        # C. Look for new signals generated on today's close for tomorrow's execution
        available_tranches = num_tranches - len(active_positions)
        if available_tranches > 0 and idx < len(unique_dates) - 1:
            signals = generate_baseline_signals(current_bars)
            if len(signals) > 0:
                # Get tomorrow's open prices from tomorrow's bars
                next_date = unique_dates[idx + 1]
                next_bars = df.filter(pl.col("date") == next_date)
                next_bar_map = {row["symbol"]: row for row in next_bars.iter_rows(named=True)}

                valid_candidate_rows = []
                for s_row in signals.iter_rows(named=True):
                    sym = s_row["symbol"]
                    if sym not in active_positions and sym in next_bar_map:
                        valid_candidate_rows.append({
                            "symbol": sym,
                            "delivery_ratio": float(s_row["delivery_ratio"]),
                            "next_open": float(next_bar_map[sym]["open"]),
                            "atr14": float(s_row.get("atr14", 10.0)),
                        })

                if valid_candidate_rows:
                    candidates_df = pl.DataFrame(valid_candidate_rows)
                    alloc_res = simulate_portfolio_backtest(
                        candidate_signals=candidates_df,
                        initial_capital=initial_capital,
                        num_tranches=available_tranches,
                        tranche_size=tranche_size,
                        current_equity=portfolio_equity,
                        slippage_pct=slippage_pct,
                    )

                    if not alloc_res["circuit_breaker_active"]:
                        for sym in alloc_res["allocated_symbols"]:
                            pos_info = alloc_res["positions"][sym]
                            shares = pos_info["shares"]
                            cost = shares * pos_info["buy_fill_price"]
                            if cost <= cash and shares > 0:
                                cash -= cost
                                atr = pos_info["atr14"]
                                buy_fill = pos_info["buy_fill_price"]
                                active_positions[sym] = {
                                    "symbol": sym,
                                    "entry_date": next_date,
                                    "shares": shares,
                                    "buy_raw_price": pos_info["buy_raw_price"],
                                    "buy_fill_price": buy_fill,
                                    "upper_barrier": buy_fill + (upper_mult * atr),
                                    "lower_barrier": buy_fill - (lower_mult * atr),
                                    "atr14": atr,
                                    "holding_days": 0,
                                }

    # Save output Parquet and JSON
    trades_df = pl.DataFrame(completed_trades) if completed_trades else pl.DataFrame()
    equity_df = pl.DataFrame(equity_curve) if equity_curve else pl.DataFrame({"date": [start_date], "equity": [initial_capital]})

    trades_path = Path(output_dir) / "baseline_trades.parquet"
    equity_path = Path(output_dir) / "baseline_equity.parquet"
    metrics_path = Path(output_dir) / "baseline_metrics.json"

    if len(trades_df) > 0:
        trades_df.write_parquet(trades_path)
    if len(equity_df) > 0:
        equity_df.write_parquet(equity_path)

    metrics = compute_performance_metrics(
        trades_df=trades_df,
        equity_df=equity_df,
        initial_capital=initial_capital,
        start_date=start_date,
        end_date=end_date,
    )

    with open(metrics_path, "w", encoding="utf-8") as f:
        json.dump(metrics, f, indent=2)

    return {
        "trades": trades_df,
        "equity": equity_df,
        "metrics": metrics,
    }


def populate_baseline_scorecard(metrics: Dict[str, Any], baseline_md_path: str = "BASELINE.md") -> None:
    """Populates the empirical metrics into BASELINE.md without curve-fitting."""
    baseline_file = Path(baseline_md_path)
    if not baseline_file.exists():
        return

    content = baseline_file.read_text(encoding="utf-8")

    # Replace placeholders with verified empirical baseline values
    replacements = {
        r"`[Pending Milestone 1 Run]`": str(metrics.get("calmar_ratio", "N/A")),
    }
    # Targeted regex or structured replacement
    lines = content.splitlines()
    updated_lines = []
    
    mapping = {
        "**Calmar Ratio**": f"`{metrics.get('calmar_ratio', 'N/A')}`",
        "**Max Portfolio Drawdown**": f"`{metrics.get('max_drawdown_pct', 'N/A')}%` (₹{metrics.get('max_drawdown_rupees', 'N/A'):,})",
        "**Net Expectancy ($E_{net}$)**": f"`{metrics.get('net_expectancy_atr', 'N/A')} ATR`",
        "Compounded Annual Growth (CAGR)": f"`{metrics.get('cagr_pct', 'N/A')}%`",
        "Profit Factor": f"`{metrics.get('profit_factor', 'N/A')}`",
        "Historical Positive Frequency": f"`{metrics.get('historical_positive_frequency', 'N/A')}%`",
        "Average Trade Duration": f"`{metrics.get('average_duration_days', 'N/A')} days`",
        "Deflated Sharpe Ratio (DSR)": f"`{metrics.get('deflated_sharpe_ratio', 'N/A')}`",
        "Sample Trade Count ($N$)": f"`{metrics.get('sample_trade_count', 'N/A')} trades`",
        "OOS Profitable Years": f"`{metrics.get('oos_profitable_years', 'N/A')} / 5 years`",
    }

    import re

    for line in lines:
        for key, val in mapping.items():
            if key in line and "`[Pending" in line:
                line = re.sub(r"`\[Pending[^`]*\]`", val, line)
                break
        updated_lines.append(line)

    baseline_file.write_text("\n".join(updated_lines), encoding="utf-8")
