# Test Spec: 0012 Phase 2 LightGBM Meta-Labeling on Pullbacks
## Frozen Golden Eval for Secondary Classifier Filtering False Institutional Dips

### Scenario 1: Stationary Feature Extraction on Dip Day T (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** [specs/requirements/0012-metalabeling-pullbacks.md §2](file:///d:/Code/qtrade/specs/requirements/0012-metalabeling-pullbacks.md#L32-L40)

- **Given:**
  - Daily bar data for a stock entering an institutional pullback setup at Day $T$ Close:
    - $Close_T = 1000.0$, $EMA_{50,T} = 970.0$ (`dist_ema50_pct` = +3.09%)
    - $SMA_{20,T} = 1015.0$ (`dist_sma20_pct` = -1.48%)
    - $ATR_{14,T} = 25.0$ (`norm_atr_pct` = 2.50%)
    - $\text{Delivery Volume}_T = 150,000$, $SMA_{20}(\text{Delivery Volume})_T = 100,000$ (`delivery_ratio` = 1.50)
    - $RSI_{3,T} = 22.5$
- **When:**
  - `extract_pullback_meta_features(df)` is evaluated on Day $T$ close.
- **Then:**
  - Extracted feature vector contains all 5 mandatory stationary signals.
  - Zero raw rupee price levels are present in the feature columns.
  - Strict anti-lookahead invariant: feature values for bar $T$ depend strictly on bars $t \le T$; changing future bar values ($t \ge T+1$) does not alter the feature vector at bar $T$.

---

### Scenario 2: Shallow Regularized LightGBM Architecture & Probability Calibration (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** [specs/requirements/0012-metalabeling-pullbacks.md §2](file:///d:/Code/qtrade/specs/requirements/0012-metalabeling-pullbacks.md#L40-L48)

- **Given:**
  - Meta-labeled dataset $(X, y_{\text{meta}})$ where $y_{\text{meta}} = 1$ for upper barrier touches and $0$ for lower stops / vertical horizons.
- **When:**
  - `train_pullback_metalabel_model(X, y_meta)` is trained with constraints:
    - `max_depth = 3`
    - `num_leaves = 6`
    - `reg_alpha = 0.5` ($L_1$)
    - `reg_lambda = 2.0` ($L_2$)
    - `n_estimators = 50`
- **Then:**
  - The model outputs continuous probabilities $P(y_{\text{meta}} = 1 | X_T) \in [0.0, 1.0]$.
  - `filter_candidates_by_metalabel(candidates, probs, threshold=0.55)` filters out proposals below the probability cutoff, rejecting high-risk false dips.

---

### Scenario 3: Purged & Embargoed Cross-Validation Invariant (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** [specs/requirements/0012-metalabeling-pullbacks.md §2](file:///d:/Code/qtrade/specs/requirements/0012-metalabeling-pullbacks.md#L44-L46)

- **Given:**
  - Sequence of historical pullback trade proposals with holding periods up to 10 trading bars.
- **When:**
  - Purged walk-forward cross-validation splits are generated with an embargo gap of 5 trading days.
- **Then:**
  - For each fold $(Train_k, Test_k)$:
    - No training trade's holding window overlaps with any test trade's entry bar ($Purging$).
    - An embargo buffer of $\ge 5$ trading days separates the end of the test set from any forward training data ($Embargo$).
    - Cross-validation returns strictly out-of-sample probability estimates with zero autocorrelation leakage.

---

### Scenario 4: 5-Year Empirical Simulation & Pullback Filtering Win (Euan Sinclair & Dr. Ernest P. Chan Lenses)
**Requirement Mapping:** [specs/requirements/0012-metalabeling-pullbacks.md §4](file:///d:/Code/qtrade/specs/requirements/0012-metalabeling-pullbacks.md#L74-L84)

- **Given:**
  - Full 5-year empirical dataset (`data/parquet/daily_bars`) across the 29 liquid stock universe.
- **When:**
  - `run_experiment_simulation` is executed for `meta_pullback` (Baseline 2.0 Institutional Pullbacks + LightGBM Meta-Filter).
- **Then:**
  - **Positive Frequency**: $\ge 75.0\%$ (Baseline 2.0 was $63.04\%$).
  - **Profit Factor**: $\ge 1.80$ (Baseline 2.0 was $1.49$ - $1.54$).
  - **Max Portfolio Drawdown**: $\le 1.80\%$ (Baseline 2.0 was $1.92\%$).
  - **Net Mathematical Expectancy**: $\ge +0.120 \text{ ATR}$ per trade after full Indian statutory taxes and slippage.
  - **Calmar Ratio**: $\ge 0.40$ (Baseline 2.0 was $0.25$ - $0.30$).
  - **Sample Size**: $\ge 25$ executed trades over the 5-year testing horizon.

---

### Scenario 5: Multiple Testing Tracking & Production Static API Export (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** [specs/requirements/0012-metalabeling-pullbacks.md §3](file:///d:/Code/qtrade/specs/requirements/0012-metalabeling-pullbacks.md#L67-L71)

- **Given:**
  - The completed meta-labeling simulation results.
- **When:**
  - DSR is evaluated with cumulative trials $N \ge 3$ and static JSON artifacts are regenerated.
- **Then:**
  - Deflated Sharpe Ratio (DSR) remains $\ge 0.90$.
  - `data/static/api/v1/experiments_scorecard.json` registers `meta_pullback` with non-null metrics and `is_win = true`.
  - `data/static/index.html` loads natively under `file:///` without errors and displays the meta-labeling experiment scorecard.
