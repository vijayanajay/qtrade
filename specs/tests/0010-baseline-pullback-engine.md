# Test Spec: 0010 Baseline 2.0 Institutional Pullback Engine
## Frozen Golden Eval for Primary Mean-Reversion Benchmark

### Scenario 1: Deep Pullback Signal & Anti-Lookahead Verification
**Requirement Mapping:** [specs/requirements/0010-baseline-pullback-engine.md §2](file:///d:/Code/qtrade/specs/requirements/0010-baseline-pullback-engine.md#L20-L30)

- **Given:**
  - Historical daily bars for liquid Top NSE constituents up to Day $T$ market close (15:30 IST).
- **When:**
  - `generate_pullback_signals(df, rsi_threshold=30.0, delivery_ratio_threshold=1.25)` is evaluated on Day $T$ close.
- **Then:**
  - Signal triggers if and only if:
    1. $Close_T > EMA_{50}(Close)_T$
    2. $RSI_3 \le 30.0$ OR $Close_T < \text{Lower Bollinger Band}(20, 2.0)_T$
    3. $\text{Delivery Ratio}_T > 1.25$
    4. $\text{is\_top100\_eligible} == \text{True}$
  - Strictly zero future bars (Day $T+1$ open/high/low/close) are accessed or leaked during signal calculation.

---

### Scenario 2: Asymmetric Triple Barrier & Gap-Stop Execution (Chan & Sinclair Lenses)
**Requirement Mapping:** [specs/requirements/0010-baseline-pullback-engine.md §2](file:///d:/Code/qtrade/specs/requirements/0010-baseline-pullback-engine.md#L31-L40)

- **Given:**
  - A trade entered at Day $T+1$ Market Open at fill price $P_0 = Open \times (1.0 + 0.0010)$.
  - Upper Barrier $= P_0 + 2.0 \times ATR_{14}$.
  - Lower Barrier $= P_0 - 1.0 \times ATR_{14}$.
  - Vertical Horizon $= 5$ trading days.
- **When:**
  - On Day $T+2$, market opens with an adverse gap below the stop ($Open < \text{Lower Barrier}$).
- **Then:**
  - Exit fill price must be $Open \times (1.0 - 0.0010)$, absorbing the full gap loss (never filling at theoretical barrier).
- **When:**
  - On Day $T+2$, high reaches the Upper Barrier.
- **Then:**
  - Exit fill price is $\text{Upper Barrier} \times (1.0 - 0.0010)$, yielding outcome label $+1$.
- **When:**
  - Position reaches Day 5 without touching either barrier.
- **Then:**
  - Trade exits at Day 5 Close with slippage deduction, outcome label $0$.

---

### Scenario 3: Frictional Survival & Net Expectancy Audit (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** [specs/requirements/0010-baseline-pullback-engine.md §3](file:///d:/Code/qtrade/specs/requirements/0010-baseline-pullback-engine.md#L45-L55)

- **Given:**
  - Completed trades from the 5-year simulation run across ₹5,00,000 initial capital.
- **When:**
  - All Indian statutory taxes (STT 0.10%, Stamp Duty 0.015%, Exchange charges 0.00345%, SEBI fees 0.0001%, GST 18%) and 0.10% entry/exit half-spread slippage are deducted.
- **Then:**
  - Gross Profit Factor must exceed $1.20$.
  - Net Expectancy per trade must improve over the retiring breakout baseline ($-0.173 \text{ ATR}$) to $> 0.0 \text{ ATR}$.
  - Max portfolio drawdown must remain strictly bounded $\le 5.0\%$ (₹25,000).

---

### Scenario 4: Master Baseline 2.0 Elevation & 5-Year Scorecard Population
**Requirement Mapping:** [specs/requirements/0010-baseline-pullback-engine.md §4](file:///d:/Code/qtrade/specs/requirements/0010-baseline-pullback-engine.md#L65-L75)

- **Given:**
  - Full 5-year empirical daily bars dataset (`data/parquet/daily_bars`).
- **When:**
  - Master simulation is executed with `experiment_name="baseline_pullback"` and $N_{\text{trials}} = 1$.
- **Then:**
  - Updates `BASELINE.md §3` with the new primary benchmark values.
  - Updates `BASELINE.md §5` establishing Baseline 2.0 alongside the retiring legacy breakout metrics.
  - Exports updated static API contracts to `data/static/api/v1/` and `data/static/js/preloaded_data.js`.

---

### Scenario 5: Kailash Nadh Production Artifact Invariant & Live Browser Verification
**Requirement Mapping:** [AGENTS.md §Anti-Vanity Testing & Ground-Truth Runtime Law](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - The generated production files in `data/static/`.
- **When:**
  - Production artifacts are inspected directly on disk.
- **Then:**
  - `baseline_metrics.json` must reflect the new Baseline 2.0 metrics with non-null values.
  - `historical_trades.json` must contain $\ge 40$ completed pullback trades with Chan friction breakdowns.
  - `equity_curve.json` must contain $\ge 1,000$ points with max drawdown $\le 5.0\%$.
- **When:**
  - `data/static/index.html` is opened in a live browser engine under `file:///`.
- **Then:**
  - Metric cards, Canvas equity chart, scorecard table, and trade ledger must render populated values with zero console errors.
