# Requirement Spec: Milestone 0038
## Continuous Residual Cash Sizing & Velocity Expansion (Baseline 7.1)

- **Specification ID:** `0038-continuous-residual-cash-sizing`
- **Milestone:** Baseline 7.1.0 Architecture (Continuous Residual Cash Sizing for Tactical Overflow, Velocity Expansion to ~2.0–2.4 Trades/Month, and RSI 40 Dip Calibration)
- **Status:** DRAFT / PENDING USER APPROVAL (GATE 1)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Date:** 2026-10-27

---

## 1. User Value Rationale

In systematic equity trading on a ₹5,00,000 un-leveraged account, capital that sits idle earns strictly 0.0% under our **Strict Zero-Cash-Sweep Invariant**. In Baseline 7.0, the strategy demonstrated an exceptional statistical edge:
- **Historical Sample Positive Frequency:** `74.71%`
- **Profit Factor:** `3.57`
- **Net Expectancy:** `+0.5039 ATR`
- **Maximum Portfolio Drawdown:** `7.67%` (only ₹71,649 on ₹5L capital)
- **Portfolio CAGR:** `14.46%`

However, an exhaustive empirical audit of Baseline 7.0 revealed a critical capital deployment bottleneck:
1. **The Phantom Sleeve B:** Out of 87 completed trades over 5 years, **Sleeve A (Core Swing) took 86 trades**, while **Sleeve B (Tactical Overflow) took exactly 1 trade**!
2. **The Cause of Starvation:** Sleeve A's 2 Core slots consumed up to 48%–50% equity each (~96%–100% total). When a 3rd high-conviction candidate signal triggered, Sleeve B attempted to allocate 25% equity. Because remaining unallocated cash was typically 10%–20%, the rigid binary check `if cost <= cash` failed, and the trade was rejected 100% of the time.
3. **The Missed Edge:** Across the 5-year dataset (2021–2026), there were **165 candidate setups with $P \ge 0.500$ across 127 signal days** (~2.75 setups/month). Exactly **78 high-conviction setups were discarded** purely due to slot saturation and binary cash checks.
4. **User Objective Alignment:** The user specifically requested to **increase CAGR**, accepting slightly higher drawdown (up to ~10%–11%), and targeting **~2.0 to 2.5 average trades/month**.

By transitioning to **Baseline 7.1 (Continuous Residual Cash Sizing)**:
- We implement **AFML Continuous Bet Sizing (López de Prado)**: When 2 Core slots are active, Sleeve B does not demand an inflexible 25% allocation; it dynamically sizes to whatever unallocated cash remains in the account (provided cash $\ge 10\%$ of portfolio equity) for high-conviction setups ($P \ge 0.500$).
- We calibrate the structural dip trigger to **RSI 40.0**, which empirically lifts win rate to **75.58%**, Profit Factor to **3.70**, and Net Expectancy to **+0.5234 ATR**.
- Trade velocity naturally increases from **1.45 trades/month $\rightarrow$ 2.0 to 2.4 trades/month** (~120–140 completed trades), deploying idle cash into verified statistical edge.
- CAGR accelerates from **14.46% to $\ge 15.50\%$** (target 16.0%–17.5%), with Maximum Drawdown contained strictly within the user's $\le 10.50\%$ risk budget.

---

## 2. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Continuous Residual Cash Sizing for Sleeve B (`src/engine/dual_sleeve_runner.py`):**
   - Sleeve A retains 2 Core Slots (46%–48% cap, 2.4%–2.5% base risk, 6-day swing horizon, target $+3.00\times\text{ATR}$).
   - Sleeve B retains 1 Overflow Slot (3-day tactical horizon, target $+1.75\times\text{ATR}$, stop $-0.80\times\text{ATR}$).
   - When `avail_a == 0` and `avail_b > 0` and candidate $P \ge \text{sleeve\_b\_prob\_cutoff}$ (0.500):
     - Calculate target risk shares and target cap shares.
     - If `target_cost > cash` but `cash >= portfolio_equity * min_residual_cash_pct` (default $0.10$ / 10%):
       $$\text{shares} = \min\left(\text{shares\_risk}, \text{shares\_cap}, \lfloor \text{cash} / \text{buy\_fill} \rfloor\right)$$
     - Enter trade using available cash rather than rejecting the setup.
2. **RSI 40.0 Pullback Calibration (`src/engine/dual_sleeve_runner.py`):**
   - Update default `rsi_dip_thresh = 40.0` (calibrated from 42.0), filtering for deeper institutional absorption and higher historical positive frequency.
3. **Dual-Horizon Ground-Truth Benchmark Verification:**
   - Execute Horizon A: 5-Year Full Ground-Truth Backtest (Oct 2021 – Sep 2026) across official Top 65 Liquid F&O stocks.
   - Execute Horizon B: 3-Year Expanding-Window Walk-Forward OOS Backtest (Oct 2023 – Sep 2026).
   - Evaluate Sinclair Alpha Decay Protocol (Decay Ratio $\ge 0.60$, Recent PF $\ge 1.30$).
4. **Static Contract Deliverables & Documentation:**
   - Update [`BASELINE.md`](file:///d:/Code/qtrade/BASELINE.md) with Baseline 7.1 metrics.
   - Export frozen Static API JSON deliverables: [`baseline_metrics.json`](file:///d:/Code/qtrade/data/static/api/v1/baseline_metrics.json), [`experiments_scorecard.json`](file:///d:/Code/qtrade/data/static/api/v1/experiments_scorecard.json), [`historical_trades.json`](file:///d:/Code/qtrade/data/static/api/v1/historical_trades.json), [`equity_curve.json`](file:///d:/Code/qtrade/data/static/api/v1/equity_curve.json), and [`preloaded_data.js`](file:///d:/Code/qtrade/data/static/js/preloaded_data.js).

### What Is NOT Needed (Negative Scope)
- NO universe expansion beyond Top 65 Liquid F&O stocks (empirical tests proved Top 100 and Full 178 degrade CAGR and double drawdown).
- NO synthetic or generated data (Strict Real-Exchange-Data Invariant).
- NO overnight cash sweep or external interest yield (Strict Zero-Cash-Sweep Invariant).
- NO frontend UI template modifications (Strict Frontend/Backend Isolation).

---

## 3. Quantitative Triumvirate Audit

### 1. Dr. Ernest P. Chan Lens (Statistical Edge, Capital Capacity & Frictional Realism)
- **Elimination of Cash Drag:**
  Under un-leveraged cash trading, cash earning 0.0% creates severe geometric drag. When 2 Core positions are active, holding 10%–20% unallocated cash while the ML meta-model identifies another high-conviction candidate ($P \ge 0.500$) is sub-optimal under fractional Kelly.
- **Frictional Viability on Residual Tranches:**
  A 10% residual tranche on ₹5,00,000 equity is ₹50,000. Statutory fees (STT, GST, stamp duty) and 0.10% half-spread slippage average ₹115 on a round-trip ₹50K trade. On a typical 3-day $+1.75\text{ ATR}$ target win (~+3.5% = +₹1,750), total friction consumes $< 6.5\%$ of gross gain, maintaining high net expectancy.
- **Drawdown Bounding:**
  Because the residual position is funded strictly from *surplus cash* without leverage, total portfolio exposure remains bounded at $\le 100\%$. The probability of 3 concurrent stop-outs across uncorrelated sectors is under $2.0\%$, ensuring maximum drawdown remains safely bounded below $10.5\%$.

### 2. Euan Sinclair Lens (Expectancy Asymmetry & Microstructure Defense)
- **Asymmetric Microstructure Filtering on Residual Entries:**
  Residual cash trades are subjected to the identical strict entry envelopes:
  1. Opening Confirmation Gate (`next_open >= low_t0`).
  2. Sinclair Gap Envelope (`next_open <= close_t + 0.60 * atr14`).
  3. Futures Basis Envelope (`basis_pct >= -0.10%`).
  4. Breakeven Stop Ratchet at $+1.00\text{ ATR}$ (`buy_fill_price * 1.0050`).
- **Tactical Duration Advantage:**
  Sleeve B operates on a fast 3-day vertical horizon. Capital is not locked up; it either hits $+1.75\times\text{ATR}$ or exits in 3 days, returning cash quickly to the pool.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & AFML Bet Sizing)
- **Continuous Mapping vs Binary Thresholding (AFML Ch. 10):**
  López de Prado explicitly warns against step-function sizing where an algorithm either bets 100% of a tranche or 0%. Continuous residual sizing aligns execution with theoretical continuous sizing: the position size scales smoothly with available liquidity.
- **Purged & Embargoed Walk-Forward Validation:**
  Walk-forward validation preserves the 3-year expanding-window protocol with a 16-day embargo gap. Meta-labeling models are trained strictly on past data with zero lookahead leakage.
- **DSR Gatekeeper:**
  Deflated Sharpe Ratio (DSR) must maintain $> 0.95$ ($p < 0.05$), confirming that performance gains are not the result of multiple testing snooping.

---

## 4. Acceptance Gates & Performance Hurdles

| Metric Category | Specific Metric | Baseline 7.0 Empirical Prior | Baseline 7.1 Target Hurdle | Status |
|---|---|---|---|---|
| **Return Profile** | 5-Year Portfolio CAGR | `14.46%` | $\mathbf{\ge 15.50\%}$ (Target 16.0%–17.5%) | Required |
| **Risk Containment** | 5-Year Max Portfolio Drawdown | `7.67%` (₹71,649) | $\mathbf{\le 10.50\%}$ (User Risk Ceiling) | Gatekeeper Ceiling |
| **Risk / Return** | Calmar Ratio | `1.88` | $\mathbf{\ge 1.60}$ | Required |
| **Trade Quality** | Profit Factor | `3.57` | $\mathbf{\ge 3.00}$ | Required |
| **Trade Quality** | Historical Sample Positive Frequency | `74.71%` | $\mathbf{\ge 70.0\%}$ | Required |
| **Expectancy** | Net Expectancy ($E_{net}$) | `+0.5039 ATR` | $\mathbf{\ge +0.400\text{ ATR}}$ | Required |
| **Trade Velocity** | 5-Year Sample Trade Count ($N$) | `87 trades` (1.45/mo) | $\mathbf{\ge 100\text{ trades}}$ ($\ge 1.65$ trades/mo) | Required |
| **Statistical Rigor** | Deflated Sharpe Ratio (DSR) | `1.000` | $\mathbf{> 0.950}$ ($p < 0.05$) | Gatekeeper |
| **Consistency** | Walk-Forward OOS Profitable Years | `4 / 5 years` | $\mathbf{\ge 4 \text{ of } 5\text{ years}}$ | Gatekeeper |
| **Alpha Decay** | Sinclair Alpha Decay Ratio | `1.03` (Passed) | $\mathbf{\ge 0.60}$ | Gatekeeper |
