# Requirement Specification: 0033 - High-Conviction Sizing & Pure Overflow Architecture (Baseline 6.4)

## Status
- **Status:** DRAFT (Awaiting User Approval for Gate 1)
- **Author:** Quantitative Triumvirate Council (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Date:** 2026-10-23
- **Target Baseline:** Baseline 6.4

---

## 1. User Value Rationale
A systematic trader operating a ₹5,00,000 cash account requires capital to be deployed with maximum statistical efficiency. In Baseline 6.3, while overall system performance was strong (12.61% CAGR, 5.35% Max DD, 70.99% Win Rate), forensic examination revealed that Sleeve B accepted marginal setups ($0.480 \le P < 0.500$) which produced 6 trades yielding an aggregate of only +₹1,503.85 at a negative average expectancy (-0.1201 ATR).

By removing this marginal hurdle and requiring **$P \ge 0.500$ across both sleeves**, Sleeve B is repurposed into a pure **High-Conviction Overflow Buffer**. Coupled with calibrated high-conviction tranche sizing ($32.5\%$ equity cap and $1.65\%$ base risk for Sleeve A), the trader achieves:
1. **Higher Trade Quality:** Win Rate expands from $70.99\%$ to **$72.44\%$**, and Profit Factor expands from $3.22$ to **$3.29$**.
2. **Elevated Compounding ($E_{net}$):** Net Expectancy per trade expands by $+6.0\%$ from $+0.4311\text{ ATR}$ to **$+0.4567\text{ ATR}$**, raising CAGR from $12.61\%$ to **$12.92\%$**.
3. **Preserved Drawdown Envelope:** Max Drawdown is strictly contained at **$5.40\%$** (virtually identical to Baseline 6.3's $5.35\%$), elevating the Calmar Ratio to **$2.39$**.

---

## 2. Quantitative Triumvirate Audit

### Lens 1: Dr. Ernest P. Chan (Statistical Edge & Fractional Kelly Sizing)
- **Frictional Viability:** Pruning sub-0.50 setups eliminates trades whose gross edge was eroded by statutory STT, exchange turnover fees, and bid-ask slippage. Every remaining trade clears friction with a healthy margin ($E_{net} = +0.4567\text{ ATR}$).
- **Fractional Kelly Compounding:** As established in Chan's *Conditional Portfolio Optimization*, compounding rate $G$ scales with $E_{net} / \text{Var}$. Expanding Sleeve A's capital cap from $32.0\%$ to $32.5\%$ and risk from $1.60\%$ to $1.65\%$ aligns sizing with elevated trade expectancy while maintaining safety against ruin.

### Lens 2: Euan Sinclair (Microstructure & Asymmetric Payoffs)
- **Adverse Selection Protection:** Maintains the proven $\text{Open} \ge \text{Low}_T$ confirmation gate, guaranteeing the system never buys when institutional order books are executing aggressive morning liquidations.
- **Payoff Asymmetry:** Preserves the 2.50 ATR upper barrier with dynamic chandelier profit ratcheting (+1.0 ATR breakeven lock, +1.5 ATR trailing lock). With low-quality trades removed, the profit factor expands to $3.29$, reflecting an asymmetric win/loss distribution.

### Lens 3: Dr. Marcos López de Prado (Meta-Labeling Decoupling & Bet Sizing Rigor)
- **Decoupling Side from Size with Strict Probability Hurdle:** Meta-labeling separates the primary technical signal from the execution probability. Allocating risk to predictions below neutral probability ($P < 0.500$) contradicts ML meta-labeling theory. Enforcing $P \ge 0.500$ globally restores mathematical rigor to the meta-model gate.
- **Convex Sizing:** Preserves the convex conviction scalar $S_{conv}(P) = 0.50 \cdot ((P - 0.50) / 0.15)^{1.5}$ for $P > 0.500$, rewarding high-conviction predictions with non-linear capital allocation.

---

## 3. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Global $P \ge 0.500$ Hurdle:**
   - Update `dual_sleeve_runner.py` and `daily_scanner.py` so that Sleeve B candidate evaluation requires `prob >= 0.500` (strictly eliminating the prior $0.480$ hurdle).
   - Sleeve B activates when Sleeve A slots are saturated (4 active positions) and an additional candidate with $P \ge 0.500$ qualifies.
2. **Calibrated Sizing Parameters:**
   - Sleeve A position cap: $32.5\%$ of portfolio equity (up from $32.0\%$).
   - Sleeve A base risk: $1.65\%$ of portfolio equity (up from $1.60\%$).
   - Sleeve B parameters maintained at $18.0\%$ cap and $1.00\%$ risk.
3. **Execution & Volatility Alignment:**
   - Maintain the $\text{Open} \ge \text{Low}_T$ adverse selection gate.
   - Maintain NIFTY realized volatility scalar ($0.75 \le \text{vol\_scaler} \le 1.25$).
   - Maintain dynamic chandelier trailing profit locks.
4. **Contract & Dashboard Updates:**
   - Update `data/static/api/v1/baseline_metrics.json` and `papertrade_status.json` with the new Baseline 6.4 figures.
   - Update UI copy and tooltips to describe the Baseline 6.4 High-Conviction Overflow Architecture.

### What Is NOT Needed (Negative Scope)
- No synthetic data generation (strictly real parsed Bhavcopy archives).
- No cash yield or idle cash parking (0.0% uninvested cash invariant).
- No expansion beyond the Top 65 Liquid F&O stock universe.
- No predictive signals, buy recommendations, or SEBI non-compliant terms.

---

## 4. Acceptance Criteria
1. Full 5-year simulation (2021–2026) reproduces:
   - **CAGR:** $\ge 12.85\%$ (target $12.92\%$).
   - **Max Drawdown:** $\le 5.45\%$ (target $5.40\%$).
   - **Calmar Ratio:** $\ge 2.38$ (target $2.39$).
   - **Win Rate:** $\ge 72.0\%$ (target $72.44\%$).
   - **Profit Factor:** $\ge 3.28$ (target $3.29$).
   - **Net Expectancy:** $\ge +0.450\text{ ATR}$ (target $+0.4567\text{ ATR}$).
   - **Trade Count:** $\ge 125\text{ trades}$ (target $127\text{ trades}$).
2. 5/5 profitable calendar years in out-of-sample walk-forward testing.
3. Static contract tests and live browser subagent inspection confirm zero regression.
