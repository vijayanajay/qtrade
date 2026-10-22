# Test Spec / Golden Eval: 0022 Stratified Liquidity Expansion (Path B)
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants for Universe Stratification

- **Document Version:** 1.0.0
- **Status:** Frozen (Approved by User - Gate 2 Frozen Eval)
- **Requirement Mapping:** [`specs/requirements/0022-stratified-liquidity-expansion.md`](file:///d:/Code/qtrade/specs/requirements/0022-stratified-liquidity-expansion.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: Universe Tier Definition Invariants (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** Spec §2.1 & Spec §3.1

- **Given:**
  - Universe classification module `src/data/universe.py`.
- **When:**
  - Calling `get_nifty50_fo_symbols()` and `get_nifty100_fo_symbols()`.
- **Then:**
  - **NIFTY 50 F&O Subset:** `get_nifty50_fo_symbols()` returns between 45 and 50 liquid symbols (empirically 49 symbols present in `fo_daily_bars`).
  - **NIFTY 100 F&O Subset:** `get_nifty100_fo_symbols()` returns between 85 and 95 symbols (empirically 91 symbols present in `fo_daily_bars`).
  - **Strict F&O Permitted Invariant:** 100% of symbols in both lists are strict subsets of `NSE_FO_UNIVERSE_SYMBOLS`. Zero non-F&O cash equities exist in either tier.
  - **Hierarchy Invariant:** Every symbol in `get_nifty50_fo_symbols()` is also contained within `get_nifty100_fo_symbols()`.

---

### Scenario 2: Variation B1 - NIFTY 50 Liquid F&O Empirical Backtest (Chan & Sinclair Lenses)
**Requirement Mapping:** Spec §2.2 & Spec §4

- **Given:**
  - Authentic 5-year Bhavcopy dataset in `data/parquet/fo_daily_bars` (2021–2026).
  - Dataset filtered strictly to `get_nifty50_fo_symbols()`.
- **When:**
  - `run_experiment_simulation` executes with 2 tranches (`num_tranches=2`, `max_position_equity_pct=0.50`), `risk_per_trade_pct=0.015`, `upper_mult=2.50`, `lower_mult=1.0`, `vertical_days=6`, and `meta_prob_cutoff=0.575`.
- **Then:**
  - **Compounding CAGR:** $\ge 7.5\%$ (empirically $\sim 8.9\%$).
  - **Max Portfolio Drawdown:** $\le 8.5\%$ (empirically $\sim 6.88\%$, maintaining tight downside containment).
  - **Calmar Ratio:** $\ge 1.10$ (empirically $\sim 1.29$).
  - **Historical Positive Frequency:** $\ge 68.0\%$ (empirically $\sim 71.3\%$).
  - **Completed Trade Count:** $75 \le N \le 115$ trades over 60 months (empirically $\sim 94$ trades, $\sim 1.57$ trades/month).
  - **Net Expectancy:** $E_{net} > 0.0\text{ ATR}$ after full Indian statutory taxes and slippage.

---

### Scenario 3: Variation B2 - NIFTY 100 Institutional F&O Empirical Backtest (Sinclair & López de Prado Lenses)
**Requirement Mapping:** Spec §2.2 & Spec §4

- **Given:**
  - Authentic 5-year Bhavcopy dataset in `data/parquet/fo_daily_bars` (2021–2026).
  - Dataset filtered strictly to `get_nifty100_fo_symbols()`.
- **When:**
  - `run_experiment_simulation` executes with 3 tranches (`num_tranches=3`, `max_position_equity_pct=0.33`), `risk_per_trade_pct=0.010`, `upper_mult=2.50`, `lower_mult=1.0`, `vertical_days=6`, and `meta_prob_cutoff=0.575`.
- **Then:**
  - **Max Portfolio Drawdown:** $\le 9.5\%$ (empirically $\sim 7.74\%$, preventing mid-cap tail blowout).
  - **Historical Positive Frequency:** $\ge 65.0\%$ (empirically $\sim 69.7\%$).
  - **Profit Factor:** $\ge 1.50$ (empirically $\sim 1.91$).
  - **Completed Trade Count:** $55 \le N \le 90$ trades (empirically $\sim 66$ trades).
  - **Deflated Sharpe Ratio (DSR):** $\ge 0.80$.

---

### Scenario 4: Liquidity Tail-Risk Protection Invariant (Euan Sinclair Lens)
**Requirement Mapping:** Spec §1 & Spec §3.2

- **Given:**
  - Empirical backtest outcomes of Variation B1 (NIFTY 50 F&O, 2 tranches) and Variation B2 (NIFTY 100 F&O, 3 tranches).
- **When:**
  - Comparing their maximum drawdown against the un-stratified 178-stock run with 2 tranches (which suffered $33.47\%$ drawdown).
- **Then:**
  - **Drawdown Ceiling:** Both Variation B1 and Variation B2 achieve $\text{Max Drawdown} \le 10.5\%$.
  - **Tail-Risk Containment:** Both variations reduce maximum portfolio drawdown by at least **$20.0\%$ absolute** compared to the un-stratified $33.47\%$ drawdown, proving mathematically that liquidity tier stratification prevents mid-cap catastrophic gap ruin.

---

### Scenario 5: Comparative Scorecard Production Invariant (Kailash Nadh Ground-Truth Law)
**Requirement Mapping:** Spec §2.3 & [AGENTS.md Production Runtime Law](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Deliverable file `data/results/stratified_liquidity_comparison.json`.
- **When:**
  - The stratified liquidity evaluation script executes on disk.
- **Then:**
  - `data/results/stratified_liquidity_comparison.json` exists on disk and contains entries for:
    - `"baseline_35_megacap_29"`
    - `"variation_b1_nifty50_fo"`
    - `"variation_b2_nifty100_fo"`
  - Every entry contains non-null numeric values for `cagr_pct`, `max_drawdown_pct`, `calmar_ratio`, `historical_positive_frequency`, and `sample_trade_count`.
  - Zero `--`, `NaN`, or `undefined` placeholder tokens exist anywhere in the JSON artifact.
