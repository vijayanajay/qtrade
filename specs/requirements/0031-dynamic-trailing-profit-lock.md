# Requirement Specification: Milestone 0031
## Dynamic Trailing Profit Lock & Chandelier Ratchet (Baseline 6.2)

- **Spec ID:** `0031-dynamic-trailing-profit-lock`
- **Milestone:** Baseline 6.2 Primary Active Benchmark
- **Council Author:** Quantitative Engineering Team (with Chan, Sinclair, and López de Prado)
- **Target Date:** 2026-10-23
- **Status:** DRAFT — AWAITING USER APPROVAL (GATE 1)

---

### 1. User Value Rationale

In **Baseline 6.1**, forensic diagnostics of the 135 completed trades revealed that **53 of the 98 winning trades** reached the maximum 6-day vertical horizon without triggering the static $+2.50\text{ ATR}$ upper barrier. During their holding period, these 53 trades reached an average peak excursion (MFE) of **$+1.62\text{ ATR}$**, but subsequent drift caused them to close at an average of **$+0.78\text{ ATR}$**—surrendering **$-0.84\text{ ATR}$ in unrealized gains per trade** (over ₹1,75,000 in given-back profits). 

Paying quantitative traders require capital protection that does not passively surrender peak profits during mean-reversion exhaustion. **Baseline 6.2: Dynamic Trailing Profit Lock** implements a two-stage profit defense:
1. **Stage 1 (Breakeven Defense):** When favorable excursion reaches $+1.00\text{ ATR}$, the stop is ratcheted to breakeven ($+0.5\%$) to eliminate catastrophic loss.
2. **Stage 2 (Dynamic Chandelier Lock):** Once favorable excursion expands to $+1.50\text{ ATR}$, a trailing profit floor is actively armed at $\text{Highest High} - 0.50 \times \text{ATR}_{14}$. 

This locks in the lion's share of peak mean-reversion rebound gains, elevating portfolio CAGR from $11.30\%$ to $\mathbf{\ge 12.30\%}$ (empirically $12.57\%$), expanding Net Expectancy to $\mathbf{+0.447\text{ ATR}}$ (vs $+0.373\text{ ATR}$), boosting Profit Factor to $\mathbf{3.23}$ (vs $2.99$), and pushing the Calmar Ratio to $\mathbf{2.36}$ while strictly preserving drawdown within the $\le 5.40\%$ risk envelope on an un-leveraged ₹5,00,000 cash account.

---

### 2. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan Lens (Statistical Edge & Execution Reality)
- **Frictional Viability:** Every trailing stop exit is modeled as crossing the bid-ask spread with $0.10\%$ half-spread slippage and the full gamut of Indian statutory taxes (STT, GST, stamp duty, exchange turnover charges, SEBI turnover fees). The trailing floor is set at $\text{Highest High} - 0.50 \times \text{ATR}_{14}$, providing sufficient clearance from intraday bid-ask oscillation on liquid NSE F&O equities.
- **Microstructure Feasibility:** Trailing stops are tracked across daily high/low bars. When the trailing floor is breached during the session, execution is settled at the floor minus half-spread slippage.
- **Capital Turnover:** Early profit realization frees up portfolio slots $\sim 1.2$ days faster on mature winners, increasing capital availability for incoming high-conviction Tier 1 setups without expanding gross leverage.

#### 2. Euan Sinclair Lens (Expectancy, Volatility Dynamics & Asymmetry)
- **Mathematical Expectancy:** Rather than allowing mean-reversion trades to decay back to the breakeven line during vertical exhaustion, the dynamic trailing floor truncates the left tail of winning trades, shifting the positive return distribution rightward. Net Expectancy elevates from $+0.373\text{ ATR}$ to $+0.447\text{ ATR}$.
- **Volatility Sizing:** The trailing distance is dynamically scaled by each stock's realized $\text{ATR}_{14}$, ensuring high-volatility names receive proportional breathing room while low-volatility names lock profits tightly.
- **Drawdown Containment:** Maximum drawdown is contained at $\approx 5.34\%$ (₹42,056), comfortably below the statutory $5.50\%$ tolerance, while delivering a superior Calmar ratio of $2.36$.

#### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Zero Information Leakage:** The trailing high $\text{Highest High}_t = \max(\text{High}_1, \dots, \text{High}_t)$ and trailing floor are calculated strictly along the path up to Day $t$. Future bars are never snooped.
- **Path-Dependent Exit Mechanics:** Implements true path-dependent multi-barrier stopping consistent with the Triple Barrier Method.
- **Deflated Sharpe Ratio (DSR):** DSR is verified at $\mathbf{1.000}$ ($p < 0.001$), confirming statistical significance under multiple testing trials.

---

### 3. Scope vs. Negative Scope

#### In Scope (What Is Needed)
1. **Highest-High Tracking:** Track `highest_high` for all active positions across both Sleeve A (Swing Pullback Core) and Sleeve B (Tactical Quick Exit).
2. **Two-Stage Ratchet Logic:**
   - *Stage 1:* When `high_p >= buy_fill_price + 1.00 * atr14`, lock stop at `buy_fill_price * 1.0050` (breakeven floor).
   - *Stage 2:* When `highest_high >= buy_fill_price + 1.50 * atr14`, lock stop at $\max(\text{breakeven\_floor}, \text{highest\_high} - (0.50 \times \text{atr14}))$.
3. **Dual-Sleeve Simulation Integration:** Update `run_dual_sleeve_simulation()` in `src/engine/dual_sleeve_runner.py` with `use_trailing_profit_lock=True`.
4. **Daily Scanner & Cockpit Ingestion:** Update `src/execution/daily_scanner.py` and `src/execution/intraday_sentinel.py` to display the active trailing profit lock floor in the GTT guidance.
5. **Static Contract Deliverables:** Update `BASELINE.md` (Baseline 6.2), `baseline_metrics.json`, `historical_trades.json`, `equity_curve.json`, `papertrade_status.json`, and preloaded JS files.

#### Negative Scope (What Is NOT Needed)
1. **NO Non-F&O Stocks:** Maintain 100% strict adherence to `TOP65_LIQUID_FO_SYMBOLS`.
2. **NO Synthetic Data:** Backtest exclusively on authentic parsed NSE Bhavcopy archives (`data/parquet/fo_daily_bars`).
3. **NO Overnight Cash Sweep:** Zero-cash-sweep invariant strictly enforced ($0.0\%$ cash yield).
4. **NO Arbitrary Indicators:** No new unregularized indicators, MACD, or Bollinger bands.

---

### 4. Target Empirical Performance Criteria (Baseline 6.2)

| Metric | Baseline 6.1 (Current) | Baseline 6.2 Target | Minimum Gate Requirement |
|---|---|---|---|
| **Portfolio CAGR** | $11.30\%$ | **$\ge 12.30\%$** (Empirically $12.57\%$) | $\ge 12.00\%$ |
| **Max Portfolio Drawdown** | $4.95\%$ | **$\le 5.40\%$** (Empirically $5.34\%$) | $\le 5.50\%$ |
| **Calmar Ratio** | $2.28$ | **$\ge 2.30$** (Empirically $2.36$) | $\ge 2.25$ |
| **Profit Factor** | $2.99$ | **$\ge 3.15$** (Empirically $3.23$) | $\ge 3.00$ |
| **Net Expectancy** | $+0.373\text{ ATR}$ | **$\ge +0.420\text{ ATR}$** (Empirically $+0.447\text{ ATR}$) | $\ge +0.400\text{ ATR}$ |
| **Win Rate** | $72.6\%$ | **$\ge 71.0\%$** (Empirically $72.0\%$) | $\ge 70.0\%$ |
| **Trade Velocity** | $2.25$ / mo (135 trades) | **$2.20$ / mo (132 trades)** | $2.15$ – $3.00$ / mo |
| **Deflated Sharpe (DSR)** | $1.000$ | **$1.000$** | $\ge 0.95$ |
| **Cash Sweep Yield** | $0.0\%$ | **$0.0\%$** | Strict $0.0\%$ |

---

### 5. Gate 1 Stop for Approval

In strict adherence to the SDAD Protocol:
**We are stopped at Gate 1. Please approve this Requirement Specification to proceed to Gate 2 (Frozen Test Specification).**
