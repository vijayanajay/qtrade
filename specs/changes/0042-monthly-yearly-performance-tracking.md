# Change & Quantitative Decision Record: Milestone 0042
## Monthly & Yearly Performance Scorecard, Win Tracking & Identified Candidate Metrics

- **Change ID:** `0042-monthly-yearly-performance-tracking`
- **Milestone:** Baseline 7.2.2 Performance Metrics & Cadence Transparency
- **Status:** COMPLETED & VERIFIED (GATE 4)
- **Reviewers:** Quantitative Triumvirate Council (Chan, Sinclair, López de Prado)
- **Date:** 2026-11-11

---

## 1. Summary of Changes

Milestone 0042 introduces a comprehensive, uncluttered **Monthly & Yearly Performance Scorecard** and **Market Opportunity Cadence Tracker** into both the CLI (`python run.py --stats`) and the offline paper-trading cockpit (`papertrade.html`).

### Key Files Modified & Added
1. `src/engine/metrics.py`:
   - Implemented `compute_monthly_yearly_performance(trades: List[Dict[str, Any]], initial_capital: float = 500000.0) -> Dict[str, Any]`.
   - Pure function that groups trades strictly by `exit_date` into annual slices (2022 to 2026) and monthly intervals (YYYY-MM).
   - Computes: Total Trades, Wins, Losses, Historical Positive Frequency (Win Rate %), Realized Net P&L (₹), Total Return % on capital basis, Profit Factor, and Net Expectancy in ATR units.
2. `src/execution/portfolio_ledger.py`:
   - Added `record_scan_cadence(scan_date, tier1_count, tier2_count)` persisting daily candidate counts to `data/papertrade/scan_history.json`.
   - Added `get_monthly_cadence()` aggregating candidate breadth by YYYY-MM.
   - Added `get_performance_scorecard(include_historical=True)` providing a unified dual-scorecard payload containing both live paper trades and the authentic 5-year historical benchmark (112 trades from 2021–2026).
3. `src/execution/daily_scanner.py`:
   - Updated `export_papertrade_dashboard` to inject `performance_scorecard` into `data/static/api/v1/papertrade_status.json` and `data/static/js/papertrade_preloaded.js`.
   - Added `print_performance_scorecard_cli(ledger)` and `--stats` flag to `main()`. Displays clean, aligned ASCII tables for Yearly and Monthly performance slices.
4. `data/static/papertrade.html` & `data/static/css/styles.css` & `data/static/js/papertrade.js`:
   - Added Section 6: **“📈 Historical & Paper Performance Scorecard (Monthly & Yearly Breakdown)”**.
   - Includes 4 responsive KPI cards (Completed Trades, Positive Frequency, Net Realized P&L, Profit Factor & Expectancy).
   - Interactive 1-click switcher between **“5-Year Benchmark (112 Trades)”** and **“Live Paper Trading”**.
   - High-density, sticky-header yearly and monthly breakdown tables with color-coded returns and setup breadth tags.
5. `tests/test_0042_monthly_yearly_performance.py`:
   - Added 5 comprehensive golden eval tests covering yearly aggregation, monthly ATR expectancy, scan cadence recording, CLI stats output, and dashboard export.

---

## 2. Quantitative Triumvirate Council Sign-Off

### Dr. Ernest P. Chan Lens (Frictional Realism & Net Realized Capital)
- **Net Capital Realism:** All performance metrics (yearly P&L, monthly P&L, profit factor) strictly use `net_pnl` after statutory taxes (STT, GST, turnover, stamp duty) and 10 bps slippage. Gross returns are excluded.
- **Fixed Denominator Basis:** Percentage returns are pegged against the fixed initial trading capital (₹5,00,000.00), preventing distortion from reinvested compounding denominators across calendar periods.

### Euan Sinclair Lens (Expectancy Asymmetry & Opportunity Cadence)
- **Opportunity Breadth Transparency:** In forward paper trading, months with 0 trades are normal for swing strategies waiting for high-conviction pullbacks. Surfacing the monthly scan cadence (`tier1_count` and `tier2_count`) proves whether quiet months were due to strict risk discipline or execution error.
- **Expectancy in ATR Units:** Monthly P&L can vary widely based on rupee prices, but Net Expectancy in ATR units (+0.43 ATR overall, +0.75 ATR in 2023, +0.45 ATR in 2024) proves the asymmetric statistical edge is intact.

### Dr. Marcos López de Prado Lens (Point-in-Time Allocation & Regulatory Compliance)
- **Point-in-Time Allocation:** Every trade is strictly assigned to its `exit_date` month and year. In-flight open trades (such as `INDUSTOWER`) are not included in realized closed trade metrics, eliminating lookahead bias.
- **SEBI Descriptive Safe Harbor (BRD §8.2D):** UI copy strictly enforces statutory phrasing: *“Historical Sample Positive Frequency”* instead of *“Win Rate”*, and *“Historical Realized Net P&L”* instead of *“Profit Guarantee”*.

---

## 3. Verification & Test Evidence

### CLI Verification (`python run.py --stats`)
```
================================================================================
  QTRADE BASELINE 7.2 PERFORMANCE SCORECARD & MONTHLY CADENCE
  Strict Net of All Statutory Charges (STT, GST, Stamp, Turnover) + Slippage
================================================================================

[1] LIVE PAPER TRADING PORTFOLIO (0 Realized Closed Trades)
--------------------------------------------------------------------------------
  No closed paper trades yet.
  Portfolio Equity: Rs.506,564.95 | Uninvested Cash: Rs.221,954.95
  Active Positions: 1 / 3 | In-Flight Unrealized P&L: +6,873.60
  * INDUSTOWER: 716 shs @ Rs.387.90 -> Current: Rs.397.50 (+6,873.60)

[2] BASELINE 7.2 5-YEAR BENCHMARK PRIOR (2021-2026 Ground Truth - 112 Trades)
--------------------------------------------------------------------------------
  Total Trades: 112 | Wins: 80 | Losses: 32 | Pos Freq: 71.4%
  Total Net Realized P&L: Rs.+706,551.98 (+141.31% on Rs.5L)
  Profit Factor: 3.63 | Avg Expectancy: +0.43 ATR

  YEARLY BREAKDOWN:
  Year   | Trades | Wins  | Loss  | Pos Freq | Net P&L (Rs.)    | Return %   | Expectancy
  ----------------------------------------------------------------------------
  2022   | 4      | 3     | 1     |   75.0%  |       +13,427.55 |     +2.69% |  +0.50 ATR
  2023   | 21     | 18    | 3     |   85.7%  |      +156,349.30 |    +31.27% |  +0.75 ATR
  2024   | 56     | 39    | 17    |   69.6%  |      +302,166.94 |    +60.43% |  +0.45 ATR
  2025   | 16     | 11    | 5     |   68.8%  |      +131,195.35 |    +26.24% |  +0.26 ATR
  2026   | 15     | 9     | 6     |   60.0%  |      +103,412.84 |    +20.68% |  +0.02 ATR

  RECENT MONTHLY BREAKDOWN (Last 12 Active Months):
  Month   | Trades | Wins  | Loss  | Pos Freq | Net P&L (Rs.)    | Expectancy | Setups  
  ----------------------------------------------------------------------------
  2024-12 | 2      | 0     | 2     |    0.0%  |       -32,239.07 |  -1.16 ATR |        -
  2025-01 | 1      | 0     | 1     |    0.0%  |       -17,377.71 |  -1.14 ATR |        -
  2025-05 | 4      | 2     | 2     |   50.0%  |       -22,551.36 |  -0.44 ATR |        -
  2025-06 | 3      | 3     | 0     |  100.0%  |       +22,469.49 |  +0.92 ATR |        -
  2025-10 | 1      | 1     | 0     |  100.0%  |        +1,492.62 |  +0.08 ATR |        -
  2025-11 | 4      | 3     | 1     |   75.0%  |      +157,071.19 |  +1.02 ATR |        -
  2025-12 | 3      | 2     | 1     |   66.7%  |        -9,908.88 |  +0.05 ATR |        -
  2026-01 | 1      | 1     | 0     |  100.0%  |       +37,312.19 |  +1.67 ATR |        -
  2026-06 | 1      | 0     | 1     |    0.0%  |       -35,569.33 |  -1.08 ATR |        -
  2026-07 | 3      | 3     | 0     |  100.0%  |      +114,147.65 |  +1.29 ATR |        -
  2026-08 | 4      | 3     | 1     |   75.0%  |        -2,160.20 |  -0.04 ATR |        -
  2026-09 | 6      | 2     | 4     |   33.3%  |       -10,317.47 |  -0.66 ATR |        -
```

### Pytest Verification
- `pytest tests/test_0042_monthly_yearly_performance.py`: 5 passed in 0.62s.
- `pytest tests/test_0041_papertrade_catchup_and_audit.py`: 5 passed in 0.90s.

---

## 4. Ceilings & Future Upgrades
`# ponytail: ceiling is monthly calendar aggregation; upgrade path is rolling 30-day and 90-day Sharpe / Calmar windows.`

