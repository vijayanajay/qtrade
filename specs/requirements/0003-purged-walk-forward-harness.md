# Gate 1 Requirement Spec: 0003-purged-walk-forward-harness

## Title
Milestone 3: Purged Walk-Forward Cross-Validation Harness & Sample Uniqueness Engine

---

## User Value Rationale
For a quantitative swing trader operating in Indian markets, standard machine learning validation methods (such as `train_test_split(shuffle=True)` or standard K-Fold Cross-Validation) are lethal. They cause backtested models to look exceptionally profitable in research while failing catastrophically in live trading. This failure stems from two structural market realities:
1. **The Overlapping Label Leakage Pitfall:** In multi-day Triple Barrier swing systems, trades remain open for 1 to 3 trading sessions. If a training observation's holding period $[t_{i, 0}, t_{i, 1}]$ spills over into a test set window, the model is trained on future market returns that it will later be asked to "predict", creating artificial, illusory predictive accuracy.
2. **The Serial Redundancy & Clustered Concurrency Pitfall:** During strong market trends, multiple candidate breakout trades are entered simultaneously across the Top 100 universe. These concurrent positions share the same underlying market beta and macro conditions. Treating them as independent and identically distributed ($i.i.d.$) samples tricks decision tree models (LightGBM/XGBoost) into memorizing co-occurring noise and severely underestimating out-of-sample generalization error.

Milestone 3 implements **Dr. Marcos López de Prado's Purged & Embargoed Walk-Forward Cross-Validation** harness and **Sample Uniqueness Weighting ($u_i$)** engine. This ensures that when machine learning models are introduced in Milestone 4 (Meta-Labeling), they are trained with zero lookahead leakage, weighted by authentic informational uniqueness, and evaluated across genuine out-of-sample market regimes.

---

## Scope vs. Negative Scope

### What Is In Scope
- **Purged & Embargoed Walk-Forward Splitter (`src/engine/cv.py`):**
  - Walk-forward rolling folds designed for the 5-year historical horizon (October 1, 2021 – September 30, 2026).
  - Configurable rolling windows: default 3-year rolling train window, 1-year out-of-sample (OOS) test window, with a 1-year forward step.
    - Fold 1: Train `2021-10-01` to `2024-09-30`, Test `2024-10-01` to `2025-09-30`.
    - Fold 2: Train `2022-10-01` to `2025-09-30`, Test `2025-10-01` to `2026-09-30`.
  - **Purging Mechanism:** Automatically drops any training trade whose holding window $[t_{entry}, t_{exit}]$ overlaps with the test period $[T_{test, start}, T_{test, end}]$.
  - **Embargo Mechanism:** Enforces a configurable post-test embargo gap (default: 5 trading days) after test boundaries to prevent auto-correlated market regime spillover.
  - Scikit-learn / LightGBM compatible API: yields `(train_indices, test_indices)` generator.
- **Sample Uniqueness & Overlap Weighting Engine (`src/engine/uniqueness.py`):**
  - Computes concurrent trade concurrency array $c_t$ (count of simultaneously active positions on each trading date $t$).
  - Computes trade-level Sample Uniqueness ($u_i$):
    $$u_i = \frac{1}{\tau_i} \sum_{t=t_{i, 0}}^{t_{i, 1}} \frac{1}{c_t}$$
    where $\tau_i$ is the trade holding duration in days.
  - Generates normalized sample weights ($w_i$) suitable for LightGBM `sample_weight` parameters:
    $$w_i = \frac{u_i}{\sum_{j=1}^N u_j} \times N$$
  - Computes summary diagnostics: Average Dataset Uniqueness ($\bar{u}$), Effective Sample Size ($N_{eff} = \sum u_i$), and maximum concurrent overlap.
- **Strict Anti-Leakage Invariant Verification:**
  - Mathematical assertions proving that for every training sample $i$ and test sample $j$, trade horizon boundaries never overlap:
    $$\max(t_{i, 1}) < \min(t_{j, 0}) \quad \text{or} \quad \min(t_{i, 0}) > \max(t_{j, 1}) + \text{embargo}$$

### What Is Out of Scope (Negative Scope)
- **No Machine Learning Model Training:** LightGBM classifier training, hyperparameter tuning, and ROC-AUC / PR-AUC evaluations belong strictly to Milestone 4. Milestone 3 builds the validation splitting and weighting harness only.
- **No Heavy Third-Party CV Packages:** Built cleanly with pure Python, NumPy, and Polars following Kailash Nadh radical simplicity. No dependency on `mlfinlab` or external black-box frameworks.
- **No Shuffled or Non-Sequential Folds:** Random K-Fold, Stratified K-Fold with shuffling, and Leave-One-Out are strictly prohibited.
- **No UI / Dashboard Integration:** Outputs pure Python generators and Polars DataFrames consumed by downstream engine components per the Parallel Dev Rule.

---

## Quantitative Triumvirate Audit (Mandatory Default Review)

### 1. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Purged Cross-Validation Formulation:**
  - *Audit:* When labels are path-dependent (Triple Barrier Method with 3-day vertical horizon), information is distributed over the interval $[t_{i, 0}, t_{i, 1}]$. If sample $i$ is in the training set and sample $j$ is in the test set, any overlap $t_{i, 1} \ge t_{j, 0}$ creates structural information leakage.
  - *Purging Enforcement:* Training samples must be strictly purged if their forward holding interval intersects the test interval.
- **Sample Uniqueness ($u_i$) & Effective Sample Size ($N_{eff}$):**
  - *Audit:* Financial observations are not independent. If 5 stocks enter trades on the same day due to an index rally, treating them as 5 independent trials overestimates statistical significance by $\approx \sqrt{5} \approx 2.23\times$.
  - *Weighting Enforcement:* Each trade is weighted by its harmonic concurrency overlap $u_i$. Solitary trades receive $u_i = 1.0$; heavily clustered trades receive $u_i \ll 1.0$.

### 2. Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Regime Shifts Across Rolling Folds:**
  - *Audit:* A single static train/test split (e.g. 2021–2024 train, 2024–2026 test) only tests performance on a single market cycle.
  - *Walk-Forward Solution:* Rolling walk-forward evaluation evaluates multiple distinct OOS market segments across 2021–2026, verifying that model edge survives structural regime transitions (bull momentum, correction, range-bound consolidation).
- **Execution Cost Invariance Across Folds:**
  - *Audit:* Transaction costs and slippage must remain consistently applied across all OOS evaluation folds without relaxation.

### 3. Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Auto-Correlation & Embargo Gap:**
  - *Audit:* Volatility clusters into regimes (Mandelbrot's volatility clustering / ARCH effects). A high-volatility event (such as an RBI policy shock or geopolitical gap) affects market microstructure for several sessions after the test period ends.
  - *Embargo Enforcement:* A mandatory 5-day post-test embargo gap insulates subsequent training folds from transient post-test auto-regressive shock waves.

---

## Architecture & Implementation Decisions

### 1. File Structure (`src/engine/`)
```
src/
└── engine/
    ├── cv.py           # Purged & Embargoed Walk-Forward CV splitter (scikit-learn compatible)
    └── uniqueness.py   # Sample uniqueness calculator and sample weight generator
```

### 2. Data Contract & Public Seams
- **Input Seam:** Consumes trades DataFrame from `src/engine/runner.py` or `src/engine/barriers.py` with columns `entry_date`, `exit_date`, and feature matrix $X$.
- **Output Seams:**
  - `PurgedWalkForwardCV.split(df)`: Generator yielding `(train_indices: np.ndarray, test_indices: np.ndarray)`.
  - `compute_sample_uniqueness(trades_df)`: Returns Polars DataFrame with `concurrency_count`, `uniqueness`, and `sample_weight`.

---

## Known Ceilings & Simplifications (Ponytail Annotations)
- `cv.py`: `# ponytail: ceiling is rolling 3-year train / 1-year test walk-forward, upgrade path is combinatorial purged cross-validation (CPCV)`.
- `uniqueness.py`: `# ponytail: ceiling is daily concurrency overlap weighting, upgrade path is decay-weighted returns attribution`.
