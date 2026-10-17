# Gate 1 Requirement Spec: 0004-metalabeling-experiment

## Title
Milestone 4: Meta-Labeling Machine Learning Experiment (LightGBM Secondary Filter)

---

## User Value Rationale
For a quantitative swing trader operating a ₹5,00,000 account, the primary Zero-ML breakout strategy produces attractive gross winners but suffers from low conviction false breakouts that create capital drag, churn exchange fees, and cause painful equity drawdowns.

Traditional algorithmic systems attempt to solve this by training an end-to-end black-box classifier to predict future price direction. In financial markets, this fails because price returns have an extremely low signal-to-noise ratio, causing complex neural networks or deep tree ensembles to overfit historical noise.

Milestone 4 implements **Dr. Marcos López de Prado's Meta-Labeling Framework**:
1. **Separation of Direction and Sizing/Filtering:** The deterministic Zero-ML rule handles *direction* (it proposes breakout trades). A secondary, highly regularized machine learning model (shallow LightGBM) solves a much simpler, higher signal-to-noise problem:
   $$P(\text{Trade hits Upper Barrier} \mid X_T)$$
2. **False Breakout Filtration:** The meta-model acts as an institutional quality filter. It evaluates candidate setups using microstructure and volume accumulation features, filtering out low-conviction proposals before capital is committed.
3. **Institutional Capital Preservation:** In accordance with [BASELINE.md §4](file:///d:/Code/qtrade/BASELINE.md#L62-L80), an experiment is a **WIN** if it improves the Calmar Ratio by $\ge +20\%$ while keeping Max Portfolio Drawdown $\le$ Baseline Max Drawdown. Halving false breakouts reduces portfolio drawdown and friction while elevating Net Expectancy ($E_{net}$ in ATR).

---

## Scope vs. Negative Scope

### What Is In Scope
- **Meta-Labeling Formulation (`src/engine/metalabeling.py`):**
  - Binary target definition derived from the path-dependent Triple Barrier outcomes ($y \in \{+1, -1, 0\}$):
    $$y_{\text{meta}} = \begin{cases} 1 & \text{if } y = +1 \text{ (Upper Barrier touched)} \\ 0 & \text{if } y \in \{-1, 0\} \text{ (Lower Barrier touched or Vertical Horizon reached)} \end{cases}$$
- **Microstructure & Market Context Feature Matrix ($X_T$):**
  - Features evaluated strictly at Day $T$ Close (15:30 IST) with zero future lookahead:
    1. `range_pos_20`: Consolidating range location $\frac{Close_T - Low_{20}}{High_{20} - Low_{20}}$.
    2. `delivery_ratio`: Cash institutional accumulation $\frac{\text{Delivery}_T}{SMA_{20}(\text{Delivery})}$.
    3. `delivery_pct`: Percentage of traded volume marked for delivery on NSE Cash Bhavcopy.
    4. `norm_atr`: Normalized daily volatility $\frac{ATR_{14, T}}{Close_T} \times 100$.
    5. `oi_expansion_3d`: 3-day percentage change in stock futures Open Interest.
    6. `rel_volume`: Daily volume relative to 20-day average: $\frac{\text{Volume}_T}{SMA_{20}(\text{Volume})}$.
    7. `momentum_5d`: Trailing 5-day price return $\frac{Close_T - Close_{T-5}}{Close_{T-5}}$.
- **Shallow Regularized LightGBM Model Architecture:**
  - Strict tree depth regularization per Dr. Marcos López de Prado: `max_depth` restricted to $[3, 5]$, `num_leaves` $\le 15$.
  - Heavy $L_1$ and $L_2$ regularization (`reg_alpha >= 0.1`, `reg_lambda >= 1.0`).
  - Feature subsampling (`colsample_bytree <= 0.8`) and sample subsampling (`subsample <= 0.8`) to cancel noise.
  - Integration of Milestone 3 harmonic sample uniqueness weights ($w_i$) via `sample_weight`.
- **Purged Walk-Forward Evaluation Harness:**
  - Evaluated strictly using Milestone 3 `PurgedWalkForwardCV` across the 5-year testing horizon (`2021-10-01` to `2026-09-30`).
  - Out-of-sample predictions generated on test folds only.
- **Trade Filtration & Execution Simulation:**
  - Candidate trades proposed by baseline rule are filtered: executed if and only if:
    $$P(y_{\text{meta}} = 1 \mid X_T) \ge P_{\text{threshold}} \quad (\text{default: } 0.55)$$
  - Filtered trades passed to `portfolio.py` and `friction.py` for full statutory cost backtest.
- **Scientific Scorecard Comparison Against Baseline:**
  - Populates the comparison matrix formally specified in [BASELINE.md §5](file:///d:/Code/qtrade/BASELINE.md#L82-L97):
    - $\Delta$ Calmar Ratio ($\ge +20\%$)
    - Max Portfolio Drawdown ($\le$ Baseline)
    - Net Expectancy $E_{net}$ ($\ge +0.20 \text{ ATR}$)
    - Deflated Sharpe Ratio (DSR $> 0.95$, penalized for trial count $N_{\text{trials}} = 2$)
    - Out-of-Sample Profitable Years ($\ge 4$ of 5 years).
    - Status verdict: **ADOPT** or **REJECT**.

### What Is Out of Scope (Negative Scope)
- **No Complex Neural Networks or Deep Learning:** Deep ML, LSTM, and Transformers are strictly prohibited due to severe overfitting on daily financial regime shifts.
- **No In-Sample Metric Reporting:** All performance decisions are made strictly on out-of-sample purged walk-forward folds.
- **No Real-Time Live Execution:** Research and backtesting only.
- **No Non-Stationary Price Level Features:** Raw rupee prices (e.g. ₹2,500) are never used as model inputs; all features are normalized and stationary.

---

## Quantitative Triumvirate Audit (Mandatory Default Review)

### 1. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Meta-Labeling Mechanics:**
  - *Audit:* Direct prediction of price return sign $y \in \{-1, +1\}$ yields low recall because market direction is noisy. Meta-labeling trains the ML model specifically to predict *success conditional on a setup*. This transforms a low-signal regression problem into a high-precision binary classification problem.
- **Sample Weighting & Overlap Invariance:**
  - *Audit:* Training trees with unweighted samples over-fits to periods of high market concurrency.
  - *Enforcement:* LightGBM `fit()` MUST incorporate Milestone 3 harmonic sample weights $w_i = \frac{u_i}{\sum u} \times N$.
- **Tree Regularization against Noise:**
  - *Parameters:* `max_depth = 3`, `num_leaves = 7`, `min_child_samples = 20`, `reg_alpha = 0.5`, `reg_lambda = 2.0`.
- **Deflated Sharpe Multi-Trial Penalty:**
  - *Audit:* When testing the Meta-Labeling experiment against the baseline, $N_{\text{trials}} = 2$ in Bailey & López de Prado (2014) DSR formula, penalizing the observed Sharpe for multiple testing.

### 2. Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Stationarity of the Feature Matrix ($X_T$):**
  - *Audit:* Non-stationary features create catastrophic out-of-sample degradation.
  - *Verification:* Every feature (`range_pos_20`, `delivery_ratio`, `norm_atr`, `oi_expansion_3d`, `momentum_5d`) is dimensionless, scale-invariant, and bounded.
- **Friction Preservation via False Breakout Filtration:**
  - *Audit:* A naive system takes 450 trades and pays ₹3,50,000+ in statutory fees. If Meta-Labeling filters out 150 losing trades, total fees paid decrease by ~33%, while average profit per trade increases.
  - *Gatekeeper:* Net Expectancy must remain $\ge +0.20 \text{ ATR}$ after full Indian statutory taxes and slippage.

### 3. Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Tail Risk & Skewness Check:**
  - *Audit:* An ML model can appear to boost "win rate" by weeding out small wins and leaving large tail losses intact.
  - *Fatal Failure Disqualification:* If average loss grows to $> 2.5\times$ average win (negative skewness), the experiment is **INSTANTLY REJECTED**, regardless of nominal profit.
- **Regime Robustness:**
  - *Audit:* Evaluates whether the model performs consistently across both high-volatility regimes (2022 rate shocks) and low-volatility regimes (2023–2024 quiet grind).

---

## Architecture & Implementation Decisions

### 1. File Structure (`src/engine/`)
```
src/
└── engine/
    └── metalabeling.py  # Meta-label generator, feature matrix builder, LightGBM classifier, and experiment runner
```

### 2. Data Contract & Public Seams
- **Input Seam:** Consumes baseline candidate proposals from `src/engine/signals.py`, historical bars from `src/data/pipeline.py`, and CV splits from `src/engine/cv.py`.
- **Output Seams:**
  - `data/results/experiment_metalabeling_trades.parquet`: OOS trade log with model probabilities.
  - `data/results/experiment_metalabeling_metrics.json`: Performance scorecard.
  - CLI runner function comparing against baseline metrics and generating the adoption matrix.

---

## Known Ceilings & Simplifications (Ponytail Annotations)
- `metalabeling.py`: `# ponytail: ceiling is shallow LightGBM binary classifier with fixed 0.55 threshold, upgrade path is dynamic probability threshold tuned to market regime`.
