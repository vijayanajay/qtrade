# Gate 4 Change & Decision Record: 0007-static-api-contracts

## Title
Change & Decision Record: Milestone 5A: Frozen Static API JSON Contracts & Exporter Engine

- **Requirement Spec:** [specs/requirements/0007-static-api-contracts.md](file:///d:/Code/qtrade/specs/requirements/0007-static-api-contracts.md)
- **Frozen Test Spec:** [specs/tests/0007-static-api-contracts.md](file:///d:/Code/qtrade/specs/tests/0007-static-api-contracts.md)
- **Status:** Complete & Verified (All 4 Gates Passed)

---

## 1. Summary of Changes

Implemented Milestone 5A: the decoupled, pre-computed Static API JSON contract exporter under `data/static/api/v1/`, establishing an immutable boundary between the backend quantitative engine and frontend presentation dashboards.

### Files Added / Modified
- `specs/requirements/0007-static-api-contracts.md`: Gate 1 Requirement Spec (Approved).
- `specs/tests/0007-static-api-contracts.md`: Gate 2 Frozen Test Spec (Approved & Frozen).
- `src/engine/static_api.py`:
  - `export_static_api_contracts()`: Pre-computes and exports exactly 4 flat JSON files (`baseline_metrics.json`, `experiments_scorecard.json`, `historical_trades.json`, `equity_curve.json`).
  - `validate_static_api_schema()`: Validates schema type safety, ISO-8601 timestamps, required keys, non-null values, and DSR range bounds.
  - `sanitize_sebi_phrasing()`: Automated regulatory sanitizer ensuring zero forbidden predictive terms appear in contract keys or values.
- `tests/test_static_api.py`: Comprehensive test suite verifying all 5 frozen eval scenarios.
- `data/static/api/v1/`: Pre-computed, production-ready static JSON contracts exported from the 5-year empirical simulation.

---

## 2. Quantitative & Architectural Decisions

### Kailash Nadh Radical Simplicity & Frugality
- **Zero Server Overhead:** Flat static JSON contracts eliminate the need for running Flask, FastAPI, or Django in production. The files can be statically served via S3, CDN, or GitHub Pages at $0 operational cost.
- **Strict Frontend/Backend Isolation:** Backend Python internals never mix with HTML/CSS. Frontend developers can independently consume `data/static/api/v1/` schema.

### Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Itemized Frictional Transparency:** Every trade in `historical_trades.json` itemizes all statutory Indian taxes (STT, Stamp Duty, Exchange charges, SEBI fees, GST) and execution slippage, verifying exact net rupee accounting.
- **Capital Accountability:** `equity_curve.json` tracks portfolio equity, invested equity, and cash across all 1,250 trading days, confirming position sizing limits were strictly respected.

### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Excursion Path Tracking (MFE & MAE):** Every trade record in `historical_trades.json` provides `observed_mfe_atr` and `observed_mae_atr` in ATR units, providing mathematical clarity on whether stops absorbed genuine adverse moves or cut profitable runners prematurely.

### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Auditability of Deflated Sharpe Ratio:** `experiments_scorecard.json` explicitly states the trial count for every experiment:
  - Baseline: $N_{\text{trials}} = 1$
  - Meta-Labeling: $N_{\text{trials}} = 2$
  - Sector Momentum: $N_{\text{trials}} = 3$
  - Market Regime: $N_{\text{trials}} = 4$
  This eliminates p-hacking and multiple testing obfuscation.
- **Temporal Anti-Leakage:** All dates are strictly ISO-8601 formatted (`YYYY-MM-DD`). No forward-looking information leaks into historical trade objects.

### SEBI Regulatory Compliance
- Strict enforcement of descriptive safe-harbor terms:
  - `historical_sample_positive_frequency` (never `win_rate`)
  - `observed_mfe_atr` / `observed_mae_atr` (never `target_price` / `stop_loss`)
  - `historical_median_forward_return` (never `signal` or `prediction`)
- Prominent statutory disclaimers attached to all 4 contract payloads.

---

## 3. Known Limits & Ceilings (Ponytail Annotations)
1. `static_api.py`: `# ponytail: ceiling is flat JSON export to data/static/api/v1/, upgrade path is pre-compressed Brotli/Gzip static JSON assets`.

---

## 4. Verification Output

### Pytest Execution (`tests/`)
```
collected 42 items
tests\test_bhavcopy_pipeline.py .........                                [ 21%]
tests\test_metalabeling.py .....                                         [ 33%]
tests\test_purged_walk_forward.py .....                                  [ 45%]
tests\test_regime_filter.py .....                                        [ 57%]
tests\test_sector_momentum.py .....                                      [ 69%]
tests\test_static_api.py .....                                           [ 80%]
tests\test_zero_ml_baseline.py ........                                  [100%]

============================= 42 passed in 50.02s =============================
```

### Graft Context Graph Status
```
✓ wiring: 125 nodes (88 function, 30 file, 4 class, 3 method), 292 edges, 30 cards [python]
graph check: OK — the wiring graph is in sync with the code.
```
