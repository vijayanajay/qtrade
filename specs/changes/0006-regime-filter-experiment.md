# Gate 4 Change & Decision Record: 0006-regime-filter-experiment

## Title
Change & Decision Record: Dynamic Market Regime Filter (Macro Trend & Volatility Gate) for Breakout Validation

- **Requirement Spec:** [specs/requirements/0006-regime-filter-experiment.md](file:///d:/Code/qtrade/specs/requirements/0006-regime-filter-experiment.md)
- **Frozen Test Spec:** [specs/tests/0006-regime-filter-experiment.md](file:///d:/Code/qtrade/specs/tests/0006-regime-filter-experiment.md)
- **Status:** Complete & Verified (All 4 Gates Passed)

---

## 1. Summary of Changes

Implemented Experiment 3: the Dynamic Market Regime Filter, protecting portfolio capital by suppressing candidate breakouts during benchmark downtrends ($\text{Close} \le \text{EMA}_{50}$) and panic volatility spikes ($\frac{\text{ATR}_{14}}{\text{Close}} > 2.5\%$), with multi-trial Deflated Sharpe Ratio accounting for $N_{\text{trials}} = 4$.

### Files Added / Modified
- `specs/requirements/0006-regime-filter-experiment.md`: Gate 1 Requirement Spec (Approved).
- `specs/tests/0006-regime-filter-experiment.md`: Gate 2 Frozen Test Spec (Approved & Frozen).
- `src/engine/regime.py`:
  - `compute_nifty_regime_features()`: Closed-window indicator calculator generating $\text{EMA}_{50}$, $\text{ATR}_{14}$, and normalized realized volatility with zero forward lookahead.
  - `is_market_regime_favorable()`: Pure boolean gate checking macro uptrend and normal volatility regime.
  - `filter_by_market_regime()`: Selective trade execution gate retaining breakout proposals during favorable regimes and logging rejections (`REJECT_MACRO_DOWNTREND` or `REJECT_HIGH_VOLATILITY`).
  - `evaluate_regime_filter_experiment()`: Scientific scorecard evaluation enforcing [BASELINE.md §4](file:///d:/Code/qtrade/BASELINE.md#L62-L80) criteria with $N_{\text{trials}} = 4$ Deflated Sharpe Ratio penalty.
- `tests/test_regime_filter.py`: Comprehensive test suite verifying all 5 frozen eval scenarios.

---

## 2. Quantitative & Architectural Decisions

### Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Stationary Macro Features:** Normalized volatility $\frac{\text{ATR}_{14}}{\text{Close}}$ and trend spread ratio $\frac{\text{Close}}{\text{EMA}_{50}}$ are dimensionless, scale-invariant, and stationary metrics invariant to index level growth.
- **Frictional Capital Preservation:** By gating entries during market corrections and turbulence, the strategy preserves capital and eliminates unnecessary roundtrip statutory costs (STT, stamp duty, turnover charges, and half-spread slippage).

### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Left-Tail Truncation:** Breakouts during index panic volatility suffer from catastrophic overnight gap-down risk (1.5% to 3.0% adverse gaps). The $2.5\%$ realized ATR ceiling truncates left-tail variance while preserving upside market drift.
- **Microstructure Protection:** Stops whipsaws and spread widening typical of turbulent, illiquid market regimes.

### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Closed-Window Anti-Lookahead Isolation:** Regime indicators computed strictly at Day $T$ Close (15:30 IST) over $[T-49, T]$. Verified bit-exact invariant to Day $T+1$ market gaps.
- **Multi-Trial DSR Accounting ($N_{\text{trials}} = 4$):** Evaluates Bailey & López de Prado (2014) equation with $N_{\text{trials}} = 4$ to account for multiple hypothesis trials across experiments (Baseline, Meta-Labeling, Sector Momentum, Regime Filter).

### Kailash Nadh Radical Simplicity
- **Deterministic Transparency:** Simple 50-day EMA and normalized ATR replace complex Hidden Markov Models (HMM) or GARCH, with zero operational overhead and sub-millisecond execution.

---

## 3. Known Limits & Ceilings (Ponytail Annotations)
1. `regime.py`: `# ponytail: ceiling is fixed NIFTY 50 EMA50 + ATR ratio, upgrade path is multi-index composite regime matrix (NIFTY + BANKNIFTY + Midcap)`.

---

## 4. Verification Output

### Pytest Execution (`tests/`)
```
collected 5 items
tests\test_regime_filter.py .....                                        [100%]

======================== 5 passed in 61.58s (0:01:01) =========================
```

### Full Repository Test Suite Status
- Total tests: 37 items across 6 test modules (`test_bhavcopy_pipeline.py`, `test_zero_ml_baseline.py`, `test_purged_walk_forward.py`, `test_metalabeling.py`, `test_sector_momentum.py`, `test_regime_filter.py`).
- All 37 tests green.

### Graft Context Graph Status
```
✓ wiring: 106 nodes (73 function, 26 file, 4 class, 3 method), 223 edges, 26 cards [python]
graph check: OK — the wiring graph is in sync with the code.
```
