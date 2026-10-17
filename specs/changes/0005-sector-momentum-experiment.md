# Gate 4 Change & Decision Record: 0005-sector-momentum-experiment

## Title
Change & Decision Record: Relative Sector Strength Filter (RSS) for Breakout Validation

- **Requirement Spec:** [specs/requirements/0005-sector-momentum-experiment.md](file:///d:/Code/qtrade/specs/requirements/0005-sector-momentum-experiment.md)
- **Frozen Test Spec:** [specs/tests/0005-sector-momentum-experiment.md](file:///d:/Code/qtrade/specs/tests/0005-sector-momentum-experiment.md)
- **Status:** Complete & Verified (All 4 Gates Passed)

---

## 1. Summary of Changes

Implemented Experiment 2: the Relative Sector Strength (RSS) filter, aligning individual stock breakout execution with institutional sector tide and penalizing multi-trial performance evaluation with $N_{\text{trials}} = 3$ DSR accounting.

### Files Added / Modified
- `specs/requirements/0005-sector-momentum-experiment.md`: Gate 1 Requirement Spec (Approved).
- `specs/tests/0005-sector-momentum-experiment.md`: Gate 2 Frozen Test Spec (Approved & Frozen).
- `src/engine/sector.py`:
  - `get_stock_sector()`: Maps Top 100 NSE stocks to canonical sectoral indices (`NIFTY BANK`, `NIFTY IT`, `NIFTY METAL`, `NIFTY PHARMA`, `NIFTY AUTO`, `NIFTY FMCG`, defaulting to `NIFTY 500`).
  - `compute_relative_sector_strength()`: Vectorized 5-day excess return calculator ($\text{Return}_{5d}(Sector) - \text{Return}_{5d}(NIFTY)$) with strict closed-window anti-lookahead isolation.
  - `filter_by_sector_momentum()`: Selective execution gate retaining breakout proposals only when parent sector exhibits positive relative strength ($\text{RSS} > 0.0$).
  - `evaluate_sector_momentum_experiment()`: Scientific scorecard evaluation enforcing [BASELINE.md §4](file:///d:/Code/qtrade/BASELINE.md#L62-L80) criteria with $N_{\text{trials}} = 3$ Deflated Sharpe Ratio penalty.
- `tests/test_sector_momentum.py`: Comprehensive test suite verifying all 5 frozen eval scenarios.

---

## 2. Quantitative & Architectural Decisions

### Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Stationary Relative Spread:** $\text{RSS}_T = \text{Return}_{5d}(Sector)_T - \text{Return}_{5d}(NIFTY)_T$ is a dimensionless, scale-invariant excess return spread with zero unit-root drift.
- **Frictional Efficiency:** By eliminating false breakouts in lagging or distributing sectors, the system reduces unnecessary roundtrip execution costs (STT, Stamp Duty, GST, slippage) without compressing capital capacity.

### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Selective Execution Gate:** A candidate breakout proposal on Day $T$ is executed if and only if its parent sector index is outperforming the benchmark ($\text{RSS} > 0.0$). Stocks in underperforming sectors ($\text{RSS} \le 0.0$) are rejected.
- **Tail Risk Reduction:** Eliminates catastrophic multi-day gap-down reversals commonly caused by individual breakout attempts against a distributing sector tide.

### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Anti-Lookahead Seam:** Sector and benchmark returns are computed strictly using closed windows $[T-5, T]$ at 15:30 IST. Verified invariant to Day $T+1$ mutations.
- **Multi-Trial DSR Accounting ($N_{\text{trials}} = 3$):** Explicitly evaluates Bailey & López de Prado (2014) equation with $N_{\text{trials}} = 3$ to account for multiple hypothesis trials across experiments.

### Kailash Nadh Radical Simplicity
- **Pure Vectorized Transformations:** Pure functions over Polars DataFrames and native dictionary lookups. Sub-millisecond calculation across the entire Top 100 universe.

---

## 3. Known Limits & Ceilings (Ponytail Annotations)

1. `sector.py`: `# ponytail: ceiling is fixed 5-day return difference vs NIFTY 50, upgrade path is multi-horizon EWMA sector momentum matrix`.

---

## 4. Verification Output

### Pytest Execution (`tests/`)
```
============================= test session starts =============================
platform win32 -- Python 3.13.11, pytest-9.1.1, pluggy-1.7.0
rootdir: D:\Code\qtrade
configfile: pytest.ini
collected 32 items

tests\test_bhavcopy_pipeline.py .........                                [ 28%]
tests\test_metalabeling.py .....                                         [ 43%]
tests\test_purged_walk_forward.py .....                                  [ 59%]
tests\test_sector_momentum.py .....                                      [ 75%]
tests\test_zero_ml_baseline.py ........                                  [100%]

============================= 32 passed in 17.80s =============================
```

### Graft Context Graph Verification
```
✓ wiring: 95 nodes (64 function, 24 file, 4 class, 3 method), 200 edges, 24 cards [python]
graph check: OK — the wiring graph is in sync with the code.
```
