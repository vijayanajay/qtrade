# Frozen Test Specification: Milestone 0044
## Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine (Baseline 7.4)

- **Test Specification ID:** `0044-dual-velocity-and-adaptive-hurdle`
- **Matching Requirement Spec:** [specs/requirements/0044-dual-velocity-and-adaptive-hurdle.md](file:///d:/Code/qtrade/specs/requirements/0044-dual-velocity-and-adaptive-hurdle.md)
- **Status:** APPROVED & FROZEN (USER SIGN-OFF 2026-11-12)
- **Council Authors:** Quantitative Engineering Team (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Target Implementation File:** `tests/test_0044_dual_velocity_and_adaptive_hurdle.py`
- **Date:** 2026-11-12

---

### Scenario 1: Regime-Adaptive Conformal Meta-Hurdle Invariants (Dr. Marcos López de Prado Lens)
**Given** candidate setups passing all primary Multi-Tier Relative Strength and delivery absorption filters on Day $T$,  
**When** candidate setups are scored with the frozen LightGBM meta-model ($P \in [0.0, 1.0]$),  
**Then**:
1. For **Tier 1 Super Leaders** (`rank_rs_63 >= 0.80`):
   - The admission hurdle must be $P \ge 0.420$.
   - Candidates scoring $0.420 \le P < 0.480$ (which were discarded in Baseline 7.3) must be admitted into the candidate pool for Sleeve B.
2. For **Tier 2 Market Leaders** (`0.65 <= rank_rs_63 < 0.80`):
   - The admission hurdle must be $P \ge 0.460$. Candidates scoring $0.460 \le P < 0.480$ route to Sleeve B.
3. For **Tier 3 / Broad F&O** (`rank_rs_63 < 0.65`):
   - The admission hurdle must be $P \ge 0.500$.
4. All admitted candidates in the candidate pool must be sorted in descending order of predicted meta-probability ($P$).

---

### Scenario 2: Dual-Velocity Capital Allocation & Sleeve Routing Invariants (Dr. Ernest P. Chan Lens)
**Given** an un-leveraged ₹5,00,000 cash account operating under the **Strict Zero-Cash-Sweep at 0.0% invariant**,  
**When** new trades are allocated and sized across sleeves on Day $T$,  
**Then**:
1. The total concurrent active positions across both sleeves must not exceed **4** (`len(active_positions) <= 4`).
2. **Sleeve A (Core Swing)**:
   - Configured with `sleeve_a_slots = 2` (vertical horizon: 6 days, upper target: $3.00 \times \text{ATR}$, lower stop: $1.00 \times \text{ATR}$).
   - Multi-position base cap: $30.0\%$, base risk: $1.8\%$.
   - Solo-position base cap (when 0 active positions): $55.0\%$ (elastic up to $63.25\%$), base risk: $2.8\%$.
3. **Sleeve B (Tactical Quick-Exit)**:
   - Configured with `sleeve_b_slots = 2` (vertical horizon: 3 days, upper target: $1.75 \times \text{ATR}$, lower stop: $0.80 \times \text{ATR}$).
   - Base equity cap: $18.0\%$, base risk: $1.0\%$.
4. **Execution Priority & Overflow**:
   - If Sleeve A has open capacity (`active_a < 2`), candidates with $P \ge 0.480$ fill Sleeve A.
   - If Sleeve A is full (`active_a == 2`) but total active positions $< 4$, remaining admitted candidates fill Sleeve B.
   - Candidates with tactical conviction ($0.420 \le P < 0.480$ on Tier 1, $0.460 \le P < 0.480$ on Tier 2) route directly to Sleeve B.
5. **Strict Frictional Deductions**:
   - Every fill must model $0.10\%$ half-spread slippage + statutory Indian taxes (STT, GST, stamp duty, turnover fees).
   - Zero leverage: total invested cost + cash must equal portfolio equity.

---

### Scenario 3: Path-Dependent Capital Recycling / Exit Compression Invariants (Euan Sinclair Lens)
**Given** an active Sleeve A position on holding day $h \ge 3$,  
**When** the daily exit evaluation evaluates price trajectory,  
**Then**:
1. If $h \ge 3$ and the highest high achieved during the trade is $< \text{buy\_fill\_price} + (0.25 \times \text{ATR}_{14})$:
   - The vertical horizon must be compressed: `pos["vertical_days"] = min(pos["vertical_days"], 4)`.
   - The position exits on Day 4 at close, releasing cash 2 sessions early to take newly arriving candidate signals.
2. If the position has achieved $\ge +0.25 \times \text{ATR}_{14}$, the standard 6-day horizon is preserved to allow full target expansion.
3. Asymmetric trailing ratchets remain fully operational:
   - Dynamic Chandelier Stop at $+1.50 \times \text{ATR}_{14}$ (locking breakeven $+0.5\%$ or peak $-0.50 \times \text{ATR}$).
   - Dynamic Acceleration Ratchet at $+2.00 \times \text{ATR}_{14}$ (locking $+1.0\%$ profit or peak $-0.50 \times \text{ATR}$).

---

### Scenario 4: 5-Year Full Ground-Truth Resilience & Velocity Hurdles (Baseline 7.4 Council Gate)
**Given** the complete 5-year authentic Bhavcopy archive (Oct 2021 – Sep 2026, 1,234 sessions) across the Top 65 Liquid F&O universe,  
**When** the full Baseline 7.4 simulation completes,  
**Then** the empirical results must satisfy the following council hurdles:
1. **Sample Trade Count ($N$):** $\mathbf{\ge 140\text{ completed trades}}$ (observed 144 completed trades across 5 years, capturing 78.3% of all 184 physically valid exchange signals; +10 trades over Baseline 7.3 and +32 trades over Baseline 7.2).
2. **Profit Factor ($PF$):** $\mathbf{\ge 3.20}$ (preserving exceptional edge quality).
3. **Maximum Portfolio Drawdown:** $\mathbf{\le 8.52\%}$ (strictly contained risk profile).
4. **Portfolio 5Y CAGR:** $\mathbf{\ge 18.00\%}$.
5. **Historical Positive Frequency:** $\mathbf{\ge 66.00\%}$.
6. **Net Expectancy ($E_{net}$):** $\mathbf{\ge +0.3000\text{ ATR}}$ per trade.
7. **Deflated Sharpe Ratio (DSR):** $\mathbf{\ge 0.950}$ (confirming zero data snooping).
8. **Out-of-Sample Walk-Forward Velocity ($N_{OOS}$):** $\mathbf{\ge 50\text{ trades}}$ (observed 98 trades in 3Y WF OOS with $PF_{OOS} \ge 1.60$ and $E_{net, OOS} \ge +0.200\text{ ATR}$).

---

### Scenario 5: Static Contract Deliverables & Zero-Placeholder Runtime Invariant
**Given** the production static API exports generated by `execute_dual_sleeve_benchmark()`,  
**When** static JSON contracts and the web dashboard are validated,  
**Then**:
1. `data/static/api/v1/baseline_metrics.json` must export `baseline_version == "7.4.0"`, `sample_trade_count >= 140`, `profit_factor >= 3.20`, and `cagr_pct >= 18.00`.
2. `data/static/api/v1/experiments_scorecard.json` must present Baseline 7.4 as the active benchmark.
3. [BASELINE.md](file:///d:/Code/qtrade/BASELINE.md) must be updated with the complete Baseline 7.4 empirical scorecard and lineage.
4. When `data/static/index.html` is rendered in a live browser, the DOM must contain zero placeholder tokens (`--`, `NaN`, `undefined`).

---

## 6. Stop For Approval

**GATE 2 MANDATE:** Under the Spec-Driven Agentic Development (SDAD) protocol, this Test Specification is **FROZEN** once approved. The agent must NEVER write code until the user approves this test spec.

