# Gate 2 Test Spec: 0001-bhavcopy-pipeline

## Title
Frozen Golden Eval & Test Scenarios: 5-Year NSE Bhavcopy & F&O Data Pipeline

- **Target Requirement Spec:** [specs/requirements/0001-bhavcopy-pipeline.md](file:///d:/Code/qtrade/specs/requirements/0001-bhavcopy-pipeline.md)
- **Target Test File:** `tests/test_bhavcopy_pipeline.py`
- **Execution Rule:** Once approved by the user, this test spec is **FROZEN**. Scenarios, thresholds, and assertions cannot be relaxed or altered during Gate 3 TDD coding to make broken code pass.

---

## 1. Quantitative Triumvirate Golden Invariants

| Quantitative Lens | Invariant Under Test | Pass / Fail Condition |
|---|---|---|
| **Dr. Ernest P. Chan** | Corporate Action Ratio Invariance | A 5:1 split divides OHLC by 5, multiplies volume by 5, and leaves `delivery_ratio` ($\frac{\text{delivery\_qty}}{SMA_{20}}$) **exactly unchanged** ($\Delta = 0.0000$). |
| **Dr. Ernest P. Chan** | Point-in-Time Anti-Survivorship | Symbols are flagged `is_top100_eligible == True` if and only if their trailing 6-month ADT ranked in top 100 on that date. Past data never uses future 2025 lists. |
| **Euan Sinclair** | Dynamic Contract Expiry Day | `expiry_date` is read from exchange `EXPIRY_DT`, correctly flagging `is_expiry_day` on Tuesdays, Thursdays, or holiday-shifted sessions with zero weekday hardcoding. |
| **Euan Sinclair** | F&O Expiry Roll Smoothing | When `is_roll_window == True` (`days_to_expiry <= 3`), Open Interest sums near-month and next-month contracts, preventing an artificial -70% to -90% drop in `futures_change_oi_3d_pct`. |
| **Dr. Marcos López de Prado** | Strict Anti-Lookahead Isolation | Rolling features on Day $T$ (`donchian_high20`, `delivery_sma20`, `atr14`) use closed window $[T-20, T-1]$ (or $[T-19, T]$ strictly inclusive of $T$). Mutating Day $T+1$ produces zero change in Day $T$ features. |
| **Kailash Nadh Minimalism** | Deterministic Parquet Schema | Output Parquet files match the exact 23-column schema, contain zero NaN values in execution prices, and query in $<50\text{ms}$ using DuckDB/Polars. |

---

## 2. Frozen Behavioral Test Scenarios

### Scenario 1: Raw NSE Bhavcopy Format Parsing & Normalization
- **Given** sample raw records from:
  1. 2020 Legacy Cash Bhavcopy (`cm01JAN2020bhav.csv`): Columns `SYMBOL, SERIES, OPEN, HIGH, LOW, CLOSE, LAST, PREVCLOSE, TOTTRDQTY, TOTTRDVAL, TIMESTAMP, TOTALTRADES, ISIN`.
  2. 2020 Legacy Delivery Report (`MTO_01012020.DAT`): Delimited format with Record Type 20 (`Record Type, Sr No, Symbol, Series, Traded Qty, Deliverable Qty, Delivery %`).
  3. 2020 Legacy F&O Bhavcopy (`fo01JAN2020bhav.csv`): Columns `INSTRUMENT, SYMBOL, EXPIRY_DT, STRIKE_PR, OPTION_TYP, OPEN, HIGH, LOW, CLOSE, SETTLE_PR, CONTRACTS, VAL_INLAKH, OPEN_INT, CHG_IN_OI, TIMESTAMP`.
  4. 2024 Modern Unified Cash Bhavcopy (`BhavCopy_NSE_CM_0_0_0_20240101_F_0000.csv`): Modern schema containing `TradgS symb, SctySrs, OpnPric, HghPric, LwPric, ClsPric, TtlTradgVol`.
  5. 2024 Modern Delivery Report (`sec_bhavdata_full_01012024.csv`): Columns `SYMBOL, SERIES, DELIV_QTY, DELIV_PER`.
  6. 2024 Modern F&O Bhavcopy (`BhavCopy_NSE_FO_0_0_0_20240101_F_0000.csv`).
- **When** parsed through `bhavcopy_parser.py`:
- **Then**:
  - `parse_cash_bhavcopy()` filters strictly for equity series (`SERIES == 'EQ'`).
  - Symbols are normalized to uppercase stripped strings (e.g. `"RELIANCE"`, `"TCS"`).
  - Dates are parsed to ISO format `YYYY-MM-DD`.
  - Column names and data types match canonical internal representations exactly across both 2020 and 2024 formats.

---

### Scenario 2: Corporate Action Ratio Invariance (Dr. Ernest P. Chan Lens)
- **Given** an unadjusted price series for symbol `ABC` across 30 trading sessions:
  - Sessions $T-29$ to $T-1$: Daily Close = ₹2,500.00, High = ₹2,550.00, Low = ₹2,480.00, Open = ₹2,490.00. Daily Traded Volume = 200,000 shares. Daily Delivery Volume = 100,000 shares (Delivery SMA20 = 100,000 shares $\rightarrow$ `delivery_ratio` = 1.0).
  - On Day $T$: Corporate action occurs with split ratio 5:1 (each share splits into 5).
  - Day $T$ post-split market price: Open = ₹500.00, Close = ₹505.00, Delivery Volume = 500,000 shares.
- **When** `corporate_actions.adjust_prices_and_volumes()` is applied to the series:
- **Then**:
  - Historical `adj_close` for sessions $T-29$ to $T-1$ equals ₹500.00 ($\frac{2500}{5}$).
  - Historical `raw_close` remains strictly ₹2,500.00 (preserving exact rupee tick values for execution slippage).
  - Adjusted delivery volume for sessions $T-29$ to $T-1$ is multiplied by 5 ($100,000 \times 5 = 500,000$ shares).
  - The pre-split `delivery_ratio` on Day $T-1$ is:
    $$\frac{500,000}{500,000} = 1.0000$$
  - The post-split `delivery_ratio` on Day $T$ is:
    $$\frac{500,000}{500,000} = 1.0000$$
  - The ratio delta is mathematically zero ($|\Delta| < 10^{-6}$), confirming that corporate action splits do not trigger false volume spikes.

---

### Scenario 3: Dynamic Point-in-Time Universe Selection (Anti-Survivorship Bias)
- **Given** 120 symbols over a 2-year testing window:
  - Symbol `OLD_LEADER`: In H1 2020, Trailing 6-Month Average Daily Turnover (ADT) = ₹65 Cr (Rank #32). In H2 2023, ADT declines to ₹8 Cr (Rank #115).
  - Symbol `NEW_LEADER`: In H1 2020, ADT = ₹5 Cr (Rank #140). In H2 2023, ADT rises to ₹85 Cr (Rank #18).
- **When** `universe.compute_dynamic_top100_eligibility()` evaluates the semi-annual rebalance at each date:
- **Then**:
  - For H1 2020 dates:
    - `OLD_LEADER.is_top100_eligible == True`
    - `NEW_LEADER.is_top100_eligible == False`
  - For H2 2023 dates:
    - `OLD_LEADER.is_top100_eligible == False`
    - `NEW_LEADER.is_top100_eligible == True`
  - Exactly 100 symbols have `is_top100_eligible == True` for any evaluated period.
  - Zero lookahead: Eligibility on date $T$ uses only trading data from $[T-180, T]$, never from future dates.

---

### Scenario 4: Dynamic Contract Expiry Day & Expiry Roll Aggregation (Euan Sinclair Lens)
- **Given** three distinct F&O contract expiry scenarios extracted from Bhavcopy:
  - **Case A (Historical Thursday Expiry):** Monthly stock futures for `RELIANCE` with `EXPIRY_DT = '2020-01-30'` (Thursday).
  - **Case B (Tuesday Expiry):** Index/Stock futures with `EXPIRY_DT = '2024-02-27'` (Tuesday).
  - **Case C (Holiday-Shifted Expiry):** Monthly futures with standard Thursday falling on a national holiday (e.g. Republic Day / Muharram), setting exchange `EXPIRY_DT = '2023-01-25'` (Wednesday).
- **When** processed by `fo_roll.compute_contract_expiry_metrics()`:
- **Then**:
  - The engine reads `expiry_date` directly from the exchange record `EXPIRY_DT` without static weekday checks.
  - In Case A: On `2020-01-30`, `is_expiry_day == True`, `days_to_expiry == 0`. On `2020-01-27` (3 days before), `days_to_expiry == 3`, `is_roll_window == True`.
  - In Case B: On `2024-02-27` (Tuesday), `is_expiry_day == True`, `days_to_expiry == 0`.
  - In Case C: On `2023-01-25` (Wednesday), `is_expiry_day == True`, `days_to_expiry == 0`.
  - **Roll Aggregation Invariant:** During the roll window (`is_roll_window == True`), `futures_oi` equals $OI_{near} + OI_{next}$.
  - The 3-day percentage change in OI:
    $$futures\_change\_oi\_3d\_pct = \frac{\text{Combined } OI_T - \text{Combined } OI_{T-3}}{\text{Combined } OI_{T-3}} \times 100$$
    remains within $[-15\%, +25\%]$ and does **NOT** plunge below $-70\%$ on expiry day due to contract expiration.

---

### Scenario 5: Strict Anti-Lookahead Isolation (Dr. Marcos López de Prado Lens)
- **Given** a 30-day time series of OHLCV prices for symbol `XYZ`:
  - Day $T$ Close = ₹1,500.00, High = ₹1,520.00, Low = ₹1,480.00.
  - Highest High of sessions $\{T-20 \dots T-1\}$ = ₹1,510.00.
  - Day $T+1$ (Future bar): Open = ₹1,550.00, High = ₹1,600.00, Low = ₹1,540.00, Close = ₹1,590.00.
- **When** `donchian_high20` and `atr14` are computed for Day $T$:
- **Then**:
  - `donchian_high20` on Day $T$ is **strictly ₹1,510.00**.
  - It does **not** include Day $T$ High (₹1,520.00) because Day $T$ breakout is tested against the prior 20-day high: $Close_T > DonchianHigh_{T}$.
  - It does **not** include Day $T+1$ High (₹1,600.00).
  - Mutating Day $T+1$ values or appending future rows produces **zero change** in Day $T$ indicator values.
  - The bar timestamp is formatted as `YYYY-MM-DD 15:30:00` (Market Close).

---

### Scenario 6: Parquet Storage & Deterministic Schema Verification
- **Given** a DataFrame produced by the pipeline for year 2023 with 248 trading sessions and 100 symbols ($24,800$ rows).
- **When** saved via `pipeline.save_daily_bars_parquet()` to `data/parquet/daily_bars/year=2023/part-0.parquet`:
- **Then**:
  - The file exists on disk and is valid Apache Parquet format.
  - Reading the file with DuckDB (`SELECT COUNT(*) FROM read_parquet('data/parquet/daily_bars/year=2023/*.parquet')`) returns exactly 24,800 rows.
  - Column schema matches all 23 expected fields with exact types:
    - `date`: `Date32`
    - `symbol`: `Utf8`
    - `open`, `high`, `low`, `close`: `Float64`
    - `volume`: `Int64`
    - `adj_open`, `adj_high`, `adj_low`, `adj_close`: `Float64`
    - `delivery_qty`: `Int64`
    - `delivery_pct`: `Float64`
    - `delivery_sma20`: `Float64`
    - `delivery_ratio`: `Float64`
    - `futures_oi`: `Int64`
    - `futures_change_oi`: `Int64`
    - `futures_change_oi_3d_pct`: `Float64`
    - `expiry_date`: `Date32`
    - `days_to_expiry`: `Int32`
    - `is_expiry_day`: `Boolean`
    - `is_roll_window`: `Boolean`
    - `atr14`: `Float64`
    - `donchian_high20`: `Float64`
    - `donchian_low20`: `Float64`
    - `is_top100_eligible`: `Boolean`
  - There are zero `null` values in `open`, `high`, `low`, `close`, `volume`, `date`, `symbol`.
  - DuckDB query latency across the full year is $< 25\text{ms}$.

---

## 3. Approval Checkpoint & Frozen State
In accordance with the **Spec-Driven 4-Gate Protocol**:
- This test specification represents the **Frozen Golden Eval**.
- **STOP FOR APPROVAL:** The agent will NEVER write code in `src/` or `tests/` until the user explicitly reviews and approves this test spec.
- Once approved, this document cannot be edited or relaxed during implementation.
