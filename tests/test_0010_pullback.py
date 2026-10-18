# tests/test_0010_pullback.py
# Frozen Golden Eval & Test Suite for Milestone 0010: Baseline 2.0 Institutional Pullback Engine
# Strictly reflecting specs/tests/0010-baseline-pullback-engine.md

import datetime
from pathlib import Path
import json
import pytest
import polars as pl

from src.data.pipeline import load_daily_bars_parquet
from src.engine.signals import generate_pullback_signals
from src.engine.barriers import evaluate_triple_barrier
from src.engine.benchmark_runner import (
    run_experiment_simulation,
    execute_full_benchmark_suite,
    update_baseline_markdown,
)


# =====================================================================
# Scenario 1: Deep Pullback Signal & Anti-Lookahead Verification
# =====================================================================
def test_scenario_1_deep_pullback_signal_and_anti_lookahead():
    """Verifies that generate_pullback_signals:
    1. Triggers if and only if:
       - Close > EMA50
       - (RSI3 <= 30.0) or (Close < bb_lower20)
       - Delivery Ratio > 1.25
       - is_top100_eligible == True
    2. Strictly accesses zero future bars.
    """
    n = 30
    dates = [datetime.date(2023, 1, 1) + datetime.timedelta(days=i) for i in range(n)]
    
    # Synthetic bars
    closes = [100.0] * n
    # Day 28: Close = 105, EMA50 = 100 (uptrend), RSI3 = 25 (oversold dip), Delivery Ratio = 1.35, eligible = True
    closes[28] = 105.0
    
    df = pl.DataFrame({
        "date": dates,
        "symbol": ["RELIANCE"] * n,
        "open": closes,
        "high": [c + 2.0 for c in closes],
        "low": [c - 2.0 for c in closes],
        "close": closes,
        "ema50": [100.0] * n,
        "sma20": [102.0] * n,
        "bb_lower20": [95.0] * n,
        "rsi3": [50.0] * 28 + [25.0, 50.0],
        "delivery_ratio": [1.0] * 28 + [1.35, 1.0],
        "is_top100_eligible": [True] * n,
        "atr14": [2.5] * n,
    })
    
    signals = generate_pullback_signals(df, rsi_threshold=30.0, delivery_ratio_threshold=1.25)
    assert len(signals) == 1
    assert signals["date"][0] == dates[28]
    assert signals["symbol"][0] == "RELIANCE"

    # Anti-lookahead mutation check: modify future bar (Day 29)
    df_mutated = df.clone().with_columns(
        pl.when(pl.col("date") == dates[29])
        .then(pl.lit(999.0))
        .otherwise(pl.col("close"))
        .alias("close")
    )
    signals_mutated = generate_pullback_signals(df_mutated, rsi_threshold=30.0, delivery_ratio_threshold=1.25)
    assert len(signals_mutated) == 1
    assert signals_mutated["date"][0] == dates[28]

    # Test Bollinger band dip branch when RSI3 is not oversold (RSI3 = 45, close < bb_lower20)
    df_bb = df.clone().with_columns([
        pl.when(pl.col("date") == dates[28]).then(pl.lit(45.0)).otherwise(pl.col("rsi3")).alias("rsi3"),
        pl.when(pl.col("date") == dates[28]).then(pl.lit(90.0)).otherwise(pl.col("close")).alias("close"),
        pl.when(pl.col("date") == dates[28]).then(pl.lit(80.0)).otherwise(pl.col("ema50")).alias("ema50"),
    ])
    signals_bb = generate_pullback_signals(df_bb, rsi_threshold=30.0, delivery_ratio_threshold=1.25)
    assert len(signals_bb) == 1
    assert signals_bb["date"][0] == dates[28]

    # Test rejection when trend is broken (Close <= EMA50)
    df_downtrend = df.clone().with_columns(
        pl.when(pl.col("date") == dates[28]).then(pl.lit(110.0)).otherwise(pl.col("ema50")).alias("ema50")
    )
    signals_down = generate_pullback_signals(df_downtrend, rsi_threshold=30.0, delivery_ratio_threshold=1.25)
    assert len(signals_down) == 0

    # Test rejection when delivery ratio is insufficient (<= 1.25)
    df_low_vol = df.clone().with_columns(
        pl.when(pl.col("date") == dates[28]).then(pl.lit(1.10)).otherwise(pl.col("delivery_ratio")).alias("delivery_ratio")
    )
    signals_low_vol = generate_pullback_signals(df_low_vol, rsi_threshold=30.0, delivery_ratio_threshold=1.25)
    assert len(signals_low_vol) == 0


# =====================================================================
# Scenario 2: Asymmetric Triple Barrier & Gap-Stop Execution
# =====================================================================
def test_scenario_2_asymmetric_triple_barrier_and_gap_stop():
    """Chan & Sinclair Lenses:
    - Entry fill P0 = Open * (1.0 + 0.0010)
    - Upper Barrier: P0 + 2.0 * ATR14
    - Lower Barrier: P0 - 1.0 * ATR14
    - Vertical Horizon: 5 trading days
    - Gap loss absorption on adverse open below stop
    - Upper barrier exit fill with slippage
    - Day 5 close exit if neither barrier touched
    """
    atr14 = 50.0
    open_p0 = 2500.0
    entry_fill = open_p0 * (1.0 + 0.0010)  # 2502.50
    upper_barrier = entry_fill + (2.0 * atr14)  # 2602.50
    lower_barrier = entry_fill - (1.0 * atr14)  # 2452.50

    # Sub-case A: Adverse overnight gap below stop on Day 2
    fwd_gap = pl.DataFrame({
        "open": [2505.0, 2400.0],  # Day 2 opens at 2400 < 2452.50
        "high": [2520.0, 2420.0],
        "low": [2490.0, 2390.0],
        "close": [2510.0, 2410.0],
    })
    res_gap = evaluate_triple_barrier(
        entry_fill_price=entry_fill,
        atr14=atr14,
        forward_bars=fwd_gap,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
        slippage_pct=0.0010,
    )
    assert res_gap.outcome_label == -1
    assert res_gap.is_gap_stop is True
    # Must fill at gap open with slippage deduction: 2400 * 0.999 = 2397.6
    assert pytest.approx(res_gap.exit_fill_price, 0.01) == 2400.0 * (1.0 - 0.0010)
    assert res_gap.holding_days == 2

    # Sub-case B: Clean Upper Barrier Hit on Day 2
    fwd_win = pl.DataFrame({
        "open": [2505.0, 2550.0],
        "high": [2520.0, 2650.0],  # High crosses 2602.50
        "low": [2490.0, 2540.0],
        "close": [2510.0, 2620.0],
    })
    res_win = evaluate_triple_barrier(
        entry_fill_price=entry_fill,
        atr14=atr14,
        forward_bars=fwd_win,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
        slippage_pct=0.0010,
    )
    assert res_win.outcome_label == 1
    assert pytest.approx(res_win.exit_fill_price, 0.01) == upper_barrier * (1.0 - 0.0010)
    assert res_win.holding_days == 2

    # Sub-case C: Vertical Horizon expiration at Day 5 Close
    fwd_vert = pl.DataFrame({
        "open": [2505.0, 2510.0, 2515.0, 2520.0, 2525.0],
        "high": [2520.0, 2525.0, 2530.0, 2535.0, 2540.0],
        "low": [2490.0, 2495.0, 2500.0, 2505.0, 2510.0],
        "close": [2510.0, 2515.0, 2520.0, 2525.0, 2535.0],
    })
    res_vert = evaluate_triple_barrier(
        entry_fill_price=entry_fill,
        atr14=atr14,
        forward_bars=fwd_vert,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
        slippage_pct=0.0010,
    )
    assert res_vert.outcome_label == 0
    assert pytest.approx(res_vert.exit_fill_price, 0.01) == 2535.0 * (1.0 - 0.0010)
    assert res_vert.holding_days == 5


# =====================================================================
# Scenario 3: Frictional Survival & Net Expectancy Audit
# =====================================================================
def test_scenario_3_frictional_survival_and_net_expectancy():
    """Dr. Ernest P. Chan Lens:
    Simulates 5-year baseline_pullback with full statutory friction.
    - Gross Profit Factor > 1.20
    - Net Expectancy per trade > 0.0 ATR (improving over retiring breakout -0.173 ATR)
    - Max Portfolio Drawdown <= 5.0%
    """
    df = load_daily_bars_parquet("data/parquet/daily_bars")
    res = run_experiment_simulation(
        df,
        experiment_name="baseline_pullback",
        n_trials=1,
        upper_mult=2.0,
        lower_mult=1.0,
        vertical_days=5,
    )
    metrics = res["metrics"]
    assert metrics["profit_factor"] >= 1.20, f"Profit Factor {metrics['profit_factor']} < 1.20"
    assert metrics["net_expectancy_atr"] > 0.0, f"Net Expectancy {metrics['net_expectancy_atr']} <= 0.0 ATR"
    assert metrics["max_drawdown_pct"] <= 5.0, f"Max Drawdown {metrics['max_drawdown_pct']}% > 5.0%"
    assert metrics["sample_trade_count"] >= 40


# =====================================================================
# Scenario 4: Master Baseline 2.0 Elevation & 5-Year Scorecard Population
# =====================================================================
def test_scenario_4_master_baseline_2_elevation_and_scorecard(tmp_path):
    """Dr. Marcos López de Prado Lens:
    Elevates Baseline 2.0 in BASELINE.md §3 and §5, and updates static API contracts.
    """
    baseline_md = tmp_path / "BASELINE.md"
    baseline_md.write_text(Path("BASELINE.md").read_text(encoding="utf-8"), encoding="utf-8")
    out_dir = tmp_path / "results"

    results = execute_full_benchmark_suite(
        data_dir="data/parquet/daily_bars",
        output_dir=str(out_dir),
        baseline_md_path=str(baseline_md),
        baseline_name="baseline_pullback",
    )

    assert "baseline" in results
    b = results["baseline"]
    assert b["max_drawdown_pct"] <= 5.0
    assert b["profit_factor"] >= 1.20

    md_content = baseline_md.read_text(encoding="utf-8")
    assert "Baseline 2.0" in md_content or str(b["calmar_ratio"]) in md_content


# =====================================================================
# Scenario 5: Kailash Nadh Production Artifact Invariant & Live Browser Verification
# =====================================================================
def test_scenario_5_production_artifacts_invariant():
    """Kailash Nadh Ground-Truth Runtime Law:
    Validates actual production JSON files on disk.
    """
    metrics_path = Path("data/static/api/v1/baseline_metrics.json")
    trades_path = Path("data/static/api/v1/historical_trades.json")
    equity_path = Path("data/static/api/v1/equity_curve.json")

    assert metrics_path.exists()
    assert trades_path.exists()
    assert equity_path.exists()

    metrics_raw = json.loads(metrics_path.read_text(encoding="utf-8"))
    metrics = metrics_raw.get("metrics", metrics_raw)
    assert metrics["max_drawdown_pct"] <= 5.0
    assert metrics["net_expectancy_atr"] > 0.0
    assert metrics["sample_trade_count"] >= 40

    trades_data = json.loads(trades_path.read_text(encoding="utf-8"))
    assert trades_data["total_count"] >= 40
    sample_trade = trades_data["trades"][0]
    assert "friction_breakdown" in sample_trade or "total_statutory_charges" in sample_trade
    assert "net_pnl" in sample_trade

    equity_data = json.loads(equity_path.read_text(encoding="utf-8"))
    assert equity_data["point_count"] >= 1000
    max_dd = max(p.get("drawdown_pct", 0.0) for p in equity_data["equity_points"])
    assert max_dd <= 5.0
