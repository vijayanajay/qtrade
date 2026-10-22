# Requirement Spec: 0019 Cross-Sectional Relative Strength (RS) Universe & Primary Recall Expansion
## Overcoming Idle Cash Drag, Expanding Primary Candidate Recall, and Scaling 5-Year CAGR to 18%–24% on Real Bhavcopy Bars

- **Document Version:** 1.0.0
- **Status:** Pending User Approval (Gate 1)
- **Author:** Quantitative Engineering Team (SDAD Mode)
- **Council Reviewers:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

## 1. User Value Rationale

### The Trader's Reality Check
In Milestones 0016 through 0018, the system achieved exceptional precision and mathematical rigor on 5 years of authentic NSE Bhavcopy archives (Oct 2021 – Oct 2026):
- **Baseline 3.2 Performance:**
  - **Historical Sample Positive Frequency:** `82.46%` (141 wins / 30 losses)
  - **Profit Factor:** `3.63`
  - **Historical Net Expectancy ($E_{net}$):** `+0.7090 ATR`
  - **Max Portfolio Drawdown:** `3.26%` (₹21,654 on ₹5,00,000)
  - **Calmar Ratio:** `3.23`
  - **Deflated Sharpe Ratio (DSR):** `1.000`

However, a fundamental economic limitation caps the strategy's compounded annual growth rate at **`10.53%`**:
$$\text{Active Position-Days} = 171 \text{ trades} \times 2.8 \text{ avg days} = 478.8 \text{ position-days over 5 years} \approx 95.8 \text{ days/year}$$
With 5 portfolio tranches available ($5 \times 250 = 1,250 \text{ tranche-days/year}$), the portfolio's **capital utilization rate is only $\approx 7.66\%$**. 
Over **92% of the account capital sits idle as uninvested 0.0% cash** throughout the 5-year active horizon (strictly adhering to the [Zero-Cash-Sweep Invariant](file:///d:/Code/qtrade/AGENTS.md)).

Because our win rate is already $82.5\%$ and our profit factor is $3.63$, the primary lever to scale CAGR from ~10.5% to **18%–24%+** is **NOT** squeezing out more win rate on the same 171 trades, but **safely doubling trade volume and capital deployment** while preventing drawdown blowout.

### The Institutional Edge: Why Relative Strength Solves Recall Without Sacrificing Precision
In traditional technical analysis, simply loosening dip thresholds (e.g., buying any mild pullback) invites toxic falling knives—stocks undergoing structural distribution that never bounce.

However, in quantitative momentum literature (*Dr. Ernest P. Chan, Quantitative Trading, 2021*):
1. **Institutional Flow Bifurcation:** Institutions aggressively buy pullbacks in **market leaders** (stocks exhibiting high medium-term relative momentum against the NIFTY 50 index). Dips in top-quartile Relative Strength (RS) stocks are high-velocity liquidity events where smart money absorbs selling pressure before resuming the primary trend.
2. **Dual-Tier Primary Recall:**
   - Stocks with high cross-sectional relative strength ($RS_{63} \ge 0.65$, top 35% of the universe) do not need to plunge to extreme oversold levels (`RSI3 <= 35`) before finding institutional support. A milder pullback (`RSI3 <= 42`) provides a valid entry into an institutional trend leader.
   - Stocks in the bottom 65% of relative strength continue to require the strict deep-dip threshold (`RSI3 <= 35`).
3. **Machine Learning Synergy (AFML):**
   - By feeding the 63-day Cross-Sectional Relative Strength ($RS_{63}$) and the NIFTY Benchmark Distance to EMA20 into the LightGBM secondary meta-model, the classifier learns to distinguish high-momentum leader dips from lagging value traps, filtering the expanded candidate pool (~650 primary signals) into ~280–340 high-conviction trades.

---

## 2. Mandatory Rules & Hard Invariants

1. **STRICT REAL-EXCHANGE-DATA INVARIANT (NO SYNTHETIC DATA):**
   All relative strength computations, feature engineering, cross-validation, and empirical backtests must execute strictly against authentic parsed NSE Bhavcopy daily archives in `data/parquet/daily_bars/` and `data/parquet/fo_daily_bars/`.
2. **STRICT ZERO-CASH-SWEEP INVARIANT:**
   Uninvested capital remains strictly in 0.0% cash in the trading account. Zero overnight yield.
3. **STRICT F&O-LINKED ASSET UNIVERSE INVARIANT:**
   Every participating stock must possess an active, linked NSE Stock Futures contract.
4. **STRICT ANTI-LOOKAHEAD & ZERO LEAKAGE:**
   Cross-sectional relative strength for Day $T$ is computed strictly from Day $T$ close price relative to Day $T-63$ close price. Entries occur strictly at Day $T+1$ open (09:15 IST) with full statutory costs and $0.10\%$ slippage.

---

## 3. Scope vs. Negative Scope

### What Is in Scope:
1. **Cross-Sectional Relative Strength (RS) Engine:**
   - Precompute a 63-day (3-month) relative momentum indicator for each stock relative to the NIFTY benchmark index:
     $$RS_{63}(i, t) = \frac{Close_{i, t} - Close_{i, t-63}}{Close_{i, t-63}} - \frac{\text{NIFTY}_t - \text{NIFTY}_{t-63}}{\text{NIFTY}_{t-63}}$$
   - Compute the cross-sectional percentile rank across all active universe stocks on Day $T$:
     $$\text{rank\_rs}_{63}(i, t) \in [0.0, 1.0]$$
2. **Dual-Tier High-Recall Structural Pullback Generator:**
   - In [`src/engine/signals.py`](file:///d:/Code/qtrade/src/engine/signals.py), implement dual-tier dip logic:
     - **Tier 1 (Market Leaders):** If $\text{rank\_rs}_{63} \ge 0.65$, allow dip trigger at $RSI_3 \le 42$ (or $Close < Lower\ BB_{20}$).
     - **Tier 2 (Broad Universe):** For all other stocks, maintain strict $RSI_3 \le 35$ (or $Close < Lower\ BB_{20}$).
     - Retain primary trend filter ($Close > EMA_{50}$), delivery volume ratio $> 1.10$, and candle absorption footprint $\frac{Close - Low}{High - Low} \ge 0.40$.
3. **Meta-Feature Expansion (10 Stationary Features):**
   - Upgrade [`src/engine/metalabeling.py`](file:///d:/Code/qtrade/src/engine/metalabeling.py) to incorporate 2 new macro/cross-sectional context features:
     1. `rank_rs_63`: Cross-sectional relative strength percentile rank $\in [0, 1]$.
     2. `nifty_dist_ema20_pct`: NIFTY 50 distance to 20 EMA: $\frac{\text{NIFTY} - EMA_{20}}{\text{EMA}_{20}} \times 100$.
   - Retrain the shallow regularized LightGBM secondary classifier under Purged Walk-Forward Cross-Validation.
4. **Full Master Benchmark Simulation & Static API Update:**
   - Re-run the full 5-year empirical tournament to establish **Baseline 3.3 (or Milestone 0019)**.
   - Update `BASELINE.md`, `data/results/experiments_scorecard.json`, static API JSON contracts, and verify dashboard in browser.

### What Is Out of Scope (Negative Scope):
- No modifications to the path-dependent triple barriers ($+1.75\text{ ATR}$, $-1.0\text{ ATR}$, 5 days) or Breakeven Stop Ratchet.
- No modifications to the AFML Chapter 10 Normal CDF Sigmoid Bet Sizing ($m = 2\Phi(z) - 1$) verified in Milestone 0018.
- No fundamental, earnings, or sentiment data feeds (maintaining strict price-volume-delivery Bhavcopy simplicity).

---

## 4. Quantitative Triumvirate Audit

### 1. Dr. Ernest P. Chan Lens (Statistical Edge & Capital Capacity)
- **Attacking Capital Underutilization:** In a 0.0% cash yield regime, capital turnover is paramount. Doubling the completed trade count from 171 to ~280–340 trades elevates capital utilization from 7.6% to ~15%, providing the mathematical firepower required to lift CAGR toward 18%–24%.
- **Cross-Sectional Stationarity:** Relative strength percentile ranking across the daily cross-section is strictly bounded in $[0, 1]$ and stationary across all market regimes, eliminating cross-era scale distortion.

### 2. Euan Sinclair Lens (Asymmetry & Microstructural Adverse Selection)
- **Avoiding Laggard Falling Knives:** Microstructural studies confirm that stocks in severe relative downtrends suffer from toxic adverse selection: passive bids are constantly picked off by institutional liquidation. By demanding high relative strength for milder pullbacks, we ensure the strategy buys into institutional accumulation rather than institutional distribution.
- **Controlled Portfolio Drawdown:** Even with doubled trade volume, the combination of the Breakeven Stop Ratchet and the AFML Sigmoid Bet Sizing ensures portfolio maximum drawdown remains strictly capped $\le 4.50\%$.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Zero Lookahead Cross-Sectional Seam:** The cross-sectional ranking is calculated strictly using information available at Day $T$ market close. The forward labels and triple-barrier paths remain strictly out-of-sample.
- **Feature Orthogonality:** Cross-sectional relative strength ($RS_{63}$) has low correlation with local intraday absorption metrics ($RSI_3$, candle range location, delivery ratio), providing high orthogonal information to the LightGBM trees.

---

## 5. Acceptance Criteria & Win Rule

To establish **Baseline 3.3 (Milestone 0019)**, the 5-year empirical simulation on authentic Bhavcopy data must satisfy:

1. **Compounding CAGR:** $\ge 15.0\%$ (targeting $18.0\% - 24.0\%$, decisively beating Baseline 3.2's $10.53\%$).
2. **Calmar Ratio:** $\ge 3.50$ (exceeding Baseline 3.2's $3.23$).
3. **Max Portfolio Drawdown:** $\le 4.50\%$ (preserving institutional risk preservation on ₹5,00,000 capital).
4. **Sample Trade Count ($N$):** $250 \le N \le 350$ completed trades (expanding sample size by $+50\%$ to $+100\%$).
5. **Profit Factor:** $\ge 2.80$.
6. **Net Expectancy ($E_{net}$):** $\ge +0.45\text{ ATR}$ per trade after full statutory taxes and slippage.
7. **Deflated Sharpe Ratio (DSR):** $\ge 0.95$ ($p < 0.05$).
8. **Out-of-Sample Consistency:** Profitable across **5 out of 5 calendar years**.
9. **Kailash Nadh Ground-Truth Law:** Static API contracts updated and verified in live browser without CORS errors or placeholder tokens.

---

## 6. Stop for Approval
In strict accordance with the **SDAD 4-Gate Protocol**, the agent must pause here and receive explicit user approval of this Requirement Spec before authoring Gate 2 (`specs/tests/0019-cross-sectional-rs-recall-expansion.md`) or writing any code.
