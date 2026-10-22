# Test Spec: 0027 NIFTY 50 Breadth & Hurdle Calibration (Baseline 4.0)
## Frozen Golden Eval & Behavioral Verification Matrix for Milestone 0027

- **Test Spec ID**: `0027-nifty50-breadth-and-hurdle-calibration`
- **Requirement Spec**: [`specs/requirements/0027-nifty50-breadth-and-hurdle-calibration.md`](file:///d:/Code/qtrade/specs/requirements/0027-nifty50-breadth-and-hurdle-calibration.md)
- **Status**: Draft / Awaiting User Approval (Gate 2 Frozen Test Spec)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-22

---

### Invariant Rules (Frozen Post-Approval)
1. **Official NIFTY 50 Universe Invariant:** All Baseline 4.0 simulations and scanner runs must execute strictly across the official 49 liquid NIFTY 50 stocks with linked NSE futures (`NIFTY50_FO_SYMBOLS`).
2. **Real Bhavcopy Execution:** Simulations must run exclusively against authentic parsed Bhavcopy daily bars in `data/parquet/fo_daily_bars/`.
3. **Trade Velocity Gate:** Completed 5-year trades must satisfy $110 \le N \le 125$ (~1.83 to 2.08 trades/month).
4. **Frictional Realism:** Metrics must reflect full Indian statutory taxes (STT, GST, stamp duty, turnover fees) and $0.10\%$ half-spread slippage.

---

### Scenario 1: NIFTY 50 Universe Invariant & Strict F&O Linkage
- **Given** the official NIFTY 50 stock list `NIFTY50_FO_SYMBOLS` from `src/data/universe.py`,
- **When** checking universe membership against official NSE F&O permitted stocks (`NSE_FO_UNIVERSE_SYMBOLS`),
- **Then**:
  - `len(NIFTY50_FO_SYMBOLS)` is between 48 and 50 (empirically 49 symbols).
  - Every symbol in `NIFTY50_FO_SYMBOLS` is present in `NSE_FO_UNIVERSE_SYMBOLS`.
  - Zero non-F&O cash stocks are permitted.

---

### Scenario 2: 5-Year Empirical Simulation & Compounding Invariants (Baseline 4.0)
- **Given** the 5-year authentic Bhavcopy dataset in `data/parquet/fo_daily_bars/` filtered to `NIFTY50_FO_SYMBOLS`,
- **When** executed through `run_experiment_simulation` with Baseline 4.0 parameters:
  - `sizing_mode = "continuous_meta"`,
  - `num_tranches = 3`,
  - `max_position_equity_pct = 0.50`,
  - `risk_per_trade_pct = 0.015`,
  - `upper_mult = 2.50`,
  - `lower_mult = 1.00`,
  - `vertical_days = 6`,
  - `meta_prob_cutoff = 0.540`,
- **Then** the empirical metrics must satisfy:
  - `sample_trade_count`: $110 \le N \le 125$ (empirically 115 trades, ~1.92 trades/month).
  - `cagr_pct`: $\ge 8.50\%$ (empirically 9.44%).
  - `max_drawdown_pct`: $\le 7.50\%$ (empirically 6.93%, ₹46,200 on ₹5L capital).
  - `historical_positive_frequency`: $\ge 68.0\%$ (empirically 70.4%, 81 wins / 34 losses).
  - `profit_factor`: $\ge 2.20$ (empirically 2.44).
  - `net_expectancy_atr`: $\ge +0.25\text{ ATR}$ (empirically +0.3061 ATR).
  - `calmar_ratio`: $\ge 1.25$ (empirically 1.36).
  - `deflated_sharpe_ratio`: $DSR \ge 0.95$ (empirically 1.000).
  - `oos_profitable_years`: $\ge 3$ of 5 years (empirically 3 of 5 years).

---

### Scenario 3: Target Barrier Asymmetry & Breakeven Stop Ratchet
- **Given** the completed trades list from Scenario 2,
- **When** evaluating individual trade payoff profiles,
- **Then**:
  - At least 20 trades hit the expanded 2.50 ATR target (net PnL $\ge 2.20\text{ ATR}$ after friction/slippage).
  - Every non-gap trade with an activated Breakeven Stop Ratchet (highest price during trade $\ge +1.0\text{ ATR}$) sustained a net loss of no worse than $-0.50\text{ ATR}$, strictly avoiding full $-1.0\text{ ATR}$ lower barrier touch.

---

### Scenario 4: Daily Scanner & Cockpit Ingestion Alignment
- **Given** `run_daily_conviction_scan()` in `src/execution/daily_scanner.py`,
- **When** executed against the latest trading session across NIFTY 50 F&O stocks,
- **Then**:
  - `scan_results["total_universe_scanned"]` is between 47 and 50 stocks (accounting for trading holidays or corporate halts).
  - Actionable buy candidates (Tier 1) require `meta_prob >= 0.540`.
  - Tier 2 near-miss radar captures setups with $0.520 \le \text{meta\_prob} < 0.540$.
  - Position sizing reflects 3 tranches with 50% single position equity cap.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
- **Given** the production Static API export artifacts,
- **When** inspecting `data/static/api/v1/baseline_metrics.json`, `data/static/api/v1/experiments_scorecard.json`, and `data/static/js/preloaded_data.js`,
- **Then**:
  - `baseline_metrics.json` must exist with non-null values matching Scenario 2:
    - `cagr_pct` between $8.5$ and $10.5$.
    - `max_drawdown_pct` between $6.0$ and $7.5$.
    - `historical_positive_frequency` between $68.0$ and $73.0$.
    - `profit_factor` between $2.2$ and $2.8$.
    - `sample_trade_count` between $110$ and $125$.
  - `data/static/api/v1/historical_trades.json` contains the matching 115 completed trades.
  - Zero `NaN` or `undefined` tokens in any static deliverable.
