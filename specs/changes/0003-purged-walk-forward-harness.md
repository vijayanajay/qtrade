# Gate 4 Change & Decision Record: 0003-purged-walk-forward-harness

## Title
Change & Decision Record: Purged Walk-Forward Cross-Validation Harness & Sample Uniqueness Engine

- **Requirement Spec:** [specs/requirements/0003-purged-walk-forward-harness.md](file:///d:/Code/qtrade/specs/requirements/0003-purged-walk-forward-harness.md)
- **Frozen Test Spec:** [specs/tests/0003-purged-walk-forward-harness.md](file:///d:/Code/qtrade/specs/tests/0003-purged-walk-forward-harness.md)
- **Status:** Complete & Verified (All 4 Gates Passed)

---

## 1. Summary of Changes

Implemented Milestone 3: the Purged & Embargoed Walk-Forward Cross-Validation engine and harmonic Sample Uniqueness ($u_i$) weighting system, providing mathematical protection against forward-label lookahead leakage and collinear sample over-weighting for multi-day swing trades.

### Files Added / Modified
- `specs/requirements/0003-purged-walk-forward-harness.md`: Gate 1 Requirement Spec (Approved).
- `specs/tests/0003-purged-walk-forward-harness.md`: Gate 2 Frozen Test Spec (Approved & Frozen).
- `src/engine/cv.py`: `PurgedWalkForwardCV` implementing rolling walk-forward fold generation, boundary forward-label purging, and post-test embargo buffering.
- `src/engine/uniqueness.py`: `compute_sample_uniqueness` calculating daily concurrency overlap ($c_t$), harmonic sample uniqueness ($u_i$), and normalized sample weights ($w_i$).
- `tests/test_purged_walk_forward.py`: Comprehensive test suite verifying all 5 frozen eval scenarios.

---

## 2. Quantitative & Architectural Decisions

### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Zero Forward-Label Leakage:** Purges any training trade $i$ whose holding period $[t_{i, 0}, t_{i, 1}]$ spills into the test window:
  $$t_{i, 1} \ge \min(t_{\text{entry, test}}) \implies i \notin \text{train\_indices}$$
  Eliminates the standard financial ML illusion of predicting overlapping forward returns.
- **Harmonic Sample Uniqueness ($u_i$):** Computes exact daily trade concurrency $c_t$ and weights each observation inversely:
  $$u_i = \frac{1}{\tau_i} \sum_{t=t_{i, 0}}^{t_{i, 1}} \frac{1}{c_t}$$
  Proved mathematically that $100$ perfectly collinear concurrent trades yield $N_{eff} = \sum u_i = 1.0000$, correctly capturing the informational content of exactly one trade.

### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Post-Test Embargo Buffer:** Implemented a 5-day post-test embargo gap to prevent transient volatility clustering and auto-regressive market shocks from contaminating succeeding training sets.

### Dr. Ernest P. Chan Lens (Stationarity & Regime Shifts)
- **Walk-Forward Regime Slicing:** Created chronological rolling folds (3-year rolling train, 1-year test, 1-year forward step) across the 5-year testing horizon (Oct 2021 – Sept 2026), testing strategy robustness across distinct structural regimes without lookahead.

### Kailash Nadh Radical Simplicity
- **Pure Python, Polars & NumPy:** Zero heavy third-party dependencies (no `mlfinlab` or external black-box frameworks). Yields standard scikit-learn compatible `(train_idx, test_idx)` arrays.

---

## 3. Known Limits & Ceilings (Ponytail Annotations)

1. `cv.py`: `# ponytail: ceiling is rolling 3-year train / 1-year test walk-forward, upgrade path is combinatorial purged cross-validation (CPCV)`.
2. `uniqueness.py`: `# ponytail: ceiling is daily concurrency overlap weighting, upgrade path is decay-weighted returns attribution`.

---

## 4. Verification Output

### Pytest Execution (`tests/`)
```
============================= test session starts =============================
platform win32 -- Python 3.13.11, pytest-9.1.1, pluggy-1.7.0
rootdir: D:\Code\qtrade
configfile: pytest.ini
collected 22 items

tests\test_bhavcopy_pipeline.py .........                                [ 40%]
tests\test_purged_walk_forward.py .....                                  [ 63%]
tests\test_zero_ml_baseline.py ........                                  [100%]

============================= 22 passed in 3.58s ==============================
```

### Graft Context Graph Verification
```
✓ wiring: 71 nodes (44 function, 20 file, 4 class, 3 method), 155 edges, 20 cards [python]
graph check: OK — the wiring graph is in sync with the code.
```
