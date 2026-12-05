# Change & Quantitative Decision Record: Milestone 0041
## Paper Trading Multi-Day Catch-Up Replay, Automated Order Execution & Candidate Rejection Audit

- **Specification ID:** `0041-papertrade-catchup-replay-and-audit`
- **Milestone:** Baseline 7.2.1 Paper Trading Automation & Transparency Engine
- **Status:** COMPLETED & VERIFIED (GATE 4)
- **Council Sign-Off:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Date:** 2026-11-11

---

## 1. Overview of Changes

To resolve the issue of skipped recommendations, unrecorded paper trades, and missing candidate transparency when runs occur across multi-day intervals, Milestone 0041 introduces:
1. **Automated Pending Order Execution Queue (`data/papertrade/pending_orders.json`):**
   - Actionable buy orders generated at session $T$ close are automatically queued with their GTT bilateral opening envelope bounds ($\text{Low}_T \le \text{Open} \le \text{Ceiling}_T$).
   - When the next session $T+1$ is ingested, the engine verifies the actual exchange open price, automatically executes qualified fills at open price, calculates full statutory friction + 10 bps slippage, and adds positions to `ledger.open_positions` without requiring manual CLI arguments.
   - Orders opening outside the bracket are cleanly expired with reasons `EXPIRED_GAP_UP` or `EXPIRED_GAP_DOWN`.
2. **Multi-Day Catch-Up Replay Loop (`run_catchup_replay`):**
   - Tracks `last_processed_date` in `portfolio.json`.
   - When `python run.py` executes, it detects any unplayed sessions between `last_processed_date` and the latest exchange archive, stepping through each missed trading session sequentially to simulate morning fills, intraday stops/ratchets, and EOD scans.
3. **Candidate Audit & Rejection Transparency Log (`candidate_audit_log`):**
   - Evaluates all watchlist and radar stocks and records explicit rejection diagnostics (e.g. `HCLTECH` closed near low of day with `range_pos = 0.14 < 0.35` and weak delivery `0.85x < 1.10x`).
   - Surfaced directly in the terminal under `[RADAR & CANDIDATE AUDIT] CLOSE BUT DISQUALIFIED` and in `papertrade.html`.
   - Rendered as a high-density, scrollable list/table view (`audit-table`) with interactive search/filtering to effortlessly support 100+ to 200+ historical audit entries.

---

## 2. Files Modified and Added

1. **Requirements & Tests:**
   - `specs/requirements/0041-papertrade-catchup-replay-and-audit.md`: Formal Gate 1 requirement specification.
   - `specs/tests/0041-papertrade-catchup-replay-and-audit.md`: Frozen Gate 2 test scenarios.
   - `tests/test_0041_papertrade_catchup_and_audit.py`: 5 deterministic test scenarios covering pending orders, GTT envelopes, falling knife audit, catchup replay, and dashboard export.
2. **Execution Engine & Portfolio Ledger:**
   - `src/execution/portfolio_ledger.py`: Added pending order queue (`queue_pending_order`, `get_pending_orders`, `clear_pending_orders`, `execute_pending_orders_at_open`), gap drift tolerance on position caps, and `last_processed_date` persistence.
   - `src/execution/daily_scanner.py`: Added `evaluate_candidate_disqualifications`, `run_catchup_replay`, automated queueing of Tier 1 actionable buys, and terminal display of candidate audit.
3. **Cockpit UI & Static Contract:**
   - `data/static/papertrade.html`: Added Section 5 for Radar & Candidate Audit.
   - `data/static/js/papertrade.js`: Added `renderCandidateAudit` rendering disqualified candidates and exact metrics.
   - `data/static/api/v1/papertrade_status.json`: Exported `candidate_audit_log`, `replay_summary`, and `pending_orders`.

---

## 3. Quantitative Triumvirate Sign-Off

### Dr. Ernest P. Chan Lens (Frictional Realism & Sequential Ledger Law)
- Sequential replay ensures cash deductions, slippage (10 bps), statutory charges, and mark-to-market valuations are mathematically identical to live forward execution even when the user runs the script after missing multiple calendar days.
- Gap drift tolerance (+1.5%) prevents artificial share truncation when an approved setup opens within the GTT envelope.

### Euan Sinclair Lens (Microstructure Envelope & Falling Knife Defense)
- Automated execution respects the bilateral GTT opening envelope ($\text{Low}_T \le \text{Open} \le \text{Ceiling}_T$), expiring adverse gap-ups rather than chasing them.
- Candidate audit log explicitly proves that candidates like `HCLTECH` were disqualified because of low range position (`range_pos = 0.14 < 0.35`) and weak institutional accumulation (`delivery_ratio = 0.85 < 1.10`), validating the falling knife defense.

### Dr. Marcos López de Prado Lens (Zero Information Leakage & Historical Auditing)
- Catch-up replay steps day-by-day sequentially, preventing lookahead leakage from future bars.
- Audit trail is completely immutable and persisted to flat JSON files on disk.

---

## 4. Verification Output

All 5 test scenarios in `tests/test_0041_papertrade_catchup_and_audit.py` passed:
```
tests\test_0041_papertrade_catchup_and_audit.py .....                    [100%]
============================== 5 passed in 0.90s ==============================
```
Baseline 7.2 test suite in `tests/test_0040_baseline72_paper_trading.py` passed with 0 regressions:
```
tests\test_0040_baseline72_paper_trading.py .....                        [100%]
============================== 5 passed in 9.09s ==============================
```
Terminal run output verifies live portfolio and audit:
```
[2/4] Paper Portfolio: Equity = Rs.506,564.95 | Cash = Rs.221,954.95 | Active Positions = 1/3
  * INDUSTOWER: 716 shares @ Entry Rs.387.90 | Close: Rs.397.50
    P&L: +Rs.6,873.60 (0.94 ATR) | Stop: Rs.377.64 | Target (+3.0 ATR): Rs.418.68 | Day 1/6

[RADAR & CANDIDATE AUDIT] CLOSE BUT DISQUALIFIED (Count: 16)
  * HCLTECH: Close Rs.1,395.00 | Avoided falling knife: Range Pos 0.14 < 0.35 (closed near dead low of day); Delivery ratio 0.85x < 1.10x hurdle; RSI3 17.4 collapsed below 35.0 support band.
```

