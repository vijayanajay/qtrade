# Gate 2 Test Spec: 0005-sector-momentum-experiment

## Title
Frozen Golden Eval & Test Scenarios: Relative Sector Strength Filter (RSS) for Breakout Validation

- **Target Requirement Spec:** [specs/requirements/0005-sector-momentum-experiment.md](file:///d:/Code/qtrade/specs/requirements/0005-sector-momentum-experiment.md)
- **Target Test File:** `tests/test_sector_momentum.py`
- **Execution Rule:** Once approved by the user, this test spec is **FROZEN**. Scenarios, invariants, and assertions cannot be relaxed or altered during Gate 3 TDD coding to make broken code pass.

---

## 1. Quantitative Triumvirate Golden Invariants

| Quantitative Lens | Invariant Under Test | Pass / Fail Condition |
|---|---|---|
| **Dr. Ernest P. Chan** | Deterministic Sector Mapping | Top 100 NSE stocks map deterministically to canonical sectoral indices (`NIFTY BANK`, `NIFTY IT`, `NIFTY METAL`, `NIFTY AUTO`, `NIFTY PHARMA`, `NIFTY FMCG`). Unmapped stocks cleanly default to `"NIFTY 500"`. |
| **Dr. Ernest P. Chan** | Relative Sector Strength Formula | $\text{RSS}_T = \text{Return}_{5d}(Sector)_T - \text{Return}_{5d}(NIFTY)_T$. Output matches exact percentage point excess return ($|\Delta| < 10^{-5}$). |
| **Dr. Marcos López de Prado** | Strict Anti-Lookahead Isolation | Trailing 5-day return uses strictly closed historical closes $[T-5, T]$. Day $T+1$ open/close mutations produce zero change in Day $T$ RSS values. |
| **Dr. Marcos López de Prado** | Multi-Trial DSR Accounting | Backtest evaluation explicitly sets $N_{\text{trials}} = 3$ in Bailey & López de Prado (2014) DSR calculation to penalize for multiple testing. |
| **Euan Sinclair** | Selective Trade Execution Gate | A candidate breakout proposal on Day $T$ is executed if and only if $\text{RSS}_T > 0.0$. Stocks in underperforming sectors ($\text{RSS}_T \le 0.0$) are strictly rejected. |

---

## 2. Frozen Behavioral Test Scenarios

### Scenario 1: Canonical Stock-to-Sector Index Mapping
- **Given** sample liquid NSE tickers across core economic sectors:
  - Banks: `HDFCBANK`, `ICICIBANK`, `SBIN`, `KOTAKBANK`, `AXISBANK`.
  - Information Technology: `TCS`, `INFY`, `WIPRO`, `HCLTECH`.
  - Metals & Mining: `TATASTEEL`, `JINDALSTEL`, `HINDALCO`.
  - Pharmaceuticals: `SUNPHARMA`, `DRREDDY`, `CIPLA`.
  - Automobiles: `MARUTI`, `TATAMOTORS`, `M&M`.
  - Fast-Moving Consumer Goods: `HINDUNILVR`, `ITC`, `NESTLEIND`.
  - Diversified / Conglomerates: `LT`, `RELIANCE`.
- **When** mapped via `get_stock_sector(symbol)`:
- **Then**:
  - Banks map to `"NIFTY BANK"`.
  - IT stocks map to `"NIFTY IT"`.
  - Metal stocks map to `"NIFTY METAL"`.
  - Pharma stocks map to `"NIFTY PHARMA"`.
  - Auto stocks map to `"NIFTY AUTO"`.
  - FMCG stocks map to `"NIFTY FMCG"`.
  - Diversified / unlisted mapping defaults to `"NIFTY 500"`.

---

### Scenario 2: Relative Sector Strength (RSS) Mathematical Precision
- **Given** daily close prices over a 6-session sequence ($T-5$ to $T$):
  - `NIFTY IT`: Close at $T-5$ = 30,000.0, Close at $T$ = 31,500.0 ($\text{Return}_{5d} = \frac{31,500 - 30,000}{30,000} = +0.0500$ or $+5.0\%$).
  - `NIFTY AUTO`: Close at $T-5$ = 15,000.0, Close at $T$ = 14,850.0 ($\text{Return}_{5d} = \frac{14,850 - 15,000}{15,000} = -0.0100$ or $-1.0\%$).
  - Benchmark `NIFTY 50`: Close at $T-5$ = 20,000.0, Close at $T$ = 20,400.0 ($\text{Return}_{5d} = \frac{20,400 - 20,000}{20,000} = +0.0200$ or $+2.0\%$).
- **When** computed through `compute_relative_sector_strength()`:
- **Then**:
  - `NIFTY IT` excess return:
    $$\text{RSS}(\text{NIFTY IT}) = 0.0500 - 0.0200 = +0.0300 \quad (+3.0\%)$$
  - `NIFTY AUTO` excess return:
    $$\text{RSS}(\text{NIFTY AUTO}) = -0.0100 - 0.0200 = -0.0300 \quad (-3.0\%)$$
  - Returns match exact values ($|\Delta| < 10^{-5}$).

---

### Scenario 3: Anti-Lookahead Closed-Window Seam
- **Given** a 10-day time series of sector and benchmark closes:
  - Day $T$ is session index 5.
  - Day $T+1$ is session index 6.
- **When** Day $T$ RSS is evaluated:
- **Then**:
  - Mutating Day $T+1$ closes (e.g. changing benchmark close from 20,500 to 18,000) produces zero change in Day $T$ RSS values.
  - Calculation strictly uses closed window $[T-5, T]$.

---

### Scenario 4: Breakout Trade Filtration by Relative Sector Tide
- **Given** 3 candidate breakout stocks proposed on Day $T$ close:
  - Candidate 1: `TCS` (Sector: `NIFTY IT`, RSS = $+0.0300 > 0$).
  - Candidate 2: `MARUTI` (Sector: `NIFTY AUTO`, RSS = $-0.0300 \le 0$).
  - Candidate 3: `ICICIBANK` (Sector: `NIFTY BANK`, RSS = $+0.0150 > 0$).
- **When** `filter_by_sector_momentum(candidates_df, sector_rss_map)` is applied:
- **Then**:
  - `TCS` and `ICICIBANK` are accepted for execution.
  - `MARUTI` is rejected due to lagging sector tide.
  - Filtered output length equals 2.
  - Rejection count equals 1.
  - The rejection reason in the audit log states `"Sector lagging benchmark: NIFTY AUTO RSS <= 0"`.

---

### Scenario 5: Multi-Trial DSR Accounting ($N_{\text{trials}} = 3$) & Win Rule Evaluation
- **Given** experiment backtest results for the Sector Momentum filter:
  - Baseline Sharpe = 1.20, Experiment Sharpe = 1.45.
  - Number of trades $N = 380$, Skewness = $-0.35$, Kurtosis = 3.90.
- **When** evaluated through `evaluate_sector_momentum_experiment()`:
- **Then**:
  - DSR is computed using $N_{\text{trials}} = 3$ (penalizing for testing baseline, meta-labeling, and sector momentum).
  - The expected maximum Sharpe benchmark under the null hypothesis ($SR^*$) is strictly greater than 0:
    $$SR^*(N_{\text{trials}}=3) > SR^*(N_{\text{trials}}=1) = 0.0$$
  - Verification that the penalization reflects Bailey & López de Prado (2014) equation correctly.
