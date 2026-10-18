# Test Spec: 0011 Dynamic Capital Sizing Engine
## Frozen Golden Eval for Volatility Parity & Risk Budgeting Allocation

### Scenario 1: Volatility Parity Sizing & Equalized Dollar Risk (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** [specs/requirements/0011-dynamic-capital-sizing.md §2](file:///d:/Code/qtrade/specs/requirements/0011-dynamic-capital-sizing.md#L20-L40)

- **Given:**
  - Current portfolio equity of ₹5,00,000 with ₹5,00,000 available cash.
  - Candidate A (High Volatility): `next_open` = ₹1,000.0, `atr14` = ₹50.0 (5.0% ATR).
  - Candidate B (Low Volatility): `next_open` = ₹1,000.0, `atr14` = ₹20.0 (2.0% ATR).
- **When:**
  - `simulate_portfolio_backtest` is evaluated with `sizing_mode="volatility_parity"` and `risk_per_trade_pct=0.01` (1.0% risk budget = ₹5,000).
- **Then:**
  - Candidate A is allocated $\lfloor 5000 / 50 \rfloor = 100$ shares.
  - Candidate B is allocated $\lfloor 5000 / 20 \rfloor = 250$ shares.
  - Dollar stop loss ($1.0 \times ATR_{14} \times \text{shares}$) is exactly ₹5,000 for both candidates, achieving complete dollar risk parity across disparate volatility regimes.

---

### Scenario 2: Institutional Exposure Caps & Zero-Leverage Invariant
**Requirement Mapping:** [specs/requirements/0011-dynamic-capital-sizing.md §2](file:///d:/Code/qtrade/specs/requirements/0011-dynamic-capital-sizing.md#L30-L38)

- **Given:**
  - Current portfolio equity of ₹5,00,000.
  - Candidate C (Ultra-low Volatility): `next_open` = ₹500.0, `atr14` = ₹2.0 (unconstrained shares would be 2,500 shares = ₹12,50,000, exceeding portfolio equity).
- **When:**
  - Volatility parity sizing is evaluated.
- **Then:**
  - Allocated capital is strictly capped at $\le 25\%$ of current portfolio equity ($\text{Shares} \times P_{\text{buy}} \le ₹1,25,000$).
  - Shares for Candidate C must not exceed $\lfloor 125,000 / (500 \times 1.0010) \rfloor = 249$ shares.
  - Total invested capital must strictly never exceed available cash (zero borrowing/margin).

---

### Scenario 3: Backward Compatibility with Fixed Tranche Sizing
**Requirement Mapping:** [specs/requirements/0011-dynamic-capital-sizing.md §2](file:///d:/Code/qtrade/specs/requirements/0011-dynamic-capital-sizing.md#L20-L40)

- **Given:**
  - Candidate signals and portfolio state.
- **When:**
  - `simulate_portfolio_backtest` is executed with `sizing_mode="fixed"` (or default parameter).
- **Then:**
  - Output positions and share counts are mathematically identical to existing 5 equal ₹1L tranches (`shares = tranche_size // buy_fill`).
  - Zero regressions across existing baseline tests (`tests/test_zero_ml_baseline.py`, `tests/test_tournament.py`, `tests/test_0010_pullback.py`).

---

### Scenario 4: 5-Year Empirical Simulation & Performance Win (Sinclair & Chan Lenses)
**Requirement Mapping:** [specs/requirements/0011-dynamic-capital-sizing.md §4](file:///d:/Code/qtrade/specs/requirements/0011-dynamic-capital-sizing.md#L62-L73)

- **Given:**
  - Full 5-year empirical dataset (`data/parquet/daily_bars`).
- **When:**
  - `run_experiment_simulation` is executed for `baseline_pullback` with `sizing_mode="volatility_parity"` and `n_trials=2`.
- **Then:**
  - Calmar Ratio improves over fixed-tranche Baseline 2.0 (`0.25`) to $\ge 0.30$.
  - Maximum Portfolio Drawdown remains strictly bounded $\le 2.50\%$.
  - Profit Factor remains $\ge 1.40$.
  - Sample trade count is $\ge 40$.

---

### Scenario 5: Multiple Testing Tracking & Production Static API Export (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** [specs/requirements/0011-dynamic-capital-sizing.md §3](file:///d:/Code/qtrade/specs/requirements/0011-dynamic-capital-sizing.md#L55-L60)

- **Given:**
  - The volatility parity experiment results.
- **When:**
  - DSR is evaluated with cumulative trials $N=2$.
- **Then:**
  - Deflated Sharpe Ratio must remain $\ge 0.85$, confirming the sizing improvement is not an artifact of multiple trial snooping.
  - Exported static API files (`experiments_scorecard.json`) register `volatility_parity` with full metrics.
