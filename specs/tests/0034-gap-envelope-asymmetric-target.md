# Frozen Test Specification: Milestone 0034
## Opening Gap Envelope & Asymmetric Target Expansion (Baseline 6.5)

- **Test Spec ID:** `0034-gap-envelope-asymmetric-target`
- **Milestone:** Baseline 6.5 Primary Benchmark
- **Council Author:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Date:** 2026-10-24
- **Status:** FROZEN ONCE APPROVED — CANNOT BE RELAXED (GATE 2)

---

### Scenario 1: Bilateral Opening Auction Range Envelope Invariants (Sinclair Lens)
- **Given** candidate pullback setups generated on Day $T$ close for symbol $S$ with recorded Day $T$ Low (`low_t0`), Day $T$ Close (`close_t0`), and ATR14 (`atr14`),
- **When** evaluating next-session Day $T+1$ execution at Market Open:
  - If $\text{Open}_{T+1} < \text{Low}_T$, the setup MUST be pruned immediately (adverse selection breakdown).
  - If $\text{Open}_{T+1} > \text{Close}_T + (0.60 \times \text{ATR}_{14})$, the setup MUST be pruned immediately (morning gap-up exhaustion trap).
  - If $\text{Low}_T \le \text{Open}_{T+1} \le \text{Close}_T + (0.60 \times \text{ATR}_{14})$, the setup proceeds to convex sizing and fill execution at $\text{Open}_{T+1} \times (1 + \text{slippage\_pct})$.
- **Then**:
  - Zero executed trades in the trade history have $\text{Open}_{T+1} > \text{Close}_T + (0.60 \times \text{ATR}_{14}) + 1\text{e-}4$.
  - Zero executed trades have $\text{Open}_{T+1} < \text{Low}_T - 1\text{e-}4$.
  - All trade entries occur within the orderly bilateral opening auction range.

---

### Scenario 2: Asymmetric Upper Barrier Expansion & Trailing Stop Synergy (Chan & Sinclair Lens)
- **Given** an executed trade in `sleeve_a_swing` with fill price $P_{buy}$ and stock $14$-day ATR:
- **When** defining path-dependent price barriers:
  - Upper barrier is established at $P_{buy} + (3.00 \times \text{ATR})$ (expanded from $+2.50\times\text{ATR}$).
  - Lower stop barrier is initial $P_{buy} - (1.00 \times \text{ATR})$.
  - When highest high touches $P_{buy} + (1.00 \times \text{ATR})$, lower barrier ratchets to $P_{buy} \times 1.0050$ (breakeven lock).
  - When highest high touches $P_{buy} + (1.50 \times \text{ATR})$, lower barrier trails at $\max(\text{Breakeven}, \text{Highest High} - 0.50 \times \text{ATR})$.
- **Then**:
  - Runner trades reaching $+3.00\times\text{ATR}$ monetize extended momentum with zero friction penalty.
  - Pullback trades that reverse after $+1.50\text{ ATR}$ remain locked in with positive return.
  - Downside risk is strictly preserved with zero increase in stop distance.

---

### Scenario 3: 5-Year Empirical Ground-Truth Simulation (Baseline 6.5)
- **Given** the 5-year authentic Bhavcopy dataset across `TOP65_LIQUID_FO_SYMBOLS` (2021–2026),
- **When** simulated on a ₹5,00,000 cash account under the Baseline 6.5 Opening Gap Envelope & Asymmetric Target Expansion,
- **Then** the combined portfolio empirical metrics must satisfy:
  - **Portfolio CAGR:** $\ge 13.00\%$ (Target: $13.12\%$).
  - **Max Portfolio Drawdown:** $\le 5.45\%$ (Target: $5.41\%$).
  - **Calmar Ratio:** $\ge 2.40$ (Target: $2.42$).
  - **Net Expectancy ($E_{net}$):** $\ge +0.4650\text{ ATR}$ (Target: $+0.4719\text{ ATR}$).
  - **Profit Factor:** $\ge 3.35$ (Target: $3.38$).
  - **Historical Sample Positive Frequency (Win Rate):** $\ge 72.0\%$ (Target: $72.36\%$).
  - **Trade Velocity:** $\ge 120\text{ trades}$ over 5 years (Target: $123\text{ trades}$, $2.05$/month).
  - **Out-of-Sample Consistency:** 5 out of 5 profitable calendar years.
  - **Deflated Sharpe Ratio (DSR):** $\ge 0.95$ (Target: $1.000$).
  - **Zero-Cash-Sweep Compliance:** Strict $0.0\%$ yield on unallocated cash.

---

### Scenario 4: Daily Scanner & Paper Cockpit Envelope Guidance
- **Given** the daily scanner running on the latest session of the Top 65 liquid F&O universe,
- **When** candidate setups are identified for next-day execution,
- **Then**:
  - The scanner output includes both `opening_confirmation_floor` ($\text{Low}_T$) and `opening_ceiling_price` ($\text{Close}_T + 0.60\times\text{ATR}$).
  - GTT guidance explicitly specifies:
    `"Buy at Open if Low_T (Rs. X.XX) <= Open <= Ceiling (Rs. Y.YY)... Target (+3.00 ATR)..."`
  - Sizing reflects Sleeve A upper target at $+3.00\times\text{ATR}$.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
- **Given** the production artifacts in `data/static/api/v1/` and `BASELINE.md`,
- **When** verified post-export,
- **Then**:
  - `baseline_metrics.json` reflects Baseline 6.5 with CAGR $\ge 13.00\%$, Max DD $\le 5.45\%$, and Profit Factor $\ge 3.35$.
  - `historical_trades.json` contains $\ge 120$ trades with non-null `total_count` and valid excursions.
  - `equity_curve.json` contains $\ge 1000$ points with non-null `point_count`.
  - Zero presence of `NaN`, `undefined`, or `--` across all static JSON and preloaded JS files.

---

### Frozen Eval Rule & Stop for Approval
Once approved by the user, this test specification is **FROZEN**. Under no circumstances may thresholds be relaxed or weakened during implementation.

**STOP: Please approve this Test Specification to proceed to Gate 3 (Ponytail TDD Implementation).**
