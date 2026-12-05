# Requirement Spec: Milestone 0048
## Experiment 2: Two-Factor Macro Breadth / EMA50 Stealth-Bear Throttle & 10-Day Stop-Out Cooldown

- **Specification ID:** `0048-breadth-ema50-stealth-bear-defense-and-cooldown`
- **Milestone:** Drawdown Containment & Stealth-Bear Regime Defense (`num_trials = 47`)
- **Status:** APPROVED (USER DIRECTIVE)
- **Council Authors:** Quantitative Engineering Team (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Scope Layer:** Strictly Backend (`src/engine/dual_sleeve_runner.py`, `src/execution/daily_scanner.py`, `src/execution/portfolio_ledger.py`)
- **Date:** 2026-12-05

---

## 1. User Value Rationale & Problem Definition

Forensic inspection of `data/static/api/v1/historical_trades.json` and `equity_curve.json` reveals that the vast majority of portfolio drawdown and 2025–2026 alpha decay occurred inside **two concentrated stealth-bear clusters**:

1. **Jul 17 – Aug 7, 2025 (Trades `#173–#178`):** 6 consecutive lower-barrier stop-outs totaling **`-₹78,580`**, generating the single worst peak-to-trough drawdown across the entire 5-year history (`-9.08%` Horizon A; `-6.43%` Horizon B).
2. **Jan 27 – Mar 11, 2026 (Trades `#200–#208`):** 8 lower-barrier stop-outs out of 9 trades totaling **`-₹1,11,335`** in gross losses, driving 2026 OOS Net Expectancy negative (`-0.0876 ATR`).

Two concrete structural blind spots in production (`src/engine/dual_sleeve_runner.py` & `src/execution/daily_scanner.py`) allowed both clusters through unchecked:

1. **Lagging EMA200 Macro Gate Ignoring Computed `nifty_ema50` & Internal Breadth (`dual_sleeve_runner.py:39, 400-405`):**
   - `compute_benchmark_realized_volatility()` already computes `nifty_ema50` on line 39 and **never reads it**.
   - The macro gate only checks `nifty_close >= 0.975 * nifty_ema200` (2.5% *below* a 200-day lagging EMA). Following a prolonged bull run (2024), the equal-weight index remains above `0.975 * EMA200` for months into a distribution/correction phase while intermediate trend (`EMA50`) and internal cross-sectional breadth (`% of Top 65 stocks > EMA50`) have already collapsed.
2. **Zero Per-Symbol Stop-Out Cooldown:**
   - When an institutional pullback setup stops out at `-1.00 ATR` (`outcome_label = -1`, un-ratcheted), the market has proven that institutional buyers were overwhelmed by informed liquidation. Yet the scanner immediately re-enters the exact same stock 1–2 sessions later because its `RSI3` is even lower—e.g., `TITAN` stopped out on `2026-01-29` (`-₹17,513`) and was re-entered on `2026-02-02` for a Day-1 stop-out (`-₹15,223`, `-₹32,736` combined in 4 days).

**Why Previous Regime Experiments (Exp 3 & Exp 6) Failed — And How This Overcomes Them:**
- Exp 3 (`Close > EMA50`) and Exp 6 (`Breadth >= 60%`) were rejected in Milestone `0009` because they were evaluated on **20-day Donchian breakouts** (which had negative expectancy across *all* regimes).
- Moreover, a blunt binary `EMA50` kill-switch starves valid mean-reversion bounces during brief 3-day bull-market dips (*Sinclair Mean-Reversion Paradox*). Conditioning intermediate trend (`nifty_close < nifty_ema50`) on **internal breadth (`breadth_50 < 40%`)** cleanly distinguishes healthy bull pullbacks from systemic stealth-bear breakdowns.

**Paying Trader Value:** Cutting peak-to-trough drawdown from `6.43%` toward `< 5.0%` and halting repeat falling-knife re-entries directly raises the OOS Calmar Ratio and protects capital during late-cycle corrections like 2025–2026 without sacrificing bull-regime returns.

---

## 2. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan Lens (Capital Preservation, Regime Stationarity & Execution Parity)
- **Stationary Cross-Sectional Breadth:** `breadth_50 = mean(close > ema50)` across `TOP65_LIQUID_FO_SYMBOLS` is dimensionless, strictly bounded in `[0.0, 1.0]`, and stationary across all price levels and market eras.
- **Preserving Bull-Market Dip Capacity:** In a healthy bull correction where the benchmark briefly pierces `EMA50` while `breadth_50 >= 0.40`, applying a `0.50x` caution throttle (restricted to Tier 1 `RS >= 0.80` leaders) preserves positive-expectancy bounce alpha while cutting capital-at-risk in half.
- **1-for-1 Live Production Parity:** Both `dual_sleeve_runner.py` and `daily_scanner.py` / `portfolio_ledger.py` must enforce the exact same two-factor macro throttle and 10-day per-symbol stop-out cooldown.

### Euan Sinclair Lens (Left-Tail Truncation & Informed Liquidation Microstructure)
- **Institutional Liquidation Persistence:** When a stock triggers a high-delivery absorption candle and still breaches `-1.00 ATR` un-ratcheted, institutional buyers have been run over by larger informed distribution. Institutional sell programs in Indian F&O blue chips typically persist for 5–10 trading sessions. Enforcing a **10-trading-day per-symbol cooldown** eliminates repeat adverse-selection entries like `TITAN` (`Jan/Feb 2026`) and `VBL` (`Mar 2024`).
- **Stealth-Bear Tail Truncation:** Halting entries when *both* `nifty_close < nifty_ema50` AND `breadth_50 < 0.40` (or `nifty_close < nifty_ema200`) prevents multi-trade loss cascades where cross-stock correlation spikes toward `1.0`.

### Dr. Marcos López de Prado Lens (Zero Lookahead & Zero Curve-Fitting)
- **Strict Day $T$ Close Sealing:** `nifty_ema50`, `nifty_ema200`, and `breadth_50` are computed strictly on split-adjusted bars sealed at Day $T$ Close (`15:30 IST`). Day $T+1$ Close is never accessed.
- **Fixed Institutional Priors (Zero Grid Search):** Uses canonical, un-optimized institutional thresholds (`EMA50`, `EMA200`, `40%` breadth breakdown, `10` trading days = 2 weeks cooldown, `0.50x` half-size throttle). No parameter sweeping over `[0.32, 0.35, 0.38, ...]` or `[5, 7, 10, 12, 15]` is permitted.

### Kailash Nadh Lens (Radical Simplicity)
- Uses `nifty_ema50` (already computed in `dual_sleeve_runner.py:39`), `breadth_50` (1 Polars `group_by("date").agg(...)`), and a simple `Dict[str, int]` symbol-to-cooldown-date map. Zero new dependencies or external data feeds.

---

## 3. Scope vs. Negative Scope

### What Is Needed (Backend Scope Only — Strict Frontend/Backend Isolation)
1. **Top-65 Internal Breadth Computation (`src/engine/dual_sleeve_runner.py` & `src/execution/daily_scanner.py`):**
   - Compute `breadth_50` on each date $T$: fraction of active `TOP65_LIQUID_FO_SYMBOLS` with `close > ema50` (strictly Day $T$ Close, split-adjusted).
   - Attach `breadth_50` alongside `nifty_close`, `nifty_ema50`, and `nifty_ema200` inside `compute_benchmark_realized_volatility()`.
2. **Two-Factor Macro Regime Classifier (`classify_macro_regime` pure function):**
   - **State 1 — `BEAR_HALT` (`scaler = 0.0`):** `nifty_close < nifty_ema200` OR (`nifty_close < nifty_ema50` AND `breadth_50 < 0.40`). Removes the weakened `0.975 * EMA200` buffer.
   - **State 2 — `CAUTION_THROTTLE` (`scaler = 0.50`):** `nifty_close >= nifty_ema200` AND `nifty_close < nifty_ema50` AND `breadth_50 >= 0.40`. Halves effective risk & position cap (`vol_scaler *= 0.50`) and admits only Tier 1 Super Leaders (`rank_rs_63 >= 0.80`).
   - **State 3 — `BULL_FULL` (`scaler = 1.00`):** `nifty_close >= nifty_ema200` AND `nifty_close >= nifty_ema50`.
3. **10-Trading-Day Per-Symbol Stop-Out Cooldown (`src/engine/dual_sleeve_runner.py`, `src/execution/portfolio_ledger.py`, `src/execution/daily_scanner.py`):**
   - Track the last un-ratcheted lower-barrier stop-out trading-day index (backtest) or date (live `trades.json` in `PortfolioLedger`) per symbol.
   - Reject new candidate entries for symbol $S$ while fewer than `10` trading sessions have elapsed since its last un-ratcheted stop-out.
   - Surface active symbol cooldown rejections in `daily_scanner.py`'s `candidate_audit_log` (`REJECTED_STOPOUT_COOLDOWN`).
4. **Honest Multi-Trial Accounting:**
   - Increment `num_trials` to **`47`** and evaluate strictly on **Horizon B (3-Year Purged Walk-Forward OOS)** independently against Honest Baseline 7.4 (since Experiment 1 was rejected).

### What Is NOT Needed (Negative Scope)
- **NO** grid search over breadth cutoffs (`35%` vs `40%` vs `45%`) or cooldown lengths (`5d` vs `10d` vs `15d`).
- **NO** changes to exit barriers or trailing ratchets (strictly isolated to Experiment 3).
- **NO** short selling or index hedging derivatives (cash-delivery long-only ₹5L account).
- **NO** external VIX/breadth APIs or frontend HTML/CSS/JS changes.
- **NO** cash sweeps or non-Top-65 stocks.

---

## 4. Mathematical Specifications

Let $T$ be the signal evaluation date (15:30 IST Close) with split-adjusted equal-weight benchmark $I_T$:
1. **Cross-Sectional Internal Breadth:**
   $$B_{50, T} = \frac{1}{|U_T|} \sum_{s \in U_T} \mathbb{I}\!\left(\text{Close}_{s, T} > \text{EMA}_{50}(s, T)\right), \quad U_T \subseteq \text{TOP65\_LIQUID\_FO\_SYMBOLS}$$
2. **Two-Factor Macro Multiplier:**
   $$M_T = \begin{cases} 0.00 & \text{if } I_T < \text{EMA}_{200}(I, T) \;\lor\; \bigl(I_T < \text{EMA}_{50}(I, T) \land B_{50, T} < 0.40\bigr) \\ 0.50 & \text{if } I_T \ge \text{EMA}_{200}(I, T) \land I_T < \text{EMA}_{50}(I, T) \land B_{50, T} \ge 0.40 \quad (\text{Tier 1 RS } \ge 0.80 \text{ only}) \\ 1.00 & \text{if } I_T \ge \text{EMA}_{200}(I, T) \land I_T \ge \text{EMA}_{50}(I, T) \end{cases}$$
3. **Per-Symbol Stop-Out Cooldown Gate:**
   $$\text{Eligible}(s, T) = \mathbb{I}\!\left(\text{TradingDays}\!\left(t^{\text{stop}}_{s}, T\right) \ge 10\right)$$
   where $t^{\text{stop}}_{s}$ is the exit date of symbol $s$'s most recent un-ratcheted lower-barrier loss (`net_pnl < 0` and `not is_ratcheted`).

---

## 5. Acceptance Criteria & Pass/Fail Gates (Evaluated Strictly on Horizon B: 3Y Walk-Forward OOS)

| Gate ID | Horizon B (3Y OOS) Metric | Prior Benchmark (B7.4) | Experiment 2 Pass Gate |
|---|---|---|---|
| **AC-0048-1** | **Zero Future Lookahead** | Verified | Perturbing Day $T+1$ Close produces zero change in Day $T$ `breadth_50`, `M_T`, or Day $T+1$ Open admission |
| **AC-0048-2** | **Cooldown Enforcement** | None | Zero un-ratcheted stop-out symbols re-entered within `< 10` trading sessions (e.g., `TITAN` 2026-02-02 blocked) |
| **AC-0048-3** | **3Y OOS Max Drawdown Reduction** | `6.43%` | **$\le 5.20\%$** (strictly improves drawdown containment by $\ge 120\text{ bps}$) |
| **AC-0048-4** | **3Y OOS Calmar Ratio Lift** | `2.18` | **$\ge 2.65$** ($\ge +20\%$ Calmar improvement over Baseline 7.4) |
| **AC-0048-5** | **2026 OOS Expectancy & Alpha Decay** | `-0.0876 ATR`, `0.42` | 2026 OOS Expectancy **$> 0.000\text{ ATR}$** and Decay Ratio **$\ge 0.60$** |
| **AC-0048-6** | **3Y OOS Trade Velocity Preservation** | `122 trades` | **$\ge 65\text{ trades}$** across 36 months (avoids over-filtering starvation) |
| **AC-0048-7** | **Live Scanner & Ledger Parity** | Partial | `daily_scanner.py` enforces identical `classify_macro_regime` + `REJECTED_STOPOUT_COOLDOWN` |
| **AC-0048-8** | **Honest Trial Accounting** | `num_trials = 45/46` | `num_trials = 47` propagated into DSR and static API contracts |

> **Kill Rule:** If Experiment 2 reduces 3Y OOS CAGR disproportionately such that OOS Calmar fails to improve by $\ge +15\%$ over the immediately preceding accepted baseline, or drops 3Y OOS trade count below `65`, **REJECT** and record negative knowledge in `specs/changes/0048-*.md`.
