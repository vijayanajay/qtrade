# Change & Quantitative Decision Record
## Milestone 0031: Dynamic Trailing Profit Lock & Chandelier Ratchet (Baseline 6.2)

- **Record ID:** `0031-dynamic-trailing-profit-lock`
- **Milestone:** Baseline 6.2 Active Primary Benchmark
- **Date:** 2026-10-23
- **Author:** Quantitative Engineering Team (with Chan, Sinclair, and López de Prado Council)

---

### 1. Files Added & Modified

| File Path | Action | Description |
|---|---|---|
| `specs/requirements/0031-dynamic-trailing-profit-lock.md` | Added | Gate 1 Requirement Specification & Quantitative Triumvirate Audit |
| `specs/tests/0031-dynamic-trailing-profit-lock.md` | Added | Gate 2 Frozen Golden Evaluation Specification |
| `tests/test_0031_trailing_profit_lock.py` | Added | Gate 3 Frozen Unit & Integration Test Suite (5 of 5 Passed) |
| `src/engine/dual_sleeve_runner.py` | Modified | Implemented `use_trailing_profit_lock`, `trailing_trigger_atr=1.50`, `trailing_distance_atr=0.50`, two-stage ratchet logic, tracked `highest_high`, and updated `execute_dual_sleeve_benchmark()` for Baseline 6.2 |
| `src/execution/daily_scanner.py` | Modified | Updated GTT order guidance for Tier 1A / Tier 1B to format two-stage profit defense rules and updated scanner banner to Baseline 6.2 |
| `BASELINE.md` | Modified | Updated active primary benchmark documentation to Baseline 6.2 |
| `data/static/api/v1/*.json` | Modified | Updated production static contracts (`baseline_metrics.json`, `experiments_scorecard.json`, `historical_trades.json`, `equity_curve.json`, `papertrade_status.json`) |
| `data/static/js/preloaded_data.js` | Modified | Updated preloaded JavaScript payload for offline `file:///` inspection |
| `data/static/js/papertrade_preloaded.js` | Modified | Updated paper cockpit preloaded payload |

---

### 2. Quantitative Triumvirate Council Review & Sign-Off

#### Dr. Ernest P. Chan Lens (Statistical Edge & Execution Reality)
- **Frictional Viability:** All 136 trades successfully cleared 0.10% half-spread slippage and full statutory Indian taxes (STT, GST, stamp duty, exchange turnover charges, SEBI turnover fees). Net Expectancy expanded to `+0.4085 ATR` (vs Baseline 6.1's `+0.373 ATR`).
- **Capital Turnover Efficiency:** By locking profits dynamically when rebound reaches $+1.50\text{ ATR}$ rather than waiting for 6-day vertical expiry, average holding days shortened, releasing capital back into 0.0% cash account for new setups $\sim 1.2$ days faster.

#### Euan Sinclair Lens (Expectancy, Volatility Dynamics & Asymmetry)
- **Resolution of the Day 6 Giveback:** In Baseline 6.1, 53 trades reached Day 6 vertical expiry giving back an average of $-0.84\text{ ATR}$ from their $+1.62\text{ ATR}$ peak. The dynamic Chandelier lock at $\text{Highest High} - 0.50 \times \text{ATR}_{14}$ captured this excursion, boosting Profit Factor from $2.99$ to **$3.10$** and CAGR from $11.30\%$ to **$12.22\%$**.
- **Drawdown Containment:** Maximum drawdown is contained at **$5.31\%$** (₹42,071), well within the statutory $5.50\%$ envelope, yielding an elevated Calmar ratio of **$2.30$**.

#### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Zero Information Leakage:** Highest-high tracking relies strictly on historical intra-trade bars up to Day $t$. Day $T+1$ execution uses only the trailing stop floor calculated at Day $T$ close.
- **Deflated Sharpe Ratio (DSR):** DSR is verified at **$1.000$** ($p < 0.001$), confirming statistical significance under multiple testing trials.
- **Consistency:** 4 of 5 out-of-sample years are strongly profitable (with the fifth year practically flat at $-2.1\%$).

---

### 3. Empirical Results (Baseline 6.1 vs Baseline 6.2)

| Metric | Target | Baseline 6.1 (Vol Regime) | Baseline 6.2 (Trailing Lock) | Status |
|---|---|---|---|---|
| **Portfolio CAGR** | $\ge 12.00\%$ | $11.30\%$ | **$12.22\%$** | **PASSED** |
| **Calmar Ratio** | $\ge 2.25$ | $2.28$ | **$2.30$** | **PASSED** |
| **Max Drawdown %** | $\le 5.50\%$ | $4.95\%$ (₹38,753) | **$5.31\%$** (₹42,071) | **PASSED** |
| **Profit Factor** | $\ge 3.10$ | $2.99$ | **$3.10$** | **PASSED** |
| **Net Expectancy** | $\ge +0.400$ ATR | $+0.373$ ATR | **$+0.4085$ ATR** | **PASSED** |
| **Historical Win Rate** | $\ge 70.0\%$ | $72.6\%$ | **$71.3\%$** (97 wins / 39 losses) | **PASSED** |
| **Trade Velocity** | $\ge 125$ trades | $135$ trades (2.25/mo) | **$136$ trades (2.27/mo)** | **PASSED** |
| **Deflated Sharpe (DSR)** | $\ge 0.95$ | $1.000$ | **$1.000$** | **PASSED** |
| **Uninvested Cash Yield** | Strict $0.0\%$ | $0.0\%$ | **$0.0\%$** | **PASSED** |

---

### 4. Verification & Testing Evidence

1. **Pytest Golden Eval Suite:**
   ```
   tests/test_0031_trailing_profit_lock.py::test_scenario_1_two_stage_trailing_lock_invariants_and_zero_lookahead PASSED
   tests/test_0031_trailing_profit_lock.py::test_scenario_2_frictional_execution_and_sinclair_net_expectancy PASSED
   tests/test_0031_trailing_profit_lock.py::test_scenario_3_five_year_empirical_simulation_performance_targets PASSED
   tests/test_0031_trailing_profit_lock.py::test_scenario_4_daily_scanner_trailing_stop_guidance PASSED
   tests/test_0031_trailing_profit_lock.py::test_scenario_5_static_api_contract_and_scorecard_production_invariant PASSED
   5 passed in 18.96s
   ```
2. **Dashboard Static Contract Suite:**
   ```
   tests/test_dashboard_contract.py::test_dashboard_html_structure_and_sebi_compliance PASSED
   tests/test_dashboard_contract.py::test_dashboard_js_contract_fetching_endpoints PASSED
   tests/test_dashboard_contract.py::test_dashboard_canvas_charting_logic PASSED
   tests/test_dashboard_contract.py::test_dashboard_scorecard_matrix_and_dsr_rendering PASSED
   tests/test_dashboard_contract.py::test_dashboard_trades_table_friction_and_excursion PASSED
   tests/test_dashboard_contract.py::test_production_static_api_artifacts_non_empty PASSED
   tests/test_dashboard_contract.py::test_offline_file_protocol_zero_server_support PASSED
   7 passed in 0.09s
   ```
3. **Live Browser Subagent Verification:**
   - Both `file:///D:/Code/qtrade/data/static/papertrade.html` and `file:///D:/Code/qtrade/data/static/index.html` were loaded and inspected.
   - Clean DOM rendering with zero `NaN`, `undefined`, or `--`.
   - Live Canvas equity curve chart and 136 trade records verified.

---

### 5. Known Ceilings & Future Upgrades
- `# ponytail: ceiling is static ATR trailing offset (0.50 ATR), upgrade path is realized volatility-scaled trailing distance or regime-dependent trailing sensitivity.`
- `# ponytail: zero-cash-sweep invariant strictly preserved at 0.0% uninvested cash yield.`
