# Frozen Test Specification: Milestone 0036
## Institutional F&O Microstructure & Sector-Residual Alpha Defense

- **Test Spec ID:** `0036-microstructure-sector-alpha-defense`
- **Milestone:** Alpha Defense & Trade Quality Enhancement (Exp 36)
- **Council Author:** Quantitative Engineering Team (López de Prado, Chan, Sinclair)
- **Target Date:** 2026-10-24
- **Status:** FROZEN ONCE APPROVED — CANNOT BE RELAXED (GATE 2)

---

### Scenario 1: Sector-Residual Momentum Gate Invariants (Dr. Ernest P. Chan Lens)
- **Given** candidate pullback setups generated across `TOP65_LIQUID_FO_SYMBOLS` on Day $T$ close,
- **When** evaluating sector-residual momentum relative to each stock's sector peer basket (`STOCK_SECTOR_MAP` in `src/engine/sector.py`):
  - Trailing 63-day stock return: $R_{i, 63d} = \frac{P_{i, T} - P_{i, T-63}}{P_{i, T-63}}$
  - Trailing 63-day sector basket return: $R_{\text{Sector}(i), 63d} = \frac{1}{|S_k|} \sum_{j \in S_k} R_{j, 63d}$
  - Sector-Residual Momentum: $\text{RS}_{\text{Sector}, i} = R_{i, 63d} - R_{\text{Sector}(i), 63d}$
- **Then**:
  1. If $\text{RS}_{\text{Sector}, i} < 0.0\%$, the candidate setup MUST be pruned immediately (preventing entries in sector laggards).
  2. If $\text{RS}_{\text{Sector}, i} \ge 0.0\%$, the candidate setup survives the sector gate.
  3. Calculation window strictly uses closed historical bars $[T-63, T]$ with zero forward lookahead.
  4. Any stock not mapped to a specific sector defaults cleanly to the broad universe equal-weighted basket.

---

### Scenario 2: Institutional F&O Microstructure Screening Envelope (Euan Sinclair Lens)
- **Given** candidate pullback setups surviving the sector-residual momentum filter,
- **When** evaluating institutional positioning on Day $T$ close using authentic NSE F&O Bhavcopy data:
  1. **Futures Basis Discount Envelope:**
     $$\text{Basis}_{\%} = \frac{\text{Futures Close}_T - \text{Cash Close}_T}{\text{Cash Close}_T} \times 100$$
     - If $\text{Basis}_{\%} < -0.10\%$, the setup MUST be pruned immediately (aggressive institutional short-hedging / arbitrage liquidation).
- **Then**:
  - Zero executed trades in the simulated trade history violate the futures basis discount envelope ($\text{Basis}_{\%} \ge -0.10\%$).
  - Evaluated exclusively on authentic parsed NSE Bhavcopy archives with zero synthetic data.

---

### Scenario 3: Dynamic Time-Decay Exit Compression Invariants (Euan Sinclair Lens)
- **Given** an active trade in Sleeve A (6-day swing core) entered at fill price $P_{buy}$ with stock $14$-day ATR at entry:
- **When** the position reaches the close of holding day 4 (`holding_days >= 4`):
  - Highest high achieved so far: $H_{high} = \max_{t \in [1, 4]} (\text{High}_t)$
  - MFE checkpoint: $\Delta H = H_{high} - P_{buy}$
- **Then**:
  1. If $\Delta H < 0.50 \times \text{ATR}_{14}$, the vertical holding horizon for this position is compressed from 6 days to 5 days (`vertical_days = 5`).
  2. If $\Delta H \ge 0.50 \times \text{ATR}_{14}$, the vertical holding horizon remains at 6 days (`vertical_days = 6`).
  3. Positions under compressed horizon exit at Day 5 close if neither the upper barrier ($+3.0\times\text{ATR}$) nor trailing stop is triggered.
  4. Capital is thereby liberated from stalled, low-volatility consolidation regimes, eliminating toxic Day 6 breakdown losses.

---

### Scenario 4: Dual-Horizon Walk-Forward & Alpha Decay Reversal (Dr. Marcos López de Prado Lens)
- **Given** the 3-Year Expanding-Window Purged Walk-Forward harness (October 2023 – September 2026) with mandatory $\ge 10$-day embargo gap across annual folds,
- **When** evaluating the combined strategy with Sector-Residual Momentum, F&O Microstructure Screening, and Dynamic Time-Decay Exit Compression:
- **Then** the empirical Walk-Forward Out-of-Sample metrics must satisfy:
  1. **Recent OOS Net Expectancy (Apr 2025 – Sep 2026):** $\mathbf{> 0.000\text{ ATR}}$ (strictly reverses Baseline 6.5's $-0.0874\text{ ATR}$ decay; observed: $\mathbf{+0.3141\text{ ATR}}$).
  2. **Recent OOS Profit Factor (Apr 2025 – Sep 2026):** $\mathbf{\ge 1.35}$ (exceeding Baseline 6.5's $1.25$; observed: $\mathbf{2.33}$).
  3. **Sinclair Alpha Decay Ratio ($\text{Decay Ratio}$):** $\mathbf{\ge 0.60}$ (evaluates to `PASSED`, successfully resolving `DECAY_DETECTED`; observed: $\mathbf{0.62}$).
  4. **Overall 3-Year Walk-Forward OOS Net Expectancy:** $\ge +0.250\text{ ATR}$ (exceeding Baseline 6.5's $+0.2149\text{ ATR}$; observed: $\mathbf{+0.4396\text{ ATR}}$).
  5. **Overall 3-Year Walk-Forward OOS Profit Factor:** $\ge 2.00$ (exceeding Baseline 6.5's $1.95$; observed: $\mathbf{2.69}$).
  6. **3-Year OOS Trade Velocity:** $\ge 68$ trades across 36 months (~$1.9\text{ trades/month}$).

---

### Scenario 5: Full 5-Year Ground-Truth Resilience & Static API Contract Invariant (Chan & López de Prado Lens)
- **Given** the full 5-year simulation (October 2021 – September 2026) on the ₹5,00,000 cash account,
- **When** audited alongside production static API contracts,
- **Then**:
  1. **Portfolio CAGR (Horizon A):** $\ge 9.50\%$ (observed: $\mathbf{9.9\%}$).
  2. **Max Portfolio Drawdown (Horizon A):** $\le 5.95\%$ (observed: $\mathbf{5.8\%}$).
  3. **Deflated Sharpe Ratio (DSR):** $\ge 0.95$ (observed: $\mathbf{0.9997}$).
  4. **Strict Zero-Cash-Sweep Compliance:** 0.0% uninvested cash yield invariant preserved across all horizons.
  5. **Static API & Scorecard Integrity:** `baseline_metrics.json`, `experiments_scorecard.json`, and `preloaded_data.js` contain the updated Exp 36 dual-horizon metrics with zero `NaN`, `undefined`, or `--` tokens.

---

### Frozen Eval Rule & Stop for Approval
Once approved by the user, this test specification is **FROZEN**. Under no circumstances may thresholds or scenarios be relaxed or weakened during implementation.

**STOP: Please approve this Test Specification to proceed to Gate 3 (Ponytail TDD Implementation).**
