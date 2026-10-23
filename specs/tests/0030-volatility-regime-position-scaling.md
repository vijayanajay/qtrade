# Test Spec: 0030 Volatility-Regime Position Scaling (Baseline 6.1)
## Frozen Golden Eval & Behavioral Verification Matrix for Milestone 0030

- **Test Spec ID**: `0030-volatility-regime-position-scaling`
- **Requirement Spec**: [`specs/requirements/0030-volatility-regime-position-scaling.md`](file:///d:/Code/qtrade/specs/requirements/0030-volatility-regime-position-scaling.md)
- **Status**: Draft / Awaiting User Approval (Gate 2 Frozen Test Spec)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-23

---

### Invariant Rules (Frozen Post-Approval)

1. **Drawdown Ceiling Invariant:** Across the complete 5-year authentic Bhavcopy backtest (2021–2026), Maximum Portfolio Drawdown must strictly satisfy $\text{Max DD} \le 5.10\%$ (empirically bounded at $4.95\%$ / ₹38,753). Any configuration yielding $> 5.10\%$ is an automatic test failure.
2. **Trade Velocity Gate:** Total completed trades must satisfy $N \ge 130$ trades ($\ge 2.16$ trades/month, empirically 135 trades / 2.25 trades/month).
3. **Portfolio Compounding Gate:** Portfolio CAGR must satisfy $\ge 11.20\%$ (empirically $11.30\%$), with 100% pure trading alpha under 0.0% uninvested cash yield (Strict Zero-Cash-Sweep Invariant).
4. **Calmar Capital Efficiency Gate:** Calmar ratio must satisfy $\ge 2.25$ (empirically $2.28$).
5. **Strict Anti-Lookahead Volatility Invariant:** Realized volatility on Day T Close must depend exclusively on price bars ending at or before Day T Close.
6. **Strict F&O Permitted Universe Invariant:** 100% of trades execute strictly across official Top 65 liquid NSE F&O permitted stocks (`TOP65_LIQUID_FO_SYMBOLS`).
7. **Frictional Realism:** Full Indian statutory taxes (STT, GST, stamp duty, turnover fees) and $0.10\%$ half-spread slippage deducted from every fill.

---

### Scenario 1: Realized Volatility Calculation & Anti-Lookahead Invariant
- **Given** the benchmark proxy daily bars in `df`,
- **When** calculating trailing 20-day annualized realized volatility $\sigma_{20}$ on Day T Close:
  $$\sigma_{20, t} = \sqrt{252} \times \text{std}\left(\ln\left(\frac{P_{t-i}}{P_{t-i-1}}\right)_{i=0}^{19}\right) \times 100\%$$
- **Then**:
  - `nifty_vol20` on Day T is completely independent of Day T+1 prices or returns (zero future leakage).
  - All values are strictly positive and non-null after the 20-day warm-up window.
  - Successfully categorizes dates into:
    - `Calm`: $\sigma_{20} \le 12.0\%$
    - `Normal`: $12.0\% < \sigma_{20} \le 22.0\%$
    - `Turbulent`: $\sigma_{20} > 22.0\%$

---

### Scenario 2: Asymmetric Volatility Regime Scaling Invariants
- **Given** a candidate pullback signal on Day T with LightGBM conviction $P$,
- **When** sizing the entry order for Day T+1 Open:
  - If $\sigma_{20} \le 12.0\%$ (Calm):
    - `vol_scaler` is exactly $1.25$.
    - Sleeve A single position cap expands to $40.0\%$ ($32.0\% \times 1.25$) and base risk to $2.0\%$ ($1.6\% \times 1.25$).
    - Sleeve B single position cap expands to $22.5\%$ ($18.0\% \times 1.25$) and base risk to $1.25\%$ ($1.0\% \times 1.25$).
  - If $\sigma_{20} > 22.0\%$ (Turbulent):
    - `vol_scaler` is exactly $0.70$.
    - Sleeve A cap contracts to $22.4\%$ ($32.0\% \times 0.70$) and base risk to $1.12\%$ ($1.6\% \times 0.70$).
    - Sleeve B cap contracts to $12.6\%$ ($18.0\% \times 0.70$) and base risk to $0.70\%$ ($1.0\% \times 0.70$).
  - If $12.0\% < \sigma_{20} \le 22.0\%$ (Normal):
    - `vol_scaler` is exactly $1.00$ (standard Baseline 6.0 sizing).
- **Then**:
  - The calculated share quantity strictly satisfies both dollar risk limits and single-position equity caps across all regimes.
  - Total order capital strictly respects available cash ($0.0\%$ margin/borrowing).

---

### Scenario 3: 5-Year Empirical Simulation & Performance Targets (Baseline 6.1)
- **Given** the 5-year authentic Bhavcopy dataset across `TOP65_LIQUID_FO_SYMBOLS` (2021–2026),
- **When** simulated through the Dual-Sleeve Multi-Horizon engine with Asymmetric Volatility Regime Scaling on ₹5,00,000 cash,
- **Then** the combined portfolio empirical metrics must satisfy:
  - `sample_trade_count`: $N \ge 130$ trades ($\ge 2.16$ trades/month).
  - `cagr_pct`: $\ge 11.20\%$ (empirically $11.30\%$).
  - `max_drawdown_pct`: $\le 5.10\%$ (empirically $4.95\%$).
  - `historical_positive_frequency`: $\ge 71.5\%$ (empirically $72.6\%$).
  - `profit_factor`: $\ge 2.90$ (empirically $2.96$).
  - `calmar_ratio`: $\ge 2.25$ (empirically $2.28$).
  - `deflated_sharpe_ratio`: $DSR \ge 0.95$ (empirically $1.000$).
  - `oos_profitable_years`: $5 \text{ of } 5 \text{ years}$ profitable.

---

### Scenario 4: Daily Scanner & Execution Cockpit Regime Ingestion
- **Given** `run_daily_conviction_scan()` in `src/execution/daily_scanner.py`,
- **When** executed against the latest trading session across Top 65 liquid F&O stocks,
- **Then**:
  - Scanner output explicitly reports:
    - Active benchmark realized volatility ($\sigma_{20}$).
    - Volatility regime status (`CALM [1.25x]`, `NORMAL [1.00x]`, or `TURBULENT [0.70x]`).
  - Sizing allocations for Tier 1A and Tier 1B candidate setups dynamically apply the active `vol_scaler`.
  - Maintains strict statutory SEBI descriptive phrasing (no predictive buy/sell advice or target claims).

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
- **Given** the production Static API export artifacts,
- **When** inspecting `data/static/api/v1/baseline_metrics.json`, `data/static/api/v1/experiments_scorecard.json`, `data/static/api/v1/historical_trades.json`, `data/static/api/v1/equity_curve.json`, and `data/static/js/preloaded_data.js`,
- **Then**:
  - `baseline_metrics.json` reflects Baseline 6.1:
    - `cagr_pct` $\ge 11.20\%$
    - `max_drawdown_pct` $\le 5.10\%$
    - `calmar_ratio` $\ge 2.25$
    - `sample_trade_count` $\ge 130$
  - `historical_trades.json` contains `total_count` $\ge 130$ and `total_trades` $\ge 130$.
  - `equity_curve.json` contains `point_count` $\ge 1000$ and `equity_points` $\ge 1000$.
  - Zero `NaN` or `undefined` tokens in any deliverable.
