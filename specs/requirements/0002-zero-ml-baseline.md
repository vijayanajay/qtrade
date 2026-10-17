# Gate 1 Requirement Spec: 0002-zero-ml-baseline

## Title
Milestone 2: The Reality-Proof Backtest Engine & Zero-ML Baseline (5 Years: Oct 2021 – Sept 2026)

---

## User Value Rationale
For a quantitative swing trader operating a ₹5,00,000 account, algorithmic backtests are notorious for presenting paper profits that disintegrate in live trading. In Indian equity markets, retail traders suffer from four deadly backtesting illusions:
1. **The Instant-Fill Illusion:** Assuming orders can be executed at the exact closing price where the signal was generated, ignoring the fact that Bhavcopy is only finalized at 15:30 IST and orders cannot be filled until the next morning at 09:15 IST.
2. **The Friction Blind Spot:** Ignoring the comprehensive Indian statutory taxation stack (Securities Transaction Tax [STT], Exchange Turnover Charges, GST, Stamp Duty, and SEBI turnover fees) alongside bid-ask crossing and market impact.
3. **The Stop-Loss Fill Illusion:** Assuming a stop loss is filled cleanly at the exact barrier level when a stock opens with a -2% or -3% overnight adverse gap, ignoring the catastrophic gap-down slippage.
4. **The Intraday Ambiguity Illusion:** Assuming a winning take-profit barrier was hit first on days when both upper and lower barrier price levels fall within the daily High-Low candle range.

Milestone 2 delivers a **Reality-Proof Backtest Engine** and executes the **Zero-ML Baseline Benchmark** across a 5-year historical horizon ending September 2026 (October 1, 2021 – September 30, 2026). This establishes the unbending, empirically verified baseline against which all future machine learning experiments (Meta-Labeling, Sector Momentum, Regime Filters) are scientifically judged.

---

## Scope vs. Negative Scope

### What Is In Scope
- **Pure Zero-ML Entry Rule Engine (`src/engine/signals.py`):**
  - Evaluated strictly at Day $T$ Market Close (15:30 IST) across the dynamic Top 100 liquid universe (`is_top100_eligible == True`).
  - Condition 1: 20-Day Donchian Breakout ($Close_T > \text{donchian\_high20}_T$).
  - Condition 2: Institutional Delivery Accumulation ($\text{delivery\_ratio}_T > 1.5$, i.e., $\text{delivery\_qty}_T > 1.5 \times \text{delivery\_sma20}_T$).
  - Condition 3: F&O Long Buildup ($\text{oi\_expansion\_3d}_T > +5.0\%$ and $Close_T > Close_{T-1}$).
- **Anti-Lookahead Execution Seam (`src/engine/execution.py`):**
  - Signal timestamp: Day $T$ Close (15:30 IST).
  - Order entry: Day $T+1$ Market Open (09:15–09:20 IST) executed at actual `Open` price.
  - Mandatory $0.10\%$ half-spread slippage applied on entry and exit prices.
- **Path-Dependent Multi-Day Triple Barrier Method (`src/engine/barriers.py`):**
  - Dynamic Upper Barrier ($R^+$ / $y = +1$): $\text{Entry Price} + (2.0 \times ATR_{14, T})$.
  - Dynamic Lower Barrier ($R^-$ / $y = -1$): $\text{Entry Price} - (1.0 \times ATR_{14, T})$.
  - Vertical Time Barrier ($T$ / $y = 0$): Market Close of Day $T+3$ (maximum holding period: 2 to 3 trading sessions).
  - **Adverse Gap-Over Stop Execution:** If Day $T+k$ opens below the lower barrier ($Open_{T+k} < \text{Lower Barrier}$), fill occurs at $Open_{T+k}$ (recording actual gap loss).
  - **Intraday Dual Touch Resolution:** If both upper and lower barriers fall within a day's High-Low range ($High \ge R^+$ and $Low \le R^-$), assume worst-case execution (lower barrier hit first, $y = -1$) to eliminate optimistic bias.
- **Full Indian Statutory Cost & Friction Model (`src/engine/friction.py`):**
  - Delivery STT: $0.10\%$ on buy turnover, $0.10\%$ on sell turnover.
  - NSE Exchange Turnover Charges: $0.00297\%$ on turnover.
  - SEBI Turnover Fees: $0.0001\%$ (₹10 per crore).
  - Stamp Duty: $0.015\%$ on buy turnover only.
  - Brokerage: Zero delivery brokerage (discount model) or configurable flat ₹20/order.
  - GST: $18\%$ applied on (Brokerage + Exchange Charges + SEBI Fees).
  - Total half-spread slippage: $0.10\%$ on entry, $0.10\%$ on exit.
- **Capital Allocation & Portfolio Engine (`src/engine/portfolio.py`):**
  - ₹5,00,000 initial capital.
  - Fixed 5 equal tranches of ₹1,00,000 per position (maximum 5 concurrent positions, strictly 1 position per stock).
  - Position sizing: $\lfloor \frac{₹1,00,000}{\text{Entry Fill Price}} \rfloor$ shares.
  - Signal allocation tie-breaker: If $>5$ valid signals occur on Day $T$ close, rank candidates by descending `delivery_ratio` (institutional accumulation priority).
  - Portfolio Drawdown Circuit Breaker: Trading is halted if cumulative portfolio drawdown exceeds $6.0\%$ (₹30,000).
- **Statistical Benchmark Scorecard (`src/engine/metrics.py`):**
  - Calmar Ratio ($\frac{\text{CAGR}}{\text{Max Portfolio Drawdown}}$).
  - Maximum Portfolio Drawdown ($\%$ and Rupee amount).
  - Net Expectancy ($E_{net}$ in ATR units): $\frac{1}{N} \sum_{i=1}^N \frac{\text{Net PnL}_i}{\text{Position Size}_i \times ATR_{14, i}}$.
  - Compound Annual Growth Rate (CAGR).
  - Profit Factor ($\frac{\sum \text{Gross Gains}}{\sum \text{Gross Losses}}$).
  - Historical Sample Positive Frequency ($\frac{N(y=+1)}{N_{total}} \times 100$).
  - Average Holding Duration (days).
  - Deflated Sharpe Ratio (DSR) (Bailey & López de Prado 2014) accounting for non-normality and multi-trial variance.
  - Out-of-Sample Profitable Years count (evaluated across 5 annual periods from Oct 2021 to Sept 2026).
- **Automated Baseline Reporting:**
  - CLI runner (`src/engine/runner.py`) executing the 5-year benchmark across configurable date window (defaulting to 2021-10-01 through 2026-09-30) and exporting trade logs, equity curves, and metric summary.
  - Populates empirical metrics directly into [BASELINE.md](file:///d:/Code/qtrade/BASELINE.md).

### What Is Out of Scope (Negative Scope)
- **No Machine Learning / Meta-Labeling:** LightGBM, hyperparameter optimization, and predictive filters belong strictly to Milestone 4. Milestone 2 is 100% deterministic Zero-ML.
- **No Intraday Tick-Level Replay:** Simulates daily execution at Open/High/Low/Close without 1-second order book replay.
- **No Fractional Share Orders:** Discretionary round-lot share sizing only ($\lfloor \frac{\text{Tranche}}{\text{Price}} \rfloor$).
- **No Single-Stock Futures Trading:** Trades cash delivery equities only to prevent margin-call liquidation and overnight leverage gap ruin on a ₹5L account.
- **No Frontend Dashboard / Web App:** Outputs structured Parquet and JSON files only. Decoupled UI belongs to subsequent phases per the Parallel Dev Rule.

---

## Quantitative Triumvirate Audit (Mandatory Default Review)

### 1. Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Frictional Viability on Swing Horizons:**
  - *Audit:* A 1–3 day swing on liquid NSE equities targets moves of $+2.0 \times ATR$ ($\approx 2.5\% \text{ to } 4.5\%$). Total roundtrip statutory taxes plus $0.20\%$ total roundtrip slippage amount to $\approx 0.42\%$ to $0.45\%$ of capital. This represents $\approx 10\% \text{ to } 15\%$ of gross winning move, keeping friction safely within bounds and preserving positive net expectancy.
  - *Frictional Model:* Exact itemized calculations for STT, Stamp Duty, Exchange Charges, SEBI fees, and GST must be computed per trade and logged in the trade output.
- **Stationarity & Economic Rationale:**
  - *Features:* `delivery_ratio` ($\frac{\text{Delivery}_T}{SMA_{20}}$), `norm_atr` ($\frac{ATR}{Close}$), and `range_pos_20` are dimensionless, stationary quantities invariant to nominal price inflation.
  - *Economic Rationale:* Breakout accompanied by an expansion in institutional delivery quantity ($>1.5\times$ monthly average) and futures long buildup signifies informed institutional buying rather than retail intraday noise.
- **Capacity & Sizing Limits:**
  - *Rule:* Capital ₹5,00,000 allocated across 5 discrete tranches of ₹1,00,000. Position sizes are bounded by available cash tranche. No leverage, no margin borrowing.
  - *Tie-Breaker:* If $>5$ breakout signals occur simultaneously, signals are prioritized deterministically by descending `delivery_ratio` (institutional accumulation strength).

### 2. Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Asymmetric Expectancy & Payoff Structure:**
  - *Audit:* Payoff structure is formally asymmetric: Upper Barrier $= +2.0 \times ATR$, Lower Barrier $= -1.0 \times ATR$ (nominal $2:1$ reward-to-risk ratio).
  - *Expectancy Metric:* Calculated strictly in normalized volatility units ($ATR$):
    $$E_{net} = \frac{1}{N} \sum_{i=1}^N \frac{\text{Net PnL}_i}{\text{Position Size}_i \times ATR_{14, i}}$$
  - A positive $E_{net} \ge +0.20 \text{ ATR}$ is required after all frictions.
- **Dynamic Volatility Scaling & Regime Invariance:**
  - Barriers are dynamic multiples of daily $ATR_{14}$. During high-vol regimes (e.g., March 2020 crash), barriers expand to ₹80 on a ₹1000 stock; during quiet regimes (2023), barriers contract to ₹20, preserving constant risk-per-trade without curve-fitting.
- **Intraday Dual Touch (High/Low) Resolution:**
  - *Audit:* On daily bar data, if $High_t \ge \text{Upper Barrier}$ and $Low_t \le \text{Lower Barrier}$ on the same calendar day, which barrier was reached first is ambiguous.
  - *Sinclair Mandate:* The engine must enforce a **conservative pessimistic assumption**: treat the dual touch as a lower barrier hit ($y = -1$). Backtests must never assume fortuitous intraday paths.
- **Adverse Overnight Gap Execution:**
  - *Audit:* If an earnings release or market gap causes Day $T+k$ to open below the stop price ($Open < \text{Lower Barrier}$), the backtester must execute at $Open$, recording the true gap slippage and negative tail event.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Zero Information Leakage in Signal-to-Execution Seam:**
  - *Audit:* Signals generated at Day $T$ Close (15:30 IST) rely exclusively on closed historical bars $[T-20, T]$. Day $T+1$ Open price is completely invisible to the signal generator.
  - *Fill Rule:* Fills occur strictly at Day $T+1$ Open with $0.10\%$ half-spread penalty applied.
- **Triple Barrier Path-Dependent Labeling:**
  - Evaluates forward path sequentially across Day $T+1$, Day $T+2$, and Day $T+3$.
  - First barrier touched terminates the trade ($y \in \{+1, -1\}$). If neither is touched by Day $T+3$ Close, trade is closed at market ($y = 0$).
- **Deflated Sharpe Ratio (DSR) Implementation:**
  - In accordance with Bailey & López de Prado (2014), the metrics engine computes:
    $$\widehat{DSR} = Z\left[ \frac{(\widehat{SR} - SR^*) \sqrt{N - 1}}{\sqrt{1 - \hat{\gamma}_3 \widehat{SR} + \frac{\hat{\gamma}_4 - 1}{4} \widehat{SR}^2}} \right]$$
    where $\hat{\gamma}_3$ is skewness, $\hat{\gamma}_4$ is kurtosis, and $SR^*$ is the expected maximum Sharpe ratio under the null hypothesis of multiple testing trials ($N_{trials} = 1$ for un-optimized baseline).
- **Anti-Snooping Rule:**
  - The entry/exit heuristics ($20\text{d Donchian}, 1.5\text{x Delivery}, +5\% \text{ OI}, 2\text{x ATR} / 1\text{x ATR} / 3\text{d}$) are immutable priors. No parameter tweaking is permitted based on backtest results.

---

## Architecture & Implementation Decisions

### 1. File Structure (`src/engine/`)
Following the Kailash Nadh Radical Simplicity ladder (pure functions, Polars/NumPy, standard library):
```
src/
└── engine/
    ├── __init__.py
    ├── signals.py       # Pure vectorized function evaluating Day T Close breakout conditions
    ├── barriers.py      # Path-dependent Triple Barrier evaluation with conservative dual-touch & gap handling
    ├── friction.py      # Indian statutory tax stack (STT, GST, Stamp Duty, Exchange/SEBI fees, slippage)
    ├── portfolio.py     # Multi-position portfolio simulator (₹5L capital, 5 tranches, tie-breakers, 6% circuit breaker)
    ├── metrics.py       # Calmar, Drawdown, Net Expectancy (ATR), DSR, Positive Frequency, Profit Factor
    └── runner.py        # Master backtest orchestrator: loads Parquet -> runs sim -> outputs trade logs & metrics
```

### 2. Data Contract & Public Seams
- **Input Seam:** Consumes partitioned daily bars Parquet written by `src/data/pipeline.py`.
- **Output Seams:**
  - `data/results/baseline_trades.parquet`: Individual trade-level log with entry/exit dates, fill prices, barrier touched, itemized taxes, and net return in ATR.
  - `data/results/baseline_equity.parquet`: Daily portfolio cash, invested equity, cumulative return, and drawdown percentage.
  - `data/results/baseline_metrics.json`: Summary scorecard metrics to populate [BASELINE.md](file:///d:/Code/qtrade/BASELINE.md).

---

## Known Ceilings & Simplifications (Ponytail Annotations)
- `signals.py`: `# ponytail: ceiling is fixed 20d Donchian + 1.5x delivery + 5% OI, upgrade path is dynamic parameter surface in Phase 2`.
- `barriers.py`: `# ponytail: ceiling is daily bar high/low path checking, upgrade path is 75-minute candle intraday pathing`.
- `friction.py`: `# ponytail: ceiling is standard NSE delivery schedule and flat 0.10% slippage, upgrade path is volatility-dependent slippage model`.
- `portfolio.py`: `# ponytail: ceiling is 5 equal ₹1L tranches and descending delivery_ratio ranking, upgrade path is fractional Kelly / volatility parity allocation`.
- `metrics.py`: `# ponytail: ceiling is un-optimized N_trials=1 DSR, upgrade path is family-wise error rate across all ML model trials`.
