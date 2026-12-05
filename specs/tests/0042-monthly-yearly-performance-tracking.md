# Test Spec: Milestone 0042
## Monthly & Yearly Performance Scorecard, Win Tracking & Identified Candidate Metrics

- **Specification ID:** `0042-monthly-yearly-performance-tracking`
- **Milestone:** Baseline 7.2.2 Performance Metrics & Cadence Transparency
- **Status:** DRAFT - PENDING USER APPROVAL (GATE 2)
- **Council Reviewers:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Test File:** `tests/test_0042_monthly_yearly_performance.py`
- **Date:** 2026-11-11

---

## 1. Test Invariants & Golden Rules

1. **Net Friction Invariant (Chan Lens):** Realized returns per month and year must strictly use `net_pnl` (after all statutory charges and slippage), never gross gains.
2. **Date Allocation Rule (López de Prado Lens):** A trade's realization date is strictly its `exit_date`. If a trade opens on `2026-01-28` and exits on `2026-02-04`, its P&L belongs strictly to February 2026 (`2026-02`).
3. **SEBI Safe Harbor Terminology:** Positive outcomes must be reported as *Historical Sample Positive Frequency* (positive count / total count).
4. **Frozen Test Rule:** Once approved, this test specification is strictly frozen. No test scenario may be softened or modified to fit broken code.

---

## 2. Test Scenarios

### Scenario 1: Yearly Performance Aggregation (Dr. Ernest P. Chan Lens)
- **Given:**
  - A sample list of 4 completed trades across 2024 and 2025:
    - Trade 1: Exit `2024-03-15`, `net_pnl = 15000.0` (Win)
    - Trade 2: Exit `2024-06-20`, `net_pnl = -5000.0` (Loss)
    - Trade 3: Exit `2025-01-10`, `net_pnl = 20000.0` (Win)
    - Trade 4: Exit `2025-04-12`, `net_pnl = 10000.0` (Win)
- **When:**
  - `compute_monthly_yearly_performance(trades, initial_capital=500000.0)` is executed.
- **Then:**
  - Year 2024: 2 trades, 1 Win / 1 Loss (50.0% win rate), Total Net P&L = +Rs. 10,000.00, Return = +2.0%.
  - Year 2025: 2 trades, 2 Wins / 0 Losses (100.0% win rate), Total Net P&L = +Rs. 30,000.00, Return = +6.0%.
  - Overall summary: 4 trades, 3 Wins / 1 Loss (75.0% win rate), Total Net P&L = +Rs. 40,000.00, Return = +8.0%.

---

### Scenario 2: Monthly Breakdown & Net Expectancy in ATR (Euan Sinclair Lens)
- **Given:**
  - A sample list of trades with `exit_date` in `2026-07` and `2026-08`:
    - Trade A: Exit `2026-07-10`, `net_pnl = 25000.0`, `net_pnl_in_atr = 2.50`
    - Trade B: Exit `2026-07-22`, `net_pnl = 15000.0`, `net_pnl_in_atr = 1.50`
    - Trade C: Exit `2026-08-05`, `net_pnl = -8000.0`, `net_pnl_in_atr = -0.80`
- **When:**
  - Monthly metrics are computed.
- **Then:**
  - Month `2026-07`: 2 trades, 2W / 0L (100.0%), Net P&L = +Rs. 40,000.00, Mean Expectancy = +2.00 ATR.
  - Month `2026-08`: 1 trade, 0W / 1L (0.0%), Net P&L = -Rs. 8,000.00, Mean Expectancy = -0.80 ATR.

---

### Scenario 3: Monthly Setup Identification Cadence Tracking
- **Given:**
  - Scanner runs across multiple sessions in `2026-11`.
  - Scan on 2026-11-09 identifies: 1 Tier 1 buy (`INDUSTOWER`) and 1 Tier 2 radar (`HCLTECH`).
  - Scan on 2026-11-11 identifies: 0 Tier 1 buys and 0 Tier 2 radar.
- **When:**
  - The monthly cadence aggregator compiles November 2026 metrics.
- **Then:**
  - Month `2026-11` records: `tier1_identified_count = 1`, `tier2_identified_count = 1`.

---

### Scenario 4: CLI `--stats` Reporting Output
- **Given:**
  - `historical_trades.json` containing 112 trades from Baseline 7.2.
- **When:**
  - The CLI runner executes `python run.py --stats`.
- **Then:**
  - Output displays:
    - Total Trades: 112, Positive Frequency: ~72.3%.
    - Yearly table covering 2022 to 2026 with trade counts, win rates, and net P&L.
    - Recent 12-month table with month, trade count, win rate, and net P&L.

---

### Scenario 5: Dashboard Contract Export & Offline UI Schema
- **Given:**
  - Computed monthly and yearly breakdown records.
- **When:**
  - `export_papertrade_dashboard()` is executed.
- **Then:**
  - `papertrade_status.json` and `papertrade_preloaded.js` contain:
    - `performance_scorecard`:
      - `summary`: total trades, win rate, net P&L, profit factor.
      - `yearly`: list of annual breakdown objects.
      - `monthly`: list of monthly breakdown objects.
  - `papertrade.html` renders Section 6 with summary metric cards, yearly table, and monthly table.

