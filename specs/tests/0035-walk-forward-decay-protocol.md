# Frozen Test Specification: Milestone 0035
## Dual-Horizon Walk-Forward & Alpha Decay Protocol

- **Test Spec ID:** `0035-walk-forward-decay-protocol`
- **Milestone:** Baseline Protocol Hardening (Dual-Horizon Standard & Alpha Decay Tracking)
- **Council Author:** Quantitative Engineering Team (López de Prado, Chan, Sinclair)
- **Target Date:** 2026-10-24
- **Status:** FROZEN ONCE APPROVED — CANNOT BE RELAXED (GATE 2)

---

### Scenario 1: Purged & Embargoed Expanding-Window Split Invariants (López de Prado Lens)
- **Given** the 5-year authentic Bhavcopy dataset across `TOP65_LIQUID_FO_SYMBOLS` (October 2021 – September 2026),
- **When** generating expanding-window walk-forward folds with an initial 24-month warm-up window (October 2021 – September 2023) and annual testing folds covering 2023-10 through 2026-09 (years 2024, 2025, 2026),
- **Then**:
  1. Every testing fold $K$ has zero bar overlap with its training fold ($T_{train, max} < T_{test, min}$).
  2. A mandatory **10-day embargo gap** is enforced between the maximum training date and the minimum testing date ($\text{Days}(T_{test, min} - T_{train, max}) \ge 10$).
  3. No trade in fold $K$ is ever scored by a meta-model fitted on data from fold $K$ or any subsequent time period.
  4. The total out-of-sample evaluation period spans at least 36 calendar months (October 2023 – September 2026).

---

### Scenario 2: Dual-Horizon Metric Synchronization (Chan & Sinclair Lens)
- **Given** the dual-sleeve simulation engine configured with Baseline 6.5 parameters,
- **When** executing the simulation harness in dual-horizon mode:
- **Then** the engine outputs two synchronized performance reports:
  1. **Horizon A (5-Year Full Ground-Truth Backtest: 2021–2026):**
     - Total trade count $N_{5y} \ge 120$ trades.
     - Portfolio CAGR $\ge 12.00\%$ (Baseline 6.5 Target: $13.12\%$).
     - Max Drawdown $\le 5.45\%$.
     - Deflated Sharpe Ratio (DSR) $\ge 0.95$.
  2. **Horizon B (3-Year Expanding-Window Walk-Forward OOS: 2023–2026):**
     - Out-of-sample trade count $N_{OOS} \ge 72$ trades (velocity $\ge 2.0\text{ trades/month}$).
     - Out-of-sample Net Expectancy $E_{net, OOS} \ge +0.200\text{ ATR}$.
     - Out-of-sample Profit Factor $PF_{OOS} \ge 1.60$.
     - Out-of-sample Positive Frequency (Win Rate) $\ge 52.0\%$.

---

### Scenario 3: Strategy Alpha Decay Metric & Degradation Gatekeeper (Sinclair Lens)
- **Given** the chronologically sorted Out-of-Sample trade log across the 36-month horizon (October 2023 – September 2026),
- **When** computing strategy alpha decay metrics across early vs recent OOS periods:
  - Early OOS: October 2023 – March 2025 (first 18 months).
  - Recent OOS: April 2025 – September 2026 (last 18 months).
- **Then**:
  1. $\Delta E_{OOS} = E_{net, \text{Recent}} - E_{net, \text{Early}}$ is computed in ATR units.
  2. $\text{Decay Ratio} = \frac{E_{net, \text{Recent}}}{E_{net, \text{Early}}}$ is computed.
  3. Annual out-of-sample breakdowns are reported for years 2024, 2025, and 2026.
  4. The degradation gatekeeper verifies:
     - $\text{Decay Ratio} \ge 0.60$ (Rejects severe decay).
     - Recent OOS Profit Factor $\ge 1.30$.
     - Late-period expectancy is non-negative ($E_{net, \text{Recent}} > 0.0\text{ ATR}$).

---

### Scenario 4: Frictional Realism and Rupee Tax Precision (Chan Lens)
- **Given** all executed trades in the 3-Year Walk-Forward OOS trade log,
- **When** auditing transaction costs and trade ledger items,
- **Then**:
  1. Every single OOS trade contains an itemized rupee deduction for $0.10\%$ entry/exit slippage and statutory taxes (STT, GST, stamp duty, exchange turnover, SEBI charges).
  2. $\text{Net PnL (Rs)} = \text{Gross PnL (Rs)} - \text{Total Statutory Charges (Rs)}$ holds with rupee precision.
  3. Average OOS holding duration is between $2.0$ and $5.0$ trading days.
  4. Out-of-sample trade velocity strictly satisfies $\frac{N_{OOS}}{36} \ge 2.0\text{ trades/month}$.

---

### Scenario 5: Production Static API Contract & Scorecard Dual-Horizon Invariant
- **Given** the production artifacts in `data/static/api/v1/` and `BASELINE.md`,
- **When** verified post-export,
- **Then**:
  1. `baseline_metrics.json` contains:
     - `"metrics"` (5-Year Full Backtest).
     - `"walk_forward_metrics"` (3-Year OOS metrics: CAGR, Max DD, Calmar, Net Expectancy, Win Rate, Profit Factor, Trade Count).
     - `"alpha_decay"` ($\Delta E_{OOS}$, $\text{Decay Ratio}$, annual breakdowns for 2024, 2025, 2026).
  2. `experiments_scorecard.json` displays dual-horizon metrics for each experiment entry.
  3. Zero presence of `NaN`, `undefined`, or `--` tokens across all static JSON and preloaded JS files.

---

### Frozen Eval Rule & Stop for Approval
Once approved by the user, this test specification is **FROZEN**. Under no circumstances may thresholds be relaxed or weakened during implementation.

**STOP: Please approve this Test Specification to proceed to Gate 3 (Ponytail TDD Implementation).**
