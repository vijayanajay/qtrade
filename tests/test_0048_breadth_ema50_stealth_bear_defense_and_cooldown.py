# tests/test_0048_breadth_ema50_stealth_bear_defense_and_cooldown.py
# Frozen Golden Eval Tests for Milestone 0048:
# Experiment 2: Two-Factor Macro Breadth / EMA50 Stealth-Bear Throttle & 10-Day Stop-Out Cooldown

from datetime import date, timedelta
import numpy as np
import polars as pl
import pytest


def _make_business_dates(start: date, count: int) -> list[date]:
    out = []
    cur = start
    while len(out) < count:
        if cur.weekday() < 5:
            out.append(cur)
        cur += timedelta(days=1)
    return out


def _build_macro_test_df(
    symbols: list[str],
    n_days: int = 80,
    signal_day_idx: int = 65,
    start_date: date = date(2024, 1, 2),
) -> pl.DataFrame:
    """Builds a controlled multi-stock DataFrame for macro regime and cooldown testing."""
    dates = _make_business_dates(start_date, n_days)
    rows = []
    for sym in symbols:
        base_price = 1000.0
        for i, d in enumerate(dates):
            close_p = base_price + i * 2.0
            open_p = close_p - 1.0
            high_p = close_p + 5.0
            low_p = close_p - 5.0
            sma20 = close_p - 10.0
            ema50 = close_p - 30.0
            atr14 = 20.0
            rsi3 = 60.0
            deliv_ratio = 0.90
            range_pos = 0.60
            rank_rs_63 = 0.85
            basis_pct = 0.15

            if i == signal_day_idx:
                close_p = 1100.0
                low_p = 1090.0
                high_p = 1110.0
                open_p = 1102.0
                sma20 = 1115.0
                ema50 = 1050.0
                atr14 = 20.0
                rsi3 = 32.0
                deliv_ratio = 1.45
                range_pos = 0.50
                rank_rs_63 = 0.85
                basis_pct = 0.10
            elif i == signal_day_idx + 1:
                open_p = 1100.0
                high_p = 1110.0
                low_p = 1095.0
                close_p = 1105.0

            rows.append({
                "date": d,
                "symbol": sym,
                "open": float(open_p),
                "high": float(high_p),
                "low": float(low_p),
                "close": float(close_p),
                "volume": 1_000_000,
                "delivery_qty": 600_000,
                "delivery_pct": 60.0,
                "delivery_ratio": float(deliv_ratio),
                "ema20": float(sma20),
                "sma20": float(sma20),
                "ema50": float(ema50),
                "atr14": float(atr14),
                "rsi3": float(rsi3),
                "range_pos": float(range_pos),
                "rank_rs_63": float(rank_rs_63),
                "basis_pct": float(basis_pct),
                "oi_change_pct": 1.0,
                "rs_sector_63d": 0.05,
                "vol_regime_ratio": 1.0,
                "nifty_dist_ema20_pct": 0.5,
                "dist_ema50_pct": ((close_p - ema50) / ema50) * 100.0,
                "dist_sma20_pct": ((close_p - sma20) / sma20) * 100.0,
                "dist_ema20_pct": ((close_p - sma20) / sma20) * 100.0,
                "norm_atr_pct": (atr14 / close_p) * 100.0,
                "is_top100_eligible": True,
            })
    return pl.DataFrame(rows)


def test_scenario_1_classify_macro_regime_and_breadth_50():
    """Scenario 1: Two-Factor Macro Regime Classifier boundary states + breadth_50 computation."""
    from src.engine.dual_sleeve_runner import (
        classify_macro_regime,
        compute_benchmark_realized_volatility,
    )

    # Part A: Exact boundary states
    assert classify_macro_regime(99.0, 95.0, 100.0, 0.80) == ("BEAR_HALT", 0.0)
    assert classify_macro_regime(105.0, 110.0, 100.0, 0.39) == ("BEAR_HALT", 0.0)
    assert classify_macro_regime(105.0, 110.0, 100.0, 0.40) == ("CAUTION_THROTTLE", 0.50)
    assert classify_macro_regime(115.0, 110.0, 100.0, 0.30) == ("BULL_FULL", 1.00)

    # Part B: breadth_50 on a 10-stock DataFrame where exactly 3 of 10 have close > ema50 on Day T
    syms = [f"S{i}" for i in range(10)]
    df = _build_macro_test_df(syms, n_days=30, signal_day_idx=25)
    dates = sorted(df["date"].unique().to_list())
    target_d = dates[25]
    above_syms = {"S0", "S1", "S2"}

    df = df.with_columns(
        pl.when((pl.col("date") == target_d) & (~pl.col("symbol").is_in(list(above_syms))))
        .then(pl.col("ema50") - 10.0)
        .otherwise(pl.col("close"))
        .alias("close")
    )

    vol_df = compute_benchmark_realized_volatility(df)
    assert "breadth_50" in vol_df.columns
    b_vals = vol_df["breadth_50"].to_numpy()
    assert np.all((b_vals >= 0.0) & (b_vals <= 1.0))

    b_target = float(vol_df.filter(pl.col("date") == target_d)["breadth_50"][0])
    assert b_target == pytest.approx(0.30, abs=1e-6)


def test_scenario_2_zero_future_lookahead_in_breadth_and_macro_multiplier():
    """Scenario 2: Perturbing Day T+1 Close does not change Day T breadth_50, M_T, or Day T+1 Open admission."""
    from src.engine.dual_sleeve_runner import (
        compute_benchmark_realized_volatility,
        run_dual_sleeve_simulation,
    )

    syms = ["RELIANCE", "TCS", "INFY", "HDFCBANK"]
    sig_idx = 65
    df1 = _build_macro_test_df(syms, n_days=80, signal_day_idx=sig_idx)
    dates = sorted(df1["date"].unique().to_list())
    day_t = dates[sig_idx]
    day_t1 = dates[sig_idx + 1]

    # Run 2: Crash Day T+1 Close by -18% across all stocks (below split-detector threshold, yet forces BEAR_HALT)
    # while keeping Day T bars and Day T+1 Open identical
    df2 = df1.with_columns([
        pl.when(pl.col("date") == day_t1)
        .then(pl.col("close") * 0.82)
        .otherwise(pl.col("close"))
        .alias("close"),
        pl.when((pl.col("date") == day_t1) & (pl.col("symbol") != "RELIANCE"))
        .then(pl.col("low") * 0.82)
        .otherwise(pl.col("low"))
        .alias("low"),
    ])

    v1 = compute_benchmark_realized_volatility(df1).filter(pl.col("date") == day_t).to_dicts()[0]
    v2 = compute_benchmark_realized_volatility(df2).filter(pl.col("date") == day_t).to_dicts()[0]
    assert v1["breadth_50"] == pytest.approx(v2["breadth_50"], abs=1e-9)
    assert v1["nifty_close"] == pytest.approx(v2["nifty_close"], abs=1e-9)

    class AlwaysHighProbModel:
        def predict_proba(self, X):
            return np.array([[0.30, 0.70]])

    model = AlwaysHighProbModel()
    r1 = run_dual_sleeve_simulation(
        df1,
        use_two_factor_macro=True,
        use_multi_tier_rs=True,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        meta_model_or_fn=model,
        num_trials=47,
    )
    r2 = run_dual_sleeve_simulation(
        df2,
        use_two_factor_macro=True,
        use_multi_tier_rs=True,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        meta_model_or_fn=model,
        num_trials=47,
    )

    t1 = r1["trades"].filter(pl.col("entry_date") == day_t1).sort("symbol")
    t2 = r2["trades"].filter(pl.col("entry_date") == day_t1).sort("symbol")
    assert len(t1) > 0
    assert t1["symbol"].to_list() == t2["symbol"].to_list()
    assert t1["buy_raw_price"].to_list() == t2["buy_raw_price"].to_list()
    assert t1["shares"].to_list() == t2["shares"].to_list()


def test_scenario_3_caution_throttle_half_sizing_and_tier1_exclusivity():
    """Scenario 3: CAUTION_THROTTLE halves sizing and admits only Tier 1 RS >= 0.80 leaders."""
    from src.engine.dual_sleeve_runner import run_dual_sleeve_simulation
    from src.execution.daily_scanner import run_daily_conviction_scan

    # Build 10 stocks where steady uptrend for 60 days then mild pullback on days 61..65
    # puts nifty_close >= nifty_ema200, nifty_close < nifty_ema50, and breadth_50 == 0.50
    syms = ["RELIANCE", "TCS", "INFY", "HDFCBANK", "ICICIBANK", "SBIN", "LT", "ITC", "BHARTIARTL", "AXISBANK"]
    sig_idx = 65
    dates = _make_business_dates(date(2024, 1, 2), 80)

    rows = []
    for s_idx, sym in enumerate(syms):
        for i, d in enumerate(dates):
            # Strong uptrend for first 58 days (1000 -> 1300), then pullback to 1180 so close < ema50 but close > ema200
            if i <= 58:
                close_p = 1000.0 + i * 5.0
            else:
                close_p = 1290.0 - (i - 58) * 14.0
            ema50 = close_p - 20.0 if s_idx < 5 else close_p + 20.0  # 5 of 10 above ema50 -> breadth_50 = 0.50
            sma20 = close_p + 15.0
            atr14 = 20.0
            open_p = close_p - 1.0
            high_p = close_p + 6.0
            low_p = close_p - 6.0
            rsi3 = 60.0
            deliv_ratio = 0.90
            range_pos = 0.60
            rank_rs_63 = 0.50

            if i == sig_idx and sym in ("RELIANCE", "TCS"):
                # Both valid pullbacks: RELIANCE is Tier 1 (RS=0.85), TCS is Tier 2 (RS=0.70)
                ema50 = close_p - 20.0  # close > ema50
                sma20 = close_p + 15.0  # close < sma20
                rsi3 = 32.0
                deliv_ratio = 1.45
                range_pos = 0.55
                rank_rs_63 = 0.85 if sym == "RELIANCE" else 0.70
            elif i == sig_idx + 1 and sym in ("RELIANCE", "TCS"):
                # Inside bilateral opening bracket of Day T
                prev_close = 1290.0 - (sig_idx - 58) * 14.0
                open_p = prev_close
                high_p = prev_close + 10.0
                low_p = prev_close - 5.0
                close_p = prev_close + 5.0

            rows.append({
                "date": d,
                "symbol": sym,
                "open": float(open_p),
                "high": float(high_p),
                "low": float(low_p),
                "close": float(close_p),
                "volume": 1_000_000,
                "delivery_qty": 600_000,
                "delivery_pct": 60.0,
                "delivery_ratio": float(deliv_ratio),
                "ema20": float(sma20),
                "sma20": float(sma20),
                "ema50": float(ema50),
                "atr14": float(atr14),
                "rsi3": float(rsi3),
                "range_pos": float(range_pos),
                "rank_rs_63": float(rank_rs_63),
                "basis_pct": 0.10,
                "oi_change_pct": 1.0,
                "rs_sector_63d": 0.05,
                "vol_regime_ratio": 1.0,
                "nifty_dist_ema20_pct": -1.0,
                "dist_ema50_pct": ((close_p - ema50) / ema50) * 100.0,
                "dist_sma20_pct": ((close_p - sma20) / sma20) * 100.0,
                "dist_ema20_pct": ((close_p - sma20) / sma20) * 100.0,
                "norm_atr_pct": (atr14 / close_p) * 100.0,
                "is_top100_eligible": True,
            })

    df_caution = pl.DataFrame(rows)
    day_t = dates[sig_idx]
    day_t1 = dates[sig_idx + 1]

    class FixedProbModel:
        def predict_proba(self, X):
            return np.array([[0.35, 0.65]])

    model = FixedProbModel()

    # Backtest under CAUTION_THROTTLE
    res_caution = run_dual_sleeve_simulation(
        df_caution,
        use_two_factor_macro=True,
        use_multi_tier_rs=True,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        sleeve_a_prob_cutoff=0.500,
        sleeve_b_prob_cutoff=0.500,
        use_adaptive_hurdle=False,
        meta_model_or_fn=model,
        num_trials=47,
    )
    # Backtest under BULL_FULL (disable two-factor macro so scaler is 1.0x)
    res_bull = run_dual_sleeve_simulation(
        df_caution,
        use_two_factor_macro=False,
        use_multi_tier_rs=True,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        sleeve_a_prob_cutoff=0.500,
        sleeve_b_prob_cutoff=0.500,
        use_adaptive_hurdle=False,
        meta_model_or_fn=model,
        num_trials=47,
    )

    t_caution = res_caution["trades"].filter(pl.col("entry_date") == day_t1)
    t_bull = res_bull["trades"].filter(pl.col("entry_date") == day_t1)

    assert "TCS" not in t_caution["symbol"].to_list(), "Tier 2 (RS=0.70 < 0.80) must be blocked in CAUTION_THROTTLE"
    assert "RELIANCE" in t_caution["symbol"].to_list(), "Tier 1 (RS=0.85 >= 0.80) must be admitted in CAUTION_THROTTLE"

    sh_caution = int(t_caution.filter(pl.col("symbol") == "RELIANCE")["shares"][0])
    sh_bull = int(t_bull.filter(pl.col("symbol") == "RELIANCE")["shares"][0])
    assert sh_caution <= int(sh_bull * 0.50) + 1, f"Expected 0.50x caution sizing ({sh_caution} vs {sh_bull})"

    # Live scanner parity in CAUTION_THROTTLE
    df_up_to_t = df_caution.filter(pl.col("date") <= day_t)
    scan_caution = run_daily_conviction_scan(
        df_up_to_t,
        meta_model_or_fn=model,
        use_two_factor_macro=True,
    )
    buy_syms = [b["symbol"] for b in scan_caution["tier1_buys"]]
    assert scan_caution["macro_regime"] == "CAUTION_THROTTLE"
    assert "TCS" not in buy_syms
    assert "RELIANCE" in buy_syms


def test_scenario_4_ten_day_per_symbol_stopout_cooldown_backtest_and_live(tmp_path):
    """Scenario 4: 10-trading-day per-symbol un-ratcheted stop-out cooldown in backtest & live ledger."""
    from src.engine.dual_sleeve_runner import run_dual_sleeve_simulation
    from src.execution.portfolio_ledger import PortfolioLedger
    from src.execution.daily_scanner import run_daily_conviction_scan

    dates = _make_business_dates(date(2024, 1, 2), 95)
    # Signal 0 on day 60 -> enter day 61 -> stop out un-ratcheted on day 62
    # Signal 1 on day 65 (3 trading days after stop-out -> BLOCKED)
    # Signal 2 on day 73 (11 trading days after stop-out -> ADMITTED)
    df = _build_macro_test_df(["TITAN"], n_days=95, signal_day_idx=60, start_date=date(2024, 1, 2))
    d60, d61, d62 = dates[60], dates[61], dates[62]
    d65, d66 = dates[65], dates[66]
    d73, d74 = dates[73], dates[74]

    df = df.with_columns([
        # Fire Signal 1 on d65 and Signal 2 on d73
        pl.when(pl.col("date").is_in([d65, d73]))
        .then(pl.lit(1100.0))
        .otherwise(pl.col("close"))
        .alias("close"),
        pl.when(pl.col("date").is_in([d65, d73]))
        .then(pl.lit(1115.0))
        .otherwise(pl.col("sma20"))
        .alias("sma20"),
        pl.when(pl.col("date").is_in([d65, d73]))
        .then(pl.lit(1050.0))
        .otherwise(pl.col("ema50"))
        .alias("ema50"),
        pl.when(pl.col("date").is_in([d65, d73]))
        .then(pl.lit(32.0))
        .otherwise(pl.col("rsi3"))
        .alias("rsi3"),
        pl.when(pl.col("date").is_in([d65, d73]))
        .then(pl.lit(1.45))
        .otherwise(pl.col("delivery_ratio"))
        .alias("delivery_ratio"),
        pl.when(pl.col("date").is_in([d65, d73]))
        .then(pl.lit(0.50))
        .otherwise(pl.col("range_pos"))
        .alias("range_pos"),
        pl.when(pl.col("date").is_in([d65, d73]))
        .then(pl.lit(1110.0))
        .otherwise(pl.col("high"))
        .alias("high"),
        pl.when(pl.col("date").is_in([d65, d73]))
        .then(pl.lit(1090.0))
        .when(pl.col("date") == d62)
        .then(pl.lit(1070.0))
        .otherwise(pl.col("low"))
        .alias("low"),
        pl.when(pl.col("date").is_in([d66, d74]))
        .then(pl.lit(1100.0))
        .otherwise(pl.col("open"))
        .alias("open"),
    ])

    class HighProbModel:
        def predict_proba(self, X):
            return np.array([[0.25, 0.75]])

    res = run_dual_sleeve_simulation(
        df,
        stopout_cooldown_days=10,
        use_multi_tier_rs=True,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        sleeve_a_prob_cutoff=0.500,
        sleeve_b_prob_cutoff=0.500,
        use_adaptive_hurdle=False,
        meta_model_or_fn=HighProbModel(),
        num_trials=47,
    )
    entry_dates = res["trades"]["entry_date"].to_list()
    assert d61 in entry_dates, "Initial entry on d61 should execute"
    assert d66 not in entry_dates, "Re-entry 3 trading days after un-ratcheted stop-out must be BLOCKED"
    assert d74 in entry_dates, "Re-entry 11 trading days after stop-out must be ADMITTED"

    # Part B: Live PortfolioLedger & daily_scanner parity
    ledger = PortfolioLedger(data_dir=str(tmp_path / "papertrade"), initial_capital=500000.0)
    # Open and stop-out TITAN (loss, un-ratcheted) 4 trading days before d65
    ledger.open_position("TITAN", entry_price=1100.0, shares=50, atr14=20.0, entry_date=str(d60))
    ledger.close_position("TITAN", exit_price=1075.0, exit_date=str(dates[61]), reason="STOP_LOSS")
    # Open and profitably close RELIANCE 4 trading days before d65
    ledger.open_position("RELIANCE", entry_price=1100.0, shares=50, atr14=20.0, entry_date=str(d60))
    ledger.close_position("RELIANCE", exit_price=1160.0, exit_date=str(dates[61]), reason="TARGET_HIT")

    df_live = _build_macro_test_df(["TITAN", "RELIANCE"], n_days=66, signal_day_idx=65, start_date=date(2024, 1, 2))
    scan = run_daily_conviction_scan(
        df_live,
        meta_model_or_fn=HighProbModel(),
        ledger=ledger,
        stopout_cooldown_days=10,
    )
    buy_syms = [b["symbol"] for b in scan["tier1_buys"]]
    assert "TITAN" not in buy_syms, "TITAN must be blocked by 10-day stop-out cooldown"
    assert "RELIANCE" in buy_syms, "RELIANCE (profitable exit) must NOT be blocked by stop-out cooldown"
    audit_reasons = {a["symbol"]: a.get("reason") for a in scan.get("candidate_audit_log", []) if "reason" in a}
    assert audit_reasons.get("TITAN") == "REJECTED_STOPOUT_COOLDOWN"


def test_scenario_5_real_bhavcopy_experiment2_invariants_and_scorecard():
    """Scenario 5: Ground-truth real NSE Bhavcopy Experiment 2 structural invariants & OOS scorecard."""
    from src.data.pipeline import load_daily_bars_parquet
    from src.engine.dual_sleeve_runner import run_baseline81_dual_sleeve_walk_forward

    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    res = run_baseline81_dual_sleeve_walk_forward(df_real)
    trades = res["trades"]
    metrics = res["metrics"]

    assert metrics["num_trials"] == 47
    assert len(trades) > 0

    # Verify AC-0048-2: zero un-ratcheted stop-out symbols re-entered within < 10 trading sessions
    unique_dates = sorted(df_real["date"].unique().to_list())
    date_to_idx = {d: i for i, d in enumerate(unique_dates)}
    last_stop_idx: dict[str, int] = {}
    for row in trades.sort("entry_date").iter_rows(named=True):
        sym = row["symbol"]
        e_idx = date_to_idx[row["entry_date"]]
        if sym in last_stop_idx:
            assert (e_idx - last_stop_idx[sym]) >= 10, (
                f"Cooldown violation for {sym}: re-entered {e_idx - last_stop_idx[sym]} trading days after stop-out"
            )
        if row["net_pnl"] < 0 and not row.get("is_ratcheted", False):
            last_stop_idx[sym] = date_to_idx[row["exit_date"]]
