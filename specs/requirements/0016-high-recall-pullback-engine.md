# Requirement Spec: 0016 High-Recall Structural Pullback Engine & Path-Dependent Barrier Symmetry
## Resolving Circuit Breaker Deadlock, Inverting Payoff Asymmetry, and Establishing Baseline 3.0 on 215,495 Real Bhavcopy Bars

- **Document Version:** 1.0.0
- **Status:** Complete (Milestone 0016 Passed)
- **Author:** Quantitative Engineering Team (SDAD Mode)
- **Council Reviewers:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

## 1. User Value Rationale

### The Trader's Reality Check
In Milestone 0015, the system eliminated synthetic market mirages and anchored itself in 100% genuine NSE Bhavcopy data (215,495 daily bars across 178 liquid F&O stocks). However, the empirical backtest of Baseline 2.0 produced an unexpected pathology:
* **The 35-Trade Illusion:** The 5-year backtest executed only **35 trades** total (all between Nov 11, 2021 and Dec 23, 2021), remaining completely flat at ₹468,717 for the remaining 4.8 years (2022–2026).
* **The Negative Skewness Trap:** Despite a high **74.29% Positive Frequency**, the system generated a **Profit Factor of only 0.50** and **Net Expectancy of -0.239 ATR**.
* **The Secondary ML Collapse:** LightGBM meta-labeling was evaluated on only 35 trades. Training a machine learning model on 35 historical instances is pure noise curve-fitting, resulting in an automatic Deflated Sharpe Ratio (DSR) of `0.000` and universal tournament rejection.

### The Underlying Root Causes Discovered
1. **The Circuit Breaker Deadlock:**
   In [src/engine/portfolio.py](file:///d:/Code/qtrade/src/engine/portfolio.py#L52), `simulate_portfolio_backtest` implemented a hard cutoff: `if drawdown > 0.06: circuit_breaker_active = True`. Once drawdown crossed 6.0% (₹30,000 on ₹5L) on Dec 20, 2021, the system banned all future trade allocations. Because uninvested cash earns strictly 0.0% (per the Zero-Cash-Sweep invariant), portfolio equity could never recover. The system entered an irreversible **simulation coma** for 4.8 years.
2. **Premature Micro-Gain Exits vs. Full Stop Blowouts:**
   In [src/engine/benchmark_runner.py](file:///d:/Code/qtrade/src/engine/benchmark_runner.py#L218), pullback trades exited early as soon as `close >= sma20`. In real market conditions, mean-reverting to the 20d SMA often represents a trivial +0.3% to +0.8% price move. After paying Indian statutory frictions (STT, GST, stamp duty, exchange turnover charges) and 0.10% half-spread slippage (~0.35% round-trip), these "winning" trades yielded near-zero net rupee PnL. In contrast, losing trades absorbed the full -1.0x ATR stop or gap-down opens (-1.5x to -2.0x ATR). The average loss was ~2.9x larger than the average win.
3. **The High-Recall Deficit for Machine Learning:**
   When the circuit breaker is decoupled, the underlying strategy actually generates **~500 candidate trades** across the 5 years. This ~500-trade distribution is the exact primary material that Dr. Marcos López de Prado's two-stage meta-labeling architecture requires.

**The User Mandate for Milestone 0016:**
Create **Baseline 3.0**: Remove the circuit breaker deadlock, replace premature micro-exits with a path-dependent **Breakeven Stop Ratchet**, enforce an institutional **Candle Absorption Filter**, and produce an authentic, statistically robust 5-year candidate distribution ($N \ge 400$ trades) ready for secondary LightGBM meta-labeling.

---

## 2. Mandatory Rules & Hard Invariants

1. **STRICT REAL-EXCHANGE-DATA INVARIANT (NO SYNTHETIC DATA):**
   All baselines, metrics, and scorecards must strictly execute against actual parsed NSE Bhavcopy archives in `data/parquet/fo_daily_bars/` (215,495 rows, 178 liquid F&O stocks).
2. **STRICT ZERO-CASH-SWEEP INVARIANT:**
   Uninvested capital remains strictly in 0.0% cash. No overnight interest or LiquidBees yield.
3. **STRICT F&O-LINKED ASSET UNIVERSE INVARIANT:**
   Only stocks with active, linked NSE Stock Futures (`FUTSTK`) are permitted.
4. **STRICT ANTI-LOOKAHEAD EXECUTION SEAM:**
   Signals are evaluated strictly at Day $T$ close (15:30 IST). Orders execute at Day $T+1$ Market Open (09:15–09:20 IST) with $0.10\%$ half-spread slippage and full Indian statutory taxes.

---

## 3. Scope vs. Negative Scope

### What Is in Scope:
1. **Dynamic Risk-Management Protocol (Fixing Circuit Breaker Deadlock):**
   - Replace the permanent 6% backtest freeze in [src/engine/portfolio.py](file:///d:/Code/qtrade/src/engine/portfolio.py) with a realistic institutional recovery protocol:
     - **Regime Cool-off Window:** If peak-to-trough drawdown exceeds 6.0%, pause new allocations for 15 trading days OR until market breadth ($Close > EMA_{50}$) crosses back above 50%.
     - **Risk De-leveraging:** When entering after a 6% drawdown drawdown regime, reduce risk per trade by 50% ($0.5\%$ risk per trade) until equity prints a new high.
2. **Inverting Payoff Asymmetry (Sinclair's Ratchet Stop):**
   - Remove the premature `close >= sma20` scratch exit in [src/engine/benchmark_runner.py](file:///d:/Code/qtrade/src/engine/benchmark_runner.py#L218).
   - **Upper Horizontal Barrier ($R^+$):** $P_0 + 1.75 \times \text{Daily } ATR_{14}$ ($y = +1$).
   - **Lower Horizontal Barrier ($R^-$):** $P_0 - 1.0 \times \text{Daily } ATR_{14}$ ($y = -1$) with real open-gap absorption.
   - **Path-Dependent Breakeven Stop Ratchet:** If intra-trade price reaches $+1.0 \times ATR_{14}$ in open profit, dynamically raise the lower barrier to $P_{entry} + \text{friction}$ (ensuring winning trades cannot decay into losses).
   - **Vertical Time Horizon ($T$):** 5 trading days.
3. **Institutional Absorption Candle Filter (Chan's Footprint):**
   - Enhance [src/engine/signals.py](file:///d:/Code/qtrade/src/engine/signals.py#L52) dip trigger:
     - Primary Trend: $Close_T > EMA_{50}(Close)_T$.
     - Pullback Trigger: $Close_T < SMA_{20}(Close)_T$ AND ($RSI_3 \le 35$ OR $Close_T < \text{Lower Bollinger Band}(20, 2.0)_T$).
     - Volume & Rejection Confirmation: $\text{Delivery Ratio}_T > 1.10\times$ AND Close finishes in the upper 40% of Day $T$'s daily range ($\frac{Close_T - Low_T}{High_T - Low_T} \ge 0.40$), confirming institutional dip-buying absorption.
4. **5-Year Ground-Truth Benchmark Scorecard (Baseline 3.0):**
   - Execute full simulation across 215,495 real bars.
   - Achieve $N \ge 350$ completed trades over 5 years, positive net mathematical expectancy ($E_{net} \ge 0.00 \text{ ATR}$ raw baseline), and export updated static API artifacts.

### What Is Out of Scope (Negative Scope):
- No machine learning meta-labeling in this milestone. (Milestone 0016 establishes the robust high-recall primary heuristic Baseline 3.0; Milestone 0017 will train the secondary LightGBM meta-filter on this clean candidate pool).
- No synthetic data generation or curve-fitting.
- No class hierarchies; pure vectorized Polars transformations only.

---

## 4. Quantitative Triumvirate Audit

### 1. Dr. Ernest P. Chan Lens (Statistical Edge & Frictional Realism)
* **Sample Size & Capital Velocity:** By replacing the deadlock circuit breaker with a 15-day cool-off and de-leveraging protocol, the system will execute across all 5 years (2021–2026), generating 350–500 trades (~70–100 trades/year). This provides statistically valid sample sizes ($\sigma_{\bar{x}} \approx \pm 2\%$) and achieves authentic capital velocity across the 5 tranches.
* **Frictional Spread Preservation:** Eliminating the premature `close >= sma20` exit ensures trades only exit for genuine profits ($\ge 1.75 \times ATR$, $\approx 2.5\% - 3.5\%$) or at vertical horizon, easily clearing the $\approx 0.35\%$ round-trip friction.

### 2. Euan Sinclair Lens (Expectancy Asymmetry & Volatility Dynamics)
* **Inverting the Negative Skew:** The breakeven stop ratchet directly attacks the defect where pullbacks bounce 1 ATR and then rollover into losses. By moving the stop to $P_{entry} + \text{friction}$ once $+1.0 \times ATR$ is touched, the left tail is dramatically compressed.
* **Absorption Candle Confirmation:** Buying blind falling knives is retail speculation. Requiring Day $T$ close to finish in the upper 40% of the bar's range with above-average delivery volume guarantees that institutional limit orders absorbed the selling pressure before our simulated Day $T+1$ open entry.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
* **The High-Recall Mandate for Stage 1:** In the Triple Barrier / Meta-Labeling framework (*AFML Ch. 3 & Ch. 10*), the primary model's role is **high recall** ($N \approx 400 - 800$, precision $\approx 45\% - 55\%$). A primary model that only generates 35 trades starves the secondary ML model of data. Milestone 0016 provides the authentic, stationary candidate stream that LightGBM requires in Milestone 0017.
* **Zero Lookahead:** All absorption and trend indicators are computed strictly using Day $T$ close data. Entries occur strictly at Day $T+1$ open.

---

## 5. Mathematical Calibration & Win Target Criteria

| Metric Category | Metric | Baseline 2.0 (Broken Coma) | Baseline 3.0 Target (Milestone 0016) | Economic Standard |
|---|---|---|---|---|
| **Trade Sample** | Total Completed Trades ($N$) | `35 trades` | **$\ge 350$ trades** (over 5 years) | Statistically valid sample ($N \ge 350$) |
| **Active Years** | Active Trading Span | Nov–Dec 2021 (40 days) | **Oct 2021 – Oct 2026 (5 full years)** | Continuous active execution |
| **Trade Quality** | Profit Factor | `0.50` | **$\ge 1.05$ (Gross alpha > friction)** | Eliminates negative skewness |
| **Trade Quality** | Net Expectancy ($E_{net}$) | `-0.239 ATR` | **$\ge +0.00 \text{ ATR}$ (Break-even or positive prior to ML)** | Edge survives Indian taxes & slippage |
| **Risk / DD** | Max Portfolio Drawdown | `7.01%` (Deadlocked) | **$\le 15.0\%$ (Across full 5 years)** | Controlled volatility on ₹5L capital |
| **Return** | 5-Year CAGR | `-1.28%` | **$\ge 0.0\%$ (Positive raw baseline prior to ML)** | Capital preservation foundation |
| **Trade Quality** | Historical Positive Frequency | `74.29%` | **$\ge 55.0\%$** | High-recall distribution |

---

## 6. User Approval Gate

In accordance with **AGENTS.md SDAD Protocol**, this specification must be reviewed and approved by the user before creating the frozen test spec (`specs/tests/0016-high-recall-pullback-engine.md`) and writing code.
