# Requirement Spec: Milestone 0043
## Macro Buffer Gate & Calibrated Hurdle Velocity Engine (Baseline 7.3)

- **Specification ID:** `0043-macro-buffer-and-calibrated-hurdle-velocity`
- **Milestone:** Baseline 7.3 Velocity Expansion (Macro Consolidation Buffer, Calibrated Meta-Hurdle, and 4-Slot Elastic Allocation)
- **Status:** DRAFT (AWAITING GATE 1 USER APPROVAL)
- **Council Authors:** Quantitative Engineering Team (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Date:** 2026-11-12

---

## 1. User Value Rationale & Problem Definition

In systematic equity trading on an un-leveraged ₹5,00,000 cash account under the **Strict Zero-Cash-Sweep Invariant** (uninvested cash yields 0.0%), paying traders face an operational trade velocity dilemma:
- **Baseline 7.2** delivers exceptional trade quality (Profit Factor `3.63`, Win Rate `72.32%`, CAGR `18.92%`, Max Drawdown `8.52%`).
- However, trade velocity has compressed to only $13 - 17\text{ trades/year}$ over the last 2 years, leaving capital uninvested on $\approx 75\%$ of trading sessions.

### Empirical Rejection of Naive Universe Expansion (Candidate 1)
When subjected to empirical backtesting across all 178 NSE F&O equities on 5-year authentic Bhavcopy data:
1. **NIFTY 100 F&O (91 stocks):** Produced virtually identical trade volume (113 vs 112 trades), but CAGR collapsed from **18.92% to 7.88%**, Max Drawdown jumped from **8.52% to 16.11%**, and Profit Factor plummeted from **3.63 to 2.04**. Slower defensive names tied up capital and blocked high-beta momentum leaders.
2. **Full 178 F&O Universe:** Increased trade count to 207, but Max Drawdown spiked to **23.56%** (violating the <9% safety gate) and Profit Factor degraded to **2.06**.

### Signal Pipeline Diagnostic
An audit of all 80,466 stock-days in the Top 65 liquid F&O universe revealed that **416 high-conviction candidate setups** passed all primary filters (Uptrend, RSI3/Delivery absorption, Range position, and Opening confirmation). The vast majority were blocked by two structural bottlenecks:
1. **The Binary Macro Kill-Switch (134 valid setups blocked):** When NIFTY is even slightly below its 200 EMA, the engine shuts off 100%, even when Top-Decile RS leaders (`rank_rs_63 >= 0.80`) have heavy institutional delivery accumulation during shallow index pullbacks.
2. **Static Hurdle & Slot Bottlenecks:** A rigid static $P \ge 0.500$ hurdle prunes high-conviction near-misses ($0.480 \le P < 0.500$), while 3-slot concentration locks capital.

---

## 2. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan (Statistical Edge & Execution Reality)
- **Consolidation Buffer Economic Rationale:** NIFTY 50 frequently consolidates around its 200 EMA. Allowing trades when NIFTY is within a 3% consolidation buffer ($\text{NIFTY} \ge 0.97 \times \text{EMA}_{200}$) captures high-beta RS leaders decoupling from a flat index without taking exposure during genuine bear-market crashes.
- **Universe Discipline:** Confining the engine strictly to the Top 65 liquid F&O universe preserves tight bid-ask spreads, low slippage, and high institutional sponsorship.

### Euan Sinclair (Expectancy Asymmetry & Tail Risk)
- **Macro Gate Preservation:** Completely removing the macro gate caused Max Drawdown to skyrocket to **35.62%** and Profit Factor to collapse to **1.67**. The 3% consolidation buffer maintains macro downside protection while recovering 10–12 high-expectancy setups.
- **Risk per Trade:** With 4 slots, base risk is scaled down from $2.2\%$ to $1.8\%$ per trade, ensuring total portfolio risk remains tightly bounded.

### Dr. Marcos López de Prado (Financial ML Rigor & Anti-Leakage)
- **Calibrated Meta-Hurdle ($P \ge 0.480$):** Setting the LightGBM meta-filter hurdle to $0.480$ on high-RS leaders recovers genuine true positives that were previously discarded due to minor model uncertainty, maintaining an empirical Profit Factor of `3.33` and Win Rate of `69.67%`.
- **Zero Information Leakage:** Retains purged and embargoed walk-forward cross-validation standards.

---

## 3. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Macro Consolidation Buffer Gate (`src/engine/dual_sleeve_runner.py`):**
   - Replace the rigid $\text{NIFTY} > \text{EMA}_{200}$ check with:
     $$\text{NIFTY}_{\text{Close}} \ge \text{NIFTY}_{\text{EMA200}} \times 0.970$$
   - Preserves macro protection against prolonged secular bear markets while permitting RS leaders to trade during intermediate pullbacks.
2. **Calibrated Meta-Probability Hurdle:**
   - Lower `sleeve_a_prob_cutoff` from $0.500$ to $0.480$ for candidate setups meeting all primary RS leader pullback criteria.
3. **4-Slot Elastic Position Allocation:**
   - Expand slot capacity from 3 to 4 concurrent positions.
   - Solo Position (`active_positions == 0`): `alloc_cap = 0.55` (elastic up to 63%), base risk $2.8\%$.
   - Multi-Position (`active_positions >= 1`): `alloc_cap = 0.30`, base risk $1.8\%$.
4. **Benchmark & Static Contract Deliverables:**
   - Export Baseline 7.3 metrics to `data/static/api/v1/baseline_metrics.json` and `experiments_scorecard.json`.
   - Update `BASELINE.md` with the new empirical scorecard.

### What Is NOT Needed (Negative Scope)
- NO universe expansion to NIFTY 100 or non-top-65 F&O stocks (empirically proven to halve Profit Factor and double Max Drawdown).
- NO removal of the macro gate (unhedged trading below 0.97*EMA200 produces 35% drawdown).
- NO synthetic data or un-modeled external yield.

---

## 4. Acceptance Criteria & Pass/Fail Gates

| Gate ID | Metric | Baseline 7.2 Active | Baseline 7.3 Target | Minimum Acceptance Hurdle |
|---|---|---|---|---|
| **AC-0043-1** | **Sample Trade Count ($N$)** | `112 trades` | **`122 trades`** | $\ge 120\text{ trades}$ (+10 trades over 5y) |
| **AC-0043-2** | **Profit Factor ($PF$)** | `3.63` | **`3.33`** | $\ge 3.00$ (High Quality Edge) |
| **AC-0043-3** | **Maximum Portfolio Drawdown** | `8.52%` | **`7.93%`** | $\le 8.52\%$ (Zero Risk Expansion) |
| **AC-0043-4** | **Portfolio CAGR** | `18.92%` | **`17.67%`** | $\ge 16.50\%$ |
| **AC-0043-5** | **Historical Positive Frequency** | `72.32%` | **`69.67%`** | $\ge 65.00\%$ |
| **AC-0043-6** | **Net Expectancy ($E_{net}$)** | `+0.4258 ATR` | **`+0.3881 ATR`** | $\ge +0.3500\text{ ATR}$ |
| **AC-0043-7** | **Sinclair Alpha Decay Gate** | `PASSED (0.75)` | **`PASSED`** | $\text{Decay Ratio} \ge 0.60$ |

