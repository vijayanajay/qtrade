# Gate 2 Test Spec: 0002-zero-ml-baseline

## Title
Frozen Golden Eval & Test Scenarios: The Reality-Proof Backtest Engine & Zero-ML Baseline

- **Target Requirement Spec:** [specs/requirements/0002-zero-ml-baseline.md](file:///d:/Code/qtrade/specs/requirements/0002-zero-ml-baseline.md)
- **Target Test File:** `tests/test_zero_ml_baseline.py`
- **Execution Rule:** Once approved by the user, this test spec is **FROZEN**. Scenarios, invariants, and assertions cannot be relaxed or altered during Gate 3 TDD coding to make broken code pass.

---

## 1. Quantitative Triumvirate Golden Invariants

| Quantitative Lens | Invariant Under Test | Pass / Fail Condition |
|---|---|---|
| **Dr. Ernest P. Chan** | Frictional Precision & Tax Math | Delivery STT ($0.10\%$ buy + $0.10\%$ sell), Stamp Duty ($0.015\%$ buy), Exchange fees ($0.00297\%$), SEBI fees ($0.0001\%$), GST ($18\%$), and $0.10\%$ half-spread slippage per fill must match exact rupee calculations ($|\Delta| < ₹0.05$). |
| **Dr. Ernest P. Chan** | Sizing & Tranche Constraint | Starting capital ₹5,00,000 strictly partitioned into 5 tranches of ₹1,00,000. Position size $= \lfloor \frac{₹100,000}{\text{Buy Fill Price}} \rfloor$. Maximum 5 concurrent open positions. If all 5 tranches are active, new signals are rejected. |
| **Dr. Ernest P. Chan** | Signal Priority Tie-Breaker | When $>5$ signals occur on Day $T$ close, candidates are ranked deterministically by descending `delivery_ratio`. Top available tranches are allocated; lower-ranked signals are rejected. |
| **Euan Sinclair** | Intraday Dual Touch Pessimism | If on Day $T+k$, $High \ge \text{Upper Barrier}$ AND $Low \le \text{Lower Barrier}$, the engine MUST record lower barrier touched ($y = -1$, stop loss hit). It must **NEVER** assume optimistic upper barrier touch ($y = +1$). |
| **Euan Sinclair** | Adverse Overnight Gap Execution | When Day $T+k$ opens below the stop price ($Open < \text{Lower Barrier}$), the exit fill executes at $Open \times (1 - 0.0010)$ (recording full gap slippage), **NEVER** at the theoretical barrier price. |
| **Euan Sinclair** | Vertical Time Horizon Barrier | If neither horizontal barrier is touched by Day $T+3$ Close, the trade terminates at Day $T+3$ Close with label $y = 0$. |
| **Dr. Marcos López de Prado** | Strict Anti-Lookahead Seam | Signal on Day $T$ Close (15:30 IST) depends strictly on history $[T-20, T]$. Mutating Day $T+1$ Open/High/Low produces zero change in Day $T$ signal. Entry order executes at Day $T+1$ Open with $0.10\%$ slippage. |
| **Dr. Marcos López de Prado** | Deflated Sharpe Ratio (DSR) Math | Evaluates Bailey & López de Prado (2014) DSR formula. For negatively skewed, fat-tailed return series, DSR strictly penalizes standard Sharpe. |
| **Kailash Nadh Minimalism** | 6% Drawdown Circuit Breaker | If cumulative portfolio drawdown exceeds $6.0\%$ (equity drops below ₹4,70,000), all new trade entries are immediately halted. |

---

## 2. Frozen Behavioral Test Scenarios

### Scenario 1: Anti-Lookahead Execution Seam & Signal Generation
- **Given** a 30-day price series for eligible symbol `RELIANCE` (`is_top100_eligible == True`):
  - Day $T$ (15:30 IST): Close = ₹2,550.00, `donchian_high20` = ₹2,500.00 (breakout), `delivery_ratio` = 1.85 ($>1.5$), `oi_expansion_3d` = $+6.2\%$ ($>+5\%$).
  - Day $T$ fulfills all 3 baseline conditions.
  - Day $T+1$: Open = ₹2,560.00, High = ₹2,590.00, Low = ₹2,540.00, Close = ₹2,575.00.
- **When** `signals.generate_signals()` is evaluated at Day $T$ close:
- **Then**:
  - Signal triggers on Day $T$ with `signal_date = Day T`.
  - Mutating Day $T+1$ prices (e.g. changing Day $T+1$ Open to ₹2,200.00 or ₹3,000.00) produces zero change in Day $T$ signal.
  - When execution occurs via `execution.simulate_entry()`, entry fill price is strictly:
    $$\text{Fill Price} = \text{Open}_{T+1} \times (1 + 0.0010) = 2,560.00 \times 1.0010 = ₹2,562.56$$
  - The trade is NOT executed at Day $T$ Close price (₹2,550.00).

---

### Scenario 2: Indian Statutory Cost Stack & Slippage Precision (Dr. Ernest P. Chan Lens)
- **Given** a single completed trade for 100 shares of `TCS`:
  - Entry on Day $T+1$ at Open ₹3,500.00 (Buy Fill $= 3,500.00 \times 1.0010 = ₹3,503.50$). Buy Turnover $= 100 \times 3,503.50 = ₹3,50,350.00$.
  - Exit on Day $T+2$ at Close ₹3,600.00 (Sell Fill $= 3,600.00 \times 0.9990 = ₹3,596.40$). Sell Turnover $= 100 \times 3,596.40 = ₹3,59,640.00$.
  - Total Turnover $= 3,50,350.00 + 3,59,640.00 = ₹7,09,990.00$.
- **When** computed through `friction.compute_trade_friction()`:
- **Then**:
  - **Delivery STT (0.1% buy + 0.1% sell):**
    $$(0.001 \times 3,50,350.00) + (0.001 \times 3,59,640.00) = 350.35 + 359.64 = ₹709.99$$
  - **Stamp Duty (0.015% buy only):**
    $$0.00015 \times 3,50,350.00 = ₹52.55$$
  - **Exchange Turnover Charges (0.00297% total):**
    $$0.0000297 \times 7,09,990.00 = ₹21.09$$
  - **SEBI Turnover Charges (0.0001% total):**
    $$0.000001 \times 7,09,990.00 = ₹0.71$$
  - **Brokerage (Discount model):** ₹0.00
  - **GST (18% on Exchange + SEBI + Brokerage):**
    $$0.18 \times (21.09 + 0.71 + 0.00) = ₹3.92$$
  - **Total Statutory Charges:**
    $$709.99 + 52.55 + 21.09 + 0.71 + 3.92 = ₹788.26$$
  - Total friction (including half-spread slippage embedded in fill prices) is deducted, and Net PnL matches:
    $$\text{Gross PnL} - \text{Total Statutory Charges} = (3,59,640 - 3,50,350) - 788.26 = 9,290.00 - 788.26 = ₹8,501.74$$
    with error $|\Delta| < ₹0.10$.

---

### Scenario 3: Triple Barrier Path Evaluation & Intraday Dual Touch Resolution (Euan Sinclair Lens)
- **Given** an entry on Day $T+1$ at fill price ₹1,000.00 with Day $T$ $ATR_{14} = ₹50.00$:
  - Upper Barrier ($R^+$): $1000 + (2.0 \times 50) = ₹1,100.00$ ($y = +1$).
  - Lower Barrier ($R^-$): $1000 - (1.0 \times 50) = ₹950.00$ ($y = -1$).
  - Vertical Barrier: Close of Day $T+3$ ($y = 0$).
- **Test Case 3A: Clean Upper Barrier Hit**
  - Day $T+1$: High = ₹1,040, Low = ₹980.
  - Day $T+2$: High = ₹1,110 (touches ₹1,100), Low = ₹1,030.
  - **Then:** Trade exits on Day $T+2$ at fill price $1,100 \times 0.9990 = ₹1,098.90$, outcome label $y = +1$, holding duration $= 1$ day.
- **Test Case 3B: Intraday Dual Touch Resolution (Worst-Case Invariant)**
  - Day $T+1$: High = ₹1,020, Low = ₹980.
  - Day $T+2$: High = ₹1,120 (crosses upper ₹1,100) AND Low = ₹940 (crosses lower ₹950).
  - **Then:** Per Euan Sinclair conservative mandate, engine MUST assume stop hit first:
    - Outcome label $y = -1$.
    - Exit fill price $= 950 \times 0.9990 = ₹949.05$.
    - Upper barrier win is strictly rejected.
- **Test Case 3C: Vertical Time Barrier Expiry**
  - Day $T+1$: High = ₹1,030, Low = ₹980.
  - Day $T+2$: High = ₹1,040, Low = ₹970.
  - Day $T+3$: High = ₹1,050, Low = ₹980, Close = ₹1,020.
  - **Then:** Neither horizontal barrier reached. Trade exits on Day $T+3$ Close at $1,020 \times 0.9990 = ₹1,018.98$, outcome label $y = 0$, holding duration $= 3$ days.

---

### Scenario 4: Adverse Overnight Gap Execution (Euan Sinclair Lens)
- **Given** an active position with entry fill price ₹2,000.00 and $ATR_{14} = ₹100.00$:
  - Lower Barrier ($R^-$) = $2,000 - 100 = ₹1,900.00$.
  - Day $T+1$ closes at ₹1,950.00.
  - Day $T+2$ suffers a major adverse overnight gap: opens at ₹1,820.00 (High = ₹1,850, Low = ₹1,800, Close = ₹1,830).
- **When** `barriers.evaluate_trade_barriers()` is processed:
- **Then**:
  - Engine detects $Open_{T+2} (1,820.00) < \text{Lower Barrier} (1,900.00)$.
  - Exit fill executes strictly at:
    $$Open_{T+2} \times (1 - 0.0010) = 1,820.00 \times 0.9990 = ₹1,818.18$$
  - Exit fill is **NOT** simulated at theoretical barrier ₹1,900.00.
  - Net trade loss records the full gap loss ($\approx -1.82\text{ ATR}$ rather than $-1.0\text{ ATR}$).

---

### Scenario 5: Capital Tranches, Position Sizing & Allocation Priority (Dr. Ernest P. Chan Lens)
- **Given** portfolio starting capital ₹5,00,000:
  - 5 equal tranches of ₹1,00,000 each.
  - On Day $T$, 7 distinct candidate stocks trigger valid breakout signals:
    - Symbol A (`delivery_ratio` = 3.2)
    - Symbol B (`delivery_ratio` = 2.8)
    - Symbol C (`delivery_ratio` = 2.5)
    - Symbol D (`delivery_ratio` = 2.1)
    - Symbol E (`delivery_ratio` = 1.9)
    - Symbol F (`delivery_ratio` = 1.7)
    - Symbol G (`delivery_ratio` = 1.6)
- **When** `portfolio.allocate_signals()` allocates orders for execution on Day $T+1$:
- **Then**:
  - With 5 tranches available, candidates are sorted by descending `delivery_ratio`.
  - Symbols A, B, C, D, and E are allocated ₹1,00,000 tranche each.
  - Symbols F and G are rejected (0 tranches remaining).
  - For each allocated symbol (e.g. Symbol A with Open ₹500, Buy Fill = ₹500.50):
    $$\text{Shares} = \lfloor \frac{100,000}{500.50} \rfloor = 199 \text{ shares}$$
  - No margin borrowing is used; total capital invested does not exceed cash available.

---

### Scenario 6: Drawdown Circuit Breaker Invariant
- **Given** a portfolio initially holding ₹5,00,000:
  - Several consecutive losing trades reduce cumulative portfolio equity to ₹4,68,000 (drawdown $= \frac{5,00,000 - 4,68,000}{5,00,000} = 6.4\% > 6.0\%$).
- **When** a new valid breakout signal occurs on Day $T$:
- **Then**:
  - `portfolio.process_signals()` detects portfolio drawdown exceeds $6.0\%$.
  - Circuit breaker is triggered: `circuit_breaker_active == True`.
  - The new signal is **halted / rejected**, protecting capital against further systematic drawdown.

---

### Scenario 7: Deflated Sharpe Ratio (DSR) & Performance Metrics (Dr. Marcos López de Prado Lens)
- **Given** a simulated trade log of $N = 450$ trades over the 5-year backtest (Oct 2021 – Sept 2026):
  - Annualized Sharpe Ratio $\widehat{SR} = 1.25$.
  - Skewness $\hat{\gamma}_3 = -0.45$ (negative skew from occasional gap losses).
  - Kurtosis $\hat{\gamma}_4 = 4.20$ (fat tails).
  - Number of trials $N_{trials} = 1$ (un-optimized baseline).
- **When** evaluated through `metrics.compute_performance_metrics()`:
- **Then**:
  - $\widehat{DSR}$ is computed via Bailey & López de Prado (2014) equation:
    $$\widehat{DSR} = \Phi\left( \frac{(\widehat{SR} - 0) \sqrt{N - 1}}{\sqrt{1 - \hat{\gamma}_3 \widehat{SR} + \frac{\hat{\gamma}_4 - 1}{4} \widehat{SR}^2}} \right)$$
  - Returns $\widehat{DSR} \in [0.0, 1.0]$.
  - Calmar Ratio $= \frac{CAGR}{\text{Max Portfolio Drawdown \%}}$.
  - Net Expectancy ($E_{net}$) is reported in ATR units:
    $$E_{net} = \frac{1}{N} \sum_{i=1}^N \frac{\text{Net PnL}_i}{\text{Position Size}_i \times ATR_{14, i}}$$
  - Out-of-Sample Profitable Years counts the number of profitable 12-month periods across the 5 years.
  - All metrics return deterministic values with zero NaN/Inf.
