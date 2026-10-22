# Requirement Spec: 0024 Intraday Sentinel Daemon, Dhan API Live Feed & Master Operational Runbook
## Radically Simple Long-Running Sentinel CLI, Dhan API Live Quotes, and Complete Paper-Trading README

- **Specification ID**: `0024-sentinel-daemon-and-dhan-live-feed`
- **Related Issues**: Radically simplify intraday sentinel into a persistent 15-minute terminal loop with Dhan API live pricing, and provide master `README.md` for 2-month paper trading
- **Status**: Proposed (Gate 1)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado), Kailash Nadh & Ponytail Engineering
- **Date**: 2026-10-22

---

### 1. User Value Rationale

A quantitative trader executing the **Baseline 3.5** paper-trading routine for the next 2 months requires zero operational friction:
1. **The "Single Command" Invariant:** The trader must never have to write Python code, construct dictionaries, or run ad-hoc scripts during live market hours. Monitoring open positions must be as effortless as running:
   ```bash
   python -m src.execution.intraday_sentinel
   ```
   and letting it run in a terminal window until closed (`Ctrl+C`).
2. **Real-Time Live Pricing via Dhan API:** The trader has Dhan API credentials. For the at most 2 active positions allowed under Baseline 3.5, the sentinel should fetch live market prices (LTP, Day High, Day Low) via lightweight HTTP REST requests directly from Dhan's API every 15 minutes, avoiding heavy, fragile websocket infrastructure.
3. **Automated Breakeven Ratchet & Status Sync:** When a stock's Day High touches $+1.0\times\text{ATR}$, the sentinel automatically moves the stop-loss to the breakeven floor (`entry * 1.0050`), persists the state in `data/papertrade/ledger.json`, updates `data/static/api/v1/papertrade_status.json`, and outputs a prominent terminal notification so the user can adjust their broker GTT.
4. **Master Operational Runbook (`README.md`):** The repository must feature a clean, self-contained `README.md` explaining the entire 2-month paper-trading routine, daily timing, commands, Dhan API setup, and offline visual dashboard viewing.

---

### 2. Scope vs. Negative Scope

#### What Is Needed (Scope)
1. **Persistent Sentinel Daemon (`src/execution/intraday_sentinel.py`):**
   - Provide a runnable CLI entrypoint: `python -m src.execution.intraday_sentinel`.
   - Supports CLI flags:
     - `--interval <seconds>`: Polling interval in seconds (default: `900` = 15 minutes).
     - `--once`: Single-pass execution (evaluates once, updates dashboard, and exits; ideal for testing or ad-hoc checks).
     - `--simulated`: Simulated tick engine (allows testing outside market hours without live API credentials).
   - Reads open positions from `PortfolioLedger`. If 0 positions are active, prints an idle notice and cleanly waits or sleeps until positions are opened.
   - Clean shutdown handler for `KeyboardInterrupt` (`Ctrl+C`).
2. **Dhan API Live Quote Adapter:**
   - Standard library `urllib.request` integration (zero third-party dependencies required, zero installation hurdles).
   - Reads `DHAN_CLIENT_ID` and `DHAN_ACCESS_TOKEN` from environment variables or `.env`.
   - Security ID mapping dictionary for the 29 bedrock mega-cap symbols to query Dhan's `/marketfeed/quote` or `/marketfeed/ltp` endpoint.
   - Graceful fallback: If API tokens are absent or market is closed, logs informative notice and uses simulated/last-known prices without crashing.
3. **Automated Barrier & Dashboard Sync:**
   - Every cycle:
     - Updates unrealized P&L for all open positions.
     - Detects $+1.0\times\text{ATR}$ breakeven ratchet trigger $\rightarrow$ updates ledger and flags broker GTT adjustment.
     - Detects $+2.50\times\text{ATR}$ profit target touch $\rightarrow$ emits exit alert.
     - Detects stop loss breach $\rightarrow$ emits stop exit alert.
     - Detects Day 6 close $\rightarrow$ emits time horizon exit alert.
     - Writes updated contract to `data/static/api/v1/papertrade_status.json`.
4. **Root Master `README.md`:**
   - Comprehensive, beautifully formatted guide in `d:/Code/qtrade/README.md`.
   - Sections:
     - System Architecture & Baseline 3.5 Performance (41.56% CAGR, 5.78% Max DD, 86.92% Win Rate).
     - 2-Month Paper Trading Plan & Objective.
     - Daily Routine Schedule (15:45 EOD scan, 09:15 Sentinel daemon, GTT order setup).
     - Dhan API Configuration guide.
     - Offline Dashboard access (`file:///.../data/static/index.html`).
     - Troubleshooting & FAQ.

#### What Is NOT Needed (Negative Scope)
- NO complex websockets or live tick streaming daemons (15-minute REST polling is optimal for multi-day swing holding).
- NO real-money order placement through broker API. Execution remains strictly paper ledger and GTT guidance.
- NO automated trading outside the 29 bedrock mega-cap blue chips.
- NO server daemons or background cloud workers. Everything runs locally on the trader's desktop/laptop.

---

### 3. Quantitative Triumvirate Audit

#### Dr. Ernest P. Chan Lens (Statistical Edge & Execution Reality)
- **Execution Friction Invariant:** Polling every 15 minutes captures realistic candle extremes (High/Low) without suffering order-book microstructure noise. When ratcheting stops, enforcing `entry * 1.0050` guarantees all Indian statutory fees (STT, exchange turnover, GST, stamp duty) are covered, ensuring a true mathematical breakeven.
- **REST over WebSockets:** WebSockets for 1–2 swing positions introduce unnecessary network fragility, disconnect handlers, and memory leaks. A single REST quote request every 900 seconds consumes minimal bandwidth and has zero stateful socket failure modes.

#### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Volatility-Guided Asymmetry:** The sentinel enforces Sinclair's volatility dynamic: locking in a breakeven floor once $+1.0\times\text{ATR}$ of MFE is established, protecting capital while letting the remaining $+1.5\times\text{ATR}$ run toward the $+2.50\times\text{ATR}$ upper target.
- **Microstructure & Slippage:** For mega-cap blue chips (Reliance, HDFC Bank, TCS), bid-ask spreads are a single tick (₹0.05). A 15-minute barrier check aligns with real-world execution feasibility.

#### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Triple Barrier Path-Dependency:** The sentinel implements the exact path-dependent evaluation mandated by de Prado (target touch, stop touch, and vertical horizon exit at Day 6 close).
- **Deterministic State Serialization:** All state transitions (ratchet trigger, unrealized P&L, timestamps) are atomically serialized to `data/papertrade/ledger.json` and `data/static/api/v1/papertrade_status.json`.
