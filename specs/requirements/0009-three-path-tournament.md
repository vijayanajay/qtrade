# Requirement Spec: 0009 Three-Path Empirical Strategy Tournament
## Experiments 4, 5, and 6: Extended Horizon, Mean-Reversion Dip, and Breadth Expansion

### 1. User Value & Problem Statement
The Phase 1 Zero-ML baseline (20-day high breakout + delivery + OI with a 3-day holding horizon) produced an empirical Calmar ratio of `-0.13`, CAGR of `-1.3%`, positive frequency of `14.67%`, and Net Expectancy of `-0.173 ATR` after full Indian statutory taxes and 0.10% half-spread slippage. Retail breakout chasing on liquid NSE equities proved non-viable under real frictional constraints.

Rather than subjectively picking a fix, this tournament runs 3 distinct hypotheses across the identical 5-year empirical dataset (Oct 2021 – Sep 2026, 37,816 daily bars across Top 29 NSE equities) under identical capital allocation (₹5,00,000 capital, ₹1,00,000 tranches, max 5 positions) and friction modeling:
1. **Experiment 4 (`exp4_extended_breakout`):** Extended 7-day swing holding horizon with wider $+3.0 \times \text{ATR}$ upper barrier and $-1.5 \times \text{ATR}$ lower barrier.
2. **Experiment 5 (`exp5_institutional_pullback`):** Institutional mean-reversion dip buying in strong primary uptrends ($Close > 50\text{d EMA}$, $RSI_3 < 35$, delivery $> 1.5\times$ 20d SMA) targeting 20-day SMA or $+1.5 \times \text{ATR}$.
3. **Experiment 6 (`exp6_regime_breadth`):** Market Breadth expansion filter: breakout trades permitted only when $> 60\%$ of constituents are above their 50-day EMA.

The winner is determined purely by empirical numbers penalized for multiple testing trials via the Deflated Sharpe Ratio (DSR).

---

### 2. Scope vs. Negative Scope

#### In Scope:
- Implement signal generation and barrier logic for:
  - `generate_extended_breakout_signals`: 20d breakout, $+3.0 \times \text{ATR} / -1.5 \times \text{ATR}$, 7-day horizon.
  - `generate_pullback_signals`: Trend ($Close > 50\text{d EMA}$), Oversold ($RSI_3 < 35$), Institutional Accumulation ($\text{Delivery} > 1.5\times SMA_{20}$), exit at 20d SMA or $+1.5 \times \text{ATR}$, stop $-1.0 \times \text{ATR}$, 5-day horizon.
  - `generate_breadth_signals`: Standard baseline entry gated by universe market breadth ($> 60\%$ above 50 EMA).
- Integrate all 3 experiments into `src/engine/benchmark_runner.py` with cumulative trial counts:
  - Exp 4: $N_5 = 5$
  - Exp 5: $N_6 = 6$
  - Exp 6: $N_7 = 7$
- Compute full metrics for each: Calmar, Max Drawdown %, CAGR %, Profit Factor, Net Expectancy (ATR), DSR, Sinclair Excursion ($MFE / MAE$).
- Auto-export to `data/static/api/v1/experiments_scorecard.json` and `data/static/js/preloaded_data.js` so the dashboard displays all 7 variations.

#### Negative Scope:
- No machine learning hyperparameter tuning or black-box neural networks (adhering to Kailash Nadh simplicity and rule transparency).
- No manual overrides or post-hoc trade filtering.
- No modifications to the frozen test suite or past experiment records.

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan (Frictional Viability & Economic Rationale)
- **Friction Audit:** All 3 paths undergo full Indian statutory friction: STT (0.10%), Stamp Duty (0.015%), Exchange Turnover (0.00345%), SEBI Fees (0.0001%), GST (18%), and 0.10% entry/exit half-spread slippage.
- **Economic Logic:**
  - Exp 4 tests if the edge was trapped by a 3-day time guillotine.
  - Exp 5 tests institutional liquidity absorption: mutual funds and institutional desks accumulate liquid blue-chips on dips to value/support, not on breakouts into retail hype.
  - Exp 6 tests institutional tide: breakout momentum requires broad liquidity tailwinds.

#### 2. Euan Sinclair (Expectancy Asymmetry & Excursion Dynamics)
- **Excursion Monitoring:** For Exp 5 (Mean Reversion), inspect $MFE / MAE$. Mean reversion often exhibits high win rate with negative skewness (picking nickels in front of steamrollers). The hard ATR stop ($-1.0 \times \text{ATR}$) and max 5-day horizon bound the left tail to prevent open-ended drawdown.
- **Expectancy Criterion:** Winning system must achieve positive net mathematical expectancy ($E_{net} > 0.0 \text{ ATR}$) after all friction.

#### 3. Dr. Marcos López de Prado (Multiple Testing & DSR Rigor)
- **Cumulative Trial Count Penalization:**
  - Raw Sharpe must be deflated by Bailey & López de Prado (2014) DSR formula using cumulative trial count $N=7$.
  - Any strategy yielding positive CAGR but $DSR < 0.50$ is flagged as potential data snooping.

---

### 4. Mathematical Specifications & Decision Rule

An experiment is awarded the **WIN / ADOPT** status if and only if:
1. $\Delta \text{Calmar Ratio} \ge +20\%$ vs Baseline (currently $-0.13$).
2. $\text{Max Portfolio Drawdown} \le 9.78\%$.
3. $\text{Net Expectancy } E_{net} > +0.05 \text{ ATR}$.
4. $\text{Deflated Sharpe Ratio (DSR)} > 0.50$ with $N=7$.
5. $\text{Sinclair Excursion Ratio } (MFE / MAE) \ge 1.0$.

Otherwise, the experiment is marked `REJECT`.
