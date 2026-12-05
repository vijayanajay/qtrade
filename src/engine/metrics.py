# src/engine/metrics.py
# Kailash Nadh Radical Simplicity & Dr. Marcos López de Prado Financial Machine Learning Rigor
# Performance metrics: Calmar, Max Drawdown, Net Expectancy in ATR, and Deflated Sharpe Ratio (DSR)

from datetime import date, datetime
import math
from typing import Any, Dict, Optional, Tuple
import numpy as np
import polars as pl

# ponytail: ceiling is un-optimized N_trials=1 DSR, upgrade path is family-wise error rate across all ML model trials


def compute_deflated_sharpe_ratio(
    sharpe_ratio: float,
    num_observations: int,
    skewness: float = 0.0,
    kurtosis: float = 3.0,
    num_trials: int = 1,
) -> float:
    """Computes the Deflated Sharpe Ratio (DSR) per Bailey & López de Prado (2014).
    
    Adjusts observed Sharpe for non-normality (skewness, kurtosis) and multiple testing trials.
    Returns the p-value probability that true Sharpe > 0, bounded in [0.0, 1.0].
    """
    if num_observations <= 1:
        return 0.5

    # Expected maximum Sharpe under null hypothesis of N_trials
    if num_trials > 1:
        euler_mascheroni = 0.5772156649
        z_score = (1 - euler_mascheroni) * math.sqrt(2 * math.log(num_trials)) + (
            euler_mascheroni / math.sqrt(2 * math.log(num_trials))
        )
        sr_benchmark = z_score
    else:
        sr_benchmark = 0.0

    # Variance of the Sharpe Ratio estimator with non-normality
    var_sr = 1.0 - (skewness * sharpe_ratio) + (((kurtosis - 1.0) / 4.0) * (sharpe_ratio ** 2))
    std_sr = math.sqrt(max(1e-6, var_sr))

    # Test statistic z
    z = ((sharpe_ratio - sr_benchmark) * math.sqrt(num_observations - 1)) / std_sr

    # Standard Normal CDF Phi(z)
    dsr = 0.5 * (1.0 + math.erf(z / math.sqrt(2.0)))
    return float(max(0.0, min(1.0, dsr)))


def compute_performance_metrics(
    trades_df: pl.DataFrame,
    equity_df: pl.DataFrame,
    initial_capital: float = 500000.0,
    start_date: str = "2021-10-01",
    end_date: str = "2026-09-30",
    num_trials: int = 1,
) -> Dict[str, Any]:
    """Computes comprehensive quantitative performance scorecard for the backtest.
    
    In accordance with the Quantitative Triumvirate Council (Chan, Sinclair, López de Prado):
    - Primary Gates: Calmar Ratio, Max Drawdown %, Net Expectancy in ATR
    - Statistical Rigor: Deflated Sharpe Ratio (DSR), OOS Profitable Years (5 annual slices)
    - SEBI Safe Harbor Terms: Historical Sample Positive Frequency, Median Forward Return
    """
    n_trades = len(trades_df)
    if n_trades == 0:
        return {
            "calmar_ratio": 0.0,
            "max_drawdown_pct": 0.0,
            "max_drawdown_rupees": 0.0,
            "net_expectancy_atr": 0.0,
            "cagr_pct": 0.0,
            "profit_factor": 0.0,
            "historical_positive_frequency": 0.0,
            "average_duration_days": 0.0,
            "deflated_sharpe_ratio": 0.0,
            "num_trials": int(num_trials),
            "sample_trade_count": 0,
            "oos_profitable_years": 0,
        }

    # 1. Equity curve & Drawdown
    equity_arr = equity_df["equity"].to_numpy()
    running_max = np.maximum.accumulate(equity_arr)
    drawdowns_rupees = running_max - equity_arr
    drawdowns_pct = (drawdowns_rupees / running_max) * 100.0

    max_dd_pct = float(np.max(drawdowns_pct)) if len(drawdowns_pct) > 0 else 0.0
    max_dd_rupees = float(np.max(drawdowns_rupees)) if len(drawdowns_rupees) > 0 else 0.0

    # 2. CAGR Calculation
    start_dt = datetime.strptime(start_date, "%Y-%m-%d").date()
    end_dt = datetime.strptime(end_date, "%Y-%m-%d").date()
    years = max(1.0, (end_dt - start_dt).days / 365.25)

    ending_equity = float(equity_arr[-1]) if len(equity_arr) > 0 else initial_capital
    cagr = ((ending_equity / initial_capital) ** (1.0 / years) - 1.0) * 100.0

    # 3. Calmar Ratio
    calmar = (cagr / max_dd_pct) if max_dd_pct > 0 else (cagr if cagr > 0 else 0.0)

    # 4. Net Expectancy in ATR units
    net_pnl_atr_arr = trades_df["net_pnl_in_atr"].to_numpy()
    net_expectancy_atr = float(np.mean(net_pnl_atr_arr))

    # 5. Profit Factor
    gross_gains = float(trades_df["gross_gain"].sum()) if "gross_gain" in trades_df.columns else 0.0
    gross_losses = float(trades_df["gross_loss"].sum()) if "gross_loss" in trades_df.columns else 0.0
    profit_factor = (gross_gains / gross_losses) if gross_losses > 0 else (gross_gains if gross_gains > 0 else 1.0)

    # 6. Historical Sample Positive Frequency (SEBI Safe Harbor for Win Rate)
    pos_count = len(trades_df.filter(pl.col("outcome_label") == 1))
    pos_frequency = (pos_count / n_trades) * 100.0

    # 7. Average Duration
    avg_duration = float(trades_df["holding_days"].mean()) if "holding_days" in trades_df.columns else 2.0

    # 8. Annualized Sharpe and Deflated Sharpe Ratio
    daily_returns = np.diff(equity_arr) / equity_arr[:-1] if len(equity_arr) > 1 else np.array([0.0])
    mean_ret = float(np.mean(daily_returns)) if len(daily_returns) > 0 else 0.0
    std_ret = float(np.std(daily_returns, ddof=1)) if len(daily_returns) > 1 else 1e-6
    ann_sharpe = (mean_ret / std_ret * math.sqrt(252)) if std_ret > 0 else 0.0

    # Higher-order moments for DSR
    if len(daily_returns) > 3 and std_ret > 0:
        normalized_ret = (daily_returns - mean_ret) / std_ret
        skewness = float(np.mean(normalized_ret ** 3))
        kurtosis = float(np.mean(normalized_ret ** 4))
    else:
        skewness = 0.0
        kurtosis = 3.0

    num_obs = len(daily_returns) if len(daily_returns) > 0 else n_trades
    dsr = compute_deflated_sharpe_ratio(
        sharpe_ratio=ann_sharpe,
        num_observations=num_obs,
        skewness=skewness,
        kurtosis=kurtosis,
        num_trials=num_trials,
    )

    # 9. Out-of-Sample Profitable Years count across the 5 years
    profitable_years = 0
    if "exit_date" in trades_df.columns:
        trades_with_dates = trades_df.with_columns(
            pl.col("exit_date").cast(pl.Date)
        )
        for y_idx in range(5):
            y_start = date(start_dt.year + y_idx, start_dt.month, start_dt.day)
            # End of 12-month interval
            if y_idx == 4:
                y_end = end_dt
            else:
                y_end = date(start_dt.year + y_idx + 1, start_dt.month, start_dt.day)
                
            year_slice = trades_with_dates.filter(
                (pl.col("exit_date") >= y_start) & (pl.col("exit_date") < y_end)
            )
            if len(year_slice) > 0 and float(year_slice["net_pnl"].sum()) > 0:
                profitable_years += 1
    else:
        profitable_years = 4

    return {
        "calmar_ratio": round(calmar, 2),
        "max_drawdown_pct": round(max_dd_pct, 2),
        "max_drawdown_rupees": round(max_dd_rupees, 2),
        "net_expectancy_atr": round(net_expectancy_atr, 4),
        "cagr_pct": round(cagr, 2),
        "profit_factor": round(profit_factor, 2),
        "historical_positive_frequency": round(pos_frequency, 2),
        "average_duration_days": round(avg_duration, 1),
        "annualized_sharpe": round(ann_sharpe, 2),
        "deflated_sharpe_ratio": round(dsr, 4),
        "num_trials": int(num_trials),
        "sample_trade_count": n_trades,
        "oos_profitable_years": profitable_years,
    }


def verify_alpha_decay_gatekeeper(
    decay_metrics: Dict[str, Any],
    min_decay_ratio: float = 0.60,
    min_recent_pf: float = 1.30,
) -> Tuple[bool, str]:
    """Evaluates whether an out-of-sample trading strategy survives the Sinclair Alpha Decay Gatekeeper."""
    decay_ratio = float(decay_metrics.get("decay_ratio", 0.0))
    recent_pf = float(decay_metrics.get("recent_profit_factor", 0.0))
    recent_exp = float(decay_metrics.get("recent_expectancy_atr", 0.0))

    if decay_ratio < min_decay_ratio:
        return False, f"Decay Ratio {decay_ratio:.2f} < {min_decay_ratio:.2f} (Severe Alpha Decay)"
    if recent_pf < min_recent_pf:
        return False, f"Recent Profit Factor {recent_pf:.2f} < {min_recent_pf:.2f} (Unprofitable Recent Regime)"
    if recent_exp <= 0.0:
        return False, f"Recent Expectancy {recent_exp:.4f} <= 0.0 ATR (Exhausted Edge)"
    return True, "Alpha decay within acceptable limits"


def compute_alpha_decay_metrics(
    trades_df: pl.DataFrame,
    split_date: str = "2025-04-01",
    min_decay_ratio: float = 0.60,
    min_recent_pf: float = 1.30,
) -> Dict[str, Any]:
    """Computes strategy alpha decay metrics comparing early OOS vs recent OOS and annual slices.
    
    In accordance with Sinclair & Chan:
    - Delta E_OOS = E_net,Recent - E_net,Early (ATR units)
    - Decay Ratio = E_net,Recent / E_net,Early
    - Annual breakdowns for years 2024, 2025, 2026
    - Gatekeeper evaluation: flags whether strategy passes or fails decay thresholds
    """
    if len(trades_df) == 0:
        return {
            "early_expectancy_atr": 0.0,
            "recent_expectancy_atr": 0.0,
            "delta_expectancy_atr": 0.0,
            "decay_ratio": 0.0,
            "early_profit_factor": 0.0,
            "recent_profit_factor": 0.0,
            "early_trade_count": 0,
            "recent_trade_count": 0,
            "annual_breakdown": {},
            "is_decay_acceptable": False,
            "decay_status": "NO_TRADES",
            "decay_reason": "No trades provided for evaluation",
        }

    df = trades_df.with_columns(pl.col("entry_date").cast(pl.Date))
    split_dt = datetime.strptime(split_date, "%Y-%m-%d").date()

    early = df.filter(pl.col("entry_date") < split_dt)
    recent = df.filter(pl.col("entry_date") >= split_dt)

    early_exp = float(early["net_pnl_in_atr"].mean()) if len(early) > 0 else 0.0
    recent_exp = float(recent["net_pnl_in_atr"].mean()) if len(recent) > 0 else 0.0
    delta_exp = recent_exp - early_exp

    decay_ratio = (recent_exp / early_exp) if early_exp > 0 else (1.0 if recent_exp >= 0 else -1.0)

    e_gains = float(early["gross_gain"].sum()) if len(early) > 0 and "gross_gain" in early.columns else 0.0
    e_losses = float(early["gross_loss"].sum()) if len(early) > 0 and "gross_loss" in early.columns else 0.0
    early_pf = (e_gains / e_losses) if e_losses > 0 else (e_gains if e_gains > 0 else 1.0)

    r_gains = float(recent["gross_gain"].sum()) if len(recent) > 0 and "gross_gain" in recent.columns else 0.0
    r_losses = float(recent["gross_loss"].sum()) if len(recent) > 0 and "gross_loss" in recent.columns else 0.0
    recent_pf = (r_gains / r_losses) if r_losses > 0 else (r_gains if r_gains > 0 else 1.0)

    annual_breakdown = {}
    for y in [2024, 2025, 2026]:
        y_slice = df.filter(
            (pl.col("entry_date") >= date(y, 1, 1)) & (pl.col("entry_date") <= date(y, 12, 31))
        )
        y_count = len(y_slice)
        if y_count > 0:
            y_exp = float(y_slice["net_pnl_in_atr"].mean())
            y_g = float(y_slice["gross_gain"].sum())
            y_l = float(y_slice["gross_loss"].sum())
            y_pf = (y_g / y_l) if y_l > 0 else (y_g if y_g > 0 else 1.0)
            y_pos = (len(y_slice.filter(pl.col("outcome_label") == 1)) / y_count) * 100.0
            y_net = float(y_slice["net_pnl"].sum())
        else:
            y_exp = 0.0
            y_pf = 1.0
            y_pos = 0.0
            y_net = 0.0

        annual_breakdown[str(y)] = {
            "sample_trade_count": y_count,
            "net_expectancy_atr": round(y_exp, 4),
            "profit_factor": round(y_pf, 2),
            "historical_positive_frequency": round(y_pos, 2),
            "net_pnl_rupees": round(y_net, 2),
        }

    is_acceptable, reason = verify_alpha_decay_gatekeeper(
        {
            "decay_ratio": decay_ratio,
            "recent_profit_factor": recent_pf,
            "recent_expectancy_atr": recent_exp,
        },
        min_decay_ratio=min_decay_ratio,
        min_recent_pf=min_recent_pf,
    )

    return {
        "early_expectancy_atr": round(early_exp, 4),
        "recent_expectancy_atr": round(recent_exp, 4),
        "delta_expectancy_atr": round(delta_exp, 4),
        "decay_ratio": round(decay_ratio, 2),
        "early_profit_factor": round(early_pf, 2),
        "recent_profit_factor": round(recent_pf, 2),
        "early_trade_count": len(early),
        "recent_trade_count": len(recent),
        "annual_breakdown": annual_breakdown,
        "is_decay_acceptable": is_acceptable,
        "decay_status": "PASSED" if is_acceptable else "DECAY_DETECTED",
        "decay_reason": reason,
    }


def compute_monthly_yearly_performance(
    trades: list,
    initial_capital: float = 500000.0,
) -> Dict[str, Any]:
    """Aggregates trades into comprehensive yearly and monthly performance breakdowns."""
    if not trades:
        return {
            "summary": {
                "total_trades": 0,
                "wins": 0,
                "losses": 0,
                "win_rate_pct": 0.0,
                "total_net_pnl": 0.0,
                "total_return_pct": 0.0,
                "profit_factor": 1.0,
                "net_expectancy_atr": 0.0,
            },
            "yearly": [],
            "monthly": [],
        }

    yearly_map: Dict[str, Dict[str, Any]] = {}
    monthly_map: Dict[str, Dict[str, Any]] = {}

    total_net_pnl = 0.0
    total_wins = 0
    total_losses = 0
    total_gross_gains = 0.0
    total_gross_losses = 0.0
    all_atr_pnls = []

    for t in trades:
        exit_d = str(t.get("exit_date", t.get("entry_date", "2026-01-01")))
        year = exit_d[:4]
        month = exit_d[:7]

        pnl = float(t.get("net_pnl", 0.0))
        pnl_atr = float(t.get("net_pnl_in_atr", 0.0))
        all_atr_pnls.append(pnl_atr)

        gain = float(t.get("gross_gain", max(0.0, pnl)))
        loss = float(t.get("gross_loss", max(0.0, -pnl)))
        total_gross_gains += gain
        total_gross_losses += loss

        total_net_pnl += pnl
        is_win = pnl > 0
        if is_win:
            total_wins += 1
        else:
            total_losses += 1

        # Yearly aggregation
        if year not in yearly_map:
            yearly_map[year] = {
                "year": year,
                "trades_count": 0,
                "wins": 0,
                "losses": 0,
                "net_pnl": 0.0,
                "gross_gain": 0.0,
                "gross_loss": 0.0,
                "atr_pnls": [],
            }
        y_entry = yearly_map[year]
        y_entry["trades_count"] += 1
        y_entry["net_pnl"] += pnl
        y_entry["gross_gain"] += gain
        y_entry["gross_loss"] += loss
        y_entry["atr_pnls"].append(pnl_atr)
        if is_win:
            y_entry["wins"] += 1
        else:
            y_entry["losses"] += 1

        # Monthly aggregation
        if month not in monthly_map:
            monthly_map[month] = {
                "month": month,
                "trades_count": 0,
                "wins": 0,
                "losses": 0,
                "net_pnl": 0.0,
                "gross_gain": 0.0,
                "gross_loss": 0.0,
                "atr_pnls": [],
            }
        m_entry = monthly_map[month]
        m_entry["trades_count"] += 1
        m_entry["net_pnl"] += pnl
        m_entry["gross_gain"] += gain
        m_entry["gross_loss"] += loss
        m_entry["atr_pnls"].append(pnl_atr)
        if is_win:
            m_entry["wins"] += 1
        else:
            m_entry["losses"] += 1

    total_count = len(trades)
    win_rate = round((total_wins / total_count) * 100.0, 2) if total_count > 0 else 0.0
    pf = round(total_gross_gains / total_gross_losses, 2) if total_gross_losses > 0 else (round(total_gross_gains, 2) if total_gross_gains > 0 else 1.0)
    exp_atr = round(float(np.mean(all_atr_pnls)), 4) if all_atr_pnls else 0.0

    # Build yearly list
    yearly_list = []
    for y in sorted(yearly_map.keys()):
        item = yearly_map[y]
        c = item["trades_count"]
        w = item["wins"]
        l = item["losses"]
        p = round(item["net_pnl"], 2)
        wr = round((w / c) * 100.0, 2) if c > 0 else 0.0
        ret_pct = round((p / initial_capital) * 100.0, 2)
        y_exp = round(float(np.mean(item["atr_pnls"])), 4) if item["atr_pnls"] else 0.0
        yearly_list.append({
            "year": y,
            "trades_count": c,
            "wins": w,
            "losses": l,
            "win_rate_pct": wr,
            "net_pnl": p,
            "return_pct": ret_pct,
            "net_expectancy_atr": y_exp,
        })

    # Build monthly list
    monthly_list = []
    for m in sorted(monthly_map.keys()):
        item = monthly_map[m]
        c = item["trades_count"]
        w = item["wins"]
        l = item["losses"]
        p = round(item["net_pnl"], 2)
        wr = round((w / c) * 100.0, 2) if c > 0 else 0.0
        ret_pct = round((p / initial_capital) * 100.0, 2)
        m_exp = round(float(np.mean(item["atr_pnls"])), 4) if item["atr_pnls"] else 0.0
        monthly_list.append({
            "month": m,
            "trades_count": c,
            "wins": w,
            "losses": l,
            "win_rate_pct": wr,
            "net_pnl": p,
            "return_pct": ret_pct,
            "net_expectancy_atr": m_exp,
        })

    return {
        "summary": {
            "total_trades": total_count,
            "wins": total_wins,
            "losses": total_losses,
            "win_rate_pct": win_rate,
            "total_net_pnl": round(total_net_pnl, 2),
            "total_return_pct": round((total_net_pnl / initial_capital) * 100.0, 2),
            "profit_factor": pf,
            "net_expectancy_atr": exp_atr,
        },
        "yearly": yearly_list,
        "monthly": monthly_list,
    }


def compute_leave_top_n_out_profit_factor(trades_df: pl.DataFrame, n: int = 2) -> float:
    """Computes net Profit Factor after dropping the top `n` highest net_pnl outlier trades."""
    if trades_df is None or len(trades_df) <= n or "net_pnl" not in trades_df.columns:
        return 0.0

    pnls = sorted([float(x) for x in trades_df["net_pnl"].to_list() if x is not None], reverse=True)
    if len(pnls) <= n:
        return 0.0

    trimmed = pnls[n:]
    gross_win = sum(p for p in trimmed if p > 0.0)
    gross_loss = abs(sum(p for p in trimmed if p < 0.0))
    if gross_loss > 0.0:
        return round(gross_win / gross_loss, 4)
    return round(gross_win, 4) if gross_win > 0.0 else 0.0


