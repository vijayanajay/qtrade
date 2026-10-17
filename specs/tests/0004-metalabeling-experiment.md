# Gate 2 Test Spec: 0004-metalabeling-experiment

## Title
Frozen Golden Eval & Test Scenarios: Meta-Labeling Machine Learning Experiment

- **Target Requirement Spec:** [specs/requirements/0004-metalabeling-experiment.md](file:///d:/Code/qtrade/specs/requirements/0004-metalabeling-experiment.md)
- **Target Test File:** `tests/test_metalabeling.py`
- **Execution Rule:** Once approved by the user, this test spec is **FROZEN**. Scenarios, invariants, and assertions cannot be relaxed or altered during Gate 3 TDD coding to make broken code pass.

---

## 1. Quantitative Triumvirate Golden Invariants

| Quantitative Lens | Invariant Under Test | Pass / Fail Condition |
|---|---|---|
| **Dr. Marcos López de Prado** | Binary Meta-Label Seam | $y_{\text{meta}} = 1$ strictly when Triple Barrier label $y = +1$ (upper barrier touched). $y_{\text{meta}} = 0$ for $y \in \{-1, 0\}$. Zero ambiguity or fractional labels. |
| **Dr. Marcos López de Prado** | Shallow Tree Regularization | LightGBM model configuration strictly enforces `max_depth` $\in [3, 5]$, `num_leaves` $\le 15$, `reg_alpha` $\ge 0.1$, and `reg_lambda` $\ge 1.0$. Deep trees are forbidden. |
| **Dr. Marcos López de Prado** | Sample Weighting Integration | Model training accepts and incorporates Milestone 3 sample uniqueness weights $w_i$. High-overlap trades are down-weighted relative to solitary trades. |
| **Dr. Ernest P. Chan** | Stationary Feature Invariance | All model features are dimensionless and stationary: `range_pos_20`, `delivery_ratio`, `delivery_pct`, `norm_atr`, `oi_expansion_3d`, `rel_volume`, `momentum_5d`. Zero raw price levels. |
| **Euan Sinclair** | Tail Risk Disqualification | An experiment where average loss exceeds $2.5\times$ average win is instantly rejected as a fatal failure, regardless of nominal return or hit frequency. |
| **Kailash Nadh Minimalism** | Scientific Win Rule Decision | `evaluate_experiment_win_rule()` evaluates exact [BASELINE.md §4](file:///d:/Code/qtrade/BASELINE.md#L62-L80) criteria: $\Delta \text{Calmar} \ge +20\%$, $\text{Max DD} \le \text{Baseline Max DD}$, $E_{net} \ge +0.20 \text{ ATR}$, $\text{DSR} > 0.95$. |

---

## 2. Frozen Behavioral Test Scenarios

### Scenario 1: Binary Meta-Label Formulation (Dr. Marcos López de Prado Lens)
- **Given** a set of 5 trades with diverse path-dependent Triple Barrier outcomes:
  - Trade 0: $y = +1$ (Hit Upper Barrier $+2.0 \times ATR$).
  - Trade 1: $y = -1$ (Hit Lower Barrier / Stop $-1.0 \times ATR$).
  - Trade 2: $y = 0$ (Vertical time barrier reached after 3 days).
  - Trade 3: $y = -1$ (Adverse overnight gap-over stop loss).
  - Trade 4: $y = +1$ (Hit Upper Barrier).
- **When** processed by `build_meta_labels()`:
- **Then**:
  - Generated meta-labels match:
    $$y_{\text{meta}} = [1, 0, 0, 0, 1]$$
  - `y_meta` column is created with type `pl.Int64` or integer numpy array.
  - Zero NaN or null values.

---

### Scenario 2: Stationary Microstructure Feature Extraction (Dr. Ernest P. Chan Lens)
- **Given** daily historical data for symbol `RELIANCE` on Day $T$ close:
  - Close = ₹2,550.00, High = ₹2,570.00, Low = ₹2,530.00, Open = ₹2,540.00.
  - 20-day High = ₹2,580.00, 20-day Low = ₹2,480.00.
  - Volume = 500,000, 20-day Volume SMA = 250,000.
  - Delivery Quantity = 250,000, 20-day Delivery SMA = 125,000.
  - Delivery % = $50.0\%$.
  - $ATR_{14} = 51.0$.
  - 3-day Futures OI Expansion = $+6.5\%$.
  - Close on Day $T-5$ = ₹2,500.00.
- **When** processed through `extract_meta_features()`:
- **Then**:
  - `range_pos_20` equals:
    $$\frac{2,550 - 2,480}{2,580 - 2,480} = \frac{70}{100} = 0.7000$$
  - `delivery_ratio` equals:
    $$\frac{250,000}{125,000} = 2.0000$$
  - `delivery_pct` equals $50.0$.
  - `norm_atr` equals:
    $$\frac{51.0}{2,550} \times 100 = 2.0000\%$$
  - `oi_expansion_3d` equals $6.5$.
  - `rel_volume` equals:
    $$\frac{500,000}{250,000} = 2.0000$$
  - `momentum_5d` equals:
    $$\frac{2,550 - 2,500}{2,500} = 0.0200$$
  - All 7 features are stationary, finite floats ($|\Delta| < 10^{-4}$).

---

### Scenario 3: Shallow Regularized LightGBM Training & Prediction
- **Given** a synthetic training dataset with 200 samples and 7 stationary features:
  - $X_{\text{train}}$ of shape $(200, 7)$ and binary labels $y_{\text{train}} \in \{0, 1\}$.
  - Sample uniqueness weights $w_{\text{train}}$ where solitary trades have $w_i > 1.0$ and overlapping trades have $w_i < 1.0$.
- **When** trained using `train_metalabel_model()`:
- **Then**:
  - The returned classifier instance enforces:
    - `max_depth <= 5` and `max_depth >= 3`
    - `num_leaves <= 15`
    - `reg_alpha >= 0.1` and `reg_lambda >= 1.0`
  - When `predict_metalabel_probabilities(model, X_test)` is called:
    - Returns an array of probabilities $P \in [0.0, 1.0]$ with length matching $X_{\text{test}}$.
    - Zero NaN/Inf values.

---

### Scenario 4: Out-Of-Sample Trade Filtration
- **Given** 4 candidate trade proposals from the baseline rule:
  - Candidate 1: $P(y_{\text{meta}} = 1) = 0.75$
  - Candidate 2: $P(y_{\text{meta}} = 1) = 0.42$
  - Candidate 3: $P(y_{\text{meta}} = 1) = 0.58$
  - Candidate 4: $P(y_{\text{meta}} = 1) = 0.51$
- **When** `filter_candidates_by_metalabel(candidates_df, probabilities, threshold=0.55)` is applied:
- **Then**:
  - Filtered output retains only Candidate 1 ($0.75 \ge 0.55$) and Candidate 3 ($0.58 \ge 0.55$).
  - Candidate 2 ($0.42$) and Candidate 4 ($0.51$) are rejected.
  - Filtered DataFrame has length 2.
  - Rejection count equals 2.

---

### Scenario 5: Scientific Scorecard Evaluation & Adoption Decision (BASELINE.md §4 & §5)
- **Given** baseline performance metrics:
  - Calmar Ratio = 1.80, Max Drawdown = $8.5\%$, Net Expectancy = $+0.22 \text{ ATR}$, DSR = 0.96.
- **Test Case 5A: Decisive Win (ADOPT)**
  - Experiment metrics: Calmar = 2.40 ($\Delta = +33.3\% \ge +20\%$), Max Drawdown = $6.2\% \le 8.5\%$, Net Expectancy = $+0.31 \ge +0.20 \text{ ATR}$, DSR = 0.97, OOS Profitable Years = 5.
  - **Then:** `evaluate_experiment_win_rule()` returns `verdict = "ADOPT"`, `is_win = True`.
- **Test Case 5B: Drawdown Blowout Disqualification (REJECT)**
  - Experiment metrics: Calmar = 2.50 ($\Delta = +38.9\%$), but Max Drawdown = $13.2\% > 12.0\%$ (exceeds fatal limit).
  - **Then:** Returns `verdict = "REJECT"`, `is_win = False`, `reason` cites Drawdown Blowout ($> 12.0\%$).
- **Test Case 5C: Tail Risk / Negative Skew Disqualification (REJECT)**
  - Experiment metrics: Calmar = 2.20, but Average Loss $= 2.8\times$ Average Win ($> 2.5\times$ limit).
  - **Then:** Returns `verdict = "REJECT"`, `is_win = False`, `reason` cites Negative Skewness / Tail Risk.
