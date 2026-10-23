# Frozen Test Specification: Milestone 0032
## Adverse Selection Confirmation Gate & Convex Meta-Conviction Sizing (Baseline 6.3)

- **Test Spec ID:** `0032-adverse-selection-convex-conviction`
- **Milestone:** Baseline 6.3 Active Primary Benchmark
- **Council Author:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Date:** 2026-10-23
- **Status:** FROZEN ONCE APPROVED — CANNOT BE RELAXED (GATE 2)

---

### Scenario 1: Opening Confirmation Gate Invariants & Zero Lookahead (Chan Lens)
- **Given** a pullback setup generated on Day $T$ Close for symbol $S$ with recorded Day $T$ Low (`low_t0`),
- **When** evaluating next-session Day $T+1$ order execution:
  - If $\text{Open}_{T+1} < \text{Low}_T$, the setup MUST be pruned immediately. No trade is placed, and zero cash is deducted.
  - If $\text{Open}_{T+1} \ge \text{Low}_T$, the setup proceeds to convex sizing and fill execution at $\text{Open}_{T+1} \times (1 + \text{slippage\_pct})$.
- **Then**:
  - `low_t0` is strictly retrieved from the historical bar on Day $T$ close.
  - Order filtering relies solely on $\text{Open}_{T+1}$ with zero lookahead into Day $T+1$ High, Low, or Close.
  - Toxic Day 1 breakdown trades are completely eliminated before position entry.

---

### Scenario 2: Convex Meta-Conviction Bet Sizing Invariants (López de Prado Lens)
- **Given** candidate signals with LightGBM meta-model probability $P \ge 0.500$:
- **When** computing the convex conviction scalar:
  - $\text{conv\_scalar} = \text{clip}\left(\frac{P - 0.500}{0.100}, 0.0, 1.50\right)$.
  - For $P = 0.500$: $\text{conv\_scalar} = 0.00$ ($1.00\times$ base risk).
  - For $P = 0.550$: $\text{conv\_scalar} = 0.50$ ($1.50\times$ base risk).
  - For $P = 0.600$: $\text{conv\_scalar} = 1.00$ ($2.00\times$ base risk).
  - For $P \ge 0.650$: $\text{conv\_scalar} = 1.50$ (capped at $2.50\times$ base risk).
- **Then**:
  - Effective risk is $\text{portfolio\_equity} \times \text{risk\_pct} \times (1.0 + \text{conv\_scalar}) \times \text{vol\_scaler}$.
  - Position size is strictly constrained by the single-stock capital cap ($\text{portfolio\_equity} \times 0.32 \times \text{vol\_scaler}$) and available cash.
  - Position sizing is convex and monotonically non-decreasing in model probability $P$.

---

### Scenario 3: 5-Year Empirical Simulation & Performance Targets (Baseline 6.3)
- **Given** the 5-year authentic Bhavcopy dataset across `TOP65_LIQUID_FO_SYMBOLS` (2021–2026),
- **When** simulated through the Dual-Sleeve Multi-Horizon engine with Opening Confirmation Gate and Convex Conviction Sizing on ₹5,00,000 cash,
- **Then** the combined portfolio empirical metrics must satisfy:
  - **Portfolio CAGR:** $\ge 12.40\%$ (Empirically $12.61\%$).
  - **Max Portfolio Drawdown:** $\le 5.50\%$ (Empirically $5.35\%$).
  - **Calmar Ratio:** $\ge 2.30$ (Empirically $2.36$).
  - **Net Expectancy ($E_{net}$):** $\ge +0.4200\text{ ATR}$ (Empirically $+0.4311\text{ ATR}$).
  - **Profit Factor:** $\ge 3.15$ (Empirically $3.22$).
  - **Historical Sample Positive Frequency:** $\ge 70.0\%$ (Empirically $70.99\%$).
  - **Trade Velocity:** $\ge 125\text{ trades}$ over 5 years (Empirically 131 trades, $2.18$/month).
  - **Deflated Sharpe Ratio (DSR):** $\ge 0.95$ (Empirically $1.000$).
  - **Zero-Cash-Sweep Compliance:** Strict $0.0\%$ yield on unallocated cash.

---

### Scenario 4: Daily Scanner & Paper Cockpit Opening Floor Guidance
- **Given** the daily scanner running on the latest session of the Top 65 liquid F&O universe,
- **When** candidate setups are identified for next-day execution,
- **Then**:
  - The scanner output includes the exact `opening_confirmation_floor` ($\text{Low}_T$).
  - The GTT guidance string explicitly states:
    `"Buy at Open if Open >= Low_T (Rs. X.XX). Lock breakeven at +1.00 ATR; arm trailing stop at +1.50 ATR."`
  - Active positions in `papertrade_status.json` maintain trailing profit locks and track execution metrics.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
- **Given** the production artifacts in `data/static/api/v1/` and `BASELINE.md`,
- **When** verified post-export,
- **Then**:
  - `baseline_metrics.json` reflects Baseline 6.3 with CAGR $\ge 12.40\%$ and Max DD $\le 5.50\%$.
  - `historical_trades.json` contains $\ge 125$ trades with non-null `total_count` and valid excursions.
  - `equity_curve.json` contains $\ge 1000$ points with non-null `point_count`.
  - Zero presence of `NaN`, `undefined`, or `--` across all static JSON and preloaded JS files.

---

### Frozen Eval Rule & Stop for Approval
Once approved by the user, this test specification is **FROZEN**. Under no circumstances may thresholds be relaxed or weakened during implementation.

**STOP: Please approve this Test Specification to proceed to Gate 3 (Ponytail TDD Implementation).**
