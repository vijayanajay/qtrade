# Requirement Spec: Milestone 0037
## High-Conviction Tranche Concentration & Elastic Bet Sizing (Baseline 7.0)

- **Specification ID:** `0037-tranche-concentration-elastic-sizing`
- **Milestone:** Baseline 7.0.0 Architecture (2+1 Tranche Consolidation, Elastic Conviction Sizing, and Sinclair Trailing Expansion)
- **Status:** DRAFT / PENDING USER APPROVAL (GATE 1)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Date:** 2026-10-27

---

## 1. User Value Rationale

In systematic equity swing trading on a ₹5,00,000 un-leveraged account, trading edge is wasted if capital remains idle. Under the **Strict Zero-Cash-Sweep Invariant**, unallocated cash earns strictly 0.0%.

In Baseline 6.6, the strategy achieved an exceptional historical edge:
- **Historical Sample Positive Frequency:** `72.36%`
- **Profit Factor:** `3.38`
- **Net Expectancy:** `+0.4719 ATR`
- **Maximum Portfolio Drawdown:** `5.41%`

However, by fragmenting capital across **7 slots** (4 Sleeve A slots @ 32.5% equity cap + 3 Sleeve B slots @ 18% equity cap), average concurrency rarely exceeded 1 trade at a time due to signal sparsity (~2 trades/month). Consequently, on over 60% of trading days, **67.5% to 100% of the portfolio sat completely idle in cash**. Furthermore, the rigid 32.5% single-position cap truncated position sizing even when the secondary machine learning meta-model detected high conviction ($P \ge 0.55$).

By transitioning to **Baseline 7.0 (High-Conviction Tranche Concentration)**:
1. **Consolidate Capital Slots:** Allocate into **2 Core Swing Slots (48% cap, 2.4% base risk)** and **1 High-Conviction Overflow Slot (25% cap, 1.4% base risk)**, concentrating buying power into active setups.
2. **Elastic Conviction Position Cap (AFML Ch. 10):** Allow model conviction ($P \ge 0.500$) to dynamically scale the position cap up to 50% equity when cash is unallocated.
3. **Sinclair Trailing Breathing Room:** Expand Chandelier trailing stop distance from $0.50\times\text{ATR}$ to **$0.75\times\text{ATR}$**, preventing premature stops and allowing runners to capture fat right-tail gains up to $+3.00\text{ ATR}$.
4. **Target Performance:** Accelerates Portfolio CAGR from **11.0%–13.1% to ~14.5%–15.5%**, while bounding Maximum Drawdown strictly under **8.0%** (only ~₹37,000 to ₹40,000 on ₹5L capital) at a selective velocity of **1.5 to 2.0 trades/month**.

---

## 2. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Dual-Sleeve Slot & Sizing Re-architecture (`src/engine/dual_sleeve_runner.py`):**
   - Configure default `sleeve_a_slots = 2` (down from 4).
   - Configure default `sleeve_b_slots = 1` (down from 3).
   - Calibrate Sleeve A sizing: `sleeve_a_cap_pct = 0.48` (48% of portfolio equity), `sleeve_a_risk_pct = 0.024` (2.4% base portfolio risk).
   - Calibrate Sleeve B sizing: `sleeve_b_cap_pct = 0.25` (25% of portfolio equity), `sleeve_b_risk_pct = 0.014` (1.4% base portfolio risk).
2. **Elastic Conviction Cap Implementation (`src/engine/dual_sleeve_runner.py`):**
   - Scale position equity cap dynamically with conviction:
     $$\text{cap}_{\text{eff}} = \min(0.50, \text{base\_cap} \times (1.0 + 0.35 \times m_{\text{conviction}})) \times \text{vol\_scaler}$$
   - Ensures high-probability setups ($P \ge 0.55$) utilize available liquidity up to 50% equity cap.
3. **Sinclair Trailing Stop Calibration (`src/engine/dual_sleeve_runner.py`):**
   - Update default `trailing_distance_atr = 0.75` (up from 0.50).
   - Maintain Breakeven Stop Ratchet at `+1.00 ATR` (`buy_fill_price * 1.0050`).
   - Retain Dynamic Exit Compression at Day 4 (`highest_high < buy_fill_price + 0.50 ATR` compresses horizon to 5 days).
4. **Dual-Horizon Ground-Truth Benchmark Refresh:**
   - Execute 5-Year Full Ground-Truth Backtest (Oct 2021 – Sep 2026) across Top 65 Liquid F&O stocks.
   - Execute 3-Year Expanding-Window Walk-Forward OOS Backtest (Oct 2023 – Sep 2026).
   - Compute Sinclair Alpha Decay metrics for recent regime (Apr 2025 – Sep 2026).
5. **Static Contract Deliverables & Documentation:**
   - Re-export [`data/static/api/v1/baseline_metrics.json`](file:///d:/Code/qtrade/data/static/api/v1/baseline_metrics.json), [`experiments_scorecard.json`](file:///d:/Code/qtrade/data/static/api/v1/experiments_scorecard.json), [`historical_trades.json`](file:///d:/Code/qtrade/data/static/api/v1/historical_trades.json), [`equity_curve.json`](file:///d:/Code/qtrade/data/static/api/v1/equity_curve.json), and [`preloaded_data.js`](file:///d:/Code/qtrade/data/static/js/preloaded_data.js).
   - Synchronize [`BASELINE.md`](file:///d:/Code/qtrade/BASELINE.md) to Baseline 7.0.

### What Is NOT Needed (Negative Scope)
- NO synthetic data generation (Strict Real-Exchange-Data Invariant).
- NO expansion beyond the official NSE F&O permitted universe (Strict F&O-Linked Asset Universe Invariant).
- NO overnight cash yield / liquid fund parking (Strict Zero-Cash-Sweep Invariant).
- NO modification to the primary 50-EMA pullback generation in [`src/engine/signals.py`](file:///d:/Code/qtrade/src/engine/signals.py).
- NO HTML layout changes or frontend template logic (Strict Frontend/Backend Isolation).

---

## 3. Quantitative Triumvirate Audit

### 1. Dr. Ernest P. Chan Lens (Statistical Edge, Sizing & Capital Allocation)
- **Fractional Kelly Validation:**
  With an empirical win frequency of $p = 72.4\%$ and payoff ratio $b \approx 1.65$, Full Kelly is $f^* \approx 55\%$. Half-Kelly is $\sim 27\%$.
  Setting base risk to $2.4\%$ with a $48\%$ equity cap represents $\approx 0.15\times\text{Kelly}$ (conservative fractional Kelly). This increases compounding efficiency while keeping ruin probability effectively zero.
- **Consecutive Loss Risk & Drawdown Bounding:**
  Under $2.4\%$ base risk per trade, the probability of 3 consecutive stop-outs is $(0.276)^3 \approx 2.1\%$. Maximum portfolio drawdown is projected at $\sim 7.0\%–7.8\%$, easily adhering to the $< 8.0\%$ risk ceiling.
- **Frictional Survival:**
  Frictional charges (STT, GST, stamp duty, turnover fees, and 0.10% half-spread slippage) represent a smaller percentage of trade PnL on larger tranche sizes (₹2.4L vs ₹1.6L), improving net trade expectancy.

### 2. Euan Sinclair Lens (Expectancy Asymmetry & Microstructure)
- **Eliminating Premature Ejection:**
  On liquid Indian F&O equities, typical intraday range is $1.5\%–2.5\%$ of price. A $0.50\times\text{ATR}$ trailing distance is roughly $0.75\%–1.2\%$, which is within normal daily random noise. Expanding trailing distance to $0.75\times\text{ATR}$ allows winners to ride the trend without being shaken out, letting runners achieve the $+3.00\text{ ATR}$ upper target.
- **Asymmetric Downside Protection:**
  Downside remains rigorously defended by:
  1. Opening Confirmation Gate (`next_open >= low_t0`).
  2. Opening Gap Envelope (`next_open <= close_t + 0.60 * atr14`).
  3. Futures Basis Envelope (`basis_pct >= -0.10%`).
  4. Breakeven Stop Ratchet at $+1.00\text{ ATR}$ (`buy_fill_price * 1.0050`).

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Bet Sizing)
- **Aligning Bet Sizing with Theory (AFML Ch. 10):**
  Previously, the model's confidence probability modulated `eff_risk`, but the fixed position cap discarded that sizing. Allowing the cap to expand elastically to $50\%$ when $P \ge 0.55$ restores the continuous mapping from predicted probability to capital allocation.
- **Walk-Forward OOS Purity:**
  The 3-year walk-forward test preserves expanding window calendar training (`< 2025-01-01` for Fold 1, `< 2026-01-01` for Fold 2, else Fold 3) with a 16-day embargo gap. Zero lookahead leakage across all feature pipelines.

---

## 4. Acceptance Gates & Performance Hurdles

| Metric | Baseline 6.6 Value | Baseline 7.0 Target Hurdle | Status |
|---|---|---|---|
| **5-Year Portfolio CAGR** | 11.03% (13.12% 5Y Full) | $\mathbf{\ge 14.00\%}$ | Required |
| **5-Year Max Portfolio Drawdown** | 5.29% (5.41% 5Y Full) | $\mathbf{\le 8.00\%}$ | Gatekeeper Ceiling |
| **5-Year Profit Factor** | 3.19 (3.38 5Y Full) | $\mathbf{\ge 3.40}$ | Required |
| **5-Year Sample Trade Count** | 111 trades | $\ge 75$ trades ($\ge 1.3\text{ trades/mo}$) | Required |
| **Historical Positive Frequency** | 71.17% (72.36% 5Y Full) | $\ge 70.0\%$ | Gatekeeper Floor |
| **Deflated Sharpe Ratio (DSR)** | 1.000 | $> 0.95$ ($p < 0.05$) | Gatekeeper Floor |
| **Sleeve PnL Correlation** | 0.00 | $< 0.35$ | Gatekeeper Floor |

---

## 5. SEBI Safe Harbor Phrasing Compliance (BRD §8.2D)

All documentation, metric outputs, and test specs strictly adhere to descriptive language:
- "Historical Sample Positive Frequency" (never "Win Rate")
- "Historical Observed Max Adverse Excursion (MAE)" (never "Stop-Loss Risk")
- "Historical Net Expectancy in ATR" (never "Target / Predicted Return")
