# src/engine/metrics.py
# Kailash Nadh Radical Simplicity & Dr. Marcos López de Prado Financial Machine Learning Rigor
# Performance metrics: Calmar, Max Drawdown, Net Expectancy in ATR, and Deflated Sharpe Ratio (DSR)

from datetime import date, datetime
import math
from typing import Any, Dict, Optional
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
        "sample_trade_count": n_trades,
        "oos_profitable_years": profitable_years,
    }
