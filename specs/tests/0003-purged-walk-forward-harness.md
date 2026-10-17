# Gate 2 Test Spec: 0003-purged-walk-forward-harness

## Title
Frozen Golden Eval & Test Scenarios: Purged Walk-Forward Cross-Validation & Sample Uniqueness Engine

- **Target Requirement Spec:** [specs/requirements/0003-purged-walk-forward-harness.md](file:///d:/Code/qtrade/specs/requirements/0003-purged-walk-forward-harness.md)
- **Target Test File:** `tests/test_purged_walk_forward.py`
- **Execution Rule:** Once approved by the user, this test spec is **FROZEN**. Scenarios, invariants, and assertions cannot be relaxed or altered during Gate 3 TDD coding to make broken code pass.

---

## 1. Quantitative Triumvirate Golden Invariants

| Quantitative Lens | Invariant Under Test | Pass / Fail Condition |
|---|---|---|
| **Dr. Marcos López de Prado** | Strict Boundary Purging | Any training observation $i$ whose holding period $[t_{i, 0}, t_{i, 1}]$ intersects the test interval $[T_{test, start}, T_{test, end}]$ must be **strictly purged** from the training indices ($i \notin \text{train\_indices}$). |
| **Dr. Marcos López de Prado** | Sample Uniqueness Formula Precision | Trade uniqueness $u_i = \frac{1}{\tau_i} \sum_{t=t_{i, 0}}^{t_{i, 1}} \frac{1}{c_t}$ must match exact manual calculation ($|\Delta| < 10^{-6}$). Solitary non-overlapping trades must have $u_i = 1.0000$. |
| **Dr. Marcos López de Prado** | Collinear Concurrency Limit | When $K$ trades have identical active date spans, each trade's uniqueness must equal $\frac{1}{K}$, and the effective sample size $N_{eff} = \sum_{i=1}^K u_i$ must equal exactly $1.0000$. |
| **Euan Sinclair** | Post-Test Embargo Buffer | When training samples succeed a test period, any observation with $t_{i, 0} \le T_{test, end} + \text{embargo\_days}$ is strictly excluded from training, protecting against microstructure auto-correlation spillover. |
| **Dr. Ernest P. Chan** | Walk-Forward Regime Slicing | The 5-year evaluation window (Oct 2021 – Sept 2026) produces rolling folds (e.g. 3-year train / 1-year OOS test) with zero lookahead, providing non-stationary cross-regime validation. |
| **Kailash Nadh Minimalism** | Scikit-Learn Generator Seam | `PurgedWalkForwardCV.split()` yields standard `(train_idx: np.ndarray, test_idx: np.ndarray)` tuples without third-party heavy dependencies. |

---

## 2. Frozen Behavioral Test Scenarios

### Scenario 1: Purged Walk-Forward Rolling Folds
- **Given** a 5-year calendar sequence of trade observations spanning `2021-10-01` to `2026-09-30`:
- **When** split using `PurgedWalkForwardCV(train_years=3, test_years=1, step_years=1, embargo_days=5)`:
- **Then**:
  - The splitter produces exactly 2 sequential walk-forward folds:
    - **Fold 1:** Train period `2021-10-01` to `2024-09-30`, Test period `2024-10-01` to `2025-09-30`.
    - **Fold 2:** Train period `2022-10-01` to `2025-09-30`, Test period `2025-10-01` to `2026-09-30`.
  - For each fold, `train_indices` and `test_indices` are disjoint integer NumPy arrays.
  - Test indices strictly follow the corresponding training window without temporal overlap.

---

### Scenario 2: Zero Information Leakage & Forward-Label Purging (Dr. Marcos López de Prado Lens)
- **Given** a dataset of trades with an OOS test boundary beginning on `2024-10-01`:
  - Trade A: Entered `2024-09-20`, exited `2024-09-23` (closed 7 days before test window $\rightarrow$ Clean Train).
  - Trade B: Entered `2024-09-29`, exited `2024-10-02` (entered before test window, but holding period spills 2 days into test period $\rightarrow$ Contaminated).
  - Trade C: Entered `2024-10-01`, exited `2024-10-04` (in Test period $\rightarrow$ Test).
- **When** `PurgedWalkForwardCV.split()` evaluates the fold:
- **Then**:
  - Trade A index IS in `train_indices`.
  - Trade B index is **STRICTLY PURGED** from `train_indices` (`Trade B index not in train_indices`).
  - Trade C index IS in `test_indices`.
  - Zero lookahead: $\max(t_{\text{exit, train}}) < \min(t_{\text{entry, test}})$.

---

### Scenario 3: Post-Test Embargo Buffer Invariant (Euan Sinclair Lens)
- **Given** a validation configuration with `embargo_days = 5` and a test period ending on `2025-09-30`:
  - Trade X (in test): Entered `2025-09-28`, exited `2025-09-30`.
  - Trade Y (post-test, inside embargo): Entered `2025-10-03` ($\le 5$ calendar/trading days after test end).
  - Trade Z (post-test, outside embargo): Entered `2025-10-15` ($> 5$ days after test end).
- **When** evaluated in any fold where post-test data is utilized:
- **Then**:
  - Trade Y is strictly excluded by the embargo buffer (`Trade Y index not in train_indices`).
  - Trade Z is eligible for inclusion once the embargo buffer has elapsed.

---

### Scenario 4: Sample Uniqueness Mathematical Precision ($u_i$)
- **Given** a controlled sequence of 3 trades with known multi-day overlap:
  - Trade 1: Active dates `[2023-01-01, 2023-01-02, 2023-01-03]` (duration = 3 days).
  - Trade 2: Active dates `[2023-01-02, 2023-01-03, 2023-01-04]` (duration = 3 days).
  - Trade 3: Active dates `[2023-01-06, 2023-01-07]` (duration = 2 days, completely solitary).
- **When** processed by `compute_sample_uniqueness()`:
- **Then**:
  - Daily concurrency counts match:
    - `2023-01-01`: $c_t = 1$
    - `2023-01-02`: $c_t = 2$
    - `2023-01-03`: $c_t = 2$
    - `2023-01-04`: $c_t = 1$
    - `2023-01-06`: $c_t = 1$
    - `2023-01-07`: $c_t = 1$
  - Uniqueness values match exact theoretical values:
    $$u_1 = \frac{1}{3} \times \left(\frac{1}{1} + \frac{1}{2} + \frac{1}{2}\right) = \frac{2.0}{3} \approx 0.666667$$
    $$u_2 = \frac{1}{3} \times \left(\frac{1}{2} + \frac{1}{2} + \frac{1}{1}\right) = \frac{2.0}{3} \approx 0.666667$$
    $$u_3 = \frac{1}{2} \times \left(\frac{1}{1} + \frac{1}{1}\right) = 1.000000$$
  - Normalized sample weights $w_i = \frac{u_i}{\sum u} \times N$ satisfy:
    $$\sum_{i=1}^3 w_i = 3.000000 \quad (|\Delta| < 10^{-6})$$
  - The solitary trade receives higher weight ($w_3 > w_1 = w_2$).

---

### Scenario 5: Perfect Collinearity Limit & Effective Sample Size ($N_{eff}$)
- **Given** two distinct test cases:
  - **Case 5A (Zero Overlap / Sequential):** 100 consecutive trades with zero overlapping active dates.
  - **Case 5B (100% Overlap / Perfect Collinearity):** 100 distinct trades all entered on `2023-05-01` and all exited on `2023-05-03` (duration = 3 days each).
- **When** `compute_sample_uniqueness()` is evaluated:
- **Then**:
  - In Case 5A:
    - Every trade has $u_i = 1.0000$.
    - Average uniqueness $\bar{u} = 1.0000$.
    - Effective sample size $N_{eff} = \sum_{i=1}^{100} u_i = 100.0$.
  - In Case 5B:
    - On every active day, concurrency $c_t = 100$.
    - Every trade has $u_i = \frac{1}{3} \times \left(\frac{1}{100} + \frac{1}{100} + \frac{1}{100}\right) = 0.0100$.
    - Average uniqueness $\bar{u} = 0.0100$.
    - Effective sample size $N_{eff} = \sum_{i=1}^{100} u_i = 100 \times 0.0100 = 1.0000$.
    - Mathematically confirms that 100 simultaneous trades contain the exact informational value of only $1$ trade.
