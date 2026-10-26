# Frozen Test Specification: Milestone 0038
## Continuous Residual Cash Sizing & Velocity Expansion (Baseline 7.1)

- **Test Specification ID:** `0038-continuous-residual-cash-sizing`
- **Matching Requirement Spec:** [specs/requirements/0038-continuous-residual-cash-sizing.md](file:///d:/Code/qtrade/specs/requirements/0038-continuous-residual-cash-sizing.md)
- **Status:** DRAFT / PENDING USER APPROVAL (GATE 2 - FROZEN ON APPROVAL)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Implementation File:** `tests/test_0038_continuous_residual_cash_sizing.py`
- **Date:** 2026-10-27

---

### Scenario 1: Continuous Residual Cash Sizing Invariants (Dr. Marcos López de Prado Lens)
**Given** the authentic 5-year Bhavcopy dataset for the official Top 65 Liquid F&O Universe (`data/parquet/fo_daily_bars/`),  
**When** 2 Sleeve A swing positions are actively occupied (`avail_a == 0`, `avail_b == 1`) and a 3rd candidate setup triggers with $P \ge 0.500$,  
**Then**:
1. If unallocated cash is $\ge 10.0\%$ of current portfolio equity (`cash >= portfolio_equity * 0.10`), Sleeve B must not reject the setup; it must dynamically size shares to:
   $$\text{shares} = \min\left(\text{shares\_risk}, \text{shares\_cap}, \lfloor \text{cash} / \text{buy\_fill\_price} \rfloor\right)$$
2. If unallocated cash is $< 10.0\%$ of portfolio equity, Sleeve B must decline the entry to prevent micro-ticket frictional inefficiency.
3. Total concurrent active positions across both sleeves must **never exceed 3**.
4. Total deployed position cost plus unallocated cash must strictly equal total portfolio equity (strictly zero leverage, zero cash-sweep).
5. Over the 5-year simulation, Sleeve B completed trades must be **$\ge 1$ trade** (confirming active tactical overflow execution under residual cash sizing).

---

### Scenario 2: RSI 40.0 Pullback Calibration Invariants (Dr. Ernest P. Chan Lens)
**Given** daily bars of the Top 65 Liquid F&O stock universe,  
**When** candidate pullback signals are evaluated on Day $T$ close with `rsi_dip_thresh = 40.0`,  
**Then**:
1. Non-leading equities (`rank_rs_63 < 0.65`) must satisfy $\text{RSI}_3 \le 40.0$ (or Close < Lower Bollinger Band) in addition to Close < SMA20 and Delivery Ratio > 1.10.
2. Market leaders (`rank_rs_63 >= 0.65`) retain the dual-tier milder dip allowance ($\text{RSI}_3 \le 42.0$).
3. All candidates must continue to enforce the Sinclair bilateral entry envelope at Day $T+1$ open:
   $$\text{Low}_T \le \text{Open}_{T+1} \le \text{Close}_T + 0.60 \times \text{ATR}_{14}$$
   and futures near-month basis $\ge -0.10\%$.

---

### Scenario 3: Tactical Overflow Exit & Horizon Invariants (Euan Sinclair Lens)
**Given** an active Sleeve B position funded via residual cash sizing,  
**When** daily price evolution is evaluated across subsequent trading sessions,  
**Then**:
1. The vertical time expiry horizon must be strictly **3 trading days** (`vertical_days == 3`).
2. The upper profit barrier is set to $\text{buy\_fill\_price} + 1.75 \times \text{ATR}_{14}$.
3. The initial stop loss barrier is set to $\text{buy\_fill\_price} - 0.80 \times \text{ATR}_{14}$.
4. If the intraday high reaches $+1.00\times\text{ATR}_{14}$, the stop barrier must immediately ratchet to $\text{buy\_fill\_price} \times 1.0050$ (Breakeven Stop Ratchet).

---

### Scenario 4: 5-Year Full Ground-Truth Resilience & Velocity Hurdles (Horizon A)
**Given** the complete 5-year authentic Bhavcopy dataset (Oct 2021 – Sep 2026, 1,234 trading sessions),  
**When** the full Baseline 7.1 benchmark simulation completes,  
**Then** the empirical results must satisfy the following council hurdles:
1. **Portfolio CAGR:** $\mathbf{\ge 15.50\%}$ (confirming meaningful CAGR acceleration over Baseline 7.0's 14.46%).
2. **Maximum Portfolio Drawdown:** $\mathbf{\le 10.50\%}$ (bounded strictly within user's explicit risk ceiling).
3. **Calmar Ratio:** $\mathbf{\ge 1.60}$.
4. **Profit Factor:** $\mathbf{\ge 3.00}$.
5. **Historical Sample Positive Frequency:** $\mathbf{\ge 70.00\%}$.
6. **Sample Trade Count ($N$):** $\mathbf{\ge 100\text{ trades}}$ ($\ge 1.65\text{ trades/month}$ over 60 months, expanding velocity toward user's target while preserving high win rate).
7. **Deflated Sharpe Ratio (DSR):** $\mathbf{> 0.950}$ (confirming statistical rigor / anti-snooping).
8. **Sleeve PnL Correlation:** $\mathbf{< 0.35}$ (confirming Sleeve A and Sleeve B remain orthogonal).

---

### Scenario 5: Dual-Horizon Walk-Forward OOS & Production Static API Contract (Horizon B)
**Given** the 3-Year Expanding-Window Walk-Forward out-of-sample protocol (Oct 2023 – Sep 2026, Folds 1–3, 16-day embargo),  
**When** out-of-sample evaluation completes and exports static API artifacts,  
**Then**:
1. **3-Year Walk-Forward OOS Profit Factor:** $\ge 1.60$ (canonical acceptance gate).
2. **Recent OOS Net Expectancy (Apr 2025 – Sep 2026):** $> 0.000\text{ ATR}$ (reversing recent alpha decay).
3. **Recent OOS Profit Factor:** $\ge 1.35$.
4. **Static Contract Deliverables:**
   - [`data/static/api/v1/baseline_metrics.json`](file:///d:/Code/qtrade/data/static/api/v1/baseline_metrics.json) has `baseline_version == "7.1.0"`.
   - [`data/static/api/v1/experiments_scorecard.json`](file:///d:/Code/qtrade/data/static/api/v1/experiments_scorecard.json) has valid non-null metrics for `baseline` and `walk_forward_baseline`.
   - [`data/static/api/v1/historical_trades.json`](file:///d:/Code/qtrade/data/static/api/v1/historical_trades.json) has `total_count >= 100`.
   - [`data/static/api/v1/equity_curve.json`](file:///d:/Code/qtrade/data/static/api/v1/equity_curve.json) has `point_count >= 1200`.
   - Zero placeholder tokens (`--`, `NaN`, `undefined`) across static preloaded assets.
   - 100% adherence to BRD §8.2D SEBI safe harbor phrasing.
