# src/engine/regime.py
# Kailash Nadh Radical Simplicity & Dr. Ernest P. Chan / Euan Sinclair Market Regime Filter
# Evaluates NIFTY 50 macro trend (EMA50) and normalized realized volatility (ATR14/Close)

from typing import Any, Dict, List, Optional, Tuple
import polars as pl

from src.engine.metrics import compute_deflated_sharpe_ratio

# ponytail: ceiling is fixed NIFTY 50 EMA50 + ATR ratio, upgrade path is multi-index composite regime matrix (NIFTY + BANKNIFTY + Midcap)


def compute_nifty_regime_features(nifty_df: pl.DataFrame) -> pl.DataFrame:
    """Computes closed-window regime features for NIFTY 50 with zero forward lookahead.

    Features computed strictly up to Day T Close (15:30 IST):
    1. ema50: Trailing 50-day Exponential Moving Average of close.
    2. atr14: Trailing 14-day Average True Range.
    3. vol_regime_ratio: Normalized realized volatility (atr14 / close).
    """
    sorted_df = nifty_df.sort("date")

    exprs = []

    # 1. EMA 50
    if "ema50" not in sorted_df.columns:
        exprs.append(
            pl.col("close").ewm_mean(span=50).alias("ema50")
        )

    # 2. ATR 14
    if "atr14" not in sorted_df.columns:
        prev_close = pl.col("close").shift(1)
        tr1 = pl.col("high") - pl.col("low")
        tr2 = (pl.col("high") - prev_close).abs()
        tr3 = (pl.col("low") - prev_close).abs()
        true_range = pl.max_horizontal([tr1, tr2, tr3])
        exprs.append(
            true_range.rolling_mean(window_size=14).alias("atr14")
        )

    if exprs:
        result_df = sorted_df.with_columns(exprs)
    else:
        result_df = sorted_df

    # 3. Normalized Volatility Ratio
    if "vol_regime_ratio" not in result_df.columns:
        result_df = result_df.with_columns(
            (pl.col("atr14") / pl.col("close")).alias("vol_regime_ratio")
        )

    return result_df


def is_market_regime_favorable(
    close: float,
    ema50: float,
    atr14: float,
    vol_threshold: float = 0.025,
) -> Tuple[bool, Optional[str]]:
    """Evaluates whether market regime on Day T is favorable for long breakout execution.

    - Macro Trend Gate: Close > EMA50 (prevents buying during broad bear corrections).
    - Volatility Regime Gate: ATR14 / Close <= vol_threshold (prevents entering during panic turbulence).
    """
    if close <= ema50:
        return False, "REJECT_MACRO_DOWNTREND"

    if close > 0 and (atr14 / close) > vol_threshold:
        return False, "REJECT_HIGH_VOLATILITY"

    return True, None


def filter_by_market_regime(
    candidate_trades: pl.DataFrame,
    nifty_regime_df: pl.DataFrame,
    vol_threshold: float = 0.025,
) -> Tuple[pl.DataFrame, int, List[Dict[str, Any]]]:
    """Filters candidate breakout trade proposals against broad market regime.

    Retains candidates if and only if NIFTY 50 satisfies:
    1. Close > EMA50 (Macro Uptrend)
    2. ATR14 / Close <= vol_threshold (Normal Non-Panic Volatility)
    """
    if len(candidate_trades) == 0:
        return candidate_trades, 0, []

    # Ensure regime features are present
    regime_df = compute_nifty_regime_features(nifty_regime_df)

    # Join on date
    joined = candidate_trades.join(
        regime_df.select(["date", "close", "ema50", "atr14"]),
        on="date",
        how="left",
        suffix="_nifty",
    )

    retained_rows = []
    rejection_log = []
    rejections = 0

    for row in joined.iter_rows(named=True):
        nifty_close = row.get("close_nifty") if "close_nifty" in row else row.get("close")
        ema50 = row.get("ema50")
        atr14 = row.get("atr14")
        trade_id = row.get("trade_id")

        if nifty_close is None or ema50 is None or atr14 is None:
            # Fallback: retain if benchmark data is absent
            retained_rows.append(row)
            continue

        is_favorable, reason = is_market_regime_favorable(
            close=float(nifty_close),
            ema50=float(ema50),
            atr14=float(atr14),
            vol_threshold=vol_threshold,
        )

        if is_favorable:
            retained_rows.append(row)
        else:
            rejections += 1
            rejection_log.append({
                "trade_id": trade_id,
                "symbol": row.get("symbol"),
                "date": row.get("date"),
                "reason": reason,
            })

    if retained_rows:
        cols_to_keep = [col for col in candidate_trades.columns if col in retained_rows[0]]
        filtered_df = pl.DataFrame(retained_rows).select(cols_to_keep)
    else:
        filtered_df = candidate_trades.clear()

    return filtered_df, rejections, rejection_log


def evaluate_regime_filter_experiment(
    baseline_metrics: Dict[str, Any],
    experiment_metrics: Dict[str, Any],
    n_trials: int = 4,
) -> Dict[str, Any]:
    """Evaluates Experiment 3 against BASELINE.md §4 scientific win and disqualification rules."""
    # 1. Fatal Disqualifications (BASELINE.md §4.2)
    max_dd = experiment_metrics.get("max_drawdown_pct", 0.0)
    if max_dd > 12.0:
        return {
            "is_win": False,
            "decision": "REJECT",
            "disqualification": "DRAWDOWN_BLOWOUT",
            "reason": f"Max Drawdown {max_dd}% exceeds absolute 12.0% fatal ceiling",
        }

    avg_loss_to_win = experiment_metrics.get("avg_loss_to_win_ratio", 1.0)
    if avg_loss_to_win > 2.5:
        return {
            "is_win": False,
            "decision": "REJECT",
            "disqualification": "TAIL_RISK_NEGATIVE_SKEW",
            "reason": f"Average loss to win ratio {avg_loss_to_win} exceeds 2.5x tail risk limit",
        }

    net_expectancy = experiment_metrics.get("net_expectancy_atr", 0.0)
    if net_expectancy < 0.15:
        return {
            "is_win": False,
            "decision": "REJECT",
            "disqualification": "FRICTIONAL_DEGRADATION",
            "reason": f"Net Expectancy {net_expectancy} ATR drops below 0.15 ATR hurdle",
        }

    dsr = experiment_metrics.get("deflated_sharpe_ratio", 0.0)
    if dsr < 0.90:
        return {
            "is_win": False,
            "decision": "REJECT",
            "disqualification": "DSR_FAILURE",
            "reason": f"Deflated Sharpe Ratio {dsr} drops below 0.90 threshold",
        }

    # 2. Primary Scientific Win Criteria (BASELINE.md §4)
    base_calmar = baseline_metrics.get("calmar_ratio", 1.0)
    exp_calmar = experiment_metrics.get("calmar_ratio", 0.0)
    delta_calmar = (exp_calmar - base_calmar) / base_calmar if base_calmar > 0 else 0.0

    base_dd = baseline_metrics.get("max_drawdown_pct", 100.0)
    calmar_win = delta_calmar >= 0.20
    dd_win = max_dd <= base_dd
    expectancy_win = net_expectancy >= 0.20
    dsr_gate = dsr >= 0.95
    oos_years_gate = experiment_metrics.get("oos_profitable_years", 0) >= 4

    is_overall_win = calmar_win and dd_win and expectancy_win and dsr_gate and oos_years_gate

    return {
        "is_win": is_overall_win,
        "decision": "ADOPT" if is_overall_win else "REJECT",
        "delta_calmar_pct": round(delta_calmar * 100, 2),
        "max_drawdown_pct": max_dd,
        "net_expectancy_atr": net_expectancy,
        "deflated_sharpe_ratio": dsr,
        "n_trials": n_trials,
    }
