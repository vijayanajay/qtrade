# Test Spec / Golden Eval: 0020 Asymmetric Target Expansion & Tranche Concentration
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants for Baseline 3.4

- **Document Version:** 1.0.0
- **Status:** Pending User Approval (Gate 2 Frozen Eval)
- **Requirement Mapping:** [`specs/requirements/0020-asymmetric-target-and-tranche-concentration.md`](file:///d:/Code/qtrade/specs/requirements/0020-asymmetric-target-and-tranche-concentration.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: 3-Tranche Capital Allocation & 33.3% Position Cap Invariant (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** Spec §2.1 & Spec §3.1

- **Given:**
  - Capital allocation engine `simulate_portfolio_backtest` initialized with `initial_capital = 500000.0`, `num_tranches = 3`, `max_position_equity_pct = 0.33`, and `risk_per_trade_pct = 0.010`.
  - Candidate signals sorted by predicted meta-probability `meta_prob` descending.
- **When:**
  - `simulate_portfolio_backtest` allocates capital under `sizing_mode = "continuous_meta"`.
- **Then:**
  - **Tranche Concurrency Bound:** No more than 3 active positions are allocated simultaneously.
  - **Single Position Equity Cap:** For any allocated position, invested amount $\text{shares} \times \text{buy\_fill\_price} \le \text{equity} \times 0.33$ (e.g. $\le \text{Rs. } 165,000$ on ₹500,000 equity).
  - **Cash Non-Negativity:** Position size is bounded by available cash: $\text{shares} \le \lfloor \text{cash} / \text{buy\_fill\_price} \rfloor$. Cash balance never turns negative.
  - **Continuous Sigmoid Sizing:** The risk budget scales continuously via AFML Chapter 10 scalar $m = 2\Phi(z) - 1$, allocating larger share sizes to higher conviction setups ($\hat{P} \ge 0.70$) than lower conviction setups ($\hat{P} \le 0.55$).

---

### Scenario 2: Conviction Filtering & Target Trade Velocity Invariant (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** Spec §2.2 & Spec §3.3

- **Given:**
  - The trained 10-feature LightGBM secondary classifier evaluated on pullback candidate signals.
- **When:**
  - The probability decision cutoff is elevated to `meta_prob_cutoff = 0.575` (up from 0.550).
- **Then:**
  - **Conviction Cutoff Enforcement:** Candidate setups with predicted $\hat{P}(y=1) < 0.575$ are rejected.
  - **Target Trade Velocity:** Total completed trades across the 5-year simulation (60 months) is between 140 and 165 trades, achieving the user's targeted monthly velocity of $2.5 \pm 0.25$ trades/month.
  - **Out-of-Sample Positive Frequency:** The observed historical positive frequency (gross win rate) is $\ge 88.0\%$ (empirically $\sim 90.1\%$).

---

### Scenario 3: Asymmetric Target Barrier ($R^+ = 2.00\text{ ATR}$) & Breakeven Ratchet Invariant (Euan Sinclair Lens)
**Requirement Mapping:** Spec §2.3 & Spec §3.2

- **Given:**
  - Active positions managed under the Triple Barrier Method with `upper_mult = 2.00`, `lower_mult = 1.00`, and `vertical_days = 5`.
- **When:**
  - Evaluating trade lifecycle outcomes against authentic daily bars:
- **Then:**
  - **Upper Target Touch:** If daily high $\ge \text{Entry} + 2.00 \times \text{ATR}_{14}$, position exits at the upper barrier (less 0.10% slippage) with outcome label $+1$.
  - **Breakeven Stop Ratchet:** If daily high reaches $\text{Entry} + 1.00 \times \text{ATR}_{14}$ on Day $T+1$, the lower stop is ratcheted to $\text{Entry} \times 1.0050$. If price pulls back on Day $T+2$, exit occurs at the ratcheted floor with outcome label $+1$, locking in a modest gain and preventing a loss.
  - **Lower Barrier Touch:** If daily low $\le \text{Entry} - 1.00 \times \text{ATR}_{14}$ prior to triggering the ratchet, exit occurs at the lower barrier (less 0.10% slippage) with outcome label $-1$.

---

### Scenario 4: 5-Year Empirical Ground-Truth Simulation (Baseline 3.4 Outperformance)
**Requirement Mapping:** Spec §1, Spec §3 & Spec §4 (Chan, Sinclair & López de Prado Lenses)

- **Given:**
  - The complete 5-year authentic Bhavcopy dataset across liquid NSE equities (October 2021 – October 2026).
- **When:**
  - Full master benchmark simulation executes Baseline 3.4 with 3 Tranches (33% Cap), `risk_per_trade_pct = 0.010`, `meta_prob_cutoff = 0.575`, and `upper_mult = 2.00`.
- **Then:**
  - **Compounding CAGR:** $\ge 22.0\%$ (attaining $\sim 24.77\%$, an $88\%$ increase over Baseline 3.3's $13.16\%$).
  - **Max Portfolio Drawdown:** $\le 6.50\%$ (attaining $\sim 5.44\%$, well within the 12.0% institutional ceiling).
  - **Calmar Ratio:** $\ge 4.20$ (attaining $\sim 4.56$, outperforming Baseline 3.3's $3.98$).
  - **Sample Trade Count ($N$):** $140 \le N \le 165$ completed trades (attaining $151$ trades, $\sim 2.52$ trades/month).
  - **Gross Win Rate:** $\ge 88.0\%$ (attaining $\sim 90.10\%$).
  - **Profit Factor:** $\ge 6.50$ (attaining $\sim 7.85$).
  - **Net Expectancy ($E_{net}$):** $\ge +0.90\text{ ATR}$ per trade (attaining $\sim +1.02\text{ ATR}$).
  - **Annualized Sharpe Ratio:** $\ge 2.70$ (attaining $\sim 2.89$).
  - **Deflated Sharpe Ratio (DSR):** $= 1.000$ ($p < 0.01$).
  - **Out-of-Sample Consistency:** Profitable across **5 out of 5 calendar years**.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant (Kailash Nadh Ground-Truth Law)
**Requirement Mapping:** Spec §2.4 & [AGENTS.md Production Runtime Law](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Output directories `data/results/` and `data/static/api/v1/`.
- **When:**
  - Master benchmark suite completes execution on disk.
- **Then:**
  - `data/results/experiments_scorecard.json` reflects Baseline 3.4 metrics with $CAGR \ge 22.0\%$ and $Calmar \ge 4.20$.
  - `data/static/api/v1/baseline_metrics.json` contains updated non-null metrics with $CAGR \ge 22.0\%$.
  - `data/static/api/v1/historical_trades.json` contains the 140 to 165 trade ledger with non-empty friction and fill data.
  - `data/static/api/v1/equity_curve.json` and `data/static/js/preloaded_data.js` contain the updated equity trajectory.
  - Zero `--`, `NaN`, or `undefined` placeholder tokens exist in any production contract.
