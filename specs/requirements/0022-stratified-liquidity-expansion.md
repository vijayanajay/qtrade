# Requirement Spec: 0022 Stratified Liquidity Expansion (Path B)
## Evaluating Stratified Liquidity Tiers on Authentic NSE Bhavcopy Derivatives Data (2021–2026)

- **Specification ID**: `0022-stratified-liquidity-expansion`
- **Related Issues**: Evaluate universe expansion from 29 mega-caps to NIFTY 50 and NIFTY 100 F&O constituents before finalizing Baseline 3.5
- **Status**: Approved (Gate 1 Passed)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-22

---

### 1. User Value Rationale

A quantitative swing trader operating on Indian equities requires both **high capital compounding** and **robust execution reality**. 

While our active Baseline 3.5 achieved **41.56% CAGR** and a **5.78% Max Drawdown** on the 29 mega-cap blue-chip universe, the trader rightly asked:
> *"what is the size of the universe here. what if I were to increase it to include all the liquid stocks in nifty which has a futures options linked to them"*

Before committing live capital, the trader must understand the exact trade-offs of expanding universe breadth. In the real market:
1. **The 29 Mega-Cap Blue Chips** (Reliance, HDFC Bank, TCS, etc.) possess massive institutional liquidity, tight bid-ask spreads (< 0.05%), and near-zero single-stock gap-down collapse risk. This structural resilience is what allows a high-conviction **2-tranche (50% position cap)** allocation to compound aggressively.
2. **The Full 178 NSE F&O Universe** includes volatile, high-beta mid-caps (e.g. `IDEA`, `RBLBANK`, `CHAMBLFERT`, `NATIONALUM`, `GRANULES`). If an investor concentrates 50% of their capital into a single high-beta mid-cap, an overnight 10% earnings gap-down inflicts an immediate 5% portfolio loss. As our empirical tests just proved, unconstrained 2-tranche concentration across all 178 F&O stocks causes Max Drawdown to explode to **33.47%** and CAGR to drop to **1.35%**.
3. **Path B (Stratified Liquidity Expansion)** solves this dilemma by structuring the permitted F&O universe into disciplined institutional liquidity tiers:
   - **Tier 1 (NIFTY 50 F&O, 49 stocks):** Maximum institutional absorption, deepest order books, highest stability.
   - **Tier 2 (NIFTY Next 50 / NIFTY 100 F&O, 91 stocks):** Broader opportunity set, but requiring tiered exposure caps (e.g. 33% max cap per position) to strictly contain mid-cap idiosyncratic gap risk.

By executing this empirical research against the **authentic 215,495 parsed NSE Bhavcopy bars** (`data/parquet/fo_daily_bars`), the trader receives unvarnished, mathematically proven insight into how universe breadth directly alters CAGR, Drawdown, Win Rate, and Trade Velocity.

---

### 2. Scope vs. Negative Scope

#### What Is Needed (Scope)
1. **Universe Tier Definitions (`src/data/universe.py`):**
   - Codify `get_nifty50_fo_symbols()` (~49 liquid stocks with linked F&O).
   - Codify `get_nifty100_fo_symbols()` (~91 liquid stocks with linked F&O).
   - Preserve `get_fo_universe_symbols()` (178 permitted F&O stocks).
2. **Stratified Liquidity Simulation Variations (`src/engine/benchmark_runner.py`):**
   - **Variation B1 (NIFTY 50 Liquid F&O, 49 stocks):** 
     - Parameters: 2 tranches (50% cap), 1.5% base risk, $2.50\text{ ATR}$ target, 6-day horizon, meta-cutoff 0.575.
   - **Variation B2 (NIFTY 100 Institutional F&O, 91 stocks):**
     - Parameters: 3 tranches (33% cap), 1.0% base risk, $2.50\text{ ATR}$ target, 6-day horizon, meta-cutoff 0.575.
   - **Variation B3 (Full 178 F&O Diversified):**
     - Parameters: 5 tranches (20% cap), 0.8% base risk for comparative baseline context.
3. **Comparative Scorecard & Analysis Matrix:**
   - Run side-by-side backtest across the authentic 5-year Bhavcopy archive (2021–2026).
   - Tabulate CAGR, Max Drawdown, Calmar Ratio, Positive Frequency, Profit Factor, Net Expectancy, and Trade Count.
4. **Council Verdict & Decision Gate:**
   - Present findings to the trader to make the final determination between the ultra-concentrated 29 mega-cap baseline vs the stratified NIFTY 50 / NIFTY 100 engine.

#### What Is NOT Needed (Negative Scope)
- NO synthetic data generation. All simulations must run strictly against real parsed Bhavcopy bars in `data/parquet/fo_daily_bars/`.
- NO inclusion of non-F&O cash equities (Strict F&O Linkage Invariant).
- NO overnight cash parking or interest yield (Strict Zero-Cash-Sweep Invariant).
- NO changes to the production static API contracts until the trader selects the winning configuration.

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan Lens (Capital Allocation, Friction & Liquidity)
- **The Liquidity-Concentration Trade-Off:** In portfolio mathematics, maximum single-stock capital concentration ($w_i = 50\%$) is only viable when the underlying asset universe has minimal tail fatness and deep market depth. Mega-cap NIFTY 50 stocks trade > ₹500 Cr daily, ensuring that crossing the spread (0.10% slippage) is friction-viable. In mid-cap F&O stocks where daily turnover can drop below ₹50 Cr, market impact increases and gap risk expands. Sizing must be scaled inversely to asset idiosyncratic volatility.
- **Turnover Drag:** In lower-tier mid-caps, bid-ask spread crossing and wider delivery auctions consume a higher percentage of ATR. Restricting the universe to NIFTY 50 / NIFTY 100 preserves the edge against statutory taxes (STT, stamp duty, turnover fees).

#### 2. Euan Sinclair Lens (Tail Risk, Gap Distribution & Skewness)
- **Fat-Tail Gap Losses in Mid-Caps:** In our empirical test on the full 178 F&O universe, 2 tranches suffered a 33.47% drawdown primarily due to multi-day gap-downs in mid-caps where the market open price bypassed the stop loss.
- **Downside Protection via Tranche Stratification:** Expanding to NIFTY 100 is economically viable only if tranche sizing is diluted to at least 3 tranches (33% cap) or 4 tranches (25% cap), ensuring that no individual stock failure can cause more than a ~1.0–1.5% account drawdown.

#### 3. Dr. Marcos López de Prado Lens (Universe Stratification & Stationarity)
- **Constituent Stability vs. Churning:** Dynamically ranking by daily turnover without market-cap boundaries causes severe universe instability (158 different stocks entering the Top 50 over 5 years due to one-off speculative volume spikes). By anchoring Path B to official **NIFTY 50 and NIFTY 100 index constituents with F&O linkage**, we ensure index committee governance, institutional sponsorship, and quarterly rebalancing stability with zero lookahead bias.

---

### 4. Empirical Performance Targets (Ground-Truth Benchmarks)

Based on preliminary runs against the 215,495 authentic Bhavcopy daily bars (2021–2026), the expected trade-off spectrum is:

| Metric | Current 29 Blue-Chips | **Variation B1: NIFTY 50 F&O (49 stocks)** | **Variation B2: NIFTY 100 F&O (91 stocks)** | Full 178 F&O Universe (178 stocks) |
| :--- | :---: | :---: | :---: | :---: |
| **Capital Allocation** | 2 Tranches (50% Cap) | **2 Tranches (50% Cap)** | **3 Tranches (33% Cap)** | 5 Tranches (20% Cap) |
| **Base Risk per Trade** | `1.5%` (Sigmoid) | **`1.5%` (Sigmoid)** | **`1.0%` (Sigmoid)** | `0.8%` (Sigmoid) |
| **5-Year Compounding CAGR**| `41.56%` | **`~8.9% – 12.0%`** | **`~4.0% – 8.0%`** | `~3.16%` |
| **Max Portfolio Drawdown** | `5.78%` | **`6.88%`** | **`7.74%`** | `13.72%` |
| **Calmar Ratio** | `7.19` | **`~1.30 – 1.80`** | **`~0.50 – 1.00`** | `0.23` |
| **Historical Positive Frequency**| `86.92%` | **`~71.0% – 75.0%`** | **`~68.0% – 72.0%`** | `75.78%` |
| **Sample Trade Count (5Y)** | 130 trades (~2.17/mo) | **94 trades (~1.57/mo)** | **66 trades (~1.10/mo)** | 128 trades (~2.13/mo) |
| **Deflated Sharpe (DSR)** | `1.000` | **`> 0.90`** | **`> 0.80`** | `0.97` |

---

### 5. Regulatory & Invariant Compliance

- **SEBI Safe Harbor Phrasing:** All metrics phrased descriptively: "Historical Observed MFE/MAE", "Historical Sample Positive Frequency", "Empirical Baseline".
- **Zero-Cash-Sweep Invariant:** Uninvested capital remains strictly in 0.0% cash.
- **Strict Real-Exchange-Data Invariant:** Validated exclusively against official NSE Bhavcopy historical archives in `data/parquet/fo_daily_bars/`.
- **Strict F&O Linkage Invariant:** Every analyzed stock possesses an active, permitted NSE Stock Futures contract.
