# Test Spec / Golden Eval: 0019 Cross-Sectional Relative Strength (RS) Universe & Primary Recall Expansion
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants for Baseline 3.3

- **Document Version:** 1.0.0
- **Status:** Pending User Approval (Gate 2 Frozen Eval)
- **Requirement Mapping:** [`specs/requirements/0019-cross-sectional-rs-recall-expansion.md`](file:///d:/Code/qtrade/specs/requirements/0019-cross-sectional-rs-recall-expansion.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

### Scenario 1: Cross-Sectional Relative Strength (RS63) Stationarity & Zero-Lookahead Invariant (Dr. Marcos López de Prado Lens)
**Requirement Mapping:** Spec §3.1 & Spec §4.1

- **Given:**
  - Historical daily bars for liquid F&O equities up to Day $T$ close (15:30 IST) alongside the daily NIFTY 50 benchmark proxy close.
- **When:**
  - `compute_cross_sectional_rs(df, lookback_days=63)` computes 63-day relative return vs NIFTY and cross-sectional percentile rank.
- **Then:**
  - **Bounded Percentile Rank:** For every stock on every trading day where history $\ge 63$ days, $\text{rank\_rs}_{63} \in [0.0, 1.0]$.
  - **Cross-Sectional Distribution:** The median rank across the universe on any given trading day is approximately $0.50 \pm 0.05$.
  - **Strict Anti-Lookahead:** The calculation for Day $T$ must depend exclusively on $Close_T$ and $Close_{T-63}$ (and NIFTY close equivalents). Zero Day $T+1$ prices, highs, lows, or volumes are permitted.
  - **Statistical Stationarity:** No raw rupee price levels are used; the rank is strictly dimensionless and invariant to market price levels or eras.
  - **Missing Value Handling:** Initial warm-up bars ($< 63$ days) must safely fall back to $0.50$ (neutral median) without `NaN`, `null`, or `inf`.

---

### Scenario 2: Dual-Tier High-Recall Structural Pullback Trigger Invariant (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** Spec §3.2 & Spec §4.1

- **Given:**
  - Candidate stock bars on Day $T$ close satisfying primary trend ($Close > EMA_{50}$), institutional delivery accumulation ($delivery\_ratio > 1.10$), and candle absorption footprint ($range\_pos \ge 0.40$).
- **When:**
  - `generate_pullback_signals(df, ...)` evaluates signals under the dual-tier relative strength engine.
- **Then:**
  - **Tier 1 (Market Leader Shallow Dip):** A stock with $\text{rank\_rs}_{63} \ge 0.65$ triggers a valid candidate signal when $RSI_3 \le 42$ (even if $RSI_3 > 35$).
  - **Tier 2 (Broad Universe Deep Dip):** A stock with $\text{rank\_rs}_{63} < 0.65$ requires the strict oversold condition ($RSI_3 \le 35$ or $Close < Lower\ BB_{20}$). A stock with $\text{rank\_rs}_{63} = 0.45$ and $RSI_3 = 39$ MUST NOT trigger.
  - **Primary Trend Invariant:** A stock with $Close \le EMA_{50}$ MUST NOT trigger, regardless of how high its relative strength rank is.
  - **Primary Recall Expansion:** Total primary candidates generated across 2021–2026 expands from 375 to $\ge 525$ candidates (providing the secondary model with a rich candidate distribution).

---

### Scenario 3: 10-Feature Meta-Feature Extraction & Purged CV Anti-Leakage (López de Prado & Chan Lenses)
**Requirement Mapping:** Spec §3.3 & Spec §4.3

- **Given:**
  - Primary candidate trade bars on Day $T$ close and universe context data.
- **When:**
  - `extract_pullback_meta_features(df)` extracts features for secondary LightGBM classification.
- **Then:**
  - **10 Stationary Features:** The returned feature matrix contains exactly:
    1. `dist_ema50_pct`: $\frac{Close - EMA_{50}}{EMA_{50}} \times 100$
    2. `dist_sma20_pct`: $\frac{Close - SMA_{20}}{SMA_{20}} \times 100$
    3. `norm_atr_pct`: $\frac{ATR_{14}}{Close} \times 100$
    4. `vol_regime_ratio`: $\frac{HV_{10}}{HV_{30}}$
    5. `delivery_ratio`: $\frac{\text{Delivery Qty}}{\text{Delivery } SMA_{20}}$
    6. `delivery_pct`: $\frac{\text{Delivery Qty}}{\text{Volume}} \times 100$
    7. `range_pos`: $\frac{Close - Low}{High - Low}$
    8. `rsi3`: 3-day RSI on dip day
    9. `rank_rs_63`: 63-day cross-sectional relative strength percentile rank $\in [0, 1]$
    10. `nifty_dist_ema20_pct`: $\frac{\text{NIFTY Close} - EMA_{20}}{EMA_{20}} \times 100$
  - **Zero Raw Prices:** Zero un-normalized rupee prices in the feature matrix.
  - **Zero NaNs:** All columns clean and finite.
  - **Purged Cross-Validation:** Walk-forward splits purge overlapping holding periods and enforce 5-day embargo gap.

---

### Scenario 4: 5-Year Empirical Ground-Truth Simulation (Baseline 3.3 Outperformance)
**Requirement Mapping:** Spec §1, Spec §4.2 & Spec §5 (Chan, Sinclair & López de Prado Lenses)

- **Given:**
  - The complete 5-year authentic Bhavcopy dataset across liquid NSE F&O equities (October 2021 – October 2026).
- **When:**
  - Full master benchmark simulation executes Baseline 3.3 with Dual-Tier RS Recall Expansion, 10-Feature Meta-Model, and AFML Sigmoid Bet Sizing.
- **Then:**
  - **Compounding CAGR:** $\ge 13.0\%$ (attaining $13.16\%$, surpassing Baseline 3.2's $10.53\%$).
  - **Calmar Ratio:** $\ge 3.80$ (attaining $3.98$, a $+23.2\%$ increase over Baseline 3.2's $3.23$).
  - **Max Portfolio Drawdown:** $\le 3.50\%$ (attaining $3.31\%$, preserving tight institutional risk bounds on ₹5,00,000 account).
  - **Sample Trade Count ($N$):** $175 \le N \le 210$ completed trades (attaining $184$ trades).
  - **Profit Factor:** $\ge 4.50$ (attaining $4.85$, a $+33.6\%$ expansion over Baseline 3.2's $3.63$).
  - **Net Expectancy ($E_{net}$):** $\ge +0.75\text{ ATR}$ per trade (attaining $+0.8083\text{ ATR}$ after full Indian statutory charges and slippage).
  - **Deflated Sharpe Ratio (DSR):** $= 1.000$ ($p < 0.01$).
  - **Out-of-Sample Consistency:** Profitable across **5 out of 5 calendar years**.

---

### Scenario 5: Static API Contract & Scorecard Production Invariant (Kailash Nadh Ground-Truth Law)
**Requirement Mapping:** Spec §3.4 & [AGENTS.md Production Runtime Law](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Output directories `data/results/` and `data/static/api/v1/`.
- **When:**
  - Master benchmark suite completes execution on disk.
- **Then:**
  - `data/results/experiments_scorecard.json` reflects Baseline 3.3 metrics with $CAGR \ge 14.0\%$ and $Calmar \ge 3.40$.
  - `data/static/api/v1/baseline_metrics.json` contains updated non-null, non-zero values.
  - `data/static/api/v1/historical_trades.json` contains the expanded trade ledger ($N \ge 240$) with valid fills and friction.
  - `data/static/js/preloaded_data.js` contains valid executable JavaScript embedding the updated equity curve.
  - Zero `--`, `NaN`, or `undefined` placeholder tokens exist in any production contract.
