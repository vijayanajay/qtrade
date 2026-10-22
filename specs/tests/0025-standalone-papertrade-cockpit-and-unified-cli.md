# Test Spec: 0025 Standalone Forward Paper-Trading Cockpit & Unified Zero-Friction CLI
## Frozen Test Suite for Dedicated papertrade.html Dashboard and 1-Line Trade Execution CLI

- **Specification ID**: `0025-standalone-papertrade-cockpit-and-unified-cli`
- **Related Requirements**: `specs/requirements/0025-standalone-papertrade-cockpit-and-unified-cli.md`
- **Status**: Frozen & Immutable upon approval
- **Author**: Quantitative Triumvirate Council & Ponytail Engineering
- **Date**: 2026-10-22

---

### Scenario 1: Standalone HTML Dashboard & Script Integrity
- **Given**: The static web assets directory `data/static/`.
- **When**: Inspecting the files on disk:
- **Then**:
  - `data/static/papertrade.html` must exist with size $> 2000$ bytes.
  - Must include container elements for `active-positions-container`, `tier1-buys-container`, `tier2-radar-container`, and `tier3-coiling-container`.
  - Must contain navigation link pointing to `index.html`.
  - `data/static/index.html` must contain navigation link pointing to `papertrade.html`.
  - `data/static/js/papertrade.js` must exist.

---

### Scenario 2: Dual JSON and Preloaded JS State Generation
- **Given**: A `PortfolioLedger` instance and a valid `scan_result` dictionary.
- **When**: `export_papertrade_dashboard(ledger, scan_result)` is called:
- **Then**:
  - `data/static/api/v1/papertrade_status.json` is written with valid JSON.
  - `data/static/js/papertrade_preloaded.js` is written and begins with `window.__PAPERTRADE_STATUS__ =`.
  - Both files contain non-empty `portfolio`, `today_actionable_buys`, and `scan_date`.

---

### Scenario 3: 1-Line Trade Execution CLI (`--buy` and `--close`)
- **Given**: A ledger initialized with ₹5,00,000 cash, and `daily_scan.json` containing a Tier 1 setup for `M&M` (shares: 10, entry: 24000.0, atr14: 650.0).
- **When**: `ledger.execute_cli_buy("M&M")` is called:
- **Then**:
  - `M&M` is successfully added to `ledger.open_positions`.
  - Cash is reduced by $(10 \times 24000) + \text{entry friction}$.
  - Target price is $24000 + (2.50 \times 650) = 25625.0$.
  - Stop price is $24000 - (1.00 \times 650) = 23350.0$.
  - Attempting to buy a 3rd position when 2 are already open is cleanly rejected.
- **When**: `ledger.execute_cli_close("M&M", exit_price=25625.0, reason="TARGET_EXIT")` is called:
- **Then**:
  - `M&M` is removed from `open_positions`.
  - Closed trade is appended to `data/papertrade/trades.json` with positive net P&L.
  - Cash is restored with profit.

---

### Scenario 4: Ground-Truth Zero Placeholder Verification
- **Given**: The exported files `papertrade_status.json` and `papertrade_preloaded.js`.
- **When**: The raw text contents are scanned:
- **Then**:
  - Zero occurrences of `NaN`.
  - Zero occurrences of `undefined`.
  - Zero occurrences of `null` for numeric values.
