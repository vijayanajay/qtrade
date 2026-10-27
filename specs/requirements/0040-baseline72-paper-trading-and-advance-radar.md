# Requirement Spec: Milestone 0040
## Baseline 7.2 Daily Paper Trading Cockpit, Automated NSE Incremental Data Pipeline & Advance "Close-to-Buy" Radar

- **Specification ID:** `0040-baseline72-paper-trading-and-advance-radar`
- **Milestone:** Baseline 7.2.0 Daily Paper Trading Execution Engine & 1-Command Root Runner (`run.py`)
- **Status:** DRAFT - PENDING USER APPROVAL (GATE 1)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Date:** 2026-10-27

---

## 1. User Value Rationale

Quantitative trading strategies often suffer from **execution friction degradation** when transitioning from backtesting to live or forward paper trading. Traders encounter three fatal traps:
1. **The Stale Data Trap:** Manually downloading CSV files or running on stale cached datasets results in phantom signals that do not reflect actual exchange closes or institutional delivery volumes.
2. **Strategy Drift (Discrepancy Trap):** Subtle differences between the backtest engine (e.g. `dual_sleeve_runner.py`) and the live scanner (e.g. `daily_scanner.py`) in indicators, sizing caps, or exit logic destroy the statistical edge.
3. **The Panic Execution Trap:** At 9:15 AM IST market open, a trader cannot evaluate 65 stocks and calculate bracket order parameters in real time. Without advance warning, actionable dips are missed or chased at adverse prices.

Milestone 0040 solves this completely by delivering:
1. **1-Command Root Runner (`run.py`):** Running `python run.py` automatically performs the entire daily workflow without requiring complex flags or manual parameters.
2. **Automated Incremental NSE Data Retrieval:** Compares the latest available date in `data/parquet/fo_daily_bars/` with today/yesterday, downloads official NSE Cash Bhavcopy, Delivery, and F&O archives directly from `nsearchives.nseindia.com`, parses, enriches, and appends them to the Parquet dataset. No stale data.
3. **100% Spot-On Replication of Baseline 7.2:**
   - Top 65 Liquid NSE F&O Universe.
   - Multi-Tier RS Leader Dip Engine (Tier 1 RS $\ge 0.80$ RSI3 $\le 48$, deliv $\ge 1.08$; Tier 2 RS $\ge 0.65$ RSI3 $\le 44$, deliv $\ge 1.10$; Tier 3 Broad RSI3 $\le 40$, deliv $\ge 1.10$).
   - Frozen LightGBM meta-model filter ($P \ge 0.500$).
   - 3-Slot Elastic Sizing (55% solo, 40% duo, 30% trio, and $\ge 6\%$ residual cash fill).
   - Dynamic Acceleration Ratchet at $+2.0\text{ ATR}$ locking $+1.0\text{ ATR}$ and trailing at $0.50\text{ ATR}$.
4. **Advance "Close-to-Buy" Radar:** Gives a 1 to 2 day advance heads-up on market leaders coiling within 1.0% of their 20 EMA with cooling RSI3 ($35 \le \text{RSI3} \le 55$), enabling the trader to prepare before the trigger fires.
5. **Interactive Zero-Server Paper Cockpit:** Automatically updates `data/static/papertrade.html` with current portfolio holdings, equity curve, ledger journal, and radar cards, accessible by double-clicking under `file:///`.

---

## 2. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Root Runner (`run.py`):**
   - Clean, lightweight entry script at repository root (`d:\Code\qtrade\run.py`).
   - Default behavior (`python run.py`):
     - Step 1: Incremental NSE Bhavcopy & Delivery auto-update.
     - Step 2: Surveillance of open positions for **ACTIONABLE SELLS** (Target, Stops, Ratchets, Expiries).
     - Step 3: Top 65 scan for **ACTIONABLE BUYS** (Sizing, GTT bracket parameters).
     - Step 4: Advance "Close-to-Buy" Radar & Conviction Radar display.
     - Step 5: Static JSON & preloaded JS export for `data/static/papertrade.html`.
   - Optional CLI shortcuts:
     - `python run.py --buy SYMBOL` (Records trade entry in `portfolio.json`).
     - `python run.py --close SYMBOL` (Records trade exit in `portfolio.json`).
     - `python run.py --status` (Displays portfolio holdings and cash).
2. **Automated Incremental Data Pipeline (`src/data/incremental_downloader.py` or `src/data/pipeline.py`):**
   - Detects date gap between `data/parquet/fo_daily_bars/` max date and current date.
   - Fetches official Bhavcopy, Delivery report, and F&O Bhavcopy from `nsearchives.nseindia.com`.
   - Ingests and enriches new rows for the Top 65 liquid F&O stocks.
   - Appends to Parquet and recomputes rolling indicators (EMA20, EMA50, ATR14, RSI3, 63d RS Rank, Volatility Regime).
3. **100% Baseline 7.2 Scanner & Portfolio Ledger Alignment (`daily_scanner.py` & `portfolio_ledger.py`):**
   - Updates `PortfolioLedger` to 3 max slots, $+3.00\text{ ATR}$ target, $+2.0\text{ ATR}$ acceleration ratchet surveillance, $+1.5\text{ ATR}$ dynamic trailing lock, $+1.0\text{ ATR}$ breakeven stop, and $-1.0\text{ ATR}$ initial stop.
   - Implements exact 3-slot elastic allocation and residual cash sizing.
4. **Advance "Close-to-Buy" Radar Engine:**
   - **Tier 1: ACTIONABLE BUY (Triggered Today, $P \ge 0.500$):** Ready for 9:15 AM open auction entry with GTT bracket parameters.
   - **Tier 2: ADVANCE RADAR: CLOSE TO BUY (1-2 Days Heads-Up):** Decile 8–10 leaders (`rank_rs_63 >= 0.65`) coiling within 1.0% of 20 EMA (`abs(dist_ema20_pct) <= 1.0%`) with cooling RSI3 ($35 \le \text{RSI3} \le 55$).
   - **Tier 3: CONVICTION RADAR (Near-Miss):** Dip criteria met, but meta-model probability is $0.460 \le P < 0.500$.
   - **Tier 4: DORMANT:** Stocks not coiling or in downtrend.

### What Is NOT Needed (Negative Scope)
- NO external database servers (PostgreSQL/MySQL/Redis) or cloud infrastructure.
- NO complex web server daemons (Zero-Server Invariant: flat file static HTML under `file:///`).
- NO synthetic benchmark data generation (Strict Real-Exchange Data Invariant).
- NO non-F&O stocks (Strict F&O-Linked Universe Invariant).
- NO overnight cash sweep or external yield vehicles (Strict Zero-Cash-Sweep Invariant).

---

## 3. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan (Statistical Edge & Execution Reality)
- **Data Integrity & Frictional Realism:** Paper trading must reflect authentic closing prices and delivery volumes published by the National Stock Exchange. By downloading the official post-market Bhavcopy directly from `nsearchives.nseindia.com`, paper trade fills correspond directly to genuine exchange price points.
- **Capital Allocation Bounds:** The 3-slot elastic allocation (55% solo, 40% duo, 30% trio) ensures that cash is deployed efficiently into high-conviction setups while strictly preventing leverage or overdrafts. All trade friction (STT, exchange fees, brokerage, GST, stamp duty) must continue to be deducted upon exit.

### Euan Sinclair (Expectancy Asymmetry & Microstructure Defense)
- **Advance Alert Radar:** In market execution, the highest cost is hesitation. By alerting the trader to stocks in Tier 2 (coiling within 1% of 20 EMA with cooling RSI3), the trader has 16 to 24 hours to review the chart, inspect institutional support levels, and prepare order tickets before the open.
- **Acceleration Ratchet Surveillance:** Daily surveillance checks each open position's highest price. If a runner touches $\ge +2.0\text{ ATR}$, the stop is immediately ratcheted to lock in $+1.0\text{ ATR}$ and trail at $0.50\text{ ATR}$, protecting parabolic gains against sudden overnight gap reversals.

### Dr. Marcos López de Prado (Financial ML Rigor & Anti-Leakage)
- **Feature Consistency:** Features provided to the LightGBM meta-model during daily scanning (`dist_ema50_pct`, `dist_sma20_pct`, `norm_atr_pct`, `vol_regime_ratio`, `delivery_qty`, `delivery_pct`, `range_pos`, `rsi3`, `rank_rs_63`, `nifty_dist_ema20_pct`) must strictly preserve the definitions and rolling windows used during benchmark training in `dual_sleeve_runner.py`.
- **Zero Forward Leakage:** Indicators on day $T$ must be computed exclusively using data available at the close of day $T$.

---

## 4. Execution Workflow Specification

```
User runs: python run.py
     │
     ├─► [1/5] Incremental Data Update:
     │         Checks fo_daily_bars/ -> downloads missing NSE Bhavcopies -> appends & updates indicators.
     │
     ├─► [2/5] Open Positions Surveillance:
     │         Evaluates active trades against +3.0 ATR Target, Stops, Ratchets (+2.0 ATR), & Time Expiry.
     │         Outputs: 🔴 [ACTIONABLE SELL] orders if triggered.
     │
     ├─► [3/5] Daily Conviction Scan:
     │         Evaluates Top 65 stocks against Multi-Tier RS & LightGBM model.
     │         Outputs: 🟢 [ACTIONABLE BUY] orders with 3-slot elastic shares & GTT brackets.
     │
     ├─► [4/5] Advance "Close-to-Buy" Radar:
     │         Outputs: 🟡 [ADVANCE RADAR: CLOSE TO BUY] (1-2 days heads-up on coiling leaders).
     │         Outputs: 🔵 [CONVICTION RADAR: NEAR-MISS] (0.460 <= P < 0.500).
     │
     └─► [5/5] Cockpit State Export:
               Persists `data/papertrade/portfolio.json` & exports `data/static/js/papertrade_preloaded.js`.
               Dashboard ready at `file:///D:/Code/qtrade/data/static/papertrade.html`.
```

---

## 5. Ceilings & Future Upgrades
- `# ponytail: ceiling is EOD daily Bhavcopy scanning; upgrade path is live 15-minute intraday quote polling via Dhan API.`
- `# ponytail: ceiling is manual paper trade logging via run.py --buy; upgrade path is automated 1-click broker order dispatch.`
