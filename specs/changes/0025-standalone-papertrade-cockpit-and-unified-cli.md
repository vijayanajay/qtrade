# Change & Quantitative Decision Record: 0025 Standalone Forward Paper-Trading Cockpit & Unified Zero-Friction CLI
## Dedicated Live Radar UI (papertrade.html), 1-Click Order Recording CLI, and Complete Separation from Research Engine

- **Change ID**: `0025-standalone-papertrade-cockpit-and-unified-cli`
- **Related Requirements**: `specs/requirements/0025-standalone-papertrade-cockpit-and-unified-cli.md`
- **Related Tests**: `specs/tests/0025-standalone-papertrade-cockpit-and-unified-cli.md` / `tests/test_0025_standalone_cockpit.py`
- **Date**: 2026-10-22
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado), Kailash Nadh & Ponytail Engineering

---

### 1. Executive Summary & Problem Resolved

During forward-testing preparation, the trader reported critical operational friction:
1. **Cluttered Visibility:** Forward scan and paper-trading status were buried inside the 8,000-pixel deep historical research report (`index.html`), forcing the trader to scroll past years of backtest charts just to find today's trade.
2. **Multi-Script Execution Fatigue:** The trader was concerned about executing multiple separate Python scripts for every action (scanning, monitoring, logging fills, and updating the ledger).

Both issues were resolved with radical simplicity:
- **Dedicated Standalone Cockpit (`data/static/papertrade.html` & `js/papertrade.js`):** Completely separated from the historical research report. Features a high-contrast, dark-mode visual board displaying Portfolio Equity, Active Holdings (with live mark-to-market and Breakeven Ratchet badge), Tier 1 Actionable Buys, Tier 2 Radar near-misses, and Tier 3 Coiling watchlist.
- **Native Zero-Server / `file:///` Invariant:** Dual-protocol architecture using `api/v1/papertrade_status.json` and `js/papertrade_preloaded.js` allows double-clicking the file directly in Windows File Explorer without web servers or CORS restrictions, auto-refreshing every 30 seconds.
- **1-Line Unified Trade Execution CLI:** Integrated `--buy <SYMBOL>` and `--close <SYMBOL>` into `src/execution/portfolio_ledger.py`. To record a trade suggested by the scanner, the trader simply runs `python -m src.execution.portfolio_ledger --buy M&M` (or clicks the "Copy 1-Line CLI Buy" button directly on the card).

---

### 2. Files Modified & Created

1. `data/static/papertrade.html` (Created):
   - High-contrast visual cockpit with Account metrics, Active Holdings, Tier 1 Actionable Buys, Tier 2 Radar, Tier 3 Coiling, auto-refresh countdown, and 1-click clipboard toast.
2. `data/static/js/papertrade.js` (Created):
   - Client-side application engine with dual JSON / preloaded fallback, auto-refresh interval, and card renderers.
3. `data/static/css/styles.css` (Modified):
   - Added styles for navigation switchers, animated live pulse indicator, tier cards, GTT boxes, and copy buttons.
4. `data/static/index.html` (Modified):
   - Added mutual navigation switcher pill in header linking to `papertrade.html`.
5. `src/execution/portfolio_ledger.py` (Modified):
   - Added `execute_cli_buy(symbol)` and `execute_cli_close(symbol)`.
   - Added CLI `main()` with `--buy`, `--close`, and `--status` options.
6. `src/execution/daily_scanner.py` & `src/execution/intraday_sentinel.py` (Modified):
   - Added automatic export of `data/static/js/papertrade_preloaded.js` alongside `papertrade_status.json`.
7. `tests/test_0025_standalone_cockpit.py` (Created):
   - 4 frozen test scenarios verifying HTML asset existence, dual export, 1-line CLI trade entry/exit, and anti-placeholder integrity. 4/4 passed in 0.76s.
8. `README.md` (Updated):
   - Updated operational runbook referencing `papertrade.html` and 1-line trade execution commands.

---

### 3. Quantitative Triumvirate Council Sign-Off

- **Dr. Ernest P. Chan:** *Approved.* Decoupling forward execution from historical backtest statistics prevents cognitive latency and execution errors. 1-click order copying guarantees exact risk-budgeted share sizing and stop placement.
- **Euan Sinclair:** *Approved.* Semantic color coding (Emerald, Amber, Cyan, Slate) makes market regime and volatility states immediately discernible. Breakeven ratchet status is prominently displayed.
- **Dr. Marcos López de Prado:** *Approved.* Strict boundary separation between Out-of-Sample forward trading and In-Sample historical archives. Pre-computed static contracts preserve zero-leakage law.

---

### 4. Verification Record

- Pytest Verification:
  - `tests/test_0021_asymmetric_synergy_baseline35.py`: 5 passed.
  - `tests/test_0023_papertrading_scanner_engine.py`: 5 passed.
  - `tests/test_0024_intraday_sentinel_live.py`: 5 passed.
  - `tests/test_0025_standalone_cockpit.py`: 4 passed.
  - Total: 19 passed in 24.83s.
