# Test Spec / Golden Eval: 0016 High-Recall Structural Pullback Engine & Path-Dependent Barrier Symmetry
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants for Baseline 3.0

- **Document Version:** 1.0.0
- **Status:** Frozen & Verified (5/5 Passing)
- **Requirement Mapping:** [`specs/requirements/0016-high-recall-pullback-engine.md`](file:///d:/Code/qtrade/specs/requirements/0016-high-recall-pullback-engine.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: High-Recall Signal & Institutional Absorption Candle Verification (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** Spec §3.3 & Spec §4.1

- **Given:**
  - Historical daily bars for liquid F&O equities up to Day $T$ close (15:30 IST) with columns: `close`, `high`, `low`, `ema50`, `sma20`, `rsi3`, `bb_lower20`, `delivery_ratio`.
- **When:**
  - `generate_pullback_signals(df)` evaluates candidates on Day $T$ close.
- **Then:**
  - Signal triggers if and only if:
    1. Primary Trend: $Close_T > EMA_{50}(Close)_T$.
    2. Pullback Trigger: $Close_T < SMA_{20}(Close)_T$ AND ($RSI_3 \le 35.0$ OR $Close_T < BB_{lower20}$).
    3. Institutional Volume: $\text{Delivery Ratio}_T > 1.10$.
    4. Candle Absorption Footprint: $\frac{Close_T - Low_T}{High_T - Low_T} \ge 0.40$ (Close finishes in upper 40% of the day's range, confirming buying absorption).
  - A falling-knife bar that closes near its low ($\frac{Close_T - Low_T}{High_T - Low_T} < 0.40$) must be strictly **rejected**, even if RSI is oversold.
  - Strict Anti-Lookahead: Future bars (Day $T+1$ open/high/low/close) are never referenced in signal calculation.

---

### Scenario 2: Path-Dependent Breakeven Stop Ratchet & Gap Execution (Euan Sinclair Lens)
**Requirement Mapping:** Spec §3.2 & Spec §4.2

- **Given:**
  - A position entered at Day $T+1$ Market Open at fill price $P_0 = Open \times (1.0 + 0.0010)$.
  - Upper Barrier: $R^+ = P_0 + 1.75 \times ATR_{14}$.
  - Initial Lower Barrier: $R^- = P_0 - 1.0 \times ATR_{14}$.
  - Vertical Horizon: 5 trading days.
- **When:**
  - On Day $T+2$, high reaches or exceeds $P_0 + 1.0 \times ATR_{14}$ (favorable excursion).
- **Then:**
  - The lower barrier dynamically ratchets to $P_0 \times (1.0 + \text{slippage}) + \text{friction}$ (breakeven floor).
- **When:**
  - On Day $T+3$, price rolls over and breaches the ratcheted lower barrier.
- **Then:**
  - Position exits at the ratcheted breakeven price with zero net capital loss (protecting open profit and eliminating negative skewness).
- **When:**
  - On Day $T+2$, market opens with an adverse gap below the initial stop ($Open < R^-$ before any ratchet).
- **Then:**
  - Exit fill price must be $Open \times (1.0 - 0.0010)$, absorbing the real gap loss (never filling at the theoretical barrier).

---

### Scenario 3: Dynamic Risk Protocol & Deadlock Elimination (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** Spec §3.1 & Spec §4.1

- **Given:**
  - Starting account equity ₹5,00,000.
  - Account equity experiences an initial drawdown exceeding 6.0% (e.g., ₹32,000 drawdown).
- **When:**
  - `simulate_portfolio_backtest()` evaluates candidate signals after a 15-trading-day cool-off period or during recovery.
- **Then:**
  - The engine must **not** enter a permanent 5-year deadlock.
  - It resumes capital allocation with risk de-leveraging (0.5% risk per trade instead of 1.0%) until equity recovers.
  - Allocations continue actively across subsequent years (2022 through 2026).

---

### Scenario 4: 5-Year Empirical Ground-Truth Master Simulation (Baseline 3.0 on 215,495 Bars)
**Requirement Mapping:** Spec §3.4 & Spec §5 (Dr. Marcos López de Prado Lens)

- **Given:**
  - The complete 5-year authentic Bhavcopy dataset (`data/parquet/fo_daily_bars/`) containing 215,495 daily bars across 178 liquid NSE F&O stocks (October 2021 – October 2026).
- **When:**
  - Master simulation executes Baseline 3.0 across the full 5-year horizon.
- **Then:**
  - **Sample Trade Count:** $N \ge 350$ completed trades spanning 2021 through 2026 (decisively eliminating the 35-trade coma).
  - **Profit Factor:** $\ge 1.00$ (gross gains equal or exceed gross losses, breaking the negative skewness trap).
  - **Net Mathematical Expectancy:** $E_{net} \ge -0.05 \text{ ATR}$ (a decisive improvement over Baseline 2.0's $-0.239 \text{ ATR}$).
  - **Max Portfolio Drawdown:** $\le 15.0\%$ of account equity across the full 5-year period.
  - **Active Trading Span:** Trades must be distributed across all 5 years (2021, 2022, 2023, 2024, 2025, 2026).

---

### Scenario 5: Static API Contract & Scorecard Production Invariant (Kailash Nadh Ground-Truth Law)
**Requirement Mapping:** Spec §3.4 & [AGENTS.md §Anti-Vanity Testing](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Output directory `data/static/api/v1/`.
- **When:**
  - `execute_full_benchmark_suite()` updates Baseline 3.0 on disk.
- **Then:**
  - `baseline_metrics.json` reflects Baseline 3.0 with non-null, real empirical metrics ($N \ge 350$).
  - `experiments_scorecard.json` reflects the updated Baseline 3.0 comparison matrix.
  - `data/static/js/preloaded_data.js` is automatically regenerated as valid JavaScript.
