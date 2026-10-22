# Test Spec: 0024 Intraday Sentinel Daemon, Dhan API Live Feed & Master Operational Runbook
## Frozen Test Suite for Persistent Sentinel Daemon, Dhan Adapter & Operational Documentation

- **Specification ID**: `0024-sentinel-daemon-and-dhan-live-feed`
- **Related Requirements**: `specs/requirements/0024-sentinel-daemon-and-dhan-live-feed.md`
- **Status**: Frozen & Immutable upon approval
- **Author**: Quantitative Triumvirate Council & Ponytail Engineering
- **Date**: 2026-10-22

---

### Scenario 1: Dhan API Live Quote Adapter & Fallback Resilience
- **Given**: The 29 bedrock mega-cap blue-chip universe and a query for a symbol (e.g., `RELIANCE` or `HDFCBANK`).
- **When**: `fetch_dhan_live_quote(symbol)` is invoked:
  - If mock/simulated data or live response is provided: Returns a valid dict containing `ltp`, `high`, `low`, `close`, and `timestamp`.
  - If Dhan API credentials are missing from the environment: Gracefully falls back to last-known price or simulated quote with an explicit log message, never raising an unhandled exception or crashing.
- **Then**: All numeric quote values must be positive floats with non-empty timestamps.

---

### Scenario 2: Single-Pass Sentinel Evaluation (`--once`) with Active Positions
- **Given**: A `PortfolioLedger` containing 1 active position (e.g. `HDFCBANK` bought at ₹1500 with ATR ₹25).
- **When**: The sentinel executes a single evaluation cycle (`sentinel_cycle(ledger, quote_adapter=mock_quote)`):
- **Then**:
  - The position's `current_price` and `unrealized_pnl` are updated.
  - The dashboard contract `data/static/api/v1/papertrade_status.json` is updated with fresh timestamps.
  - The exported contract contains `open_positions` with the updated price and valid numeric fields.

---

### Scenario 3: Automatic Ratchet Trigger & Ledger Persistence
- **Given**: An active position in `PortfolioLedger` with `entry_price = 1000.0`, `atr14 = 20.0`, `current_stop_price = 980.0`, and `ratchet_active = False`.
- **When**: Live quote returns `high = 1025.0` ($\ge 1000 + 1.0\times 20 = 1020.0$):
- **Then**:
  - Sentinel triggers `RATCHET_TRIGGERED`.
  - `current_stop_price` is updated to `1005.0` (`1000 * 1.0050`).
  - `ratchet_active` is set to `True`.
  - The updated stop is immediately persisted to `ledger.json` on disk.
  - The dashboard contract reflects the ratcheted stop price and active ratchet status.

---

### Scenario 4: Graceful Zero-Position Handling (Idle Sentinel)
- **Given**: A `PortfolioLedger` with 0 active positions.
- **When**: Sentinel cycle runs:
- **Then**:
  - It detects 0 positions and prints an informative idle status.
  - It does not make unnecessary network API quote requests.
  - Returns a clean summary status indicating `idle`.

---

### Scenario 5: Master Operational Runbook (`README.md`) Ground-Truth Verification
- **Given**: The root directory of the repository (`d:/Code/qtrade`).
- **When**: `README.md` is inspected:
- **Then**:
  - File exists at `d:/Code/qtrade/README.md` with size $> 2000$ bytes.
  - Contains exact instructions and commands:
    - EOD Scanner: `python -m src.execution.daily_scanner`
    - Sentinel Daemon: `python -m src.execution.intraday_sentinel`
    - Dhan API setup (`DHAN_CLIENT_ID`, `DHAN_ACCESS_TOKEN`)
    - Offline static dashboard link (`file:///.../data/static/index.html`)
  - Contains zero placeholder tokens (`TODO`, `TBD`, `NaN`, `undefined`).
