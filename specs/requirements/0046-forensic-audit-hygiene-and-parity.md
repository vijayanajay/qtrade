# Requirement Spec: Milestone 0046
## Forensic Audit Hygiene, Live-Backtest Parity & Zero-Leakage Integrity (Gate 0 Remediation)

- **Specification ID:** `0046-forensic-audit-hygiene-and-parity`
- **Milestone:** Gate 0 Hygiene & Production Integrity Remediation (Baseline 7.4 Honest Recalibration)
- **Status:** APPROVED (GATE 1 PASSED)
- **Council Authors:** Quantitative Engineering Team (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Date:** 2026-12-05

---

## 1. User Value Rationale & Problem Definition

A forensic audit of the live execution scanner (`run.py` / `src/execution/daily_scanner.py`), backtest engine (`src/engine/dual_sleeve_runner.py`), and paper-trading ledger (`src/execution/portfolio_ledger.py`) uncovered **five critical defects** that corrupt live signal scoring, leak future information into historical backtests, distort volatility/relative-strength indicators across corporate splits, misstate Deflated Sharpe Ratios, and lock up paper-trading capital:

1. **Silent Feature Corruption & Live-vs-Backtest Divergence (`src/execution/daily_scanner.py:85–88, 346–378`):**
   - `get_or_train_pullback_meta_model()` trains LightGBM with feature index 4 = `delivery_ratio` (stationary scale $\approx 0.5\text{--}3.0$), but `run_daily_conviction_scan()` passes raw `delivery_qty` ($\approx 10^5\text{--}10^7$ shares) into index 4 (`daily_scanner.py:370, 377`). Every live tree split on `delivery_ratio` is permanently pegged to the rightmost leaf.
   - `update_daily_session_data()` defines `vol_regime_ratio = atr14 / rolling_mean(atr14, 50)` (`daily_scanner.py:85–88`), whereas `src/engine/metalabeling.py:171–176` and `src/engine/benchmark_runner.py` define it as `HV10 / HV30` (clipped to `[0.2, 5.0]`).
   - `run_daily_conviction_scan()` omits the **Macro Regime Gate** (`nifty_close >= 0.975 * nifty_ema200`), omits the **Futures Basis Gate** (`basis_pct >= -0.12%`), and checks `close <= ema20 * 1.01` + `range_pos >= 0.35` instead of `signals.py`'s `close < sma20` + `range_pos >= 0.40`. Live production is not executing the backtested Baseline 7.4 strategy.

2. **1-Day Future Lookahead Leak in the Backtest Macro Gate (`src/engine/dual_sleeve_runner.py:401–407`):**
   - `is_bull_regime` checks `nrow_next["nifty_close"] >= hurdle_next * 0.995` where `next_date` is the entry day ($T+1$). At 09:15 IST Open on Day $T+1$, Day $T+1$'s Close does not exist. The backtest peeks one full trading session into the future to dodge down-market days.

3. **Unadjusted Stock Splits Corrupting Benchmark Proxy & Indicators (`src/engine/dual_sleeve_runner.py:31–34`, `daily_scanner.py:110`, `signals.py:75`):**
   - Real NSE Bhavcopy archives in `data/parquet/fo_daily_bars/` contain 30+ unadjusted corporate splits and bonuses (e.g., `BAJFINANCE` 10:1 on 2025-06-16 `₹9,331 → ₹938`, `HDFCBANK` 2:1 on 2025-08-26, `COFORGE` 5:1 on 2025-06-04, `CANBK` 5:1, `KOTAKBANK` 5:1, `SRF` 5:1, `IRCTC` 5:1).
   - Computing `nifty_close = pl.col("close").mean()` on unadjusted prices lets a single 10:1 split drop the benchmark proxy by ~6% in one day—falsely tripping turbulent volatility scaling (`0.70x`), distorting `nifty_ema200`, and corrupting `nifty_dist_ema20_pct`, `rank_rs_63`, `ema20/sma20/ema50`, `rsi3`, and `atr14`.

4. **Horizon A In-Sample Illusion & Hardcoded `num_trials=1` DSR (`src/engine/dual_sleeve_runner.py:225, 625`):**
   - Horizon A trains LightGBM on all 5 years and scores the exact same 5 years in-sample, masking the true 3-year Purged Walk-Forward OOS performance (Horizon B) and alpha decay.
   - `run_dual_sleeve_simulation()` hardcodes `num_trials=1` inside `compute_performance_metrics()`, rendering `DSR = 1.000` statistically invalid after 45 milestones / 20+ strategy trials.

5. **Paper-Trading Ledger Lockup & Minimum Cash Floor Bypass (`src/execution/daily_scanner.py:250–254`, `src/execution/portfolio_ledger.py:230–242`):**
   - `run_catchup_replay()` detects `actionable_sells` via `ledger.evaluate_active_positions()` and logs them, but never auto-closes exited positions. All 4 holdings (`INDUSTOWER` Day 16, `EICHERMOT` Day 14, `HAL` Day 14, `TATASTEEL` Day 11) remained stuck open past their stops/targets/vertical horizons, freezing cash at `₹76.16` and causing valid setups to expire.
   - `PortfolioLedger.open_position()` shrinks shares to fit residual cash without enforcing the `6%` minimum cash floor (`cash >= 0.06 * total_equity`), allowing a dust fill of 4 shares (`TATASTEEL`, `₹723`).

**Paying Trader Value:** Fixing these five hygiene defects guarantees that live signals match the audited backtest 1-for-1, eliminates lookahead bias and split-induced phantom drawdowns, reports statistically honest out-of-sample DSR, and prevents capital lockup in paper/live tracking.

---

## 2. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan (Statistical Edge, Stationarity & Execution Parity)
- **Strict Live-Backtest Feature Parity:** Passing non-stationary `delivery_qty` ($\sim 10^6$) into a feature slot trained on stationary `delivery_ratio` ($\sim 1.0$) destroys live inference. Production must reuse the exact same signal filter (`generate_pullback_signals`) and stationary feature vector (`extract_pullback_meta_features` column ordering) used in backtesting—zero duplicated ad-hoc thresholds.
- **Frictional Realism & Minimum Allocation Floor:** A `₹723` dust position (4 shares) incurs disproportionate fixed/statutory friction and wastes a concurrency slot. Enforcing the `6%` minimum residual cash floor in `PortfolioLedger.open_position()` preserves capital efficiency and aligns with `min_fill_cash_pct = 0.06`.
- **Zero-Cash-Sweep & F&O Universe Invariants:** Uninvested cash remains strictly at `0.0%` yield; universe remains strictly `TOP65_LIQUID_FO_SYMBOLS`.

### Euan Sinclair (Expectancy Asymmetry, Volatility Dynamics & Microstructure)
- **Uncontaminated Volatility & Corporate Split Adjustment:** Volatility regime scaling (`nifty_vol20`, `vol_regime_ratio = HV10 / HV30`) must measure genuine market turbulence, never artificial overnight price-split discontinuities. Backward-adjusting historical OHLC/volume for discrete split/bonus gaps and computing the equal-weighted benchmark index from compounded cross-sectional daily log-returns removes all split artifacts.
- **Microstructure Gate Parity:** Live scanning must enforce the same Futures Basis Gate (`basis_pct >= -0.12%`) and absorption footprint (`range_pos >= 0.40`) as Baseline 7.4 so adverse-selection traps are filtered identically in production.
- **Capital Recycling Enforcement:** Auto-closing triggered stops, targets, vertical time stops, and Day 3 stagnation compressions during `run_catchup_replay()` restores the asymmetric expectancy payoff profile and frees slots for fresh setups.

### Dr. Marcos López de Prado (Financial ML Rigor, Zero Lookahead & Multiple Testing)
- **Zero Lookahead Leakage:** Removing `nrow_next["nifty_close"]` from `is_bull_regime` guarantees that every entry decision at Day $T+1$ Open depends strictly on information sealed at Day $T$ Close (15:30 IST) plus Day $T+1$'s opening auction price.
- **Honest Deflated Sharpe Ratio (DSR):** Hardcoding `num_trials=1` after 45 milestones violates Bailey & López de Prado (2014). `run_dual_sleeve_simulation()` and `run_dual_sleeve_walk_forward()` must accept and propagate `num_trials` (defaulting to `45` for full-repo benchmark reporting) so DSR honestly reflects multiple-testing deflation.
- **Primary OOS Governance:** Horizon B (3-Year Purged & Embargoed Walk-Forward OOS with 16-day embargo) must be elevated as the **Primary Empirical Truth** in `baseline_metrics.json` and `BASELINE.md`, with Horizon A explicitly labeled as **In-Sample Diagnostic Only**.
- **Single-Source-of-Truth Feature Pipeline:** Eliminating divergent `vol_regime_ratio` formulas between `daily_scanner.py` and `metalabeling.py` removes silent training-serving skew.

---

## 3. Scope vs. Negative Scope

### What Is Needed (Backend Scope Only — Strict Frontend/Backend Isolation)
1. **Corporate Split Adjustment & Equal-Weight Benchmark Index (`src/data/corporate_actions.py` or pure helper in `src/engine/dual_sleeve_runner.py` & `src/execution/daily_scanner.py` & `src/engine/signals.py`):**
   - Pure function `adjust_corporate_splits(df: pl.DataFrame) -> pl.DataFrame` that detects discrete overnight split/bonus discontinuities per symbol (`open_t / close_{t-1} < 0.65` or `> 1.60`), computes backward cumulative split factors, and adjusts historical `open`, `high`, `low`, `close` (and inverse-scales `volume`, `delivery_qty` so `delivery_ratio` and `delivery_pct` are preserved) before computing `ema20`, `sma20`, `ema50`, `atr14`, `rsi3`, `vol_regime_ratio`, and `rank_rs_63`.
   - Replace raw `pl.col("close").mean()` benchmark proxy in `compute_benchmark_realized_volatility()`, `update_daily_session_data()`, and `compute_cross_sectional_rs()` with an **equal-weighted compounded return index** (base `100.0`) built from cross-sectional mean daily log-returns of split-adjusted closes.
2. **Fix 1-Day Future Lookahead in Backtest Macro Gate (`src/engine/dual_sleeve_runner.py`):**
   - Restrict `is_bull_regime` strictly to Day $T$ Close: `bool(nrow_curr and nrow_curr["nifty_close"] >= hurdle_curr)`. Remove `nrow_next` and `hurdle_next` completely from the macro gate.
3. **Fix Live Production Feature Corruption & Strategy Parity (`src/execution/daily_scanner.py`):**
   - Fix `update_daily_session_data()` to compute `vol_regime_ratio` as `HV10 / HV30` (clipped to `[0.2, 5.0]`), matching `src/engine/metalabeling.py` exactly.
   - Fix `run_daily_conviction_scan()` to:
     - Pass `delivery_ratio` (NOT `delivery_qty`) into feature index 4 of `f_vec`.
     - Enforce the **Macro Regime Gate** (`nifty_close >= 0.975 * nifty_ema200` on Day $T$ Close; if bear regime, emit zero Tier 1 actionable buys and record `macro_regime = "BEAR_CASH_PROTECTION"`).
     - Enforce the **Futures Basis Gate** (`basis_pct >= -0.12%`).
     - Match `signals.py` dip & absorption logic (`close < sma20` and `range_pos >= 0.40`, with multi-tier RS `rsi3` & `delivery_ratio` thresholds).
4. **Honest Multi-Trial DSR & OOS Primary Reporting (`src/engine/dual_sleeve_runner.py`):**
   - Add `num_trials: int = 45` parameter to `run_dual_sleeve_simulation()` and `run_dual_sleeve_walk_forward()` (passing through to `compute_performance_metrics`), removing hardcoded `num_trials=1`.
   - Re-run `execute_dual_sleeve_benchmark()` on real NSE Bhavcopy archives to regenerate `data/static/api/v1/baseline_metrics.json`, `experiments_scorecard.json`, `historical_trades.json`, `equity_curve.json`, `data/static/js/preloaded_data.js`, and `BASELINE.md` with Horizon B (3Y Walk-Forward OOS) clearly labeled as Primary Truth and Horizon A labeled as In-Sample Diagnostic Only.
5. **Fix Paper-Trading Ledger Lockup & Minimum Cash Floor (`src/execution/portfolio_ledger.py`, `src/execution/daily_scanner.py`):**
   - In `PortfolioLedger.open_position()`: enforce the `6%` minimum residual cash floor (`min_fill_cash_pct = 0.06`): if `total_entry_cost > self.cash`, reject the fill (`return None`) whenever `self.cash < 0.06 * self.total_equity`, preventing dust fills like 4 shares (`₹723`). Remove dead duplicate lines (`277–279`).
   - In `run_catchup_replay()`: when `evaluate_active_positions()` returns `actionable_sells` on a replayed session, auto-close each triggered position via `ledger.close_position(sym, exit_price=..., exit_date=d_str, reason=...)` so capital is recycled and slots are freed on subsequent sessions.

### What Is NOT Needed (Negative Scope)
- NO new strategy alpha experiments, hyperparameter tuning, or new ML models (strictly Gate 0 forensic hygiene & parity before any new experiments).
- NO frontend HTML/CSS/JS template changes (`data/static/papertrade.html`, `index.html`, etc. remain untouched; JSON contract schema remains backward-compatible).
- NO external corporate-action APIs or paid data feeds (pure deterministic backward adjustment directly on existing authentic Bhavcopy Parquet files).
- NO cash sweep or non-F&O stock additions.

---

## 4. Acceptance Criteria & Pass/Fail Gates

| Gate ID | Verification Domain | Pass/Fail Criterion |
|---|---|---|
| **AC-0046-1** | **Feature Parity (`delivery_ratio` & `vol_regime_ratio`)** | `daily_scanner.py` passes `delivery_ratio` (not `delivery_qty`) at index 4 and computes `vol_regime_ratio = HV10 / HV30` matching `metalabeling.py` to `< 1e-6`. |
| **AC-0046-2** | **Live-Backtest Gate Parity** | `run_daily_conviction_scan()` enforces Macro Gate (`nifty_close >= 0.975 * nifty_ema200`), Basis Gate (`basis_pct >= -0.12%`), `close < sma20`, and `range_pos >= 0.40`. |
| **AC-0046-3** | **Zero Future Lookahead** | Perturbing Day $T+1$'s `nifty_close` (e.g. `-50%` crash on Day $T+1$ Close) produces **zero change** in Day $T+1$ Open entry admission in `run_dual_sleeve_simulation()`. |
| **AC-0046-4** | **Split Adjustment & Equal-Weight Proxy** | A 10:1 stock split (`BAJFINANCE` on 2025-06-16) produces `< 0.5%` single-day jump in the benchmark proxy and preserves continuous `ema20/sma20/atr14/delivery_ratio`. |
| **AC-0046-5** | **Honest Multi-Trial DSR** | `run_dual_sleeve_simulation(..., num_trials=45)` strictly reduces DSR relative to `num_trials=1`, and `baseline_metrics.json` records `num_trials` and promotes Horizon B (Walk-Forward OOS) as Primary Truth. |
| **AC-0046-6** | **Paper Ledger Auto-Close & 6% Cash Floor** | `run_catchup_replay()` auto-closes positions hitting stop/target/time-horizon and recycles cash; `open_position()` rejects dust fills when `cash < 0.06 * total_equity`. |
| **AC-0046-7** | **Production Artifacts & Regression Integrity** | Real Bhavcopy benchmark exports non-empty `data/static/api/v1/*.json` (`total_count > 0`, `point_count > 0`) and existing unit/integration tests pass without regressions. |

---

## 5. Stop For Approval

**GATE 1 MANDATE:** Under the Spec-Driven Agentic Development (SDAD) protocol, this Requirement Spec must be reviewed and approved by the user before writing the frozen Test Spec (Gate 2) or any implementation code (Gate 3).
