# tests/test_0046_forensic_audit_hygiene_and_parity.py
# Frozen Golden Eval Tests for Milestone 0046: Forensic Audit Hygiene, Live-Backtest Parity & Zero-Leakage Integrity

from datetime import date, timedelta
import json
from pathlib import Path
from typing import Any, List
import numpy as np
import polars as pl
import pytest

from src.data.corporate_actions import adjust_corporate_splits
from src.data.pipeline import load_daily_bars_parquet
from src.engine.dual_sleeve_runner import (
    compute_benchmark_realized_volatility,
    run_dual_sleeve_simulation,
    run_dual_sleeve_walk_forward,
)
from src.engine.metalabeling import extract_pullback_meta_features
from src.execution.daily_scanner import (
    run_catchup_replay,
    run_daily_conviction_scan,
    update_daily_session_data,
)
from src.execution.portfolio_ledger import PortfolioLedger


class _SpyMetaModel:
    """Records exact feature vectors passed into predict_proba and returns a fixed probability."""

    def __init__(self, prob: float = 0.65):
        self.prob = prob
        self.recorded_vectors: List[np.ndarray] = []

    def predict_proba(self, X: np.ndarray) -> np.ndarray:
        arr = np.asarray(X, dtype=float)
        self.recorded_vectors.append(arr.copy())
        n = arr.shape[0]
        return np.column_stack([np.full(n, 1.0 - self.prob), np.full(n, self.prob)])


def _make_single_stock_history(
    symbol: str = "RELIANCE",
    n_days: int = 65,
    base_price: float = 1000.0,
    last_close_below_sma20: bool = True,
    last_range_pos: float = 0.55,
    last_delivery_qty: float = 1_500_000.0,
    last_delivery_ratio_target: float = 1.45,
    last_basis_pct: float = 0.10,
    macro_bear: bool = False,
) -> pl.DataFrame:
    """Creates deterministic multi-day OHLCV history for scanner parity tests."""
    start = date(2025, 1, 1)
    rows = []
    # Base delivery_qty for prior 19 days so 20d SMA yields desired ratio on final day
    # Let prior 19 days have delivery_qty = d_base; final day has last_delivery_qty
    # Then sma20 = (19 * d_base + last_delivery_qty) / 20 => ratio = last_delivery_qty / sma20
    # Solving for d_base: d_base = last_delivery_qty * (20 / target - 1) / 19
    d_base = last_delivery_qty * (20.0 / last_delivery_ratio_target - 1.0) / 19.0

    for i in range(n_days):
        d = start + timedelta(days=i)
        if macro_bear:
            # Downtrending prices so final close < 0.975 * ema200
            c = base_price * (1.0 - 0.003 * i)
            if i == n_days - 1:
                c = base_price * 0.70
        else:
            # Uptrending prices so close > ema50 and nifty_close >= 0.975 * nifty_ema200
            c = base_price + (i * 3.0) + (8.0 * np.sin(i * 0.5))
            if i == n_days - 1:
                if last_close_below_sma20:
                    # Mild dip below SMA20 while still well above EMA50
                    c = (base_price + (i - 10) * 3.0) - 5.0
                else:
                    # Above SMA20
                    c = (base_price + i * 3.0) + 15.0

        high = c + 10.0 * (1.0 - last_range_pos) if i == n_days - 1 else c + 12.0
        low = c - 10.0 * last_range_pos if i == n_days - 1 else c - 12.0
        open_p = (high + low) / 2.0
        deliv_q = last_delivery_qty if i == n_days - 1 else d_base
        vol = deliv_q * 2.0
        fut_c = c * (1.0 + last_basis_pct / 100.0) if i == n_days - 1 else c * 1.001

        rows.append({
            "symbol": symbol,
            "date": d,
            "open": float(open_p),
            "high": float(high),
            "low": float(low),
            "close": float(c),
            "volume": float(vol),
            "delivery_qty": float(deliv_q),
            "atr14": 15.0,
            "futures_close": float(fut_c),
            "futures_oi": 1_000_000.0,
            "futures_change_oi": 10_000.0,
        })
    return pl.DataFrame(rows)


def test_scenario_1_stationary_feature_parity_delivery_ratio_and_hv_ratio():
    """Scenario 1: daily_scanner passes delivery_ratio (index 4) and computes HV10/HV30 vol_regime_ratio."""
    df_raw = _make_single_stock_history(
        symbol="RELIANCE",
        n_days=65,
        last_close_below_sma20=True,
        last_range_pos=0.55,
        last_delivery_qty=1_500_000.0,
        last_delivery_ratio_target=1.45,
        last_basis_pct=0.10,
    )
    df_updated = update_daily_session_data(df_raw)

    # 1. vol_regime_ratio must match metalabeling.py (HV10 / HV30) within 1e-6
    df_without_vr = df_updated.drop("vol_regime_ratio")
    meta_feats = extract_pullback_meta_features(df_without_vr)
    scanner_vr = df_updated["vol_regime_ratio"].to_numpy()
    meta_vr = meta_feats["vol_regime_ratio"].to_numpy()
    assert np.allclose(scanner_vr, meta_vr, atol=1e-6), (
        f"vol_regime_ratio mismatch: scanner[-1]={scanner_vr[-1]}, metalabeling[-1]={meta_vr[-1]}"
    )

    # 2. Spy model verifies exact 10-feature vector passed during scan
    spy = _SpyMetaModel(prob=0.65)
    res = run_daily_conviction_scan(df_raw, meta_model_or_fn=spy)

    assert len(spy.recorded_vectors) >= 1, "Expected spy model to be called on valid pullback setup"
    f_vec = spy.recorded_vectors[-1]
    assert f_vec.shape == (1, 10)
    # Index 4 MUST be delivery_ratio (~1.45), NOT delivery_qty (1_500_000)
    assert f_vec[0, 4] == pytest.approx(1.45, rel=1e-3), (
        f"Index 4 corrupted! Expected delivery_ratio ~1.45, got {f_vec[0, 4]}"
    )
    assert f_vec[0, 3] == pytest.approx(float(meta_vr[-1]), abs=1e-6)


def test_scenario_2_live_vs_backtest_gate_parity_in_daily_scanner():
    """Scenario 2: daily_scanner enforces Macro Gate, Basis Gate, close < sma20, and range_pos >= 0.40."""
    spy = _SpyMetaModel(prob=0.65)

    # Case A: Macro Bear Gate (nifty_close < 0.975 * nifty_ema200)
    df_bear = _make_single_stock_history(macro_bear=True, last_close_below_sma20=True, last_range_pos=0.55)
    res_bear = run_daily_conviction_scan(df_bear, meta_model_or_fn=spy)
    assert len(res_bear["tier1_buys"]) == 0
    assert res_bear.get("macro_regime") == "BEAR_CASH_PROTECTION"

    # Case B: Futures Basis Gate (basis_pct = -0.25% < -0.12%)
    df_bad_basis = _make_single_stock_history(last_basis_pct=-0.25, last_close_below_sma20=True, last_range_pos=0.55)
    res_bad_basis = run_daily_conviction_scan(df_bad_basis, meta_model_or_fn=spy)
    assert len(res_bad_basis["tier1_buys"]) == 0

    # Case C: SMA20 Dip Rule (close >= sma20)
    df_above_sma = _make_single_stock_history(last_close_below_sma20=False, last_range_pos=0.55, last_basis_pct=0.10)
    res_above_sma = run_daily_conviction_scan(df_above_sma, meta_model_or_fn=spy)
    assert len(res_above_sma["tier1_buys"]) == 0

    # Case D: Range Position Rule (range_pos = 0.37 < 0.40)
    df_low_range = _make_single_stock_history(last_close_below_sma20=True, last_range_pos=0.37, last_basis_pct=0.10)
    res_low_range = run_daily_conviction_scan(df_low_range, meta_model_or_fn=spy)
    assert len(res_low_range["tier1_buys"]) == 0

    # Case E: Valid Baseline 7.4 Setup
    df_valid = _make_single_stock_history(last_close_below_sma20=True, last_range_pos=0.45, last_basis_pct=-0.05)
    res_valid = run_daily_conviction_scan(df_valid, meta_model_or_fn=spy)
    assert len(res_valid["tier1_buys"]) == 1
    assert res_valid["tier1_buys"][0]["symbol"] == "RELIANCE"
    assert res_valid.get("macro_regime") == "BULL_ACTIVE"


def test_scenario_3_zero_future_lookahead_in_backtest_macro_gate():
    """Scenario 3: Crashing Day T+1 Close by -50% must not alter Day T+1 Open entry admission."""
    # Build 70-day history where Day 65 (signal day T) triggers a valid pullback on RELIANCE,
    # and Day 66 (entry day T+1) opens cleanly above Day 65 low.
    start = date(2025, 1, 1)
    syms = ["RELIANCE", "TCS", "INFY"]
    rows = []
    for sym_idx, sym in enumerate(syms):
        for i in range(70):
            d = start + timedelta(days=i)
            base = 1000.0 + sym_idx * 100.0
            c = base + i * 4.0
            if sym == "RELIANCE" and i == 64:
                # Signal day T: dip below SMA20, above EMA50, low RSI3, high delivery, range_pos >= 0.45
                c = base + 55 * 4.0 - 10.0
                open_p = c
            elif sym == "RELIANCE" and i == 65:
                # Entry day T+1: open within [low_t0, close_t0 + 0.60 * atr14] so opening bracket admits entry
                prev_dip_c = base + 55 * 4.0 - 10.0
                open_p = prev_dip_c + 2.0
                c = prev_dip_c + 10.0
            else:
                open_p = c
            high = max(open_p, c) + 8.0
            low = min(open_p, c) - 12.0
            deliv_q = 2_000_000.0 if (sym == "RELIANCE" and i == 64) else 1_000_000.0
            rows.append({
                "symbol": sym,
                "date": d,
                "open": float(open_p),
                "high": float(high),
                "low": float(low),
                "close": float(c),
                "volume": float(deliv_q * 2.0),
                "delivery_qty": float(deliv_q),
                "atr14": 20.0,
                "futures_close": float(c * 1.001),
                "futures_oi": 1_000_000.0,
                "futures_change_oi": 10_000.0,
            })

    df_orig = pl.DataFrame(rows)
    entry_day = start + timedelta(days=65)

    # Perturbed version: crash Day T+1 Close by -50% on peer stocks (TCS, INFY) so nifty_close crashes
    # below nifty_ema200 on Day T+1, while keeping Day T bars and RELIANCE Day T+1 Open identical.
    df_crashed = df_orig.with_columns(
        pl.when((pl.col("date") == entry_day) & (pl.col("symbol") != "RELIANCE"))
        .then(pl.col("close") * 0.50)
        .otherwise(pl.col("close"))
        .alias("close")
    )

    spy = _SpyMetaModel(prob=0.65)
    sim_kwargs = dict(
        meta_model_or_fn=spy,
        use_multi_tier_rs=True,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        macro_buffer_pct=0.025,
        use_adaptive_hurdle=True,
        adaptive_tier1_cutoff=0.420,
        adaptive_tier2_cutoff=0.460,
        adaptive_tier3_cutoff=0.500,
    )
    res_orig = run_dual_sleeve_simulation(df_orig, **sim_kwargs)
    res_crashed = run_dual_sleeve_simulation(df_crashed, **sim_kwargs)

    t_orig = res_orig["trades"].filter((pl.col("symbol") == "RELIANCE") & (pl.col("entry_date") == entry_day))
    t_crashed = res_crashed["trades"].filter((pl.col("symbol") == "RELIANCE") & (pl.col("entry_date") == entry_day))

    assert len(t_orig) == 1, "Expected RELIANCE entry on Day T+1 in original run"
    assert len(t_crashed) == 1, (
        "LOOKAHEAD DETECTED: Crashing Day T+1 Close prevented Day T+1 Open entry!"
    )
    assert t_orig["buy_raw_price"][0] == t_crashed["buy_raw_price"][0]
    assert t_orig["shares"][0] == t_crashed["shares"][0]


def test_scenario_4_corporate_split_adjustment_and_equal_weight_proxy():
    """Scenario 4: 10:1 split adjustment preserves continuity and eliminates false benchmark shocks."""
    # Part A: Controlled 10:1 split on day 40
    start = date(2025, 1, 1)
    rows = []
    for i in range(60):
        d = start + timedelta(days=i)
        # Peer stock stays flat at 100.0
        rows.append({
            "symbol": "TCS",
            "date": d,
            "open": 100.0,
            "high": 101.0,
            "low": 99.0,
            "close": 100.0,
            "volume": 100_000.0,
            "delivery_qty": 50_000.0,
            "atr14": 2.0,
        })
        # BAJFINANCE 10:1 split on day 40
        if i < 40:
            o, h, l, c, v, dq, atr = 9000.0, 9100.0, 8900.0, 9000.0, 100_000.0, 50_000.0, 150.0
        else:
            o, h, l, c, v, dq, atr = 900.0, 910.0, 890.0, 902.0, 1_000_000.0, 500_000.0, 15.0
        rows.append({
            "symbol": "BAJFINANCE",
            "date": d,
            "open": o,
            "high": h,
            "low": l,
            "close": c,
            "volume": v,
            "delivery_qty": dq,
            "atr14": atr,
        })

    df_raw = pl.DataFrame(rows)
    df_adj = adjust_corporate_splits(df_raw)

    bf_pre = df_adj.filter((pl.col("symbol") == "BAJFINANCE") & (pl.col("date") == start + timedelta(days=39)))
    bf_post = df_adj.filter((pl.col("symbol") == "BAJFINANCE") & (pl.col("date") == start + timedelta(days=40)))
    assert bf_pre["close"][0] == pytest.approx(900.0, rel=1e-3)
    assert bf_pre["volume"][0] == pytest.approx(1_000_000.0, rel=1e-3)
    assert bf_pre["delivery_qty"][0] == pytest.approx(500_000.0, rel=1e-3)
    assert bf_post["close"][0] == pytest.approx(902.0, rel=1e-3)

    vol_df = compute_benchmark_realized_volatility(df_raw)
    split_row = vol_df.filter(pl.col("date") == start + timedelta(days=40))
    assert abs(float(split_row["nifty_log_ret"][0])) < 0.005, (
        f"Split shock leaked into benchmark proxy: log_ret={split_row['nifty_log_ret'][0]}"
    )
    assert split_row["vol_regime"][0] != "turbulent"

    # Part B: Real NSE Bhavcopy around BAJFINANCE 10:1 split on 2025-06-16
    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    vol_real = compute_benchmark_realized_volatility(df_real)
    bf_split_row = vol_real.filter(pl.col("date") == date(2025, 6, 16))
    assert len(bf_split_row) == 1
    assert abs(float(bf_split_row["nifty_log_ret"][0])) < 0.025, (
        f"Real BAJFINANCE 2025-06-16 split corrupted benchmark proxy: log_ret={bf_split_row['nifty_log_ret'][0]}"
    )


def test_scenario_5_honest_multi_trial_dsr_and_walk_forward_governance():
    """Scenario 5: num_trials propagates into DSR (strictly deflating multi-trial Sharpe)."""
    from src.engine.metrics import compute_performance_metrics

    # Create a controlled equity curve with moderate annualized Sharpe (~1.1)
    rng = np.random.default_rng(42)
    n_days = 252
    daily_rets = rng.normal(loc=0.00045, scale=0.0065, size=n_days)
    equity = 500_000.0 * np.cumprod(1.0 + daily_rets)
    start = date(2025, 1, 1)
    equity_df = pl.DataFrame({
        "date": [start + timedelta(days=i) for i in range(n_days)],
        "equity": equity,
    })
    trades_df = pl.DataFrame({
        "entry_date": [start],
        "exit_date": [start + timedelta(days=5)],
        "outcome_label": [1],
        "holding_days": [5],
        "net_pnl": [5000.0],
        "net_pnl_in_atr": [0.5],
        "gross_gain": [5000.0],
        "gross_loss": [0.0],
    })

    m1 = compute_performance_metrics(trades_df, equity_df, start_date="2025-01-01", end_date="2025-12-31", num_trials=1)
    m45 = compute_performance_metrics(trades_df, equity_df, start_date="2025-01-01", end_date="2025-12-31", num_trials=45)

    assert m1["num_trials"] == 1
    assert m45["num_trials"] == 45
    assert m45["deflated_sharpe_ratio"] < m1["deflated_sharpe_ratio"], (
        f"Expected multi-trial DSR ({m45['deflated_sharpe_ratio']}) < single-trial DSR ({m1['deflated_sharpe_ratio']})"
    )

    # Verify run_dual_sleeve_simulation accepts and propagates num_trials
    df_sim = _make_single_stock_history(n_days=70)
    spy = _SpyMetaModel(prob=0.65)
    res_sim = run_dual_sleeve_simulation(df_sim, meta_model_or_fn=spy, num_trials=45)
    assert res_sim["metrics"]["num_trials"] == 45


def test_scenario_6_paper_ledger_autoclose_and_6pct_cash_floor(tmp_path):
    """Scenario 6: open_position enforces 6% cash floor; run_catchup_replay auto-closes triggered exits."""
    ledger = PortfolioLedger(
        data_dir=str(tmp_path),
        initial_capital=500_000.0,
        num_tranches=4,
    )

    # Part A: 6% minimum residual cash floor
    ledger.cash = 10_000.0  # 2% of 500,000 equity (< 6% floor)
    dust_pos = ledger.open_position(
        symbol="TATASTEEL",
        entry_price=180.75,
        shares=500,
        atr14=4.90,
        entry_date="2026-11-18",
    )
    assert dust_pos is None, "open_position bypassed 6% minimum cash floor and filled a dust trade!"
    assert "TATASTEEL" not in ledger.open_positions
    assert ledger.cash == pytest.approx(10_000.0, abs=1e-6)

    # Part B: Auto-close in run_catchup_replay when stop/target/horizon triggers
    ledger.cash = 500_000.0
    pos = ledger.open_position(
        symbol="RELIANCE",
        entry_price=100.0,
        shares=1000,
        atr14=5.0,
        entry_date="2026-11-10",
    )
    assert pos is not None
    cash_after_buy = ledger.cash
    ledger.last_processed_date = "2026-11-10"
    ledger._save_state()

    # Day 2 (2026-11-11): hits target_price (115.0)
    replay_df = pl.DataFrame([
        {
            "symbol": "RELIANCE",
            "date": date(2026, 11, 10),
            "open": 100.0,
            "high": 102.0,
            "low": 99.0,
            "close": 101.0,
        },
        {
            "symbol": "RELIANCE",
            "date": date(2026, 11, 11),
            "open": 102.0,
            "high": 116.5,  # Exceeds target_price = 115.0
            "low": 101.0,
            "close": 115.5,
        },
    ])

    summary = run_catchup_replay(ledger, replay_df, target_end_date="2026-11-11")
    assert summary["replayed_sessions_count"] == 1
    assert "RELIANCE" not in ledger.open_positions, "run_catchup_replay failed to auto-close triggered position!"
    closed_trades = json.loads(ledger.trades_file.read_text(encoding="utf-8"))
    assert len(closed_trades) == 1
    assert closed_trades[0]["symbol"] == "RELIANCE"
    assert ledger.cash > cash_after_buy + 110_000.0


def test_scenario_7_ground_truth_production_artifacts():
    """Scenario 7: Production JSON artifacts on disk reflect Horizon B primary truth and multi-trial DSR."""
    bm_path = Path("data/static/api/v1/baseline_metrics.json")
    ht_path = Path("data/static/api/v1/historical_trades.json")
    ec_path = Path("data/static/api/v1/equity_curve.json")

    assert bm_path.exists() and ht_path.exists() and ec_path.exists()

    bm = json.loads(bm_path.read_text(encoding="utf-8"))
    ht = json.loads(ht_path.read_text(encoding="utf-8"))
    ec = json.loads(ec_path.read_text(encoding="utf-8"))

    assert bm.get("primary_horizon") == "horizon_b_walk_forward_oos"
    assert bm.get("horizon_a_diagnostic_only") is True
    assert bm["walk_forward_metrics"]["num_trials"] >= 20
    assert bm["walk_forward_metrics"]["sample_trade_count"] > 0
    assert ht["total_count"] > 0
    assert ec["point_count"] > 0
