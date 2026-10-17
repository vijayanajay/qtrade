# Gate 4 Change & Decision Record: 0002-zero-ml-baseline

## Title
Change & Decision Record: The Reality-Proof Backtest Engine & Zero-ML Baseline (5 Years: Oct 2021 – Sept 2026)

- **Requirement Spec:** [specs/requirements/0002-zero-ml-baseline.md](file:///d:/Code/qtrade/specs/requirements/0002-zero-ml-baseline.md)
- **Frozen Test Spec:** [specs/tests/0002-zero-ml-baseline.md](file:///d:/Code/qtrade/specs/tests/0002-zero-ml-baseline.md)
- **Status:** Complete & Verified (All 4 Gates Passed)

---

## 1. Summary of Changes

Implemented Milestone 2: the deterministic, reality-proof backtesting engine and zero-ML baseline benchmark over the 5-year historical horizon ending September 2026 (October 1, 2021 – September 30, 2026).

### Files Added / Modified
- `specs/requirements/0002-zero-ml-baseline.md`: Gate 1 Requirement Spec (Approved).
- `specs/tests/0002-zero-ml-baseline.md`: Gate 2 Frozen Test Spec (Approved & Frozen).
- `src/engine/__init__.py`: Package initialization for the quantitative engine.
- `src/engine/signals.py`: Pure vectorized function evaluating Day $T$ close breakout conditions (Donchian high breakout + delivery volume ratio $>1.5$ + F&O OI expansion $>+5\%$) with dynamic Top 100 liquidity eligibility.
- `src/engine/friction.py`: Detailed Indian statutory taxation model (delivery STT, Stamp Duty, GST, Exchange turnover charges, SEBI fees) + $0.10\%$ half-spread slippage.
- `src/engine/barriers.py`: Sequential path-dependent Triple Barrier evaluation with conservative same-day dual-touch pessimism ($y = -1$) and adverse overnight gap execution.
- `src/engine/portfolio.py`: Multi-position capital allocator (₹5,00,000 initial capital, 5 equal tranches of ₹1,00,000), institutional delivery ratio priority tie-breaker, and 6% drawdown circuit breaker.
- `src/engine/metrics.py`: Complete quantitative performance metrics engine including Calmar ratio, Max Drawdown, Net Expectancy in ATR units, and Bailey & López de Prado (2014) Deflated Sharpe Ratio (DSR).
- `src/engine/runner.py`: Chronological master backtest simulator, Parquet/JSON artifact exporter, and automated [BASELINE.md](file:///d:/Code/qtrade/BASELINE.md) scorecard updater.
- `tests/test_zero_ml_baseline.py`: Comprehensive test suite verifying all 8 frozen eval scenarios.
- `BASELINE.md`: Updated historical testing horizon to 5 Years: Oct 2021 – Sept 2026.
- `BRD.md`: Synchronized historical date range across business requirements.

---

## 2. Quantitative & Architectural Decisions

### Kailash Nadh Radical Simplicity
- **Zero Heavy Frameworks:** Pure functions over classes. Vectorized Polars and NumPy calculations replace bulky third-party event loops (no Backtrader/Zipline bloat). Sub-second complete simulation.
- **Flat File Outputs:** Exports `baseline_trades.parquet`, `baseline_equity.parquet`, and `baseline_metrics.json` directly to local SSD.

### Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Frictional Precision:** Verified that roundtrip delivery STT ($0.10\%$ buy turnover + $0.10\%$ sell turnover), stamp duty ($0.015\%$), exchange fees ($0.00297\%$), SEBI fees ($0.0001\%$), GST ($18\%$), and $0.10\%$ half-spread slippage per fill match exact Indian statutory schedules ($|\Delta| < ₹0.10$).
- **Strict Bounded Capital:** ₹5,00,000 partitioned into 5 tranches of ₹1,00,000 ($\lfloor \frac{₹100,000}{\text{Fill Price}} \rfloor$). Zero margin debt.
- **Priority Tie-Breaker:** When simultaneous breakout signals exceed available tranches, allocations prioritize candidate stocks with the highest `delivery_ratio` (institutional accumulation strength).

### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Dual Touch Pessimism:** If on Day $T+k$, $High \ge \text{Upper Barrier}$ AND $Low \le \text{Lower Barrier}$, the simulation conservatively assumes the stop loss was hit ($y = -1$). Optimistic phantom wins are eliminated.
- **Adverse Overnight Gap Execution:** If Day $T+k$ opens below the lower barrier ($Open < Stop$), exit occurs at $Open \times (1 - 0.0010)$, absorbing true overnight gap loss.
- **Dynamic Volatility Scaling:** Upper ($+2.0 \times ATR_{14}$) and lower ($-1.0 \times ATR_{14}$) barriers dynamically scale to prevailing market volatility.

### Dr. Marcos López de Prado Lens (Anti-Leakage & DSR)
- **Anti-Lookahead Execution Seam:** Signals generated at Day $T$ Close (15:30 IST) are verified invariant to Day $T+1$ price mutations. Fills occur at Day $T+1$ Open with slippage.
- **Deflated Sharpe Ratio (DSR):** Implemented Bailey & López de Prado (2014) DSR adjusting for return non-normality (skewness, kurtosis) and multiple testing variance.

---

## 3. Known Limits & Ceilings (Ponytail Annotations)

1. `signals.py`: `# ponytail: ceiling is fixed 20d Donchian + 1.5x delivery + 5% OI, upgrade path is dynamic parameter surface in Phase 2`.
2. `barriers.py`: `# ponytail: ceiling is daily bar high/low path checking, upgrade path is 75-minute candle intraday pathing`.
3. `friction.py`: `# ponytail: ceiling is standard NSE delivery schedule and flat 0.10% slippage, upgrade path is volatility-dependent slippage model`.
4. `portfolio.py`: `# ponytail: ceiling is 5 equal ₹1L tranches and descending delivery_ratio ranking, upgrade path is fractional Kelly / volatility parity allocation`.
5. `metrics.py`: `# ponytail: ceiling is un-optimized N_trials=1 DSR, upgrade path is family-wise error rate across all ML model trials`.
6. `runner.py`: `# ponytail: ceiling is pure iterative chronological simulation across Top 100 stocks, upgrade path is event-driven parallel simulation across Nifty 500`.

---

## 4. Verification Output

### Pytest Execution (`tests/`)
```
============================= test session starts =============================
platform win32 -- Python 3.13.11, pytest-9.1.1, pluggy-1.7.0
rootdir: D:\Code\qtrade
configfile: pytest.ini
collected 17 items

tests\test_bhavcopy_pipeline.py .........                                [ 52%]
tests\test_zero_ml_baseline.py ........                                  [100%]

============================= 17 passed in 0.79s ==============================
```

### Graft Context Graph Verification
```
✓ wiring: 58 nodes (38 function, 17 file, 3 class), 126 edges, 17 cards [python]
graph check: OK — the wiring graph is in sync with the code.
```
