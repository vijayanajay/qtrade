# Frozen Test Specification: Milestone 0033
## High-Conviction Sizing & Pure Overflow Architecture (Baseline 6.4)

- **Test Spec ID:** `0033-high-conviction-overflow-architecture`
- **Milestone:** Baseline 6.4 Primary Benchmark
- **Council Author:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Date:** 2026-10-23
- **Status:** FROZEN ONCE APPROVED — CANNOT BE RELAXED (GATE 2)

---

### Scenario 1: Global High-Conviction Hurdle ($P \ge 0.500$) & Pure Overflow Invariant
- **Given** candidate pullback setups generated on Day $T$ close with meta-model probability $P$,
- **When** evaluated for position entry across both sleeves:
  - If $P < 0.500$, the setup MUST be pruned immediately. It must NEVER enter Sleeve A nor Sleeve B.
  - If $P \ge 0.500$ and Sleeve A has available capacity (`active_positions < 4`), the setup is allocated to `sleeve_a_swing` (Horizon $T=6$, Upper $+2.5\times\text{ATR}$, Lower $-1.0\times\text{ATR}$).
  - If $P \ge 0.500$ and Sleeve A is fully saturated (`active_positions == 4`), but Sleeve B has available capacity (`active_positions < 3`), the setup overflows to `sleeve_b_tactical` (Horizon $T=3$, Upper $+1.75\times\text{ATR}$, Lower $-0.80\times\text{ATR}$).
- **Then**:
  - The historical marginal hurdle of $0.480$ is strictly eliminated.
  - Zero trades exist in the completed trades history with $P < 0.500$.
  - Sleeve B acts solely as a high-conviction overflow buffer.

---

### Scenario 2: Calibrated Tranche Capital Sizing & Convex Conviction Invariant
- **Given** an approved candidate trade with meta-model probability $P \ge 0.500$, portfolio equity $E$, benchmark volatility scaler $V$, and stock $14$-day ATR:
- **When** sizing the position:
  - For `sleeve_a_swing`:
    - Base risk is $E \times 0.0165$.
    - Convex conviction scalar: $\text{conv\_scalar} = \text{clip}\left(\frac{P - 0.500}{0.100}, 0.0, 1.50\right)$.
    - Effective risk is $\text{eff\_risk} = E \times 0.0165 \times (1.0 + \text{conv\_scalar}) \times V$.
    - Stop distance is $1.00 \times \text{ATR}$.
    - Position cap is $E \times 0.325 \times V$.
    - Shares: $\min(\lfloor \text{eff\_risk} / \text{stop\_dist} \rfloor, \lfloor \text{cap} / \text{fill\_price} \rfloor)$.
  - For `sleeve_b_tactical`:
    - Base risk is $E \times 0.010 \times V$.
    - Stop distance is $0.80 \times \text{ATR}$.
    - Position cap is $E \times 0.180 \times V$.
    - Shares: $\min(\lfloor \text{eff\_risk} / \text{stop\_dist} \rfloor, \lfloor \text{cap} / \text{fill\_price} \rfloor)$.
- **Then**:
  - Maximum single-stock allocation for Sleeve A is bounded by $32.5\% \times V$ of portfolio equity.
  - Sizing is deterministic, risk-budgeted, and bounded by cash on hand.

---

### Scenario 3: 5-Year Empirical Ground-Truth Simulation (Baseline 6.4)
- **Given** the 5-year authentic Bhavcopy dataset across `TOP65_LIQUID_FO_SYMBOLS` (2021–2026),
- **When** simulated on a ₹5,00,000 cash account under the High-Conviction Overflow Architecture with Opening Confirmation Gate ($\text{Open} \ge \text{Low}_T$),
- **Then** the combined portfolio empirical metrics must satisfy:
  - **Portfolio CAGR:** $\ge 12.80\%$ (Target: $12.92\%$).
  - **Max Portfolio Drawdown:** $\le 5.45\%$ (Target: $5.40\%$).
  - **Calmar Ratio:** $\ge 2.37$ (Target: $2.39$).
  - **Net Expectancy ($E_{net}$):** $\ge +0.4500\text{ ATR}$ (Target: $+0.4567\text{ ATR}$).
  - **Profit Factor:** $\ge 3.25$ (Target: $3.29$).
  - **Historical Sample Positive Frequency (Win Rate):** $\ge 72.0\%$ (Target: $72.44\%$).
  - **Trade Velocity:** $\ge 125\text{ trades}$ over 5 years (Target: $127\text{ trades}$, $2.12$/month).
  - **Out-of-Sample Consistency:** 5 out of 5 profitable calendar years.
  - **Deflated Sharpe Ratio (DSR):** $\ge 0.95$ (Target: $1.000$).
  - **Zero-Cash-Sweep Compliance:** Strict $0.0\%$ yield on unallocated cash.

---

### Scenario 4: Daily Scanner & Paper Cockpit High-Conviction Overflow Guidance
- **Given** the daily scanner running on the latest session of the Top 65 liquid F&O universe,
- **When** candidate setups are identified for next-day execution,
- **Then**:
  - Only candidates with $P \ge 0.500$ are reported as eligible.
  - Candidates are sorted descending by $P$.
  - Sizing correctly applies the $32.5\%$ cap and $1.65\%$ base risk for Sleeve A.
  - The opening confirmation floor ($\text{Low}_T$) and dynamic trailing profit locks are enforced.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
- **Given** the production artifacts in `data/static/api/v1/` and `BASELINE.md`,
- **When** verified post-export,
- **Then**:
  - `baseline_metrics.json` reflects Baseline 6.4 with CAGR $\ge 12.80\%$ and Max DD $\le 5.45\%$.
  - `historical_trades.json` contains $\ge 125$ trades with non-null `total_count` and valid excursions.
  - `equity_curve.json` contains $\ge 1000$ points with non-null `point_count`.
  - Zero presence of `NaN`, `undefined`, or `--` across all static JSON and preloaded JS files.

---

### Frozen Eval Rule & Stop for Approval
Once approved by the user, this test specification is **FROZEN**. Under no circumstances may thresholds be relaxed or weakened during implementation.

**STOP: Please approve this Test Specification to proceed to Gate 3 (Ponytail TDD Implementation).**
