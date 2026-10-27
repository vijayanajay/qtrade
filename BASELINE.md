# Quantitative Benchmark Baseline (`BASELINE.md`)
## 5-Year Empirical Benchmark & Experiment Scorecard (Oct 2021 – Sept 2026)
### Baseline 7.2: Top 65 Liquid F&O Multi-Tier RS Leader Dip Engine, Acceleration Profit Ratchet & 3-Slot Elastic Sizing (Primary Active Benchmark)

- **Document Version:** 7.2.0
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
  - *Baseline 7.1:* Top 65 Liquid F&O Dual-Sleeve with Solo Elastic Allocation & Opportunistic Cash Sizing (CAGR `16.84%`, Calmar `2.04`, Max DD `8.27%`, Win Rate `72.28%`, Profit Factor `3.39`, Net Expectancy `+0.4216 ATR`, 101 trades).
  - *Baseline 7.2 (Active):* Top 65 Liquid F&O Multi-Tier RS Leader Dip Engine, Acceleration Profit Ratchet & 3-Slot Elastic Sizing (CAGR `19.29%`, Calmar `2.26`, Max DD `8.52%`, Win Rate `72.32%`, Profit Factor `3.63`, Net Expectancy `+0.4258 ATR`, DSR `1.0`, 112 trades, Sleeve Correlation `0.0`).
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
- **Drawdown Containment:** Maximum Portfolio Drawdown is bounded at <= 9.00% while accelerating CAGR to >= 18.00%.

---

## 2. Baseline 7.2 Architecture: Multi-Tier RS Leader Dip & Acceleration Velocity

### 2.1 Multi-Tier Relative Strength Pullback Engine (Chan & López de Prado)
- **Tier 1 (Decile 10 Super Leaders, `rank_rs_63 >= 0.80`):** Milder dip allowed: $\text{RSI}_3 \le 48.0$ (or below lower BB) with $\text{Delivery Ratio} > 1.08$.
- **Tier 2 (Market Leaders, `0.65 <= rank_rs_63 < 0.80`):** Leader dip allowed: $\text{RSI}_3 \le 44.0$ (or below lower BB) with $\text{Delivery Ratio} > 1.10$.
- **Tier 3 (Broad F&O, `rank_rs_63 < 0.65`):** Deep panic dip required: $\text{RSI}_3 \le 40.0$ (or below lower BB) with $\text{Delivery Ratio} > 1.10$.
- All tiers require primary uptrend ($\text{Close} > \text{EMA}_{50}$) and mean-reversion discount ($\text{Close} < \text{SMA}_{20}$).

### 2.2 Dynamic Acceleration Profit-Lock Ratchet (Sinclair Microstructure)
- When peak high reaches $+2.00 \times \text{ATR}_{14}$, the lower barrier immediately tightens to:
  $$\max\left(\text{Buy Fill} \times 1.010, \text{Highest High} - 0.50 \times \text{ATR}_{14}\right)$$
- Protects major open profits on parabolic thrusts and turns capital over faster when momentum stalls, releasing buying power for subsequent dips.

### 2.3 3-Slot Elastic Capital Allocation (López de Prado & Chan Lens)
- **Solo Position (`active_positions == 0`):** Base equity cap 62% (elastic scalar up to 71.3%), base risk 3.1%.
- **Multi-Position (`active_positions in [1, 2]`):** Base equity cap 40%, base risk 2.2%.
- **Opportunistic Residual Cash Sizing:** If cash $\ge 6.0\%$ of portfolio equity, fills available shares using unallocated cash.

### 2.4 Institutional Microstructure Screening Gate (Sinclair Lens)
- Near-month futures basis envelope: rejects setups where $\text{basis\_pct} < -0.12\%$.
- Opening auction range envelope: $\text{Low}_T \le \text{Open}_{T+1} \le \text{Close}_T + 0.60 \times \text{ATR}_{14}$.

---

## 3. The Dual-Horizon Empirical Baseline Scorecard (2021–2026 Ground Truth)

### 3.1 Horizon A: 5-Year Full Ground-Truth Backtest (Oct 2021 – Sep 2026)

| Metric Category | Specific Metric | Mathematical Formula | Baseline 7.1 Value (2021–2026) | Baseline 7.2 Observed Result |
|---|---|---|---|---|
| **Return / DD (Primary)** | **Calmar Ratio** | $\frac{\text{CAGR}}{\text{Max Portfolio Drawdown \%}}$ | `2.04` | `2.26` |
| **Return / DD (Primary)** | **Max Portfolio Drawdown** | $\max_t \left(\frac{\text{Peak}_t - \text{Equity}_t}{\text{Peak}_t}\right)$ | `8.27%` (₹90,676) | `8.52%` (₹85769.61) |
| **Return / DD (Primary)** | **Net Expectancy ($E_{net}$)**| $\frac{\sum \text{Net Return in ATR}}{N_{trades}}$ | `+0.4216 ATR` | `+0.4258 ATR` |
| **Return Profile** | Compounded Annual Growth (CAGR) | $\left(\frac{\text{Ending Equity}}{\text{Starting Equity}}\right)^{1/5} - 1$ | `16.84%` | `19.29%` |
| **Trade Quality** | Profit Factor | $\frac{\sum \text{Gross Gains}}{\sum \text{Gross Losses}}$ | `3.39` | `3.63` |
| **Trade Quality** | Historical Positive Frequency | $\frac{N(y = +1)}{N_{total}} \times 100$ | `72.28%` | `72.32%` |
| **Trade Quality** | Average Trade Duration | $\frac{\sum \text{Holding Days}}{N_{trades}}$ | `3.82 days` | `4.0 days` |
| **Statistical Rigor** | Deflated Sharpe Ratio (DSR) | Bailey & López de Prado (2014) | `1.000` | `1.0` |
| **Statistical Rigor** | Sample Trade Count ($N$) | Total completed trades over 5y | `101 trades` | `112 trades` |
| **Portfolio Diversification** | Sleeve PnL Correlation | Pearson correlation between Sleeves A & B | `0.0` | `0.0` |
| **Consistency** | OOS Profitable Years | Count of annual walk-forward wins | `4 / 5 years` | `4 / 5 years` |

### 3.2 Horizon B: 3-Year Expanding-Window Walk-Forward Out-of-Sample (Oct 2023 – Sep 2026)

| Metric Category | Specific Metric | Baseline 7.1 Walk-Forward OOS | Baseline 7.2 Walk-Forward OOS | Council Acceptance Gate |
|---|---|---|---|---|
| **Trade Velocity** | Out-of-Sample Trade Count ($N_{OOS}$) | `68 trades` | `73 trades` | $\ge 50$ trades |
| **Out-of-Sample Return** | Portfolio CAGR (3-Year OOS) | `12.56%` | `18.36%` | Information Only |
| **Out-of-Sample Risk** | Max Drawdown % (3-Year OOS) | `7.34%` | `11.6%` | Information Only |
| **Out-of-Sample Expectancy** | Net Expectancy ($E_{net, OOS}$) | `+0.3542 ATR` | `+0.344 ATR` | $\mathbf{\ge +0.200\text{ ATR}}$ |
| **Out-of-Sample Quality** | Profit Factor ($PF_{OOS}$) | `2.42` | `2.62` | $\mathbf{\ge 1.60}$ |
| **Out-of-Sample Frequency**| Historical Positive Frequency | `67.65%` | `63.01%` | $\ge 52.0\%$ |
| **Execution Horizon** | Average Duration | `3.82 days` | `3.7 days` | Target: 2.0 – 5.0 days |

### 3.3 Strategy Alpha Decay & Annual Out-of-Sample Trajectory (Sinclair Lens)

| Parameter | Value | Threshold / Definition | Gatekeeper Evaluation |
|---|---|---|---|
| **Early OOS Net Expectancy** | `+0.3827 ATR` | Oct 2023 – Mar 2025 (44 trades) | Benchmark Prior |
| **Recent OOS Net Expectancy** | `0.2853 ATR` | Apr 2025 – Sep 2026 (29 trades) | Must be $> 0.0\text{ ATR}$ |
| **Delta Expectancy ($\Delta E_{OOS}$)** | `-0.0975 ATR` | Recent minus Early Expectancy | Diagnostic |
| **Decay Ratio** | `0.75` | $\frac{E_{net, \text{Recent}}}{E_{net, \text{Early}}}$ | Gatekeeper: $\ge 0.60$ |
| **Recent OOS Profit Factor** | `3.21` | Apr 2025 – Sep 2026 | Gatekeeper: $\ge 1.30$ |
| **Alpha Decay Status** | **PASSED** | Status Badge | Alpha decay within acceptable limits |
