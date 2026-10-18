# Requirement Spec: 0011 Dynamic Capital Sizing Engine
## Volatility Parity & Fractional Kelly Allocation for Risk-Equalized Compounding

### 1. User Value & Problem Statement
In Milestone 0010, the Institutional Pullback Engine established **Baseline 2.0**, achieving:
- **Calmar Ratio**: `0.25` (rebounding from `-0.13` breakout baseline)
- **Max Portfolio Drawdown**: `1.92%` (collapsed by 80% from `9.78%`)
- **Net Expectancy**: `+0.0905 ATR` per trade after Indian statutory taxes and slippage
- **Positive Frequency**: `63.04%` across 46 completed trades on 29 liquid NSE stocks

However, Baseline 2.0 still employs a crude, naive capital allocation mechanism:
- Fixed ₹1,00,000 equal tranches (`shares = 100,000 // buy_fill`).
- **The Risk Asymmetry Flaw:** High-volatility equities (e.g., daily ATR $3.5\%$) risk ₹3,500 on a $1.0\times\text{ATR}$ stop, while low-volatility defensive equities (daily ATR $1.2\%$) risk only ₹1,200 on a $1.0\times\text{ATR}$ stop. 
- A single stop hit on a volatile stock erodes the cumulative profits of two to three low-volatility winners. The equity curve remains hostage to volatility dispersion across universe constituents.

**User Objective for Milestone 0011:**
Replace equal-capital tranche allocation with **Volatility Parity (Risk Budgeting)** bounded by **Fractional Kelly**:
1. Equalize dollar risk across all trades: each position's stop loss ($1.0\times\text{ATR}$) represents an identical fraction of total portfolio equity (e.g. $1.0\%$ risk = ₹5,000 on ₹5,00,000 capital).
2. Accelerate CAGR and Calmar Ratio while maintaining portfolio max drawdown strictly below $3.0\%$.

---

### 2. Scope vs. Negative Scope

#### In Scope:
- **Volatility Parity Sizing Algorithm in [`src/engine/portfolio.py`](file:///d:/Code/qtrade/src/engine/portfolio.py):**
  - Parameter: `risk_per_trade_pct: float = 0.01` (1.0% risk per trade).
  - Stop Distance in ₹: $D_{\text{stop}} = 1.0 \times \text{Daily } ATR_{14}$.
  - Target Position Size:
    $$\text{Shares}_{\text{raw}} = \left\lfloor \frac{\text{Current Equity} \times \text{risk\_per\_trade\_pct}}{D_{\text{stop}}} \right\rfloor$$
  - Mandatory Institutional Capital Caps:
    1. **Max Position Exposure**: Single position capital cannot exceed 25% of current portfolio equity ($\text{Shares} \times P_{\text{buy}} \le 0.25 \times \text{Equity}$).
    2. **Cash Invariant**: Zero margin/leverage ($\text{Shares} \times P_{\text{buy}} \le \text{Available Cash}$).
    3. **Minimum Lot**: Reject candidate if $\text{Shares} < 1$.
- **Fractional Kelly Bounding:**
  - Full Kelly $f^* = \frac{p(b+1)-1}{b}$. Given empirical Baseline 2.0 parameters ($p = 0.6304, b \approx 1.25$), $f^* \approx 33.5\%$.
  - We enforce a conservative $\approx \frac{1}{8}$ Kelly fraction ($1.0\%$ per-trade risk budget, max open aggregate risk capped at $5.0\%$ across active positions).
- **Benchmark Suite Integration:**
  - Add `sizing_mode="volatility_parity"` to `run_experiment_simulation` in [`src/engine/benchmark_runner.py`](file:///d:/Code/qtrade/src/engine/benchmark_runner.py).
  - Evaluate performance against Baseline 2.0 across the full 5-year empirical dataset (Oct 2021 – Sep 2026).
  - Register as Experiment variation in comparative scorecard matrix.

#### Negative Scope:
- No margin borrowing, intraday leverage, or derivative financing (strictly cash equity delivery).
- No martingale or progressive sizing on losing streaks.
- No per-stock parameter curve-fitting: identical risk budgeting rules apply universally across all NSE constituents.

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan (Capital Allocation & Ruin Risk)
- **Eliminating Volatility Asymmetry:** Under equal tranche allocation, the portfolio is effectively overweighted in high-beta names. Volatility parity normalizes each trade's contribution to portfolio variance.
- **Capital Capacity & Bounded Risk:** By fixing risk at $1.0\%$ of equity, drawdowns automatically scale down position sizing during losing periods (anti-martingale effect), mathematically preventing Gambler's Ruin.
- **Frictional Viability:** Larger position sizes in low-volatility blue chips reduce percentage friction per trade, improving net profit margins after statutory costs.

#### 2. Euan Sinclair (Expectancy Asymmetry & Excursion Dispersion)
- **Dollar Excursion Equalization:** Under equal capital, the dollar Maximum Adverse Excursion (MAE) distribution is wildly fat-tailed because high-vol stocks swing violently. Volatility parity ensures that dollar MAE is uniform across all trades.
- **Gap Loss Containment:** When an adverse overnight gap occurs, the smaller share count in high-vol stocks caps the dollar damage, keeping left-tail portfolio impact strictly bounded.

#### 3. Dr. Marcos López de Prado (Anti-Leakage & Statistical Rigor)
- **Anti-Lookahead Seam:**
  - $ATR_{14}$ and current portfolio equity are computed strictly using finalized historical bars up to Day $T$ close (15:30 IST).
  - Position sizing is determined before Day $T+1$ market open. Fills occur at Day $T+1$ Open with $0.10\%$ half-spread slippage.
- **Deflated Sharpe Ratio (DSR) Tracking:** Sizing constitutes an additional experimental degree of freedom ($N=2$). DSR must be computed to penalize for multiple testing.

---

### 4. Mathematical Calibration & Win Target Criteria

| Metric | Baseline 2.0 (Equal Tranches, N=1) | Target Criteria (Volatility Parity, N=2) |
|---|---|---|
| **Calmar Ratio** | `0.25` | **$\ge 0.35$ (+40% improvement)** |
| **Max Portfolio Drawdown** | `1.92%` (₹9,813) | **$\le 2.50\%$** |
| **CAGR (%)** | `0.49%` | **$\ge 0.80\%$** |
| **Net Mathematical Expectancy** | `0.0905 ATR` | **$\ge 0.080 \text{ ATR}$** |
| **Profit Factor** | `1.49` | **$\ge 1.45$** |
| **Deflated Sharpe Ratio (DSR)** | `0.9216` | **$\ge 0.85$** |
| **Positive Frequency** | `63.04%` | **$\ge 60.0\%$** |
