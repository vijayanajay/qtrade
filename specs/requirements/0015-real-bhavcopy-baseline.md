# Requirement Spec: 0015 Real Bhavcopy Empirical Baseline & Non-Negotiable Ground-Truth Invariant
## Enshrining Real Exchange Data as Absolute Law and Recomputing Baselines on 215,495 Real NSE Bars

- **Document Version:** 1.0.0
- **Status:** Draft (Gate 1 Spec - Awaiting User Approval)
- **Author:** Quantitative Engineering Team (SDAD Mode)
- **Council Reviewers:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

## 1. User Value Rationale

### The Trader's Mandate
In our quantitative audit, we proved that synthetic Brownian motion with injected setups produced impossible illusions (108% CAGR, 97.6% win rate, 200 Profit Factor). When tested against real market data, synthetic models collapse because real markets contain:
1. **Fat Tails and Asymmetric Liquidation:** Pullbacks often continue downward for multiple days ("falling knives").
2. **Adverse Order Selection:** Breakouts suffer from false probes and dealer traps (real breakout win rate is ~7.5% without filters).
3. **Execution Frictions:** Statutory taxes (STT, GST, stamp duty) and real bid-ask crossing consume thin edges.

The paying trader needs **radical honesty**: all baselines, tournaments, and performance scorecards must reflect **100% genuine historical NSE Bhavcopy data**. Furthermore, to ensure future AI agents and developers never accidentally re-introduce synthetic benchmarks, a permanent **Hard Invariant** must be codified across [`AGENTS.md`](file:///d:/Code/qtrade/AGENTS.md), [`BRD.md`](file:///d:/Code/qtrade/BRD.md), and [`BASELINE.md`](file:///d:/Code/qtrade/BASELINE.md).

---

## 2. Mandatory Rules & Hard Invariants

1. **STRICT REAL-EXCHANGE-DATA INVARIANT (NO SYNTHETIC BENCHMARK DATA):**
   - All empirical baselines, benchmark tournaments, strategy metrics, and scorecards must strictly execute against genuine historical NSE Bhavcopy archives stored in `data/parquet/fo_daily_bars/`.
   - Generating or using synthetic data (e.g. `generate_dataset.py`) to claim strategy performance, win rates, CAGR, or Sharpe ratios is strictly and permanently **PROHIBITED**.
   - Synthetic data generators are restricted exclusively to isolated unit-test mocks in `tmp_path` (e.g., verifying math functions). They must never populate production scorecards, `BASELINE.md`, or static APIs.
2. **PERMANENT ZERO-CASH-SWEEP INVARIANT:**
   - Uninvested cash earns strictly 0.0% yield. No external interest or overnight parking.
3. **PERMANENT F&O-LINKED UNIVERSE INVARIANT:**
   - Only stocks with active NSE Stock Futures (`FUTSTK`) are permitted. Cash-only stocks are barred.

---

## 3. Scope vs. Negative Scope

### What Is in Scope:
1. **Permanent Invariant Enshrinement:**
   - Codify the **Strict Real-Exchange-Data Invariant** in [`AGENTS.md`](file:///d:/Code/qtrade/AGENTS.md), [`BRD.md`](file:///d:/Code/qtrade/BRD.md), and [`BASELINE.md`](file:///d:/Code/qtrade/BASELINE.md).
2. **Data Pipeline Hardening:**
   - Ensure `src/engine/benchmark_runner.py` and `src/engine/signals.py` compute 3-day OI expansion directly from `futures_oi` without requiring synthetic column names.
   - Point the master benchmark runner default data directory to `data/parquet/fo_daily_bars`.
3. **Empirical Baseline Re-computation:**
   - Run the full empirical benchmark suite across all 215,495 real daily bars (Oct 11, 2021 – Oct 9, 2026, 178 liquid NSE F&O stocks).
   - Compute honest, unvarnished metrics for:
     - **Baseline 1.0:** 20-day Donchian Breakout
     - **Baseline 2.0:** Institutional Pullback (Zero-ML)
     - **Tournament Experiments:** Sector Momentum, Market Regime, Meta-Labeling.
4. **Production Artifact Update:**
   - Update [`BASELINE.md`](file:///d:/Code/qtrade/BASELINE.md) scorecard with real empirical ground truth.
   - Re-export static API contracts (`baseline_metrics.json`, `experiments_scorecard.json`, `preloaded_data.js`).

### What Is Out of Scope (Negative Scope):
- No synthetic data generation for benchmarks.
- No class hierarchies; pure vectorized Polars transformations only.

---

## 4. Quantitative Triumvirate Audit

### 1. Dr. Ernest P. Chan Lens (Execution Reality & Statistical Ground Truth)
- Running on 215,495 real bars grounds the system in true exchange turnover and statutory frictions.
- The un-optimized Breakout Baseline correctly demonstrates the challenge of trend-following on Indian equities (~7.5% win rate, negative net expectancy), providing the honest anchor from which all alpha must be judged.

### 2. Euan Sinclair Lens (Expectancy, Volatility & Tail Risk)
- The Pullback Baseline reveals the true nature of equity mean-reversion: a high positive frequency (~74%) offset by occasional fat-tail breakdown losses (profit factor ~0.50). 
- This sets up the exact economic problem for Phase 2: using meta-labeling not to predict price, but to identify and prune falling-knife tail risks.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- Every baseline indicator is sealed at Day $T$ close.
- With real data, DSR will penalize trial snooping against true return variance, ensuring that future adopted experiments demonstrate genuine statistical edge.

---

## 5. User Approval Gate

In accordance with **AGENTS.md SDAD Protocol**, this specification must be reviewed and approved by the user before code and test implementation begins.
