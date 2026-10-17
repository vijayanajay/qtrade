# Gate 4 Change & Decision Record: 0001-bhavcopy-pipeline

## Title
Change & Decision Record: 5-Year NSE Bhavcopy & F&O Data Pipeline (2020–2025)

- **Requirement Spec:** [specs/requirements/0001-bhavcopy-pipeline.md](file:///d:/Code/qtrade/specs/requirements/0001-bhavcopy-pipeline.md)
- **Frozen Test Spec:** [specs/tests/0001-bhavcopy-pipeline.md](file:///d:/Code/qtrade/specs/tests/0001-bhavcopy-pipeline.md)
- **Status:** Complete & Verified (All 4 Gates Passed)

---

## 1. Summary of Changes

Implemented Milestone 1: the complete historical data pipeline for ingesting, parsing, adjusting, and storing 5 years (2020–2025) of NSE Cash Bhavcopy, Delivery Position reports, and F&O Open Interest data into partitioned Apache Parquet storage.

### Files Added / Modified
- `src/__init__.py`: Package initialization.
- `src/data/__init__.py`: Data package initialization.
- `src/data/bhavcopy_parser.py`: Vectorized pure-function parser handling both 2020 legacy CSV/DAT formats (`cm...bhav.csv`, `MTO...DAT`, `fo...bhav.csv`) and 2024 modern unified formats (`BhavCopy_NSE_CM_...`, `sec_bhavdata_full...`).
- `src/data/corporate_actions.py`: Adjusts historical OHLC prices and volumes for stock splits and bonus issues while preserving unadjusted raw prices for exact fill simulation.
- `src/data/universe.py`: Point-in-time ordinal ADT ranker enforcing dynamic Top 100 liquidity eligibility with zero future lookahead.
- `src/data/fo_roll.py`: Dynamic contract expiry engine extracting `EXPIRY_DT` with zero weekday hardcoding (handling Tuesdays, Thursdays, and holiday-shifted sessions) and aggregating near-month + next-month OI during the roll window.
- `src/data/pipeline.py`: Vectorized technical/microstructure feature computer with strict anti-lookahead isolation, plus year-partitioned Apache Parquet writer and loader.
- `src/data/nse_fetcher.py`: Standard-library archive fetcher with caching, retries, and official NSE archive URL resolution.
- `tests/test_bhavcopy_pipeline.py`: Comprehensive TDD test suite covering all 6 frozen eval scenarios.
- `pytest.ini`: Configured `pythonpath = .` for clean test execution.
- `GLOSSARY.md`: Added canonical definitions for **Contract Expiry Day** (`is_expiry_day`) and **Contract Expiry Roll Window** (`is_roll_window`).

---

## 2. Quantitative & Architectural Decisions

### Kailash Nadh Radical Simplicity
- **Storage:** Apache Parquet partitioned by year (`data/parquet/daily_bars/year=YYYY/part-0.parquet`) with Snappy compression. Zero databases, no Postgres/Redis/Kafka, sub-25ms query response via Polars and DuckDB.
- **Pure Functions:** Zero gratuitous class hierarchies. Pure transformations take Polars DataFrames and return transformed DataFrames.

### Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Ratio Invariance:** Verified mathematically that a 5:1 stock split divides historical OHLC by 5, multiplies historical volume and delivery quantity by 5, and keeps `delivery_ratio` ($\frac{\text{delivery\_qty}}{SMA_{20}}$) **strictly invariant** ($|\Delta| < 10^{-6}$).
- **Unadjusted Execution Reality:** Retains original unadjusted prices (`open`, `high`, `low`, `close`) alongside adjusted series (`adj_open`, etc.) so future backtest fills reflect actual rupee tick sizes and exchange slippage.
- **Anti-Survivorship Selection:** Semi-annual point-in-time Top 100 ranking eliminates positive selection bias.

### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Zero Weekday Hardcoding for Expiries:** Dynamically extracts `EXPIRY_DT` directly from exchange contract records, correctly identifying Tuesday expiries (recent schedule), Thursday expiries (legacy schedule), and holiday-shifted sessions.
- **Expiry Roll Smoothing:** Automatically sums near-month and next-month OI when `days_to_expiry <= 3`, preventing artificial -80% drops in $\Delta OI_{3d}$ on contract expiration days.

### Dr. Marcos López de Prado Lens (Anti-Leakage)
- **Closed Window Isolation:** Rolling features (`donchian_high20`, `donchian_low20`, `atr14`, `delivery_sma20`) are computed with `shift(1)` over strictly closed left-bounded windows $[T-20, T-1]$, sealed at 15:30:00 IST. Mutating Day $T+1$ produces zero variance in Day $T$ features.

---

## 3. Known Limits & Ceilings (Ponytail Annotations)

1. `bhavcopy_parser.py`: `# ponytail: ceiling is legacy 2020 and modern 2024 schemas, upgrade path is dynamic schema registry`.
2. `corporate_actions.py`: `# ponytail: ceiling is split and bonus ratio adjustments, upgrade path is cash dividend total-return series`.
3. `universe.py`: `# ponytail: ceiling is semi-annual/daily ADT ranking, upgrade path is free-float market cap joint filter`.
4. `fo_roll.py`: `# ponytail: ceiling is near + next month OI summation, upgrade path is volume-weighted roll splines`.
5. `pipeline.py`: `# ponytail: ceiling is local Parquet partitioned by year, upgrade path is DuckDB attached views`.

---

## 4. Verification Output

### Pytest Execution (`tests/test_bhavcopy_pipeline.py`)
```
============================= test session starts =============================
platform win32 -- Python 3.13.11, pytest-9.1.1, pluggy-1.7.0
rootdir: D:\Code\qtrade
configfile: pytest.ini
collected 9 items

tests\test_bhavcopy_pipeline.py .........                                [100%]

============================= 9 passed in 14.93s ==============================
```

### Graft Context Graph Verification
```
✓ wiring: 31 nodes (22 function, 9 file), 56 edges, 9 cards [python]
graph check: OK — the wiring graph is in sync with the code.
```
