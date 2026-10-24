# Requirement Specification: Milestone 0035
## Dual-Horizon Walk-Forward & Alpha Decay Protocol

- **Spec ID:** `0035-walk-forward-decay-protocol`
- **Milestone:** Baseline Protocol Hardening (Dual-Horizon Standard & Alpha Decay Tracking)
- **Council Author:** Quantitative Engineering Team (Dr. Marcos López de Prado, Dr. Ernest P. Chan, Euan Sinclair)
- **Date:** 2026-10-24
- **Status:** DRAFT (AWAITING GATE 1 USER APPROVAL)

---

## 1. User Value Rationale & Problem Definition

### 1.1 The In-Sample Fallacy in Meta-Labeling
A quantitative trader who deploys real capital based on in-sample backtest metrics is trading an illusion. When a machine learning meta-filter (such as LightGBM) is trained on 5 years of historical trades and then used to filter those very same 5 years, it achieves artificially inflated metrics (e.g. $72\%$ win rate, $3.38$ Profit Factor) by memorizing idiosyncratic noise rather than genuine market inefficiency.

When subjected to authentic Out-of-Sample (OOS) testing, such models often experience severe **Alpha Decay**, where win rates compress toward coin-flip levels ($50\% - 55\%$) and expectancy evaporates.

### 1.2 The Trader's Core Need
A paying quantitative trader needs to know:
1. **Full-Sample Macro Robustness:** How does the system survive across 5 years of market regimes (2022 rate-hike consolidation, 2023–2024 bull run, 2025–2026 mature volatility)?
2. **True Out-of-Sample Edge:** When the model trades unseen future bars—trained strictly on past data with an embargo gap—does the edge survive?
3. **Alpha Decay / Shelf Life:** Is the strategy's edge decaying over the last 1.5–3 years as market structure evolves, or is it stable and persistent?
4. **Trade Velocity Maintenance:** Does the out-of-sample execution maintain the requisite $2.0 - 2.5\text{ trades/month}$ activity rate so capital stays productive?

---

## 2. Quantitative Triumvirate Audit

### Dr. Marcos López de Prado Lens (Walk-Forward Machine Learning & Anti-Leakage)
- **Zero Lookahead Seams:** In-sample scoring is permanently prohibited from claiming strategy edge. Every meta-model evaluation must execute under **Purged & Embargoed Expanding-Window Walk-Forward Cross-Validation**.
- **Expanding-Window Protocol:**
  - Initial training warm-up window: 24 months (October 2021 – September 2023).
  - Walk-Forward Out-of-Sample testing horizon: At least 36 months / 3 consecutive years (October 2023 – September 2026).
  - For each test year $Y \in \{2024, 2025, 2026\}$, the meta-model is fitted strictly on events occurring prior to January 1 of year $Y$, separated by a mandatory 10-day embargo gap to purge overlapping trade labels.
- **Triple-Barrier Universe Grounding:** Rather than training on a small subset of executed trades ($N \approx 242$), the meta-labeling training set must ingest all primary dip events across the Top 65 universe, expanding statistical power.
- **Deflated Sharpe Ratio (DSR):** Must adjust for multiple testing trials ($N_{trials} \ge 15$) to prevent data snooping.

### Dr. Ernest P. Chan Lens (Frictional Realism & Trade Velocity Continuity)
- **Frictional Drag in OOS:** Transaction costs (0.10% slippage + full Indian statutory taxes) must be deducted with exact rupee precision from every OOS trade. An edge that looks positive gross but collapses under taxes in OOS must be caught immediately.
- **Velocity Floor:** If the walk-forward filter is too aggressive and trades drop below $2.0\text{ trades/month}$ ($< 24\text{ trades/year}$), the system fails capacity and capital velocity criteria. Sizing must be scaled by OOS expectancy, not in-sample hopes.

### Euan Sinclair Lens (Expectancy Asymmetry & Alpha Decay Tracking)
- **Mathematical Expectancy Degradation:** All trading strategies experience alpha decay as market participants adapt. A single aggregate number obscures whether the strategy made all its money in 2023 and lost money in 2026.
- **Mandatory Alpha Decay Metrics:**
  - Annual OOS Expectancy Tracking: $E_{net, 2024}, E_{net, 2025}, E_{net, 2026}$.
  - $\Delta E_{OOS} = E_{net, \text{Recent } 1.5Y} - E_{net, \text{Early } 1.5Y}$.
  - $\text{Decay Ratio} = \frac{E_{net, \text{Recent } 1.5Y}}{E_{net, \text{Early } 1.5Y}}$.
  - Flag any strategy where $\text{Decay Ratio} < 0.60$, $\Delta E_{OOS} < -0.20\text{ ATR}$, or late-period OOS $PF < 1.30$.

---

## 3. Scope vs. Negative Scope

### In Scope
1. **BRD §6.4 Formalization:** Codify the Dual-Horizon Evaluation Standard and Alpha Decay Tracking in `BRD.md` (completed).
2. **Dual-Horizon Simulation Engine (`src/engine/dual_sleeve_runner.py`):**
   - Enhance the simulation runner to support:
     a) `mode="full"` (5-Year Ground Truth Backtest: 2021-10 to 2026-09).
     b) `mode="walk_forward"` (3-Year Expanding-Window Purged Walk-Forward: 2023-10 to 2026-09).
   - In walk-forward mode, the meta-model is retrained dynamically at each annual boundary (or annual step) using only prior historical data with a 10-day embargo gap.
3. **Alpha Decay Parameter Calculation (`src/engine/metrics.py`):**
   - Compute annual OOS performance breakdowns (2024, 2025, 2026).
   - Compute $\Delta E_{OOS}$ and $\text{Decay Ratio}$ comparing early OOS (Oct 2023 – Mar 2025) vs recent OOS (Apr 2025 – Sep 2026).
4. **Universal Reporting Seam:**
   - Update `execute_dual_sleeve_benchmark()` and static JSON contracts (`baseline_metrics.json`, `experiments_scorecard.json`) to export both 5-year full backtest and 3-year walk-forward metrics, alongside the decay parameters.
5. **Dashboard Presentation (`index.html` & `app.js`):**
   - Display Dual-Horizon scorecard: Full 5-Year Backtest metrics side-by-side with 3-Year Walk-Forward OOS metrics and the Alpha Decay status badge.

### Negative Scope
- **No In-Sample Scoring Claims:** Never report in-sample meta-model probabilities as out-of-sample proof.
- **No Synthetic Data:** All evaluations strictly execute against authentic Bhavcopy archives (`data/parquet/fo_daily_bars/`).
- **No Non-F&O Stocks:** Universe strictly confined to official Top 65 Liquid F&O symbols.
- **No Cash Sweeping:** 0.0% uninvested cash yield invariant preserved across all horizons.

---

## 4. Acceptance Criteria & Pass/Fail Gates

| Gate ID | Horizon / Metric | Minimum Acceptance Threshold | Baseline 6.5 Target |
|---|---|---|---|
| **AC-0035-1** | **5-Year Full Backtest CAGR** | $\ge 12.00\%$ | $\ge 12.80\%$ |
| **AC-0035-2** | **5-Year Full Backtest Max DD** | $\le 5.45\%$ | $\le 5.45\%$ |
| **AC-0035-3** | **3-Year Walk-Forward OOS Net Expectancy** | $\ge +0.200\text{ ATR}$ | $\ge +0.300\text{ ATR}$ |
| **AC-0035-4** | **3-Year Walk-Forward OOS Profit Factor** | $\ge 1.75$ | $\ge 2.20$ |
| **AC-0035-5** | **3-Year Walk-Forward Trade Velocity** | $\ge 2.0\text{ trades/month}$ ($\ge 72$ trades/3y) | $2.0 - 2.5\text{ trades/month}$ |
| **AC-0035-6** | **Alpha Decay Ratio ($\text{Decay Ratio}$)** | $\ge 0.60$ (No severe exhaustion) | $\ge 0.70$ |
| **AC-0035-7** | **Recent OOS Profit Factor (2025–2026)** | $\ge 1.30$ | $\ge 1.50$ |
| **AC-0035-8** | **Zero Lookahead Embargo Invariant** | 100% compliant ($> 0$ days embargo between train and test) | 10-day embargo gap verified |
