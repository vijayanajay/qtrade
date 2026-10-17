# Gate 1 Requirement Spec: 0001-bhavcopy-pipeline

## Title
Milestone 1: 5-Year NSE Bhavcopy & F&O Data Pipeline (2020–2025)

---

## User Value Rationale
For a quantitative swing trader operating a ₹5,00,000 account, any backtest or machine learning model is only as good as its underlying data integrity. In Indian equity markets, commercial data feeds frequently suffer from three fatal flaws:
1. **Survivorship Bias:** Testing only against today's Nifty 100 constituents artificially inflates annualized returns by 2% to 4% by omitting bankrupt, merged, or delisted firms.
2. **Delivery Amnesia:** Most charts only display total traded volume, which is dominated by intraday scalpers and arbitrage algorithmic churn. Institutional accumulation leaves its footprint specifically in **Cash Delivery Volume** and **Futures Open Interest (OI)**.
3. **Corporate Action Distortions:** Unadjusted stock splits and bonuses create artificial multi-standard-deviation gap drops (e.g., a 10:1 stock split mimicking a -90% crash) that destroy trailing rolling volatility ($ATR$) and Donchian channels.

Milestone 1 builds a clean, automated, and reproducible data pipeline that ingests, cleans, adjusts, and unifies 5 years (2020–2025) of official NSE Daily Bhavcopy, Delivery reports, and F&O OI data into high-performance Apache Parquet files. This constitutes the unshakeable foundation for the Zero-ML Baseline (Milestone 2) and all subsequent Meta-Labeling experiments.

---

## Scope vs. Negative Scope

### What Is In Scope
- **Official NSE Data Sources (2020–2025):**
  - **Cash Market Bhavcopy:** Daily Open, High, Low, Close, Total Volume.
  - **Delivery Position Reports:** Daily Security-wise Delivery Quantity and Delivery Percentage (`sec_bhavdata_full` / `MTO_DDMMYYYY.DAT`).
  - **F&O Daily Bhavcopy:** Stock and Index Futures Close, Contracts Traded, Open Interest ($OI$), and Change in Open Interest ($\Delta OI$).
- **Anti-Survivorship Dynamic Universe Engine:**
  - Trailing 6-month Average Daily Turnover (ADT) calculator across all listed NSE cash equities.
  - Semi-annual dynamic eligibility flag (`is_top100_eligible`) so backtests only evaluate stocks that were actively liquid at timestamp $T$.
- **Corporate Action Adjustments:**
  - Automated adjustment calculator for stock splits, consolidations, and bonus issues using historical corporate action records.
  - Stores both `raw_close` (for true rupee tick fills and spread calculations) and `adj_close` / `adj_high` / `adj_low` / `adj_open` (for continuous Donchian channel and ATR calculations).
- **Institutional Accumulation & Microstructure Metrics:**
  - Rolling 20-day Delivery Volume SMA: $SMA_{20}(\text{Delivery Volume})_t$.
  - Cash Delivery Ratio: $\frac{\text{Delivery Volume}_t}{SMA_{20}(\text{Delivery Volume})_t}$.
  - F&O Near-Month Futures $OI$ tracking and 3-day percentage expansion: $\frac{OI_t - OI_{t-3}}{OI_{t-3}}$.
  - 14-period True Range ($ATR_{14}$) and 20-day Donchian High/Low channels.
- **Storage & Architecture (Kailash Nadh Radical Simplicity):**
  - Storage format: Partitioned Apache Parquet (`data/parquet/daily_bars/year=YYYY/`), compressed with Snappy/ZSTD.
  - Engine: Pure Python 3.11+, Polars / DuckDB for vectorized high-speed joins and calculations. Zero heavy database daemons (no PostgreSQL, Redis, or Kafka). Runs entirely on local SSD.
- **Strict Anti-Lookahead Execution Seam:**
  - All bar records timestamped at Market Close (15:30 IST) of Day $T$.
  - All rolling indicators computed strictly on data up to Day $T$ close.

### What Is Out of Scope (Negative Scope)
- **No Intraday Tick/L3 Order Book Data:** High-frequency microstructure is irrelevant for 1–3 day swing trades and adds prohibitive gigabyte bloat.
- **No Paid Vendor APIs:** Strictly relies on official NSE public archives and free broker API endpoints.
- **No Machine Learning or Model Training:** No LightGBM or scikit-learn models in this milestone. This module is strictly pure data extraction, cleaning, and storage.
- **No Real-Time Live Websockets:** Milestone 1 focuses entirely on the 5-year historical research engine. Live execution websockets are out of scope.
- **No Complex Cloud Infrastructure:** No AWS S3, Google BigQuery, or Docker setups. Parquet flat files on local disk satisfy Kailash Nadh principles.

---

## Quantitative Triumvirate Audit (Mandatory Default Review)

### 1. Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Corporate Action Splitting vs. Ruin Risk:**
  - *Risk:* If a stock has a 5:1 split, failing to adjust historical price history creates an artificial -80% gap that triggers false stop exits and corrupts $ATR_{14}$.
  - *Solution:* Compute continuous backward ratio adjustments for OHLC, but store unadjusted prices for exact fill modeling. Delivery volume must be adjusted inversely by the split ratio so that delivery ratios ($\frac{Delivery_t}{SMA_{20}}$) remain invariant.
- **Survivorship Bias Mitigation:**
  - *Risk:* Testing 2020–2025 on the 2025 Nifty 100 roster excludes firms that lost liquidity or ran into financial distress, artificially boosting historical Sharpe by ~0.3–0.5.
  - *Solution:* Implement a point-in-time dynamic eligibility filter based on trailing 6-month ADT ($ADT \ge ₹25 \text{ Cr}$ and rank $\le 100$).
- **Frictional Capacity Floor:**
  - *Verification:* The pipeline verifies that all candidate symbols have median daily turnover $> ₹25 \text{ Cr}$, guaranteeing that ₹1,00,000 position sizes absorb zero liquidity penalty or market impact.

### 2. Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Dynamic Contract Expiry Day & Expiry Roll Window (Zero Weekday Hardcoding):**
  - *Risk:* Over the 2020–2025 horizon, Indian derivative contracts have had diverse and evolving expiry schedules (e.g., historical Thursday monthly stock expiries, Tuesday FINNIFTY expiries, Wednesday BANKNIFTY expiries, recent regulatory shifts across weekdays, and trading-holiday adjustments that pull expiry to the preceding session). Hardcoding any specific weekday (e.g., "Thursday" or "Tuesday") causes silent failures, false roll calculations, or missed expiry transitions.
  - *Solution:* The engine treats expiry **dynamically**. It extracts the exact `EXPIRY_DT` directly from the exchange contract record in the F&O Bhavcopy. It calculates `days_to_expiry` (trading sessions remaining to contract expiration) and flags `is_expiry_day` (boolean). The roll aggregation window is triggered dynamically by `days_to_expiry <= 3` (Contract Expiry Roll Window), smoothly summing near-month and next-month open interest regardless of whether expiry falls on a Tuesday, Thursday, Wednesday, or a holiday-adjusted session. This completely insulates $\Delta OI_t$ from roll-over artifacts.
- **Delivery Volume as Real Institutional Flow:**
  - *Mechanism:* On NSE, 80%+ of total volume is intraday speculative noise that squares off before 15:30 IST. Delivery volume represents actual capital ownership transferred into Demat accounts. Isolating delivery quantity gives an authentic proxy for institutional positioning.
- **Dynamic Volatility Scaling ($ATR_{14}$):**
  - *Stationarity:* Volatility is non-stationary across 2020–2025 (e.g. India VIX spike to 85 in March 2020 vs 11 in 2023). All price ranges and future barrier levels in Milestone 2 rely on $ATR_{14}$. The pipeline must precompute daily $ATR_{14}$ normalized by price ($\frac{ATR_{14}}{Close_t}$) for regime-aware comparison.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Strict Anti-Lookahead Timestamping & Leakage Seam:**
  - *Requirement:* All features (Donchian High, Delivery SMA, $\Delta OI$) calculated for Day $T$ must be sealed at `15:30:00 IST`. Under no circumstances can data from Day $T+1$ (e.g., Next-Day Open) leak into Day $T$ records.
- **Deterministic Parquet Schema:**
  - Unified types: `Date32` (Date), `Utf8` (Symbol), `Float64` (OHLC, Indicators), `Int64` (Volume, Delivery, OI), `Boolean` (Eligibility flags). Enforces bit-exact reproducibility across Windows, Linux, and macOS.
- **Zero Information Leakage in Rolling Windows:**
  - All rolling calculations ($SMA_{20}$, Donchian channel, $ATR_{14}$) must use closed left-bounded windows: $[T-19, T]$ with no lookahead.
- **Structural Blast Radius (`graft`):**
  - Data structures produced by `src/data/` form the immutable contract consumed by `src/engine/` (Milestone 2). Zero circular dependencies.

---

## Implementation Decisions

### 1. File Structure (`src/data/`)
Following the Ponytail Lazy Senior Dev ladder (pure functions over classes, standard library + Polars/DuckDB):
```
src/
└── data/
    ├── __init__.py
    ├── nse_fetcher.py       # Pure functions to download historical Bhavcopy, Delivery, and F&O archives
    ├── bhavcopy_parser.py   # Vectorized parsers for Cash, Delivery, and F&O formats (handling NSE schema shifts)
    ├── corporate_actions.py # Adjusts historical prices & volumes for splits/bonuses
    ├── fo_roll.py           # Handles monthly F&O expiry roll-over aggregation
    ├── universe.py          # Point-in-time Top 100 ADT universe evaluator
    └── pipeline.py          # Master orchestrator writing partitioned Parquet to data/parquet/
```

### 2. Destination Storage Layout
```
data/
└── parquet/
    └── daily_bars/
        ├── year=2020/
        │   └── part-0.parquet
        ├── year=2021/
        ├── year=2022/
        ├── year=2023/
        ├── year=2024/
        └── year=2025/
```

### 3. Unified Parquet Schema Contract
Each record in `daily_bars` contains:
- `date`: Date (`YYYY-MM-DD`)
- `symbol`: String (NSE Trading Symbol, e.g. `RELIANCE`, `TCS`, `INFY`)
- `open`, `high`, `low`, `close`: Float64 (Unadjusted execution prices)
- `volume`: Int64 (Total traded quantity)
- `adj_open`, `adj_high`, `adj_low`, `adj_close`: Float64 (Split/bonus adjusted)
- `delivery_qty`: Int64 (Settled delivery volume)
- `delivery_pct`: Float64 (Delivery % of total volume)
- `delivery_sma20`: Float64 (20-day rolling delivery volume SMA)
- `delivery_ratio`: Float64 ($\frac{\text{delivery\_qty}}{\text{delivery\_sma20}}$)
- `futures_oi`: Int64 (Expiry-adjusted near-month Open Interest)
- `futures_change_oi`: Int64 (Daily $\Delta OI$)
- `futures_change_oi_3d_pct`: Float64 (3-day % change in OI)
- `expiry_date`: Date (Official contract settlement date from F&O Bhavcopy `EXPIRY_DT`)
- `days_to_expiry`: Int32 (Trading days remaining until contract expiration)
- `is_expiry_day`: Boolean (True if `date == expiry_date`)
- `is_roll_window`: Boolean (True if `days_to_expiry <= 3`, triggers near + next month OI aggregation)
- `atr14`: Float64 (14-day Average True Range)
- `donchian_high20`: Float64 (Highest high of previous 20 sessions: $\max(High_{T-20} \dots High_{T-1})$)
- `donchian_low20`: Float64 (Lowest low of previous 20 sessions: $\min(Low_{T-20} \dots Low_{T-1})$)
- `is_top100_eligible`: Boolean (True if symbol was in top 100 by trailing 6-month ADT on `date`)

### 4. SEBI Safe Harbor Phrasing Compliance (BRD §8.2D)
All column names and metadata conform to descriptive historical terminology:
- No "signal", "buy_target", or "prediction" columns.
- Descriptive observations only (`delivery_ratio`, `futures_change_oi_3d_pct`, `is_top100_eligible`, `is_expiry_day`).

---

## Testing Decisions

### 1. Seams to Test (`tests/test_bhavcopy_pipeline.py`)
- **Parser Schema Invariance:** Test parsing against historical NSE CSV/DAT sample fixtures from 2020 (old format) and 2024 (new unified format), ensuring correct column mappings and types.
- **Corporate Action Split Math:** Verify that a 5:1 stock split exactly divides historical OHLC by 5, multiplies volume by 5, and leaves `delivery_ratio` mathematically identical.
- **Dynamic Expiry Roll Invariance:** Verify roll math across distinct historical expiry days (e.g. historical Thursday expiries, recent Tuesday expiries, and holiday-shifted sessions), ensuring `is_expiry_day` flags correctly and `futures_change_oi_3d_pct` does not record an artificial drop during the roll window (`is_roll_window == True`).
- **Anti-Lookahead Verification:** Verify that `donchian_high20` for Day $T$ is computed strictly from $\{T-20 \dots T-1\}$ and does NOT include Day $T$ or Day $T+1$.
- **Partition Integrity:** Verify that output Parquet files are non-empty, partition cleanly by year, and are queryable via DuckDB/Polars with zero missing dates during trading sessions.

---

## Gate Approval Checkpoint
In accordance with the **Spec-Driven 4-Gate Protocol**:
- This Requirement Spec is now frozen for user review.
- **STOP FOR APPROVAL:** No test code (Gate 2) or implementation code (Gate 3) will be written until the user explicitly reviews and approves this Gate 1 specification.
