# Test Spec / Golden Eval: 0014 5-Year Historical NSE Bhavcopy & F&O Downloader
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants

- **Document Version:** 1.0.0
- **Status:** Frozen Pending Approval (Gate 2 Spec)
- **Requirement Mapping:** [`specs/requirements/0014-historical-bhavcopy-downloader.md`](file:///d:/Code/qtrade/specs/requirements/0014-historical-bhavcopy-downloader.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: Archive Download Resiliency, Retries & Local Cache Invariance
**Requirement Mapping:** Spec §2 (Network Resiliency, Timeouts, Retries & Disk Caching)

- **Given:**
  - A historical date range spanning trading sessions, weekends, and exchange holidays.
  - A local raw archive directory `data/raw/`.
- **When:**
  - The downloader attempts retrieval of Cash, Delivery, and F&O archives.
- **Then:**
  - If a file already exists on disk with size $> 1,000\text{ bytes}$, the network request is skipped immediately (zero network overhead, instant resume).
  - If a URL returns HTTP 404 (exchange holiday or weekend), the downloader returns `False` cleanly without throwing unhandled exceptions.
  - If a network error or timeout occurs, the downloader retries up to 3 times with exponential backoff before failing gracefully.

---

### Scenario 2: Real-World Parser Schema Resilience (Float Strikes & MTO Headers)
**Requirement Mapping:** Spec §2 (Parsing Schema Hardening)

- **Given:**
  - Real NSE F&O Bhavcopy records containing decimal option strikes (e.g., `STRIKE_PR = 172.5`, `347.5`).
  - Real NSE MTO Delivery `.DAT` records containing leading report title headers (`Security Wise Delivery Position...`).
- **When:**
  - `parse_fo_bhavcopy()` and `parse_delivery_bhavcopy()` parse these raw streams.
- **Then:**
  - `parse_fo_bhavcopy()` must parse without Polars `ComputeError` (using `pl.Float64` for strikes) and return valid `futures_oi` and `futures_close`.
  - `parse_delivery_bhavcopy()` must skip the title lines, locate record type `20`, and return standardized `delivery_qty` and `delivery_pct`.

---

### Scenario 3: F&O Universe Filtration & Tri-Feed Alignment
**Requirement Mapping:** Spec §2 & Spec §3 (F&O Universe Invariant & Delivery Alignment)

- **Given:**
  - A single trading date with raw Cash, Delivery, and F&O records covering over 1,900 listed equities.
  - The official 178 liquid NSE F&O universe definition in [`src/data/universe.py`](file:///d:/Code/qtrade/src/data/universe.py).
- **When:**
  - The pipeline merges Cash OHLCV + Delivery + F&O data.
- **Then:**
  - All non-F&O cash equities are filtered out.
  - Exactly the liquid F&O symbols present on that day are retained.
  - Columns `delivery_qty`, `delivery_pct`, `futures_oi`, and `futures_close` are cleanly aligned on `(date, symbol)`.

---

### Scenario 4: Closed-Window Rolling Indicator Invariance & Anti-Lookahead
**Requirement Mapping:** Spec §3 (Dr. Marcos López de Prado Anti-Lookahead Invariant)

- **Given:**
  - A consecutive sequence of merged daily bars for an F&O stock.
- **When:**
  - `compute_rolling_features()` computes `donchian_high20`, `donchian_low20`, `atr14`, and `delivery_sma20`.
- **Then:**
  - `donchian_high20` on Day $T$ is strictly computed over $[T-20, T-1]$ (excluding Day $T$ itself).
  - Adding or modifying Day $T+1$ bars produces zero variance in Day $T$ features.
  - `delivery_ratio` is scale-invariant and finite (no division by zero).

---

### Scenario 5: Year-Partitioned Apache Parquet Storage & Reload
**Requirement Mapping:** Spec §2 (Deterministic Parquet Storage)

- **Given:**
  - Cleaned and enriched multi-year historical bars.
  - Root storage path `data/parquet/fo_daily_bars/`.
- **When:**
  - `save_daily_bars_parquet()` partitions and writes the data, and `load_daily_bars_parquet()` reloads it.
- **Then:**
  - Partitions are structured by year: `data/parquet/fo_daily_bars/year=YYYY/part-0.parquet`.
  - The loaded DataFrame has exact expected schema, non-null mandatory fields, and preserves date ordering.
