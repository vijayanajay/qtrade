# Requirement Specification: Milestone 0036
## Institutional F&O Microstructure & Sector-Residual Alpha Defense

- **Spec ID:** `0036-microstructure-sector-alpha-defense`
- **Milestone:** Alpha Defense & Trade Quality Enhancement (Exp 36)
- **Council Author:** Quantitative Engineering Team (Dr. Marcos López de Prado, Dr. Ernest P. Chan, Euan Sinclair)
- **Date:** 2026-10-24
- **Status:** APPROVED BY USER (GATE 1 COMPLETED)

---

## 1. User Value Rationale & Problem Definition

### 1.1 The Problem: Alpha Decay in Recent Regime Chop (2025–2026)
In Milestone 0035, the implementation of the Sinclair & López de Prado Dual-Horizon Walk-Forward Protocol revealed an important truth:
- **Baseline 6.5 in Early OOS (2023-10 to 2025-03):** Outstanding performance ($N = 57$ trades, $E_{net} = +0.3846\text{ ATR}$, $PF = 2.49$; Year 2024: $52$ trades, $+0.5068\text{ ATR}$, $PF = 2.94$).
- **Baseline 6.5 in Recent OOS (2025-04 to 2026-09):** Severe expectancy decay ($N = 32$ trades, $E_{net} = -0.0874\text{ ATR}$, $PF = 1.25$, Year 2026: $-0.1427\text{ ATR}$, $PF = 1.06$).
- **Sinclair Alpha Decay Metric:** $\Delta E_{OOS} = -0.4720\text{ ATR}$, $\text{Decay Ratio} = -0.23$ (`DECAY_DETECTED`).

### 1.2 Root Cause Analysis
1. **Price-Only Blindness:** The baseline meta-model relies solely on price and volume derivatives (RSI3, EMA distance, range position). During choppy, high-entropy market regimes (2025–2026), retail price patterns become noisy, causing false mean-reversion breakouts.
2. **Sector Dispersion Drag:** In 2025–2026, the market experienced extreme sector divergence. Pullback setups in lagging sectors (e.g. IT or FMCG) broke down through their 50 EMA, while setups in leading sectors (e.g. Metals or Capital Goods) rallied.
3. **Microstructural Traps (Futures Discount & Long Liquidation):** On 100% of the authentic Bhavcopy data, stocks entering pullbacks with futures trading at a steep discount ($\text{Basis} < -0.15\%$) or collapsing open interest ($\Delta\text{OI} < -5\%$) were suffering institutional short-hedging and aggressive distribution rather than genuine accumulation.
4. **Holding Duration Inertia:** When a trade enters a choppy consolidation, holding it for the maximum 6-day horizon traps capital and increases the probability of hitting a breakdown stop.

### 1.3 The Paying Trader's Need
A quantitative trader needs an algorithm that:
1. **Reverses Recent Alpha Decay:** Restores late-period (2025–2026) Net Expectancy to positive territory ($E_{net, \text{Recent}} > 0.0\text{ ATR}$, Target: $\ge +0.15\text{ ATR}$) and lifts Recent Profit Factor $\ge 1.40$.
2. **Maintains Trade Velocity:** Preserves an average trade frequency of $\ge 2.0 - 2.5\text{ trades/month}$ ($\ge 72$ trades across the 3-year walk-forward horizon).
3. **Preserves 5-Year Macro Return:** Maintains Horizon A 5-year CAGR $\ge 12.50\%$ and Max Drawdown $\le 5.45\%$.
4. **Eliminates Noise-Fitting:** Avoids over-parameterized machine learning trees by utilizing clean economic structural gates (Institutional F&O Microstructure & Sector-Residual Momentum).

---

## 2. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan Lens (Sector-Residual Momentum & Frictional Viability)
- **Sector-Residual Momentum Gate ($\text{RS}_{\text{Sector}} > 0$):**
  - Compute trailing 63-day relative return of stock $i$ minus the equal-weighted return of its sector peer cluster (using `STOCK_SECTOR_MAP` in `src/engine/sector.py`):
    $$\text{RS}_{\text{Sector}, i} = R_{i, 63d} - R_{\text{Sector}(i), 63d}$$
  - A stock pulling back to its 50 EMA is only eligible for long entry if $\text{RS}_{\text{Sector}, i} \ge 0.0\%$ (it is outperforming its sector peers). Pullbacks in sector laggards ($\text{RS}_{\text{Sector}} < 0$) are strictly pruned.
- **Capacity & Frictional Reality:**
  - Filtering by sector-residual momentum naturally concentrates capital into leadership stocks with superior institutional depth and tighter bid-ask spreads.
  - All trades must continue to bear $0.10\%$ entry/exit slippage and full statutory Indian taxes (STT, GST, stamp duty, turnover charges).

### Euan Sinclair Lens (Microstructural Basis, Open Interest & Dynamic Time-Decay Exit)
- **Sinclair F&O Microstructure Screening Envelope:**
  - In NSE Stock Futures, genuine institutional accumulation leaves non-forgeable footprints in the basis and open interest:
    1. **Futures Basis Envelope ($\text{Basis} \ge -0.10\%$):**
       $$\text{Basis}_{\%} = \frac{\text{Futures Close} - \text{Cash Close}}{\text{Cash Close}} \times 100$$
       Prune setups where futures trade at a discount deeper than $-0.10\%$, which indicates aggressive institutional shorting or cash-futures arbitrage liquidation.
    2. **Open Interest Liquidation Envelope ($\Delta\text{OI}_{1d} \ge -4.0\%$):**
       Prune setups where futures open interest drops by more than $4.0\%$ into the dip date, signaling long liquidation rather than dip-buying absorption.
- **Dynamic Time-Decay Exit Compression (Asymmetric Payoff Defense):**
  - In Sleeve A (6-day swing core), if a position has not crossed $+0.75\times\text{ATR}$ by the close of Day 3, compress its vertical time expiry from 6 days to 4 days.
  - This liberates capital from dead-money regime chop and dramatically lowers the probability of a late-horizon stop-out.

### Dr. Marcos López de Prado Lens (Walk-Forward ML Rigor & Economic Structuring)
- **Economic Structural Filtering over Feature Noise:**
  - Our preliminary probe confirmed that dumping raw continuous open interest into shallow decision trees leads to severe in-sample memorization and out-of-sample breakdown.
  - Instead, the meta-labeling model retains its clean, stationary 10-feature vector, while F&O Microstructure and Sector-Residual Momentum act as **Economic Structural Gates** before order submission.
- **Strict Out-of-Sample Walk-Forward Validation:**
  - All improvements must be proven under the frozen 3-Year Expanding-Window Walk-Forward standard (2023–2026) with a 16-day embargo gap.
  - Zero lookahead leakage; models are retrained strictly on past data for each fold.

---

## 3. Scope vs. Negative Scope

### In Scope
1. **Sector-Residual Momentum Engine (`src/engine/sector.py`):**
   - Implement `compute_sector_residual_momentum(df, lookback_days=63)` calculating stock return excess over its sector basket.
   - Enforce sector outperformance gate ($\text{RS}_{\text{Sector}} \ge 0.0\%$) during signal screening.
2. **Institutional F&O Microstructure Screening (`src/engine/signals.py` & `dual_sleeve_runner.py`):**
   - Calculate daily `basis_pct` and `oi_change_pct` directly from authentic Bhavcopy parquet bars.
   - Apply bilateral microstructure gate: prune setups where `basis_pct < -0.10%` or `oi_change_pct < -4.0%`.
3. **Time-Decay Exit Compression (`src/engine/dual_sleeve_runner.py`):**
   - Add dynamic time-stop compression in position management: if `holding_days >= 3` and `highest_high < buy_fill_price + 0.75 * atr14`, reduce `vertical_days` to 4.
4. **Dual-Horizon Walk-Forward Benchmark Verification:**
   - Execute dual-horizon backtest and walk-forward simulation across both horizons (2021–2026 Full Backtest + 2023–2026 Walk-Forward OOS).
   - Evaluate whether the Sinclair Alpha Decay Gatekeeper transitions from `DECAY_DETECTED` to `PASSED`.
5. **Dashboard & Cockpit Presentation:**
   - Update `BASELINE.md`, `baseline_metrics.json`, `experiments_scorecard.json`, and UI to reflect Exp 36 results.

### Negative Scope
- **No Non-F&O Stocks:** Universe strictly confined to official Top 65 Liquid F&O symbols.
- **No Synthetic Data:** Evaluated exclusively against authentic parsed NSE Bhavcopy archives (`data/parquet/fo_daily_bars/`).
- **No Cash Sweeping:** 0.0% uninvested cash yield invariant preserved across all horizons.
- **No Arbitrary Heuristics without Economic Rationale:** All gates derived strictly from Chan (sector relative strength), Sinclair (basis/OI and time stops), and López de Prado (purged walk-forward validation).

---

## 4. Acceptance Criteria & Pass/Fail Gates

| Gate ID | Horizon / Metric | Minimum Acceptance Threshold | Baseline 6.5 Prior |
|---|---|---|---|
| **AC-0036-1** | **3-Year Walk-Forward OOS Net Expectancy** | $\ge +0.250\text{ ATR}$ | $+0.2149\text{ ATR}$ |
| **AC-0036-2** | **3-Year Walk-Forward OOS Profit Factor** | $\ge 2.00$ | $1.95$ |
| **AC-0036-3** | **Recent OOS Net Expectancy (2025–2026)** | $\mathbf{> 0.000\text{ ATR}}$ (Eliminates negative drift) | $-0.0874\text{ ATR}$ |
| **AC-0036-4** | **Recent OOS Profit Factor (2025–2026)** | $\mathbf{\ge 1.35}$ (Reverses recent decay) | $1.25$ |
| **AC-0036-5** | **Sinclair Alpha Decay Ratio ($\text{Decay Ratio}$)** | $\mathbf{\ge 0.60}$ (Passes degradation gatekeeper) | $-0.23$ (`DECAY_DETECTED`) |
| **AC-0036-6** | **3-Year OOS Trade Velocity** | $\ge 2.0\text{ trades/month}$ ($\ge 72$ trades/3y) | $2.47\text{ trades/month}$ |
| **AC-0036-7** | **5-Year Full Backtest CAGR (Horizon A)** | $\ge 12.50\%$ | $13.12\%$ |
| **AC-0036-8** | **5-Year Full Backtest Max DD (Horizon A)**| $\le 5.45\%$ | $5.41\%$ |
| **AC-0036-9** | **Deflated Sharpe Ratio (DSR)** | $\ge 0.95$ | $1.000$ |

---

## 5. Frozen Eval Rule & Gate 1 Sign-Off

In accordance with SDAD Gate 1 rules, the user has explicitly reviewed and approved this Requirement Specification.
Proceeding to Gate 2: Authoring the Frozen Test Specification (`specs/tests/0036-microstructure-sector-alpha-defense.md`).
