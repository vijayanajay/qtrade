# Test Spec / Golden Eval: 0017 Two-Stage Meta-Labeling Engine & Purged Walk-Forward CV on Baseline 3.0
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants for Meta-Pullback (Baseline 3.1)

- **Document Version:** 1.0.0
- **Status:** Frozen & Verified (5/5 Passing)
- **Requirement Mapping:** [`specs/requirements/0017-metalabeling-baseline3.md`](file:///d:/Code/qtrade/specs/requirements/0017-metalabeling-baseline3.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: Stationary Scale-Invariant Feature Extraction & Zero Lookahead (Chan & Sinclair Lenses)
**Requirement Mapping:** Spec §3.1 & Spec §4.1

- **Given:**
  - Historical daily bars for liquid F&O equities up to Day $T$ close (15:30 IST) with columns: `close`, `high`, `low`, `volume`, `ema50`, `sma20`, `atr14`, `delivery_ratio`, `delivery_pct`, `rsi3`.
- **When:**
  - `extract_pullback_meta_features(df)` extracts features on Day $T$ close.
- **Then:**
  - The feature matrix must contain exactly the 8 stationary, scale-invariant features:
    1. `dist_ema50_pct`: $\frac{Close - EMA_{50}}{EMA_{50}} \times 100$
    2. `dist_sma20_pct`: $\frac{Close - SMA_{20}}{SMA_{20}} \times 100$
    3. `norm_atr_pct`: $\frac{ATR_{14}}{Close} \times 100$
    4. `vol_regime_ratio`: $\frac{HV_{10}}{HV_{30}}$ (10-day vs 30-day historical realized volatility)
    5. `delivery_ratio`: $\frac{\text{Delivery Qty}}{\text{Delivery } SMA_{20}}$
    6. `delivery_pct`: $\frac{\text{Delivery Qty}}{\text{Volume}} \times 100$
    7. `range_pos`: $\frac{Close - Low}{High - Low}$ (candle absorption location $\in [0, 1]$)
    8. `rsi3`: 3-day RSI on dip day
  - **Zero Raw Prices:** No un-normalized rupee price columns (`close`, `open`, `high`, `low`) are permitted in the ML feature matrix.
  - **Zero Missing Values:** Feature columns must not contain `NaN`, `null`, or `inf`.
  - **Strict Anti-Lookahead:** Features for Day $T$ must never incorporate Day $T+1$ open, high, low, close, or volume.

---

### Scenario 2: Purged & Embargoed Walk-Forward CV Anti-Leakage Integrity (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** Spec §3.2 & Spec §4.3

- **Given:**
  - A DataFrame of historical trade instances from Baseline 3.0 containing `entry_date`, `exit_date`, and `outcome_label` across 2021–2026.
- **When:**
  - `PurgedWalkForwardCV(train_years=3, test_years=1, step_years=1, embargo_days=5)` splits samples into walk-forward folds.
- **Then:**
  - **Purging Invariant:** For every fold, no training trade's holding span $[entry\_date, exit\_date]$ overlaps with the fold's test period $[test\_start, test\_end]$.
  - **Embargo Invariant:** Any trade whose `entry_date` occurs within 5 calendar days after `test_end` is strictly purged from the subsequent training fold.
  - **Temporal Sequence:** Every test fold strictly follows its corresponding training fold chronologically (no future data in train sets).

---

### Scenario 3: Regularized Shallow LightGBM Classifier Architecture & Sizing Bounds (López de Prado & Chan Lenses)
**Requirement Mapping:** Spec §3.3 & Spec §4.3

- **Given:**
  - Feature matrix $X$ and binary target vector $y \in \{0, 1\}$ ($1$ if trade touched $+1.75\times\text{ATR}$ Upper Barrier, $0$ if stopped out or timed out).
- **When:**
  - `train_pullback_metalabel_model(X, y)` trains the secondary classifier.
- **Then:**
  - **Complexity Ceilings:** The fitted model enforces `max_depth <= 3`, `num_leaves <= 6`.
  - **Regularization Floor:** Enforces $L_1$ penalty (`reg_alpha >= 0.5`) and $L_2$ penalty (`reg_lambda >= 2.0`).
  - **Probability Output:** `predict_metalabel_probabilities(model, X)` produces continuous probabilities strictly bounded in $[0.0, 1.0]$.
  - **Conviction Sizing Function:** For continuous sizing mode, $P < 0.50$ produces $0$ multiplier (rejection), while $P \ge 0.65$ scales risk up to $2.0\times$ base risk.

---

### Scenario 4: 5-Year Empirical Ground-Truth Simulation (Meta-Pullback Outperforms Baseline 3.0)
**Requirement Mapping:** Spec §3.4, Spec §5 & Spec §4.2 (Sinclair & Chan Lenses)

- **Given:**
  - The complete 5-year authentic Bhavcopy dataset (`data/parquet/fo_daily_bars/`) with 215,495 daily bars across 178 liquid NSE F&O stocks (October 2021 – October 2026).
- **When:**
  - Empirical simulation executes `meta_pullback` (Baseline 3.1) across the full 5-year dataset.
- **Then:**
  - **Selective Filtration:** Sample trade count $N$ must satisfy $175 \le N \le 260$ (filtering 30% to 55% of the 375 Baseline 3.0 candidates, eliminating high-risk falling knives).
  - **Positive Frequency Elevation:** Positive frequency $\ge 60.0\%$ (statistically superior to Baseline 3.0's 51.73%).
  - **Profit Factor Expansion:** Profit factor $\ge 1.40$ (decisively exceeding Baseline 3.0's 1.06).
  - **Net Expectancy Inversion:** Net expectancy $E_{net} \ge +0.10 \text{ ATR}$ (turning Baseline 3.0's negative $-0.0362 \text{ ATR}$ into authentic positive statistical edge).
  - **Compounding Return:** 5-year CAGR $\ge 5.0\%$ (exceeding Baseline 3.0's $+0.69\%$).
  - **Drawdown Preservation:** Maximum portfolio drawdown $\le 12.0\%$ across the entire 5 years.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant (Kailash Nadh Ground-Truth Law)
**Requirement Mapping:** Spec §3.5 & [AGENTS.md Anti-Vanity Testing Law](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Output directory `data/static/api/v1/`.
- **When:**
  - `execute_full_benchmark_suite()` executes with `baseline_name="meta_pullback"` on disk.
- **Then:**
  - `experiments_scorecard.json` reflects Meta-Pullback with $PF \ge 1.40$ and positive net expectancy.
  - `baseline_metrics.json` is exported with non-null metrics and $N \ge 175$.
  - `data/static/js/preloaded_data.js` is automatically generated with valid JavaScript containing the Meta-Pullback equity curve and trade logs.
  - Zero `--`, `NaN`, or `undefined` tokens exist in exported contracts.
