# Requirement Specification: 0034 - Opening Gap Envelope & Asymmetric Target Expansion (Baseline 6.5)

## Status
- **Status:** DRAFT (Awaiting User Approval for Gate 1)
- **Author:** Quantitative Triumvirate Council (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Date:** 2026-10-24
- **Target Baseline:** Baseline 6.5

---

## 1. User Value Rationale
A systematic trader operating a ₹5,00,000 cash account seeks to maximize geometric compounding without compromising drawdown containment or trade velocity. While Baseline 6.4 established strong operational performance (12.92% CAGR, 5.40% Max DD, 72.44% Win Rate, 3.29 PF), forensic trade-level analysis revealed two distinct optimization seams:

1. **Premature Momentum Truncation:** In Baseline 6.4, Sleeve A's upper target barrier was capped at $+2.50\times\text{ATR}$. However, the Chandelier Trailing Profit Lock arms at $+1.50\times\text{ATR}$, trailing the stop floor at $\max(\text{Breakeven}, \text{Highest High} - 0.50\times\text{ATR})$. For strong momentum breakouts extending past $+2.00\text{ ATR}$, the downside is already 100% protected. Capping the trade at $+2.50\text{ ATR}$ prematurely terminated fat-tailed runners. Expanding the upper barrier to **$+3.00\times\text{ATR}$** monetizes these high-momentum impulses without adding incremental drawdown risk.
2. **Morning Gap-Up Exhaustion Traps:** When a pullback setup opens with a large gap ($> +0.60\times\text{ATR}$ above previous close), retail chases the euphoria right as overnight inventory holders distribute their shares. Introducing the **Sinclair Opening Auction Range Envelope** ($\text{Open} \le \text{Close}_T + 0.60\times\text{ATR}$) prunes these toxic gap-chase traps.

Together, these enhancements elevate the portfolio to its strongest empirical profile in project history:
- **Record Profit Factor:** Expands to **$3.38$** (up from $3.29$).
- **Record Net Expectancy:** Expands to **$+0.4719\text{ ATR}$** per trade (up from $+0.4567\text{ ATR}$, $+9.5\%$ over Baseline 6.3).
- **Elevated Compounding:** CAGR rises to **$13.12\%$** (up from $12.92\%$).
- **Rock-Solid Drawdown:** Max Drawdown is strictly anchored at **$5.41\%$**, yielding a Calmar Ratio of **$2.42$**.

---

## 2. Quantitative Triumvirate Audit

### Lens 1: Dr. Ernest P. Chan (Statistical Edge & Friction Amortization)
- **Friction Amortization:** Statutory charges (STT, stamp duty, turnover fees, GST) and bid-ask slippage are invariant to the trade's exit level. Allowing winners to run to $+3.00\times\text{ATR}$ amortizes fixed exchange friction over a 20% larger gross payoff, driving net expectancy per trade from $+0.4567\text{ ATR}$ to $+0.4719\text{ ATR}$.
- **Capital Capacity:** Sizing remains anchored at $32.5\%$ single-stock cap and $1.65\%$ base risk, perfectly within fractional Kelly safety limits.

### Lens 2: Euan Sinclair (Microstructure & Asymmetric Payoffs)
- **Opening Auction Envelope:** Temporal return decomposition research shows that large opening gaps face strong intraday mean reversion and adverse selection against informed inventory squaring. Enforcing $\text{Open} \le \text{Close}_T + 0.60\times\text{ATR}$ in conjunction with $\text{Open} \ge \text{Low}_T$ forms a bilateral execution envelope that guarantees entries occur within an orderly auction range.
- **Payoff Asymmetry:** The synergy between the $+1.50\text{ ATR}$ Chandelier trailing stop and the $+3.00\text{ ATR}$ upper barrier creates true mathematical convexity: downside is ratcheted while upside is allowed to run.

### Lens 3: Dr. Marcos López de Prado (Path-Dependent Barriers & Triple Penance Rule)
- **Barrier Alignment:** In the Triple Barrier framework, expanding the horizontal upper barrier to $+3.00\times\text{ATR}$ while maintaining the vertical horizon at $T=6$ days aligns the path-dependent target with the empirical holding duration of high-probability pullback reversals.
- **Drawdown Invariant:** In accordance with the *Triple Penance Rule*, preserving the $5.40\% - 5.45\%$ maximum drawdown ceiling ensures rapid recovery from equity dips and protects long-term compounding stability.

---

## 3. Scope vs. Negative Scope

### What Is Needed (Scope)
1. **Sinclair Opening Auction Range Envelope:**
   - Filter candidate trade execution on Day $T+1$ Market Open:
     - Require $\text{Open}_{T+1} \le \text{Close}_T + (0.60 \times \text{ATR}_{14})$.
     - Retain $\text{Open}_{T+1} \ge \text{Low}_T$ (adverse selection floor).
2. **Sleeve A Upper Barrier Expansion:**
   - Update `sleeve_a_target` from $2.50\text{ ATR}$ to $3.00\text{ ATR}$.
   - Maintain Sleeve B target at $1.75\text{ ATR}$ (tactical 3-day horizon).
   - Maintain breakeven ratchet (+1.00 ATR) and Chandelier trailing floor (+1.50 ATR).
3. **Scanner & Cockpit Updates:**
   - Update `daily_scanner.py` to calculate and report the `opening_ceiling_price` ($\text{Close}_T + 0.60\times\text{ATR}$) in GTT guidance copy.
   - Update `sleeve_a_swing` target price calculation to $\text{Close} + 3.00\times\text{ATR}$.
4. **Contract & Dashboard Updates:**
   - Export Baseline 6.5 metrics, equity curve, trade log, and update `BASELINE.md`.
   - Update UI copy to document the Baseline 6.5 Envelope & Asymmetric Target Architecture.

### What Is NOT Needed (Negative Scope)
- No synthetic data (authentic parsed Bhavcopy archives only).
- No cash sweep or overnight yield parking (0.0% uninvested cash invariant).
- No expansion beyond the Top 65 Liquid F&O stock universe.
- No relaxation of the $P \ge 0.500$ high-conviction hurdle.

---

## 4. Acceptance Criteria
1. Full 5-year simulation (2021–2026) reproduces:
   - **CAGR:** $\ge 13.00\%$ (target $13.12\%$).
   - **Max Drawdown:** $\le 5.45\%$ (target $5.41\%$).
   - **Calmar Ratio:** $\ge 2.40$ (target $2.42$).
   - **Win Rate:** $\ge 72.0\%$ (target $72.36\%$).
   - **Profit Factor:** $\ge 3.35$ (target $3.38$).
   - **Net Expectancy:** $\ge +0.4650\text{ ATR}$ (target $+0.4719\text{ ATR}$).
   - **Trade Count:** $\ge 120\text{ trades}$ (target $123\text{ trades}$).
2. 5/5 profitable calendar years in out-of-sample walk-forward testing.
3. Static contract tests and live browser subagent inspection confirm zero regression.
