# Test Spec: Milestone 0041
## Paper Trading Multi-Day Catch-Up Replay, Automated Order Execution & Candidate Rejection Audit

- **Specification ID:** `0041-papertrade-catchup-replay-and-audit`
- **Milestone:** Baseline 7.2.1 Paper Trading Automation & Transparency Engine
- **Status:** DRAFT - PENDING USER APPROVAL (GATE 2)
- **Council Reviewers:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Test File:** `tests/test_0041_papertrade_catchup_and_audit.py`
- **Date:** 2026-11-11

---

## 1. Test Invariants & Golden Rules

1. **Path-Dependent Execution Law (Chan Lens):** When replaying missing sessions $D_1, D_2, \dots, D_k$, each session must execute sequentially. Orders queued on Day $D_1$ must check Day $D_2$'s Open price for GTT bracket satisfaction ($\text{Low}_{D_1} \le \text{Open}_{D_2} \le \text{Ceiling}_{D_1}$), deduct exact entry statutory friction + 10 bps slippage, and update active holdings before Day $D_2$'s intraday high/low/close are evaluated.
2. **Microstructure GTT Envelope Discipline (Sinclair Lens):** If a pending order's stock opens above $\text{Ceiling}_{D_1} = \text{Close}_{D_1} + 0.60\times\text{ATR}$ or below $\text{Low}_{D_1}$, the order MUST expire unfilled with reason `EXPIRED_GAP_UP` or `EXPIRED_GAP_DOWN`. It must never chase an adverse opening auction.
3. **Falling Knife & Absorption Disqualification Law (Sinclair/Chan Lens):** If a stock meets decile 8–10 RS ranking or was previously coiling near the 20 EMA, but closes in the bottom 35% of its daily range ($\text{range\_pos} < 0.35$) or fails institutional delivery ($\text{delivery\_ratio} < 1.10$), the candidate audit engine MUST explicitly record `REJECTED_FALLING_KNIFE` and `REJECTED_WEAK_DELIVERY` with the exact numeric metrics.
4. **Historical Gap Catch-Up Law (López de Prado Lens):** If `last_processed_date` is $T$ and the parquet dataset contains dates up to $T+k$, running the catch-up loop must advance `last_processed_date` to $T+k$ and produce a unified history of missed fills, exits, and scans.
5. **Frozen Test Rule:** Once approved, this test specification is strictly frozen. No test scenario may be softened or modified to fit broken code.

---

## 2. Test Scenarios

### Scenario 1: Automated Pending Order Queue & GTT Opening Fill (Dr. Ernest P. Chan Lens)
- **Given:**
  - A clean `PortfolioLedger` with ₹5,00,000 cash balance.
  - A queued buy order in `pending_orders.json` for `INDUSTOWER` generated on `2026-11-09`:
    - Reference Close: Rs. 383.55, ATR14: Rs. 10.26, Shares: 716.
    - Opening Floor: Rs. 377.10, Opening Ceiling: Rs. 389.71.
    - Target: Rs. 414.33, Stop: Rs. 373.29.
- **When:**
  - The next session `2026-11-11` opens with `INDUSTOWER` opening price = Rs. 387.90.
  - The engine executes the morning pending order check.
- **Then:**
  - `INDUSTOWER` is filled at `387.90`.
  - Cash is deducted by `716 * 387.90 + half statutory friction` (~Rs. 278,045).
  - `INDUSTOWER` is added to `ledger.open_positions` with `entry_price = 387.90`, `initial_stop = 377.64`, `target = 418.68`, and `holding_days = 1`.
  - The pending order is cleared from `pending_orders.json`.
  - An execution fill record is appended to the session log.

---

### Scenario 2: GTT Envelope Rejection on Adverse Opening Gap (Euan Sinclair Lens)
- **Given:**
  - A queued buy order for `RELIANCE` on session $T$:
    - Close: Rs. 2,500.00, ATR14: Rs. 50.00.
    - Opening Floor: Rs. 2,470.00, Opening Ceiling: Rs. 2,530.00.
- **When:**
  - On session $T+1$, `RELIANCE` gaps up aggressively at open to Rs. 2,545.00 (> Ceiling 2,530.00).
- **Then:**
  - The order is NOT filled. Cash remains 100% untouched.
  - `RELIANCE` does NOT enter `open_positions`.
  - Order status is marked as `EXPIRED_GAP_UP` with description `Open Rs.2545.00 exceeded ceiling Rs.2530.00 (+0.60 ATR)`.
  - Order is removed from active pending queue.

---

### Scenario 3: Candidate Rejection & Near-Miss Audit (Sinclair / Chan Falling Knife Lens)
- **Given:**
  - Market data for `HCLTECH` on `2026-11-11`:
    - `close`: Rs. 1,395.00, `low`: Rs. 1,389.20, `high`: Rs. 1,431.20 (`range_pos = 0.138`).
    - `delivery_ratio`: 0.846 (< 1.10 required).
    - `rsi3`: 17.43 (< 35 required for coiling radar, < 44 required for dip).
    - Was on Tier 2 Radar on `2026-11-09`.
- **When:**
  - The candidate audit evaluator runs on `2026-11-11`.
- **Then:**
  - `HCLTECH` is classified in `candidate_audit_log` with status `DISQUALIFIED`.
  - Disqualification reasons contain:
    - `REJECTED_FALLING_KNIFE` (Range position 0.14 < 0.35 threshold).
    - `REJECTED_WEAK_DELIVERY` (Delivery ratio 0.85x < 1.10x threshold).
  - A clear audit note explains: `Avoided falling knife: closed near low of day without institutional accumulation.`

---

### Scenario 4: Multi-Day Sequential Catch-Up Replay Loop (Dr. Marcos López de Prado Lens)
- **Given:**
  - Ledger `last_processed_date` is `2026-11-06` (Friday).
  - Parquet dataset contains two subsequent sessions: `2026-11-09` (Monday) and `2026-11-11` (Wednesday).
  - On Friday `2026-11-06`, `INDUSTOWER` generated a Tier 1 actionable buy.
- **When:**
  - The runner executes `run_catchup_replay()`.
- **Then:**
  - The engine detects 2 missing sessions (`2026-11-09` and `2026-11-11`).
  - Session 1 (`2026-11-09`) is replayed:
    - Pending buy evaluated and filled at `2026-11-09` Open.
    - Surveillance executed against `2026-11-09` High/Low/Close.
    - Scan executed on `2026-11-09` close.
  - Session 2 (`2026-11-11`) is replayed:
    - Position holding days incremented to 2.
    - MTM updated against `2026-11-11` Close.
    - Dynamic Acceleration Ratchet evaluated.
  - `ledger.last_processed_date` advances to `2026-11-11`.
  - Replay summary records all actions taken across both days.

---

### Scenario 5: Dashboard Contract Schema & Offline Replay Export
- **Given:**
  - A ledger with 1 active position (`INDUSTOWER`), 0 actionable sells, and candidate audit entries for `HCLTECH`.
- **When:**
  - `export_papertrade_dashboard()` is called.
- **Then:**
  - `papertrade_status.json` and `papertrade_preloaded.js` contain:
    - `candidate_audit_log`: Non-empty list containing `HCLTECH` with rejection details.
    - `replay_summary`: Metadata detailing last catch-up date and sessions replayed.
    - `open_positions`: Includes `INDUSTOWER` with live MTM and ratcheted stops.
  - Preloaded JavaScript validly assigns `window.__PAPERTRADE_STATUS__`.

