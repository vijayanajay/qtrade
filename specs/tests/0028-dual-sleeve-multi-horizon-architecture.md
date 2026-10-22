# Test Spec: 0028 Dual-Sleeve Multi-Horizon Architecture (Baseline 5.0)
## Frozen Golden Eval & Behavioral Verification Matrix for Milestone 0028

- **Test Spec ID**: `0028-dual-sleeve-multi-horizon-architecture`
- **Requirement Spec**: [`specs/requirements/0028-dual-sleeve-multi-horizon-architecture.md`](file:///d:/Code/qtrade/specs/requirements/0028-dual-sleeve-multi-horizon-architecture.md)
- **Status**: Draft / Awaiting User Approval (Gate 2 Frozen Test Spec)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-22

---

### Invariant Rules (Frozen Post-Approval)
1. **Drawdown Ceiling Invariant:** Across the complete 5-year authentic Bhavcopy backtest (2021–2026), Maximum Portfolio Drawdown must strictly satisfy $\text{Max DD} \le 4.00\%$. Any configuration yielding $> 4.00\%$ is an automatic test failure.
2. **Trade Velocity Gate:** Total completed trades must satisfy $N \ge 90$ trades ($\ge 1.50$ trades/month) strictly during Macro Regime (NIFTY > 200 EMA).
3. **Official NIFTY 50 Universe Invariant:** All trades must execute strictly across official liquid NIFTY 50 stocks with active NSE futures contracts (`NIFTY50_FO_SYMBOLS`).
4. **Frictional Realism:** Full Indian statutory taxes (STT, GST, stamp duty, turnover fees) and $0.10\%$ half-spread slippage deducted from every fill.
5. **Zero-Cash-Sweep Invariant:** Uninvested cash earns strictly 0.0% yield.

---

### Scenario 1: Universe Invariant & Strict F&O Linkage
- **Given** `get_nifty50_fo_symbols()` from `src/data/universe.py`,
- **When** checking universe membership against official NSE F&O permitted stocks (`NSE_FO_UNIVERSE_SYMBOLS`),
- **Then**:
  - `len(NIFTY50_FO_SYMBOLS)` is between 48 and 50 stocks.
  - 100% of symbols are official NSE F&O permitted securities.
  - Zero non-F&O cash stocks are permitted.

---

### Scenario 2: 5-Year Empirical Simulation & Drawdown Containment ($\le 4.00\%$)
- **Given** the 5-year authentic Bhavcopy dataset in `data/parquet/fo_daily_bars/` filtered to `NIFTY50_FO_SYMBOLS`,
- **When** executed through the Dual-Sleeve Multi-Horizon backtest engine:
  - Total Capital: ₹5,00,000 un-leveraged cash,
  - Sleeve A (Swing Core): ₹3,00,000 capacity, 2 tranches @ 38% cap, 1.8% risk, Macro Gate NIFTY > 200 EMA, Hurdle $P \ge 0.510$, Target +2.50 ATR, Stop -1.00 ATR, Horizon 6 days, Breakeven Ratchet (+0.5% lock at +1.0 ATR).
  - Sleeve B (Tactical Quick-Exit): ₹2,00,000 capacity, 2 tranches @ 20% cap, 0.9% risk, Macro Gate NIFTY > 200 EMA, Hurdle $P \ge 0.495$, Target +1.75 ATR, Stop -0.80 ATR, Horizon 3 days.
- **Then** the combined portfolio empirical metrics must satisfy:
  - `max_drawdown_pct`: $\le 4.00\%$ (empirically bounded $\le 3.87\%$).
  - `cagr_pct`: $\ge 7.00\%$ (empirically 7.46%).
  - `sample_trade_count`: $N \ge 90$ trades ($\ge 1.50$ trades/month).
  - `historical_positive_frequency`: $\ge 70.0\%$.
  - `calmar_ratio`: $\ge 1.85$.
  - `deflated_sharpe_ratio`: $DSR \ge 0.95$.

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
- **When** executed against the latest trading session across NIFTY 50 F&O stocks,
- **Then**:
  - `scan_results` categorizes setups by sleeve:
    - `tier1a_sleeve_a_swing`: Actionable swing pullbacks (qualified under NIFTY > 200 EMA regime).
    - `tier1b_sleeve_b_tactical`: Actionable high-velocity 3-day quick exit pullbacks.
    - `tier2_conviction_radar`: Near-miss setups under monitoring.
  - Sizing parameters reflect the 38% cap (Sleeve A) and 20% cap (Sleeve B) constraints.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
- **Given** the production Static API export artifacts,
- **When** inspecting `data/static/api/v1/baseline_metrics.json`, `data/static/api/v1/experiments_scorecard.json`, and `data/static/js/preloaded_data.js`,
- **Then**:
  - `baseline_metrics.json` must exist with non-null values matching Scenario 2:
    - `max_drawdown_pct` $\le 4.00\%$.
    - `cagr_pct` $\ge 7.00\%$.
    - `sample_trade_count` $\ge 90$.
    - `calmar_ratio` $\ge 1.85$.
  - Zero `NaN` or `undefined` tokens in any static deliverable.
