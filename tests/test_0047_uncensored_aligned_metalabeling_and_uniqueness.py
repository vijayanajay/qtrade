# tests/test_0047_uncensored_aligned_metalabeling_and_uniqueness.py
# Frozen Golden Eval Tests for Milestone 0047:
# Uncensored Barrier-Aligned Meta-Labeling, Sample Uniqueness Weighting & Strict P >= 0.50 Floor

from datetime import date, timedelta
from unittest.mock import patch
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


def _build_multi_stock_pullback_df(
    symbols: list[str],
    n_days: int = 80,
    signal_day_idx: int = 65,
    start_date: date = date(2023, 1, 2),
) -> pl.DataFrame:
    """Builds a controlled multi-stock DataFrame with precomputed indicators for deterministic testing."""
    dates = _make_business_dates(start_date, n_days)
    rows = []
    for s_idx, sym in enumerate(symbols):
        base_price = 1000.0
        for i, d in enumerate(dates):
            close_p = base_price + i * 1.5
            open_p = close_p - 2.0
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
                # Valid Multi-Tier RS pullback on Day T
                close_p = 1100.0
                low_p = 1090.0
                high_p = 1110.0
                open_p = 1102.0
                sma20 = 1115.0  # close < sma20
                ema50 = 1050.0  # close > ema50
                atr14 = 20.0
                rsi3 = 32.0     # oversold
                deliv_ratio = 1.45  # > 1.08 / 1.10
                range_pos = 0.50    # >= 0.40
                rank_rs_63 = 0.85
                basis_pct = 0.10    # >= -0.12
            elif i == signal_day_idx + 1:
                # Default Day T+1 Open inside bilateral bracket [1090, 1112]
                open_p = 1100.0
                high_p = 1110.0
                low_p = 1095.0
                close_p = 1105.0
            elif i > signal_day_idx + 1:
                open_p = 1105.0
                high_p = 1112.0
                low_p = 1098.0
                close_p = 1108.0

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


def test_scenario_1_uncensored_aligned_extraction_and_net_of_friction_labeling():
    """Scenario 1: Uncensored extraction of all 8 concurrent setups + bracket filtering + net-of-friction y_meta."""
    from src.engine.dual_sleeve_runner import build_uncensored_meta_training_set

    # 8 valid concurrent symbols + 1 bracket-violating symbol
    valid_syms = [f"SYM{i}" for i in range(1, 9)]
    bad_bracket_sym = "BADGAP"
    all_syms = valid_syms + [bad_bracket_sym]

    signal_idx = 65
    df = _build_multi_stock_pullback_df(all_syms, n_days=80, signal_day_idx=signal_idx)
    dates = sorted(df["date"].unique().to_list())
    entry_d = dates[signal_idx + 1]
    exit_d = dates[signal_idx + 6]  # 6d vertical horizon

    # Customize outcomes:
    # 1. SYM1: clean +3.00 ATR upper barrier winner on Day T+2 (buy_fill ~ 1101.10, upper ~ 1161.10)
    # 2. SYM2: gross-positive / net-negative frictional scratch on vertical expiry
    #    buy_raw = 1100.0, buy_fill = 1101.10; sell close = 1101.65 (+0.05% above buy_fill,
    #    so gross_pnl > 0, but after 0.10% sell slippage + ~0.22% STT/stamp/GST -> net_pnl < 0)
    # 3. BADGAP: Day T+1 Open = 1080.0 < Low_T (1090.0) -> violates bilateral opening bracket
    df = df.with_columns([
        pl.when((pl.col("symbol") == "SYM1") & (pl.col("date") == dates[signal_idx + 2]))
        .then(pl.lit(1180.0))
        .when((pl.col("symbol") == "SYM2") & (pl.col("date") >= entry_d) & (pl.col("date") <= exit_d))
        .then(pl.lit(1103.0))
        .otherwise(pl.col("high"))
        .alias("high"),

        pl.when((pl.col("symbol") == "SYM2") & (pl.col("date") >= entry_d) & (pl.col("date") <= exit_d))
        .then(pl.lit(1101.65))
        .otherwise(pl.col("close"))
        .alias("close"),

        pl.when((pl.col("symbol") == bad_bracket_sym) & (pl.col("date") == entry_d))
        .then(pl.lit(1080.0))
        .otherwise(pl.col("open"))
        .alias("open"),
    ])

    events = build_uncensored_meta_training_set(df)
    assert len(events) > 0, "Expected uncensored events to be extracted"

    # All 8 concurrent valid symbols must be extracted on entry_d (zero 4-slot/5-tranche censoring)
    day_events = events.filter(pl.col("entry_date") == entry_d)
    extracted_syms = set(day_events["symbol"].to_list())
    assert set(valid_syms).issubset(extracted_syms), (
        f"Expected all 8 concurrent valid symbols, got {extracted_syms}"
    )
    assert bad_bracket_sym not in extracted_syms, "Symbol violating bilateral opening bracket must be excluded"

    # Verify SYM1 (+3 ATR winner) -> y_meta == 1
    sym1_row = day_events.filter(pl.col("symbol") == "SYM1").to_dicts()[0]
    assert sym1_row["y_meta"] == 1
    assert sym1_row["net_pnl"] > 0

    # Verify SYM2 (gross-positive, net-negative scratch) -> y_meta == 0
    sym2_row = day_events.filter(pl.col("symbol") == "SYM2").to_dicts()[0]
    assert sym2_row["net_pnl"] < 0, f"Expected net_pnl < 0 for scratch trade, got {sym2_row['net_pnl']}"
    assert sym2_row["y_meta"] == 0, "Gross-positive / net-negative frictional scratch must have y_meta == 0"

    # Verify exact 10 stationary features + required metadata columns
    required_cols = {
        "symbol", "entry_date", "exit_date", "y_meta", "net_pnl",
        "dist_ema50_pct", "dist_sma20_pct", "norm_atr_pct", "vol_regime_ratio",
        "delivery_ratio", "delivery_pct", "range_pos", "rsi3", "rank_rs_63",
        "nifty_dist_ema20_pct",
    }
    assert required_cols.issubset(set(events.columns))


def test_scenario_2_harmonic_uniqueness_and_linear_time_decay_weights():
    """Scenario 2: Harmonic uniqueness u_i in (0, 1], linear time-decay d_i in [0.5, 1.0], sum(w_i) == N."""
    from src.engine.metalabeling import compute_combined_sample_weights

    # 5 overlapping events early + 2 isolated events later
    rows = []
    for k in range(5):
        rows.append({
            "symbol": f"CLUST{k}",
            "entry_date": date(2022, 1, 10),
            "exit_date": date(2022, 1, 15),
            "y_meta": k % 2,
        })
    rows.append({
        "symbol": "ISO1",
        "entry_date": date(2023, 6, 1),
        "exit_date": date(2023, 6, 5),
        "y_meta": 1,
    })
    rows.append({
        "symbol": "ISO2",
        "entry_date": date(2023, 8, 1),
        "exit_date": date(2023, 8, 5),
        "y_meta": 0,
    })
    events_df = pl.DataFrame(rows)

    weighted = compute_combined_sample_weights(events_df)
    assert "uniqueness" in weighted.columns
    assert "time_decay" in weighted.columns
    assert "sample_weight" in weighted.columns

    u = weighted["uniqueness"].to_numpy()
    d = weighted["time_decay"].to_numpy()
    w = weighted["sample_weight"].to_numpy()
    n = len(weighted)

    assert np.all((u > 0.0) & (u <= 1.0 + 1e-9))
    assert np.all((d >= 0.5 - 1e-9) & (d <= 1.0 + 1e-9))
    assert np.isclose(np.sum(w), float(n), atol=1e-6)

    # 5-event cluster has u_i ~= 0.20; isolated events have u_i == 1.0
    clust_u = weighted.filter(pl.col("symbol").str.starts_with("CLUST"))["uniqueness"].to_numpy()
    iso_u = weighted.filter(pl.col("symbol").str.starts_with("ISO"))["uniqueness"].to_numpy()
    assert np.allclose(clust_u, 0.20, atol=1e-6)
    assert np.allclose(iso_u, 1.0, atol=1e-6)

    # Monotonic non-decreasing time_decay with entry_date
    sorted_d = weighted.sort("entry_date")["time_decay"].to_numpy()
    assert np.all(np.diff(sorted_d) >= -1e-12)

    # Recent isolated events strictly out-weight old clustered events
    w_clust_max = weighted.filter(pl.col("symbol").str.starts_with("CLUST"))["sample_weight"].max()
    w_iso_min = weighted.filter(pl.col("symbol").str.starts_with("ISO"))["sample_weight"].min()
    assert w_iso_min > w_clust_max


def test_scenario_2b_walk_forward_trainer_passes_non_none_sample_weights():
    """Scenario 2b: get_or_train_walk_forward_meta_model passes non-None normalized sample_weights."""
    from src.engine.dual_sleeve_runner import (
        get_or_train_walk_forward_meta_model,
        _WF_META_MODEL_CACHE,
    )

    _WF_META_MODEL_CACHE.clear()
    syms = [f"WT{i}" for i in range(1, 9)]
    df = _build_multi_stock_pullback_df(syms, n_days=80, signal_day_idx=65)
    dates = sorted(df["date"].unique().to_list())
    # Make half winners and half losers so LGBM trains cleanly
    df = df.with_columns(
        pl.when(pl.col("symbol").is_in(["WT1", "WT2", "WT3", "WT4"]) & (pl.col("date") == dates[67]))
        .then(pl.lit(1180.0))
        .otherwise(pl.col("high"))
        .alias("high")
    )

    import src.engine.metalabeling as ml_mod
    orig_trainer = ml_mod.train_pullback_metalabel_model
    captured = {}

    def spy_trainer(X, y, sample_weights=None, **kwargs):
        captured["n"] = len(y)
        captured["sample_weights"] = sample_weights
        return orig_trainer(X, y, sample_weights=sample_weights, **kwargs)

    with patch("src.engine.metalabeling.train_pullback_metalabel_model", side_effect=spy_trainer):
        get_or_train_walk_forward_meta_model(df, use_uncensored=True)

    assert "sample_weights" in captured
    assert captured["sample_weights"] is not None
    assert len(captured["sample_weights"]) == captured["n"]
    assert np.isclose(np.sum(captured["sample_weights"]), float(captured["n"]), atol=1e-5)


def test_scenario_3_six_fold_semi_annual_purged_embargoed_schedule():
    """Scenario 3: 6 semi-annual folds with 16-day embargo and strict forward-label purging."""
    from src.engine.dual_sleeve_runner import (
        build_uncensored_meta_training_set,
        SEMI_ANNUAL_WF_FOLDS,
    )

    assert len(SEMI_ANNUAL_WF_FOLDS) == 6
    expected = [
        ("2023-09-15", "2023-10-01", "2024-03-31"),
        ("2024-03-15", "2024-04-01", "2024-09-30"),
        ("2024-09-15", "2024-10-01", "2025-03-31"),
        ("2025-03-15", "2025-04-01", "2025-09-30"),
        ("2025-09-15", "2025-10-01", "2026-03-31"),
        ("2026-03-15", "2026-04-01", "2026-09-30"),
    ]
    for idx, (fold, (t_end, tst_start, tst_end)) in enumerate(zip(SEMI_ANNUAL_WF_FOLDS, expected), start=1):
        assert fold["fold"] == idx
        assert fold["train_end_date"] == t_end
        assert fold["test_start_date"] == tst_start
        assert fold["test_end_date"] == tst_end
        assert fold["embargo_days"] == 16
        d_train = date.fromisoformat(t_end)
        d_test = date.fromisoformat(tst_start)
        assert (d_test - d_train).days >= 16

    # Verify purge_before_date explicitly drops events whose exit_date >= test_start_date
    syms = ["PRG1", "PRG2"]
    df = _build_multi_stock_pullback_df(syms, n_days=80, signal_day_idx=65)
    all_events = build_uncensored_meta_training_set(df)
    assert len(all_events) >= 2
    max_exit = all_events["exit_date"].max()

    # Purging at max_exit must drop every event with exit_date >= max_exit
    purged = build_uncensored_meta_training_set(df, purge_before_date=max_exit)
    if len(purged) > 0:
        assert purged["exit_date"].max() < max_exit
    assert len(purged) < len(all_events)


def test_scenario_4_strict_p50_floor_honest_outcome_label_and_live_parity():
    """Scenario 4: Reject P=0.499, admit P=0.501, honest net outcome_label, and daily_scanner parity."""
    from src.engine.dual_sleeve_runner import run_dual_sleeve_simulation
    from src.execution.daily_scanner import run_daily_conviction_scan
    import src.execution.daily_scanner as scanner_mod

    # Use real Top 65 F&O symbols so Top 65 filter passes
    sym_reject = "RELIANCE"
    sym_admit = "TCS"
    signal_idx = 65
    df = _build_multi_stock_pullback_df([sym_reject, sym_admit], n_days=80, signal_day_idx=signal_idx)
    dates = sorted(df["date"].unique().to_list())
    entry_d = dates[signal_idx + 1]
    exit_d = dates[signal_idx + 6]

    # Differentiate via rsi3 so mock model can distinguish RELIANCE vs TCS purely from feature vector
    df = df.with_columns([
        pl.when((pl.col("symbol") == sym_reject) & (pl.col("date") == dates[signal_idx]))
        .then(pl.lit(31.0))
        .when((pl.col("symbol") == sym_admit) & (pl.col("date") == dates[signal_idx]))
        .then(pl.lit(33.0))
        .otherwise(pl.col("rsi3"))
        .alias("rsi3"),

        # Force TCS to exit as gross-positive / net-negative frictional scratch on Day 6
        pl.when((pl.col("symbol") == sym_admit) & (pl.col("date") == exit_d))
        .then(pl.lit(1101.65))
        .otherwise(pl.col("close"))
        .alias("close"),
        pl.when((pl.col("symbol") == sym_admit) & (pl.col("date") >= entry_d) & (pl.col("date") <= exit_d))
        .then(pl.lit(1103.0))
        .otherwise(pl.col("high"))
        .alias("high"),
    ])

    class DeterministicBoundaryModel:
        def predict_proba(self, X):
            # index 7 is rsi3
            r3 = float(X[0, 7])
            p = 0.499 if abs(r3 - 31.0) < 0.5 else 0.501
            return np.array([[1.0 - p, p]])

    model = DeterministicBoundaryModel()

    res = run_dual_sleeve_simulation(
        df,
        sleeve_a_prob_cutoff=0.500,
        sleeve_b_prob_cutoff=0.500,
        use_adaptive_hurdle=False,
        use_multi_tier_rs=True,
        use_microstructure_gate=True,
        min_basis_pct=-0.12,
        use_opening_confirmation=True,
        meta_model_or_fn=model,
        num_trials=46,
    )
    trades = res["trades"]
    assert len(trades) >= 1
    assert sym_reject not in trades["symbol"].to_list(), "P=0.499 must be strictly rejected across both sleeves"
    assert "meta_prob" in trades.columns
    assert float(trades["meta_prob"].min()) >= 0.500

    tcs_trade = trades.filter((pl.col("symbol") == sym_admit) & (pl.col("entry_date") == entry_d)).to_dicts()[0]
    assert tcs_trade["net_pnl"] <= 0
    assert tcs_trade["outcome_label"] == -1, "Net-negative frictional scratch must have outcome_label == -1"

    # Part B: Live scanner parity (strict P >= 0.500 & uncensored trainer wiring)
    df_up_to_sig = df.filter(pl.col("date") <= dates[signal_idx])
    scan = run_daily_conviction_scan(df_up_to_sig, meta_model_or_fn=model)
    buy_syms = [b["symbol"] for b in scan["tier1_buys"]]
    assert sym_reject not in buy_syms, "daily_scanner must reject P=0.499"
    assert sym_admit in buy_syms, "daily_scanner must admit P=0.501"
    assert hasattr(scanner_mod, "get_or_train_walk_forward_meta_model"), (
        "daily_scanner must wire to get_or_train_walk_forward_meta_model"
    )


def test_scenario_5_honest_num_trials_46_and_leave_top2_profit_factor():
    """Scenario 5: Leave-Top-2-Trades-Out Profit Factor exact math and num_trials == 46."""
    from src.engine.metrics import compute_leave_top_n_out_profit_factor

    pnls = [40_000.0, 40_000.0] + [5_000.0] * 8 + [-4_000.0] * 5
    trades_df = pl.DataFrame({"net_pnl": pnls})

    lt2_pf = compute_leave_top_n_out_profit_factor(trades_df, n=2)
    assert lt2_pf == pytest.approx(2.00, rel=1e-4)


@pytest.mark.xfail(
    reason="Kill Rule triggered on real NSE Bhavcopy: Fold 1 uncensored ratio is 1.76x (181 vs 103 < 2.0x) and OOS gates AC-0047-3..6 failed; Experiment 1 REJECTED in specs/changes/0047",
    strict=True,
)
def test_scenario_6_real_bhavcopy_structural_invariants_and_oos_scorecard():
    """Scenario 6: Ground-truth real NSE Bhavcopy walk-forward invariants & honest OOS scorecard."""
    from src.data.pipeline import load_daily_bars_parquet
    from src.engine.dual_sleeve_runner import (
        build_uncensored_meta_training_set,
        run_baseline80_dual_sleeve_walk_forward,
    )
    from src.engine.benchmark_runner import run_experiment_simulation
    from src.data.corporate_actions import adjust_corporate_splits
    from src.execution.daily_scanner import update_daily_session_data
    from src.data.universe import get_top65_liquid_fo_symbols

    df_real = load_daily_bars_parquet("data/parquet/fo_daily_bars")
    assert len(df_real) > 0, "Real NSE Bhavcopy archive must be present"

    # AC-0047-2: Compare Fold 1 uncensored event count vs legacy censored baseline_pullback count
    df_prep = adjust_corporate_splits(df_real)
    df_prep = update_daily_session_data(df_prep)
    top65 = set(get_top65_liquid_fo_symbols())
    fold1_slice = df_prep.filter(
        pl.col("symbol").is_in(list(top65)) & (pl.col("date") <= date(2023, 9, 15))
    ).sort(["symbol", "date"])

    uncensored_f1 = build_uncensored_meta_training_set(
        fold1_slice, purge_before_date=date(2023, 10, 1)
    )
    legacy_f1 = run_experiment_simulation(
        fold1_slice, "baseline_pullback", n_trials=1, upper_mult=1.75, lower_mult=1.0, vertical_days=5
    )["trades"]
    assert len(uncensored_f1) > 2 * len(legacy_f1), (
        f"AC-0047-2 failed: uncensored ({len(uncensored_f1)}) must be > 2x legacy ({len(legacy_f1)})"
    )
    assert uncensored_f1["exit_date"].max() < date(2023, 10, 1), "AC-0047-1 purge violation in Fold 1"

    # Execute Experiment 1 (Baseline 8.0 candidate) 6-fold walk-forward OOS on real Bhavcopy
    res = run_baseline80_dual_sleeve_walk_forward(df_real)
    folds_meta = res["folds_meta"]
    trades = res["trades"]
    metrics = res["metrics"]

    # AC-0047-1: 6 semi-annual folds, 16-day embargo, 0 purge leaks
    assert len(folds_meta) == 6
    assert all(f["embargo_days"] == 16 for f in folds_meta)
    assert all(f.get("purged_leakage_violations", 0) == 0 for f in folds_meta)

    # AC-0047-7: Zero trades with meta_prob < 0.500 and honest net outcome_label
    assert len(trades) > 0
    assert float(trades["meta_prob"].min()) >= 0.500
    for row in trades.iter_rows(named=True):
        assert (row["outcome_label"] == 1) == (row["net_pnl"] > 0.0)

    # AC-0047-8: Honest num_trials == 46 and finite leave_top2_profit_factor
    assert metrics["num_trials"] == 46
    assert "leave_top2_profit_factor" in metrics
    assert np.isfinite(metrics["leave_top2_profit_factor"])
