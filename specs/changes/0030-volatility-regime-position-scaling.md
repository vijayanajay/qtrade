# Change & Quantitative Decision Record
## Milestone 0030: Volatility-Regime Position Scaling (Baseline 6.1)

- **Record ID:** `0030-volatility-regime-position-scaling`
- **Milestone:** Baseline 6.1 Active Primary Benchmark
- **Date:** 2026-10-23
- **Author:** Quantitative Engineering Team (with Chan, Sinclair, and López de Prado Council)

---

### 1. Files Added & Modified

| File Path | Action | Description |
|---|---|---|
| `specs/requirements/0030-volatility-regime-position-scaling.md` | Added | Gate 1 Requirement Specification & Quantitative Triumvirate Audit |
| `specs/tests/0030-volatility-regime-position-scaling.md` | Added | Gate 2 Frozen Golden Evaluation Specification |
| `tests/test_0030_vol_regime_scaling.py` | Added | Gate 3 Frozen Unit & Integration Test Suite (5 of 5 Passed) |
| `src/engine/dual_sleeve_runner.py` | Modified | Added trailing 20-day benchmark realized volatility calculation, asymmetric volatility regime modulation (`vol_scaler`), updated `run_dual_sleeve_simulation` and `execute_dual_sleeve_benchmark` for Baseline 6.1 |
| `src/execution/daily_scanner.py` | Modified | Added trailing realized volatility computation to `run_daily_conviction_scan`, dynamic position scaling for Tier 1A / Tier 1B, exported volatility regime metadata to `papertrade_status.json` |
| `BASELINE.md` | Modified | Updated active primary benchmark documentation to Baseline 6.1 |
| `data/static/api/v1/*.json` | Modified | Updated production static contracts (`baseline_metrics.json`, `experiments_scorecard.json`, `historical_trades.json`, `equity_curve.json`, `papertrade_status.json`) |
| `data/static/js/preloaded_data.js` | Modified | Updated preloaded JavaScript payload for offline `file:///` inspection |
| `data/static/js/papertrade_preloaded.js` | Modified | Updated paper cockpit preloaded payload |

---

### 2. Quantitative Triumvirate Council Review & Sign-Off

#### Dr. Ernest P. Chan Lens (Statistical Edge & Execution Reality)
- **Frictional Viability:** All 135 trades successfully cleared 0.10% half-spread slippage and the full gamut of Indian statutory taxes (STT, GST, stamp duty, exchange turnover charges, SEBI turnover fees). Net Expectancy sits strong at `+0.373 ATR`.
- **Regime Stationarity:** Trailing 20-day realized volatility is calculated strictly on Day $T$ Close using only past prices with zero future window leakage.
- **Capital Allocation:** The asymmetric scalar ($1.25\times$ Calm, $1.00\times$ Normal, $0.70\times$ Turbulent) expands risk budgets during tranquil trending environments where pullback win rate is highest, while damping exposure during volatility shocks. Single-position caps are strictly enforced ($40\%$ max under Calm, $22.4\%$ under Turbulent).

#### Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Microstructure Alignment:** Continuous inverse-volatility scaling ($\sigma_{target} / \sigma_{realized}$) starves mean-reversion pullbacks of capital immediately after rapid dips when volatility expands. Asymmetric regime modulation preserves capital efficiency while preventing ruin from cascading selloffs.
- **Tail Risk Containment:** During market turbulence ($\sigma_{20} > 22.0\%$), systemic position size is clamped down by $30\%$ ($0.70\times$), keeping maximum drawdown strictly at $4.95\%$ (₹38,753), well within the $5.10\%$ ceiling.
- **Trade Velocity:** Generates 135 trades across 60 months ($2.25$ trades/month), exactly satisfying the target trade velocity range ($2.20$–$3.00$ trades/month).

#### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Zero Information Leakage:** Benchmark realized volatility relies strictly on backward-looking log returns of the benchmark proxy (`window=20`). Day $T+1$ open orders never look ahead into Day $T+1$ volatility.
- **Triple Barrier Path-Dependence:** Both sleeves enforce path-dependent triple barriers (Sleeve A: $+2.50\text{ ATR} / -1.00\text{ ATR} / 6\text{d}$; Sleeve B: $+1.75\text{ ATR} / -0.80\text{ ATR} / 3\text{d}$).
- **Deflated Sharpe Ratio (DSR):** DSR is $1.000$ ($p < 0.001$), rejecting multiple testing snooping.
- **Consistency:** 5 of 5 out-of-sample years are profitable (100% annual consistency).

---

### 3. Empirical Results (Baseline 6.0 vs Baseline 6.1)

| Metric | Target | Baseline 6.0 (Top 65) | Baseline 6.1 (Vol Regime) | Status |
|---|---|---|---|---|
| **Calmar Ratio** | $\ge 2.25$ | $2.17$ | **$2.28$** | **PASSED** |
| **Portfolio CAGR** | $\ge 11.20\%$ | $10.92\%$ | **$11.30\%$** | **PASSED** |
| **Max Drawdown %** | $\le 5.10\%$ | $5.03\%$ | **$4.95\%$** (₹38,753) | **PASSED** |
| **Historical Win Rate** | $\ge 71.5\%$ | $71.2\%$ | **$72.6\%$** (98 wins / 37 losses) | **PASSED** |
| **Trade Velocity** | $2.20$ – $3.00$ / mo | $2.32$ / mo (139 trades) | **$2.25$ / mo (135 trades)** | **PASSED** |
| **Profit Factor** | $\ge 2.85$ | $2.89$ | **$2.99$** | **PASSED** |
| **Net Expectancy** | $\ge +0.35$ ATR | $+0.351$ ATR | **$+0.373$ ATR** | **PASSED** |
| **Deflated Sharpe (DSR)** | $\ge 0.95$ | $1.000$ | **$1.000$** | **PASSED** |
| **OOS Profitable Years** | $5 / 5$ | $5 / 5$ | **$5 / 5$** (100%) | **PASSED** |
| **Sleeve Correlation** | $< 0.35$ | $0.231$ | **$0.219$** | **PASSED** |

---

### 4. Verification & Testing Evidence

1. **Pytest Golden Eval Suite:**
   ```
   tests/test_0030_vol_regime_scaling.py::test_scenario_1_realized_volatility_calculation_and_anti_lookahead PASSED
   tests/test_0030_vol_regime_scaling.py::test_scenario_2_asymmetric_volatility_regime_scaling_invariants PASSED
   tests/test_0030_vol_regime_scaling.py::test_scenario_3_five_year_empirical_simulation_performance_targets PASSED
   tests/test_0030_vol_regime_scaling.py::test_scenario_4_daily_scanner_volatility_regime_ingestion PASSED
   tests/test_0030_vol_regime_scaling.py::test_scenario_5_static_api_contract_and_scorecard_production_invariant PASSED
   5 passed in 15.32s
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
   7 passed in 0.10s
   ```
3. **Live Browser Subagent Verification:**
   - Both `file:///D:/Code/qtrade/data/static/papertrade.html` and `file:///D:/Code/qtrade/data/static/index.html` were loaded and inspected.
   - Clean DOM rendering with zero `NaN`, `undefined`, or `--`.
   - Live Canvas equity curve chart and 135 trade records verified.

---

### 5. Known Ceilings & Future Upgrades
- `# ponytail: ceiling is 3-tier discrete volatility scaler (1.25x / 1.00x / 0.70x), upgrade path is machine-learned regime clustering (HMM / GMM) once trade sample exceeds 250 trades.`
- `# ponytail: zero-cash-sweep invariant strictly preserved at 0.0% uninvested cash yield.`
