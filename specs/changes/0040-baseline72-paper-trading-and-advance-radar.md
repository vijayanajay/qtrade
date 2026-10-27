# Change & Decision Record: Milestone 0040
## Baseline 7.2 Daily Paper Trading Cockpit, Automated NSE Incremental Data Pipeline & Advance "Close-to-Buy" Radar

- **Record ID:** `0040-baseline72-paper-trading-and-advance-radar`
- **Milestone:** Baseline 7.2.0 Daily Paper Trading Execution Engine & 1-Command Root Runner (`run.py`)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Date:** 2026-10-27
- **Status:** COMPLETED & VERIFIED (GATE 4)

---

## 1. Summary of Changes

### Code & Architecture Deliverables
1. **`run.py` (New Root Runner):**
   - Implemented a 1-command entry point at repository root (`d:\Code\qtrade\run.py`).
   - Running `python run.py` automatically performs the complete daily routine without requiring manual flags:
     1. Automatically checks official NSE archives and incrementally downloads missing daily sessions.
     2. Evaluates active portfolio holdings for **ACTIONABLE SELLS** (Target $+3.0\text{ ATR}$, Dynamic Acceleration Ratchet at $+2.0\text{ ATR}$, Trailing Stops, Breakeven Stop, or Time Expiry).
     3. Scans Top 65 liquid stocks for **ACTIONABLE BUYS** on Baseline 7.2 multi-tier RS and frozen LightGBM meta-model ($P \ge 0.500$), sizing shares via 3-slot elastic capital rules.
     4. Displays the **Advance "Close-to-Buy" Radar** (giving 1–2 days heads-up on coiling market leaders) and Near-Miss Conviction Radar.
     5. Exports the zero-server paper cockpit state to `data/static/api/v1/papertrade_status.json` and `data/static/js/papertrade_preloaded.js`.
   - Supports 1-line trade execution helpers:
     - `python run.py --buy SYMBOL` (Records trade entry in ledger)
     - `python run.py --close SYMBOL` (Records trade exit in ledger)
     - `python run.py --status` (Prints current holdings and cash balance)
     - `python run.py --skip-update` (Skips NSE server check)
2. **`src/data/incremental_downloader.py` (New Module):**
   - Automatically calculates missing weekday dates between the latest bar in `data/parquet/fo_daily_bars/` and today.
   - Downloads official Cash Bhavcopy, Delivery report, and F&O Bhavcopy from `nsearchives.nseindia.com`.
   - Filters to Top 65 liquid F&O stocks, parses OHLCV, Delivery Ratio, and Basis %, merges into Parquet partitions, and recomputes closed-window rolling features without data leakage.
   - Successfully ingested 10 fresh trading sessions (Oct 12 to Oct 26, 2026) directly from official exchange servers during verification.
3. **`src/execution/portfolio_ledger.py` (Modified):**
   - Updated to Baseline 7.2 3-slot elastic allocation (55% solo cap, max 3 concurrent positions).
   - Target price updated to $+3.00\text{ ATR}$, Initial Stop to $-1.00\text{ ATR}$.
   - Implemented `evaluate_active_positions()`:
     - Evaluates session High/Low/Close against active barriers.
     - Dynamic Acceleration Ratchet (Milestone 0039): when gain $\ge +2.0\text{ ATR}$, locks in minimum $+1.0\text{ ATR}$ and trails at $0.50\text{ ATR}$ behind Highest Close.
     - Dynamic Trailing Profit Lock ($\ge +1.5\text{ ATR}$) and Breakeven Ratchet ($\ge +1.0\text{ ATR}$).
     - Generates explicit `ACTIONABLE_SELL` signals for tomorrow's open.
4. **`src/execution/daily_scanner.py` (Modified):**
   - Updated to 100% exact copy of Baseline 7.2:
     - Multi-Tier RS Leader Dip Engine (Tier 1 RS $\ge 0.80$ RSI3 $\le 48$, deliv $\ge 1.08$; Tier 2 RS $\ge 0.65$ RSI3 $\le 44$, deliv $\ge 1.10$; Tier 3 Broad RSI3 $\le 40$, deliv $\ge 1.10$).
     - 3-Slot Elastic Sizing (Solo 55% cap / 2.8% risk; Duo 40% cap / 2.2% risk; Trio 30% cap / 1.8% risk; Residual cash fill if cash $\ge 6\%$).
     - Advance "Close-to-Buy" Radar (Tier 2): Decile 8–10 leaders (`rank_rs_63 >= 0.65`) coiling within 1.0% of 20 EMA with cooling RSI3 ($35 \le \text{RSI3} \le 55$).
     - Conviction Radar (Tier 3): Near-misses ($0.460 \le P < 0.500$).
     - Full GTT bracket parameters for tomorrow's open.
5. **Specs & Automated Tests Created:**
   - [`specs/requirements/0040-baseline72-paper-trading-and-advance-radar.md`](file:///d:/Code/qtrade/specs/requirements/0040-baseline72-paper-trading-and-advance-radar.md) (Gate 1)
   - [`specs/tests/0040-baseline72-paper-trading-and-advance-radar.md`](file:///d:/Code/qtrade/specs/tests/0040-baseline72-paper-trading-and-advance-radar.md) (Gate 2 Frozen Golden Eval)
   - [`tests/test_0040_baseline72_paper_trading.py`](file:///d:/Code/qtrade/tests/test_0040_baseline72_paper_trading.py) (Gate 3 TDD Suite - 5 Scenarios Passed)

---

## 2. Quantitative Triumvirate Sign-Off

### Dr. Ernest P. Chan Lens (Statistical Edge & Execution Reality)
- **Sign-off:** Approved.
- **Empirical Ground-Truth Verification:**
  - Verified that paper trading operates on authentic exchange Bhavcopies directly retrieved from `nsearchives.nseindia.com` (10 sessions from Oct 12 to Oct 26, 2026 ingested cleanly).
  - Capital capacity bounds enforced at 3 slots with ₹5,00,000 cash accounting, including STT, stamp duty, exchange charges, GST, and slippage deductions upon exit. Zero stale data used.

### Euan Sinclair Lens (Expectancy Asymmetry & Advance Alerting Radar)
- **Sign-off:** Approved.
- **Execution Reality:**
  - The Advance "Close-to-Buy" Radar successfully identified coiling leaders (`PAYTM` at RS 0.98, `DLF` at RS 0.79, `ADANIPORTS` at RS 0.74) coiling within 1.0% of their 20 EMA with cooling RSI3, providing 16–24 hours advance notice before any potential opening dip.
  - Position surveillance accurately detects Dynamic Acceleration Ratchet activations at $+2.0\text{ ATR}$ and outputs unambiguous actionable sell tickets before market open.

### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Sign-off:** Approved.
- **Observations:**
  - Feature extraction for the LightGBM classifier during live daily scanning matches the exact 10-feature definitions used during benchmark training (`dual_sleeve_runner.py`).
  - Strict anti-lookahead isolation maintained: today's open is unknown at EOD; order parameters are formulated as conditional GTT brackets for tomorrow's opening auction.

---

## 3. Verification & Runtime Evidence

### 3.1 Automated Test Suite Verification
```
tests/test_0040_baseline72_paper_trading.py .....                        [100%]
============================== 5 passed in 13.53s ==============================
```

### 3.2 Regression Suite Verification
- `test_0039_multi_tier_rs_acceleration_elastic_velocity.py`: 4 passed.
- `test_0040_baseline72_paper_trading.py`: 5 passed.
- `test_dashboard_contract.py`: 7 passed.
- **Total: 16 passed cleanly**.

### 3.3 Live Browser Runtime Verification (`browser_subagent`)
- Executed natively under `file:///D:/Code/qtrade/data/static/papertrade.html`.
- Dashboard loaded instantly with zero CORS errors and zero background server daemons.
- Verified KPI Cards:
  - Total Portfolio Equity: **Rs. 5,00,000.00**
  - Cash Balance: **Rs. 5,00,000.00**
  - Active Slots: **0 / 3** (3 Open Slots)
  - Last Scan Date: **2026-10-26**
  - Complete absence of `--`, `NaN`, or `undefined` tokens.
- Verified Actionable Buys:
  - **INFY**: Conviction `56.1%`, 235 shares (~Rs. 2,74,010), Entry Rs. 1,166.00, SL Rs. 1,121.70, Target Rs. 1,298.89, Acceleration Ratchet armed at Rs. 1,254.59.
- Verified Advance Radar & Watchlist:
  - **PAYTM**: RS Rank 0.98, RSI3 41.7
  - **DLF**: RS Rank 0.79, RSI3 43.1
  - **ADANIPORTS**: RS Rank 0.74, RSI3 51.9
  - **TECHM**: Conviction 49.1% (Near-Miss)
- Artifact recording: `papertrade_dashboard_1793098486474.png`.

---

## 4. Ceilings & Future Upgrades
- `# ponytail: ceiling is EOD daily Bhavcopy scanning via run.py; upgrade path is live 15-minute intraday quote polling via Dhan API.`
- `# ponytail: ceiling is manual paper trade logging via run.py --buy; upgrade path is automated 1-click broker order dispatch.`
