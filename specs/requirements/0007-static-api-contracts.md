# Gate 1 Requirement Spec: 0007-static-api-contracts

## Title
Milestone 5A: Frozen Static API JSON Contracts & Exporter Engine (Backend Data Engine)

---

## User Value Rationale
In institutional quantitative trading, the backtesting and machine learning engine must be strictly decoupled from presentation dashboards. Running dynamic backend Python servers (e.g., Flask, FastAPI, Django) in production introduces unnecessary server hosting costs, operational maintenance, network attack vectors, and potential concurrency bugs.

Milestone 5A implements **Kailash Nadh's radical simplicity** by creating a **Frozen Static API JSON Contract** (`data/static/api/v1/`). The backend quantitative engine pre-computes and exports immutable, standalone JSON files directly from backtest results. 

This architecture guarantees:
1. **Zero Infrastructure Overhead:** The exported JSON files can be served statically via any CDN, S3, NGINX, or GitHub Pages with zero Python runtime in production.
2. **Strict Frontend / Backend Isolation:** Frontend developers and client dashboards consume the static JSON schema contract without touching Python internals, enabling independent parallel development.
3. **Regulatory Audit Trail & SEBI Compliance:** Regulators, compliance officers, and users can inspect exact mathematical snapshots of historical trade logs, statutory friction breakdowns, and Deflated Sharpe Ratios.
4. **Deterministic Reproducibility:** Every metric is backed by bit-exact trade logs and equity curves.

---

## Scope vs. Negative Scope

### What Is In Scope (Strictly Backend)
- **Static API Exporter Module (`src/engine/static_api.py`):**
  - `export_static_api_contracts(data_dir, output_dir="data/static/api/v1")`:
    Pre-computes and exports the following frozen static JSON endpoints:
    1. `baseline_metrics.json`: Empirical baseline metrics (Calmar, Max DD, Net Expectancy in ATR, CAGR, Profit Factor, Positive Frequency, DSR, Sample Count, OOS Profitable Years).
    2. `experiments_scorecard.json`: Comparative scorecard matrix comparing Zero-ML Baseline vs Experiment 1 (Meta-Labeling) vs Experiment 2 (Sector Momentum) vs Experiment 3 (Market Regime) with scientific win decisions.
    3. `historical_trades.json`: Itemized list of historical trades with entry/exit dates, symbols, shares, fill prices, holding duration, net P&L, statutory friction breakdown, outcome labels, and observed MFE/MAE.
    4. `equity_curve.json`: Daily time-series array of date, portfolio equity, cash, and peak-to-trough drawdown percentage.
- **Contract Schema Validator (`src/engine/static_api.py`):**
  - `validate_static_api_schema(json_data, contract_name)`: Validates type safety, ISO-8601 date formats, numeric non-null constraints, and required fields.
- **SEBI Safe Harbor Compliance Filter:**
  - Automated enforcement of BRD §8.2D phrasing in exported JSON keys and descriptive labels (e.g. `historical_sample_positive_frequency` instead of `win_rate`).

### What Is Out of Scope (Negative Scope)
- **No HTML, CSS, Canvas, or UI Code:** In strict accordance with the Parallel Dev Rule, frontend presentation belongs entirely to Milestone 5B (`specs/requirements/0008-inspection-dashboard.md`). Backend code must contain zero DOM logic or presentation templates.
- **No Dynamic HTTP Server:** No FastAPI, Flask, or Uvicorn daemons. Output is 100% flat static JSON files written to disk.
- **No Database Dependencies:** Zero Postgres, Redis, or Kafka. The data engine writes plain JSON files.

---

## Quantitative Triumvirate Audit (Mandatory Default Review)

### 1. Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Statutory Friction Transparency:**
  - *Audit:* Every trade record in `historical_trades.json` must itemize the complete Indian statutory tax and friction breakdown:
    $$\text{total\_friction} = \text{STT} + \text{Stamp Duty} + \text{Exchange Charges} + \text{GST} + \text{SEBI Turnover} + \text{Half-Spread Slippage}$$
    Auditors must be able to verify that net returns reflect real-world execution costs down to the exact rupee.
- **Capital & Sizing Transparency:**
  - *Audit:* The equity curve must explicitly record invested equity vs cash balance across time to prove that position sizing strictly respected the 5 equal ₹1,00,000 tranches and 6% account circuit breaker.

### 2. Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Excursion Path Transparency (MFE & MAE):**
  - *Audit:* To evaluate the efficiency of the $2.0 \times ATR$ take-profit and $1.0 \times ATR$ stop-loss barriers, `historical_trades.json` must record:
    - $\text{Observed Maximum Favorable Excursion (MFE)}$: Peak price achieved during the holding window normalized in ATR units.
    - $\text{Observed Maximum Adverse Excursion (MAE)}$: Deepest trough price reached during the holding window normalized in ATR units.
  - This provides mathematical proof of whether stops were cut prematurely or whether gains were left on the table.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Auditability of Deflated Sharpe Ratio (DSR):**
  - *Audit:* In `experiments_scorecard.json`, every experiment's DSR must explicitly declare the number of trials ($N_{\text{trials}}$) used in the calculation:
    - Baseline: $N_{\text{trials}} = 1$
    - Meta-Labeling: $N_{\text{trials}} = 2$
    - Sector Momentum: $N_{\text{trials}} = 3$
    - Market Regime: $N_{\text{trials}} = 4$
  - The schema must also provide the variance of trials ($\sigma^2_{SR}$) and distribution skewness/kurtosis to prevent multiple testing obfuscation.
- **Temporal Anti-Leakage Formatting:**
  - All timestamps must follow strict ISO-8601 (`YYYY-MM-DD`). Forward-looking lookahead fields are strictly prohibited.

---

## Ceilings & Boundaries (Ponytail Annotations)
- `static_api.py`: `# ponytail: ceiling is flat JSON export to data/static/api/v1/, upgrade path is pre-compressed Brotli/Gzip static JSON assets`.
