# Test Spec / Golden Eval: 0021 Asymmetric Synergy Engine & Tranche Concentration
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants for Baseline 3.5

- **Document Version:** 1.0.0
- **Status:** Frozen (Approved by User - Gate 2 Frozen Eval)
- **Requirement Mapping:** [`specs/requirements/0021-asymmetric-synergy-baseline35.md`](file:///d:/Code/qtrade/specs/requirements/0021-asymmetric-synergy-baseline35.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: 2-Tranche Capital Concentration & 50.0% Position Cap Invariant (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** Spec §2.1 & Spec §3.1

- **Given:**
  - Capital allocation engine `simulate_portfolio_backtest` initialized with `initial_capital = 500000.0`, `num_tranches = 2`, `max_position_equity_pct = 0.50`, and `risk_per_trade_pct = 0.015`.
  - Candidate signals sorted by predicted meta-probability `meta_prob` descending.
- **When:**
  - `simulate_portfolio_backtest` allocates capital under `sizing_mode = "continuous_meta"`.
- **Then:**
  - **Tranche Concurrency Bound:** No more than 2 active positions are allocated simultaneously.
  - **Single Position Equity Cap:** For any allocated position, invested amount $\text{shares} \times \text{buy\_fill\_price} \le \text{equity} \times 0.50$ (e.g. $\le \text{Rs. } 250,000$ on ₹500,000 equity).
  - **Cash Non-Negativity:** Position size is bounded by available cash: $\text{shares} \le \lfloor \text{cash} / \text{buy\_fill\_price} \rfloor$. Cash balance never turns negative.
  - **Continuous Sigmoid Sizing:** The risk budget scales continuously via the AFML Chapter 10 scalar $m = 2\Phi(z) - 1$, allocating larger share sizes to higher conviction setups ($\hat{P} \ge 0.70$) than lower conviction setups ($\hat{P} \le 0.55$).

---

### Scenario 2: Conviction Filtering & Target Trade Velocity Invariant (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** Spec §2.2 & Spec §3.3

- **Given:**
  - The trained 10-feature LightGBM secondary classifier evaluated on pullback candidate signals.
- **When:**
  - The probability decision cutoff is maintained at `meta_prob_cutoff = 0.575` on 2-tranche candidate allocations.
- **Then:**
  - **Conviction Cutoff Enforcement:** Candidate setups with predicted $\hat{P}(y=1) < 0.575$ are rejected.
  - **Target Trade Velocity:** Total completed trades across the 5-year simulation (60 months) is between 120 and 145 trades, achieving the user's targeted monthly velocity of $2.2 \pm 0.25$ trades/month (empirically ~2.17 trades/month).
  - **Out-of-Sample Positive Frequency:** The observed historical positive frequency (gross win rate) is $\ge 84.0\%$ (empirically $\sim 86.9\%$).

---

### Scenario 3: Asymmetric Target Barrier ($R^+ = 2.50\text{ ATR}$), 6-Day Horizon & Breakeven Ratchet Invariant (Euan Sinclair Lens)
**Requirement Mapping:** Spec §2.2 & Spec §3.2

- **Given:**
  - Active positions managed under the Triple Barrier Method with `upper_mult = 2.50`, `lower_mult = 1.00`, and `vertical_days = 6`.
- **When:**
  - Evaluating trade lifecycle outcomes against authentic daily bars:
- **Then:**
  - **Upper Target Touch:** If daily high $\ge \text{Entry} + 2.50 \times \text{ATR}_{14}$, position exits at the upper barrier (less 0.10% slippage) with outcome label $+1$.
  - **Breakeven Stop Ratchet:** If daily high reaches $\text{Entry} + 1.00 \times \text{ATR}_{14}$ on Day $T+1$, the lower stop is ratcheted to $\text{Entry} \times 1.0050$. If price pulls back subsequently, exit occurs at the ratcheted floor with outcome label $+1$, locking in a modest gain and preventing a loss.
  - **Lower Barrier Touch:** If daily low $\le \text{Entry} - 1.00 \times \text{ATR}_{14}$ prior to triggering the ratchet, exit occurs at the lower barrier (less 0.10% slippage) with outcome label $-1$.
  - **Vertical Time Horizon Exit:** If neither barrier is touched by Day $T+6$, exit occurs at the Day $T+6$ market close.

---

### Scenario 4: 5-Year Empirical Ground-Truth Simulation (Baseline 3.5 Outperformance)
**Requirement Mapping:** Spec §1, Spec §3 & Spec §4 (Chan, Sinclair & López de Prado Lenses)

- **Given:**
  - The complete 5-year authentic Bhavcopy dataset across liquid NSE equities (October 2021 – October 2026).
- **When:**
  - Full master benchmark simulation executes Baseline 3.5 with 2 Tranches (50% Cap), `risk_per_trade_pct = 0.015`, `meta_prob_cutoff = 0.575`, `upper_mult = 2.50`, and `vertical_days = 6`.
- **Then:**
  - **Compounding CAGR:** $\ge 38.0\%$ (attaining $\sim 41.56\%$, a massive $+17.3\%$ absolute / $+71.3\%$ relative expansion over Baseline 3.4).
  - **Max Portfolio Drawdown:** $\le 7.00\%$ (attaining $\sim 5.78\%$, staying far below the 12.0% institutional ceiling).
  - **Calmar Ratio:** $\ge 6.00$ (attaining $\sim 7.19$, outperforming Baseline 3.4's $4.46$).
  - **Sample Trade Count ($N$):** $120 \le N \le 145$ completed trades (attaining $130$ trades, $\sim 2.17$ trades/month).
  - **Gross Win Rate:** $\ge 84.0\%$ (attaining $\sim 86.9\%$).
  - **Profit Factor:** $\ge 5.00$ (empirically $> 6.50$).
  - **Net Expectancy ($E_{net}$):** $\ge +1.10\text{ ATR}$ per trade (attaining $\sim +1.195\text{ ATR}$).
  - **Annualized Sharpe Ratio:** $\ge 2.85$ (attaining $\sim 3.00$).
  - **Deflated Sharpe Ratio (DSR):** $= 1.000$ ($p < 0.01$).
  - **Out-of-Sample Consistency:** Profitable across **5 out of 5 calendar years** (100% annual consistency).

---

### Scenario 5: Static API Contract & Scorecard Production Invariant (Kailash Nadh Ground-Truth Law)
**Requirement Mapping:** Spec §2.3 & [AGENTS.md Production Runtime Law](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Output directories `data/results/` and `data/static/api/v1/`.
- **When:**
  - Master benchmark suite completes execution on disk.
- **Then:**
  - `data/results/experiments_scorecard.json` reflects Baseline 3.5 metrics with $CAGR \ge 38.0\%$ and $Calmar \ge 6.00$.
  - `data/static/api/v1/baseline_metrics.json` contains updated non-null metrics with $CAGR \ge 38.0\%$.
  - `data/static/api/v1/historical_trades.json` contains the 120 to 145 trade ledger with non-empty friction and fill data.
  - `data/static/api/v1/equity_curve.json` and `data/static/js/preloaded_data.js` contain the updated equity trajectory.
  - Zero `--`, `NaN`, or `undefined` placeholder tokens exist in any production contract.
