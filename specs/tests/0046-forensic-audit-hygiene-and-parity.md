# Test Spec (Golden Eval): Milestone 0046
## Forensic Audit Hygiene, Live-Backtest Parity & Zero-Leakage Integrity

- **Specification ID:** `0046-forensic-audit-hygiene-and-parity`
- **Mapped Requirement Spec:** [specs/requirements/0046-forensic-audit-hygiene-and-parity.md](../requirements/0046-forensic-audit-hygiene-and-parity.md)
- **Status:** FROZEN (GATE 2 APPROVED)
- **Date:** 2026-12-05

> **IMMUTABLE GOLDEN EVAL RULE:** Once approved by the user, this test spec is **FROZEN**. No scenario may be relaxed, deleted, or weakened during Gate 3 implementation to make broken code pass.

---

## Scenario 1: Stationary Feature Parity (`delivery_ratio` at Index 4 & `HV10/HV30` `vol_regime_ratio`)
**Council Lenses:** Dr. Ernest P. Chan (Stationarity) & Dr. Marcos López de Prado (Zero Training-Serving Skew)

- **Given** a multi-day OHLCV + delivery Polars DataFrame for Top 65 F&O stocks containing a valid pullback setup with `delivery_qty = 1_500_000`, `delivery_ratio = 1.45`, and 40+ historical sessions:
- **When** `update_daily_session_data(df)` computes indicators and `run_daily_conviction_scan(df, meta_model_or_fn=spy_model)` scores candidates:
- **Then**:
  1. `update_daily_session_data(df)["vol_regime_ratio"]` matches `extract_pullback_meta_features(df_without_vol_regime)["vol_regime_ratio"]` (`HV10 / HV30`, clipped to `[0.2, 5.0]`) within absolute tolerance `< 1e-6`.
  2. The 10-element feature vector `f_vec` passed to `spy_model.predict_proba(f_vec)` has `f_vec[0, 4] == pytest.approx(1.45, rel=1e-4)` (`delivery_ratio`), NOT `1_500_000` (`delivery_qty`).
  3. All 10 feature indices in `f_vec` match the exact column ordering of `get_or_train_pullback_meta_model()`: `[dist_ema50_pct, dist_sma20_pct, norm_atr_pct, vol_regime_ratio, delivery_ratio, delivery_pct, range_pos, rsi3, rank_rs_63, nifty_dist_ema20_pct]`.

---

## Scenario 2: Live-vs-Backtest Strategy Gate Parity in `daily_scanner.py`
**Council Lenses:** Dr. Ernest P. Chan (Execution Parity) & Euan Sinclair (Microstructure Adverse-Selection Filtering)

- **Given** a candidate pullback stock with high ML conviction (`prob = 0.65`) from a deterministic mock model:
- **When** `run_daily_conviction_scan()` evaluates the latest session under four isolated boundary conditions:
  - **Case A (Macro Bear Gate):** Benchmark equal-weight proxy has `nifty_close < 0.975 * nifty_ema200`.
  - **Case B (Futures Basis Gate):** Macro regime is bullish, stock has `basis_pct = -0.25%` (`< -0.12%`).
  - **Case C (SMA20 Dip Rule):** Macro regime is bullish, `basis_pct = +0.10%`, `close >= sma20` (even if `close <= ema20 * 1.01`).
  - **Case D (Range Position Rule):** Macro regime is bullish, `basis_pct = +0.10%`, `close < sma20`, `range_pos = 0.37` (`< 0.40`).
  - **Case E (Valid Baseline 7.4 Setup):** Macro bullish, `basis_pct = -0.05%` (`>= -0.12%`), `close < sma20`, `range_pos = 0.45` (`>= 0.40`), `close > ema50`, `delivery_ratio > deliv_req`, `rsi3 <= tier_rsi`.
- **Then**:
  1. In **Case A**, `tier1_buys` is empty (`len == 0`) and scan result reports `macro_regime == "BEAR_CASH_PROTECTION"`.
  2. In **Cases B, C, and D**, the stock is excluded from `tier1_buys`.
  3. In **Case E**, the stock is admitted into `tier1_buys` (and `macro_regime == "BULL_ACTIVE"`).

---

## Scenario 3: Zero 1-Day Future Lookahead in Backtest Macro Gate
**Council Lens:** Dr. Marcos López de Prado (Zero Information Leakage)

- **Given** a multi-stock historical DataFrame where Day $T$ Close satisfies the Macro Gate (`nifty_close >= (1.0 - macro_buffer_pct) * nifty_ema200`) and generates a valid pullback candidate whose Day $T+1$ Open passes the opening confirmation bracket:
- **When** we run `run_dual_sleeve_simulation()` twice:
  - **Run 1 (Original):** Day $T+1$ closes normally above `nifty_ema200`.
  - **Run 2 (Future Close Crash):** Day $T+1$'s `close` (and `low` for non-candidate stocks) is crashed by `-50%` so Day $T+1$'s `nifty_close` falls far below `nifty_ema200`, while Day $T$ bars and Day $T+1$ `open` prices remain identical.
- **Then**:
  1. Both Run 1 and Run 2 admit the **exact same entry** on Day $T+1$ Open (same `symbol`, `entry_date`, `buy_raw_price`, `shares`).
  2. Day $T+1$'s Close has **zero causal influence** on Day $T+1$ Open entry admission.

---

## Scenario 4: Corporate Split Adjustment & Equal-Weight Benchmark Proxy Invariance
**Council Lens:** Euan Sinclair (Uncontaminated Volatility Dynamics)

- **Given**:
  - **Part A (Controlled 10:1 Split):** A 60-day multi-stock DataFrame where stock `"BAJFINANCE"` undergoes a 10:1 split on day 40 (`prev_close = 9000.0`, split-day `open = 900.0`, `high = 910.0`, `low = 890.0`, `close = 905.0`, `volume` and `delivery_qty` increase `10x`), while peer stocks remain flat (`100.0`).
  - **Part B (Real NSE Bhavcopy Ground Truth):** Real Parquet archives in `data/parquet/fo_daily_bars/` around `BAJFINANCE`'s 10:1 split on `2025-06-16`.
- **When** `adjust_corporate_splits(df)` and `compute_benchmark_realized_volatility(df)` are executed:
- **Then**:
  1. In **Part A**, pre-split `BAJFINANCE` prices are scaled by `0.10` (`9000.0 -> 900.0`), pre-split `volume` and `delivery_qty` are scaled by `10.0`, `delivery_ratio` and `delivery_pct` are preserved, and `compute_benchmark_realized_volatility()` shows single-day `|nifty_log_ret| < 0.005` (`< 0.5%`) on the split date with `vol_regime != "turbulent"`.
  2. In **Part B**, on `2025-06-16`, the real split-adjusted equal-weight benchmark index shows `|nifty_log_ret| < 0.025` (`< 2.5%`, no artificial `-6%` split crash).

---

## Scenario 5: Honest Multi-Trial Deflated Sharpe Ratio (DSR) & Walk-Forward Governance
**Council Lens:** Dr. Marcos López de Prado (Multiple Testing Deflation & Walk-Forward Integrity)

- **Given** a multi-year trade & equity simulation with moderate positive Sharpe ratio (e.g. `annualized_sharpe ≈ 1.0–1.5`):
- **When** `run_dual_sleeve_simulation(..., num_trials=1)` vs `run_dual_sleeve_simulation(..., num_trials=45)` are executed on identical inputs:
- **Then**:
  1. `metrics["num_trials"]` equals the passed `num_trials` (`1` vs `45`).
  2. `metrics["deflated_sharpe_ratio"]` with `num_trials=45` is **strictly less** than or equal to `num_trials=1` (and strictly less whenever `0 < DSR(1) < 1` or `ann_sharpe < 3.0`), proving `num_trials` is no longer hardcoded to `1`.
  3. `run_dual_sleeve_walk_forward()` propagates `num_trials` to `compute_performance_metrics()` and routes fold models strictly matching `folds_meta` cutoffs (maintaining the 16-day embargo).

---

## Scenario 6: Paper-Trading Ledger Auto-Close & 6% Minimum Residual Cash Floor
**Council Lenses:** Dr. Ernest P. Chan (Frictional Viability) & Euan Sinclair (Capital Recycling)

- **Given** an isolated `PortfolioLedger` (`initial_capital = 500_000.0`, `num_tranches = 4`) in `tmp_path`:
- **When**:
  - **Part A (6% Cash Floor):** Cash is drawn down to `₹10,000` (`2%` of `₹500,000` equity, `< 6%` floor) and `open_position("TATASTEEL", entry_price=180.75, shares=500, atr14=4.90, entry_date="2026-11-18")` is called.
  - **Part B (Auto-Close in Catchup Replay):** An open position (`entry_price = 100.0`, `atr14 = 5.0`, `current_stop_price = 95.0`, `target_price = 115.0`, `vertical_days = 6`) is replayed via `run_catchup_replay(ledger, df)` across sessions where either (i) `low <= 95.0` (stop hit), (ii) `high >= 115.0` (target hit), or (iii) `holding_days >= 6` (vertical expiry).
- **Then**:
  1. In **Part A**, `open_position()` returns `None`, `TATASTEEL` is NOT added to `ledger.open_positions`, and `ledger.cash` remains untouched (no 4-share dust fill).
  2. In **Part B**, `run_catchup_replay()` automatically closes the triggered position via `ledger.close_position()`, removes it from `ledger.open_positions`, appends a closed record with statutory friction to `ledger.closed_trades`, and recycles net proceeds into `ledger.cash`.

---

## Scenario 7: Ground-Truth Production Artifacts on Real NSE Bhavcopy Data
**Council Lens:** Kailash Nadh (Anti-Vanity Runtime Law & Production Disk Verification)

- **Given** the authentic NSE Bhavcopy archive in `data/parquet/fo_daily_bars/`:
- **When** `execute_dual_sleeve_benchmark()` completes and writes static JSON contracts to `data/static/api/v1/`:
- **Then**:
  1. `data/static/api/v1/baseline_metrics.json` exists, has `primary_horizon == "horizon_b_walk_forward_oos"`, `horizon_a_diagnostic_only == True`, `walk_forward_metrics["num_trials"] >= 20`, and non-null numeric metrics (`cagr_pct`, `max_drawdown_pct`, `calmar_ratio`, `deflated_sharpe_ratio`, `sample_trade_count > 0`).
  2. `data/static/api/v1/historical_trades.json` has `total_count > 0` and `data/static/api/v1/equity_curve.json` has `point_count > 0`.
  3. Zero SEBI-forbidden predictive labels are introduced in any exported contract fields.

---

## Stop For Approval

**GATE 2 MANDATE:** Please review and approve this frozen Test Spec before I write `tests/test_0046_forensic_audit_hygiene_and_parity.py` (Red) and implement the fixes (Green).
