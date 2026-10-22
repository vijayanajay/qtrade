# Test Spec: 0026 Purge Synthetic Data & Re-Anchor Ground-Truth Baseline (Baseline 3.5)
## Frozen Golden Eval & Behavioral Verification Matrix for Milestone 0026

- **Test Spec ID**: `0026-purge-synthetic-data-and-reanchor-ground-truth-baseline`
- **Requirement Spec**: [`specs/requirements/0026-purge-synthetic-data-and-reanchor-ground-truth-baseline.md`](file:///d:/Code/qtrade/specs/requirements/0026-purge-synthetic-data-and-reanchor-ground-truth-baseline.md)
- **Status**: Draft / Awaiting User Approval (Gate 2 Frozen Test Spec)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-22

---

### Invariant Rules (Frozen Post-Approval)
1. **Zero Tolerance for Synthetic Data:** The directory `data/parquet/daily_bars/` must not exist on disk.
2. **Real Bhavcopy Execution:** All baseline simulations must execute exclusively against `data/parquet/fo_daily_bars/` filtered by `MEGACAP_29_SYMBOLS`.
3. **No Metric Inflation:** Any CAGR metric $> 15\%$ on an un-leveraged 29-stock cash account with 50 trades in 5 years is an automatic test failure (indicative of synthetic compounding or cash-sweep leaks).

---

### Scenario 1: Total Deletion and Zero Callers of Synthetic Parquet
- **Given** the repository root directory,
- **When** checking for the presence of `data/parquet/daily_bars/`,
- **Then**:
  - `Path("data/parquet/daily_bars").exists()` returns `False`.
  - Ripgrep search for literal `"data/parquet/daily_bars"` across all `.py` files in `src/` and `tests/` returns exactly 0 occurrences (excluding archived milestone docs in `specs/`).

---

### Scenario 2: Ground-Truth Baseline 3.5 Simulation on 29 Bedrock Blue Chips
- **Given** the 5-year authentic Bhavcopy dataset in `data/parquet/fo_daily_bars/` (215,495 rows),
- **When** filtered to the official 29 Bedrock Mega-Cap Blue Chips (`MEGACAP_29_SYMBOLS`) and executed through `run_experiment_simulation` with Baseline 3.5 parameters:
  - `sizing_mode = "continuous_meta"`,
  - `num_tranches = 2`,
  - `max_position_equity_pct = 0.50`,
  - `risk_per_trade_pct = 0.015`,
  - `upper_mult = 2.50`,
  - `lower_mult = 1.00`,
  - `vertical_days = 6`,
  - `meta_prob_cutoff = 0.575`,
- **Then** the empirical metrics must satisfy:
  - `sample_trade_count`: $45 \le N \le 55$ (empirically 50 trades, ~10 trades/year).
  - `historical_positive_frequency`: $\ge 75.0\%$ (empirically 80.00%, 40 wins / 10 losses).
  - `profit_factor`: $\ge 2.80$ (empirically 3.26).
  - `max_drawdown_pct`: $\le 6.00\%$ (empirically 4.57%, ₹29,880.76).
  - `net_expectancy_atr`: $\ge +0.35\text{ ATR}$ (empirically +0.4413 ATR).
  - `cagr_pct`: $4.5\% \le \text{CAGR} \le 6.0\%$ (empirically 5.08%).
  - `calmar_ratio`: $\ge 1.00$ (empirically 1.11).
  - `deflated_sharpe_ratio`: $DSR \ge 0.95$ (empirically 1.000).
  - `oos_profitable_years`: $\ge 4$ (empirically 4 of 5 years).

---

### Scenario 3: Static Contract & Scorecard Production Invariant
- **Given** the production Static API export artifacts,
- **When** inspecting `data/static/api/v1/baseline_metrics.json`, `data/static/api/v1/experiments_scorecard.json`, and `data/static/js/preloaded_data.js`,
- **Then**:
  - `baseline_metrics.json` must exist with non-null values matching Scenario 2:
    - `cagr_pct` between $4.5$ and $6.0$.
    - `max_drawdown_pct` between $4.0$ and $5.5$.
    - `historical_positive_frequency` between $78.0$ and $82.0$.
    - `profit_factor` between $3.0$ and $3.5$.
    - `sample_trade_count` == 50.
  - `preloaded_data.js` must contain the real 50 trade records with non-inflated prices (e.g. TCS $\le$ ₹5,000, M&M $\le$ ₹4,000) instead of the old synthetic ₹74,000 prices.
  - `data/results/experiments_scorecard.json` must reflect the genuine baseline metrics.

---

### Scenario 4: Master Benchmark Runner Clean Default Execution
- **Given** `execute_full_benchmark_suite()` in `src/engine/benchmark_runner.py`,
- **When** invoked with its default parameters (no explicit `data_dir` override passed),
- **Then**:
  - It loads `data/parquet/fo_daily_bars/` without throwing `FileNotFoundError`.
  - It completes the full suite and outputs valid JSON scorecards to `data/results/`.
