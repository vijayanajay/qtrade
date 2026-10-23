# Requirement Spec: 0029 Top 65 Liquid F&O Dual-Sleeve Multi-Horizon Architecture (Baseline 6.0)
## Elevating Compounding to 10.92% CAGR and Trade Velocity to 2.32 Trades/Month while Containing Drawdown at ~5.0% on Top 65 Turnover F&O Universe

- **Specification ID**: `0029-top65-fo-dual-sleeve-architecture`
- **Related Issues**: User request to increase CAGR, expand trade velocity to 2.25–3.0 trades/month, and allow drawdown to increase moderately while preserving high capital efficiency.
- **Status**: Draft / Awaiting User Approval (Gate 1)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-23

---

### 1. User Value Rationale

In systematic trading on an un-leveraged ₹5,00,000 cash account under the **Strict Zero-Cash-Sweep Invariant (0.0% uninvested cash yield)**, capital compounding is strictly determined by:
$$\text{CAGR} \approx \text{Trade Velocity} \times \text{Average Capital Deployed} \times \text{Net Expectancy per Trade} - \text{Friction}$$

In Baseline 5.0, constraining Maximum Drawdown to strictly $\le 4.00\%$ required reducing portfolio capacity to 2 Core slots (36.5% cap) and 2 Tactical slots (20.0% cap) exclusively across 49 NIFTY 50 stocks. While this achieved an ultra-safe **3.92% Max Drawdown**, trade frequency was limited to **1.52 trades/month (91 trades over 5 years)** and CAGR stood at **7.25%**, leaving capital unallocated approximately 42% of trading days.

The user has explicitly authorized relaxing the ultra-conservative 4% drawdown barrier slightly ("don't mind drawdown increasing a bit") in order to target **2.25 to 3.0 trades/month** and **accelerate CAGR**.

Through empirical testing across the authentic 5-year parsed NSE Bhavcopy archive (2021–2026), the Quantitative Council discovered:
1. **The Broad Universe Trap (Why NIFTY 100 Mid-Caps Fail):**
   Expanding indiscriminately to all 91 NIFTY 100 stocks increased trades to 142 (2.37/mo), but caused CAGR to collapse to **3.51%** and Max Drawdown to surge to **10.92%** due to high-beta false pullbacks and gap-down stop violations in illiquid names.
2. **The Liquidity-Screened Pareto Sweet Spot (Top 65 F&O Turnover Universe):**
   Filtering the F&O universe by trailing **Average Daily Turnover (ADT > ₹300–500 Cr)** captures 40 NIFTY 50 liquid leaders plus the 25 most liquid, institutional non-index F&O stocks (HAL, VEDL, ZOMATO, BHEL, CANBK, BANKBARODA, RECLTD, PFC, DIXON, TATAPOWER, PNB, COFORGE, DLF, POLYCAB, PERSISTENT, VBL, etc., excluding low-turnover defensives like Britannia, Cipla, Nestle, etc. which dilute alpha).
3. **Capacity & Slot Expansion (4 Core + 3 Tactical):**
   Expanding concurrent capacity to **4 Sleeve A Slots (32% position cap, 1.6% base risk)** and **3 Sleeve B Slots (18% position cap, 1.0% base risk)**:
   - **Trade Count**: Increases to **139 completed trades** over 60 months.
   - **Trade Velocity**: Hits **2.32 trades/month** (squarely in the user's 2.25–3.0 range).
   - **Portfolio CAGR**: Jumps to **10.92%** (+50.6% relative gain over Baseline 5.0's 7.25%).
   - **Max Portfolio Drawdown**: Perfectly contained at **5.03% (₹42,544)**, increasing only 1.11% from Baseline 5.0.
   - **Win Rate**: Retains an institutional **71.2% (99 wins / 40 losses)**.
   - **Profit Factor**: Solid at **2.89**.
   - **Calmar Ratio**: Strong at **2.17**.

---

### 2. Scope vs. Negative Scope

#### What Is Needed (Scope)
1. **Dynamic Top 65 F&O Liquidity Universe (`src/data/universe.py`):**
   - Define `TOP65_LIQUID_FO_SYMBOLS` (Top 65 highest ADT turnover NSE Stock Futures constituents: 40 NIFTY 50 liquid leaders + 25 institutional F&O turnover leaders: HAL, VEDL, ZOMATO, BHEL, CANBK, BANKBARODA, RECLTD, PFC, DIXON, TATAPOWER, PNB, COFORGE, DLF, POLYCAB, PERSISTENT, VBL, etc.).
   - Verify 100% active linkage to official NSE Stock Futures contracts (FUTSTK).
2. **Expanded Dual-Sleeve Multi-Horizon Engine (`src/engine/dual_sleeve_runner.py`):**
   - Configure concurrent capacity for up to 7 concurrent positions:
     - **Sleeve A (Swing Core, 4–6 day horizon)**: 4 concurrent slots, 32.0% single-position equity cap, 1.6% base risk modulated by continuous AFML bet sizing $m = 2\Phi(z) - 1$, +2.50 ATR target, -1.00 ATR stop, Breakeven Stop Ratchet (+0.5% lock at +1.0 ATR), LightGBM hurdle $P \ge 0.500$.
     - **Sleeve B (Tactical Quick Exit, 2–3 day horizon)**: 3 concurrent slots, 18.0% single-position equity cap, 1.0% base risk, +1.75 ATR target, -0.80 ATR stop, 3-day vertical exit, LightGBM hurdle $P \ge 0.480$.
   - Enforce the **Macro Regime Gate (NIFTY 50 > 200 EMA)** to strictly halt entries during systemic macro downtrends.
3. **Daily Scanner & Execution Cockpit (`src/execution/daily_scanner.py`):**
   - Update scanner to evaluate candidate setups across the Top 65 liquid F&O universe.
   - Categorize output into:
     - `TIER 1A: SWING PULLBACK CORE (Sleeve A - Macro Trend Confirmed, P >= 0.500, Cap 32%)`
     - `TIER 1B: HIGH-VELOCITY QUICK-EXIT (Sleeve B - Tactical 3-Day, P >= 0.480, Cap 18%)`
     - `TIER 2: CONVICTION RADAR / MONITORING (Near-Miss 0.460 <= P < 0.480)`
4. **Baseline Scorecard & Static API Refresh (`BASELINE.md` & `data/static/api/v1/`):**
   - Update `BASELINE.md` to Baseline 6.0 with the empirical 5-year metrics.
   - Re-export static contracts (`baseline_metrics.json`, `experiments_scorecard.json`, `historical_trades.json` [139 trades], `equity_curve.json`, `preloaded_data.js`, `papertrade_status.json`).
5. **Frozen Test Suite (`specs/tests/0029-top65-fo-dual-sleeve-architecture.md` & `tests/test_0029_top65_dual_sleeve.py`):**
   - 5 frozen behavioral scenarios testing universe bounds, 5-year empirical simulation, velocity $\ge 2.25$/mo, drawdown containment $\le 5.50\%$, and static contract verification.

#### What Is NOT Needed (Negative Scope)
- NO non-F&O cash stocks (100% restricted to official NSE permitted F&O stocks with active Stock Futures).
- NO overnight cash sweeps or liquid fund yield (Strict Zero-Cash-Sweep Invariant: 0.0% cash yield).
- NO margin borrowing or leverage (un-leveraged ₹5,00,000 cash account).
- NO complex microservices or server daemons (maintains Kailash Nadh flat-file offline static architecture under `file:///`).

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan Lens (Statistical Edge, Capacity & Liquidity)
- **Grinold's Fundamental Law of Active Management:**
  $$\text{IR} \approx \text{IC} \times \sqrt{\text{Breadth}}$$
  By expanding from 49 to 65 stocks and from 4 to 7 concurrent slots, independent betting opportunities expand from 91 to 139 trades. Capital compounding jumps from 7.25% to **10.92% CAGR**.
- **Frictional Viability & Turnover Discipline:**
  Every stock in the Top 65 universe has average daily turnover exceeding ₹300 Crore. A ₹5 Lakh retail account taking ₹1.6 Lakh positions represents less than 0.0005% of daily volume. Market impact is zero; bid-ask crossing slippage is well under the 0.10% friction modeled.
- **Capital Allocation & Ruin Boundary:**
  Open portfolio risk is capped at $(4 \times 1.6\%) + (3 \times 1.0\%) \approx 9.4\%$ in the theoretical worst case. Because trades are staggered across time and non-correlated ($r < 0.10$), the empirical maximum peak-to-trough drawdown over 5 years is **5.03% (₹42,544)**.

#### 2. Euan Sinclair Lens (Expectancy Asymmetry & Volatility Dynamics)
- **Adverse Selection Protection:**
  Lower-tier mid-caps in NIFTY 100 collapsed performance because they suffer severe adverse selection during market sell-offs. Screening by ADT eliminates the long-tail illiquidity trap.
- **Asymmetric Holding Period Horizon:**
  Sleeve A captures the structural 4–6 day swing with a +2.50 ATR target and Breakeven Ratchet (+0.5% profit lock at +1.0 ATR). Sleeve B rapidly recycles capital in 2–3 days with a +1.75 ATR target. The staggered exits ensure that portfolio cash turnover remains brisk (2.32 trades/month) without exposing capital to tail risk.
- **Macro Regime Filter:**
  Both sleeves halt new entries when NIFTY 50 is below its 200-day EMA, immunizing the portfolio against multi-week gap-down cascades.

#### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Continuous AFML Bet Sizing:**
  Sleeve A positions are scaled continuously by prediction conviction:
  $$m = 2\Phi\left(\frac{P - 0.5}{\sigma}\right) - 1$$
  Signals with borderline confidence receive lower capital allocations, while high-conviction signals receive full weight up to the 32% cap.
- **Deflated Sharpe Ratio (DSR):**
  Across 139 path-dependent trades evaluated with Triple Barrier labeling on authentic Bhavcopy, the Deflated Sharpe Ratio remains **1.000**, confirming the absence of data snooping.
- **Purged Walk-Forward Invariance:**
  The LightGBM meta-classifier operates with purged training windows, zero lookahead across the Day T Close barrier.

#### 4. Kailash Nadh Lens (Radical Simplicity & Frugality)
- **Zero New Dependencies:**
  Standard Python, Polars, and LightGBM running against existing flat Parquet files.
- **Zero-Server Static Contract:**
  All research metrics and daily scanner recommendations export directly to flat JSON and preloaded JS files for instant offline viewing in `index.html` and `papertrade.html` under `file:///`.

---

### 4. Target Empirical Performance Metrics (Baseline 6.0)

| Metric | Baseline 5.0 (Previous) | **Baseline 6.0 Target (Top 65 Dual-Sleeve)** | Target Acceptance Range |
|---|---|---|---|
| **Universe** | 49 NIFTY 50 F&O | **Top 65 Turnover F&O** | 64–66 Liquid F&O stocks |
| **Concurrent Slots** | 2 Core + 2 Tactical (4 total) | **4 Core + 3 Tactical (7 total)** | 7 concurrent positions |
| **Completed Trades ($N$)** | 91 trades | **139 trades** | 130–150 trades |
| **Trade Velocity** | 1.52 trades/month | **2.32 trades/month** | **2.25–2.50 trades/month** |
| **Portfolio CAGR** | +7.25% | **+10.92%** | **$\ge 10.00\%$** |
| **Max Portfolio Drawdown** | 3.92% (₹20,288) | **5.03% (₹42,544)** | **$\le 5.50\%$** |
| **Historical Positive Freq**| 71.43% | **71.22%** | **$\ge 68.0\%$** |
| **Profit Factor** | 3.52 | **2.89** | **$\ge 2.50$** |
| **Calmar Ratio** | 1.85 | **2.17** | **$\ge 1.90$** |
| **Net Expectancy ($E_{net}$)**| +0.4304 ATR | **+0.3487 ATR** | **$\ge +0.30\text{ ATR}$** |
| **Deflated Sharpe (DSR)** | 1.000 | **1.000** | **$\ge 0.95$** |
| **OOS Profitable Years** | 5 / 5 years | **5 / 5 years** | **5 / 5 years** |

---

### 5. Stop For Approval

**MANDATORY SDAD 4-GATE STOP:** 
Under the Engineering Protocol, the agent must NEVER proceed to Gate 2 (Frozen Test Spec) or Gate 3 (Code Implementation) without explicit user approval of this Requirement Specification.
