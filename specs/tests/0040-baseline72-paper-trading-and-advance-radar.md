# Frozen Test Specification: Milestone 0040
## Baseline 7.2 Daily Paper Trading Cockpit, Automated NSE Incremental Data Pipeline & Advance "Close-to-Buy" Radar

- **Test Specification ID:** `0040-baseline72-paper-trading-and-advance-radar`
- **Matching Requirement Spec:** [specs/requirements/0040-baseline72-paper-trading-and-advance-radar.md](file:///d:/Code/qtrade/specs/requirements/0040-baseline72-paper-trading-and-advance-radar.md)
- **Status:** DRAFT - PENDING USER APPROVAL (GATE 2 - FROZEN ON APPROVAL)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Implementation Files:** `src/execution/daily_scanner.py`, `src/execution/portfolio_ledger.py`, `src/data/incremental_downloader.py`, `run.py`, `tests/test_0040_baseline72_paper_trading.py`
- **Date:** 2026-10-27

---

### Scenario 1: Automated Incremental NSE Bhavcopy & Delivery Ingestion (Dr. Ernest P. Chan Lens)
**Given** the existing partitioned market dataset in `data/parquet/fo_daily_bars/` ending at date $D_{\text{latest}}$,  
**When** the incremental downloader evaluates missing trading sessions up to current date $D_{\text{today}}$,  
**Then**:
1. It identifies all missing weekday dates between $D_{\text{latest}} + 1\text{ day}$ and $D_{\text{today}}$.
2. For each missing date, it attempts to fetch official Cash Bhavcopy, Delivery report, and F&O Bhavcopy from `nsearchives.nseindia.com`.
3. If archives are available (e.g. past dates or completed sessions), it filters to the Top 65 liquid F&O stocks, parses OHLCV, Delivery Ratio, and Basis %, and cleanly appends new partitions to disk.
4. Rolling technical indicators (EMA20, EMA50, ATR14, RSI3, 63-day RS percentile rank) are computed consistently across the combined dataset.
5. If today is an ongoing trading session and NSE has not yet uploaded today's EOD archives, it cleanly reports this without crashing and uses the latest finalized session.

---

### Scenario 2: 100% Baseline 7.2 Strategy Replication & Sizing Invariants (Dr. Marcos López de Prado Lens)
**Given** the updated Top 65 market dataset and a paper portfolio ledger (`portfolio.json`),  
**When** candidate dip setups are evaluated on the latest finalized session,  
**Then**:
1. Dip detection must enforce exact multi-tier RS thresholds:
   - **Tier 1 (Super-Leaders $\text{RS} \ge 0.80$):** `RSI(3) <= 48.0` OR `close <= ema20 * 1.01`, with `delivery_ratio >= 1.08` and `range_pos >= 0.35`.
   - **Tier 2 (Leaders $0.65 \le \text{RS} < 0.80$):** `RSI(3) <= 44.0` OR `close <= ema20 * 1.01`, with `delivery_ratio >= 1.10` and `range_pos >= 0.35`.
   - **Tier 3 (Broad $\text{RS} < 0.65$):** `RSI(3) <= 40.0` OR `close <= ema20 * 1.01`, with `delivery_ratio >= 1.10` and `range_pos >= 0.35`.
2. All dip candidates must pass the frozen LightGBM meta-model hurdle: strictly $\text{meta\_prob} \ge 0.500$.
3. Position sizing must enforce 3-slot elastic rules:
   - Max concurrent slots = 3.
   - Solo allocation (0 active positions): 55% equity cap / 2.8% risk.
   - Duo allocation (1 active position): 40% equity cap / 2.2% risk.
   - Trio allocation (2 active positions): 30% equity cap / 1.8% risk.
   - Opportunistic residual cash fill: if cash $\ge 6\%$ equity, sizes shares to available cash.
4. Actionable buys must output exact GTT bracket parameters for tomorrow's open:
   - Opening confirmation floor: $\text{Low}_{T0}$.
   - Max gap ceiling: $\text{Close} + (0.60 \times \text{ATR14})$.
   - Initial stop: $\text{Close} - (1.00 \times \text{ATR14})$.
   - Profit target: $\text{Close} + (3.00 \times \text{ATR14})$.

---

### Scenario 3: Surveillance of Open Positions, Ratchets & Actionable Sells (Euan Sinclair Lens)
**Given** active open positions in `PortfolioLedger`,  
**When** daily surveillance evaluates each holding against today's High, Low, and Close,  
**Then**:
1. **Dynamic Acceleration Ratchet (Milestone 0039):**
   - If $\text{High} \ge \text{Entry} + (2.00 \times \text{ATR14})$, ratchet activates:
     $$\text{Stop} = \max(\text{Entry} \times 1.010, \text{Highest Close} - 0.50 \times \text{ATR14})$$
     and logs `ratchet_active = True`.
2. **Dynamic Trailing Profit Lock:**
   - If $\text{High} \ge \text{Entry} + (1.50 \times \text{ATR14})$ and $< 2.00\text{ ATR}$, stop trails at $\text{Highest Close} - 0.75 \times \text{ATR14}$.
3. **Breakeven Ratchet:**
   - If $\text{High} \ge \text{Entry} + (1.00 \times \text{ATR14})$, stop moves to $\text{Entry} + 0.10 \times \text{ATR14}$.
4. **Actionable Sells:**
   - If price touches Stop Loss, Target ($+3.00\text{ ATR}$), or holding duration reaches Day 6 (or Day 4 exit compression if gain $< +0.50\text{ ATR}$), generate an unmistakable `ACTIONABLE SELL` alert for tomorrow's open.

---

### Scenario 4: Advance "Close-to-Buy" Radar Hierarchy (Sinclair Early-Warning Lens)
**Given** the Top 65 stock universe,  
**When** the daily scanner categorizes all symbols into conviction tiers,  
**Then**:
1. **Tier 1 (Actionable Buys):** Dip criteria met AND $\text{meta\_prob} \ge 0.500$.
2. **Tier 2 (Advance Radar - Close to Buy):**
   - Decile 8–10 Leaders (`rank_rs_63 >= 0.65`).
   - Price coiling near 20 EMA: $|\text{dist\_ema20\_pct}| \le 1.0\%$ (or $\le 0.5\times\text{ATR}$).
   - RSI3 cooling down: $35.0 \le \text{RSI3} \le 55.0$.
   - Primary trend intact: $\text{Close} > \text{EMA50}$.
   - Displays clear note: `"Coiling near 20 EMA with cooling RSI3. 1-2 days heads up for dip trigger."`
3. **Tier 3 (Conviction Radar - Near Miss):** Dip criteria met, but $0.460 \le \text{meta\_prob} < 0.500$.
4. **Tier 4 (Dormant):** All remaining universe symbols.

---

### Scenario 5: Root Runner (`run.py`) 1-Command Execution & Zero-Server Cockpit Export
**Given** the root runner script `run.py`,  
**When** executed via `python run.py`,  
**Then**:
1. It runs the entire sequence (data update $\rightarrow$ position evaluation $\rightarrow$ conviction scan $\rightarrow$ advance radar $\rightarrow$ static export) without requiring flags or manual arguments.
2. It outputs colorized/formatted terminal summaries with explicit `🔴 SELL` and `🟢 BUY` and `🟡 ADVANCE RADAR` sections.
3. It updates `data/papertrade/daily_scan.json`, `data/papertrade/portfolio.json`, and `data/static/js/papertrade_preloaded.js`.
4. Double-clicking `data/static/papertrade.html` opens the offline dashboard natively under `file:///` displaying updated holdings, cash, radar cards, and equity curve without CORS errors or background daemons.
