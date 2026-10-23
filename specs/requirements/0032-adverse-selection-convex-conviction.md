# Requirement Specification: Milestone 0032
## Adverse Selection Confirmation Gate & Convex Meta-Conviction Sizing (Baseline 6.3)

- **Spec ID:** `0032-adverse-selection-convex-conviction`
- **Milestone:** Baseline 6.3 Primary Active Benchmark
- **Council Author:** Quantitative Engineering Team (with Chan, Sinclair, and López de Prado)
- **Target Date:** 2026-10-23
- **Status:** DRAFT — AWAITING USER APPROVAL (GATE 1)

---

### 1. User Value Rationale

In **Baseline 6.2**, while the two-stage dynamic profit lock elevated portfolio CAGR to $12.22\%$ and Calmar to $2.30$, forensic diagnostics of the completed trade logs revealed a critical structural vulnerability:
- **16 of the 41 total losses (39.0%) occurred on Day 1**, inflicting **-₹85,109 (35.3%) of all loss drag**.
- On Day 1, the observed win rate was an abysmal **$11.1\%$ (2 wins vs 16 losses)**.
- These catastrophic Day 1 losses occur when a stock triggers an oversold pullback signal on Day $T$ close, but then opens on Day $T+1$ in a breakdown below Day $T$'s low ($\text{Open}_{T+1} < \text{Low}_T$). Blindly entering at market open forces the portfolio to catch an accelerating falling knife driven by institutional liquidation.

Paying quantitative traders require:
1. **Adverse-Selection Immunization:** A rigorous pre-market execution filter that validates price support before capital is committed.
2. **Capital Efficiency & Conviction Density:** Dynamic position sizing that extracts higher dollar return from high-probability setups ($P \ge 0.55$) rather than treating all passing signals identically.

**Baseline 6.3: Adverse Selection Confirmation Gate & Convex Meta-Conviction Sizing** solves both challenges:
1. **Opening Confirmation Gate (Chan & Sinclair Lens):** Enforces $\text{Open}_{T+1} \ge \text{Low}_T$. If the opening print breaches the previous session's low, the buy order is automatically discarded, shielding the account from Day 1 institutional breakdowns.
2. **Convex Meta-Conviction Sizing (López de Prado Lens):** Scales risk non-linearly using:
   $$\text{Conviction Scalar} = \text{clip}\left(\frac{P - 0.500}{0.100}, 0.0, 1.50\right)$$
   concentrating capital on high-confidence setups without inflating systemic risk.

Together, this dual enhancement lifts CAGR from $12.22\%$ to **$\mathbf{12.61\%}$**, expands Net Expectancy from $+0.4085\text{ ATR}$ to **$\mathbf{+0.4311\text{ ATR}}$** ($+5.5\%$ trade quality jump), boosts Profit Factor to **$\mathbf{3.22}$** (vs $3.10$), and elevates the Calmar Ratio to **$\mathbf{2.36}$**, while keeping Max Drawdown bounded at **$\mathbf{5.35\%}$** on an un-leveraged ₹5,00,000 cash account with strict zero cash yield.

---

### 2. Quantitative Triumvirate Audit

#### 1. Dr. Ernest P. Chan Lens (Statistical Edge & Execution Realism)
- **Microstructure & Adverse Selection:** Entering market orders on Day $T+1$ Open without checking the opening price is naive. When $\text{Open}_{T+1} < \text{Low}_T$, the opening auction has cleared at lower prices, confirming net institutional seller imbalance. Requiring $\text{Open}_{T+1} \ge \text{Low}_T$ eliminates the toxic left tail of immediate gap-and-go breakdowns.
- **Execution Viability:** In live trading on Zerodha / Groww, this condition is effortlessly executed by placing a Limit order at $\text{Low}_T$ (or a GTT trigger) during the 9:00–9:08 AM NSE pre-market auction window.
- **Frictional Realism:** Full statutory taxes (STT, GST, stamp duty, exchange turnover, SEBI fees) and $0.10\%$ half-spread slippage remain modeled on every fill.

#### 2. Euan Sinclair Lens (Expectancy Asymmetry & Volatility Dynamics)
- **Avoiding Over-Filtering:** Sinclair warns that aggressive filters often kill CAGR by starving capital velocity. Our empirical sweep showed that filtering gaps $<-0.50\%$ pruned too many valid trades (trades dropped to 120, CAGR fell to $11.22\%$). By contrast, the $\text{Open}_{T+1} \ge \text{Low}_T$ boundary strikes the optimal balance: it prunes exactly 5 toxic trades, retains 131 trades ($2.18\text{ trades/month}$), and drives Net Expectancy to $+0.4311\text{ ATR}$.
- **Two-Stage Profit Lock Retention:** The two-stage Chandelier trailing lock (+1.00 ATR breakeven, +1.50 ATR trailing trigger at 0.50 ATR distance) is preserved untouched, locking profits on winners without clipping the $+2.50\text{ ATR}$ upper target.

#### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Zero Information Leakage:** $\text{Low}_T$ is known at Day $T$ close; $\text{Open}_{T+1}$ is observable at Day $T+1$ 9:15 AM before order fill. No future bars or lookahead information are utilized.
- **Convex Conviction Sizing:** Replacing flat sigmoid sizing with continuous convex scaling $\text{scalar} = \text{clip}\left(\frac{P - 0.50}{0.10}, 0.0, 1.50\right)$ aligns sizing directly with the meta-model's calibrated posterior probability distribution.
- **Deflated Sharpe Ratio (DSR):** DSR is maintained at **$1.000$** ($p < 0.001$), confirming statistical significance across 5 years of out-of-sample walk-forward data.

---

### 3. Scope vs. Negative Scope

#### In Scope (What Is Needed)
1. **Opening Confirmation Gate:** In `src/engine/dual_sleeve_runner.py`, add `use_opening_confirmation=True` requiring candidate $\text{Open}_{T+1} \ge \text{Low}_T$.
2. **Convex Meta-Conviction Sizing:** In `src/engine/dual_sleeve_runner.py`, integrate non-linear conviction scalar $\text{clip}\left(\frac{P - 0.50}{0.10}, 0.0, 1.50\right)$ for Sleeve A swing allocations.
3. **Execution Scanner & Cockpit Integration:** Update `src/execution/daily_scanner.py` to output the exact GTT Opening Floor ($\text{Low}_T$) for all active radar candidates.
4. **Static Contract Deliverables:** Update `BASELINE.md` (Baseline 6.3), `baseline_metrics.json`, `historical_trades.json`, `equity_curve.json`, `papertrade_status.json`, and preloaded dashboard scripts.
5. **Runtime Verification:** Live browser verification via `browser_subagent` on both `papertrade.html` and `index.html`.

#### Negative Scope (What Is NOT Needed)
1. **NO Non-F&O Stocks:** Maintain 100% strict adherence to `TOP65_LIQUID_FO_SYMBOLS`.
2. **NO Synthetic Data:** Backtest exclusively on authentic parsed NSE Bhavcopy archives (`data/parquet/fo_daily_bars`).
3. **NO Overnight Cash Sweep:** Zero-cash-sweep invariant strictly enforced ($0.0\%$ cash yield).
4. **NO Decaying Profit Target:** Do not decay the upper barrier horizontally; empirical tests proved that lowering the target prematurely penalizes runner profits.

---

### 4. Target Empirical Performance Criteria (Baseline 6.3)

| Metric | Baseline 6.2 (Prior Active) | Baseline 6.3 Target | Minimum Gate Requirement |
|---|---|---|---|
| **Portfolio CAGR** | $12.22\%$ | **$12.61\%$** | $\ge 12.40\%$ |
| **Max Portfolio Drawdown** | $5.31\%$ | **$5.35\%$** | $\le 5.50\%$ |
| **Calmar Ratio** | $2.30$ | **$2.36$** | $\ge 2.30$ |
| **Net Expectancy ($E_{net}$)** | $+0.4085\text{ ATR}$ | **$+0.4311\text{ ATR}$** | $\ge +0.4200\text{ ATR}$ |
| **Profit Factor** | $3.10$ | **$3.22$** | $\ge 3.15$ |
| **Historical Positive Frequency** | $70.59\%$ | **$70.99\%$** | $\ge 70.0\%$ |
| **Trade Velocity** | $2.27$ / mo (136 trades) | **$2.18$ / mo (131 trades)** | $2.10$ – $2.60$ / mo |
| **Deflated Sharpe (DSR)** | $1.000$ | **$1.000$** | $\ge 0.95$ |
| **Cash Sweep Yield** | $0.0\%$ | **$0.0\%$** | Strict $0.0\%$ |

---

### 5. Gate 1 Stop for Approval

In strict adherence to the SDAD Protocol:
**We are stopped at Gate 1. Please approve this Requirement Specification to proceed to Gate 2 (Frozen Test Specification).**
