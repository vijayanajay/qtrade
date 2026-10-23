# Frozen Test Specification: Milestone 0031
## Dynamic Trailing Profit Lock & Chandelier Ratchet (Baseline 6.2)

- **Test Spec ID:** `0031-dynamic-trailing-profit-lock`
- **Milestone:** Baseline 6.2 Active Primary Benchmark
- **Council Author:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Date:** 2026-10-23
- **Status:** FROZEN ONCE APPROVED — CANNOT BE RELAXED (GATE 2)

---

### Scenario 1: Two-Stage Trailing Profit Lock Invariants & Zero Lookahead
- **Given** an open position in the simulation entered at `buy_fill_price` with daily `high_p`, `low_p`, `close_p`, and `atr14`:
- **When** evaluating the stop ratchet on Day $t$:
  - If $\text{Highest High} < \text{buy\_fill\_price} + (1.00 \times \text{atr14})$, the lower barrier remains the initial stop ($\text{buy\_fill\_price} - 1.00 \times \text{atr14}$ for Sleeve A, $-0.80 \times \text{atr14}$ for Sleeve B).
  - If $\text{buy\_fill\_price} + (1.00 \times \text{atr14}) \le \text{Highest High} < \text{buy\_fill\_price} + (1.50 \times \text{atr14})$:
    - The lower barrier is ratcheted to at least $\text{buy\_fill\_price} \times 1.0050$ (Breakeven + 0.5% profit).
  - If $\text{Highest High} \ge \text{buy\_fill\_price} + (1.50 \times \text{atr14})$:
    - A dynamic trailing profit floor is armed at $\text{Highest High} - (0.50 \times \text{atr14})$.
    - The lower barrier must equal $\max(\text{buy\_fill\_price} \times 1.0050, \text{Highest High} - (0.50 \times \text{atr14}))$.
- **Then**:
  - The lower barrier must be strictly monotonic non-decreasing ($\text{barrier}_{t} \ge \text{barrier}_{t-1}$).
  - Tracking of `highest_high` depends strictly on historical prices up to Day $t$ with zero forward leakage.

---

### Scenario 2: Frictional Execution & Sinclair Excursion Realization
- **Given** trades exiting via the trailing profit floor, upper target barrier, or vertical time expiry:
- **When** the exit fill price is computed:
  - If `low_p <= lower_barrier`, exit fill is settled at `lower_barrier * (1 - slippage_pct)`.
  - If `open_p < lower_barrier` on Day 2+, exit fill is settled at `open_p * (1 - slippage_pct)` (gap stop).
  - Frictional deduction must account for full Indian statutory charges (STT, GST, stamp duty, exchange turnover charges, SEBI fees).
- **Then**:
  - Trades stopped out at or above the trailing floor must record a positive net PnL after all slippage and statutory taxes.
  - The observed Net Expectancy across all closed trades must exceed $+0.400\text{ ATR}$.

---

### Scenario 3: 5-Year Empirical Simulation & Performance Targets (Baseline 6.2)
- **Given** the 5-year authentic Bhavcopy dataset across `TOP65_LIQUID_FO_SYMBOLS` (2021–2026),
- **When** simulated through the Dual-Sleeve Multi-Horizon engine with Dynamic Trailing Profit Lock on ₹5,00,000 cash,
- **Then** the combined portfolio empirical metrics must satisfy:
  - **Portfolio CAGR:** $\ge 12.00\%$ (Empirically $12.57\%$).
  - **Max Portfolio Drawdown:** $\le 5.50\%$ (Empirically $5.34\%$, ₹42,056).
  - **Calmar Ratio:** $\ge 2.25$ (Empirically $2.36$).
  - **Profit Factor:** $\ge 3.10$ (Empirically $3.23$).
  - **Net Expectancy:** $\ge +0.400\text{ ATR}$ (Empirically $+0.447\text{ ATR}$).
  - **Historical Sample Positive Frequency:** $\ge 70.0\%$ (Empirically $72.0\%$).
  - **Trade Velocity:** $\ge 125\text{ trades}$ over 5 years (Empirically 132 trades, $2.20$/month).
  - **Deflated Sharpe Ratio (DSR):** $\ge 0.95$ (Empirically $1.000$).
  - **Zero-Cash-Sweep Compliance:** Strict $0.0\%$ yield on unallocated cash.

---

### Scenario 4: Daily Scanner & Paper Cockpit Trailing Stop Guidance
- **Given** the daily scanner running on the latest session of the Top 65 liquid F&O universe,
- **When** candidate Tier 1A / Tier 1B setups are identified,
- **Then**:
  - The trade guidance string explicitly specifies both the initial stop and the two-stage profit defense rules:
    `"Lock breakeven at +1.00 ATR; arm trailing stop (Highest High - 0.50 ATR) at +1.50 ATR."`
  - Active positions in `papertrade_status.json` track `highest_high` and compute current trailing stop floor.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
- **Given** the production artifacts in `data/static/api/v1/` and `BASELINE.md`,
- **When** verified post-export,
- **Then**:
  - `baseline_metrics.json` reflects Baseline 6.2 with CAGR $\ge 12.00\%$ and Max DD $\le 5.50\%$.
  - `historical_trades.json` contains $\ge 125$ trades with non-null `total_count` and valid excursions.
  - `equity_curve.json` contains $\ge 1000$ points with non-null `point_count`.
  - Zero presence of `NaN`, `undefined`, or `--` across all static JSON and preloaded JS files.

---

### Frozen Eval Rule & Stop for Approval
Once approved by the user, this test specification is **FROZEN**. Under no circumstances may thresholds be relaxed or weakened during implementation.

**STOP: Please approve this Test Specification to proceed to Gate 3 (Ponytail TDD Implementation).**
