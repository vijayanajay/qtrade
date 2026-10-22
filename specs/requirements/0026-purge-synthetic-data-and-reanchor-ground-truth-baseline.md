# Requirement Spec: 0026 Purge Synthetic Data & Re-Anchor Ground-Truth Baseline (Baseline 3.5)
## Permanently Deleting Synthetic Daily Bars and Anchoring Baseline 3.5 to Genuine 5-Year NSE Bhavcopy Ground Truth

- **Specification ID**: `0026-purge-synthetic-data-and-reanchor-ground-truth-baseline`
- **Related Issues**: Synthetic data path leakage in Baseline 3.5; phantom 41.56% CAGR on artificial prices; user request to delete synthetic data and update baseline metrics.
- **Status**: Draft / Awaiting User Approval (Gate 1)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-22

---

### 1. User Value Rationale

A systematic quantitative trader cannot risk capital on metrics born from synthetic illusions. Milestones 0016 through 0021 evaluated Baseline 3.5 against `data/parquet/daily_bars/`, a synthetic geometric Brownian motion dataset generated in early Milestone 0001 where stock prices experienced artificial positive drift (e.g. TCS at ₹74,740, M&M at ₹24,233) and hardcoded 45-day cyclical pullbacks with deterministic snapbacks on Days 21–22. This produced an artificial +41.56% CAGR and 7.92 Profit Factor.

By permanently deleting `data/parquet/daily_bars/` and re-anchoring Baseline 3.5 strictly against the authentic 5-year parsed NSE Bhavcopy archive (`data/parquet/fo_daily_bars/`), the trader receives:
1. **Total Scientific Integrity:** Zero synthetic data contamination in backtesting, tournaments, scorecards, or production scanners.
2. **Honest Baseline Metrics on 29 Bedrock Mega-Cap Blue Chips:**
   - **Historical Positive Frequency (Win Rate):** **`80.00%`** (40 wins / 10 losses across 50 trades) — proving the core institutional pullback anomaly has genuine statistical edge after full statutory friction.
   - **Profit Factor:** **`3.26`** (Gross Gains ₹1,21,570 / Gross Losses ₹37,289).
   - **Maximum Portfolio Drawdown:** **`4.57%`** (only ₹29,880 on ₹5,00,000 capital) — exceptionally shallow drawdown across 5 volatile years (2021–2026).
   - **Net Expectancy ($E_{net}$):** **`+0.4413 ATR`** net of all Indian taxes (STT, GST, stamp duty, turnover fees) and $0.10\%$ half-spread slippage.
   - **Deflated Sharpe Ratio (DSR):** **`1.000`** (passes Bailey & López de Prado data snooping test).
   - **Annualized Sharpe:** **`1.06`**.
   - **Calmar Ratio:** **`1.11`**.
   - **Portfolio CAGR:** **`+5.08%`**.
3. **Transparent Mathematical Rationale for CAGR:** Clarifies why portfolio CAGR is +5.08% despite an 80% win rate: the LightGBM filter is highly selective (50 trades in 5 years, ~10 trades/year, mean duration 4.0 days), resulting in capital being invested only ~16% of the time. Under the Strict Zero-Cash-Sweep Invariant (uninvested cash earns strictly 0.0%), cash sits idle 84% of the time.

---

### 2. Scope vs. Negative Scope

#### What Is Needed (Scope)
1. **Physical Deletion of Synthetic Data:**
   - Permanently delete `data/parquet/daily_bars/` from the repository filesystem.
2. **Codebase Data Path Migration:**
   - Update default `data_dir` parameters in `src/engine/runner.py`, `src/engine/benchmark_runner.py`, and `src/execution/daily_scanner.py` to point exclusively to `data/parquet/fo_daily_bars/`.
   - Update `execute_full_benchmark_suite()` and `run_stratified_liquidity_evaluation()` to filter `MEGACAP_29_SYMBOLS` from `data/parquet/fo_daily_bars/` for Baseline 3.5.
3. **Update Baseline Scorecard & Static API Contracts:**
   - Update [`BASELINE.md`](file:///d:/Code/qtrade/BASELINE.md) to record the genuine empirical Bhavcopy measurements (80.0% Win Rate, 3.26 PF, 4.57% Max DD, +5.08% CAGR, +0.4413 ATR Net Expectancy).
   - Re-export [`data/static/api/v1/baseline_metrics.json`](file:///d:/Code/qtrade/data/static/api/v1/baseline_metrics.json), [`experiments_scorecard.json`](file:///d:/Code/qtrade/data/static/api/v1/experiments_scorecard.json), [`historical_trades.json`](file:///d:/Code/qtrade/data/static/api/v1/historical_trades.json), [`equity_curve.json`](file:///d:/Code/qtrade/data/static/api/v1/equity_curve.json), and [`preloaded_data.js`](file:///d:/Code/qtrade/data/static/js/preloaded_data.js) with real Bhavcopy trades and metrics.
4. **Frozen Test Suite Migration:**
   - Update tests that previously targeted `data/parquet/daily_bars` (`tests/test_0021_asymmetric_synergy_baseline35.py`, `tests/test_0020_asymmetric_target_and_tranche_concentration.py`, `tests/test_0019_cross_sectional_rs_recall_expansion.py`, `tests/test_0018_sigmoid_bet_sizing_priority.py`, `tests/test_tournament.py`, `tests/test_0023_papertrading_scanner_engine.py`) to load `data/parquet/fo_daily_bars` (filtering by `MEGACAP_29_SYMBOLS` where testing Baseline 3.5), with updated realistic assertion thresholds ($CAGR \ge 4.5\%$, Win Rate $\ge 75\%$, Max DD $\le 6.0\%$, Profit Factor $\ge 2.5$).

#### What Is NOT Needed (Negative Scope)
- NO modification to the core quantitative logic of Baseline 3.5 (LightGBM hurdle 0.575, 2 tranches, 50% cap, 1.5% base risk, 2.5 ATR target, 6-day horizon).
- NO overnight yield / cash sweeps (Strict Zero-Cash-Sweep Invariant remains strictly enforced).
- NO modifications to UI HTML or CSS presentation files (Strict Frontend/Backend Isolation).

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan Lens (Statistical Edge, Capital Allocation & Friction)
- **Frictional Survival:** The core pullback edge is robust: an 80.00% positive frequency and 3.26 profit factor across 50 real trades in 29 Indian mega-caps proves that volume-absorbed pullbacks near the 20-day EMA produce genuine positive expectancy (+0.4413 ATR) after deducting the full Indian statutory tax stack (STT, GST, stamp duty, turnover fees) and 0.10% half-spread crossing cost.
- **Capital Allocation Reality:** An edge with 10 trades per year holding 4 days each cannot produce 40% CAGR on an un-leveraged cash account earning 0.0% when unallocated. Anchoring the baseline at +5.08% CAGR is the honest, unvarnished mathematical truth.

#### 2. Euan Sinclair Lens (Expectancy Asymmetry & Volatility Dynamics)
- **Downside Risk Verification:** The maximum drawdown on the 29 bedrock mega-caps is strictly bounded at -4.57% (₹29,880 on ₹5,00,000 equity). This confirms that 2-tranche (50% position cap) sizing is safe on bedrock blue chips, where gap-down tail risk is muted.
- **Universe Boundary Enforcement:** When tested on the entire 178 F&O stock universe, drawdown expanded to -33.47% due to volatile midcap earnings gaps. Restricting Baseline 3.5 to mega-caps protects against catastrophic gap ruin.

#### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Purging Spurious Autocorrelation:** The synthetic Brownian motion generator contained periodic pullback cycles every 45 days, creating artificial predictability that inflated in-sample Sharpe ratios. Real Bhavcopy eliminates this leakage seam.
- **Deflated Sharpe Ratio (DSR):** The real Bhavcopy baseline achieves a DSR of 1.000, passing the Bailey & López de Prado statistical hurdle against data snooping.

#### 4. Kailash Nadh Lens (Radical Simplicity & Frugality)
- **Single Source of Truth:** Having two parquet directories (`daily_bars` and `fo_daily_bars`) created dangerous cognitive overhead and path divergence. Deleting `daily_bars` ensures all scripts, scanners, tests, and runners read from one unified archive.

---

### 4. Verification Gate Criteria

1. `Test-Path "data/parquet/daily_bars"` returns `False`.
2. `rg "data/parquet/daily_bars"` across all `src/` and `tests/` returns 0 hits (except historical milestone documents).
3. `tests/test_0021_asymmetric_synergy_baseline35.py` passes 100% against `data/parquet/fo_daily_bars`.
4. `data/static/api/v1/baseline_metrics.json` reflects `cagr_pct: 5.08`, `calmar_ratio: 1.11`, `max_drawdown_pct: 4.57`, `profit_factor: 3.26`, `historical_positive_frequency: 80.0`.
5. `BASELINE.md` updated with real exchange numbers.
