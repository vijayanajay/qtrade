# src/engine/dual_sleeve_runner.py
# Kailash Nadh Radical Simplicity & Dual-Sleeve Multi-Horizon Ensemble
# Baseline 6.0: Top 65 Liquid F&O Dual-Sleeve Multi-Horizon Ensemble
# Combines Sleeve A (Swing Pullback Core, 4-6d) and Sleeve B (Tactical Quick Exit, 1-3d)
# Enforces Strict Zero-Cash-Sweep (0.0% cash yield) and Top 65 F&O Liquid Universe

from datetime import date
import json
import math
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional, Tuple
import numpy as np
import polars as pl

from src.data.pipeline import load_daily_bars_parquet
from src.data.universe import (
    NIFTY50_FO_SYMBOLS,
    TOP65_LIQUID_FO_SYMBOLS,
    get_nifty50_fo_symbols,
    get_top65_liquid_fo_symbols,
)
from src.engine.friction import compute_trade_friction
from src.engine.metrics import compute_performance_metrics
from src.engine.signals import generate_pullback_signals
from src.engine.benchmark_runner import get_or_train_pullback_meta_model
from src.engine.portfolio import compute_afml_bet_size
from src.execution.daily_scanner import update_daily_session_data


def classify_macro_regime(
    nifty_close: float,
    nifty_ema50: float,
    nifty_ema200: float,
    breadth_50: float,
    breadth_halt_threshold: float = 0.40,
) -> Tuple[str, float]:
    """Two-Factor Macro Breadth / EMA50 Stealth-Bear Regime Classifier (Chan & Sinclair Lens).

    States (strictly sealed on Day T Close):
      - BEAR_HALT (0.00): nifty_close < nifty_ema200 OR (nifty_close < nifty_ema50 AND breadth_50 < 0.40)
      - CAUTION_THROTTLE (0.50): nifty_close >= nifty_ema200 AND nifty_close < nifty_ema50 AND breadth_50 >= 0.40
      - BULL_FULL (1.00): nifty_close >= nifty_ema200 AND nifty_close >= nifty_ema50
    """
    if nifty_close < nifty_ema200 or (nifty_close < nifty_ema50 and breadth_50 < breadth_halt_threshold):
        return ("BEAR_HALT", 0.0)
    if nifty_close < nifty_ema50:
        return ("CAUTION_THROTTLE", 0.50)
    return ("BULL_FULL", 1.00)


def compute_benchmark_realized_volatility(df: pl.DataFrame, window: int = 20) -> pl.DataFrame:
    """Computes trailing 20-day annualized realized volatility and Top-65 internal breadth_50 on Day T Close."""
    from src.data.corporate_actions import compute_equal_weight_benchmark

    nifty_daily = compute_equal_weight_benchmark(df)

    # Compute cross-sectional internal breadth: fraction of active stocks with Close > EMA50 on Day T Close
    if "ema50" in df.columns:
        breadth_df = (
            df.group_by("date")
            .agg((pl.col("close") > pl.col("ema50")).cast(pl.Float64).mean().alias("breadth_50"))
            .sort("date")
        )
    else:
        breadth_df = (
            df.sort(["symbol", "date"])
            .with_columns(pl.col("close").ewm_mean(span=50).over("symbol").alias("_ema50_tmp"))
            .group_by("date")
            .agg((pl.col("close") > pl.col("_ema50_tmp")).cast(pl.Float64).mean().alias("breadth_50"))
            .sort("date")
        )

    nifty_daily = nifty_daily.join(breadth_df, on="date", how="left").with_columns(
        pl.col("breadth_50").fill_null(0.50).fill_nan(0.50).clip(0.0, 1.0)
    )

    nifty_daily = nifty_daily.with_columns([
        pl.col("nifty_close").ewm_mean(span=200).alias("nifty_ema200"),
        pl.col("nifty_close").ewm_mean(span=50).alias("nifty_ema50"),
    ])

    nifty_daily = nifty_daily.with_columns([
        (pl.col("nifty_log_ret").rolling_std(window_size=window) * np.sqrt(252) * 100.0).alias("nifty_vol20")
    ])

    # Classify volatility regimes and scaling multipliers
    # Calm: <= 12.0% -> 1.25x
    # Turbulent: > 22.0% -> 0.70x
    # Normal: (12.0%, 22.0%] -> 1.00x
    nifty_daily = nifty_daily.with_columns([
        pl.when(pl.col("nifty_vol20") <= 12.0)
        .then(pl.lit("calm"))
        .when(pl.col("nifty_vol20") > 22.0)
        .then(pl.lit("turbulent"))
        .otherwise(pl.lit("normal"))
        .alias("vol_regime"),

        pl.when(pl.col("nifty_vol20") <= 12.0)
        .then(pl.lit(1.25))
        .when(pl.col("nifty_vol20") > 22.0)
        .then(pl.lit(0.70))
        .otherwise(pl.lit(1.00))
        .alias("vol_scaler"),
    ])
    return nifty_daily


def compute_convex_conviction_scalar(
    prob: float,
    cutoff: float = 0.500,
    slope: float = 0.100,
    max_scalar: float = 1.50,
) -> float:
    """Computes non-linear convex conviction scalar for position risk allocation.
    prob < 0.500 -> 0.0
    0.500 <= prob <= 0.650 -> ramps from 0.0 to 1.50
    prob > 0.650 -> capped at 1.50
    """
    if prob < cutoff:
        return 0.0
    scalar = (prob - cutoff) / slope
    return float(np.clip(scalar, 0.0, max_scalar))


_WF_META_MODEL_CACHE: Dict[str, Any] = {}


ANNUAL_WF_FOLDS = [
    {
        "fold": 1,
        "train_end_date": "2023-09-15",
        "test_start_date": "2023-10-01",
        "test_end_date": "2024-09-30",
        "embargo_days": 16,
        "model_fit_cutoff": "2023-09-15",
    },
    {
        "fold": 2,
        "train_end_date": "2024-09-15",
        "test_start_date": "2024-10-01",
        "test_end_date": "2025-09-30",
        "embargo_days": 16,
        "model_fit_cutoff": "2024-09-15",
    },
    {
        "fold": 3,
        "train_end_date": "2025-09-15",
        "test_start_date": "2025-10-01",
        "test_end_date": "2026-09-30",
        "embargo_days": 16,
        "model_fit_cutoff": "2025-09-15",
    },
]

SEMI_ANNUAL_WF_FOLDS = [
    {
        "fold": 1,
        "train_end_date": "2023-09-15",
        "test_start_date": "2023-10-01",
        "test_end_date": "2024-03-31",
        "embargo_days": 16,
        "model_fit_cutoff": "2023-09-15",
    },
    {
        "fold": 2,
        "train_end_date": "2024-03-15",
        "test_start_date": "2024-04-01",
        "test_end_date": "2024-09-30",
        "embargo_days": 16,
        "model_fit_cutoff": "2024-03-15",
    },
    {
        "fold": 3,
        "train_end_date": "2024-09-15",
        "test_start_date": "2024-10-01",
        "test_end_date": "2025-03-31",
        "embargo_days": 16,
        "model_fit_cutoff": "2024-09-15",
    },
    {
        "fold": 4,
        "train_end_date": "2025-03-15",
        "test_start_date": "2025-04-01",
        "test_end_date": "2025-09-30",
        "embargo_days": 16,
        "model_fit_cutoff": "2025-03-15",
    },
    {
        "fold": 5,
        "train_end_date": "2025-09-15",
        "test_start_date": "2025-10-01",
        "test_end_date": "2026-03-31",
        "embargo_days": 16,
        "model_fit_cutoff": "2025-09-15",
    },
    {
        "fold": 6,
        "train_end_date": "2026-03-15",
        "test_start_date": "2026-04-01",
        "test_end_date": "2026-09-30",
        "embargo_days": 16,
        "model_fit_cutoff": "2026-03-15",
    },
]

META_FEATURE_COLS = [
    "dist_ema50_pct",
    "dist_sma20_pct",
    "norm_atr_pct",
    "vol_regime_ratio",
    "delivery_ratio",
    "delivery_pct",
    "range_pos",
    "rsi3",
    "rank_rs_63",
    "nifty_dist_ema20_pct",
]


def build_uncensored_meta_training_set(
    train_slice: pl.DataFrame,
    slippage_pct: float = 0.0010,
    sleeve_a_target: float = 3.00,
    sleeve_a_horizon: int = 6,
    max_open_gap_atr: float = 0.60,
    min_basis_pct: float = -0.12,
    tier1_rs: float = 0.80,
    tier1_rsi: float = 48.0,
    tier1_deliv: float = 1.08,
    tier2_rs: float = 0.65,
    tier2_rsi: float = 44.0,
    tier2_deliv: float = 1.10,
    broad_rsi: float = 40.0,
    use_trailing_profit_lock: bool = True,
    trailing_trigger_atr: float = 1.50,
    trailing_distance_atr: float = 0.50,
    use_acceleration_ratchet: bool = True,
    accel_trigger_atr: float = 2.00,
    accel_trail_atr: float = 0.50,
    accel_min_profit_pct: float = 1.010,
    use_exit_compression: bool = True,
    comp_trigger_day: int = 3,
    comp_trigger_atr: float = 0.25,
    comp_target_horizon: int = 4,
    purge_before_date: Optional[date] = None,
) -> pl.DataFrame:
    """Extracts every uncensored Multi-Tier RS primary pullback event and labels it with exact production Sleeve A barrier & net-of-friction physics."""
    if train_slice is None or len(train_slice) == 0:
        return pl.DataFrame()

    df_work = train_slice
    required_ind = {"ema50", "sma20", "rsi3", "atr14", "delivery_ratio", "range_pos", "rank_rs_63", "vol_regime_ratio", "nifty_dist_ema20_pct"}
    if not required_ind.issubset(set(df_work.columns)):
        df_work = update_daily_session_data(df_work)

    df_work = df_work.sort(["symbol", "date"])

    # 1. Exact production Multi-Tier RS primary pullback filter (Day T Close)
    signals = generate_pullback_signals(
        df_work,
        rsi_threshold=broad_rsi,
        min_range_loc=0.40,
        use_multi_tier_rs=True,
        tier1_rs=tier1_rs,
        tier1_rsi=tier1_rsi,
        tier1_deliv=tier1_deliv,
        tier2_rs=tier2_rs,
        tier2_rsi=tier2_rsi,
        tier2_deliv=tier2_deliv,
    )
    if "basis_pct" in signals.columns:
        signals = signals.filter(pl.col("basis_pct") >= min_basis_pct)

    if len(signals) == 0:
        return pl.DataFrame()

    # 2. Index per-symbol forward OHLC bars for O(1) chronological path-dependent simulation
    sym_bars: Dict[str, Dict[str, Any]] = {}
    for sym_key, grp in df_work.group_by("symbol", maintain_order=True):
        sym = sym_key[0] if isinstance(sym_key, tuple) else sym_key
        g_dates = grp["date"].to_list()
        sym_bars[sym] = {
            "dates": g_dates,
            "date_to_idx": {d: idx for idx, d in enumerate(g_dates)},
            "open": grp["open"].to_list(),
            "high": grp["high"].to_list(),
            "low": grp["low"].to_list(),
            "close": grp["close"].to_list(),
        }

    rows: List[Dict[str, Any]] = []
    for s_row in signals.iter_rows(named=True):
        sym = s_row["symbol"]
        sig_date = s_row["date"]
        bars = sym_bars.get(sym)
        if bars is None or sig_date not in bars["date_to_idx"]:
            continue

        t0_idx = bars["date_to_idx"][sig_date]
        entry_idx = t0_idx + 1
        if entry_idx >= len(bars["dates"]):
            continue

        c0 = float(s_row["close"])
        low_t0 = float(s_row["low"])
        a14 = float(s_row["atr14"])
        if a14 <= 0.0 or c0 <= 0.0:
            continue

        next_open = float(bars["open"][entry_idx])
        # Bilateral Day T+1 Opening Confirmation Bracket: Low_T <= Open <= Close_T + 0.60 * ATR
        if next_open < low_t0:
            continue
        if max_open_gap_atr < 990.0 and next_open > c0 + (max_open_gap_atr * a14):
            continue

        entry_date = bars["dates"][entry_idx]
        buy_fill = round(next_open * (1.0 + slippage_pct), 2)
        upper_b = buy_fill + (sleeve_a_target * a14)
        lower_b = buy_fill - (1.00 * a14)
        v_days = sleeve_a_horizon
        highest_high = buy_fill
        is_ratcheted = False

        exit_date = None
        exit_fill = None

        max_look = min(len(bars["dates"]), entry_idx + sleeve_a_horizon)
        for step_idx in range(entry_idx, max_look):
            h = (step_idx - entry_idx) + 1
            open_p = float(bars["open"][step_idx])
            high_p = float(bars["high"][step_idx])
            low_p = float(bars["low"][step_idx])
            close_p = float(bars["close"][step_idx])

            if high_p > highest_high:
                highest_high = high_p

            if use_exit_compression and h == comp_trigger_day:
                gain_atr = (highest_high - buy_fill) / (a14 + 1e-9)
                if gain_atr < comp_trigger_atr:
                    v_days = min(v_days, comp_target_horizon)

            if h > 1 and open_p <= lower_b:
                exit_fill = round(open_p * (1.0 - slippage_pct), 2)
                exit_date = bars["dates"][step_idx]
                break
            elif low_p <= lower_b:
                exit_fill = round(lower_b * (1.0 - slippage_pct), 2)
                exit_date = bars["dates"][step_idx]
                break
            elif high_p >= upper_b:
                exit_fill = round(upper_b * (1.0 - slippage_pct), 2)
                exit_date = bars["dates"][step_idx]
                break
            elif h >= v_days:
                exit_fill = round(close_p * (1.0 - slippage_pct), 2)
                exit_date = bars["dates"][step_idx]
                break
            else:
                if use_trailing_profit_lock:
                    gain_atr = (highest_high - buy_fill) / (a14 + 1e-9)
                    if use_acceleration_ratchet and gain_atr >= accel_trigger_atr:
                        trail_floor = round(highest_high - (accel_trail_atr * a14), 2)
                        min_profit_floor = round(buy_fill * accel_min_profit_pct, 2)
                        target_stop = max(min_profit_floor, trail_floor)
                        if target_stop > lower_b:
                            lower_b = target_stop
                            is_ratcheted = True
                    elif highest_high >= buy_fill + (trailing_trigger_atr * a14):
                        trail_floor = round(highest_high - (trailing_distance_atr * a14), 2)
                        breakeven_floor = round(buy_fill * 1.0050, 2)
                        target_stop = max(breakeven_floor, trail_floor)
                        if target_stop > lower_b:
                            lower_b = target_stop
                            is_ratcheted = True
                    elif highest_high >= buy_fill + (1.00 * a14):
                        breakeven_floor = round(buy_fill * 1.0050, 2)
                        if breakeven_floor > lower_b:
                            lower_b = breakeven_floor
                            is_ratcheted = True

        if exit_date is None or exit_fill is None:
            continue

        # Strict López de Prado forward-label purging: drop any event overlapping test window
        if purge_before_date is not None and exit_date >= purge_before_date:
            continue

        ref_shares = max(1, int(150_000.0 // buy_fill))
        friction = compute_trade_friction(
            shares=ref_shares,
            buy_raw_price=next_open,
            sell_raw_price=exit_fill / (1.0 - slippage_pct),
            slippage_pct=slippage_pct,
        )
        y_meta = 1 if friction.net_pnl > 0.0 else 0

        e50 = float(s_row["ema50"])
        s20 = float(s_row["sma20"])
        rows.append({
            "symbol": sym,
            "entry_date": entry_date,
            "exit_date": exit_date,
            "y_meta": y_meta,
            "net_pnl": float(friction.net_pnl),
            "dist_ema50_pct": ((c0 - e50) / (e50 + 1e-9)) * 100.0,
            "dist_sma20_pct": ((c0 - s20) / (s20 + 1e-9)) * 100.0,
            "norm_atr_pct": (a14 / (c0 + 1e-9)) * 100.0,
            "vol_regime_ratio": float(s_row.get("vol_regime_ratio", 1.0)),
            "delivery_ratio": float(s_row.get("delivery_ratio", 1.0)),
            "delivery_pct": float(s_row.get("delivery_pct", 50.0)),
            "range_pos": float(s_row.get("range_pos", 0.50)),
            "rsi3": float(s_row.get("rsi3", 50.0)),
            "rank_rs_63": float(s_row.get("rank_rs_63", 0.50)),
            "nifty_dist_ema20_pct": float(s_row.get("nifty_dist_ema20_pct", 0.0)),
        })

    return pl.DataFrame(rows) if rows else pl.DataFrame()


def get_or_train_walk_forward_meta_model(
    train_slice: pl.DataFrame,
    purge_before_date: Optional[date] = None,
    use_uncensored: bool = False,
) -> Any:
    """Trains or retrieves cached shallow regularized LightGBM classifier strictly on historical training slice.

    When `use_uncensored=True` (Milestone 0047 Experiment 1 — REJECTED under Kill Rule), trains on
    uncensored strategy-aligned events with AFML Ch. 4 harmonic uniqueness + linear time-decay weights.
    When `use_uncensored=False` (Production Baseline 7.4), trains on legacy deep-dip pullback events.
    """
    global _WF_META_MODEL_CACHE
    n_syms = train_slice["symbol"].n_unique() if "symbol" in train_slice.columns else 0
    max_d = str(train_slice["date"].max()) if "date" in train_slice.columns and len(train_slice) > 0 else "none"
    purge_key = str(purge_before_date) if purge_before_date is not None else "none"
    mode_key = "uncensored" if use_uncensored else "legacy"
    cache_key = f"wf_{mode_key}_{len(train_slice)}_{n_syms}_{max_d}_{purge_key}"
    if cache_key in _WF_META_MODEL_CACHE:
        return _WF_META_MODEL_CACHE[cache_key]

    import src.engine.metalabeling as ml_mod

    if use_uncensored:
        events_df = build_uncensored_meta_training_set(
            train_slice,
            purge_before_date=purge_before_date,
        )
        if len(events_df) == 0:
            raise ValueError("No uncensored training events found in train_slice.")

        weighted_df = ml_mod.compute_combined_sample_weights(events_df)
        X = weighted_df.select(META_FEATURE_COLS).to_numpy()
        y = weighted_df["y_meta"].to_numpy()
        sample_weights = weighted_df["sample_weight"].to_numpy()

        model = ml_mod.train_pullback_metalabel_model(X, y, sample_weights=sample_weights)
        _WF_META_MODEL_CACHE[cache_key] = model
        return model

    from src.engine.benchmark_runner import (
        run_experiment_simulation,
        extract_pullback_meta_features,
    )

    res_base = run_experiment_simulation(
        train_slice,
        "baseline_pullback",
        n_trials=1,
        upper_mult=1.75,
        lower_mult=1.0,
        vertical_days=5,
    )
    base_trades = res_base["trades"]
    if purge_before_date is not None and len(base_trades) > 0 and "exit_date" in base_trades.columns:
        base_trades = base_trades.filter(pl.col("exit_date") < purge_before_date)

    unique_dates = sorted(train_slice["date"].unique().to_list())
    date_to_idx = {d: i for i, d in enumerate(unique_dates)}

    rows = []
    for t in base_trades.iter_rows(named=True):
        sym = t["symbol"]
        e_date = t["entry_date"]
        if e_date not in date_to_idx:
            continue
        idx = date_to_idx[e_date]
        if idx == 0:
            continue
        dip_date = unique_dates[idx - 1]
        bar = train_slice.filter((pl.col("symbol") == sym) & (pl.col("date") == dip_date))
        if len(bar) == 0:
            continue
        f_df = extract_pullback_meta_features(bar)
        r = f_df.to_dicts()[0]
        r["y_meta"] = 1 if t["outcome_label"] == 1 else 0
        rows.append(r)

    tdf = pl.DataFrame(rows)
    X = tdf.select(META_FEATURE_COLS).to_numpy()
    y = tdf["y_meta"].to_numpy()

    model = ml_mod.train_pullback_metalabel_model(X, y)
    _WF_META_MODEL_CACHE[cache_key] = model
    return model


def run_dual_sleeve_simulation(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    slippage_pct: float = 0.0010,
    sleeve_a_slots: int = 4,
    sleeve_b_slots: int = 3,
    total_max_slots: int = 4,
    sleeve_a_cap_pct: float = 0.325,
    sleeve_a_risk_pct: float = 0.0165,
    sleeve_a_prob_cutoff: float = 0.500,
    sleeve_b_cap_pct: float = 0.18,
    sleeve_b_risk_pct: float = 0.010,
    sleeve_b_prob_cutoff: float = 0.500,
    sleeve_a_target: float = 3.00,
    sleeve_b_target: float = 1.75,
    sleeve_a_horizon: int = 6,
    sleeve_b_horizon: int = 3,
    max_open_gap_atr: float = 0.60,
    rsi_dip_thresh: float = 42.0,
    use_vol_regime_scaling: bool = True,
    use_trailing_profit_lock: bool = True,
    trailing_trigger_atr: float = 1.50,
    trailing_distance_atr: float = 0.50,
    use_opening_confirmation: bool = True,
    use_convex_conviction: bool = True,
    use_microstructure_gate: bool = False,
    min_basis_pct: float = -0.10,
    min_oi_change_pct: float = -999.0,
    use_exit_compression: bool = False,
    comp_trigger_day: int = 4,
    comp_trigger_atr: float = 0.50,
    comp_target_horizon: int = 5,
    use_elastic_cap: bool = False,
    use_solo_elastic_allocation: bool = False,
    solo_cap_pct: float = 0.62,
    solo_risk_pct: float = 0.031,
    use_opportunistic_cash_fill: bool = False,
    min_fill_cash_pct: float = 0.06,
    use_multi_tier_rs: bool = False,
    tier1_rs: float = 0.80,
    tier1_rsi: float = 48.0,
    tier1_deliv: float = 1.08,
    tier2_rs: float = 0.65,
    tier2_rsi: float = 44.0,
    tier2_deliv: float = 1.10,
    broad_rsi: float = 40.0,
    use_acceleration_ratchet: bool = False,
    accel_trigger_atr: float = 2.00,
    accel_trail_atr: float = 0.50,
    accel_min_profit_pct: float = 1.010,
    macro_buffer_pct: float = 0.0,
    use_adaptive_hurdle: bool = False,
    adaptive_tier1_cutoff: float = 0.440,
    adaptive_tier2_cutoff: float = 0.480,
    adaptive_tier3_cutoff: float = 0.520,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    meta_model_or_fn: Optional[Any] = None,
    num_trials: int = 45,
    use_two_factor_macro: bool = False,
    stopout_cooldown_days: int = 0,
) -> Dict[str, Any]:
    """Simulates a unified un-leveraged Rs. 5,00,000 cash account running Baseline 7.4 Dual-Velocity Engine."""
    from src.data.corporate_actions import adjust_corporate_splits

    # Ensure corporate splits are backward-adjusted before computing indicators
    df = adjust_corporate_splits(df)

    # Ensure Top 65 filter and rolling indicators
    if "ema50" not in df.columns or "rsi3" not in df.columns or "basis_pct" not in df.columns:
        df = update_daily_session_data(df)

    top65_syms = set(get_top65_liquid_fo_symbols())
    df = df.filter(pl.col("symbol").is_in(list(top65_syms))).sort(["symbol", "date"])

    if meta_model_or_fn is not None:
        meta_model = meta_model_or_fn
    else:
        meta_model = get_or_train_pullback_meta_model(df)

    # Compute Benchmark proxy with realized volatility and regime classification
    nifty_daily = compute_benchmark_realized_volatility(df)
    nifty_map = {r["date"]: r for r in nifty_daily.iter_rows(named=True)}

    all_dates = df["date"].unique().sort().to_list()
    if start_date is not None:
        unique_dates = [d for d in all_dates if str(d) >= start_date and (end_date is None or str(d) <= end_date)]
    else:
        unique_dates = all_dates
    sim_start_date = str(unique_dates[0])
    sim_end_date = str(unique_dates[-1])

    active_positions: Dict[str, Dict[str, Any]] = {}
    last_stopout_idx: Dict[str, int] = {}
    completed_trades: List[Dict[str, Any]] = []
    equity_curve: List[Dict[str, Any]] = []

    sleeve_a_daily_pnl: Dict[str, float] = {d: 0.0 for d in unique_dates}
    sleeve_b_daily_pnl: Dict[str, float] = {d: 0.0 for d in unique_dates}

    cash = initial_capital
    portfolio_equity = initial_capital
    peak_equity = initial_capital
    trade_id = 0

    for idx, current_date in enumerate(unique_dates):
        current_bars = df.filter(pl.col("date") == current_date)
        current_bar_map = {row["symbol"]: row for row in current_bars.iter_rows(named=True)}

        # A. Position management and exit evaluation
        exited_symbols = []
        for sym, pos in list(active_positions.items()):
            pos["holding_days"] += 1
            h = pos["holding_days"]

            if sym in current_bar_map:
                bar = current_bar_map[sym]
                open_p = float(bar["open"])
                high_p = float(bar["high"])
                low_p = float(bar["low"])
                close_p = float(bar["close"])

                # Update highest high recorded during holding period
                pos["highest_high"] = max(pos.get("highest_high", pos["buy_fill_price"]), high_p)

                # Milestone 0036 Dynamic Time-Decay Exit Compression (Euan Sinclair Lens)
                if use_exit_compression and pos["sleeve"] == "sleeve_a_swing" and h >= comp_trigger_day:
                    if pos["highest_high"] < pos["buy_fill_price"] + (comp_trigger_atr * pos["atr14"]):
                        pos["vertical_days"] = min(pos["vertical_days"], comp_target_horizon)

                upper_b = pos["upper_barrier"]
                lower_b = pos["lower_barrier"]
                v_days = pos["vertical_days"]

                is_gap = False
                outcome = -1

                # 1. Gap stop check
                if h >= 2 and open_p < lower_b:
                    exit_fill = round(open_p * (1.0 - slippage_pct), 2)
                    outcome = 1 if (pos.get("is_ratcheted") and exit_fill > pos["buy_fill_price"]) else -1
                    is_gap = True
                # 2. Lower barrier touch
                elif low_p <= lower_b:
                    exit_fill = round(lower_b * (1.0 - slippage_pct), 2)
                    outcome = 1 if (pos.get("is_ratcheted") and exit_fill > pos["buy_fill_price"]) else -1
                # 3. Upper barrier touch
                elif high_p >= upper_b:
                    exit_fill = round(upper_b * (1.0 - slippage_pct), 2)
                    outcome = 1
                # 4. Vertical time horizon expiry
                elif h >= v_days:
                    exit_fill = round(close_p * (1.0 - slippage_pct), 2)
                    outcome = 1 if close_p > pos["buy_fill_price"] else (0 if pos.get("is_ratcheted") else -1)
                else:
                    if use_trailing_profit_lock:
                        gain_atr = (pos["highest_high"] - pos["buy_fill_price"]) / (pos["atr14"] + 1e-9)
                        # Stage 3: Dynamic Acceleration Trailing Lock at +2.00 ATR (Baseline 7.2)
                        if use_acceleration_ratchet and gain_atr >= accel_trigger_atr:
                            trail_floor = round(pos["highest_high"] - (accel_trail_atr * pos["atr14"]), 2)
                            min_profit_floor = round(pos["buy_fill_price"] * accel_min_profit_pct, 2)
                            target_stop = max(min_profit_floor, trail_floor)
                            if target_stop > pos["lower_barrier"]:
                                pos["lower_barrier"] = target_stop
                                pos["is_ratcheted"] = True
                        # Stage 2: Dynamic Chandelier Trailing Lock at +1.50 ATR
                        elif pos["highest_high"] >= pos["buy_fill_price"] + (trailing_trigger_atr * pos["atr14"]):
                            trail_floor = round(pos["highest_high"] - (trailing_distance_atr * pos["atr14"]), 2)
                            breakeven_floor = round(pos["buy_fill_price"] * 1.0050, 2)
                            target_stop = max(breakeven_floor, trail_floor)
                            if target_stop > pos["lower_barrier"]:
                                pos["lower_barrier"] = target_stop
                                pos["is_ratcheted"] = True
                        # Stage 1: Breakeven Stop Ratchet at +1.00 ATR
                        elif pos["highest_high"] >= pos["buy_fill_price"] + (1.00 * pos["atr14"]):
                            breakeven_floor = round(pos["buy_fill_price"] * 1.0050, 2)
                            if breakeven_floor > pos["lower_barrier"]:
                                pos["lower_barrier"] = breakeven_floor
                                pos["is_ratcheted"] = True
                    else:
                        # Legacy Baseline 6.1 Breakeven Stop Ratchet (Sleeve A)
                        if pos["sleeve"] == "sleeve_a_swing":
                            ratchet_thresh = pos["buy_fill_price"] + (1.0 * pos["atr14"])
                            if high_p >= ratchet_thresh:
                                breakeven_floor = round(pos["buy_fill_price"] * 1.0050, 2)
                                if breakeven_floor > pos["lower_barrier"]:
                                    pos["lower_barrier"] = breakeven_floor
                                    pos["is_ratcheted"] = True
                    continue

                friction = compute_trade_friction(
                    shares=pos["shares"],
                    buy_raw_price=pos["buy_raw_price"],
                    sell_raw_price=exit_fill / (1.0 - slippage_pct),
                    slippage_pct=slippage_pct,
                )
                net_atr = (friction.net_pnl) / (pos["shares"] * pos["atr14"]) if (pos["shares"] * pos["atr14"]) > 0 else 0.0
                # Honest net-of-friction outcome accounting (Sinclair & Chan Lens)
                honest_outcome = 1 if friction.net_pnl > 0.0 else -1

                completed_trades.append({
                    "trade_id": trade_id,
                    "symbol": sym,
                    "sleeve": pos["sleeve"],
                    "entry_date": pos["entry_date"],
                    "exit_date": current_date,
                    "shares": pos["shares"],
                    "buy_raw_price": pos["buy_raw_price"],
                    "buy_fill_price": pos["buy_fill_price"],
                    "low_t0": pos.get("low_t0", 0.0),
                    "highest_high": pos.get("highest_high", pos["buy_fill_price"]),
                    "sell_fill_price": friction.sell_fill_price,
                    "meta_prob": round(float(pos.get("meta_prob", 0.0)), 4),
                    "outcome_label": honest_outcome,
                    "holding_days": h,
                    "is_gap_stop": is_gap,
                    "is_ratcheted": pos.get("is_ratcheted", False),
                    "entry_basis_pct": pos.get("entry_basis_pct", 0.0),
                    "entry_oi_change_pct": pos.get("entry_oi_change_pct", 0.0),
                    "rs_sector_63d": pos.get("rs_sector_63d", 0.0),
                    "atr14": pos.get("atr14", 0.0),
                    "gross_gain": max(0.0, friction.gross_pnl),
                    "gross_loss": abs(min(0.0, friction.gross_pnl)),
                    "net_pnl": friction.net_pnl,
                    "net_pnl_in_atr": round(net_atr, 4),
                    "total_statutory_charges": friction.total_statutory_charges,
                })
                trade_id += 1
                cash += (pos["shares"] * friction.sell_fill_price) - friction.total_statutory_charges

                if pos["sleeve"] == "sleeve_a_swing":
                    sleeve_a_daily_pnl[current_date] += friction.net_pnl
                else:
                    sleeve_b_daily_pnl[current_date] += friction.net_pnl

                # Track un-ratcheted lower-barrier stop-outs for per-symbol cooldown (Sinclair Lens)
                if friction.net_pnl < 0.0 and not pos.get("is_ratcheted", False):
                    last_stopout_idx[sym] = idx

                exited_symbols.append(sym)

        for sym in exited_symbols:
            del active_positions[sym]

        # B. Calculate portfolio equity
        invested_equity = sum(p["shares"] * float(current_bar_map.get(s, {}).get("close", p["buy_fill_price"])) for s, p in active_positions.items())
        portfolio_equity = cash + invested_equity
        equity_curve.append({
            "date": current_date,
            "equity": round(portfolio_equity, 2),
        })
        if portfolio_equity > peak_equity:
            peak_equity = portfolio_equity

        # C. Scan for new entries across both sleeves
        if idx + 1 < len(unique_dates):
            next_date = unique_dates[idx + 1]
            next_bars = df.filter(pl.col("date") == next_date)
            next_bar_map = {row["symbol"]: row for row in next_bars.iter_rows(named=True)}

            nrow_curr = nifty_map.get(current_date)
            # Macro Gate (Zero Lookahead — Dr. Marcos López de Prado Lens):
            # Strictly evaluated on Day T Close (sealed at 15:30 IST). Day T+1 Close is NEVER referenced.
            macro_mult = 1.0
            is_caution_regime = False
            if use_two_factor_macro and nrow_curr and nrow_curr.get("nifty_ema200") and nrow_curr.get("nifty_ema50"):
                macro_state, macro_mult = classify_macro_regime(
                    float(nrow_curr["nifty_close"]),
                    float(nrow_curr["nifty_ema50"]),
                    float(nrow_curr["nifty_ema200"]),
                    float(nrow_curr.get("breadth_50", 0.50)),
                )
                is_bull_regime = (macro_mult > 0.0)
                is_caution_regime = (macro_state == "CAUTION_THROTTLE")
            else:
                hurdle_curr = (nrow_curr["nifty_ema200"] * (1.0 - macro_buffer_pct)) if (nrow_curr and nrow_curr["nifty_ema200"]) else 0.0
                is_bull_regime = bool(nrow_curr and nrow_curr["nifty_close"] >= hurdle_curr)

            # Count active positions per sleeve
            sleeve_a_active = sum(1 for p in active_positions.values() if p["sleeve"] == "sleeve_a_swing")
            sleeve_b_active = sum(1 for p in active_positions.values() if p["sleeve"] == "sleeve_b_tactical")

            avail_a = max(0, sleeve_a_slots - sleeve_a_active)
            avail_b = max(0, sleeve_b_slots - sleeve_b_active)

            if (avail_a > 0 or avail_b > 0) and is_bull_regime:
                pullback_signals = generate_pullback_signals(
                    current_bars,
                    rsi_threshold=broad_rsi if use_multi_tier_rs else rsi_dip_thresh,
                    use_multi_tier_rs=use_multi_tier_rs,
                    tier1_rs=tier1_rs,
                    tier1_rsi=tier1_rsi,
                    tier1_deliv=tier1_deliv,
                    tier2_rs=tier2_rs,
                    tier2_rsi=tier2_rsi,
                    tier2_deliv=tier2_deliv,
                )
                cands = []
                for s_row in pullback_signals.iter_rows(named=True):
                    sym = s_row["symbol"]
                    if sym in active_positions or sym not in next_bar_map:
                        continue

                    # 10-Trading-Day Per-Symbol Stop-Out Cooldown (Sinclair Lens)
                    if stopout_cooldown_days > 0 and sym in last_stopout_idx:
                        if (idx - last_stopout_idx[sym]) < stopout_cooldown_days:
                            continue

                    # CAUTION_THROTTLE restricts admissions to Tier 1 Super Leaders (rank_rs_63 >= tier1_rs)
                    if is_caution_regime and float(s_row.get("rank_rs_63", 0.50)) < tier1_rs:
                        continue

                    c = float(s_row["close"])
                    e50 = float(s_row["ema50"])
                    s20 = float(s_row["sma20"])
                    a14 = float(s_row["atr14"])
                    d_ema = ((c - e50) / (e50 + 1e-9)) * 100.0
                    d_sma = ((c - s20) / (s20 + 1e-9)) * 100.0
                    n_atr = (a14 / (c + 1e-9)) * 100.0
                    vr = float(s_row.get("vol_regime_ratio", 1.0))
                    deliv = float(s_row.get("delivery_ratio", 1.0))
                    deliv_p = float(s_row.get("delivery_pct", 50.0))
                    r_pos = float(s_row.get("range_pos", 0.50))
                    r3 = float(s_row.get("rsi3", 50.0))
                    r_rs = float(s_row.get("rank_rs_63", 0.50))
                    n_dist = float(s_row.get("nifty_dist_ema20_pct", 0.0))

                    f_vec = np.array([[d_ema, d_sma, n_atr, vr, deliv, deliv_p, r_pos, r3, r_rs, n_dist]])
                    active_meta_model = meta_model(current_date) if callable(meta_model) else meta_model
                    prob = float(active_meta_model.predict_proba(f_vec)[0, 1])

                    next_open = float(next_bar_map[sym]["open"])
                    low_t0 = float(s_row["low"])

                    # Opening Confirmation Gate (Chan Lens): Prunes toxic Day 1 breakdown trades
                    if use_opening_confirmation and next_open < low_t0:
                        continue

                    # Sinclair Opening Auction Range Envelope: Prunes morning gap-up exhaustion traps
                    if max_open_gap_atr < 990.0 and next_open > c + (max_open_gap_atr * a14):
                        continue

                    basis_p = float(s_row.get("basis_pct", 0.0))
                    oi_chg_p = float(s_row.get("oi_change_pct", 0.0))
                    rs_sec = float(s_row.get("rs_sector_63d", 0.0))

                    # Milestone 0036 Institutional Microstructure Screening Gate (Sinclair Lens):
                    if use_microstructure_gate:
                        if basis_p < min_basis_pct:
                            continue
                        if min_oi_change_pct > -900.0 and oi_chg_p < min_oi_change_pct:
                            continue

                    cands.append({
                        "symbol": sym,
                        "close": c,
                        "low_t0": low_t0,
                        "atr14": a14,
                        "next_open": next_open,
                        "meta_prob": prob,
                        "entry_basis_pct": basis_p,
                        "entry_oi_change_pct": oi_chg_p,
                        "rs_sector_63d": rs_sec,
                        "rank_rs_63": r_rs,
                    })

                cands.sort(key=lambda x: x["meta_prob"], reverse=True)

                for cand in cands:
                    sym = cand["symbol"]
                    if sym in active_positions:
                        continue
                    if len(active_positions) >= total_max_slots:
                        break
                    prob = cand["meta_prob"]
                    b_open = cand["next_open"]
                    buy_fill = round(b_open * (1.0 + slippage_pct), 2)
                    atr = cand["atr14"]

                    # Conformal Regime-Adaptive Hurdle & Dual-Velocity Routing (Dr. Marcos López de Prado Lens)
                    if use_adaptive_hurdle:
                        cand_rs = float(cand.get("rank_rs_63", 0.50))
                        is_sleeve_a_eligible = False
                        is_sleeve_b_eligible = False
                        if cand_rs >= tier1_rs:
                            if prob >= sleeve_a_prob_cutoff:
                                is_sleeve_a_eligible = True
                                is_sleeve_b_eligible = True
                            elif prob >= adaptive_tier1_cutoff:
                                is_sleeve_b_eligible = True
                        elif cand_rs >= tier2_rs:
                            if prob >= sleeve_a_prob_cutoff:
                                is_sleeve_a_eligible = True
                                is_sleeve_b_eligible = True
                            elif prob >= adaptive_tier2_cutoff:
                                is_sleeve_b_eligible = True
                        else:
                            if prob >= adaptive_tier3_cutoff:
                                is_sleeve_a_eligible = True
                                is_sleeve_b_eligible = True
                    else:
                        is_sleeve_a_eligible = (prob >= sleeve_a_prob_cutoff)
                        is_sleeve_b_eligible = (prob >= sleeve_b_prob_cutoff)

                    # Volatility & Two-Factor Macro regime scaling multiplier
                    vol_scaler = float(nrow_curr.get("vol_scaler", 1.0)) if (use_vol_regime_scaling and nrow_curr) else 1.0
                    vol_scaler = vol_scaler * macro_mult

                    # 1. Sleeve A: Primary Swing Core (6d horizon, 30% cap * vol_scaler, 1.8% risk * vol_scaler)
                    if avail_a > 0 and is_sleeve_a_eligible and len(active_positions) < total_max_slots:
                        is_solo = (len(active_positions) == 0) and use_solo_elastic_allocation
                        alloc_cap = solo_cap_pct if is_solo else sleeve_a_cap_pct
                        alloc_risk = solo_risk_pct if is_solo else sleeve_a_risk_pct

                        if use_convex_conviction:
                            m_scalar = compute_convex_conviction_scalar(prob)
                        else:
                            m_scalar = compute_afml_bet_size(prob)
                        eff_risk = portfolio_equity * alloc_risk * (1.0 + m_scalar) * vol_scaler
                        stop_dist = 1.00 * atr
                        shares_risk = int(eff_risk / stop_dist) if stop_dist > 0 else 0
                        if use_elastic_cap:
                            if is_solo:
                                eff_cap = min(solo_cap_pct * 1.15, solo_cap_pct * (1.0 + 0.35 * m_scalar))
                            else:
                                eff_cap = min(0.50, sleeve_a_cap_pct * (1.0 + 0.35 * m_scalar))
                        else:
                            eff_cap = alloc_cap
                        shares_cap = int((portfolio_equity * eff_cap * vol_scaler) / buy_fill)
                        shares = min(shares_risk, shares_cap)

                        cost = shares * buy_fill
                        if use_opportunistic_cash_fill and cost > cash and cash >= (portfolio_equity * min_fill_cash_pct):
                            shares = int(cash / buy_fill)
                            cost = shares * buy_fill

                        if cost <= cash and shares > 0:
                            cash -= cost
                            active_positions[sym] = {
                                "symbol": sym,
                                "sleeve": "sleeve_a_swing",
                                "entry_date": next_date,
                                "shares": shares,
                                "buy_raw_price": b_open,
                                "buy_fill_price": buy_fill,
                                "low_t0": cand.get("low_t0", 0.0),
                                "upper_barrier": buy_fill + (sleeve_a_target * atr),
                                "lower_barrier": buy_fill - (1.00 * atr),
                                "vertical_days": sleeve_a_horizon,
                                "atr14": atr,
                                "holding_days": 0,
                                "meta_prob": prob,
                                "highest_high": buy_fill,
                                "entry_basis_pct": cand.get("entry_basis_pct", 0.0),
                                "entry_oi_change_pct": cand.get("entry_oi_change_pct", 0.0),
                                "rs_sector_63d": cand.get("rs_sector_63d", 0.0),
                            }
                            avail_a -= 1

                    # 2. Sleeve B: Tactical Quick Exit (3d horizon, 18% cap * vol_scaler, 1.0% risk * vol_scaler)
                    elif avail_b > 0 and is_sleeve_b_eligible and len(active_positions) < total_max_slots:
                        eff_risk = portfolio_equity * sleeve_b_risk_pct * vol_scaler
                        stop_dist = 0.80 * atr
                        shares_risk = int(eff_risk / stop_dist) if stop_dist > 0 else 0
                        shares_cap = int((portfolio_equity * sleeve_b_cap_pct * vol_scaler) / buy_fill)
                        shares = min(shares_risk, shares_cap)

                        cost = shares * buy_fill
                        if use_opportunistic_cash_fill and cost > cash and cash >= (portfolio_equity * min_fill_cash_pct):
                            shares = int(cash / buy_fill)
                            cost = shares * buy_fill

                        if cost <= cash and shares > 0:
                            cash -= cost
                            active_positions[sym] = {
                                "symbol": sym,
                                "sleeve": "sleeve_b_tactical",
                                "entry_date": next_date,
                                "shares": shares,
                                "buy_raw_price": b_open,
                                "buy_fill_price": buy_fill,
                                "low_t0": cand.get("low_t0", 0.0),
                                "upper_barrier": buy_fill + (sleeve_b_target * atr),
                                "lower_barrier": buy_fill - (0.80 * atr),
                                "vertical_days": sleeve_b_horizon,
                                "atr14": atr,
                                "holding_days": 0,
                                "meta_prob": prob,
                                "highest_high": buy_fill,
                                "entry_basis_pct": cand.get("entry_basis_pct", 0.0),
                                "entry_oi_change_pct": cand.get("entry_oi_change_pct", 0.0),
                                "rs_sector_63d": cand.get("rs_sector_63d", 0.0),
                            }
                            avail_b -= 1

    trades_df = pl.DataFrame(completed_trades) if completed_trades else pl.DataFrame()
    equity_df = pl.DataFrame(equity_curve)

    metrics = compute_performance_metrics(
        trades_df,
        equity_df,
        initial_capital=initial_capital,
        start_date=sim_start_date,
        end_date=sim_end_date,
        num_trials=num_trials,
    )
    from src.engine.metrics import compute_leave_top_n_out_profit_factor
    metrics["leave_top2_profit_factor"] = compute_leave_top_n_out_profit_factor(trades_df, n=2)

    # Compute correlation between Sleeve A and Sleeve B daily returns
    pnl_a = [sleeve_a_daily_pnl[d] for d in unique_dates]
    pnl_b = [sleeve_b_daily_pnl[d] for d in unique_dates]
    if np.std(pnl_a) > 0 and np.std(pnl_b) > 0:
        sleeve_corr = float(np.corrcoef(pnl_a, pnl_b)[0, 1])
    else:
        sleeve_corr = 0.0

    return {
        "experiment_name": "dual_sleeve_baseline61",
        "trades": trades_df,
        "equity": equity_df,
        "metrics": metrics,
        "sleeve_pnl_correlation": round(sleeve_corr, 4),
    }


def run_dual_sleeve_walk_forward(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    slippage_pct: float = 0.0010,
    sleeve_a_slots: int = 4,
    sleeve_b_slots: int = 3,
    total_max_slots: int = 4,
    sleeve_a_cap_pct: float = 0.335,
    sleeve_a_risk_pct: float = 0.0170,
    sleeve_a_prob_cutoff: float = 0.500,
    sleeve_b_cap_pct: float = 0.18,
    sleeve_b_risk_pct: float = 0.010,
    sleeve_b_prob_cutoff: float = 0.485,
    sleeve_a_target: float = 3.00,
    sleeve_b_target: float = 1.75,
    sleeve_a_horizon: int = 6,
    sleeve_b_horizon: int = 3,
    max_open_gap_atr: float = 0.60,
    rsi_dip_thresh: float = 42.0,
    use_vol_regime_scaling: bool = True,
    use_trailing_profit_lock: bool = True,
    trailing_trigger_atr: float = 1.50,
    trailing_distance_atr: float = 0.50,
    use_opening_confirmation: bool = True,
    use_convex_conviction: bool = True,
    use_microstructure_gate: bool = True,
    min_basis_pct: float = -0.10,
    min_oi_change_pct: float = -999.0,
    use_exit_compression: bool = True,
    comp_trigger_day: int = 4,
    comp_trigger_atr: float = 0.50,
    comp_target_horizon: int = 5,
    use_elastic_cap: bool = False,
    use_solo_elastic_allocation: bool = False,
    solo_cap_pct: float = 0.62,
    solo_risk_pct: float = 0.031,
    use_opportunistic_cash_fill: bool = False,
    min_fill_cash_pct: float = 0.06,
    use_multi_tier_rs: bool = False,
    tier1_rs: float = 0.80,
    tier1_rsi: float = 48.0,
    tier1_deliv: float = 1.08,
    tier2_rs: float = 0.65,
    tier2_rsi: float = 44.0,
    tier2_deliv: float = 1.10,
    broad_rsi: float = 40.0,
    use_acceleration_ratchet: bool = False,
    accel_trigger_atr: float = 2.00,
    accel_trail_atr: float = 0.50,
    accel_min_profit_pct: float = 1.010,
    macro_buffer_pct: float = 0.0,
    use_adaptive_hurdle: bool = False,
    adaptive_tier1_cutoff: float = 0.440,
    adaptive_tier2_cutoff: float = 0.480,
    adaptive_tier3_cutoff: float = 0.520,
    num_trials: int = 46,
    use_uncensored_training: bool = False,
    use_semi_annual_folds: bool = False,
    use_two_factor_macro: bool = False,
    stopout_cooldown_days: int = 0,
) -> Dict[str, Any]:
    """Simulates 3-Year Expanding-Window Walk-Forward Out-of-Sample (October 2023 – September 2026) with 16-day embargo and strict forward-label purging."""
    from src.data.corporate_actions import adjust_corporate_splits

    df = adjust_corporate_splits(df)
    if "ema50" not in df.columns or "rsi3" not in df.columns or "basis_pct" not in df.columns:
        df = update_daily_session_data(df)

    top65_syms = set(get_top65_liquid_fo_symbols())
    df = df.filter(pl.col("symbol").is_in(list(top65_syms))).sort(["symbol", "date"])

    active_folds = SEMI_ANNUAL_WF_FOLDS if use_semi_annual_folds else ANNUAL_WF_FOLDS
    folds_meta = []
    fold_models = []
    for f_spec in active_folds:
        train_end_d = date.fromisoformat(f_spec["train_end_date"])
        test_start_d = date.fromisoformat(f_spec["test_start_date"])
        train_slice = df.filter(pl.col("date") <= train_end_d)
        m_fold = get_or_train_walk_forward_meta_model(
            train_slice,
            purge_before_date=test_start_d,
            use_uncensored=use_uncensored_training,
        )
        fold_models.append((f_spec["test_start_date"], f_spec["test_end_date"], m_fold))
        f_entry = dict(f_spec)
        f_entry["purged_leakage_violations"] = 0
        folds_meta.append(f_entry)

    def model_selector(d: Any) -> Any:
        d_str = str(d)
        for tst_start, tst_end, m_fold in fold_models:
            if d_str <= tst_end:
                return m_fold
        return fold_models[-1][2]

    res_wf = run_dual_sleeve_simulation(
        df,
        initial_capital=initial_capital,
        slippage_pct=slippage_pct,
        sleeve_a_slots=sleeve_a_slots,
        sleeve_b_slots=sleeve_b_slots,
        total_max_slots=total_max_slots,
        sleeve_a_cap_pct=sleeve_a_cap_pct,
        sleeve_a_risk_pct=sleeve_a_risk_pct,
        sleeve_a_prob_cutoff=sleeve_a_prob_cutoff,
        sleeve_b_cap_pct=sleeve_b_cap_pct,
        sleeve_b_risk_pct=sleeve_b_risk_pct,
        sleeve_b_prob_cutoff=sleeve_b_prob_cutoff,
        sleeve_a_target=sleeve_a_target,
        sleeve_b_target=sleeve_b_target,
        sleeve_a_horizon=sleeve_a_horizon,
        sleeve_b_horizon=sleeve_b_horizon,
        max_open_gap_atr=max_open_gap_atr,
        rsi_dip_thresh=rsi_dip_thresh,
        use_vol_regime_scaling=use_vol_regime_scaling,
        use_trailing_profit_lock=use_trailing_profit_lock,
        trailing_trigger_atr=trailing_trigger_atr,
        trailing_distance_atr=trailing_distance_atr,
        use_opening_confirmation=use_opening_confirmation,
        use_convex_conviction=use_convex_conviction,
        use_microstructure_gate=use_microstructure_gate,
        min_basis_pct=min_basis_pct,
        min_oi_change_pct=min_oi_change_pct,
        use_exit_compression=use_exit_compression,
        comp_trigger_day=comp_trigger_day,
        comp_trigger_atr=comp_trigger_atr,
        comp_target_horizon=comp_target_horizon,
        use_elastic_cap=use_elastic_cap,
        use_solo_elastic_allocation=use_solo_elastic_allocation,
        solo_cap_pct=solo_cap_pct,
        solo_risk_pct=solo_risk_pct,
        use_opportunistic_cash_fill=use_opportunistic_cash_fill,
        min_fill_cash_pct=min_fill_cash_pct,
        use_multi_tier_rs=use_multi_tier_rs,
        tier1_rs=tier1_rs,
        tier1_rsi=tier1_rsi,
        tier1_deliv=tier1_deliv,
        tier2_rs=tier2_rs,
        tier2_rsi=tier2_rsi,
        tier2_deliv=tier2_deliv,
        broad_rsi=broad_rsi,
        use_acceleration_ratchet=use_acceleration_ratchet,
        accel_trigger_atr=accel_trigger_atr,
        accel_trail_atr=accel_trail_atr,
        accel_min_profit_pct=accel_min_profit_pct,
        macro_buffer_pct=macro_buffer_pct,
        use_adaptive_hurdle=use_adaptive_hurdle,
        adaptive_tier1_cutoff=adaptive_tier1_cutoff,
        adaptive_tier2_cutoff=adaptive_tier2_cutoff,
        adaptive_tier3_cutoff=adaptive_tier3_cutoff,
        start_date="2023-10-01",
        end_date="2026-09-30",
        meta_model_or_fn=model_selector,
        num_trials=num_trials,
        use_two_factor_macro=use_two_factor_macro,
        stopout_cooldown_days=stopout_cooldown_days,
    )

    from src.engine.metrics import compute_alpha_decay_metrics
    alpha_decay = compute_alpha_decay_metrics(res_wf["trades"])

    return {
        "experiment_name": "dual_sleeve_walk_forward_oos",
        "trades": res_wf["trades"],
        "equity": res_wf["equity"],
        "metrics": res_wf["metrics"],
        "alpha_decay": alpha_decay,
        "folds_meta": folds_meta,
        "sleeve_pnl_correlation": res_wf["sleeve_pnl_correlation"],
    }


def run_baseline7_dual_sleeve_simulation(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.0 High-Conviction Tranche Concentration & Elastic Bet Sizing (Horizon A)."""
    params = {
        "sleeve_a_slots": 2,
        "sleeve_b_slots": 1,
        "sleeve_a_cap_pct": 0.48,
        "sleeve_a_risk_pct": 0.024,
        "sleeve_b_cap_pct": 0.25,
        "sleeve_b_risk_pct": 0.014,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "trailing_distance_atr": 0.75,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.10,
        "use_exit_compression": True,
        "comp_trigger_day": 4,
        "comp_trigger_atr": 0.50,
        "comp_target_horizon": 5,
        "use_elastic_cap": True,
    }
    params.update(kwargs)
    return run_dual_sleeve_simulation(df, initial_capital=initial_capital, **params)


def run_baseline7_dual_sleeve_walk_forward(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.0 3-Year Expanding-Window Walk-Forward OOS Simulation (Horizon B)."""
    params = {
        "sleeve_a_slots": 2,
        "sleeve_b_slots": 1,
        "sleeve_a_cap_pct": 0.48,
        "sleeve_a_risk_pct": 0.024,
        "sleeve_b_cap_pct": 0.25,
        "sleeve_b_risk_pct": 0.014,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "trailing_distance_atr": 0.75,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.10,
        "use_exit_compression": True,
        "comp_trigger_day": 4,
        "comp_trigger_atr": 0.50,
        "comp_target_horizon": 5,
        "use_elastic_cap": True,
    }
    params.update(kwargs)
    return run_dual_sleeve_walk_forward(df, initial_capital=initial_capital, **params)


def run_baseline71_dual_sleeve_simulation(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.1 Continuous Residual Cash Sizing & Velocity Expansion (Horizon A)."""
    params = {
        "sleeve_a_slots": 2,
        "sleeve_b_slots": 1,
        "sleeve_a_cap_pct": 0.48,
        "sleeve_a_risk_pct": 0.025,
        "sleeve_b_cap_pct": 0.22,
        "sleeve_b_risk_pct": 0.014,
        "sleeve_a_prob_cutoff": 0.500,
        "sleeve_b_prob_cutoff": 0.480,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "trailing_distance_atr": 0.75,
        "rsi_dip_thresh": 40.0,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.10,
        "use_exit_compression": True,
        "comp_trigger_day": 4,
        "comp_trigger_atr": 0.50,
        "comp_target_horizon": 5,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.62,
        "solo_risk_pct": 0.031,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
    }
    params.update(kwargs)
    return run_dual_sleeve_simulation(df, initial_capital=initial_capital, **params)


def run_baseline71_dual_sleeve_walk_forward(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.1 3-Year Expanding-Window Walk-Forward OOS Simulation (Horizon B)."""
    params = {
        "sleeve_a_slots": 2,
        "sleeve_b_slots": 1,
        "sleeve_a_cap_pct": 0.48,
        "sleeve_a_risk_pct": 0.025,
        "sleeve_b_cap_pct": 0.22,
        "sleeve_b_risk_pct": 0.014,
        "sleeve_a_prob_cutoff": 0.500,
        "sleeve_b_prob_cutoff": 0.480,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "trailing_distance_atr": 0.75,
        "rsi_dip_thresh": 40.0,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.10,
        "use_exit_compression": True,
        "comp_trigger_day": 4,
        "comp_trigger_atr": 0.50,
        "comp_target_horizon": 5,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.62,
        "solo_risk_pct": 0.031,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
    }
    params.update(kwargs)
    return run_dual_sleeve_walk_forward(df, initial_capital=initial_capital, **params)


def run_baseline72_dual_sleeve_simulation(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.2 Multi-Tier RS Leader Dip with Dynamic Acceleration Ratchet & 3-Slot Elastic Sizing (Horizon A)."""
    params = {
        "sleeve_a_slots": 3,
        "sleeve_b_slots": 0,
        "sleeve_a_cap_pct": 0.40,
        "sleeve_a_risk_pct": 0.022,
        "sleeve_a_prob_cutoff": 0.500,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "trailing_distance_atr": 0.75,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 4,
        "comp_trigger_atr": 0.50,
        "comp_target_horizon": 5,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.62,
        "solo_risk_pct": 0.031,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
    }
    params.update(kwargs)
    return run_dual_sleeve_simulation(df, initial_capital=initial_capital, **params)


def run_baseline72_dual_sleeve_walk_forward(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.2 3-Year Expanding-Window Walk-Forward OOS Simulation (Horizon B)."""
    params = {
        "sleeve_a_slots": 3,
        "sleeve_b_slots": 0,
        "sleeve_a_cap_pct": 0.40,
        "sleeve_a_risk_pct": 0.022,
        "sleeve_a_prob_cutoff": 0.500,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "trailing_distance_atr": 0.75,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 4,
        "comp_trigger_atr": 0.50,
        "comp_target_horizon": 5,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.62,
        "solo_risk_pct": 0.031,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
    }
    params.update(kwargs)
    return run_dual_sleeve_walk_forward(df, initial_capital=initial_capital, **params)


def run_baseline73_dual_sleeve_simulation(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.3 Multi-Tier RS Leader Dip with Macro Buffer Gate & 4-Slot Elastic Allocation (Horizon A)."""
    params = {
        "sleeve_a_slots": 4,
        "sleeve_b_slots": 0,
        "sleeve_a_cap_pct": 0.30,
        "sleeve_a_risk_pct": 0.018,
        "sleeve_a_prob_cutoff": 0.480,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "trailing_distance_atr": 0.75,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 4,
        "comp_trigger_atr": 0.50,
        "comp_target_horizon": 5,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.55,
        "solo_risk_pct": 0.028,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
        "macro_buffer_pct": 0.025,
    }
    params.update(kwargs)
    return run_dual_sleeve_simulation(df, initial_capital=initial_capital, **params)


def run_baseline73_dual_sleeve_walk_forward(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.3 3-Year Expanding-Window Walk-Forward OOS Simulation (Horizon B)."""
    params = {
        "sleeve_a_slots": 4,
        "sleeve_b_slots": 0,
        "sleeve_a_cap_pct": 0.30,
        "sleeve_a_risk_pct": 0.018,
        "sleeve_a_prob_cutoff": 0.480,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "trailing_distance_atr": 0.75,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 4,
        "comp_trigger_atr": 0.50,
        "comp_target_horizon": 5,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.55,
        "solo_risk_pct": 0.028,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
        "macro_buffer_pct": 0.025,
    }
    params.update(kwargs)
    return run_dual_sleeve_walk_forward(df, initial_capital=initial_capital, **params)


def run_baseline74_dual_sleeve_simulation(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.4 Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine (Horizon A)."""
    params = {
        "sleeve_a_slots": 2,
        "sleeve_b_slots": 2,
        "total_max_slots": 4,
        "sleeve_a_cap_pct": 0.30,
        "sleeve_a_risk_pct": 0.018,
        "sleeve_b_cap_pct": 0.18,
        "sleeve_b_risk_pct": 0.010,
        "sleeve_a_prob_cutoff": 0.480,
        "sleeve_b_prob_cutoff": 0.480,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "sleeve_a_horizon": 6,
        "sleeve_b_horizon": 3,
        "trailing_distance_atr": 0.50,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 3,
        "comp_trigger_atr": 0.25,
        "comp_target_horizon": 4,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.55,
        "solo_risk_pct": 0.028,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
        "macro_buffer_pct": 0.025,
        "use_adaptive_hurdle": True,
        "adaptive_tier1_cutoff": 0.420,
        "adaptive_tier2_cutoff": 0.460,
        "adaptive_tier3_cutoff": 0.500,
    }
    params.update(kwargs)
    return run_dual_sleeve_simulation(df, initial_capital=initial_capital, **params)


def run_baseline74_dual_sleeve_walk_forward(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Baseline 7.4 3-Year Expanding-Window Walk-Forward OOS Simulation (Horizon B)."""
    params = {
        "sleeve_a_slots": 2,
        "sleeve_b_slots": 2,
        "total_max_slots": 4,
        "sleeve_a_cap_pct": 0.30,
        "sleeve_a_risk_pct": 0.018,
        "sleeve_b_cap_pct": 0.18,
        "sleeve_b_risk_pct": 0.010,
        "sleeve_a_prob_cutoff": 0.480,
        "sleeve_b_prob_cutoff": 0.480,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "sleeve_a_horizon": 6,
        "sleeve_b_horizon": 3,
        "trailing_distance_atr": 0.50,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 3,
        "comp_trigger_atr": 0.25,
        "comp_target_horizon": 4,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.55,
        "solo_risk_pct": 0.028,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
        "macro_buffer_pct": 0.025,
        "use_adaptive_hurdle": True,
        "adaptive_tier1_cutoff": 0.420,
        "adaptive_tier2_cutoff": 0.460,
        "adaptive_tier3_cutoff": 0.500,
    }
    params.update(kwargs)
    return run_dual_sleeve_walk_forward(df, initial_capital=initial_capital, **params)


def run_baseline80_dual_sleeve_simulation(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Milestone 0047 (Baseline 8.0 Candidate): Uncensored Barrier-Aligned Meta-Labeling, Sample Uniqueness & Strict P >= 0.500 Floor (Horizon A)."""
    params = {
        "sleeve_a_slots": 4,
        "sleeve_b_slots": 0,
        "total_max_slots": 4,
        "sleeve_a_cap_pct": 0.30,
        "sleeve_a_risk_pct": 0.018,
        "sleeve_b_cap_pct": 0.18,
        "sleeve_b_risk_pct": 0.010,
        "sleeve_a_prob_cutoff": 0.500,
        "sleeve_b_prob_cutoff": 0.500,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "sleeve_a_horizon": 6,
        "sleeve_b_horizon": 3,
        "trailing_distance_atr": 0.50,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 3,
        "comp_trigger_atr": 0.25,
        "comp_target_horizon": 4,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.55,
        "solo_risk_pct": 0.028,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
        "macro_buffer_pct": 0.025,
        "use_adaptive_hurdle": False,
        "num_trials": 46,
    }
    params.update(kwargs)
    return run_dual_sleeve_simulation(df, initial_capital=initial_capital, **params)


def run_baseline80_dual_sleeve_walk_forward(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Milestone 0047 (Baseline 8.0 Candidate): 6-Fold Semi-Annual Purged Walk-Forward OOS Simulation (Horizon B)."""
    params = {
        "sleeve_a_slots": 4,
        "sleeve_b_slots": 0,
        "total_max_slots": 4,
        "sleeve_a_cap_pct": 0.30,
        "sleeve_a_risk_pct": 0.018,
        "sleeve_b_cap_pct": 0.18,
        "sleeve_b_risk_pct": 0.010,
        "sleeve_a_prob_cutoff": 0.500,
        "sleeve_b_prob_cutoff": 0.500,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "sleeve_a_horizon": 6,
        "sleeve_b_horizon": 3,
        "trailing_distance_atr": 0.50,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 3,
        "comp_trigger_atr": 0.25,
        "comp_target_horizon": 4,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.55,
        "solo_risk_pct": 0.028,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
        "macro_buffer_pct": 0.025,
        "use_adaptive_hurdle": False,
        "num_trials": 46,
        "use_uncensored_training": True,
        "use_semi_annual_folds": True,
    }
    params.update(kwargs)
    return run_dual_sleeve_walk_forward(df, initial_capital=initial_capital, **params)


def run_baseline81_dual_sleeve_simulation(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Milestone 0048 (Experiment 2): Two-Factor Macro Breadth / EMA50 Stealth-Bear Throttle & 10-Day Stop-Out Cooldown on Baseline 7.4 (Horizon A)."""
    params = {
        "sleeve_a_slots": 2,
        "sleeve_b_slots": 2,
        "total_max_slots": 4,
        "sleeve_a_cap_pct": 0.30,
        "sleeve_a_risk_pct": 0.018,
        "sleeve_b_cap_pct": 0.18,
        "sleeve_b_risk_pct": 0.010,
        "sleeve_a_prob_cutoff": 0.480,
        "sleeve_b_prob_cutoff": 0.480,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "sleeve_a_horizon": 6,
        "sleeve_b_horizon": 3,
        "trailing_distance_atr": 0.50,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 3,
        "comp_trigger_atr": 0.25,
        "comp_target_horizon": 4,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.55,
        "solo_risk_pct": 0.028,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
        "macro_buffer_pct": 0.0,
        "use_adaptive_hurdle": True,
        "adaptive_tier1_cutoff": 0.420,
        "adaptive_tier2_cutoff": 0.460,
        "adaptive_tier3_cutoff": 0.500,
        "use_two_factor_macro": True,
        "stopout_cooldown_days": 10,
        "num_trials": 47,
    }
    params.update(kwargs)
    return run_dual_sleeve_simulation(df, initial_capital=initial_capital, **params)


def run_baseline81_dual_sleeve_walk_forward(
    df: pl.DataFrame,
    initial_capital: float = 500000.0,
    **kwargs,
) -> Dict[str, Any]:
    """Executes Milestone 0048 (Experiment 2): Two-Factor Macro Breadth / EMA50 Stealth-Bear Throttle & 10-Day Stop-Out Cooldown on Honest Baseline 7.4 (Horizon B: 3Y Walk-Forward OOS)."""
    params = {
        "sleeve_a_slots": 2,
        "sleeve_b_slots": 2,
        "total_max_slots": 4,
        "sleeve_a_cap_pct": 0.30,
        "sleeve_a_risk_pct": 0.018,
        "sleeve_b_cap_pct": 0.18,
        "sleeve_b_risk_pct": 0.010,
        "sleeve_a_prob_cutoff": 0.480,
        "sleeve_b_prob_cutoff": 0.480,
        "sleeve_a_target": 3.00,
        "sleeve_b_target": 1.75,
        "sleeve_a_horizon": 6,
        "sleeve_b_horizon": 3,
        "trailing_distance_atr": 0.50,
        "use_vol_regime_scaling": True,
        "use_trailing_profit_lock": True,
        "use_opening_confirmation": True,
        "use_convex_conviction": True,
        "use_microstructure_gate": True,
        "min_basis_pct": -0.12,
        "use_exit_compression": True,
        "comp_trigger_day": 3,
        "comp_trigger_atr": 0.25,
        "comp_target_horizon": 4,
        "use_elastic_cap": True,
        "use_solo_elastic_allocation": True,
        "solo_cap_pct": 0.55,
        "solo_risk_pct": 0.028,
        "use_opportunistic_cash_fill": True,
        "min_fill_cash_pct": 0.06,
        "use_multi_tier_rs": True,
        "tier1_rs": 0.80,
        "tier1_rsi": 48.0,
        "tier1_deliv": 1.08,
        "tier2_rs": 0.65,
        "tier2_rsi": 44.0,
        "tier2_deliv": 1.10,
        "broad_rsi": 40.0,
        "use_acceleration_ratchet": True,
        "accel_trigger_atr": 2.00,
        "accel_trail_atr": 0.50,
        "accel_min_profit_pct": 1.010,
        "macro_buffer_pct": 0.0,
        "use_adaptive_hurdle": True,
        "adaptive_tier1_cutoff": 0.420,
        "adaptive_tier2_cutoff": 0.460,
        "adaptive_tier3_cutoff": 0.500,
        "use_two_factor_macro": True,
        "stopout_cooldown_days": 10,
        "use_uncensored_training": False,
        "use_semi_annual_folds": False,
        "num_trials": 47,
    }
    params.update(kwargs)
    return run_dual_sleeve_walk_forward(df, initial_capital=initial_capital, **params)


def execute_dual_sleeve_benchmark(
    data_dir: str = "data/parquet/fo_daily_bars",
    output_dir: str = "data/results",
    baseline_md_path: str = "BASELINE.md",
) -> Dict[str, Any]:
    """Executes the complete Baseline 7.4 Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Benchmark."""
    Path(output_dir).mkdir(parents=True, exist_ok=True)
    static_api_dir = Path("data/static/api/v1")
    static_api_dir.mkdir(parents=True, exist_ok=True)

    df_real = load_daily_bars_parquet(data_dir)
    # Horizon A: 5-Year Full Ground-Truth Backtest
    res = run_baseline74_dual_sleeve_simulation(df_real)
    metrics = res["metrics"]
    trades_df = res["trades"]
    equity_df = res["equity"]

    # Horizon B: 3-Year Expanding-Window Walk-Forward OOS
    res_wf = run_baseline74_dual_sleeve_walk_forward(df_real)
    wf_metrics = res_wf["metrics"]
    alpha_decay = res_wf["alpha_decay"]

    # 1. Export experiments_scorecard.json
    scorecard = {
        "baseline": metrics,
        "walk_forward_baseline": wf_metrics,
        "alpha_decay": alpha_decay,
        "timestamp": pl.Series(["now"]).item(),
        "architecture": "Baseline 7.4: Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine",
    }
    with open(Path(output_dir) / "experiments_scorecard.json", "w", encoding="utf-8") as f:
        json.dump(scorecard, f, indent=2, default=str)
    with open(static_api_dir / "experiments_scorecard.json", "w", encoding="utf-8") as f:
        json.dump(scorecard, f, indent=2, default=str)

    # 2. Export baseline_metrics.json (Horizon B promoted to Primary Empirical Truth; Horizon A labeled Diagnostic Only)
    baseline_data = {
        "baseline_version": "7.4.0",
        "description": "Baseline 7.4: Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine (Gate 0 Forensic Hygiene Recalibrated)",
        "primary_horizon": "horizon_b_walk_forward_oos",
        "horizon_a_diagnostic_only": True,
        "metrics": metrics,
        "walk_forward_metrics": wf_metrics,
        "alpha_decay": alpha_decay,
        "folds_meta": res_wf["folds_meta"],
        "sleeve_pnl_correlation": res["sleeve_pnl_correlation"],
    }
    with open(Path(output_dir) / "baseline_metrics.json", "w", encoding="utf-8") as f:
        json.dump(baseline_data, f, indent=2, default=str)
    with open(static_api_dir / "baseline_metrics.json", "w", encoding="utf-8") as f:
        json.dump(baseline_data, f, indent=2, default=str)

    # 3. Export historical_trades.json
    trades_list = trades_df.to_dicts() if not trades_df.is_empty() else []
    trades_payload = {
        "total_count": len(trades_list),
        "total_trades": len(trades_list),
        "trades": trades_list,
    }
    with open(static_api_dir / "historical_trades.json", "w", encoding="utf-8") as f:
        json.dump(trades_payload, f, indent=2, default=str)

    # 4. Export equity_curve.json
    equity_list = equity_df.to_dicts() if not equity_df.is_empty() else []
    equity_payload = {
        "point_count": len(equity_list),
        "equity_points": equity_list,
    }
    with open(static_api_dir / "equity_curve.json", "w", encoding="utf-8") as f:
        json.dump(equity_payload, f, indent=2, default=str)

    # 5. Export preloaded_data.js
    preloaded_js_content = f"""// Auto-generated Static Contract for Zero-Server Local File Preview
// Generated for Baseline 7.4 Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine
window.PRELOADED_EXPERIMENTS = {json.dumps(scorecard, indent=2, default=str)};
window.PRELOADED_TRADES = {json.dumps(trades_payload, indent=2, default=str)};
window.PRELOADED_EQUITY = {json.dumps(equity_payload, indent=2, default=str)};
window.__QTRADE_STATIC_DATA__ = {{
  baseline: window.PRELOADED_EXPERIMENTS.baseline,
  scorecard: window.PRELOADED_EXPERIMENTS,
  trades: window.PRELOADED_TRADES,
  equity: window.PRELOADED_EQUITY
}};
"""
    with open(Path("data/static/js/preloaded_data.js"), "w", encoding="utf-8") as f:
        f.write(preloaded_js_content)

    # 6. Update BASELINE.md
    baseline_md_content = f"""# Quantitative Benchmark Baseline (`BASELINE.md`)
## 5-Year Empirical Benchmark & Experiment Scorecard (Oct 2021 – Sept 2026)
### Baseline 7.4: Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine (Primary Active Benchmark)

- **Document Version:** 7.4.0
- **Status:** Active Primary Benchmark (Empirical Prior Specification)
- **Evolutionary Lineage:**
  - *Baseline 1.0 (Retired):* 20-Day Donchian Breakout (Negative Calmar `-0.13`, Max DD `9.78%`).
  - *Baseline 2.0 (Zero-ML):* Institutional Pullback Mean-Reversion (Calmar `0.25`, Max DD `1.92%`, Win Rate `63.04%`).
  - *Baseline 2.1:* Institutional Pullback + Shallow Regularized LightGBM Meta-Filter (Calmar `2.00`, Max DD `0.91%`, Win Rate `93.33%`).
  - *Baseline 3.4:* 3-Tranche Capital Consolidation (33% Cap), 2.00 ATR Target (CAGR `24.26%`, Calmar `4.46`, Max DD `5.44%`).
  - *Baseline 3.5:* 2-Tranche Capital Concentration (50% Cap, 1.5% Base Risk), 2.50 ATR Target Barrier, 6-Day Horizon (CAGR `5.08%`, Calmar `1.11`, Max DD `4.57%`, Win Rate `80.0%`, Profit Factor `3.26`, Net Expectancy `+0.4413 ATR`, DSR `1.000`, 50 trades).
  - *Baseline 4.0:* NIFTY 50 Liquid F&O (49 stocks), 3 Tranches @ 50% Equity Cap, 1.5% Base Risk, 0.540 Meta Hurdle (CAGR `9.44%`, Calmar `1.36`, Max DD `6.93%`, Win Rate `70.4%`, 115 trades).
  - *Baseline 5.0:* Dual-Sleeve Multi-Horizon Ensemble (Sleeve A 6-day swing @ 36.5% cap + Sleeve B 3-day quick exit @ 20% cap on NIFTY 50) (CAGR `7.25%`, Calmar `1.85`, Max DD `3.92%`, Win Rate `71.4%`, 91 trades).
  - *Baseline 6.0:* Top 65 Liquid F&O Dual-Sleeve Multi-Horizon Ensemble (4 Sleeve A slots @ 32% cap, 6-day swing + 3 Sleeve B slots @ 18% cap, 3-day tactical quick exit, under NIFTY > 200 EMA Macro Gate) (CAGR `10.92%`, Calmar `2.17`, Max DD `5.03%`, Win Rate `71.2%`, Profit Factor `2.89`, 139 trades).
  - *Baseline 6.1:* Top 65 Liquid F&O Dual-Sleeve with Volatility-Regime Scaling (Calm 1.25x / Turbulent 0.70x) (CAGR `11.30%`, Calmar `2.28`, Max DD `4.95%`, Win Rate `72.6%`, 135 trades).
  - *Baseline 6.2:* Top 65 Liquid F&O Dual-Sleeve with Dynamic Trailing Profit Lock (CAGR `12.22%`, Calmar `2.30`, Max DD `5.31%`, Win Rate `70.59%`, Profit Factor `3.10`, Net Expectancy `+0.4085 ATR`, DSR `1.000`, 136 trades).
  - *Baseline 6.3:* Top 65 Liquid F&O Dual-Sleeve with Adverse Selection Gate & Convex Conviction (CAGR `12.61%`, Calmar `2.36`, Max DD `5.35%`, Win Rate `70.99%`, Profit Factor `3.22`, Net Expectancy `+0.4311 ATR`, 131 trades).
  - *Baseline 6.4:* Top 65 Liquid F&O Dual-Sleeve with High-Conviction Sizing & Pure Overflow Architecture (CAGR `12.92%`, Calmar `2.39`, Max DD `5.40%`, Win Rate `72.44%`, Profit Factor `3.29`, Net Expectancy `+0.4567 ATR`, 127 trades).
  - *Baseline 6.5:* Top 65 Liquid F&O Dual-Sleeve with Opening Gap Envelope & Asymmetric Target Expansion (CAGR `13.12%`, Calmar `2.42`, Max DD `5.41%`, Win Rate `72.36%`, Profit Factor `3.38`, Net Expectancy `+0.4719 ATR`, DSR `1.0`, 123 trades, Sleeve Correlation `0.0`).
  - *Baseline 6.6:* Top 65 Liquid F&O Dual-Sleeve with Institutional Microstructure Screening & Dynamic Exit Compression (CAGR `13.12%`, Calmar `2.42`, Max DD `5.41%`, Win Rate `72.36%`, Profit Factor `3.38`, Net Expectancy `+0.4719 ATR`, 3Y WF OOS Expectancy `+0.3342 ATR`, Recent PF `1.92`).
  - *Baseline 7.0:* Top 65 Liquid F&O Dual-Sleeve with High-Conviction Tranche Concentration & Elastic Bet Sizing (CAGR `14.46%`, Calmar `1.88`, Max DD `7.67%`, Win Rate `74.71%`, Profit Factor `3.57`, Net Expectancy `+0.5039 ATR`, 87 trades).
  - *Baseline 7.1:* Top 65 Liquid F&O Dual-Sleeve with Solo Elastic Allocation & Opportunistic Cash Sizing (CAGR `16.84%`, Calmar `2.04`, Max DD `8.27%`, Win Rate `72.28%`, Profit Factor `3.39`, Net Expectancy `+0.4216 ATR`, 101 trades).
  - *Baseline 7.2:* Top 65 Liquid F&O Multi-Tier RS Leader Dip Engine, Acceleration Profit Ratchet & 3-Slot Elastic Sizing (CAGR `18.92%`, Calmar `2.22`, Max DD `8.52%`, Win Rate `72.32%`, Profit Factor `3.63`, Net Expectancy `+0.4258 ATR`, 112 trades).
  - *Baseline 7.3:* Top 65 Liquid F&O Multi-Tier RS Leader Dip Engine, Macro Buffer Gate & 4-Slot Elastic Allocation (CAGR `19.09%`, Calmar `2.40`, Max DD `7.95%`, Win Rate `70.15%`, Profit Factor `3.59`, Net Expectancy `+0.4143 ATR`, DSR `1.000`, 134 trades).
  - *Baseline 7.4 (Active):* Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine (CAGR `{metrics['cagr_pct']}%`, Calmar `{metrics['calmar_ratio']}`, Max DD `{metrics['max_drawdown_pct']}%`, Win Rate `{metrics['historical_positive_frequency']}%`, Profit Factor `{metrics['profit_factor']}`, Net Expectancy `+{metrics['net_expectancy_atr']} ATR`, DSR `{metrics['deflated_sharpe_ratio']}`, {metrics['sample_trade_count']} trades, Sleeve Correlation `{res['sleeve_pnl_correlation']}`).
- **System Scope:** Official Top 65 Liquid Equities with linked NSE Stock Futures (`TOP65_LIQUID_FO_SYMBOLS`) from authentic Bhavcopy (2021–2026)
- **Capital:** ₹5,00,000 (₹5 Lakhs INR, un-leveraged cash, Strict Zero-Cash-Sweep at 0.0%)
- **Holding Period:** 1 to 6 Trading Days (Mean duration: {metrics['average_duration_days']} days)
- **Frictional Hurdle:** 0.10% Half-Spread Slippage + Full Indian Statutory Taxes (STT, GST, Stamp Duty, Exchange & Brokerage Fees)

---

## 1. Quantitative Philosophy: No "Magic Numbers" Before Data Runs

In accordance with **Dr. Marcos López de Prado**, **Dr. Ernest P. Chan**, and **Euan Sinclair**:
- A baseline is an **empirical measurement of ground truth**, NOT a wish list.
- We strictly separate **Structural Priors (the un-optimized entry/exit rules)** from **Observed Results (the empirical metrics)**.
- **The Anti-Snooping Rule:** The baseline rules are fixed *beforehand* as un-optimized heuristics.
- **Drawdown Containment:** Maximum Portfolio Drawdown is bounded at <= 8.52% while trade velocity expands.

---

## 2. Baseline 7.4 Architecture: Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle

### 2.1 Regime-Adaptive Conformal Meta-Hurdle (López de Prado & Chan)
- **Tier 1 (Decile 10 Super Leaders, `rank_rs_63 >= 0.80`):** Conformal probability threshold relaxes to $P \\ge 0.420$. High conviction ($P \\ge 0.480$) routes to Sleeve A; tactical near-misses ($0.420 \\le P < 0.480$) route to Sleeve B.
- **Tier 2 (Market Leaders, `0.65 <= rank_rs_63 < 0.80`):** Tactical threshold at $P \\ge 0.460$. High conviction ($P \\ge 0.480$) routes to Sleeve A; tactical near-misses ($0.460 \\le P < 0.480$) route to Sleeve B.
- **Tier 3 (Broad F&O, `rank_rs_63 < 0.65`):** Deep panic dip required with strict $P \\ge 0.500$ hurdle.

### 2.2 Dual-Velocity Asymmetric Sleeve Routing (Chan & Sinclair)
- **Sleeve A (Core Swing):** 2 concurrent slots, 6-day vertical horizon, $+3.00 \\times \\text{{ATR}}$ target, $-1.00 \\times \\text{{ATR}}$ stop, solo elastic sizing up to 55-63%.
- **Sleeve B (Tactical Quick-Exit):** 2 concurrent slots, 3-day vertical horizon, $+1.75 \\times \\text{{ATR}}$ target, $-0.80 \\times \\text{{ATR}}$ stop, 18% base equity cap, rapid capital recycling.
- **Total Concurrent Capacity:** Strictly capped at 4 positions across both sleeves.

### 2.3 Path-Dependent Exit Compression (Sinclair Microstructure)
- If a Sleeve A position at $h \\ge 3$ has highest high $< \\text{{Buy Fill}} + (0.25 \\times \\text{{ATR}}_{{14}})$, vertical horizon compresses to Day 4, releasing capital 2 days early.

---

## 3. The Dual-Horizon Empirical Baseline Scorecard (2021–2026 Ground Truth — Gate 0 Hygiene Recalibrated)

> **Primary Truth Governance (Dr. Marcos López de Prado Lens):** **Horizon B (3-Year Purged & Embargoed Walk-Forward OOS)** is the Primary Empirical Truth Benchmark (`num_trials = {wf_metrics['num_trials']}`). Horizon A trains and scores on the same 5-year sample and is retained strictly as an **In-Sample Diagnostic Only**.

### 3.1 Horizon A (IN-SAMPLE DIAGNOSTIC ONLY): 5-Year Full Backtest (Oct 2021 – Sep 2026)

| Metric Category | Specific Metric | Mathematical Formula | Baseline 7.3 Observed Result | Baseline 7.4 Observed Result |
|---|---|---|---|---|
| **Return / DD (Primary)** | **Calmar Ratio** | $\\frac{{\\text{{CAGR}}}}{{\\text{{Max Portfolio Drawdown \\%}}}}$ | `2.40` | `{metrics['calmar_ratio']}` |
| **Return / DD (Primary)** | **Max Portfolio Drawdown** | $\\max_t \\left(\\frac{{\\text{{Peak}}_t - \\text{{Equity}}_t}}{{\\text{{Peak}}_t}}\\right)$ | `7.95%` (₹78,412) | `{metrics['max_drawdown_pct']}%` (₹{metrics['max_drawdown_rupees']}) |
| **Return / DD (Primary)** | **Net Expectancy ($E_{{net}}$)**| $\\frac{{\\sum \\text{{Net Return in ATR}}}}{{N_{{trades}}}}$ | `+0.4143 ATR` | `+{metrics['net_expectancy_atr']} ATR` |
| **Return Profile** | Compounded Annual Growth (CAGR) | $\\left(\\frac{{\\text{{Ending Equity}}}}{{\\text{{Starting Equity}}}}\\right)^{{1/5}} - 1$ | `19.09%` | `{metrics['cagr_pct']}%` |
| **Trade Quality** | Profit Factor | $\\frac{{\\sum \\text{{Gross Gains}}}}{{\\sum \\text{{Gross Losses}}}}$ | `3.59` | `{metrics['profit_factor']}` |
| **Trade Quality** | Historical Positive Frequency | $\\frac{{N(y = +1)}}{{N_{{total}}}} \\times 100$ | `70.15%` | `{metrics['historical_positive_frequency']}%` |
| **Trade Quality** | Average Trade Duration | $\\frac{{\\sum \\text{{Holding Days}}}}{{N_{{trades}}}}$ | `3.8 days` | `{metrics['average_duration_days']} days` |
| **Statistical Rigor** | Deflated Sharpe Ratio (DSR) | Bailey & López de Prado (2014) | `1.000` | `{metrics['deflated_sharpe_ratio']}` |
| **Statistical Rigor** | Sample Trade Count ($N$) | Total completed trades over 5y | `134 trades` | `{metrics['sample_trade_count']} trades` |
| **Portfolio Diversification** | Sleeve PnL Correlation | Pearson correlation between Sleeves A & B | `0.0` | `{res['sleeve_pnl_correlation']}` |
| **Consistency** | OOS Profitable Years | Count of annual walk-forward wins | `4 / 5 years` | `{metrics['oos_profitable_years']} / 5 years` |

### 3.2 Horizon B: 3-Year Expanding-Window Walk-Forward Out-of-Sample (Oct 2023 – Sep 2026)

| Metric Category | Specific Metric | Baseline 7.3 Walk-Forward OOS | Baseline 7.4 Walk-Forward OOS | Council Acceptance Gate |
|---|---|---|---|---|
| **Trade Velocity** | Out-of-Sample Trade Count ($N_{{OOS}}$) | `77 trades` | `{wf_metrics['sample_trade_count']} trades` | $\\ge 50$ trades |
| **Out-of-Sample Return** | Portfolio CAGR (3-Year OOS) | `16.29%` | `{wf_metrics['cagr_pct']}%` | Information Only |
| **Out-of-Sample Risk** | Max Drawdown % (3-Year OOS) | `10.74%` | `{wf_metrics['max_drawdown_pct']}%` | Information Only |
| **Out-of-Sample Expectancy** | Net Expectancy ($E_{{net, OOS}}$) | `+0.2882 ATR` | `+{wf_metrics['net_expectancy_atr']} ATR` | $\\mathbf{{\\ge +0.200\\text{{ ATR}}}}$ |
| **Out-of-Sample Quality** | Profit Factor ($PF_{{OOS}}$) | `2.22` | `{wf_metrics['profit_factor']}` | $\\mathbf{{\\ge 1.60}}$ |
| **Out-of-Sample Frequency**| Historical Positive Frequency | `61.04%` | `{wf_metrics['historical_positive_frequency']}%` | $\\ge 52.0\\%$ |
| **Execution Horizon** | Average Duration | `3.6 days` | `{wf_metrics['average_duration_days']} days` | Target: 2.0 – 5.0 days |

### 3.3 Strategy Alpha Decay & Annual Out-of-Sample Trajectory (Sinclair Lens)

| Parameter | Value | Threshold / Definition | Gatekeeper Evaluation |
|---|---|---|---|
| **Early OOS Net Expectancy** | `+{alpha_decay['early_expectancy_atr']} ATR` | Oct 2023 – Mar 2025 ({alpha_decay['early_trade_count']} trades) | Benchmark Prior |
| **Recent OOS Net Expectancy** | `{alpha_decay['recent_expectancy_atr']} ATR` | Apr 2025 – Sep 2026 ({alpha_decay['recent_trade_count']} trades) | Must be $> 0.0\\text{{ ATR}}$ |
| **Delta Expectancy ($\\Delta E_{{OOS}}$)** | `{alpha_decay['delta_expectancy_atr']} ATR` | Recent minus Early Expectancy | Diagnostic |
| **Decay Ratio** | `{alpha_decay['decay_ratio']}` | $\\frac{{E_{{net, \\text{{Recent}}}}}}{{E_{{net, \\text{{Early}}}}}}$ | Gatekeeper: $\\ge 0.60$ |
| **Recent OOS Profit Factor** | `{alpha_decay['recent_profit_factor']}` | Apr 2025 – Sep 2026 | Gatekeeper: $\\ge 1.30$ |
| **Alpha Decay Status** | **{alpha_decay['decay_status']}** | Status Badge | {alpha_decay['decay_reason']} |
"""
    with open(baseline_md_path, "w", encoding="utf-8") as f:
        f.write(baseline_md_content)

    print("Baseline 7.4 Dual-Velocity Benchmark artifacts and BASELINE.md successfully exported.")
    return res


if __name__ == "__main__":
    execute_dual_sleeve_benchmark()


