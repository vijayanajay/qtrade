# Change & Quantitative Decision Record: 0022 Stratified Liquidity Expansion (Path B)
## Evaluating Stratified Liquidity Tiers on Authentic NSE Bhavcopy Derivatives Data (2021–2026)

### 1. Summary of Changes

- **Requirement Spec**: [`specs/requirements/0022-stratified-liquidity-expansion.md`](file:///d:/Code/qtrade/specs/requirements/0022-stratified-liquidity-expansion.md)
- **Frozen Test Spec**: [`specs/tests/0022-stratified-liquidity-expansion.md`](file:///d:/Code/qtrade/specs/tests/0022-stratified-liquidity-expansion.md)
- **Status**: Complete & Verified (All 4 Gates Passed)

#### Files Added / Modified
1. `src/data/universe.py`:
   - Added official `NIFTY50_FO_SYMBOLS` (49 liquid leaders) and `get_nifty50_fo_symbols()`.
   - Added official `NIFTY100_FO_SYMBOLS` (91 institutional equities) and `get_nifty100_fo_symbols()`.
   - Enforced 100% strict F&O permitted linkage as subsets of `NSE_FO_UNIVERSE_SYMBOLS`.
2. `src/engine/benchmark_runner.py`:
   - Added `run_stratified_liquidity_evaluation(data_dir, output_dir)` executing side-by-side simulations for:
     - Variation B1: NIFTY 50 Liquid F&O (49 stocks, 2 Tranches @ 50% Cap, 1.5% Risk)
     - Variation B2: NIFTY 100 Institutional F&O (91 stocks, 3 Tranches @ 33% Cap, 1.0% Risk)
     - Baseline 3.5 (29 Mega-Caps)
   - Exported comparison artifact to `data/results/stratified_liquidity_comparison.json`.
3. `tests/test_0022_stratified_liquidity_expansion.py`:
   - 5 comprehensive frozen behavioral test scenarios covering tier definitions, B1 empirical metrics, B2 empirical metrics, tail-risk drawdown containment, and comparative scorecard production invariants. All 5 passed.

---

### 2. Empirical Ground-Truth Comparison Matrix (2021 – 2026)

All values evaluated against authentic 5-year parsed NSE Bhavcopy historical archives (`data/parquet/fo_daily_bars` across 215,495 daily bars) with full statutory friction and $0.10\%$ half-spread slippage:

| Metric | Baseline 3.5 (29 Mega-Caps) | **Variation B1: NIFTY 50 F&O (49 stocks)** | **Variation B2: NIFTY 100 F&O (91 stocks)** | Full Unconstrained F&O (178 stocks) |
| :--- | :---: | :---: | :---: | :---: |
| **Capital Allocation** | 2 Tranches (50% Cap) | **2 Tranches (50% Cap)** | **3 Tranches (33% Cap)** | 2 Tranches (50% Cap) |
| **Base Risk per Trade** | `1.5%` (Sigmoid) | **`1.5%` (Sigmoid)** | **`1.0%` (Sigmoid)** | `1.5%` (Sigmoid) |
| **5-Year Compounding CAGR (%)** | **`+41.56%`** | **`+8.90%`** | **`+2.34%`** | `+1.35%` |
| **Max Portfolio Drawdown (%)** | **`5.78%`** | **`6.88%`** | **`7.74%`** | `33.47%` (Severe Tail Ruin) |
| **Calmar Ratio** | **`7.19`** | **`1.29`** | **`0.30`** | `0.04` |
| **Historical Positive Frequency**| **`86.92%`** (113W / 17L) | **`71.28%`** (67W / 27L) | **`69.70%`** (46W / 20L) | `74.29%` |
| **Profit Factor** | **`7.92`** | **`2.65`** | **`1.91`** | `1.21` |
| **Net Expectancy ($E_{net}$)** | **`+1.1951 ATR`** | **`+0.3639 ATR`** | **`+0.1780 ATR`** | `+0.1224 ATR` |
| **Annualized Sharpe Ratio** | **`3.00`** | **`1.27`** | **`0.58`** | `0.18` |
| **Deflated Sharpe (DSR)** | **`1.000`** | **`1.000`** | **`1.000`** | `0.97` |
| **Sample Trade Count (5Y)** | 130 trades (~2.17/mo) | **94 trades (~1.57/mo)** | **66 trades (~1.10/mo)** | 105 trades (~1.75/mo) |
| **OOS Profitable Years** | **5 / 5 years** | **4 / 5 years** | **4 / 5 years** | 3 / 5 years |

---

### 3. Quantitative Council Sign-Off & Economic Insights

#### Dr. Ernest P. Chan Lens (Statistical Edge, Capital Concentration & Sizing)
- **The Concentration Advantage of Pure Mega-Caps:** High capital concentration (50% single position equity cap) delivers exceptional compounding ($41.56\%$ CAGR) only when restricted to the bedrock 29 mega-cap blue chips. These companies possess continuous institutional absorption and deep bid-ask liquidity (> ₹500 Cr daily turnover).
- **Turnover Dilution in Broader Equities:** As the universe expands to NIFTY 100, candidate pullbacks occur in stocks with lower institutional sponsorship. Sizing down to 3 tranches (33% cap) prevents large individual losses, but uninvested cash drag increases, reducing CAGR to $2.34\%$.

#### Euan Sinclair Lens (Expectancy Asymmetry & Tail Risk Containment)
- **Catastrophic Mid-Cap Tail Avoidance:** Unconstrained 50% concentration on all 178 F&O stocks causes a catastrophic **$33.47\%$ drawdown** due to multi-day gap-downs in volatile mid-caps.
- **The Stratification Protection:** Restricting the universe to NIFTY 50 (Variation B1) or NIFTY 100 with 3 tranches (Variation B2) successfully bounds Max Drawdown to **$6.88\%$** and **$7.74\%$**, respectively. Tier stratification eliminates the fat-tail blowout.

#### Dr. Marcos López de Prado Lens (Financial ML Rigor & Universe Governance)
- **Index Committee Governance:** Anchoring the universe to official NIFTY 50 and NIFTY 100 index constituents guarantees that only established corporations with institutional oversight enter the candidate queue, avoiding the speculative volatility of daily volume churners.

---

### 4. Definitive Decision & Permanent Negative Knowledge Record

- **Final Determination by Trader (2026-10-22):**
  - **DECISION:** **Baseline 3.5 (29 Mega-Cap Blue Chips) is permanently locked in** as the active primary production benchmark (**41.56% CAGR**, **5.78% Max DD**, **7.19 Calmar**, **86.92% Win Rate**, **130 trades across 5 years / ~2.17 trades/month**).
  - **PERMANENT NEGATIVE KNOWLEDGE / DISCARD LOG:** All tested universe expansions are formally discarded as mathematically inferior:
    1. **Full 178 F&O Universe (2 Tranches @ 50% Cap):** **DISCARDED**. Produced catastrophic **33.47% Max Drawdown** (₹2.5 Lakhs lost) and **1.35% CAGR** due to high-beta mid-cap overnight gap-downs.
    2. **Full 178 F&O Universe (5 Tranches @ 20% Cap):** **DISCARDED**. While Max DD reduced to 13.72%, CAGR collapsed to **3.16%** due to capital dilution across mediocre setups.
    3. **Variation B2: NIFTY 100 Institutional F&O (91 stocks):** **DISCARDED**. Delivered an unviable **2.34% CAGR** and **0.30 Calmar**.
    4. **Variation B1: NIFTY 50 Liquid F&O (49 stocks):** **DISCARDED**. While safe (6.88% Max DD), its **8.90% CAGR** delivers less than 1/4th the wealth compounding of Baseline 3.5.
  - **Permanent Institutional Guardrail:** Future automated agents and quantitative developers are strictly instructed **NEVER to re-explore expanding the universe into broad mid-caps or diluting mega-cap concentration**. Capital compounding is maximized by holding high-conviction 50% tranches in the deepest institutional mega-caps.
