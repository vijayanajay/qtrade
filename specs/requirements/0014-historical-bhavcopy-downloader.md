# Requirement Spec: 0014 5-Year Historical NSE Bhavcopy & F&O Downloader
## Automated Resilient Downloader & Ingestion Engine for 178 Liquid F&O Stocks (Oct 2021 – Oct 2026)

- **Document Version:** 1.0.0
- **Status:** Draft (Gate 1 Spec - Awaiting User Approval)
- **Author:** Quantitative Engineering Team (SDAD Mode)
- **Council Reviewers:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

## 1. User Value Rationale

### The Trader's Dilemma
In our quantitative audit, we proved that synthetic Brownian motion with hardcoded setup injections produces illusory metrics (108% CAGR, 97.6% win rate, 200 Profit Factor) that fail completely on live market feeds.

For a quantitative swing trader operating a ₹5,00,000 account, genuine institutional edge can **only** be verified on real historical exchange records. 

Downloading 5 years (1,250 trading sessions) of official NSE historical data entails retrieving over **3,750 individual archives** (Cash Bhavcopy, Delivery Position reports, and F&O Bhavcopy). Without a resilient, automated ingestion pipeline:
1. **Network Fragility:** NSE servers throttle aggressive scrapers with HTTP 403 / 429 errors or drop connections during peak hours.
2. **Holiday Gaps:** The engine crashes on ~100 trading holidays and weekend dates when archives do not exist.
3. **Format Shifts:** On July 8, 2024, NSE completely restructured its Bhavcopy URLs, file naming schemas, and internal column headers.
4. **Data Corruption:** Uncompleted partial downloads corrupt downstream Parquet datasets if not verified with checksums/byte checks.

Milestone 0014 implements a production-grade, unattended historical downloader and pipeline orchestrator with caching, adaptive rate limiting, exponential backoff, holiday awareness, and vectorized schema transformation.

---

## 2. Scope vs. Negative Scope

### What Is in Scope:
1. **Date Range & Universe:**
   - 5 years backward from October 10, 2026 (October 11, 2021 through October 10, 2026, ~1,250 trading days).
   - Full 178 liquid NSE F&O-linked stock universe defined in `src/data/universe.py`.
2. **Three Core NSE Exchange Datasets:**
   - **Cash Bhavcopy (`cm*bhav.csv.zip` / `BhavCopy_NSE_CM_*`):** Open, High, Low, Close, Total Volume.
   - **Delivery Position Reports (`MTO_*.DAT` / `sec_bhavdata_full_*`):** Gross deliverable quantity and delivery percentage.
   - **F&O Bhavcopy (`fo*bhav.csv.zip` / `BhavCopy_NSE_FO_*`):** Near-month stock futures close, Open Interest ($OI$), and $\Delta OI$.
3. **Network Resiliency & Downloader Capabilities:**
   - **Configurable Timeouts:** Default 15s per file with exponential backoff ($2^a \times 1.0\text{s}$).
   - **Retry Mechanism:** 3 automatic retries per file on network drop or timeout before marking date as non-trading/holiday.
   - **Adaptive Rate Limiting:** Politeness delay (0.35s to 0.60s with randomized jitter) between requests to prevent IP throttling.
   - **Disk Caching & Resume:** Checks `data/raw/` on disk; if a file exists with size $> 1,000\text{ bytes}$, skips download immediately. Allows instant interruption and seamless resumption.
   - **Two-Era URL Routing:** Automatic routing for pre-July 8, 2024 legacy archives and post-July 8, 2024 modern archives.
   - **Holiday Awareness:** Gracefully logs and skips weekends and official NSE trading holidays without throwing fatal exceptions.
4. **Parsing Schema Fixes & Hardening:**
   - **Float Strike Fix in F&O Parser:** Explicitly override `STRIKE_PR` as `pl.Float64` to prevent Polars integer cast errors on fractional strikes (e.g. `172.5`).
   - **MTO.DAT Header Fix in Delivery Parser:** Flexible detection of record lines `10,MTO` and `20,` to safely parse files with title headers.
5. **Technical Indicator Enrichment & Parquet Storage:**
   - Joins Cash + Delivery + F&O by `(date, symbol)`.
   - Computes rolling features (`donchian_high20`, `donchian_low20`, `atr14`, `delivery_sma20`, `delivery_ratio`, `ema50`, `sma20`, `ret_5d_pct`) strictly anti-lookahead sealed at Day $T$ close.
   - Writes year-partitioned Apache Parquet files to `data/parquet/fo_daily_bars/year=YYYY/part-0.parquet`.
6. **CLI User Experience:**
   - Live CLI progress reporting (day $X$ of 1,250, percent completed, ETA, download vs cached count, success/error summary).

### What Is Out of Scope (Negative Scope):
- **No Intraday Tick/L3 Data:** Only daily finalized Bhavcopy records (no gigabyte intraday noise).
- **No Paid APIs:** Strictly relies on free public NSE official archives.
- **No External Cloud Bloat:** Zero Kafka, PostgreSQL, or S3 dependencies; pure standard library + Polars + local Parquet files.

---

## 3. Mandatory Quantitative Council Review

### 1. Dr. Ernest P. Chan Lens (Execution Reality & Stationarity)
- **Frictional Capacity:** Restricting downloads and processing strictly to the 178 F&O-linked universe guarantees that every processed ticker meets NSE's Minimum Work Permit Limit (MWPL) and Average Daily Turnover criteria ($> ₹25\text{ Cr}$), ensuring backtest fills represent liquid reality.
- **Ratio Invariance:** Merging actual delivery quantities directly with cash volume preserves authentic delivery ratios ($\frac{\text{delivery\_qty}}{SMA_{20}}$), eliminating artificial spikes.

### 2. Euan Sinclair Lens (Microstructure & Regime Realism)
- **Authentic Delivery Accumulation vs. Liquidation:** Real NSE Bhavcopy data captures true institutional distribution days (heavy delivery volume with downward price action) that were completely missing in synthetic GBM datasets.
- **Derivative OI Continuity:** Near-month futures open interest directly captures genuine institutional hedging and long buildup.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Day T Close Sealing:** Daily bars are compiled strictly from end-of-day reports published after 16:30 IST. Indicators are computed using strictly left-bounded windows $[T-20, T-1]$ (with Day $T$ close strictly separate), ensuring zero lookahead leakage into Day $T+1$ open fills.
- **Deterministic Storage:** Parquet files enforce exact data types (`pl.Date`, `pl.Utf8`, `pl.Float64`, `pl.Int64`), guaranteeing identical cross-platform results on Windows and Linux.

---

## 4. User Approval Gate

In accordance with **AGENTS.md SDAD Protocol**, this specification must be reviewed and approved by the user before any code or test implementation begins.
