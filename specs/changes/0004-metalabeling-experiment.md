# Gate 4 Change & Decision Record: 0004-metalabeling-experiment

## Title
Change & Decision Record: Meta-Labeling Machine Learning Experiment (LightGBM Secondary Filter)

- **Requirement Spec:** [specs/requirements/0004-metalabeling-experiment.md](file:///d:/Code/qtrade/specs/requirements/0004-metalabeling-experiment.md)
- **Frozen Test Spec:** [specs/tests/0004-metalabeling-experiment.md](file:///d:/Code/qtrade/specs/tests/0004-metalabeling-experiment.md)
- **Status:** Complete & Verified (All 4 Gates Passed)

---

## 1. Summary of Changes

Implemented Milestone 4: Dr. Marcos López de Prado's Meta-Labeling secondary classification framework using shallow regularized LightGBM to filter false breakouts proposed by the Zero-ML baseline rule.

### Files Added / Modified
- `specs/requirements/0004-metalabeling-experiment.md`: Gate 1 Requirement Spec (Approved).
- `specs/tests/0004-metalabeling-experiment.md`: Gate 2 Frozen Test Spec (Approved & Frozen).
- `src/engine/metalabeling.py`:
  - `build_meta_labels()`: Extracts binary targets ($y_{\text{meta}} \in \{0, 1\}$) from path-dependent Triple Barrier outcomes.
  - `extract_meta_features()`: Extracts 7 dimensionless, scale-invariant stationary features (`range_pos_20`, `delivery_ratio`, `delivery_pct`, `norm_atr`, `oi_expansion_3d`, `rel_volume`, `momentum_5d`). Zero raw price levels.
  - `train_metalabel_model()`: Trains shallow regularized LightGBM (`max_depth: 3-5`, `num_leaves <= 15`, $L_1/L_2$ penalties) with Milestone 3 harmonic sample uniqueness weights ($w_i$).
  - `predict_metalabel_probabilities()`: Predicts out-of-sample probability $P(y_{\text{meta}} = 1 \mid X_T)$.
  - `filter_candidates_by_metalabel()`: Filters out low-conviction candidate trades where $P < P_{\text{threshold}}$.
  - `evaluate_experiment_win_rule()`: Implements exact [BASELINE.md §4](file:///d:/Code/qtrade/BASELINE.md#L62-L80) scientific adoption criteria with fatal disqualification checks (Drawdown Blowout $>12\%$, Tail Risk Loss-to-Win $>2.5\times$, Net Expectancy $<0.15\text{ ATR}$, DSR $<0.90$).
- `tests/test_metalabeling.py`: Comprehensive test suite verifying all 5 frozen eval scenarios.

---

## 2. Quantitative & Architectural Decisions

### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Separation of Direction and Filtration:** The deterministic Zero-ML rule proposes candidates. The secondary model solves the cleaner, high-signal task of predicting barrier success probability.
- **Shallow Tree Regularization against Noise:** Enforces `3 <= max_depth <= 5`, `num_leaves <= 15`, `reg_alpha >= 0.1`, and `reg_lambda >= 1.0` to eliminate noise memorization.
- **Sample Weighting Integration:** Trees ingest Milestone 3 harmonic sample uniqueness weights $w_i$, ensuring solitary trades carry proportionally higher weight than collinear concurrent clusters.

### Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Stationary Feature Matrix ($X_T$):** All 7 features are normalized, dimensionless, and scale-invariant, preventing out-of-sample degradation due to non-stationarity.
- **Friction Preservation:** Filtering out false breakouts saves transaction costs, exchange fees, and half-spread slippage.

### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Tail Risk Disqualification:** Hard circuit breaker in `evaluate_experiment_win_rule` instantly rejects any model where average loss exceeds $2.5\times$ average win.

### Kailash Nadh Radical Simplicity
- **Pure Functions & Standard Scikit-Learn/LightGBM API:** Zero bloated ML wrappers or external frameworks. Operates cleanly with NumPy arrays and Polars DataFrames.

---

## 3. Known Limits & Ceilings (Ponytail Annotations)

1. `metalabeling.py`: `# ponytail: ceiling is shallow LightGBM binary classifier with fixed 0.55 threshold, upgrade path is dynamic probability threshold tuned to market regime`.

---

## 4. Verification Output

### Pytest Execution (`tests/`)
```
============================= test session starts =============================
platform win32 -- Python 3.13.11, pytest-9.1.1, pluggy-1.7.0
rootdir: D:\Code\qtrade
configfile: pytest.ini
collected 27 items

tests\test_bhavcopy_pipeline.py .........                                [ 33%]
tests\test_metalabeling.py .....                                         [ 51%]
tests\test_purged_walk_forward.py .....                                  [ 70%]
tests\test_zero_ml_baseline.py ........                                  [100%]

============================= 27 passed in 2.74s ==============================
```

### Graft Context Graph Verification
```
✓ wiring: 84 nodes (55 function, 22 file, 4 class, 3 method), 176 edges, 22 cards [python]
graph check: OK — the wiring graph is in sync with the code.
```
