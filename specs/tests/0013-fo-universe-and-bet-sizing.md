# Test Spec / Golden Eval: 0013 F&O Universe Expansion & Continuous Bet Sizing Engine
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants

- **Document Version:** 1.0.0
- **Status:** Frozen Pending Approval (Gate 2 Spec)
- **Requirement Mapping:** [`specs/requirements/0013-fo-universe-and-bet-sizing.md`](file:///d:/Code/qtrade/specs/requirements/0013-fo-universe-and-bet-sizing.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: Strict F&O Linkage & Universe Integrity
**Requirement Mapping:** BRD §3.2 & Spec §2 (F&O-Linked Asset Universe Invariant)

- **Given:**
  - The expanded universe definition containing symbols eligible for scanning and backtesting.
- **When:**
  - The universe symbols are validated against exchange derivatives eligibility records.
- **Then:**
  - The universe must contain $\ge 150$ liquid NSE symbols.
  - **Zero non-F&O stocks allowed:** Every symbol in the universe must have active linked Stock Futures (`FUTSTK`).
  - Cash-only equities without derivatives are strictly rejected.

---

### Scenario 2: Pure Uninvested Cash (Zero-Cash-Sweep Compliance)
**Requirement Mapping:** BRD §7 & Spec §2 (Zero-Cash-Sweep Invariant)

- **Given:**
  - The portfolio cash simulation stepping through days with zero open trades (flat periods).
- **When:**
  - Daily portfolio equity and cash balances are evaluated.
- **Then:**
  - On days with zero active positions, daily portfolio return is strictly **`0.0000%`**.
  - Unallocated cash receives **zero external interest, zero overnight fund yield, and zero LiquidBees drift**.
  - Portfolio cash remains exactly constant until an active trading fill or exit occurs.

---

### Scenario 3: Continuous Probability Bet Sizing Transformation ($s = 2\hat{p}$)
**Requirement Mapping:** Spec §4 (López de Prado Continuous Bet Sizing)

- **Given:**
  - Candidate pullback signals with varying meta-model probabilities:
    - Candidate A: $\hat{p} = 0.52$ (Marginal setup).
    - Candidate B: $\hat{p} = 0.75$ (Strong setup).
    - Candidate C: $\hat{p} = 0.90$ (High conviction setup).
  - Portfolio equity = ₹5,00,000, base risk = $1.25\%$, ATR stop = ₹20.00, entry price = ₹500.00.
- **When:**
  - `simulate_portfolio_backtest` computes position allocations using `sizing_mode="continuous_meta"`.
- **Then:**
  - Conviction multiplier $s$ scales monotonically with model probability:
    - Candidate A ($s \approx 1.04$) receives fewer shares than Candidate B ($s \approx 1.50$) and Candidate C ($s \approx 1.80$).
  - Single-stock position cost is strictly capped at $25.0\%$ of portfolio equity (₹1,25,000).
  - Total allocation cost cannot exceed available cash (zero leverage constraint).

---

### Scenario 4: 5-Year Empirical Master Simulation (CAGR > 10%, Max DD <= 2.50%)
**Requirement Mapping:** Spec §7 (Target Empirical Gatekeeper Metrics)

- **Given:**
  - The 5-year empirical market dataset across the expanded NSE F&O universe (Oct 2021 – Sep 2026).
- **When:**
  - The master benchmark simulation executes Baseline 2.1 logic with continuous probability bet sizing and $1.25\%$ base risk.
- **Then:**
  - **Compounded Annual Growth Rate (CAGR):** $\ge 10.0\%$ (scaling active compounding from $1.81\%$).
  - **Max Portfolio Drawdown:** $\le 2.50\%$ (strictly bounded below ₹12,500 on ₹5L capital).
  - **Calmar Ratio:** $\ge 4.00$ (top-tier risk-adjusted efficiency).
  - **Historical Sample Positive Frequency:** $\ge 80.0\%$ (maintaining high win rate).
  - **Profit Factor:** $\ge 3.00$ (gross gains exceed gross losses > 3x).
  - **Net Expectancy ($E_{net}$):** $\ge +0.350 \text{ ATR}$ per trade after full statutory taxes and slippage.
  - **Sample Trade Count ($N$):** $\ge 100$ completed trades over 5 years.
  - **Deflated Sharpe Ratio (DSR):** $\ge 0.5000$ (passing the universal Bailey & López de Prado multiple testing gate).
  - **OOS Profitable Years:** $\ge 4 \text{ of } 5\text{ years}$ (walk-forward consistency).

---

### Scenario 5: Static API Contract & Scorecard Production Invariant
**Requirement Mapping:** SDAD Invariant §5 (Zero-Server Offline Production Artifacts)

- **Given:**
  - Production static data directory `data/static/api/v1/`.
- **When:**
  - Master benchmark suite exports updated static API contracts.
- **Then:**
  - `baseline_metrics.json` reflects the expanded F&O benchmark metrics with non-null fields and CAGR $\ge 10.0\%$.
  - `experiments_scorecard.json` contains non-empty metrics for the new expanded benchmark.
  - `data/static/js/preloaded_data.js` is automatically updated and exceeds 50 KB in size.
