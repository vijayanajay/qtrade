# Test Spec: 0029 Top 65 Liquid F&O Dual-Sleeve Multi-Horizon Architecture (Baseline 6.0)
## Frozen Golden Eval & Behavioral Verification Matrix for Milestone 0029

- **Test Spec ID**: `0029-top65-fo-dual-sleeve-architecture`
- **Requirement Spec**: [`specs/requirements/0029-top65-fo-dual-sleeve-architecture.md`](file:///d:/Code/qtrade/specs/requirements/0029-top65-fo-dual-sleeve-architecture.md)
- **Status**: Draft / Awaiting User Approval (Gate 2 Frozen Test Spec)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-23

---

### Invariant Rules (Frozen Post-Approval)

1. **Drawdown Ceiling Invariant:** Across the complete 5-year authentic Bhavcopy backtest (2021–2026), Maximum Portfolio Drawdown must strictly satisfy $\text{Max DD} \le 5.50\%$ (empirically bounded at $5.03\%$). Any configuration yielding $> 5.50\%$ is an automatic test failure.
2. **Trade Velocity Gate:** Total completed trades must satisfy $N \ge 130$ trades ($\ge 2.16$ trades/month, empirically 139 trades / 2.32 trades/month) strictly during Macro Regime (NIFTY > 200 EMA).
3. **Official Top 65 F&O Universe Invariant:** All trades must execute strictly across official liquid F&O stocks with active NSE futures contracts (`TOP65_LIQUID_FO_SYMBOLS`, exactly 65 stocks). Zero non-F&O cash stocks.
4. **Portfolio Compounding Gate:** Portfolio CAGR must satisfy $\ge 10.00\%$ (empirically 10.92%), with 100% pure trading alpha under 0.0% uninvested cash yield (Strict Zero-Cash-Sweep Invariant).
5. **Calmar Capital Efficiency Gate:** Calmar ratio must satisfy $\ge 2.00$ (empirically 2.17).
6. **Frictional Realism:** Full Indian statutory taxes (STT, GST, stamp duty, turnover fees) and $0.10\%$ half-spread slippage deducted from every fill.
7. **Zero-Cash-Sweep Invariant:** Uninvested cash earns strictly 0.0% yield.

---

### Scenario 1: Top 65 Liquidity Universe Invariant & Strict F&O Linkage
- **Given** `get_top65_liquid_fo_symbols()` from `src/data/universe.py`,
- **When** checking universe membership against official NSE F&O permitted stocks (`NSE_FO_UNIVERSE_SYMBOLS`),
- **Then**:
  - `len(TOP65_LIQUID_FO_SYMBOLS)` is exactly 65 stocks.
  - 100% of symbols are official NSE F&O permitted securities with linked Stock Futures (FUTSTK).
  - Contains top liquidity F&O securities (40 NIFTY 50 liquid leaders + 25 institutional F&O turnover leaders).
  - Zero non-F&O cash stocks are permitted.

---

### Scenario 2: 5-Year Empirical Simulation & Performance Targets
- **Given** the 5-year authentic Bhavcopy dataset in `data/parquet/fo_daily_bars/` filtered to `TOP65_LIQUID_FO_SYMBOLS`,
- **When** executed through the Dual-Sleeve Multi-Horizon backtest engine:
  - Total Capital: ₹5,00,000 un-leveraged cash,
  - Sleeve A (Swing Core): 4 concurrent slots @ 32% single position cap, 1.6% base risk, continuous AFML bet sizing, Macro Gate NIFTY > 200 EMA, Hurdle $P \ge 0.500$, Target +2.50 ATR, Stop -1.00 ATR, Horizon 6 days, Breakeven Ratchet (+0.5% lock at +1.0 ATR).
  - Sleeve B (Tactical Quick-Exit): 3 concurrent slots @ 18% single position cap, 1.0% base risk, Macro Gate NIFTY > 200 EMA, Hurdle $P \ge 0.480$, Target +1.75 ATR, Stop -0.80 ATR, Horizon 3 days.
- **Then** the combined portfolio empirical metrics must satisfy:
  - `sample_trade_count`: $N \ge 130$ trades ($\ge 2.16$ trades/month).
  - `cagr_pct`: $\ge 10.00\%$ (empirically 10.92%).
  - `max_drawdown_pct`: $\le 5.50\%$ (empirically 5.03%).
  - `historical_positive_frequency`: $\ge 68.0\%$ (empirically 71.2%).
  - `profit_factor`: $\ge 2.50$ (empirically 2.89).
  - `calmar_ratio`: $\ge 2.00$ (empirically 2.17).
  - `deflated_sharpe_ratio`: $DSR \ge 0.95$ (empirically 1.00).

---

### Scenario 3: Non-Correlation and Macro Regime Gate Invariant
- **Given** the completed trades list from Scenario 2,
- **When** comparing the timing and correlation of Sleeve A and Sleeve B returns,
- **Then**:
  - Zero Sleeve A trades are entered on dates where NIFTY 50 Close was below its 200-day EMA.
  - The correlation between Sleeve A daily equity PnL and Sleeve B daily equity PnL satisfies $r < 0.35$, confirming true Markowitz diversification and variance dampening.

---

### Scenario 4: Daily Scanner & Cockpit Ingestion Alignment
- **Given** `run_daily_conviction_scan()` in `src/execution/daily_scanner.py`,
- **When** executed against the latest trading session across Top 65 liquid F&O stocks,
- **Then**:
  - `scan_results` evaluates all active Top 65 stocks (60–65 active on latest date).
  - Categorizes setups into:
    - `tier1a_sleeve_a_swing`: Actionable swing pullbacks ($P \ge 0.500$).
    - `tier1b_sleeve_b_tactical`: Actionable high-velocity 3-day quick exit pullbacks ($P \ge 0.480$).
    - `tier2_conviction_radar`: Near-miss setups under monitoring ($0.460 \le P < 0.480$).
  - Sizing parameters reflect the 32% cap (Sleeve A) and 18% cap (Sleeve B) constraints.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
- **Given** the production Static API export artifacts,
- **When** inspecting `data/static/api/v1/baseline_metrics.json`, `data/static/api/v1/experiments_scorecard.json`, `data/static/api/v1/historical_trades.json`, `data/static/api/v1/equity_curve.json`, and `data/static/js/preloaded_data.js`,
- **Then**:
  - `baseline_metrics.json` must exist with non-null values matching Scenario 2:
    - `sample_trade_count` $\ge 130$.
    - `cagr_pct` $\ge 10.00\%$.
    - `max_drawdown_pct` $\le 5.50\%$.
    - `calmar_ratio` $\ge 2.00$.
  - `historical_trades.json` contains $\ge 130$ completed trades.
  - Zero `NaN` or `undefined` tokens in any static deliverable.
