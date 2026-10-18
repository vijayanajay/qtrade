# Requirement Spec: 0012 Phase 2 LightGBM Meta-Labeling on Pullbacks
## Secondary Machine Learning Classifier Filtering False Institutional Dips

### 1. User Value & Problem Statement
In Milestone 0010 and 0011, the Institutional Pullback Engine established **Baseline 2.0**, achieving:
- **Calmar Ratio**: `0.25` – `0.30`
- **Max Portfolio Drawdown**: `1.92%` (under ₹10,000 on ₹5L account)
- **Net Mathematical Expectancy**: `+0.0905 ATR` per trade after Indian statutory taxes and slippage
- **Positive Frequency**: `63.04%` (29 winners out of 46 trades)

However, **36.96% (17 trades)** of pullback proposals still result in losses:
- In these 17 failed trades, the stock failed to mean-revert to its 20-day SMA, instead breaking through support and triggering the $-1.0\times\text{ATR}$ stop.
- Empirical analysis reveals the economic driver of these failures:
  - **Winners** average a healthy **`+3.03%` cushion** above the 50 EMA on the dip day, representing strong institutional demand.
  - **Losers** hover barely **`+0.85%` above the 50 EMA**, indicating an exhausted primary trend vulnerable to structural breakdown.
- Churning capital through these 17 false dips wastes ₹7,000+ in statutory taxes (STT, GST, stamp duty) and accounts for 100% of portfolio drawdown.

**User Objective for Milestone 0012:**
Deploy Dr. Marcos López de Prado's **Meta-Labeling Framework** on top of Baseline 2.0:
1. Train a shallow, highly regularized LightGBM classifier ($3 \le \text{max\_depth} \le 4$) to predict the probability of success $P(y_{\text{meta}} = 1 | X_T)$.
2. Filter out false dips prior to Day $T+1$ market entry, targeting:
   - **Positive Frequency**: $\ge 75.0\%$ (up from $63.0\%$)
   - **Profit Factor**: $\ge 1.80$ (up from $1.49$)
   - **Max Portfolio Drawdown**: $\le 1.80\%$
   - **Net Expectancy**: $\ge +0.12 \text{ ATR}$

---

### 2. Scope vs. Negative Scope

#### In Scope:
- **Stationary Market Context Feature Extraction ([`src/engine/metalabeling.py`](file:///d:/Code/qtrade/src/engine/metalabeling.py)):**
  - All features computed strictly at Day $T$ close (15:30 IST) with zero lookahead:
    1. `dist_ema50_pct`: $(Close_T - EMA_{50,T}) / EMA_{50,T} \times 100$ (primary trend cushion).
    2. `dist_sma20_pct`: $(Close_T - SMA_{20,T}) / SMA_{20,T} \times 100$ (dip value depth).
    3. `norm_atr_pct`: $(ATR_{14,T} / Close_T) \times 100$ (volatility regime).
    4. `delivery_ratio`: $\text{Delivery Volume}_T / SMA_{20}(\text{Delivery Volume})_T$ (institutional absorption).
    5. `rsi3`: 3-day RSI on dip day (oversold momentum).
    6. `nifty_regime`: Market proxy distance to 50 EMA ($Close_{\text{NIFTY}} > EMA_{50,\text{NIFTY}}$).
- **Secondary LightGBM Model Architecture:**
  - Shallow tree: `max_depth=3`, `num_leaves=6`.
  - Regularization: $L_1 = 0.5$ (`reg_alpha`), $L_2 = 2.0$ (`reg_lambda`), feature subsampling = 0.8.
  - Learning rate: $0.05$, $n_{\text{estimators}} = 50$.
- **Purged & Embargoed Walk-Forward Cross-Validation ([`src/engine/cv.py`](file:///d:/Code/qtrade/src/engine/cv.py)):**
  - Purges overlapping forward bars and enforces a 5-day post-test embargo gap to prevent auto-correlation leakage.
- **Decision Rule & Execution:**
  - Trade Proposal Approval: Execute Day $T+1$ Open iff $P(y_{\text{meta}} = 1 | X_T) \ge 0.55$.
  - Register as **Experiment: Meta-Label Pullback** in benchmark runner and static API contracts.

#### Negative Scope:
- No raw price inputs (zero rupee price levels passed to ML model).
- No deep neural nets, multi-layer perceptrons, or unregularized trees.
- No direct trade generation by ML: the quantitative pullback engine retains 100% control over trade proposals; LightGBM acts purely as a secondary risk filter (bet sizing / sizing filter).

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan (Statistical Edge & Frictional Realism)
- **Frictional Elimination:** By rejecting $\approx 70\%$ of losing trades before entry, the system saves thousands in non-recoverable Indian statutory charges (STT, stamp duty, exchange turnover fees).
- **Stationarity:** All 6 features are dimensionless ratios and percentage offsets ($[-100, +100]$ bounded). No raw price levels are used, ensuring features remain stationary across multi-year inflation and price splits.

#### 2. Euan Sinclair (Expectancy Asymmetry & Volatility Dynamics)
- **Left-Tail Truncation:** Rejecting trades where $Close$ is too close to the 50 EMA ($dist\_ema50\_pct < 1.0\%$) structurally removes "falling knives"—trades that gap through stops during trend reversals.
- **Payoff Asymmetry:** Eliminating false dips expands the Profit Factor above $1.80$, shifting the payoff distribution into heavy positive skewness.

#### 3. Dr. Marcos López de Prado (Financial ML Rigor & Anti-Leakage)
- **Purged & Embargoed Cross-Validation:** Shuffled splits are strictly forbidden. The model is validated with purged walk-forward splits to ensure no overlap leakage between holding periods.
- **Separation of Sizing from Labeling:** Meta-labeling solves the fundamental limitation of ML in trading: machine learning is terrible at predicting returns directly, but exceptional at binary probability calibration on top of high-conviction structural heuristics.
- **Noise Cancellation:** Shallow trees with heavy $L_1/L_2$ penalties prevent overfitting on small financial datasets.

---

### 4. Mathematical Calibration & Win Target Criteria

| Metric | Baseline 2.0 (Zero-ML Baseline) | Meta-Label Pullback Target | Win Condition |
|---|---|---|---|
| **Positive Frequency** | `63.04%` | **$\ge 75.0\%$** | **+$12.0$ percentage points** |
| **Profit Factor** | `1.49` | **$\ge 1.80$** | **$\ge \text{Baseline} + 20\%$** |
| **Max Portfolio Drawdown** | `1.92%` (₹9,813) | **$\le 1.80\%$** | **$\le \text{Baseline Max DD}$** |
| **Net Expectancy ($E_{net}$)** | `0.0905 ATR` | **$\ge 0.120 \text{ ATR}$** | **+$30\%$ Net Gain per Trade** |
| **Calmar Ratio** | `0.25` | **$\ge 0.40$** | **$\ge +20\%$ vs Baseline** |
| **OOS Profitable Years** | `4 / 5 years` | **$\ge 4 / 5$ years** | **Consistent walk-forward edge** |
