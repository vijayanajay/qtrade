# Requirement Spec: Milestone 0042
## Monthly & Yearly Performance Scorecard, Win Tracking & Identified Candidate Metrics

- **Specification ID:** `0042-monthly-yearly-performance-tracking`
- **Milestone:** Baseline 7.2.2 Performance Metrics & Cadence Transparency
- **Status:** DRAFT - PENDING USER APPROVAL (GATE 1)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Date:** 2026-11-11

---

## 1. User Value Rationale

A quantitative swing trader needs ongoing verification that the system is operating within expected historical mathematical boundaries. In forward trading, traders often ask:
1. *“How many trades have we won vs lost so far, and what are the actual net rupee returns per month and per year?”*
2. *“How many setups are being identified each month — is market breadth expanding or contracting?”*
3. *“How does current live performance compare against the authentic 5-year empirical track record?”*

Currently, the paper cockpit shows the current portfolio snapshot and active in-flight trades, but lacks a simple, uncluttered **Monthly & Yearly Performance Ledger** that tracks:
- Historical and live closed trade win rates, profit factors, and net P&L.
- Clean Year-by-Year breakdown (Trades, Wins, Losses, Win Rate %, Net P&L ₹, Annual Return %).
- Clean Month-by-Month breakdown (Month, Identified Setups, Trades Taken, Win Rate %, Realized P&L ₹).

Milestone 0042 delivers this with **Kailash Nadh radical simplicity**: no bloated external charting libraries, just clean, high-density tabular summaries available in both the CLI (`python run.py --stats`) and the offline cockpit (`papertrade.html`).

---

## 2. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Core Metrics Aggregation Engine (`src/engine/metrics.py`):**
   - Pure function `compute_monthly_yearly_performance(trades: List[Dict[str, Any]], initial_capital: float = 500000.0) -> Dict[str, Any]`.
   - Computes:
     - **Overall Summary:** Total Trades, Wins, Losses, Historical Positive Frequency (Win Rate %), Total Net P&L (₹), Profit Factor, Net Expectancy in ATR.
     - **Yearly Breakdown:** Grouped by exit year (2022 to 2026):
       - `year`, `trades_count`, `wins`, `losses`, `win_rate_pct`, `net_pnl`, `return_pct`.
     - **Monthly Breakdown:** Grouped by exit month (YYYY-MM):
       - `month`, `trades_count`, `wins`, `losses`, `win_rate_pct`, `net_pnl`, `net_expectancy_atr`.
2. **Monthly Identified Setups Cadence Tracker:**
   - Tracks the count of stocks identified by the scanner each month across tiers:
     - `tier1_count`: Actionable dips triggered.
     - `tier2_count`: Coiling leaders on advance radar.
   - Persisted in `data/papertrade/scan_history.json` and aggregated into monthly stats.
3. **Unified CLI Scorecard (`python run.py --stats`):**
   - Displays a clean ASCII terminal summary of yearly and recent monthly performance for both live paper trades and the 5-year benchmark prior.
4. **Dashboard Integration (`data/static/papertrade.html` & `papertrade.js`):**
   - Section 6: **“📈 Historical & Paper Performance Scorecard (Monthly & Yearly Breakdown)”**.
   - Includes:
     - Summary KPI cards: Total Completed Trades, Win Rate %, Total Realized P&L, Profit Factor.
     - Toggle / Selector: **Paper Trading Realized** vs **5-Year Benchmark Baseline 7.2 (112 Trades)**.
     - High-density yearly performance table.
     - High-density monthly performance table.

### What Is NOT Needed (Negative Scope)
- NO complex external visualization frameworks (e.g. D3, Highcharts, Chart.js).
- NO speculative forward projections or hypothetical yield curves.
- NO alteration to the frozen Baseline 7.2 strategy rules or trade logic.

---

## 3. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan Lens (Frictional Realism & Net Realized Capital)
- **Net of All Charges:** All monthly and yearly returns must reflect net realized capital after deducting full statutory taxes (STT, GST, turnover, stamp duty) and 10 bps slippage. Gross returns are strictly vanity metrics and must never be shown alone.
- **Capital Basis Alignment:** Monthly and annual return percentages must be computed against the starting capital basis (₹5,00,000) rather than dynamic compounded denominator noise, ensuring transparent operational comparison across calendar intervals.

### Euan Sinclair Lens (Expectancy Asymmetry & Monthly Sampling Noise)
- **Cadence & Opportunity Frequency:** Swing trading on daily bars in a 65-stock universe produces approximately 2 to 4 trades per active month. Surfacing the monthly identified setups alongside actual fills proves whether a quiet month was caused by market regime discipline (lack of qualifying setups) or missed execution.
- **Asymmetric Win Distributions:** Monthly P&L can be lumpy (e.g. +₹1,14,000 in July 2026 vs -₹35,000 in June 2026). Displaying both win rate and Net Expectancy in ATR prevents recency bias from a single losing trade.

### Dr. Marcos López de Prado Lens (Point-in-Time Auditing & SEBI Phrasing)
- **Zero Lookahead in Reporting:** A trade belongs strictly to the month and year of its final exit settlement (`exit_date`), preserving point-in-time path dependency.
- **SEBI Phrasing Compliance:** All metric tables must use statutory descriptive language: *“Historical Sample Positive Frequency”* instead of *“Win Rate”*, and *“Historical Realized Net P&L”* instead of *“Guaranteed Return”*.

---

## 4. Execution Workflow Specification

```
User runs: python run.py --stats
     │
     ├─► [1/3] Reads data/papertrade/trades.json (live paper trades).
     │         Reads data/static/api/v1/historical_trades.json (5-year benchmark prior).
     │
     ├─► [2/3] Computes Yearly & Monthly Performance Rollup:
     │         - Aggregates trades by year & month.
     │         - Calculates Net P&L, Win/Loss counts, Positive Frequency %, and Expectancy (ATR).
     │
     └─► [3/3] Displays Clean Terminal Tables & Exports to Dashboard JSON:
               - Yearly Breakdown Table
               - Monthly Breakdown Table (Recent 12 Months)
               - Exports to data/static/api/v1/performance_scorecard.json
```

---

## 5. Ceilings & Future Upgrades
- `# ponytail: ceiling is monthly calendar aggregation; upgrade path is rolling 30-day and 90-day Sharpe / Calmar windows.`

