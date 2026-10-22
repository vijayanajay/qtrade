# Requirement Spec: 0025 Standalone Forward Paper-Trading Cockpit & Unified Zero-Friction CLI
## Dedicated Live Radar UI (papertrade.html), 1-Click Order Recording CLI, and Complete Separation from Research Engine

- **Specification ID**: `0025-standalone-papertrade-cockpit-and-unified-cli`
- **Related Issues**: Resolve trader operational friction by completely separating forward paper-trading surveillance from historical research, providing an auto-refreshing visual cockpit, and eliminating multi-script execution
- **Status**: Proposed (Gate 1)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado), Kailash Nadh & Ponytail Engineering
- **Date**: 2026-10-22

---

### 1. User Value Rationale

A quantitative swing trader actively forward-testing **Baseline 3.5** over the next 2 months faces severe operational cognitive overload if forced to navigate an 8,000-pixel deep historical research report (`index.html`) just to check if a stock is actionable today. 

In live market operations, the trader requires:
1. **Complete Decoupling of Forward Trading vs. Historical Research:** A dedicated, clean, high-contrast visual dashboard (`data/static/papertrade.html`) focused exclusively on current forward-testing reality:
   - Account Equity & Cash Balance (₹5L basis, 2 tranches).
   - Currently Active Holdings (Entry, Live LTP via Dhan API, Unrealized P&L in ₹ and ATR, Breakeven Ratchet badge, Days held).
   - Today's Actionable Buys (Tier 1: $\hat{P} \ge 0.575$) with exact share count, entry estimate, GTT stop/target levels, and 1-click clipboard copy.
   - Conviction Radar Near-Misses (Tier 2: $0.550 \le \hat{P} < 0.575$) showing what is "close to buy".
   - Coiling Watchlist (Tier 3: $RSI_3 \le 40$, within $0.5\times\text{ATR}$ of 20 EMA).
2. **Zero-Server / Native `file:///` Auto-Refresh Invariant:** Runs natively in any browser by double-clicking the file in File Explorer without background web servers, node daemons, or CORS failures (using dual fetch + `papertrade_preloaded.js`), auto-refreshing every 30 seconds.
3. **Radical Operational Simplicity (No 5–6 Scripts):** The trader must never execute a maze of scripts. The entire daily operational lifecycle is strictly bounded to:
   - **At 15:45 IST:** `python -m src.execution.daily_scanner` (Runs scan, updates cockpit).
   - **At 09:15 IST:** `python -m src.execution.intraday_sentinel` (Runs 15m live surveillance loop).
   - **Trade Execution Recording:** `python -m src.execution.portfolio_ledger --buy SYMBOL` or `--close SYMBOL` to automatically log fills into `portfolio.json` using the scan's exact risk-budgeted parameters without touching JSON files manually.

---

### 2. Scope vs. Negative Scope

#### What Is Needed (Scope)
1. **Dedicated Standalone HTML Cockpit (`data/static/papertrade.html` & `data/static/js/papertrade.js`):**
   - High-contrast, sleek dark-mode trading cockpit with curated color tokens.
   - Header with Account Equity, Cash, Active Tranche counter (`0/2`, `1/2`, `2/2`), and last scan timestamp.
   - 4 Dedicated Visual Sections:
     - 📌 **Active Portfolio Holdings:** Position cards with real-time mark-to-market, unrealized P&L, stop price, and prominent "RATCHET ARMED" status badge.
     - 🟢 **Tier 1: Actionable Buys:** High-conviction setups triggered today with calculated shares, invested amount (capped at ₹2.5L), target (+2.50 ATR), stop (-1.0 ATR), and GTT guidance.
     - 🟡 **Tier 2: Conviction Radar (Close to Buy):** Near-misses qualified under Baseline 3.4.
     - 🔵 **Tier 3: Coiling Watchlist (Pre-Signal):** Blue chips compressing near 20 EMA.
   - Dual-protocol loading: Attempts `fetch("api/v1/papertrade_status.json")` and gracefully falls back to `window.__PAPERTRADE_STATUS__` from `js/papertrade_preloaded.js`.
   - Auto-refresh every 30 seconds with a manual "Refresh Cockpit" button.
   - Seamless 1-click navigation link between `papertrade.html` and `index.html`.
2. **Preloaded Script Exporter (`data/static/js/papertrade_preloaded.js`):**
   - Both `daily_scanner.py` and `intraday_sentinel.py` export both `papertrade_status.json` and `papertrade_preloaded.js` to ensure 100% offline compatibility under `file:///` without browser security restrictions.
3. **Unified 1-Line Trade Execution CLI (`src/execution/portfolio_ledger.py`):**
   - Add CLI arguments:
     - `--buy <SYMBOL>`: Reads latest scan from `daily_scan.json`, extracts calculated shares, entry price, and ATR, calls `open_position()`, and updates the dashboard state.
     - `--close <SYMBOL> [--price <P>] [--reason <R>]`: Closes an open position at current price, computes net P&L after friction, logs trade to `trades.json`, and updates dashboard.
     - `--status`: Prints a clean console summary of portfolio equity and open trades.

#### What Is NOT Needed (Negative Scope)
- NO complex web application frameworks (React, Next.js, Vite). Pure vanilla HTML, CSS, and JavaScript.
- NO automated real-money broker order placement.
- NO cluttered mingling of 5-year historical research charts inside the daily forward cockpit.

---

### 3. Quantitative Triumvirate Council Audit

#### Dr. Ernest P. Chan (Execution Clarity & Friction Bounds)
- *Audit:* Mixing forward execution monitoring with historical research invites human execution error. A dedicated cockpit showing only actionable trades, exact share counts, and GTT trigger levels enforces strict execution discipline and eliminates operational latency.

#### Euan Sinclair (Expectancy Asymmetry & Volatility State)
- *Audit:* Visualizing the 4 tiers with explicit semantic colors (Emerald for Tier 1, Gold for Tier 2, Cyan for Tier 3, Slate for Dormant) ensures the trader immediately recognizes volatility states without guessing. Prominent display of the breakeven ratchet badge guarantees that capital protection is visually tracked in real time.

#### Dr. Marcos López de Prado (Strict Boundary Separation & Zero Leakage)
- *Audit:* Decoupling the Out-of-Sample Forward Cockpit from In-Sample Historical Tournament reports prevents cognitive hindsight bias. Pre-computing the static JSON contract preserves the frozen API seam.
