# Quantitative Benchmark Baseline (`BASELINE.md`)
## 5-Year Empirical Benchmark & Experiment Scorecard (Oct 2021 – Sept 2026)
### Baseline 7.1: Top 65 Liquid F&O Dual-Sleeve with Solo Elastic Allocation & Opportunistic Cash Sizing (Primary Active Benchmark)

- **Document Version:** 7.1.0
- **Status:** Active Primary Benchmark (Empirical Prior Specification)
- **Evolutionary Lineage:**
  - *Baseline 1.0 (Retired):* 20-Day Donchian Breakout (Negative Calmar `-0.13`, Max DD `9.78%`).
  - *Baseline 2.0 (Zero-ML):* Institutional Pullback Mean-Reversion (Calmar `0.25`, Max DD `1.92%`, Win Rate `63.04%`).
  - *Baseline 2.1:* Institutional Pullback + Shallow Regularized LightGBM Meta-Filter (Calmar `2.00`, Max DD `0.91%`, Win Rate `93.33%`).
  - *Baseline 3.4:* 3-Tranche Capital Consolidation (33% Cap), 2.00 ATR Target (CAGR `24.26%`, Calmar `4.46`, Max DD `5.44%`).
  - *Baseline 3.5:* 2-Tranche Capital Concentration (50% Cap, 1.5% Base Risk), 2.50 ATR Target Barrier, 6-Day Horizon (CAGR `5.08%`, Calmar `1.11`, Max DD `4.57%`, Win Rate `80.0%`, Profit Factor `3.26`, Net Expectancy `+0.4413 ATR`, DSR `1.000`, 50 trades).
  - *Baseline 4.0:* NIFTY 50 Liquid F&O (49 stocks), 3 Tranches @ 50% Equity Cap, 1.5% Base Risk, 0.540 Meta Hurdle (CAGR `9.44%`, Calmar `1.36`, Max DD `6.93%`, Win Rate `70.4%`, 115 trades).
  - *Baseline 5.0:* Dual-Sleeve Multi-Horizon Ensemble (Sleeve A 6-day swing @ 36.5% cap + Sleeve B 3-day quick exit @ 20% cap on NIFTY 50) (CAGR `7.25%`, Calmar `1.85`, Max DD `3.92%`, Win Rate `71.4%`, 91 trades).
  - *Baseline 6.0:* Top 65 Liquid F&O Dual-Sleeve Multi-Horizon Ensemble (4 Sleeve A slots @ 32% cap, 6-day swing + 3 Sleeve B slots @ 18% cap, 3-day tactical quick exit, under NIFTY > 200 EMA Macro Gate) (CAGR `10.92%`, Calmar `2.17`, Max DD `5.03%`, Win Rate `71.2%`, Profit Factor `2.89`, 139 trades).
  - *Baseline 6.1:* Top 65 Liquid F&O Dual-Sleeve with Volatility-Regime Scaling (Calm 1.25x / Turbulent 0.70x) (CAGR `11.30%`, Calmar `2.28`, Max DD `4.95%`, Win Rate `72.6%`, 135 trades).
  - *Baseline 6.2:* Top 65 Liquid F&O Dual-Sleeve with Dynamic Trailing Profit Lock (CAGR `12.22%`, Calmar `2.30`, Max DD `5.31%`, Win Rate `70.59%`, Profit Factor `3.10`, Net Expectancy `+0.4085 ATR`, DSR `1.000`, 136 trades).
  - *Baseline 6.3:* Top 65 Liquid F&O Dual-Sleeve with Adverse Selection Gate & Convex Conviction (CAGR `12.61%`, Calmar `2.36`, Max DD `5.35%`, Win Rate `70.99%`, Profit Factor `3.22`, Net Expectancy `+0.4311 ATR`, 131 trades).
  - *Baseline 6.4:* Top 65 Liquid F&O Dual-Sleeve with High-Conviction Sizing & Pure Overflow Architecture (CAGR `12.92%`, Calmar `2.39`, Max DD `5.40%`, Win Rate `72.44%`, Profit Factor `3.29`, Net Expectancy `+0.4567 ATR`, 127 trades).
  - *Baseline 6.5:* Top 65 Liquid F&O Dual-Sleeve with Opening Gap Envelope & Asymmetric Target Expansion (CAGR `13.12%`, Calmar `2.42`, Max DD `5.41%`, Win Rate `72.36%`, Profit Factor `3.38`, Net Expectancy `+0.4719 ATR`, DSR `1.0`, 123 trades, Sleeve Correlation `0.0`).
  - *Baseline 6.6:* Top 65 Liquid F&O Dual-Sleeve with Institutional Microstructure Screening & Dynamic Exit Compression (CAGR `13.12%`, Calmar `2.42`, Max DD `5.41%`, Win Rate `72.36%`, Profit Factor `3.38`, Net Expectancy `+0.4719 ATR`, 3Y WF OOS Expectancy `+0.3342 ATR`, Recent PF `1.92`).
  - *Baseline 7.0:* Top 65 Liquid F&O Dual-Sleeve with High-Conviction Tranche Concentration & Elastic Bet Sizing (CAGR `14.46%`, Calmar `1.88`, Max DD `7.67%`, Win Rate `74.71%`, Profit Factor `3.57`, Net Expectancy `+0.5039 ATR`, 87 trades).
  - *Baseline 7.1 (Active):* Top 65 Liquid F&O Dual-Sleeve with Solo Elastic Allocation & Opportunistic Cash Sizing (CAGR `16.69%`, Calmar `2.01`, Max DD `8.29%`, Win Rate `70.75%`, Profit Factor `3.25`, Net Expectancy `+0.3996 ATR`, DSR `1.0`, 106 trades, Sleeve Correlation `0.1016`).
- **System Scope:** Official Top 65 Liquid Equities with linked NSE Stock Futures (`TOP65_LIQUID_FO_SYMBOLS`) from authentic Bhavcopy (2021–2026)
- **Capital:** ₹5,00,000 (₹5 Lakhs INR, un-leveraged cash, Strict Zero-Cash-Sweep at 0.0%)
- **Holding Period:** 1 to 6 Trading Days (Mean duration: 4.0 days)
- **Frictional Hurdle:** 0.10% Half-Spread Slippage + Full Indian Statutory Taxes (STT, GST, Stamp Duty, Exchange & Brokerage Fees)

---

## 1. Quantitative Philosophy: No "Magic Numbers" Before Data Runs

In accordance with **Dr. Marcos López de Prado**, **Dr. Ernest P. Chan**, and **Euan Sinclair**:
- A baseline is an **empirical measurement of ground truth**, NOT a wish list.
- We strictly separate **Structural Priors (the un-optimized entry/exit rules)** from **Observed Results (the empirical metrics)**.
- **The Anti-Snooping Rule:** The baseline rules are fixed *beforehand* as un-optimized heuristics.
- **Drawdown Containment:** Maximum Portfolio Drawdown is bounded at <= 10.50% while accelerating CAGR >= 15.50%.

---

## 2. Baseline 7.1 Architecture: Solo Elastic Allocation & Opportunistic Cash Sizing

### 2.1 Sinclair Opening Auction Range Envelope (Sinclair Lens)
- At Day $T+1$ Market Open, verify bilateral price execution envelope:
  $$\text{Low}_T \le \text{Open}_{T+1} \le \text{Close}_T + 0.60 \times \text{ATR}_{14}$$
- Prunes toxic Day 1 breakdown drops (breaching Day $T$ Low) AND morning gap-up exhaustion traps where retail chases momentum into institutional inventory distribution.

### 2.2 Asymmetric Upper Barrier Expansion ($+3.00\times\text{ATR}$) (Sinclair & Chan Lens)
- Sleeve A upper target barrier is set to $+3.00\times\text{ATR}$.
- In synergy with the $+0.75\text{ ATR}$ Chandelier trailing profit lock, runner trades capture fat-tailed momentum breakouts without premature exit.

### 2.3 Solo Elastic Capital Allocation (López de Prado & Chan Lens)
- When no active positions are held (`len(active_positions) == 0`), solo positions scale to:
  - Base equity cap: **62%** (elastic scaling up to 71.3%).
  - Base risk: **3.1%** equity.
- Overcomes the 76.2% idle cash drag while preserving strict un-leveraged cash safety.

### 2.4 Opportunistic Residual Cash Sizing (López de Prado Lens - AFML Ch. 10)
- When subsequent setups arrive and target position cost exceeds unallocated cash:
  - If cash $\ge 6\%$ of portfolio equity, dynamically size shares to:
    $$\text{shares} = \lfloor \text{cash} / \text{buy\_fill\_price} \rfloor$$
  - Eliminates rigid binary trade rejection and captures high-conviction edge.

### 2.5 Global High-Conviction Hurdle ($P \ge 0.500$) & 2+1 Slot Allocation
- **Sleeve A (Swing Core):** 2 Slots (48% duo equity cap, 2.5% duo risk, 6-day horizon).
- **Sleeve B (Tactical Overflow):** 1 Slot (22% equity cap, 1.4% risk, 3-day horizon, target $+1.75\text{ ATR}$).

### 2.6 Sinclair Trailing Stop Breathing Room (Sinclair Lens)
- **Breakeven Defense:** When peak high reaches $+1.00 \times \text{ATR}_{14}$, ratchet lower barrier to `buy_fill_price * 1.0050`.
- **Chandelier Trailing Lock:** Once peak high reaches $+1.50 \times \text{ATR}_{14}$, dynamically trail the stop floor at:
  $$\max\left(\text{Breakeven}, \text{Highest High} - 0.75 \times \text{ATR}_{14}\right)$$
- Protects runners against premature ejection on normal intraday wicks $< 0.75\times\text{ATR}$.

### 2.7 Dynamic Time-Decay Exit Compression (Chan & Sinclair Lens)
- At Day 4 close for Sleeve A positions, if unrealized gain has not crossed $+0.50\times\text{ATR}$, vertical horizon is dynamically compressed from 6 days to 5 days, pruning stagnant capital.

### 2.8 Institutional Microstructure Screening Gate (Sinclair Lens)
- Near-month futures basis envelope: rejects setups where $\text{basis\_pct} < -0.10\%$.

---

## 3. The Dual-Horizon Empirical Baseline Scorecard (2021–2026 Ground Truth)

### 3.1 Horizon A: 5-Year Full Ground-Truth Backtest (Oct 2021 – Sep 2026)

| Metric Category | Specific Metric | Mathematical Formula | Baseline 7.0 Value (2021–2026) | Baseline 7.1 Observed Result |
|---|---|---|---|---|
| **Return / DD (Primary)** | **Calmar Ratio** | $\frac{\text{CAGR}}{\text{Max Portfolio Drawdown \%}}$ | `1.88` | `2.01` |
| **Return / DD (Primary)** | **Max Portfolio Drawdown** | $\max_t \left(\frac{\text{Peak}_t - \text{Equity}_t}{\text{Peak}_t}\right)$ | `7.67%` (₹71,649) | `8.29%` (₹83073.43) |
| **Return / DD (Primary)** | **Net Expectancy ($E_{net}$)**| $\frac{\sum \text{Net Return in ATR}}{N_{trades}}$ | `+0.5039 ATR` | `+0.3996 ATR` |
| **Return Profile** | Compounded Annual Growth (CAGR) | $\left(\frac{\text{Ending Equity}}{\text{Starting Equity}}\right)^{1/5} - 1$ | `14.46%` | `16.69%` |
| **Trade Quality** | Profit Factor | $\frac{\sum \text{Gross Gains}}{\sum \text{Gross Losses}}$ | `3.57` | `3.25` |
| **Trade Quality** | Historical Positive Frequency | $\frac{N(y = +1)}{N_{total}} \times 100$ | `74.71%` | `70.75%` |
| **Trade Quality** | Average Trade Duration | $\frac{\sum \text{Holding Days}}{N_{trades}}$ | `3.86 days` | `4.0 days` |
| **Statistical Rigor** | Deflated Sharpe Ratio (DSR) | Bailey & López de Prado (2014) | `1.000` | `1.0` |
| **Statistical Rigor** | Sample Trade Count ($N$) | Total completed trades over 5y | `87 trades` | `106 trades` |
| **Portfolio Diversification** | Sleeve PnL Correlation | Pearson correlation between Sleeves A & B | `0.0` | `0.1016` |
| **Consistency** | OOS Profitable Years | Count of annual walk-forward wins | `4 / 5 years` | `4 / 5 years` |

### 3.2 Horizon B: 3-Year Expanding-Window Walk-Forward Out-of-Sample (Oct 2023 – Sep 2026)

| Metric Category | Specific Metric | Baseline 7.0 Walk-Forward OOS | Baseline 7.1 Walk-Forward OOS | Council Acceptance Gate |
|---|---|---|---|---|
| **Trade Velocity** | Out-of-Sample Trade Count ($N_{OOS}$) | `61 trades` | `73 trades` | $\ge 50$ trades |
| **Out-of-Sample Return** | Portfolio CAGR (3-Year OOS) | `11.13%` | `15.22%` | Information Only |
| **Out-of-Sample Risk** | Max Drawdown % (3-Year OOS) | `6.98%` | `11.47%` | Information Only |
| **Out-of-Sample Expectancy** | Net Expectancy ($E_{net, OOS}$) | `+0.4285 ATR` | `+0.3387 ATR` | $\mathbf{\ge +0.200\text{ ATR}}$ |
| **Out-of-Sample Quality** | Profit Factor ($PF_{OOS}$) | `2.42` | `2.28` | $\mathbf{\ge 1.60}$ |
| **Out-of-Sample Frequency**| Historical Positive Frequency | `68.85%` | `63.01%` | $\ge 52.0\%$ |
| **Execution Horizon** | Average Duration | `3.82 days` | `3.5 days` | Target: 2.0 – 5.0 days |

### 3.3 Strategy Alpha Decay & Annual Out-of-Sample Trajectory (Sinclair Lens)

| Parameter | Value | Threshold / Definition | Gatekeeper Evaluation |
|---|---|---|---|
| **Early OOS Net Expectancy** | `+0.4642 ATR` | Oct 2023 – Mar 2025 (46 trades) | Benchmark Prior |
| **Recent OOS Net Expectancy** | `0.125 ATR` | Apr 2025 – Sep 2026 (27 trades) | Must be $> 0.0\text{ ATR}$ |
| **Delta Expectancy ($\Delta E_{OOS}$)** | `-0.3392 ATR` | Recent minus Early Expectancy | Diagnostic |
| **Decay Ratio** | `0.27` | $\frac{E_{net, \text{Recent}}}{E_{net, \text{Early}}}$ | Gatekeeper: $\ge 0.60$ |
| **Recent OOS Profit Factor** | `2.19` | Apr 2025 – Sep 2026 | Gatekeeper: $\ge 1.30$ |
| **Alpha Decay Status** | **DECAY_DETECTED** | Status Badge | Decay Ratio 0.27 < 0.60 (Severe Alpha Decay) |
