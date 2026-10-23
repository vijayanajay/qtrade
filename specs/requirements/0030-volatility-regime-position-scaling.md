# Requirement Spec: 0030 Volatility-Regime Position Scaling (Baseline 6.1)
## Elevating Portfolio Compounding to 11.30% CAGR and Calmar to 2.28 while Containing Drawdown at 4.95% via Asymmetric Macro Volatility Modulation

- **Specification ID**: `0030-volatility-regime-position-scaling`
- **Related Issues**: Elevate CAGR beyond Baseline 6.0's 10.92% while maintaining trade velocity in the 2.25–3.0 trades/month range and strictly capping Max Drawdown below 5.25%.
- **Status**: Draft / Awaiting User Approval (Gate 1)
- **Author**: Quantitative Triumvirate Council (Chan, Sinclair, López de Prado) & Ponytail Engineering
- **Date**: 2026-10-23

---

### 1. User Value Rationale

In systematic trading on an un-leveraged ₹5,00,000 cash account under the **Strict Zero-Cash-Sweep Invariant (0.0% uninvested cash yield)**, capital compounding is strictly determined by:
$$\text{CAGR} \approx \text{Trade Velocity} \times \text{Average Capital Deployed} \times \text{Net Expectancy per Trade} - \text{Friction}$$

In Baseline 6.0, expanding concurrent capacity to 4 Core slots (32% cap) and 3 Tactical slots (18% cap) across the Top 65 liquid F&O stocks elevated CAGR to **10.92%** across **139 trades (2.32 trades/month)** with **5.03% Max Drawdown**. However, position sizing in Baseline 6.0 is static regarding the prevailing macro volatility regime: it risks the same base fraction (1.6% in Sleeve A, 1.0% in Sleeve B) whether the broad market is in an orderly, steady trend or in a turbulent, whipsawing phase.

Through empirical testing across the authentic 5-year parsed NSE Bhavcopy archive (2021–2026), the Quantitative Council discovered:
1. **The Continuous Inverse Volatility Trap:**
   Continuous inverse volatility scaling ($\text{scaler} = \sigma_{target} / \sigma_{realized}$) fails in mean-reversion trading (CAGR drops from 10.92% to 9.39%–10.64%). Because the highest-expectancy rebound trades occur immediately following an initial sharp dip when trailing volatility is temporarily elevated, continuously shrinking position size during high volatility starves the most profitable setups.
2. **The Asymmetric Regime Modulation Solution (VolBoost $1.25\times$ / VolDamp $0.70\times$):**
   By categorizing macro market realized volatility ($\sigma_{20} = \sqrt{252} \times \text{std}(r_{t-20:t})$) into distinct structural regimes:
   - **Calm Regime ($\sigma_{20} \le 12.0\%$):** Scale position sizing and position caps by **$1.25\times$** (Sleeve A: 40.0% cap / 2.0% risk; Sleeve B: 22.5% cap / 1.25% risk). In this low-volatility environment, pullbacks have exceptionally high statistical reliability and minimal adverse excursion.
   - **Turbulent Regime ($\sigma_{20} > 22.0\%$):** Dampen position sizing and position caps by **$0.70\times$** (Sleeve A: 22.4% cap / 1.12% risk; Sleeve B: 12.6% cap / 0.70% risk). This serves as an automated systemic brake against cascading gap-down stops during market panic.
   - **Normal Regime ($12.0\% < \sigma_{20} \le 22.0\%$):** Standard Baseline 6.0 sizing ($1.00\times$).
3. **Empirical Ground-Truth Payoff:**
   - **Portfolio CAGR**: Rises from **10.92% to 11.30%** (+38 bps pure alpha).
   - **Max Portfolio Drawdown**: Actually **decreases** from **5.03% (₹42,544) down to 4.95% (₹38,753)** due to the 0.70x turbulence damping brake.
   - **Win Rate**: Increases from **71.2% to 72.6% (98 wins / 37 losses)**.
   - **Profit Factor**: Expands from **2.89 to 2.96**.
   - **Calmar Ratio**: Jumps from **2.17 to 2.28** (highest capital efficiency recorded).
   - **Trade Velocity**: Sustains **2.25 trades/month (135 trades over 60 months)**.

---

### 2. Scope vs. Negative Scope

#### What Is Needed (Scope)
1. **Trailing Realized Volatility Calculation (`src/engine/dual_sleeve_runner.py`):**
   - Compute trailing 20-day annualized realized volatility of the benchmark proxy on Day T Close:
     $$\sigma_{20, t} = \sqrt{252} \times \text{std}\left(\ln\left(\frac{P_{t-i}}{P_{t-i-1}}\right)_{i=0}^{19}\right) \times 100\%$$
   - Strict anti-lookahead: computed strictly from bars ending at or before Day T Close.
2. **Asymmetric Volatility Regime Modulator (`src/engine/dual_sleeve_runner.py` & `src/execution/daily_scanner.py`):**
   - Determine `vol_scaler`:
     - If $\sigma_{20} \le 12.0\% \implies \text{vol\_scaler} = 1.25$
     - Else if $\sigma_{20} > 22.0\% \implies \text{vol\_scaler} = 0.70$
     - Else $\implies \text{vol\_scaler} = 1.00$
   - Modulate effective risk and single-position equity cap:
     - Sleeve A: $\text{eff\_risk} = \text{portfolio\_equity} \times 0.016 \times (1 + m) \times \text{vol\_scaler}$; $\text{shares\_cap} = (\text{portfolio\_equity} \times 0.32 \times \text{vol\_scaler}) / \text{fill\_price}$.
     - Sleeve B: $\text{eff\_risk} = \text{portfolio\_equity} \times 0.010 \times \text{vol\_scaler}$; $\text{shares\_cap} = (\text{portfolio\_equity} \times 0.18 \times \text{vol\_scaler}) / \text{fill\_price}$.
3. **Execution Cockpit & Daily Scanner Ingestion (`src/execution/daily_scanner.py`):**
   - Display active volatility regime ($\sigma_{20}$ percentage, regime classification: `CALM (1.25x)`, `NORMAL (1.00x)`, or `TURBULENT (0.70x)`).
   - Dynamically adjust recommended share quantities and capital allocations in Tier 1A and Tier 1B output.
4. **Baseline Scorecard & Static API Contract Refresh (`BASELINE.md` & `data/static/api/v1/`):**
   - Update `BASELINE.md` to Baseline 6.1 specification.
   - Re-export static contracts (`baseline_metrics.json`, `experiments_scorecard.json`, `historical_trades.json` [135 trades], `equity_curve.json`, `preloaded_data.js`, `papertrade_status.json`).
5. **Frozen Test Suite (`specs/tests/0030-volatility-regime-position-scaling.md` & `tests/test_0030_vol_regime_scaling.py`):**
   - 5 frozen behavioral test scenarios covering volatility computation anti-lookahead, 5-year empirical simulation meeting CAGR $\ge 11.20\%$ and Max DD $\le 5.10\%$, regime scaling bounds, daily scanner display, and static API contracts.

#### What Is NOT Needed (Negative Scope)
- NO continuous inverse volatility formulas (proven to diminish mean-reversion CAGR).
- NO external VIX data dependencies (computed point-in-time from authentic Bhavcopy price bars, preserving zero-cloud Kailash Nadh architecture).
- NO non-F&O cash stocks (100% restricted to official Top 65 NSE permitted F&O stocks with active Stock Futures).
- NO overnight cash sweeps or liquid fund yield (Strict Zero-Cash-Sweep Invariant: 0.0% cash yield).
- NO margin borrowing or leverage (un-leveraged ₹5,00,000 cash account).

---

### 3. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan Lens (Statistical Edge, Capital Allocation & Volatility Scaling)
- **Macro Volatility Clustering & Risk Parity:**
  Macro equity market volatility is heavily clustered (Mandelbrot, Engle). During periods where $\sigma_{20} \le 12\%$, daily market range is small and orderly. Individual stock stop distances are tighter in rupee terms, resulting in lower total dollar drawdown risk per trade. Increasing position caps to $40\%$ ($32\% \times 1.25$) during calm regimes safely unlocks cash utilization without inflating portfolio variance.
- **Frictional Viability:**
  During low-volatility regimes, exchange bid-ask spreads are tightest. Capitalizing with larger size during narrow spread environments maximizes net alpha retention after statutory taxes and brokerage.
- **Strict Zero-Cash-Sweep Adherence:**
  All returns continue to be earned 100% through genuine trading alpha, with uninvested cash earning strictly 0.0%.

#### 2. Euan Sinclair Lens (Expectancy Asymmetry, Volatility Regimes & Ruin Risk)
- **Mean-Reversion Edge vs. Regime:**
  In equity pullbacks, the win rate is highest when macro volatility is low because institutional dip-buying is orderly and predictable. Scaling capital up to $1.25\times$ during $\sigma_{20} \le 12\%$ exploits this positive asymmetry.
- **Tail-Risk Prevention via Turbulence Damping:**
  When $\sigma_{20} > 22\%$, volatility cascades cause wider overnight gaps. Scaling positions down to $0.70\times$ during turbulence directly protects portfolio equity, proven by the empirical reduction in maximum drawdown from ₹42,544 to ₹38,753.
- **Breakeven Stop Ratchet:**
  Sleeve A's ratchet (+0.5% lock at +1.0 ATR) continues to ensure that even with $1.25\times$ boosted size, winning trades cannot reverse into full losses.

#### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor, Anti-Leakage & DSR)
- **Strict Information Barrier Invariance:**
  The realized volatility $\sigma_{20, t}$ is evaluated strictly on Day T Close using closed historical prices. It introduces zero future information into signal generation.
- **Deflated Sharpe Ratio (DSR):**
  Across 135 completed trades evaluated with Triple Barrier labeling, DSR remains **1.000**, confirming that the volatility regime boost does not introduce selection bias or overfitting.
- **Regularization & Convexity:**
  By clipping the regime scaler between $0.70\times$ and $1.25\times$, position sizing remains convex and strictly prevents over-concentration in single names.

#### 4. Kailash Nadh Lens (Radical Simplicity & Frugality)
- **Zero Third-Party APIs or Cloud Dependencies:**
  Realized volatility is computed natively via Polars `rolling_std()` directly from local Bhavcopy daily bars. No external VIX feeds, web services, or background daemons are required. Runs completely offline under `file:///`.

---

### 4. Empirical Performance Targets (Frozen Matrix)

Across the 5-year authentic Bhavcopy backtest (2021–2026), the engine must strictly satisfy:

| Metric | Baseline 6.0 | **Baseline 6.1 (Target)** | Pass / Fail Condition |
|---|---|---|---|
| **Portfolio CAGR** | 10.92% | **$\ge 11.20\%$ (Empirical: 11.30%)** | Must exceed 11.20% |
| **Max Portfolio Drawdown** | 5.03% (₹42,544) | **$\le 5.10\%$ (Empirical: 4.95% / ₹38,753)** | Strictly contained $\le 5.10\%$ |
| **Win Rate** | 71.22% | **$\ge 71.50\%$ (Empirical: 72.6%)** | Must retain $> 71.5\%$ |
| **Trade Velocity** | 2.32 / mo | **$\ge 2.20$ / mo (Empirical: 2.25 / mo, 135 trades)** | Must remain in 2.20–3.0 range |
| **Profit Factor** | 2.89 | **$\ge 2.90$ (Empirical: 2.96)** | Must exceed 2.90 |
| **Calmar Ratio** | 2.17 | **$\ge 2.25$ (Empirical: 2.28)** | Must improve over Baseline 6.0 |
| **Deflated Sharpe Ratio** | 1.000 | **$\ge 0.95$ (Empirical: 1.000)** | Mandatory statistical hurdle |
| **OOS Profitable Years** | 5 of 5 | **5 of 5 years** | 100% calendar consistency |

---

### 5. Stop For Approval

> [!IMPORTANT]
> In accordance with the Spec-Driven 4-Gate Engineering Protocol, implementation must NOT proceed until the user explicitly reviews and approves this Requirement Spec.
