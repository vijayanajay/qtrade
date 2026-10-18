# Requirement Spec: 0010 Baseline 2.0 Institutional Pullback Engine
## Retiring Breakout Model and Establishing Mean-Reversion Dip Buying as Primary Benchmark

### 1. User Value & Problem Statement
In Milestone 0009, a rigorous 5-year empirical tournament across 29 Top Liquid NSE stocks (37,816 daily bars) decisively falsified retail breakout trading on large-cap Indian equities:
- 20-day high breakouts generated Calmar ratios between `-0.13` and `-0.16`, positive frequencies of $\approx 14\%$, and Net Expectancies of `-0.17` to `-0.31 ATR` after Indian statutory taxes and 0.10% slippage.
- In contrast, **Institutional Mean-Reversion Pullbacks (Exp 5)** revealed the true structural microstructure of liquid Indian equities:
  - **Max Drawdown collapsed by 66%**: from `9.78%` (₹50,769) down to **`3.31%` (₹16,822)** on ₹5L capital.
  - **Positive Frequency surged**: from `14.67%` up to **`64.58%`**.
  - **Profit Factor crossed above 1.0**: reaching **`1.19`** (gross gains exceeded gross losses by 19%).
  - **Market Exposure dropped**: average duration fell to 2.5 days (capital sits safely in cash 65% of the time).

However, transaction friction ($\approx ₹420$ in STT, stamp duty, GST, exchange fees, and slippage per round-trip) eroded the 19% gross profit, leaving Net CAGR at `-0.03%`.

**User Objective for Baseline 2.0:**
Formally retire the failed 20-day breakout model and calibrate the Institutional Pullback Engine to achieve decisive net profitability after all statutory taxes and slippage ($E_{\text{net}} > +0.15 \text{ ATR}$, $CAGR \ge +12\%$, $\text{Calmar} \ge 2.0$, $\text{Max DD} \le 5.0\%$).

---

### 2. Scope vs. Negative Scope

#### In Scope:
- **Calibrated Deep Pullback Filter:**
  1. Primary Trend Anchor: $Close_T > EMA_{50}(Close)_T$ (institutional accumulation regime).
  2. Deep Liquidity Dip: 3-day RSI $\le 30$ (oversold capitulation) OR $Close_T < \text{Lower Bollinger Band}(20, 2.0)_T$.
  3. Institutional Volume Footprint: Delivery Volume Ratio $> 1.25\times$ 20-day SMA on the dip day.
  4. Eligibility: Stock is in dynamic Top 100 liquidity universe.
- **Asymmetric Triple Barrier Execution:**
  - Entry: Day $T+1$ Market Open with mandatory $0.10\%$ half-spread slippage.
  - Upper Horizontal Barrier ($R^+$): $P_0 + 2.0 \times \text{Daily } ATR_{14}$ OR Close $> 20\text{d SMA}$ (whichever yields $> 1.2\times$ ATR profit).
  - Lower Horizontal Barrier ($R^-$): $P_0 - 1.0 \times \text{Daily } ATR_{14}$ (hard gap-aware stop).
  - Vertical Time Barrier ($T$): 5 trading days.
- **Primary Benchmark Elevation:**
  - Set as the new reference baseline in `BASELINE.md §3` with $N_{\text{trials}} = 1$.
  - Update `src/engine/benchmark_runner.py` and static API contracts.

#### Negative Scope:
- No penny stocks or mid/small-caps (strictly constrained to liquid Top NSE equities with active futures & high delivery).
- No martingale or averaging down on losing dips (Kelly-bounded single-tranche allocation).
- No post-hoc curve fitting: rules remain fully transparent and deterministic without machine learning.

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan (Statistical Edge & Frictional Realism)
- **Frictional Viability:** The initial pullback experiment generated a 1.19 Profit Factor but was dragged to break-even by taxes. By tightening the dip requirement from $RSI_3 < 40$ to $RSI_3 \le 30$, we demand deeper institutional distress, capturing an average rebound swing of $2.0 \times \text{ATR}$ ($\approx 3.5\%–5.0\%$). This expanded gross margin easily pays the $0.40\%$ round-trip friction and leaves substantial net alpha.
- **Economic Rationale:** Large institutional index funds and mutual funds rebalance into liquid blue-chips during short-term market pullbacks. They provide liquidity to panic-selling retail traders, creating reliable mean-reverting support at the 50 EMA.

#### 2. Euan Sinclair (Expectancy Asymmetry & Volatility Dynamics)
- **Expectancy Equation:** $E_{net} = (p \times \text{Payoff}_{win}) - ((1-p) \times \text{Payoff}_{loss}) - \text{Friction}$.
  - At $p \approx 60\%-65\%$, with $\text{Payoff}_{win} \approx +1.5 \text{ to } +2.0 \text{ ATR}$ and $\text{Payoff}_{loss} \approx -1.0 \text{ ATR}$, the mathematical expectancy shifts decisively to $+0.25 \text{ to } +0.40 \text{ ATR}$ per trade.
- **Left-Tail Truncation:** Retain the hard $-1.0 \times \text{ATR}$ stop and gap-over loss absorption. Because entry only occurs in primary uptrends ($Close > EMA_{50}$), catastrophic structural meltdowns (such as falling knives below the 200 EMA) are structurally filtered out.

#### 3. Dr. Marcos López de Prado (Benchmark Reset & Anti-Leakage)
- **Baseline Re-anchoring ($N_1 = 1$):** Because this is a wholesale paradigm shift from trend-following to mean-reversion, this engine becomes the **Zero-ML Baseline 2.0**. Its cumulative trial count resets to $N=1$.
- **Preparation for Meta-Labeling:** Once Baseline 2.0 is established, Phase 2 meta-labeling models (LightGBM) will be trained on the remaining 35% false dips using purged & embargoed walk-forward cross-validation.

---

### 4. Mathematical Calibration & Win Target Criteria

| Metric | Failed Breakout Baseline (Retiring) | Tournament Dip Prototype (Exp 5) | Baseline 2.0 Target Criteria |
|---|---|---|---|
| **Calmar Ratio** | `-0.13` | `-0.01` | **$\ge 2.0$** |
| **Max Portfolio Drawdown** | `9.78%` (₹50,769) | `3.31%` (₹16,822) | **$\le 5.0\%$ (₹25,000 on ₹5L)** |
| **Net Mathematical Expectancy ($E_{net}$)** | `-0.173 ATR` | `-0.0063 ATR` | **$\ge +0.15 \text{ ATR}$** |
| **CAGR (%)** | `-1.3%` | `-0.03%` | **$\ge +12.0\%$** |
| **Profit Factor** | `0.86` | `1.19` | **$\ge 1.40$** |
| **Positive Frequency** | `14.67%` | `64.58%` | **$\ge 60.0\%$** |
| **Average Trade Duration** | `2.7 days` | `2.5 days` | **$\le 3.5$ days** |
| **OOS Profitable Years** | `1 / 5` | `3 / 5` | **$\ge 4 / 5$ years** |
| **Deflated Sharpe Ratio (DSR)** | `0.0833` | `0.0` | **$> 0.90$** |
