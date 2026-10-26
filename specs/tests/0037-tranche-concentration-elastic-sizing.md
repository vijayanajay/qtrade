# Frozen Test Specification: Milestone 0037
## High-Conviction Tranche Concentration & Elastic Bet Sizing (Baseline 7.0)

- **Test Specification ID:** `0037-tranche-concentration-elastic-sizing`
- **Matching Requirement Spec:** [specs/requirements/0037-tranche-concentration-elastic-sizing.md](file:///d:/Code/qtrade/specs/requirements/0037-tranche-concentration-elastic-sizing.md)
- **Status:** DRAFT / PENDING USER APPROVAL (GATE 2 - FROZEN ON APPROVAL)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Implementation File:** `tests/test_0037_tranche_concentration_elastic_sizing.py`
- **Date:** 2026-10-27

---

### Scenario 1: Tranche Consolidation & Slot Allocation Invariants (Dr. Ernest P. Chan Lens)
**Given** the authentic 5-year Bhavcopy dataset for the official Top 65 Liquid F&O Universe (`data/parquet/fo_daily_bars/`),  
**When** the portfolio simulation executes Baseline 7.0 with consolidated parameters (`sleeve_a_slots = 2`, `sleeve_b_slots = 1`, `sleeve_a_cap_pct = 0.48`, `sleeve_a_risk_pct = 0.024`, `sleeve_b_cap_pct = 0.25`, `sleeve_b_risk_pct = 0.014`),  
**Then**:
1. Active concurrent Sleeve A positions must **never exceed 2** on any trading day throughout the 5-year period.
2. Active concurrent Sleeve B positions must **never exceed 1** on any trading day.
3. Total active portfolio positions must **never exceed 3**.
4. Initial position cost for any single trade must not exceed `0.50 * portfolio_equity * vol_scaler` (bounding single-stock commitment strictly under 50% equity).
5. Unallocated cash must strictly earn 0.0% interest (Zero-Cash-Sweep Invariant).

---

### Scenario 2: Elastic Conviction Bet Sizing Invariants (Dr. Marcos López de Prado Lens)
**Given** candidate 50-EMA pullback setups scored by the shallow regularized LightGBM meta-model,  
**When** position sizing is computed via `compute_convex_conviction_scalar(prob)`,  
**Then**:
1. For setups with $P < 0.500$, effective conviction scalar must be `0.0`.
2. For high-conviction setups ($P \ge 0.550$), the effective position cap must scale elastically above the base 48% up to the 50.0% ceiling:
   $$\text{cap}_{\text{eff}} = \min\left(0.50, 0.48 \times (1.0 + 0.35 \times m_{\text{conviction}})\right) \times \text{vol\_scaler}$$
3. Position shares allocated must verify $\text{shares} \le \frac{\text{portfolio\_equity} \times \text{cap}_{\text{eff}}}{\text{buy\_fill\_price}}$, ensuring conviction directly increases capital deployment without leverage breaches.

---

### Scenario 3: Sinclair Trailing Stop Breathing Room Invariants (Euan Sinclair Lens)
**Given** an active Sleeve A swing position where peak high reaches or exceeds $+1.50\times\text{ATR}_{14}$ above entry fill,  
**When** dynamic profit defense evaluates each subsequent trading day,  
**Then**:
1. The Chandelier trailing stop floor must be placed at:
   $$\text{stop\_floor} = \max\left(\text{buy\_fill\_price} \times 1.0050, \text{highest\_high} - 0.75 \times \text{ATR}_{14}\right)$$
2. A temporary adverse price fluctuation of $0.60\times\text{ATR}$ below the peak high must **not** trigger an exit (eliminating premature ejection).
3. If the position has not achieved $\ge +0.50\times\text{ATR}$ by Day 4 close, dynamic exit compression must activate, setting the vertical exit horizon to 5 days.

---

### Scenario 4: 5-Year Full Ground-Truth Resilience & CAGR Acceleration (Horizon A)
**Given** the complete 5-year authentic Bhavcopy dataset (Oct 2021 – Sep 2026, 1,234 trading sessions),  
**When** the full Baseline 7.0 benchmark simulation completes,  
**Then** the empirical results must satisfy the following council hurdles:
1. **Portfolio CAGR:** $\mathbf{\ge 14.00\%}$ (confirming meaningful CAGR acceleration over Baseline 6.6's 11.0%–13.1%).
2. **Maximum Portfolio Drawdown:** $\mathbf{\le 8.00\%}$ (₹40,000 ceiling on ₹5L capital, preserving low-drawdown profile).
3. **Profit Factor:** $\mathbf{\ge 3.40}$ (verifying trade quality remains top-tier).
4. **Historical Sample Positive Frequency:** $\mathbf{\ge 70.00\%}$ (confirming high statistical edge).
5. **Sample Trade Count ($N$):** $\mathbf{\ge 75\text{ trades}}$ ($\ge 1.25\text{ trades/month}$ over 60 months).
6. **Deflated Sharpe Ratio (DSR):** $\mathbf{> 0.950}$ (confirming zero data snooping / p-hacking).
7. **Sleeve PnL Correlation:** $\mathbf{< 0.35}$ (confirming Sleeve A and Sleeve B remain orthogonal).

---

### Scenario 5: Dual-Horizon Walk-Forward OOS & Production Static API Contract (Horizon B)
**Given** the 3-Year Expanding-Window Walk-Forward out-of-sample protocol (Oct 2023 – Sep 2026, Folds 1–3, 16-day embargo),  
**When** out-of-sample evaluation completes and exports static API artifacts,  
**Then**:
1. **3-Year Walk-Forward OOS Profit Factor:** $\ge 1.60$ (canonical acceptance gate).
2. **Recent OOS Net Expectancy (Apr 2025 – Sep 2026):** $> 0.000\text{ ATR}$ (reversing recent alpha decay).
3. **Recent OOS Profit Factor:** $\ge 1.35$.
4. **Static Contract Deliverables:**
   - [`data/static/api/v1/baseline_metrics.json`](file:///d:/Code/qtrade/data/static/api/v1/baseline_metrics.json) has `baseline_version == "7.0.0"`.
   - [`data/static/api/v1/experiments_scorecard.json`](file:///d:/Code/qtrade/data/static/api/v1/experiments_scorecard.json) has valid non-null metrics for `baseline` and `walk_forward_baseline`.
   - [`data/static/api/v1/historical_trades.json`](file:///d:/Code/qtrade/data/static/api/v1/historical_trades.json) has `total_count >= 75`.
   - [`data/static/api/v1/equity_curve.json`](file:///d:/Code/qtrade/data/static/api/v1/equity_curve.json) has `point_count >= 1200`.
   - Zero placeholder tokens (`--`, `NaN`, `undefined`) across static preloaded assets.
   - 100% adherence to BRD §8.2D SEBI safe harbor phrasing.
