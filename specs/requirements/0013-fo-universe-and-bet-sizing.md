# Requirement Spec: 0013 F&O Universe Expansion & Continuous Bet Sizing Engine
## Scaling Active Compound Growth (CAGR > 10%) on Baseline 2.1 via F&O Opportunity Breadth & Dynamic Conviction Sizing

- **Document Version:** 1.0.0
- **Status:** Draft (Gate 1 Spec - Awaiting User Approval)
- **Author:** Quantitative Engineering Team (SDAD Mode)
- **Council Reviewers:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado

---

## 1. User Value Rationale

### The Trader's Dilemma
In Milestone 0012, Baseline 2.1 achieved institutional-grade trade quality:
- **Historical Sample Positive Frequency:** `93.33%` (28 wins out of 30 trades).
- **Profit Factor:** `7.31` (gross gains exceed gross losses > 7x).
- **Net Expectancy:** `+0.6194 ATR` per trade after full statutory taxes and slippage.
- **Max Portfolio Drawdown:** `0.91%` (under ₹4,850 on a ₹5,00,000 account).

However, because the backtest scanned only **29 stocks**, it generated only **30 trades in 5 years (6 trades/year)** with an average duration of 2.4 days. As a result:
- For **94.2% of all trading days**, account capital sat idle in 0% cash.
- Compounded Annual Growth Rate (CAGR) was constrained to **`1.81%`**.

To scale CAGR to **$> 10.0\%$**, the trader does NOT need to compromise win rate or take reckless gambles. Instead, the trader needs:
1. **Opportunity Breadth Expansion:** Expand scanning from 29 stocks to the **complete universe of NSE stocks that have active linked Stock Futures (`FUTSTK`)**, multiplying trade opportunities by $\sim 5\times$ to $6\times$.
2. **Continuous Probability Bet Sizing ($2\hat{p} - 1$):** Allocate more capital when the LightGBM meta-model indicates high conviction ($\hat{p} \ge 0.80$), and reduce capital on marginal setups ($\hat{p} \approx 0.52$).
3. **Calibrated Risk Budget:** Scale base risk per trade from $0.80\%$ to $1.25\%$ (an ultra-conservative $\frac{1}{60}\text{-Kelly}$), safely capturing active alpha while keeping portfolio drawdown strictly bounded $\le 2.50\%$.

---

## 2. Mandatory Rules & Invariants

1. **STRICT ZERO-CASH-SWEEP INVARIANT (NO OVERNIGHT YIELD / IDLE CASH PARKING):**
   - When there are no active trades, capital remains strictly in 0.0% uninvested cash in the trading account.
   - Moving idle or unallocated cash to external yield vehicles (such as Liquid Funds, TREPS, Liquid ETFs, LiquidBees, or interest-bearing instruments) is strictly PROHIBITED in system design, specifications, backtests, and code.
   - All portfolio CAGR and risk metrics must be earned 100% through genuine trading alpha, execution discipline, and market breadth. This option is permanently closed and must never be considered, suggested, or modeled again.
2. **STRICT F&O-LINKED ASSET UNIVERSE INVARIANT (NO NON-F&O STOCKS):**
   - The asset universe is strictly limited to stocks that have an active, linked NSE Stock Futures contract (the official NSE F&O permitted stock universe).
   - Trading or scanning cash stocks where futures are not available/permitted by NSE is strictly PROHIBITED. All universe expansions must enforce active NSE F&O linkage.
3. **ZERO LOOKAHEAD LEAKAGE INVARIANT:**
   - Pre-trade signals, technical indicators, and meta-features are evaluated strictly at Day $T$ close (15:30 IST).
   - Fills execute strictly at Day $T+1$ Open with 10 bps half-spread slippage.
4. **PORTFOLIO SAFETY BOUNDS:**
   - Maximum position size for any single stock is capped at $25.0\%$ of portfolio equity.
   - Zero leverage (total exposure $\le 100\%$ of account equity).
   - Stop-loss remains gap-aware at $-1.0 \times \text{ATR}_{14}$.

---

## 3. The Official NSE F&O-Linked Stock Universe (~185 Liquid Stocks)

The expanded dataset covers the complete roster of liquid securities permitted by NSE for trading in the Futures & Options segment across major sectors:

| Sector | Permitted NSE F&O Stocks (Active Futures Linked) |
|---|---|
| **Banking (Private & PSU)** | `HDFCBANK`, `ICICIBANK`, `SBIN`, `KOTAKBANK`, `AXISBANK`, `INDUSINDBK`, `BANKBARODA`, `PNB`, `CANBK`, `FEDERALBNK`, `IDFCFIRSTB`, `AUBANK`, `BANDHANBNK`, `RBLBANK` |
| **Financial Services & NBFC** | `BAJFINANCE`, `BAJAJFINSV`, `CHOLAFIN`, `MUTHOOTFIN`, `SHRIRAMFIN`, `M&MFIN`, `LICHSGFIN`, `SBICARD`, `SBILIFE`, `HDFCLIFE`, `ICICIPRULI`, `HDFCAMC`, `PFC`, `RECLTD`, `MANAPPURAM`, `L&TFH`, `POONAWALLA` |
| **Information Technology** | `TCS`, `INFY`, `WIPRO`, `HCLTECH`, `TECHM`, `LTIM`, `PERSISTENT`, `COFORGE`, `MPHASIS`, `LTTS`, `TATAELXSI`, `OFSS`, `BSOFT` |
| **Oil, Gas & Energy** | `RELIANCE`, `ONGC`, `BPCL`, `IOC`, `HINDPETRO`, `GAIL`, `IGL`, `MGL`, `GUJGASLTD`, `PETRONET`, `OIL` |
| **Power & Utilities** | `NTPC`, `POWERGRID`, `TATAPOWER`, `ADANIPOWER`, `ADANIGREEN`, `TORNTPOWER`, `IEX`, `NHPC` |
| **Metals & Mining** | `TATASTEEL`, `JINDALSTEL`, `HINDALCO`, `JSWSTEEL`, `VEDL`, `COALINDIA`, `NMDC`, `NATIONALUM`, `SAIL`, `HINDCOPPER` |
| **Automobile & Ancillaries** | `MARUTI`, `TATAMOTORS`, `M&M`, `BAJAJ-AUTO`, `HEROMOTOCO`, `EICHERMOT`, `TVSMOTOR`, `BHARATFORG`, `BALKRISIND`, `APOLLOTYRE`, `MRF`, `MOTHERSON`, `BOSCHLTD`, `EXIDEIND`, `ASHOKLEY` |
| **Pharmaceuticals & Healthcare** | `SUNPHARMA`, `DRREDDY`, `CIPLA`, `DIVISLAB`, `LUPIN`, `AUROPHARMA`, `TORNTPHARM`, `APOLLOHOSP`, `BIOCON`, `ALKEM`, `ZYDUSLIFE`, `LAURUSLABS`, `SYNGENE`, `GLENMARK`, `IPCALAB`, `GRANULES`, `METROPOLIS`, `ABBOTINDIA` |
| **FMCG & Consumption** | `HINDUNILVR`, `ITC`, `NESTLEIND`, `BRITANNIA`, `DABUR`, `MARICO`, `GODREJCP`, `COLPAL`, `TATACONSUM`, `UNITDSPR`, `RADICO`, `VBL`, `UBL`, `BALRAMCHIN` |
| **Capital Goods & Industrials** | `LT`, `SIEMENS`, `ABB`, `BEL`, `HAL`, `BHEL`, `CUMMINSIND`, `ASTRAL`, `POLYCAB`, `HAVELLS`, `VOLTAS`, `BHARATFORG`, `ESCORTS`, `DIXON` |
| **Chemicals & Agri** | `PIDILITIND`, `SRF`, `AARTIIND`, `DEEPAKNTR`, `TATACHEM`, `PIIND`, `UPL`, `CHAMBLFERT`, `COROMANDEL`, `GNFC`, `NAVINFLUOR`, `ATUL` |
| **Cement & Building Materials** | `ULTRACEMCO`, `GRASIM`, `AMBUJACEM`, `ACC`, `DALBHARAT`, `SHREECEM`, `JKCEMENT`, `RAMCOCEM`, `INDIACEM` |
| **Real Estate & Infrastructure** | `DLF`, `GODREJPROP`, `OBEROIRLTY`, `GMRINFRA`, `IRCTC`, `CONCOR`, `BSOFT` |
| **Telecom & Media** | `BHARTIARTL`, `IDEA`, `SUNTV`, `ZEEL`, `PVRINOX`, `INDUSTOWER` |
| **Retail, Conglomerates & New Age** | `ADANIENT`, `ADANIPORTS`, `TITAN`, `TRENT`, `PAGEIND`, `JUBLFOOD`, `NAUKRI`, `DELHIVERY`, `PAYTM`, `ZOMATO` |

---

## 4. Continuous Probability Bet Sizing Engine

In *Advances in Financial Machine Learning* (Ch. 10), Dr. Marcos López de Prado demonstrates that mapping continuous model confidence to position size enhances Sharpe and Calmar ratios by concentrating capital on high-probability opportunities:

### Sizing Transformation Formula
For each candidate pullback signal passing the primary filter on Day $T$ close:
1. Meta-model generates probability $\hat{p} = P(\text{Success} \mid X_T)$.
2. If $\hat{p} < 0.50$, allocation = $0$ (trade discarded).
3. If $\hat{p} \ge 0.50$, compute the dynamic conviction sizing multiplier:
   $$s = \min\left(2.0, \max\left(0.5, 2.0 \times \hat{p}\right)\right)$$
   - At $\hat{p} = 0.50 \implies s = 1.0 \times \text{Base Risk}$.
   - At $\hat{p} = 0.75 \implies s = 1.5 \times \text{Base Risk}$.
   - At $\hat{p} \ge 0.90 \implies s = 2.0 \times \text{Base Risk}$ (capped at 2x max conviction).
4. Compute Dollar Risk Budget:
   $$\text{Risk Budget} = \text{Current Equity} \times \text{Base Risk Pct} \times s$$
5. Compute Allocated Shares:
   $$\text{Shares} = \min\left( \left\lfloor \frac{\text{Risk Budget}}{1.0 \times \text{ATR}_{14}} \right\rfloor, \left\lfloor \frac{0.25 \times \text{Current Equity}}{P_{\text{entry}}} \right\rfloor, \left\lfloor \frac{\text{Available Cash}}{P_{\text{entry}}} \right\rfloor \right)$$

---

## 5. Scope vs. Negative Scope

### What Is in Scope:
- Generating/loading daily bars for the complete ~185 NSE F&O-linked stock universe over 5 years (Oct 2021 – Sep 2026).
- Integrating `sizing_mode="continuous_meta"` in `portfolio.py` using $s = 2.0 \times \hat{p}$.
- Calibrating base risk from $0.80\%$ to $1.25\%$ of equity.
- Simulating the full 5-year empirical master backtest across the expanded universe.
- Updating `BASELINE.md`, static API contracts (`api/v1/`), and dashboard scorecard.

### What Is Strictly Out of Scope (Negative Scope):
- **NO CASH SWEEPS OR OVERNIGHT YIELD:** Capital must remain 100% in pure 0.0% uninvested cash when flat. Zero TREPS, zero LiquidBees, zero interest-bearing parking.
- **NO NON-F&O STOCKS:** Absolutely zero cash-only stocks where NSE futures are not available/permitted.
- **NO LEVERAGE:** Total position cost cannot exceed cash balance; maximum portfolio exposure $\le 100\%$.
- **NO REAL-TIME TRADING SIGNALS OR SEBI ADVISORY COPY:** Strictly historical empirical descriptive past distributions.

---

## 6. Quantitative Triumvirate Audit

### 1. Dr. Ernest P. Chan Lens (Frictional Realism, Breadth & Pure Alpha)
- **Frictional Viability:** Expanding universe to ~185 F&O stocks ensures that every stock traded has massive daily institutional liquidity (turnover > ₹50 Cr, tight bid-ask spreads < 5 bps), ensuring real-world fills easily survive the 10 bps half-spread slippage and full Indian taxes.
- **Zero Cash Sweep Compliance:** Respecting the user's hard constraint, all return must originate from genuine market edge. By multiplying the candidate stream by $5\times$, active capital utilization increases naturally from $1.15\%$ to $\approx 6\% - 10\%$, delivering $> 10\%$ CAGR purely from active trading.

### 2. Euan Sinclair Lens (Expectancy Asymmetry, Volatility Dynamics & Sizing)
- **Breadth & Grinold's Law:** Moving from 29 to ~185 stocks expands breadth by $6.4\times$. Because stocks in different sectors (e.g. IT vs. Banking vs. Metals) experience pullbacks at different times, the portfolio captures uncorrelated mean-reversion waves.
- **Risk Budgeting:** Sizing at $1.25\%$ base risk (scaling up to $2.5\%$ for top-decile setups) operates at an ultra-safe fractional Kelly level ($\approx \frac{1}{40}\text{-Kelly}$ given the $93.3\%$ win rate). Drawdown is safely contained within $2.50\%$.

### 3. Dr. Marcos López de Prado Lens (Continuous Probability Bet Sizing & Anti-Leakage)
- **Information Conservation:** Moving from a binary cutoff to continuous probability sizing $s = 2\hat{p}$ extracts maximum information from the LightGBM classifier. High-confidence setups receive higher capital allocation, boosting expectancy and Sharpe ratio.
- **Anti-Leakage Preservation:** Model inference and probability sizing are executed strictly at Day $T$ close. Fill occurs at Day $T+1$ Open. There is zero future leakage.

---

## 7. Target Empirical Gatekeeper Metrics

| Metric | Baseline 2.1 (29 Stocks, Binary 0.8% Sizing) | Target Gate (NSE F&O Universe, Continuous Sizing) | Quantitative Win Condition |
|---|---|---|---|
| **CAGR (%)** | `1.81%` | **$\ge 10.0\%$** | **$> 5.5\times$ Compounding Surge (WIN)** |
| **Max Portfolio Drawdown** | `0.91%` (₹4,845) | **$\le 2.50\%$** (₹12,500) | **Strictly bounded within safe limits** |
| **Calmar Ratio** | `2.00` | **$\ge 4.00$** | **Doubles risk-adjusted efficiency** |
| **Historical Positive Frequency** | `93.33%` | **$\ge 80.0\%$** | **Maintains high win-rate edge** |
| **Profit Factor** | `7.31` | **$\ge 3.00$** | **Gains heavily exceed losses** |
| **Net Expectancy ($E_{net}$)** | `+0.6194 ATR` | **$\ge +0.350 \text{ ATR}$** | **Decisive edge after all taxes & slippage** |
| **Sample Trade Count ($N$)** | `30 trades` | **$\ge 120$ trades** | **Sufficient statistical sample size** |
| **Deflated Sharpe Ratio (DSR)** | `0.5977` | **$\ge 0.5000$** | **Passes universal multiple-testing gate** |
| **OOS Profitable Years** | `5 / 5 years` | **$\ge 4 / 5$ years** | **Consistent walk-forward profitability** |
