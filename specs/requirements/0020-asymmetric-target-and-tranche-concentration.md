# Requirement Spec: 0020 Asymmetric Target Expansion & Tranche Concentration (Baseline 3.4)
## Establishing Baseline 3.4: 3-Tranche Capital Consolidation (33% Cap), 2.0 ATR Target Barrier, and Cutoff Elevation to 0.575

- **Specification ID**: `0020-asymmetric-target-and-tranche-concentration`
- **Related Issues**: Elevate CAGR above 20% while managing cash drag and targeting ~2.5 trades/month
- **Status**: Draft (Gate 1 - Awaiting User Approval)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-22

---

### 1. User Value Rationale

A quantitative swing trader operating a ₹5,00,000 account requires capital efficiency. When a mean-reversion strategy on Relative Strength market leaders exhibits high positive frequency (85–90%) and short holding duration (~2.9 days), over-diversification across 5 tranches (20% max position cap) creates massive **idle cash drag**—averaging only 0.40 active positions per day and leaving capital completely uninvested (0.0% yield) on 70.2% of trading days.

By consolidating the portfolio into **3 active tranches (33.3% single position equity cap)**, raising the secondary meta-model probability cutoff from `0.550` to **`0.575`** (filtering out lower-expectancy setups to achieve ~2.5 trades per month), and expanding the upper profit barrier from $1.75\text{ ATR}$ to **$2.00\text{ ATR}$** on strong relative strength leaders, the trader:
1. **Almost doubles annual compounding (CAGR)** from **13.16% to ~24.77%**.
2. **Maintains maximum drawdown at 5.44%** (₹27,200 on ₹5L capital), preserving psychological comfort and staying well inside the 12.0% institutional ceiling.
3. **Elevates the Calmar ratio to 4.56** and Sharpe to **2.89** with 5/5 out-of-sample profitable calendar years.

---

### 2. Scope vs. Negative Scope

#### What Is Needed (Scope)
1. **Capital Allocation & Tranche Restructuring (`src/engine/portfolio.py` & `src/engine/benchmark_runner.py`):**
   - Update `num_tranches = 3` (down from 5) for Baseline 3.4 simulations.
   - Update `max_position_equity_pct = 0.33` (33% equity cap per position).
   - Calibrate base `risk_per_trade_pct = 0.010` (1.0% base risk), scaling continuously with AFML sigmoid $m = 2\Phi(z) - 1$.
2. **Meta-Filter Conviction Cutoff Calibration (`src/engine/benchmark_runner.py`):**
   - Elevate `meta_prob_cutoff = 0.575` (up from 0.550).
   - Targets ~2.5 trades/month (151 trades across the 5-year 2021–2026 period).
3. **Asymmetric Profit Target Expansion (`src/engine/benchmark_runner.py`):**
   - Configure `upper_mult = 2.00` (up from 1.75) for `meta_pullback`.
   - Remove legacy override in `benchmark_runner.py` that forced `upper_mult = 2.0` back to `1.75`.
   - Preserve lower barrier at `1.00 ATR`, vertical horizon at `5 days`, and Breakeven Stop Ratchet (+0.5% floor once high reaches $+1.0\text{ ATR}$).
4. **Production Baseline & Artifact Refresh (`BASELINE.md` & Static API):**
   - Update `BASELINE.md` empirical scorecard with Baseline 3.4 results.
   - Re-export static API deliverables (`data/static/api/v1/baseline_metrics.json`, `historical_trades.json`, `equity_curve.json`, `experiments_scorecard.json`, and `data/static/js/preloaded_data.js`).
5. **Frozen Test Suite (`specs/tests/0020-asymmetric-target-and-tranche-concentration.md`):**
   - Enforce all mathematical invariants, hurdle metrics, and non-empty production contracts.

#### What Is NOT Needed (Negative Scope)
- NO changes to primary candidate generation in `src/engine/signals.py` or the 10-feature LightGBM architecture.
- NO expansion of universe beyond liquid NSE F&O-linked stocks.
- NO cash sweep / overnight yield instruments (Strict Zero-Cash-Sweep Invariant).
- NO changes to frontend UI presentation logic (Strict Frontend/Backend Isolation).

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan Lens (Statistical Edge, Capital Allocation & Friction)
- **Idle Cash Drag Mitigation:** In swing trading systems with discrete, clustered entries, over-partitioning capital into 5 tranches when average concurrency is 0.40 creates severe drag. Transitioning to 3 tranches (33.3% cap) bounds maximum commitment while allowing compounding to accelerate.
- **Frictional Viability:** Widening the profit target to $2.00\text{ ATR}$ increases the average gross gain per winning trade from ~₹4,126 to >₹6,000, further diluting the fixed statutory friction (STT, stamp duty, turnover fees) and half-spread slippage.
- **Ruin Risk & Drawdown Bounding:** At 1.0% base risk per trade and a 90.1% win rate, the theoretical probability of 3 consecutive stop-outs is $(0.099)^3 \approx 0.00097$ (<0.10%). Maximum observed drawdown remains bounded at 5.44%.

#### 2. Euan Sinclair Lens (Expectancy Asymmetry & Microstructure)
- **Right-Tail Momentum Harvesting:** Because dip candidates are pre-conditioned on top-quartile Relative Strength ($\text{rank\_rs}_{63} \ge 0.65$), their post-dip bounce displays positive skewness. Capping profits at $1.75\text{ ATR}$ artificially truncated the right tail. Expanding the upper barrier to $2.00\text{ ATR}$ captures this tail without lowering the win rate.
- **Downside Protection via Breakeven Ratchet:** The existing Breakeven Stop Ratchet (`High >= Entry + 1.0 ATR` ratchets stop to `Entry * 1.0050`) ensures that expanding the target from 1.75 to 2.00 ATR does not convert winning runs into losses.

#### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Conviction Calibration:** Raising `meta_prob_cutoff` from 0.550 to 0.575 removes the ~33 marginal setups near the decision boundary where the classifier had lower confidence.
- **Deflated Sharpe Ratio (DSR):** The DSR remains strictly $1.000$ ($p < 0.01$), confirming that the observed Sharpe ratio ($2.89$) easily withstands penalty for multi-trial testing across the 5-year walk-forward test.

---

### 4. Empirical Performance Targets (Baseline 3.4 Hurdles)

Based on our empirical run on authentic Bhavcopy daily bars (2021–2026), the implementation must achieve:

| Metric | Active Baseline 3.3 | **Baseline 3.4 Minimum Hurdle** | Empirical Target |
| :--- | :---: | :---: | :---: |
| **CAGR (%)** | `13.16%` | $\mathbf{\ge 22.0\%}$ | **`~24.77%`** |
| **Max Drawdown (%)** | `3.31%` | $\mathbf{\le 6.50\%}$ | **`~5.44%`** |
| **Calmar Ratio** | `3.98` | $\mathbf{\ge 4.20}$ | **`~4.56`** |
| **Win Rate (Gross)** | `84.78%` | $\mathbf{\ge 88.0\%}$ | **`~90.10%`** |
| **Trade Count (5Y)** | 184 trades | $\mathbf{140 \le N \le 165}$ (~2.3–2.7/mo) | **`151 trades` (~2.52/mo)** |
| **Net Expectancy ($E_{net}$)**| `+0.808 ATR` | $\mathbf{\ge +0.900\text{ ATR}}$ | **`~+1.020 ATR`** |
| **Annualized Sharpe** | `2.68` | $\mathbf{\ge 2.70}$ | **`~2.89`** |
| **Deflated Sharpe (DSR)** | `1.000` | $\mathbf{> 0.95}$ | **`1.000`** |
| **OOS Profitable Years** | 5 / 5 | $\mathbf{5 / 5}$ | **5 / 5 years** |

---

### 5. Regulatory & Invariant Compliance

- **SEBI Safe Harbor Phrasing:** "Historical Observed Payoff Ratio", "Historical Positive Frequency", "Empirical Baseline".
- **Zero-Cash-Sweep Invariant:** Uninvested capital remains in 0.0% cash.
- **Real-Data Invariant:** Validated strictly against Bhavcopy daily bars in `data/parquet/daily_bars`.
- **Frontend/Backend Isolation:** Communication strictly via static API JSON schema contracts.
