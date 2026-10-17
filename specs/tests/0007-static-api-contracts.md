# Gate 2 Frozen Test Spec: 0007-static-api-contracts

## Title
Frozen Golden Eval & Behavioral Test Suite: Static API JSON Contracts & Exporter Engine

- **Requirement Spec:** [specs/requirements/0007-static-api-contracts.md](file:///d:/Code/qtrade/specs/requirements/0007-static-api-contracts.md)
- **Status:** Proposed (Awaiting Gate 2 User Approval)
- **Immutable Rule:** Once approved, this test specification is **PERMANENTLY FROZEN**. No scenarios may be relaxed or modified during implementation to make broken code pass.

---

## Behavioral Test Scenarios

### Scenario 1: Four Frozen Contract Endpoints Exporter (Chan Lens)
**Requirement Mapping:** [specs/requirements/0007-static-api-contracts.md §Scope](file:///d:/Code/qtrade/specs/requirements/0007-static-api-contracts.md#L24-L35)

- **Given:**
  - Completed backtest trade records, equity curve, baseline metrics, and multi-experiment scorecard.
  - An output directory path `data/static/api/v1/`.
- **When:**
  - `export_static_api_contracts(...)` is executed.
- **Then:**
  - Exactly 4 contract JSON files are generated on disk:
    1. `data/static/api/v1/baseline_metrics.json`
    2. `data/static/api/v1/experiments_scorecard.json`
    3. `data/static/api/v1/historical_trades.json`
    4. `data/static/api/v1/equity_curve.json`
  - Each file is valid, non-empty JSON with strict ISO-8601 timestamps (`YYYY-MM-DD`).

---

### Scenario 2: SEBI Safe-Harbor Phrasing & Regulatory Compliance Audit
**Requirement Mapping:** [specs/requirements/0007-static-api-contracts.md §Scope](file:///d:/Code/qtrade/specs/requirements/0007-static-api-contracts.md#L36-L39)

- **Given:**
  - The exported static JSON payloads across all 4 contract files.
- **When:**
  - Auditing all dictionary keys, string values, and descriptions for SEBI compliance.
- **Then:**
  - Forbidden non-compliant terms (`win_rate`, `target_price`, `stop_loss`, `forecast`, `signal`, `prediction`) are completely absent across all keys and values.
  - Approved descriptive safe-harbor terms (`historical_sample_positive_frequency`, `observed_mfe_atr`, `observed_mae_atr`, `historical_median_forward_return`) are strictly enforced.

---

### Scenario 3: Frictional Breakdown & Rupee Precision (Chan Lens)
**Requirement Mapping:** [specs/requirements/0007-static-api-contracts.md §Quantitative Audit](file:///d:/Code/qtrade/specs/requirements/0007-static-api-contracts.md#L45-L52)

- **Given:**
  - The exported `historical_trades.json` payload.
- **When:**
  - Inspecting any trade object in the array.
- **Then:**
  - Every trade contains an itemized `friction_breakdown` object with:
    - `stt`: Securities Transaction Tax
    - `stamp_duty`: State Stamp Duty
    - `exchange_turnover_charges`: NSE transaction fee
    - `sebi_turnover_fees`: Regulatory fee
    - `gst`: 18% GST on brokerage + exchange charges
    - `slippage_cost`: Half-spread execution slippage
    - `total_statutory_charges`: Total deductions
  - The sum of components matches `total_statutory_charges` with rupee precision ($|\Delta| < ₹0.10$).

---

### Scenario 4: Path Excursion Transparency (MFE & MAE in ATR units) (Sinclair Lens)
**Requirement Mapping:** [specs/requirements/0007-static-api-contracts.md §Quantitative Audit](file:///d:/Code/qtrade/specs/requirements/0007-static-api-contracts.md#L54-L61)

- **Given:**
  - The exported `historical_trades.json` payload.
- **When:**
  - Inspecting trade excursion metrics across holding windows.
- **Then:**
  - Every trade contains:
    - `observed_mfe_atr`: Maximum Favorable Excursion in ATR units ($\ge 0.0$).
    - `observed_mae_atr`: Maximum Adverse Excursion in ATR units ($\ge 0.0$ or $\le 0.0$ magnitude).
  - Out-of-sample excursion records enable evaluating whether horizontal barriers cut runners or absorbed true stop loss.

---

### Scenario 5: Multi-Trial DSR Auditability & Schema Validation (López de Prado Lens)
**Requirement Mapping:** [specs/requirements/0007-static-api-contracts.md §Quantitative Audit](file:///d:/Code/qtrade/specs/requirements/0007-static-api-contracts.md#L63-L73)

- **Given:**
  - The exported `experiments_scorecard.json` payload.
- **When:**
  - `validate_static_api_schema(scorecard_data, "experiments_scorecard")` is invoked.
- **Then:**
  - The schema returns `is_valid == True`.
  - The experiment entries explicitly report trial counts:
    - Baseline: `n_trials == 1`
    - Meta-Labeling: `n_trials == 2`
    - Sector Momentum: `n_trials == 3`
    - Market Regime: `n_trials == 4`
  - Every Deflated Sharpe Ratio is bounded in $[0.0, 1.0]$.
