# Requirement Spec: Milestone 0041
## Paper Trading Multi-Day Catch-Up Replay, Automated Order Execution & Candidate Rejection Audit

- **Specification ID:** `0041-papertrade-catchup-replay-and-audit`
- **Milestone:** Baseline 7.2.1 Paper Trading Automation & Transparency Engine
- **Status:** DRAFT - PENDING USER APPROVAL (GATE 1)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Date:** 2026-11-11

---

## 1. User Value Rationale

In real-world swing trading, humans cannot sit in front of terminal scripts every single day at exact market hours. A trader may be traveling, attending meetings, or observing market holidays, missing 1 to 5 calendar days between runs of `python run.py`. 

Currently, two severe operational flaws break forward paper trading:
1. **The Single-Day Overwrite Trap (Missing Historical State):** When a user runs `python run.py` after an absence of several days, the incremental pipeline downloads all missing sessions, but the scanner only processes the single *latest* session. Any buy orders triggered on intervening days are completely skipped, never executed, and never reported to the user.
2. **The "Disappearing Candidates" Confusion (Lack of Rejection Transparency):** When a stock appears on yesterday's radar (e.g. HCLTECH coiling near EMA20) or was recommended as an actionable buy (e.g. INDUSTOWER), but disappears from today's scan, the trader has zero visibility into *why*. Did it trigger and fill? Did it gap above the ceiling? Did it break down and fail the institutional absorption filter? Without an explicit candidate progression and rejection audit log, the trader feels that "the whole point of paper trading is lost".

Milestone 0041 resolves these problems by providing:
1. **Multi-Day Session Catch-Up Replay:** Automatically tracks `last_processed_date` in `portfolio.json`. When `python run.py` executes, it detects any unplayed sessions between `last_processed_date` and the latest exchange archive, stepping through each missed trading session sequentially to simulate morning fills, intraday stops/ratchets, and EOD scans.
2. **Automated Pending Order Execution Queue:** Tier 1 actionable buys from session $T$ are queued in `pending_orders.json`. On session $T+1$, the engine verifies the actual exchange open price against the bilateral GTT bracket ($\text{Low}_T \le \text{Open} \le \text{Ceiling}_T$), auto-fills qualified trades, and updates open positions and cash balances without requiring manual CLI flags.
3. **Candidate Audit & Rejection Transparency Log ("Close But Disqualified"):** Evaluates all watchlist and radar stocks and records explicit, mathematically rigorous rejection reasons (e.g. `REJECTED_FALLING_KNIFE: Range Pos 0.14 < 0.35`, `REJECTED_WEAK_DELIVERY: Deliv 0.85x < 1.10x`). Both the terminal and the static cockpit display what happened to previous watchlist names and what missed today's hurdles.

---

## 2. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Persistent Pending Order Queue (`data/papertrade/pending_orders.json`):**
   - Stores actionable buy recommendations generated at the close of session $T$:
     - `symbol`, `scan_date`, `target_open_date`, `shares`, `entry_price` (reference close), `atr14`.
     - `opening_floor` ($\text{Low}_T$), `opening_ceiling` ($\text{Close}_T + 0.60\times\text{ATR}_{14}$).
     - `initial_stop` ($\text{Close}_T - 1.00\times\text{ATR}_{14}$), `target_price` ($\text{Close}_T + 3.00\times\text{ATR}_{14}$).
2. **Sequential Multi-Day Catch-Up Engine in `run_full_daily_cycle`:**
   - Detects all distinct trading dates between `ledger.last_processed_date` and the maximum date in `data/parquet/fo_daily_bars/`.
   - Iterates through each missing session $D$ in chronological order:
     - **Morning Fill Check:** Reads `pending_orders.json`. If session $D$ corresponds to `target_open_date`, checks session $D$'s actual `open` price.
       - If $\text{opening_floor} \le \text{open} \le \text{opening_ceiling}$: Fills paper order at `open` (deducts cash, computes statutory friction + 10 bps slippage, adds to `open_positions`). Logs fill event to replay history.
       - If $\text{open} > \text{opening_ceiling}$ or $\text{open} < \text{opening_floor}$: Cancels order with reason (`EXPIRED_GAP_UP` or `EXPIRED_GAP_DOWN`). Logs expiration event.
     - **Intraday Surveillance Check:** Evaluates all active holdings against session $D$'s `high`, `low`, and `close`. Checks $+3.0\text{ ATR}$ Target, Dynamic Acceleration Ratchet ($+2.0\text{ ATR}$ trigger), $-1.0\text{ ATR}$ stop, and holding day increment. Executes sells if barrier touched.
     - **EOD Scan & Radar:** Scores Top 65 universe on session $D$ close. Emits new pending orders for session $D+1$.
     - Advances `ledger.last_processed_date = D`.
3. **Candidate Audit & Rejection Log ("Close But Not Through"):**
   - For all stocks that were on Tier 2 Radar on day $D-1$, or met partial criteria on day $D$:
     - Evaluates specific gating conditions and records structured audit records:
       - `status`: `REJECTED` or `GRADUATED_TO_TIER_1` or `STILL_COILING`.
       - `rejection_reason`: Clear human-readable description with exact numbers (e.g. `Closed near low of day (Range Pos 0.14 < 0.35) with below-average delivery (0.85x < 1.10x). Rejected to protect against falling knife.`).
   - Appended to `daily_scan.json`, exported to `papertrade_status.json`, and displayed in terminal.
4. **Terminal & Dashboard Reporting:**
   - When multi-day catch-up runs, displays:
     ```
     [Catch-Up Replay] Detected 2 unplayed sessions (2026-11-10 to 2026-11-11):
       * 2026-11-10: EXCHANGE HOLIDAY
       * 2026-11-11: Filled BUY INDUSTOWER x 716 @ Rs.387.90 (Open within bracket Rs.377.10 - Rs.389.71)
     ```
   - Displays new section: `[TIER 2B / AUDIT] CANDIDATES CLOSE BUT DISQUALIFIED`.

### What Is NOT Needed (Negative Scope)
- NO real-money broker connections or API credentials. Strictly paper forward-testing.
- NO complex external scheduler daemons (cron/systemd) required: catch-up runs deterministically inside `python run.py`.
- NO discretionary entry without meeting the quantitative GTT opening envelope.
- NO overnight cash yield / parking (Strict Zero-Cash-Sweep Invariant).

---

## 3. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan Lens (Frictional Realism & Execution Integrity)
- **Path-Dependent State Consistency:** Skipping historical sessions corrupts portfolio accounting. If a stock broke out 2 days ago, its fill price was the Open on that day, not today's price. Replaying historical sessions sequentially ensures that cash deductions, slippage (10 bps), statutory charges, and mark-to-market valuations are mathematically identical to live forward execution.
- **Capital Capacity Conservation:** The 3-slot elastic allocation cap must be checked at the exact moment of each historical session's open. If slot 1 was taken by INDUSTOWER on Wednesday open, Thursday's morning scan must recognize that only 2 slots remain available, scaling risk accordingly.

### Euan Sinclair Lens (Expectancy Asymmetry & Microstructure Audit)
- **Disqualification Transparency:** A trader must know *why* an alert did not become a trade. In the case of HCLTECH, the drop from RSI 51.5 to 17.4 accompanied by a Range Position of 0.14 and weak delivery (0.85x) represents an institutional liquidation without buying support. Surfacing this audit reason confirms that the strategy successfully dodged adverse selection rather than suffering a software glitch.
- **Opening Gap Envelope Discipline:** If an actionable stock gaps up aggressively above $\text{Ceiling} = \text{Close} + 0.60\times\text{ATR}$, chasing it destroys statistical edge ($E < 0$). Automatically expiring orders that gap beyond the bracket enforces rigorous microstructure discipline.

### Dr. Marcos López de Prado Lens (Zero Information Leakage & Historical Auditing)
- **Point-in-Time Sequential Simulation:** Catch-up replay must compute indicators and meta-model features strictly using data up to date $D$. Feature calculation for date $D$ cannot look ahead to date $D+1$.
- **Audit Trail Immutability:** All replayed fills, expired pending orders, and candidate rejection diagnostics must be persisted to flat-file JSON logs (`pending_orders.json`, `trades.json`, `audit_log.json`) with deterministic session timestamps.

---

## 4. Execution Workflow Diagram

```
User runs: python run.py
     │
     ├─► [1/4] Incremental Data Update:
     │         Downloads latest Bhavcopies from NSE -> updates fo_daily_bars Parquet.
     │
     ├─► [2/4] Multi-Day Catch-Up Replay Loop:
     │         Let missing_dates = trading dates between last_processed_date and latest_date.
     │         FOR EACH date D in missing_dates:
     │           a. Auto-execute pending orders from D-1 against D's Open (GTT Envelope).
     │           b. Evaluate active positions against D's High/Low/Close (Stops/Ratchets/Targets).
     │           c. Run conviction scan on D close -> queue new pending orders for D+1.
     │           d. Record Candidate Rejection Audit (e.g. why HCLTECH was rejected).
     │           e. Update ledger.last_processed_date = D.
     │
     ├─► [3/4] Current Session Surveillance & Scan:
     │         Displays active positions (e.g. INDUSTOWER +Rs.6,873.60), Actionable Buys,
     │         and the Candidate Rejection Audit.
     │
     └─► [4/4] Cockpit Export:
               Exports updated papertrade_status.json & papertrade_preloaded.js.
```

---

## 5. Ceilings & Future Upgrades
- `# ponytail: ceiling is EOD replay via daily Bhavcopies; upgrade path is intraday 15-minute bar replay via Dhan historical tick cache.`

