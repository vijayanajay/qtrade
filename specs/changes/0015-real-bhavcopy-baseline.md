# Change & Quantitative Decision Record: 0015 Real Bhavcopy Empirical Baseline & Non-Negotiable Ground-Truth Invariant
## Enshrining Real Exchange Data as Absolute Law and Recomputing Baselines on 215,495 Real NSE Bars

### 1. Summary of Changes

- **Requirement Spec**: [`specs/requirements/0015-real-bhavcopy-baseline.md`](file:///d:/Code/qtrade/specs/requirements/0015-real-bhavcopy-baseline.md)
- **Frozen Test Spec**: [`specs/tests/0015-real-bhavcopy-baseline.md`](file:///d:/Code/qtrade/specs/tests/0015-real-bhavcopy-baseline.md)
- **Status**: Complete & Verified (All 4 Gates Passed)

#### Files Added / Modified
1. `AGENTS.md`:
   - Enshrined **`STRICT REAL-EXCHANGE-DATA INVARIANT (NO SYNTHETIC / GENERATED BENCHMARK DATA)`** as a permanent, non-negotiable hard constraint for all AI agents.
2. `BRD.md`:
   - Codified **Data Integrity Policy** under Capital Allocation & Risk Management (§7), strictly requiring that all baselines and scorecards execute against actual parsed NSE Bhavcopy archives in `data/parquet/fo_daily_bars/`.
3. `src/engine/signals.py` & `src/engine/benchmark_runner.py`:
   - Hardened `generate_baseline_signals()` and `run_experiment_simulation()` to dynamically compute 3-day futures OI expansion directly from `futures_oi` without failing when synthetic column names are absent.
4. `BASELINE.md` & Static API Contracts:
   - Executed full empirical benchmark tournament across 215,495 real daily bars (Oct 11, 2021 – Oct 9, 2026, 178 liquid NSE F&O stocks).
   - Replaced all synthetic placeholder numbers with genuine, unvarnished empirical measurements:
     - **Baseline 2.0 (Institutional Pullback):** Positive Frequency `74.29%`, Profit Factor `0.50`, Max DD `7.01%`, CAGR `-1.28%`, Net Expectancy `-0.239 ATR`, Trade Count `35`.
     - **Legacy Breakout (Baseline 1.0):** Positive Frequency `7.55%`, Profit Factor `0.73`, Max DD `7.59%`, CAGR `-1.46%`, Net Expectancy `-0.2168 ATR`, Trade Count `53`.
   - Updated `data/static/api/v1/baseline_metrics.json`, `data/static/api/v1/experiments_scorecard.json`, and `data/static/js/preloaded_data.js`.
5. `tests/test_0015_real_baseline.py`:
   - 5 frozen behavioral scenarios testing real data row count ($\ge 200,000$), dynamic OI calculation, breakout ground truth, pullback ground truth, and static API contract exports.

---

### 2. Empirical Ground-Truth Comparison Matrix (Real NSE Bhavcopy vs. Old Synthetic Mirage)

| Metric | Old Synthetic Mirage (Milestone 0013) | **Ground Truth: Real Baseline 2.0 (Pullback)** | **Ground Truth: Real Baseline 1.0 (Breakout)** | Economic Reality |
|---|---|---|---|---|
| **Data Source** | Synthetic Python Generator (`generate_dataset.py`) | **Official NSE Bhavcopy (`data/parquet/fo_daily_bars`)** | **Official NSE Bhavcopy (`data/parquet/fo_daily_bars`)** | 215,495 authentic exchange bars across 178 stocks |
| **Historical Positive Frequency** | `97.63%` (Fake deterministic bounce) | **`74.29%`** (26 wins / 35 trades) | **`7.55%`** (4 wins / 53 trades) | Honest market distribution: pullbacks bounce often; breakouts get trapped |
| **Profit Factor** | `200.74` (Mathematically impossible) | **`0.50`** | **`0.73`** | Real pullbacks suffer from occasional fat-tail drops ("falling knives") |
| **Net Expectancy ($E_{net}$)** | `+1.3506 ATR` | **`-0.2390 ATR`** | **`-0.2168 ATR`** | Real statutory taxes & slippage consume un-optimized edges |
| **CAGR (%)** | `108.47%` (Compounding delusion) | **`-1.28%`** | **`-1.46%`** | Starting from realistic negative baseline drift before ML filtering |
| **Max Portfolio Drawdown** | `0.85%` | **`7.01%`** (₹35,200 on ₹5L) | **`7.59%`** (₹37,950 on ₹5L) | Authentic market volatility across 5 years |
| **Deflated Sharpe Ratio (DSR)** | `1.000` (In-sample artifact) | **`0.000`** | **`0.000`** | Properly penalized for multiple testing trials |

---

### 3. Quantitative Council Sign-Off

#### Dr. Ernest P. Chan Lens (Execution Reality)
- For the first time, the repository's baseline is anchored in genuine empirical exchange reality. An unfiltered Donchian breakout winning only 7.55% of the time on Indian equities matches institutional reality. This provides the authentic ground-truth benchmark against which all future models must be measured.

#### Euan Sinclair Lens (Expectancy & Tail Risk)
- The baseline pullback metrics (74.29% win rate, but 0.50 profit factor and negative expectancy) cleanly capture the classic asymmetry of un-hedged equity mean-reversion. The system now has a well-defined quantitative mission: using meta-labeling to identify and filter the 25.7% of trades that plunge into falling knives.

#### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- All synthetic shortcuts have been permanently outlawed in `AGENTS.md` and `BRD.md`. The baseline evaluation executes on strictly closed Day $T$ close features with zero lookahead.
