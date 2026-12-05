# Requirement Spec: Milestone 0044
## Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine (Baseline 7.4)

- **Specification ID:** `0044-dual-velocity-and-adaptive-hurdle`
- **Milestone:** Baseline 7.4.0 (Dual-Velocity Sleeve B Re-activation, Path-Dependent Capital Recycling, and Regime-Adaptive Conformal Meta-Hurdle)
- **Status:** DRAFT (AWAITING GATE 1 USER APPROVAL)
- **Council Authors:** Quantitative Engineering Team (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Date:** 2026-11-12

---

## 1. User Value Rationale & Problem Definition

In systematic equity trading on an un-leveraged ₹5,00,000 cash account under the **Strict Zero-Cash-Sweep Invariant** (uninvested cash yields 0.0%), paying traders face an operational trade velocity bottleneck:
- **Baseline 7.3** achieved outstanding edge quality (Profit Factor `3.59`, Win Rate `70.15%`, CAGR `19.09%`, Max Drawdown `7.95%`).
- However, with only **134 completed trades over 5 years** ($\approx 27\text{ trades/year}$, or $2.2\text{ trades/month}$), capital remains completely uninvested on $\approx 75\%$ of trading days.
- In the 5-year authentic Bhavcopy dataset across 80,466 stock-days in the Top 65 liquid F&O universe, **416 high-conviction candidate setups** occurred, but **282 were dropped** due to:
  1. **Slot Saturation & Long Duration (Capital Lock):** 4 slots filled with 6-day swing trades (mean duration 4.0 days) lock all available capital. When new valid setups appear on subsequent days, they are dropped.
  2. **Dormant Sleeve B:** In Baseline 7.3, tactical quick-exit slots were set to 0 (`sleeve_b_slots = 0`), discarding all short-duration (1–3 day) mean-reversion impulses.
  3. **Rigid Step-Function Hurdle:** A static hurdle ($P \ge 0.480$) rejects high-conviction near-misses ($0.440 \le P < 0.480$) on Decile 10 RS Super Leaders (`rank_rs_63 >= 0.80`), which have empirically proven base-rate win rates $>72\%$.

Paying traders require higher trade velocity ($\ge 165\text{ trades}$, target $175\text{--}195$) to increase sample breadth, accelerate capital compounding, and minimize dead-cash days, without sacrificing statistical edge (Profit Factor $\ge 3.20$, Max Drawdown $\le 8.52\%$).

---

## 2. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan (Statistical Edge, Breadth & Frictional Realism)
- **The Fundamental Law of Active Management:**
  $$\text{IR} \approx \text{IC} \times \sqrt{\text{Breadth}}$$
  To increase risk-adjusted return without degrading edge, we must expand independent betting opportunities ($\text{Breadth}$). Milestone 0043 proved that expanding the universe to illiquid F&O names is fatal (doubling Max Drawdown to 16%–23%). Instead, breadth must be unlocked within the Top 65 liquid universe by **capital recycling**:
  - Re-activating Sleeve B as a fast-turnover tactical engine (1–3 days) operating concurrently alongside Sleeve A (6 days).
  - Preserving capacity bounds: Sleeve B trades must clear friction (0.10% half-spread slippage + full Indian statutory taxes: STT, GST, stamp duty, turnover fees) with an expected net payoff $\ge +0.25\text{ ATR}$.
  - Maintaining the Strict Zero-Cash-Sweep at 0.0% invariant.

### Euan Sinclair (Expectancy Asymmetry, Volatility Dynamics & Path-Dependent Compression)
- **Mathematical Expectancy Protection:**
  $$E = p \cdot W - (1-p) \cdot L - \text{friction}$$
  Baseline 7.3 achieved $PF = 3.59$ because asymmetric ratchets prevented large winners from reversing into losers. Expanding trade count must not sell tail risk.
- **Path-Dependent Capital Recycling (Exit Compression):**
  Microstructure research shows institutional absorption at moving averages resolves within 48 hours. If a position has reached $+1.25\text{ ATR}$ early (Day 1–2) or stagnates below $+0.25\text{ ATR}$ by Day 3, compressing the holding horizon to Day 4 frees capital 2 days earlier.
- **Sleeve B Barrier Discipline:** Upper Barrier $+1.75\text{ ATR}$, Lower Barrier $-0.80\text{ ATR}$, Time Stop 3 days. The tighter stop-loss bounds tail risk on short-duration tactical trades.

### Dr. Marcos López de Prado (Financial ML Rigor, Conformal Meta-Hurdle & Anti-Leakage)
- **Regime-Adaptive Conformal Meta-Hurdle:**
  Recent literature in selective classification and conformal prediction (Hendrickx et al., 2024; CPPS, 2025) demonstrates that fixed scalar thresholds discard valuable edge.
  The meta-model admission threshold is calibrated by empirical prior:
  $$\theta(\text{RS}) = \begin{cases} 
  0.440 & \text{if } \text{rank\_rs\_63} \ge 0.80 \text{ (Tier 1 Super Leaders)} \\
  0.480 & \text{if } 0.65 \le \text{rank\_rs\_63} < 0.80 \text{ (Tier 2 Leaders)} \\
  0.520 & \text{if } \text{rank\_rs\_63} < 0.65 \text{ (Broad F\&O)}
  \end{cases}$$
  Super leaders in strong uptrends require lower meta-prob confirmation because their structural drift is high. Weaker names face a stricter hurdle ($P \ge 0.520$) to filter out noise.
- **Zero Information Leakage:** Retains Purged & Embargoed Walk-Forward Cross-Validation (16-day embargo gap).
- **Deflated Sharpe Ratio (DSR):** Must confirm $DSR \ge 0.95$ against multiple testing trials.

---

## 3. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Regime-Adaptive Conformal Meta-Hurdle (`src/engine/dual_sleeve_runner.py`):**
   - Dynamic thresholding: $P \ge 0.440$ for Tier 1 (`rank_rs_63 >= 0.80`), $P \ge 0.480$ for Tier 2 (`0.65 <= rank_rs_63 < 0.80`), and $P \ge 0.520$ for Tier 3.
2. **Dual-Velocity Sleeve Re-activation:**
   - Total capacity: 4 concurrent slots.
   - Dynamic slot routing:
     - `sleeve_a_slots = 3` (Core Swing: 6-day horizon, 3.00 ATR target, 1.00 ATR stop).
     - `sleeve_b_slots = 2` (Tactical Quick-Exit: 3-day horizon, 1.75 ATR target, 0.80 ATR stop).
     - Combined active positions capped at $\le 4$.
   - Sizing:
     - Solo Position: base cap 55%, base risk 2.8%.
     - Multi-Position Sleeve A: base cap 30%, base risk 1.8%.
     - Sleeve B: base cap 18%, base risk 1.0%.
3. **Path-Dependent Capital Recycling (Exit Compression):**
   - Active exit compression on Sleeve A: if high after Day 2 or 3 is $< +0.25\text{ ATR}$, compress vertical horizon to Day 4.
4. **Execution & Deliverables:**
   - Add `run_baseline74_dual_sleeve_simulation` (5Y Full Ground-Truth Backtest) and `run_baseline74_dual_sleeve_walk_forward` (3Y Walk-Forward OOS).
   - Export deliverables to `data/static/api/v1/baseline_metrics.json`, `experiments_scorecard.json`, `historical_trades.json`, and `equity_curve.json`.
   - Update `BASELINE.md` and `src/execution/daily_scanner.py`.

### What Is NOT Needed (Negative Scope)
- NO universe expansion beyond Top 65 Liquid F&O stocks (empirically rejected in Milestone 0043).
- NO removal of the macro consolidation buffer (remains at 2.5% below 200 EMA).
- NO external yield or cash sweep (Strict Zero-Cash-Sweep at 0.0%).
- NO synthetic data (all backtests execute exclusively on authentic Bhavcopy archives).

---

## 4. Acceptance Criteria & Pass/Fail Gates

| Gate ID | Metric | Baseline 7.3 Active | Baseline 7.4 Target | Minimum Acceptance Hurdle |
|---|---|---|---|---|
| **AC-0044-1** | **Sample Trade Count ($N$)** | `134 trades` | **`170 – 195 trades`** | $\ge 165\text{ trades}$ (+23% to +45% velocity) |
| **AC-0044-2** | **Profit Factor ($PF$)** | `3.59` | **`3.30 – 3.60`** | $\ge 3.20$ (High Quality Edge Preserved) |
| **AC-0044-3** | **Maximum Portfolio Drawdown** | `7.95%` | **`7.50% – 8.50%`** | $\le 8.52\%$ (Zero Risk Degradation) |
| **AC-0044-4** | **Portfolio 5Y CAGR** | `19.09%` | **`19.50% – 22.00%`** | $\ge 18.50\%$ |
| **AC-0044-5** | **Historical Positive Frequency** | `70.15%` | **`68.00% – 72.00%`** | $\ge 65.00\%$ |
| **AC-0044-6** | **Net Expectancy ($E_{net}$)** | `+0.3626 ATR` | **`+0.3300 – +0.3800 ATR`** | $\ge +0.3000\text{ ATR}$ |
| **AC-0044-7** | **Deflated Sharpe Ratio (DSR)** | `1.000` | **`1.000`** | $\ge 0.950$ (Zero Data Snooping) |
| **AC-0044-8** | **Sinclair Alpha Decay Gate** | `PASSED` | **`PASSED`** | $\text{Decay Ratio} \ge 0.60$, Recent PF $\ge 1.30$ |

---

## 5. Stop For Approval

**GATE 1 MANDATE:** Under the Spec-Driven Agentic Development (SDAD) protocol, this Requirement Spec must be reviewed and approved by the user before any test specs (Gate 2) or implementation code (Gate 3) can be written.

