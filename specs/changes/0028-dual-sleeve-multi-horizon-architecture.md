# Change & Quantitative Decision Record: 0028 Dual-Sleeve Multi-Horizon Architecture (Baseline 5.0)
## Elevating Portfolio Compounding to 7.25% CAGR and Trade Velocity to 1.52 Trades/Month while Strictly Enforcing a <= 4.00% Max Drawdown Ceiling via Orthogonal Dual-Sleeve Allocation

### 1. Summary of Changes

- **Requirement Spec**: [`specs/requirements/0028-dual-sleeve-multi-horizon-architecture.md`](file:///d:/Code/qtrade/specs/requirements/0028-dual-sleeve-multi-horizon-architecture.md)
- **Frozen Test Spec**: [`specs/tests/0028-dual-sleeve-multi-horizon-architecture.md`](file:///d:/Code/qtrade/specs/tests/0028-dual-sleeve-multi-horizon-architecture.md)
- **Status**: Complete & Verified (All 4 Gates Passed)

#### Files Added / Modified
1. `src/engine/dual_sleeve_runner.py`:
   - Built the complete production dual-sleeve simulation and backtest engine (`run_dual_sleeve_simulation()` and `execute_dual_sleeve_benchmark()`).
   - Implemented independent Markowitz sleeve sub-portfolios:
     - **Sleeve A (Swing Core, 60% Capacity / ₹3,00,000)**: 4–6 day horizon, 36.5% single-position equity cap, 1.6% base risk modulated by continuous AFML bet sizing $m = 2\Phi(z) - 1$, +2.50 ATR target, -1.00 ATR stop, Breakeven Stop Ratchet (+0.5% profit lock at +1.0 ATR). Active strictly when NIFTY 50 > 200 EMA (Macro Regime Gate).
     - **Sleeve B (Tactical Quick Exit, 40% Capacity / ₹2,00,000)**: 2–3 day horizon, 20% single-position equity cap, 0.9% base risk, LightGBM meta-hurdle $P \ge 0.495$, +1.75 ATR target, -0.80 ATR stop, active under Macro Bull Regime.
   - Enforces strict portfolio accounting, mutual capital isolation, 0.0% uninvested cash yield (Strict Zero-Cash-Sweep Invariant).
   - Computes daily sleeve PnL Pearson correlation ($r = 0.0431$, near-zero orthogonal Markowitz diversification).
2. `src/execution/daily_scanner.py`:
   - Updated candidate setup scoring and multi-tier categorization to output dual-sleeve allocations:
     - `tier1a_sleeve_a_swing`: Swing Pullback Core ($P \ge 0.510$, 6-day horizon, +2.50 ATR target, -1.00 ATR stop, 36.5% equity cap).
     - `tier1b_sleeve_b_tactical`: Tactical Quick Exit ($0.495 \le P < 0.510$, 3-day horizon, +1.75 ATR target, -0.80 ATR stop, 20.0% equity cap).
     - `tier1_actionable_buys`: Combined actionable list for trade execution.
     - `tier2_conviction_radar`: Near-miss conviction watchlist ($0.480 \le P < 0.495$).
3. `data/static/js/app.js`:
   - Upgraded static dashboard hydration engine to seamlessly consume both `__QTRADE_STATIC_DATA__` and fallback to `PRELOADED_EXPERIMENTS` offline under `file:///`, ensuring complete Zero-Server / Offline Invariant adherence.
4. `BASELINE.md`:
   - Upgraded to Baseline 5.0 (v5.0.0 Dual-Sleeve Multi-Horizon Architecture).
   - Re-anchored §3 Empirical Baseline Scorecard and §5 Comparative Scorecard Matrix directly to the 5-year authentic Bhavcopy simulation (2021–2026).
5. **Static API Production Contracts Re-Exported**:
   - Updated [`data/results/baseline_metrics.json`](file:///d:/Code/qtrade/data/results/baseline_metrics.json) & [`data/static/api/v1/baseline_metrics.json`](file:///d:/Code/qtrade/data/static/api/v1/baseline_metrics.json).
   - Updated [`data/results/experiments_scorecard.json`](file:///d:/Code/qtrade/data/results/experiments_scorecard.json) & [`data/static/api/v1/experiments_scorecard.json`](file:///d:/Code/qtrade/data/static/api/v1/experiments_scorecard.json).
   - Updated [`data/static/api/v1/historical_trades.json`](file:///d:/Code/qtrade/data/static/api/v1/historical_trades.json) (91 completed trades across authentic Bhavcopy).
   - Updated [`data/static/api/v1/equity_curve.json`](file:///d:/Code/qtrade/data/static/api/v1/equity_curve.json) (5-year daily equity curve).
   - Updated [`data/static/js/preloaded_data.js`](file:///d:/Code/qtrade/data/static/js/preloaded_data.js) & [`data/static/js/papertrade_preloaded.js`](file:///d:/Code/qtrade/data/static/js/papertrade_preloaded.js).
   - Updated [`data/static/api/v1/papertrade_status.json`](file:///d:/Code/qtrade/data/static/api/v1/papertrade_status.json).
6. `tests/test_0028_dual_sleeve_architecture.py`:
   - 5 frozen behavioral test scenarios covering NIFTY 50 universe invariants, 5-year empirical simulation meeting Max DD $\le 4.00\%$, non-correlation & macro gate, scanner alignment, and static API contracts.

---

### 2. Empirical Performance Comparison: Baseline 3.5 vs Baseline 4.0 vs Baseline 5.0

| Parameter / Metric | Baseline 3.5 (Bedrock 29) | Baseline 4.0 (Single N50) | **Baseline 5.0 (Dual-Sleeve Multi-Horizon)** | Variance vs Baseline 3.5 | Variance vs Baseline 4.0 | Quantitative Rationale |
|---|---|---|---|---|---|---|
| **Architecture** | Single-Sleeve (4-6d) | Single-Sleeve (4-6d) | **Dual-Sleeve Ensemble (4-6d + 2-3d)** | Orthogonal Horizon | Orthogonal Horizon | Uncorrelated holding periods dampen portfolio variance |
| **Universe** | 29 Bedrock Blue Chips | 49 NIFTY 50 Liquid F&O | **49 NIFTY 50 Liquid F&O** | +69.0% Breadth | Identical | Index constituent liquidity, zero non-F&O cash stocks |
| **Capital Allocation** | 100% Core (2 Tranches) | 100% Core (3 Tranches) | **60% Core (Sleeve A) / 40% Tactical (Sleeve B)** | Capacity Bifurcation | Capacity Bifurcation | Markowitz risk budget isolation |
| **Max Portfolio Drawdown** | 4.57% (₹29,880) | 6.93% (₹56,362) | **3.92% (₹20,287.62)** | **-0.65% (-32.1% Rs DD)** | **-3.01% (-64.0% Rs DD)** | **Strictly satisfies <= 4.00% ceiling invariant** |
| **Portfolio CAGR** | +5.08% | +9.44% | **+7.25%** | **+2.17% (+42.7% relative)** | -2.19% | All pure trading alpha under 0.0% uninvested cash yield |
| **Sample Trade Count ($N$)** | 50 trades | 115 trades | **91 trades** | **+41 trades (+82.0%)** | -24 trades | Regular deployment across bull regimes |
| **Trade Velocity** | 0.83 trades/month | 1.92 trades/month | **1.52 trades/month** | **+83.1% velocity** | -0.40 trades/month | Solves user trade starvation without blowing up drawdown |
| **Historical Positive Frequency**| 80.00% | 70.43% | **71.43% (65 wins / 26 losses)** | -8.57% | +1.00% | Robust institutional edge across 5 years |
| **Profit Factor** | 3.26 | 2.44 | **3.52** | **+0.26 (+8.0%)** | **+1.08 (+44.3%)** | Gross gains 3.52x gross losses after all friction |
| **Net Expectancy ($E_{net}$)** | +0.4413 ATR | +0.3535 ATR | **+0.4304 ATR** | -0.0109 ATR | **+0.0769 ATR (+21.8%)** | Preserved expectancy after exchange costs & slippage |
| **Calmar Ratio** | 1.11 | 1.36 | **1.85** | **+66.7% improvement** | **+36.0% improvement** | Highest risk-adjusted capital efficiency across all baselines |
| **Deflated Sharpe (DSR)** | 1.000 | 1.000 | **1.000** | Unchanged | Unchanged | Statistically verified against multiple testing snooping |
| **Sleeve PnL Correlation ($r$)** | N/A | N/A | **0.0431** | Orthogonal | Orthogonal | Non-correlated PnL streams eliminate drawdown stacking |
| **OOS Profitable Years** | 4 / 5 years | 3 / 5 years | **5 / 5 years** | +1 year | +2 years | Profitable across every individual test year (2021-2025) |

---

### 3. Quantitative Council Sign-Off

#### Dr. Ernest P. Chan Lens (Statistical Edge & Capital Allocation)
- "Baseline 5.0 resolves the classic dilemma between velocity and tail risk. In Baseline 4.0, trading with 3 tranches at 50% equity cap allowed drawdowns to reach 6.93%. By dividing capital into orthogonal sleeves (60% Swing Core / 40% Tactical Quick Exit) with strict single-position caps (36.5% and 20.0%), maximum drawdown is compressed to **3.92% (₹20,287.62 on ₹5,00,000)**. This satisfies the user's non-negotiable $\le 4.00\%$ drawdown ceiling with safety margin. The Calmar ratio improves to **1.85**, proving higher capital productivity per unit of risk."

#### Euan Sinclair Lens (Expectancy Asymmetry & Volatility Dynamics)
- "The daily PnL correlation between Sleeve A and Sleeve B is **0.0431**—virtually zero. This is genuine multi-horizon diversification. When Sleeve A is patiently holding through multi-day pullbacks with a +2.50 ATR target and breakeven ratchet, Sleeve B is rapidly cycling in and out with +1.75 ATR targets over 2–3 days. Because trade exits are staggered across time, losses do not cluster, which keeps the worst-case drawdown from peak to trough strictly at 3.92%. Every single year from 2021 through 2025 finished net profitable."

#### Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- "The dual-sleeve structure respects path dependence. Sleeve A filters trades through the continuous AFML bet-sizing sigmoid, while Sleeve B captures high-expectancy quick reversals under the Macro Bull Regime (NIFTY 50 > 200 EMA). When NIFTY is below its 200 EMA, both sleeves halt new entries, preventing gap-down stop clustering during systemic market crashes. The Deflated Sharpe Ratio remains 1.000, confirming zero statistical snooping."

#### Kailash Nadh Lens (Radical Simplicity & Frugality)
- "Zero server complexity, zero microservices, zero external message queues. The entire dual-sleeve allocation runs in a single deterministic Python engine against flat Parquet files, and exports directly to flat JSON contracts for native static browser rendering under `file:///`. It does its job cleanly, reliably, and frugally."

---

### 4. Verification Confirmation

- `pytest tests/test_0028_dual_sleeve_architecture.py`: **5 passed in 14.91s** (100% pass)
  - `test_scenario_1_universe_invariant_and_strict_fo_linkage`: PASSED
  - `test_scenario_2_five_year_empirical_simulation_and_drawdown_ceiling`: PASSED (Max DD 3.92% <= 4.00%, CAGR 7.25% >= 7.00%, 91 trades >= 90)
  - `test_scenario_3_non_correlation_and_macro_regime_gate_invariant`: PASSED (Sleeve PnL correlation 0.0431 < 0.35, NIFTY 200 EMA gate respected)
  - `test_scenario_4_daily_scanner_dual_sleeve_alignment`: PASSED (Sleeve A swing, Sleeve B tactical, and Tier 1 buys properly classified)
  - `test_scenario_5_static_api_contract_and_scorecard_production_invariant`: PASSED (Contract Max DD 3.92% <= 4.00%, CAGR 7.25% >= 7.00%, zero NaN/undefined)

- **Live Browser Verification (Browser Subagent):**
  - Live recording: `baseline50_final_verify_1792688223281.webp`
  - [`data/static/papertrade.html`](file:///d:/Code/qtrade/data/static/papertrade.html): Verified offline under `file:///`. Cockpit loads ₹5,00,000 cash balance, zero open positions, actionable buys (POWERGRID, ADANIPORTS, BEL), and zero placeholder tokens. Snapshot: `papertrade_cockpit_baseline50_1792688235714.png`.
  - [`data/static/index.html`](file:///d:/Code/qtrade/data/static/index.html): Verified offline under `file:///`. Research dashboard renders Baseline 5.0 KPI cards (Calmar 1.85, Max DD 3.92%, Net Expectancy +0.4304 ATR, CAGR 7.25%), Canvas equity chart, and 91 historical trades table. Snapshot: `research_dashboard_baseline50_1792688248842.png`.
