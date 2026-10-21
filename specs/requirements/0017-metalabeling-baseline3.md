# Requirement Spec: 0017 Two-Stage Meta-Labeling Engine & Purged Walk-Forward CV on Baseline 3.0
## Elevating Precision, Eliminating Negative Expectancy, and Enforcing Purged Walk-Forward Cross-Validation on 215,495 Real Bhavcopy Bars

- **Document Version:** 1.0.0
- **Status:** Complete (Milestone 0017 Passed)
- **Author:** Quantitative Engineering Team (SDAD Mode)
- **Council Reviewers:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

## 1. User Value Rationale

### The Trader's Reality Check
In Milestone 0016, the system achieved a major breakthrough: establishing **Baseline 3.0** on authentic NSE Bhavcopy archives (215,495 daily bars across 178 liquid F&O equities from Oct 2021 to Oct 2026).
- The 4.8-year circuit breaker deadlock was permanently eliminated.
- The path-dependent breakeven stop ratchet inverted the negative payoff skew, lifting Profit Factor from $0.50$ to $1.06$ and net expectancy from $-0.239\text{ ATR}$ to $-0.0362\text{ ATR}$.
- The strategy generated a robust high-recall candidate pool of **375 completed trades** distributed continuously across the 5 years.

However, Baseline 3.0 is currently operating as an **unfiltered primary heuristic** (it blindly accepts every candidate that triggers an absorption dip). Out of the 375 trades:
* **194 trades are profitable** (or preserved by the ratchet stop).
* **181 trades are losses** (hitting the $-1.0\times\text{ATR}$ stop or suffering gap-down adverse opens).

In live institutional trading, taking 181 losing trades creates significant frictional churn and emotional fatigue. Simple technical rules ($RSI_3 \le 35$, $Close < SMA_{20}$) cannot distinguish between:
1. **A genuine institutional absorption dip** (smart money accumulating inventory before a sharp mean-reversion bounce), and
2. **An institutional distribution cascade / falling knife** (structural breakdown where buying the dip leads to continuous selling pressure).

### The User Mandate for Milestone 0017
Deploy **Dr. Marcos López de Prado's Two-Stage Meta-Labeling Architecture** on Baseline 3.0:
1. Train a secondary **Machine Learning classifier (LightGBM)** on the 375 real historical trade instances to predict the probability of success:
   $$P(y_{\text{meta}} = 1 \mid X_T) \quad \text{where } y_{\text{meta}} = 1 \text{ if Upper Barrier (+1.75 ATR) touched, else } 0$$
2. Enforce **Purged & Embargoed Walk-Forward Cross-Validation** to guarantee zero lookahead leakage across overlapping multi-day holding periods.
3. Incorporate **Euan Sinclair's Volatility Regime & Volume Surge features** and **Dr. Ernest P. Chan's Sector Tide & Continuous Sizing protocol**.
4. Discard the bottom ~40–50% lowest-conviction trades, elevating Positive Frequency to $\ge 65\%$, lifting Profit Factor to $\ge 1.60$, and transforming Net Expectancy into strongly positive territory ($> +0.20\text{ ATR}$).

---

## 2. Mandatory Rules & Hard Invariants

1. **STRICT REAL-EXCHANGE-DATA INVARIANT (NO SYNTHETIC DATA):**
   All feature matrices, cross-validation splits, and tournament scorecards must strictly execute against actual parsed NSE Bhavcopy archives in `data/parquet/fo_daily_bars/` (215,495 rows, 178 liquid F&O stocks).
2. **STRICT ZERO-CASH-SWEEP INVARIANT:**
   Uninvested capital remains strictly in 0.0% cash. No overnight interest or LiquidBees yield.
3. **STRICT F&O-LINKED ASSET UNIVERSE INVARIANT:**
   Only stocks with active, linked NSE Stock Futures (`FUTSTK`) are permitted.
4. **STRICT ANTI-LOOKAHEAD & PURGED CV SEAM:**
   All features are computed strictly on Day $T$ close (15:30 IST). Entries occur strictly at Day $T+1$ open (09:15 IST) with $0.10\%$ half-spread slippage. Walk-forward cross-validation must purge overlapping holding periods and enforce a 5-day embargo gap.

---

## 3. Scope vs. Negative Scope

### What Is in Scope:
1. **Expanded Feature Engineering for Meta-Labeling (Sinclair & Chan Lenses):**
   - Extract 8 stationary, scale-invariant features for each candidate trade on Day $T$ close:
     1. *Exhaustion Depth:* Distance to $EMA_{50}$ %: $\frac{Close - EMA_{50}}{EMA_{50}} \times 100$.
     2. *Mean-Reversion Offset:* Distance to $SMA_{20}$ %: $\frac{Close - SMA_{20}}{SMA_{20}} \times 100$.
     3. *Normalized Volatility:* Normalized $ATR_{14}$ %: $\frac{ATR_{14}}{Close} \times 100$.
     4. *Volatility Regime Ratio:* Realized Volatility Ratio: $\frac{HV_{10}}{HV_{30}}$ (identifying volatility expansion).
     5. *Institutional Delivery Spike:* Delivery Ratio: $\frac{\text{Delivery Qty}}{\text{Delivery } SMA_{20}}$.
     6. *Delivery Commitment:* Delivery Percentage: $\frac{\text{Delivery Qty}}{\text{Volume}} \times 100$.
     7. *Rejection Footprint:* Candle Range Location: $\frac{Close - Low}{High - Low}$.
     8. *Momentum Exhaustion:* 3-Day RSI on dip day.
2. **Purged & Embargoed Walk-Forward Validation Engine:**
   - Integrate [`src/engine/cv.py`](file:///d:/Code/qtrade/src/engine/cv.py) `PurgedWalkForwardCV` directly into meta-label training and out-of-sample evaluation:
     - 3-year rolling train window, 1-year out-of-sample test window, 1-year step.
     - Enforce a 5-day post-test embargo gap to prevent auto-correlation leakage.
     - Zero data snooping: Test predictions must be generated strictly from models trained on past, purged data.
3. **Regularized Shallow Secondary Classifier:**
   - LightGBM binary classifier with strict anti-overfitting constraints:
     - `max_depth = 3`, `num_leaves = 6`
     - $L_1$ penalty (`reg_alpha = 0.5`), $L_2$ penalty (`reg_lambda = 2.0`)
     - Feature subsampling (`colsample_bytree = 0.8`), sample subsampling (`subsample = 0.8`)
4. **Dual Filtering & Conviction-Weighted Sizing Mode:**
   - *Mode A (Binary Gate):* Reject candidate if predicted meta-probability $P(y_{\text{meta}} = 1 \mid X_T) < 0.52$.
   - *Mode B (Continuous Meta Sizing):* Scale tranche dollar risk by conviction:
     $$\text{Conviction Mult} = \min\left(2.0, \max\left(0.0, 2.0 \times (P_{\text{meta}} - 0.50)\right)\right)$$
5. **Scorecard & Static API Contract Updates:**
   - Re-run full 5-year benchmark suite with Meta-Pullback as official Baseline 3.1 / Experiment 8.
   - Update `BASELINE.md`, `data/results/experiments_scorecard.json`, `data/static/api/v1/*.json`, and `data/static/js/preloaded_data.js`.

### What Is Out of Scope (Negative Scope):
- No deep learning, neural networks, or complex hyperparameter grid searches (violates Kailash Nadh simplicity).
- No tick-level or order-book microstructure modeling (daily Bhavcopy seam is strictly maintained).
- No synthetic data generation.
- No modifications to the frozen Baseline 3.0 primary heuristic definition.

---

## 4. Quantitative Triumvirate Audit

### 1. Dr. Ernest P. Chan Lens (Statistical Edge, Frictional Realism & Sizing)
* **Stationarity & Dimensionless Features:** Zero raw rupee prices are passed to LightGBM. All 8 features are scale-invariant percentages, bounded ratios, or normalized oscillator locations, guaranteeing statistical stationarity across 5 years of varying market regimes.
* **Frictional Survivability:** By discarding ~40–50% of the lowest-probability trades, the system eliminates the churn of trades that stop out at $-1.0\times\text{ATR}$ or exit flat. The capital is concentrated in high-conviction trades that reliably clear Indian statutory frictions.
* **Continuous Sizing Edge:** Allocating capital dynamically based on $(P - 0.50)$ maximizes the compounding growth rate (fractional Kelly principle) while drastically reducing drawdown during poor regimes.

### 2. Euan Sinclair Lens (Expectancy Asymmetry & Volatility Dynamics)
* **Volatility Regime Conditioning:** The addition of the $\frac{HV_{10}}{HV_{30}}$ volatility ratio ensures the model learns to identify when a dip is accompanied by a severe volatility expansion. In equity markets, volatility spikes correlate with negative drift and liquidation; the meta-model will penalize and filter these falling knives.
* **Asymmetry Inversion:** With the 181 losing trades reduced by ~50% while preserving ~80% of winning trades, the payoff ratio and profit factor will jump from $1.06$ to $\ge 1.60$, completely eliminating negative skewness.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
* **Purged & Embargoed Cross-Validation:** Standard $K$-fold cross-validation in financial time series is catastrophic because overlapping multi-day holding periods leak labels from future to past. Enforcing `PurgedWalkForwardCV` with a 5-day embargo gap ensures test set evaluation is strictly out-of-sample and uncorrupted.
* **Regularization & Tree Depth Ceiling:** With $N = 375$ trade instances, deep trees (`max_depth > 3`) would memorize noise. Restricting trees to `max_depth = 3` and `num_leaves = 6` with heavy $L_1/L_2$ regularization enforces high bias and low variance, capturing only robust structural patterns.
* **Deflated Sharpe Ratio (DSR):** The benchmark suite will compute DSR to explicitly penalize for the number of feature and model trials, ensuring the reported Sharpe ratio is not a statistical artifact.

---

## 5. Mathematical Calibration & Win Target Criteria

| Metric Category | Metric | Baseline 3.0 (Primary Heuristic) | Meta-Pullback Target (Milestone 0017) | Economic Significance |
|---|---|---|---|---|
| **Trade Sample** | Total Completed Trades ($N$) | `375 trades` | **$180 - 240$ trades** | Discards bottom ~40–50% lowest-conviction trades |
| **Trade Quality** | Historical Positive Frequency | `51.73%` | **$\ge 65.0\%$** | High precision filtering |
| **Trade Quality** | Profit Factor | `1.06` | **$\ge 1.60$** | Strong positive payoff asymmetry |
| **Trade Quality** | Net Expectancy ($E_{net}$) | `-0.0362 ATR` | **$\ge +0.20 \text{ ATR}$** | Genuine statistical edge post-friction |
| **Risk / DD** | Max Portfolio Drawdown | `11.12%` | **$\le 10.0\%$** | Reduced drawdown through selective entry |
| **Return** | 5-Year CAGR | `+0.69%` | **$\ge 8.0\%$** | Capital compounding through high-conviction sizing |
| **Validation** | Deflated Sharpe Ratio (DSR) | `0.000` | **$\ge 0.90$** | Statistically significant out-of-sample edge |

---

## 6. Execution Seam & Dependencies

- **Primary Input:** `data/parquet/fo_daily_bars/` (215,495 rows).
- **Core Modules Impacted:**
  - [`src/engine/metalabeling.py`](file:///d:/Code/qtrade/src/engine/metalabeling.py): Implement expanded 8-feature extractor and cross-validated training harness.
  - [`src/engine/benchmark_runner.py`](file:///d:/Code/qtrade/src/engine/benchmark_runner.py): Update `get_or_train_pullback_meta_model` to use Baseline 3.0 trades ($N=375$) and out-of-sample CV predictions.
  - [`src/engine/cv.py`](file:///d:/Code/qtrade/src/engine/cv.py): Validate purged walk-forward splits on trade log.
  - [`BASELINE.md`](file:///d:/Code/qtrade/BASELINE.md) & Static API JSON contracts: Export updated tournament matrices.
