# Requirement Spec: 0023 Paper-Trading Scanner & Intraday Barrier Sentinel (Baseline 3.5)
## Daily EOD Bhavcopy Scanner, 15-Minute Live Barrier Sentinel, Conviction Radar & Paper Ledger

- **Specification ID**: `0023-papertrading-scanner-engine`
- **Related Issues**: Enable real-world 2-month paper trading on Baseline 3.5 with automated EOD scanning, live barrier monitoring, and near-miss conviction radar
- **Status**: Approved (Gate 1 Passed)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado), Kailash Nadh & Ponytail Engineering
- **Date**: 2026-10-22

---

### 1. User Value Rationale

A quantitative swing trader operating a ₹5,00,000 account requires a frictionless, error-free bridge between backtested alpha and live forward execution. After locking in **Baseline 3.5** (41.56% CAGR, 5.78% Max DD, 7.19 Calmar, 86.92% Win Rate, ~2.17 trades/month), the trader must forward-test this exact mathematical edge in live forward market conditions for the next 2 months without risking real capital prematurely.

To achieve complete operational peace of mind without staring at screen noise all day, the trader needs:
1. **Automated EOD Data & Signal Engine:** Downloads official NSE Bhavcopy & Delivery reports daily at 16:30–18:00 IST, scores all 29 universe stocks with the frozen LightGBM meta-model, and presents unambiguous next-day actions.
2. **Multi-Stage Conviction Radar (Comparing 3.4 vs 3.5):** Categorizes the entire 29-stock universe so the trader sees not only actionable buys ($\hat{P} \ge 0.575$), but also near-misses ($\hat{P} \in [0.550, 0.575)$ from Baseline 3.4) and coiling pullbacks within $0.5\times\text{ATR}$ of the 20 EMA.
3. **15-Minute Intraday Barrier Sentinel (Emergency Downside Protection):** A lightweight watcher that checks live market prices every 15 minutes exclusively for the 1 or 2 active open positions, alerting the trader immediately if a target (+2.50 ATR), breakeven ratchet (+1.0 ATR), or stop loss (-1.0 ATR) is triggered.
4. **Exchange GTT/SL Guidance (Kailash Nadh Law):** Provides the exact calculated stop-loss price for placement directly onto the broker's exchange matching engine, eliminating dependence on local laptop uptime.
5. **Offline Visual Dashboard Integration:** Exports clean JSON contracts to `file:///D:/Code/qtrade/data/static/index.html` displaying live portfolio equity, open trade cards, actionable setups, and the conviction radar.

---

### 2. Scope vs. Negative Scope

#### What Is Needed (Scope)
1. **Universe Binding (`src/data/universe.py`):**
   - Strictly bind the scanner to the 29 bedrock mega-cap blue chips (`ADANIENT`, `AXISBANK`, `BAJAJ-AUTO`, `BRITANNIA`, `CIPLA`, `DIVISLAB`, `DRREDDY`, `HCLTECH`, `HDFCBANK`, `HINDALCO`, `HINDUNILVR`, `ICICIBANK`, `INFY`, `ITC`, `JINDALSTEL`, `JSWSTEEL`, `KOTAKBANK`, `LT`, `M&M`, `MARUTI`, `NESTLEIND`, `RELIANCE`, `SBIN`, `SUNPHARMA`, `TATAMOTORS`, `TATASTEEL`, `TCS`, `TECHM`, `WIPRO`).
2. **EOD Data Ingestion & Indicator Pipeline (`src/data/eod_downloader.py`):**
   - Fetches and parses daily Bhavcopy & Delivery CSVs directly from NSE archive endpoints.
   - Appends today's session to the local dataset and updates rolling indicators ($ATR_{14}$, $EMA_{20}$, $SMA_{20}$, $RSI_3$, delivery ratio, $RS_{63}$).
3. **Daily Scanner & Conviction Radar (`src/execution/daily_scanner.py`):**
   - Evaluates primary absorption pullback filters and scores setups with the frozen LightGBM meta-model.
   - Categorizes all 29 stocks into 4 radar tiers:
     - 🟢 **Tier 1: Actionable Buy (Baseline 3.5 Trigger):** $\hat{P} \ge 0.575$. Outputs calculated share size, investment cost (capped at 50% equity = ₹2.5L), base risk (1.5% scaled via AFML sigmoid), initial stop price, and target price.
     - 🟡 **Tier 2: Conviction Radar (Baseline 3.4 Fallback):** Primary pullback met with $\hat{P} \in [0.550, 0.575)$.
     - 🔵 **Tier 3: Coiling Watchlist (Pre-Signal):** Within $0.5\times\text{ATR}$ of 20 EMA, $RSI_3 \le 40$, $RS_{63} \ge 0.65$.
     - ⚪ **Tier 4: Dormant / Ineligible:** Not in setup.
4. **Intraday Barrier Sentinel (`src/execution/intraday_sentinel.py`):**
   - Lightweight monitor running during market hours (09:15 to 15:30 IST) checking live snapshot prices for active open positions (max 2 stocks).
   - Evaluates:
     - **Target Exit:** High $\ge \text{Entry} + 2.50\times ATR$ $\rightarrow$ Triggers Profit Exit Alert.
     - **Breakeven Stop Ratchet:** High $\ge \text{Entry} + 1.00\times ATR$ $\rightarrow$ Triggers "RATCHET STOP TO BREAKEVEN (`Entry * 1.0050`)" Alert.
     - **Stop Loss Exit:** Low $\le \text{Current Stop}$ $\rightarrow$ Triggers Stop Loss Exit Alert.
     - **Time Horizon Exit:** Day $T+6$ at 15:20 IST $\rightarrow$ Triggers Time Exit at market close.
5. **Paper-Trading Portfolio & Transaction Ledger (`src/execution/portfolio_ledger.py`):**
   - Flat-file JSON persistence in `data/papertrade/`:
     - `portfolio.json`: Starting capital ₹5,00,000, current cash balance, total portfolio equity, active positions.
     - `trades.json`: Comprehensive historical trade ledger with entry/exit timestamps, reasons, fill prices, slippage (0.10%), and full Indian statutory friction.
     - `daily_scan.json`: Current day's scan output with 4-tier categorization.
6. **Dashboard Integration (`data/static/api/v1/papertrade_status.json`):**
   - Seamlessly updates the local static dashboard so the user can double-click `file:///D:/Code/qtrade/data/static/index.html` to inspect active paper positions, pending radar alerts, and portfolio compounding.

#### What Is NOT Needed (Negative Scope)
- NO real-money broker API trading or credential storage. Strictly paper/forward testing.
- NO complex cloud infrastructure, Kafka, Docker, or heavy live tick-streaming websockets.
- NO trading or scanning outside the official 29 mega-cap universe.
- NO overnight cash sweep / external yield parking (Strict Zero-Cash-Sweep Invariant).
- NO discretionary overrides of mathematical barriers.

---

### 3. Quantitative Triumvirate & Kailash Nadh Audit

#### 1. Kailash Nadh Lens (Radical Simplicity & Operational Sanity)
- **Zero Live Websocket Overhead:** Running a heavy tick-streaming daemon on a personal machine introduces dropped connections, token expiry issues, and process crashes. By restricting live monitoring to a lightweight 15-minute snapshot checker on at most 2 stocks, operational complexity is reduced to near zero.
- **The Native Broker GTT / SL-M Invariant:** Software should never attempt to replicate exchange order books. The scanner provides the exact calculated stop price on entry so the user can set a Good-Till-Triggered (GTT) or Stop-Loss Market (SL-M) order directly on their broker app. This guarantees instant execution protection even if the user's laptop loses power.

#### 2. Dr. Ernest P. Chan Lens (Frictional Realism, Cadence & Sizing)
- **End-of-Day Settlement Reality:** Certified delivery volumes and NSE clearing prices are finalized only at EOD (after 16:30 IST). Running the primary scan once daily at EOD guarantees 100% clean data with zero intra-day auction noise.
- **Execution at Next-Day Open:** All new paper entries execute at the Day $T+1$ market open with 10 bps half-spread slippage and full statutory charges (STT, GST, turnover, stamp duty).
- **Fractional Kelly Bounds:** Strict enforcement of maximum 2 concurrent positions (50% cap = ₹2.5L) with 1.5% base risk scaled via the AFML sigmoid.

#### 3. Euan Sinclair Lens (Expectancy Asymmetry & Discretionary Noise Protection)
- **Eliminating Panic-Selling of Intraday Wicks:** Retail traders frequently panic-sell on random midday noise. By relying on pre-calculated mathematical barriers (+2.50 ATR target, -1.0 ATR stop, +0.5% breakeven ratchet), the trader is protected against emotional interference and disposition bias.
- **The Multi-Stage Conviction Radar:** Traders stay engaged and patient because the 4-tier radar shows exactly which stocks are coiling 1–2 days ahead of time, preventing impulsive "fear-of-missing-out" (FOMO) entries into non-setup stocks.

#### 4. Dr. Marcos López de Prado Lens (Triple Barrier Integrity & Auditability)
- **Immutable Audit Trail:** All paper-trading fills, ratchets, and exits are logged to a flat-file JSON ledger with nanosecond-level timestamps and complete feature snapshots, ensuring zero forward-looking bias or post-hoc revisionism.
- **Frozen Model Weights:** The LightGBM meta-model weights remain frozen from the authentic historical training pipeline (2021–2026), preventing live overfitting.

---

### 4. Technical Specifications & File Layout

```
src/
├── data/
│   ├── universe.py              # 29 Mega-Cap Blue-Chip definitions
│   └── eod_downloader.py        # Automated NSE Bhavcopy & Delivery CSV fetcher
└── execution/
    ├── daily_scanner.py         # EOD scanner & 4-tier conviction radar
    ├── intraday_sentinel.py     # 15-minute live barrier monitor for open trades
    ├── portfolio_ledger.py      # Flat-file portfolio & trade journal manager
    └── export_dashboard.py      # Exports state to data/static/api/v1/papertrade_status.json
data/
└── papertrade/
    ├── portfolio.json           # Equity, cash, open positions
    ├── trades.json              # Historical paper-trade journal
    └── daily_scan.json          # Today's 4-tier scan output
```

---

### 5. Regulatory & Invariant Compliance

- **SEBI Safe Harbor Phrasing:** The scanner displays descriptive historical state: "Historical Pattern Matched", "Meta-Probability Conviction: 0.64", "Historical Observed Barriers: Stop = ₹X, Target = ₹Y". No predictive or advisory language.
- **Zero-Cash-Sweep Invariant:** Uninvested paper capital remains strictly at 0.0% cash yield.
- **Strict 29-Stock Universe Invariant:** Bounded strictly to the 29 liquid mega-cap blue chips with active F&O contracts.
