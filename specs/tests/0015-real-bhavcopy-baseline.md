# Test Spec / Golden Eval: 0015 Real Bhavcopy Empirical Baseline & Non-Negotiable Ground-Truth Invariant
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants

- **Document Version:** 1.0.0
- **Status:** Frozen Pending Approval (Gate 2 Spec)
- **Requirement Mapping:** [`specs/requirements/0015-real-bhavcopy-baseline.md`](file:///d:/Code/qtrade/specs/requirements/0015-real-bhavcopy-baseline.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: Real Exchange Data Ground-Truth Integrity
**Requirement Mapping:** Spec §2 (Strict Real-Exchange-Data Invariant)

- **Given:**
  - The partitioned historical Parquet dataset in `data/parquet/fo_daily_bars/`.
- **When:**
  - The dataset is loaded and validated for empirical evaluation.
- **Then:**
  - Total daily bars must exceed **$200,000\text{ records}$** (reflecting 5 years of trading).
  - Symbol breadth must cover $\ge 170$ liquid NSE F&O-linked stocks.
  - Date coverage must span from October 2021 through October 2026.
  - Columns must contain authentic `delivery_qty`, `futures_oi`, and `futures_change_oi`.

---

### Scenario 2: Dynamic OI Expansion Calculation on Real F&O Data
**Requirement Mapping:** Spec §3 (Data Pipeline Hardening)

- **Given:**
  - Real daily bars with `futures_oi` present.
- **When:**
  - `generate_baseline_signals()` or `run_experiment_simulation()` evaluates signal triggers.
- **Then:**
  - 3-day futures OI expansion is computed dynamically via `pl.col('futures_oi').shift(3)`.
  - The signal generator runs cleanly without `ColumnNotFoundError`.

---

### Scenario 3: Real Baseline 1.0 Empirical Simulation (Breakout Ground Truth)
**Requirement Mapping:** Spec §3 & Spec §4 (Dr. Ernest P. Chan Lens)

- **Given:**
  - 5 years of real NSE Bhavcopy data across 178 F&O stocks.
- **When:**
  - The master benchmark simulation executes Baseline 1.0 (20-day Donchian Breakout).
- **Then:**
  - Sample trade count $N \ge 40$.
  - Historical win rate is realistically low ($\le 25.0\%$), honestly reflecting the difficulty of unfiltered breakout trading in Indian equities.
  - Net expectancy and profit factor accurately incorporate exchange statutory taxes and slippage.

---

### Scenario 4: Real Baseline 2.0 Empirical Simulation (Pullback Ground Truth)
**Requirement Mapping:** Spec §3 & Spec §4 (Euan Sinclair Lens)

- **Given:**
  - 5 years of real NSE Bhavcopy data across 178 F&O stocks.
- **When:**
  - The master benchmark simulation executes Baseline 2.0 (Institutional Pullback).
- **Then:**
  - Sample trade count $N \ge 25$.
  - Historical positive frequency is high ($\ge 65.0\%$), confirming institutional dip-buying absorption.
  - Profit factor and drawdown reflect real falling-knife distributions without synthetic jump artifacts.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
**Requirement Mapping:** Spec §3 (Kailash Nadh Ground-Truth Runtime Law)

- **Given:**
  - Output directory `data/static/api/v1/`.
- **When:**
  - `execute_full_benchmark_suite()` runs across `data/parquet/fo_daily_bars`.
- **Then:**
  - `baseline_metrics.json` is updated with non-null, real empirical metrics.
  - `experiments_scorecard.json` reflects the real benchmark scorecard.
  - `data/static/js/preloaded_data.js` is automatically updated and valid JavaScript.
