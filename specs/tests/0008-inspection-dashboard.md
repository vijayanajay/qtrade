# Gate 2 Frozen Test Spec: 0008-inspection-dashboard

## Title
Frozen Golden Eval & Behavioral Test Suite: Inspection Dashboard UI

- **Requirement Spec:** [specs/requirements/0008-inspection-dashboard.md](file:///d:/Code/qtrade/specs/requirements/0008-inspection-dashboard.md)
- **Status:** Proposed (Awaiting Gate 2 User Approval)
- **Immutable Rule:** Once approved, this test specification is **PERMANENTLY FROZEN**. No scenarios may be relaxed or modified during implementation to make broken code pass.

---

## Behavioral Test Scenarios

### Scenario 1: Semantic DOM Structure & Statutory Disclosure Banner (SEBI & Chan Lens)
**Requirement Mapping:** [specs/requirements/0008-inspection-dashboard.md §Scope](file:///d:/Code/qtrade/specs/requirements/0008-inspection-dashboard.md#L23-L45)

- **Given:**
  - The static dashboard HTML entry point at `data/static/index.html`.
- **When:**
  - The HTML document structure is inspected.
- **Then:**
  - Contains a prominent, non-dismissible statutory header (`#sebi-disclaimer-banner`) containing statutory SEBI past-observation disclosures.
  - Contains unique structural IDs:
    - `#metric-cards-container`: High-level baseline summary metrics.
    - `#equity-canvas`: Native HTML5 Canvas for interactive equity & drawdown charting.
    - `#chart-tooltip`: Hover tooltip for interactive data scrubbing.
    - `#scorecard-table`: Side-by-side experiment scorecard matrix.
    - `#trades-table-body`: Closed historical trades table.
    - `#friction-modal`: Trade friction breakdown detail view.
  - Auditing all static text confirms complete absence of forbidden terms (`win_rate`, `target_price`, `stop_loss`, `forecast`, `signal`, `prediction`).

---

### Scenario 2: Static Contract Consumption Seam (Kailash Nadh Simplicity)
**Requirement Mapping:** [specs/requirements/0008-inspection-dashboard.md §Scope](file:///d:/Code/qtrade/specs/requirements/0008-inspection-dashboard.md#L23-L45)

- **Given:**
  - Frozen JSON endpoints in `data/static/api/v1/`:
    - `baseline_metrics.json`
    - `experiments_scorecard.json`
    - `historical_trades.json`
    - `equity_curve.json`
- **When:**
  - Client application logic in `data/static/js/app.js` initializes via `fetch`.
- **Then:**
  - All 4 JSON payloads load successfully and bind to their respective UI components without console errors or uncaught exceptions.
  - If a file is slow or fails, a friendly error state `#error-banner` is displayed.

---

### Scenario 3: Interactive Canvas Charting (Equity Curve & Drawdown Waterfall)
**Requirement Mapping:** [specs/requirements/0008-inspection-dashboard.md §Scope](file:///d:/Code/qtrade/specs/requirements/0008-inspection-dashboard.md#L30-L36)

- **Given:**
  - Daily equity time series data from `equity_curve.json`.
  - An HTML5 Canvas element `#equity-canvas`.
- **When:**
  - The charting engine renders the time series.
- **Then:**
  - Renders the portfolio equity curve as a smooth line.
  - Renders the drawdown waterfall as a shaded area chart beneath the equity curve.
  - Mouse movement over the canvas calculates the nearest date index, draws a vertical crosshair line, and updates `#chart-tooltip` displaying:
    - Date (`YYYY-MM-DD`)
    - Portfolio Equity (₹)
    - Drawdown Percentage (`-%`)

---

### Scenario 4: Multi-Experiment Scorecard Matrix & DSR Display (López de Prado Lens)
**Requirement Mapping:** [specs/requirements/0008-inspection-dashboard.md §Quantitative Audit](file:///d:/Code/qtrade/specs/requirements/0008-inspection-dashboard.md#L68-L76)

- **Given:**
  - `experiments_scorecard.json` containing results for Baseline, Meta-Labeling, Sector Momentum, and Market Regime.
- **When:**
  - The comparison matrix is rendered inside `#scorecard-table`.
- **Then:**
  - All 4 configurations are rendered side-by-side with Calmar, Max Drawdown %, Net Expectancy, CAGR, and Profit Factor.
  - Displays the Deflated Sharpe Ratio alongside trial count metadata:
    - Baseline: $N_1 = 1$
    - Meta-Labeling: $N_2 = 2$
    - Sector Momentum: $N_3 = 3$
    - Market Regime: $N_4 = 4$
  - Renders status badges indicating `BASELINE`, `ADOPT`, or `REJECT`.

---

### Scenario 5: Closed Trades Table, Friction Breakdown & Sinclair Excursions (Chan & Sinclair Lenses)
**Requirement Mapping:** [specs/requirements/0008-inspection-dashboard.md §Quantitative Audit](file:///d:/Code/qtrade/specs/requirements/0008-inspection-dashboard.md#L50-L66)

- **Given:**
  - `historical_trades.json` populated with closed trade records.
- **When:**
  - The table is rendered in `#trades-table-body`.
- **Then:**
  - Each trade row renders: Symbol, Entry Date, Exit Date, Holding Days, Outcome Badge, and Net PnL in ₹ and ATR units.
  - Renders Sinclair excursion progress bars representing `observed_mfe_atr` and `observed_mae_atr`.
  - Clicking a trade's "Friction Details" button opens `#friction-modal` displaying itemized STT, Stamp Duty, Exchange Charges, SEBI fees, GST, and Slippage down to exact paise.

---

### Scenario 6: Kailash Nadh Production Artifact Non-Empty Invariant Gate
**Requirement Mapping:** [AGENTS.md §Hard Constraints](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Production static data directory `data/static/api/v1/`.
- **When:**
  - Production contracts are inspected directly on disk.
- **Then:**
  - `baseline_metrics.json` must exist with non-null `calmar_ratio`, `max_drawdown_pct`, and `sample_trade_count >= 50`.
  - `historical_trades.json` must contain `total_count >= 50` and `len(trades) >= 50`.
  - `equity_curve.json` must contain `point_count >= 1000` and `len(equity_points) >= 1000`.

---

### Scenario 7: Offline Zero-Server / file:/// Protocol Compatibility
**Requirement Mapping:** [AGENTS.md §Kailash Nadh Principles](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - A user opening `data/static/index.html` directly in a browser via the `file:///` protocol without a running web server.
- **When:**
  - The browser blocks `fetch()` due to local file CORS restrictions.
- **Then:**
  - `data/static/js/preloaded_data.js` must exist and define `window.__QTRADE_STATIC_DATA__` with complete non-empty datasets.
  - `index.html` must include `preloaded_data.js` before `app.js`.
  - `app.js` must consume the preloaded dataset, rendering all numbers, canvas charts, and tables without remaining at `--` or throwing uncaught exceptions.
