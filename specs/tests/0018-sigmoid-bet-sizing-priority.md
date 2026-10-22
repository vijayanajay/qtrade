# Test Spec / Golden Eval: 0018 AFML Chapter 10 Sigmoid Bet Sizing & Meta-Probability Candidate Priority
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants for Baseline 3.2

- **Document Version:** 1.0.0
- **Status:** Pending User Approval (Gate 2 Frozen Eval)
- **Requirement Mapping:** [`specs/requirements/0018-sigmoid-bet-sizing-priority.md`](file:///d:/Code/qtrade/specs/requirements/0018-sigmoid-bet-sizing-priority.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: AFML Normal CDF Sigmoid Bet Sizing Mathematical Invariants (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** Spec §3.2 & Spec §4.1

- **Given:**
  - The standard normal CDF sigmoid sizing function `compute_afml_bet_size(meta_prob)` evaluated over probability range $p \in [0.0, 1.0]$.
- **When:**
  - Evaluated across boundary conditions and representative probabilities ($p \in \{0.40, 0.50, 0.55, 0.70, 0.85, 0.95\}$).
- **Then:**
  - **Null Hypothesis Baseline:** When $p = 0.50$, test statistic $z = 0.0$ and sizing multiplier $m = 2\Phi(0) - 1 = 0.0$ (zero risk expansion).
  - **Boundary Invariance:** For all $p \le 0.50$, $m = 0.0$. For all $p \ge 1.0$, $m \le 1.0$.
  - **Strict Monotonicity:** For any $0.50 < p_1 < p_2 < 1.0$, $0.0 < m(p_1) < m(p_2) \le 1.0$.
  - **Marginal Suppression (S-Curve Flat Zone):** At $p = 0.55$, $m < 0.15$ (heavily compressing allocation on marginal edge).
  - **Conviction Acceleration (S-Curve Steep Zone):** At $p = 0.85$, $m \ge 0.65$ (exact analytical value $m = 0.6730$, accelerating allocation toward full conviction).
  - **Mathematical Bounds:** Output $m$ must strictly satisfy $0.0 \le m \le 1.0$ without numerical overflow, `NaN`, or divide-by-zero errors at $p \in \{0.0, 1.0\}$.

---

### Scenario 2: Candidate Priority Queue Allocation Invariant (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** Spec §3.1 & Spec §4.2

- **Given:**
  - A candidate signals DataFrame on Day $T$ where candidate count (e.g., 5) exceeds available portfolio tranches (e.g., 2).
  - Candidate signals contain both `meta_prob` and `delivery_ratio` with conflicting ranks:
    - *Candidate A:* `delivery_ratio = 4.50`, `meta_prob = 0.58`
    - *Candidate B:* `delivery_ratio = 1.25`, `meta_prob = 0.88`
    - *Candidate C:* `delivery_ratio = 3.20`, `meta_prob = 0.62`
    - *Candidate D:* `delivery_ratio = 1.15`, `meta_prob = 0.82`
    - *Candidate E:* `delivery_ratio = 2.10`, `meta_prob = 0.55`
- **When:**
  - `simulate_portfolio_backtest(...)` runs with `sizing_mode="continuous_meta"` and `num_tranches=2`.
- **Then:**
  - **Expected Edge Priority:** The allocated positions MUST be Candidate B (`meta_prob = 0.88`) and Candidate D (`meta_prob = 0.82`).
  - Candidate A (`delivery_ratio = 4.50`) MUST be rejected despite having the highest delivery volume.
  - **Legacy Fallback:** If `candidate_signals` does not contain `meta_prob`, the allocator strictly preserves legacy `delivery_ratio` descending priority.

---

### Scenario 3: Frictional Realism, Exposure Caps & Zero-Leverage Invariants (Chan & Sinclair Lenses)
**Requirement Mapping:** Spec §3.2, Spec §4.2 & Spec §4.3

- **Given:**
  - Portfolio initial equity of ₹5,00,000, 5 total tranches, `max_position_equity_pct = 0.20` (20% cap), and a high-conviction candidate with $p = 0.95$.
- **When:**
  - The portfolio allocator sizes and executes the position.
- **Then:**
  - **Single-Position Exposure Cap:** Invested capital ($\text{shares} \times \text{buy\_fill\_price}$) MUST NOT exceed $20\%$ of current portfolio equity (₹1,00,000).
  - **Cash Capacity:** Total position cost must not exceed available account cash.
  - **Zero Leverage:** The strategy never borrows; leverage ratio remains $\le 1.0$.
  - **Integer Shares:** Allocated share count is strictly an integer $\ge 1$.

---

### Scenario 4: 5-Year Empirical Ground-Truth Baseline 3.2 Simulation (Real Bhavcopy Data)
**Requirement Mapping:** Spec §1, Spec §2 & Spec §5

- **Given:**
  - The complete 5-year authentic Bhavcopy dataset (`data/parquet/fo_daily_bars/`) with 215,495 daily bars across 178 liquid NSE F&O stocks (October 2021 – October 2026).
- **When:**
  - Full master benchmark simulation executes Baseline 3.2 with Sigmoid Bet Sizing and Meta-Probability Candidate Priority.
- **Then:**
  - **Calmar Ratio:** $\ge 3.21$ (meeting or exceeding Baseline 3.1).
  - **Max Portfolio Drawdown:** $\le 3.50\%$ (preserving tight drawdown bounds on ₹5L account).
  - **Net Expectancy ($E_{net}$):** $\ge +0.70\text{ ATR}$ per trade (retaining strongly positive statistical edge after all Indian statutory taxes & slippage).
  - **Profit Factor:** $\ge 3.60$.
  - **Historical Positive Frequency:** $\ge 80.0\%$.
  - **Sample Trade Count ($N$):** $140 \le N \le 200$ completed trades.
  - **Deflated Sharpe Ratio (DSR):** $= 1.000$ ($p < 0.01$).
  - **Out-of-Sample Consistency:** Profitable across **5 out of 5 calendar years**.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant (Kailash Nadh Ground-Truth Law)
**Requirement Mapping:** Spec §3.4 & [AGENTS.md Production Runtime Law](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Output directories `data/results/` and `data/static/api/v1/`.
- **When:**
  - `execute_full_benchmark_suite()` completes execution on disk.
- **Then:**
  - `data/results/experiments_scorecard.json` reflects Baseline 3.2 metrics with Calmar $\ge 3.21$ and Max DD $\le 3.50\%$.
  - `data/static/api/v1/baseline_metrics.json` contains non-null, non-zero values.
  - `data/static/api/v1/historical_trades.json` contains the completed trades with valid fills and friction.
  - `data/static/js/preloaded_data.js` contains valid executable JavaScript embedding the updated equity curve.
  - Zero `--`, `NaN`, or `undefined` placeholder tokens exist in any production contract.
