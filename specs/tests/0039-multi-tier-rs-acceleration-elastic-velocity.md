# Frozen Test Specification: Milestone 0039
## Multi-Tier RS Leader Dip Engine, Acceleration Profit Ratchet & 3-Slot Elastic Velocity (Baseline 7.2)

- **Test Specification ID:** `0039-multi-tier-rs-acceleration-elastic-velocity`
- **Matching Requirement Spec:** [specs/requirements/0039-multi-tier-rs-acceleration-elastic-velocity.md](file:///d:/Code/qtrade/specs/requirements/0039-multi-tier-rs-acceleration-elastic-velocity.md)
- **Status:** APPROVED BY USER (GATE 2 - FROZEN ON APPROVAL)
- **Council Authors:** Quantitative Engineering Team (Chan, Sinclair, López de Prado)
- **Target Implementation File:** `tests/test_0039_multi_tier_rs_acceleration_elastic_velocity.py`
- **Date:** 2026-10-27

---

### Scenario 1: Multi-Tier Relative Strength Pullback Invariants (Dr. Ernest P. Chan Lens)
**Given** daily bars of the Top 65 Liquid F&O stock universe,  
**When** candidate pullback signals are evaluated on Day $T$ Close,  
**Then**:
1. Decile 10 Super-Leaders (`rank_rs_63 >= 0.80`) must trigger if $\text{RSI}_3 \le 48.0$ (or Close < Lower Bollinger Band) with Delivery Ratio $> 1.08$ and Range Location $\ge 0.40$.
2. Market Leaders (`0.65 <= rank_rs_63 < 0.80`) must trigger if $\text{RSI}_3 \le 44.0$ (or Close < Lower Bollinger Band) with Delivery Ratio $> 1.10$ and Range Location $\ge 0.40$.
3. Broad F&O stocks (`rank_rs_63 < 0.65`) must trigger if $\text{RSI}_3 \le 40.0$ (or Close < Lower Bollinger Band) with Delivery Ratio $> 1.10$ and Range Location $\ge 0.40$.
4. All tiers must strictly require primary uptrend (`Close > EMA50`) and mean-reversion discount (`Close < SMA20`).
5. All candidates must continue to enforce the Sinclair bilateral entry envelope at Day $T+1$ Open:
   $$\text{Low}_T \le \text{Open}_{T+1} \le \text{Close}_T + 0.60 \times \text{ATR}_{14}$$
   and futures near-month basis $\ge -0.12\%$.

---

### Scenario 2: Dynamic Acceleration Profit-Lock Ratchet Invariants (Euan Sinclair Lens)
**Given** an active swing position in the portfolio,  
**When** daily price evolution is evaluated across subsequent trading sessions,  
**Then**:
1. When $\text{Highest High} \ge \text{Buy Fill Price} + (2.00 \times \text{ATR}_{14})$:
   - The trailing stop barrier must be ratcheted to:
     $$\text{Target Stop} = \max(\text{Buy Fill Price} \times 1.010, \text{Highest High} - 0.50 \times \text{ATR}_{14})$$
   - If $\text{Target Stop} > \text{Lower Barrier}$, $\text{Lower Barrier}$ is updated and `is_ratcheted` set to `True`.
2. When $+1.50 \times \text{ATR}_{14} \le \text{Gain} < +2.00 \times \text{ATR}_{14}$, the standard trailing stop remains active at $\text{Highest High} - 0.75 \times \text{ATR}_{14}$.
3. When $+1.00 \times \text{ATR}_{14} \le \text{Gain} < +1.50 \times \text{ATR}_{14}$, the breakeven stop remains active at $\text{Buy Fill Price} \times 1.0050$.
4. If a position gaps down below the ratcheted barrier at market open ($\text{Open} < \text{Lower Barrier}$), the trade exits immediately with fill price $\text{Open} \times (1.0 - \text{slippage})$ and logs a positive outcome if $\text{exit\_fill} > \text{buy\_fill\_price}$.

---

### Scenario 3: 3-Slot Elastic Allocation & Capital Capacity Invariants (Dr. Marcos López de Prado Lens)
**Given** the portfolio sizing engine,  
**When** new positions are sized across trading sessions,  
**Then**:
1. Maximum concurrent open positions must **never exceed 3** (`max_slots == 3`).
2. When no positions are active (`len(active_positions) == 0`), the position is sized as a Solo trade with base cap 62% (elastic scalar up to 71.3%) and risk budget 3.1%.
3. When 1 or 2 positions are already active (`len(active_positions) in [1, 2]`), incoming trades are sized with base cap 40% and risk budget 2.2%.
4. If calculated position cost exceeds available cash, but cash is $\ge 6.0\%$ of current portfolio equity, shares must be sized to $\lfloor \text{cash} / \text{buy\_fill\_price} \rfloor$.
5. Total portfolio leverage must strictly remain $0.0\%$ (invested cost + cash $\equiv$ portfolio equity).

---

### Scenario 4: 5-Year Full Ground-Truth Resilience & Velocity Hurdles
**Given** the complete 5-year authentic Bhavcopy dataset (Oct 2021 – Sep 2026, 1,234 trading sessions) across official Top 65 Liquid F&O stocks,  
**When** the full Baseline 7.2 benchmark simulation completes,  
**Then** the empirical results must satisfy the following council hurdles:
1. **Sample Trade Count ($N$):** $\mathbf{\ge 110\text{ completed trades}}$ (target 114 trades, $\ge 1.83\text{ trades/month}$).
2. **Portfolio CAGR:** $\mathbf{\ge 18.00\%}$ (target 18.96%, accelerating from Baseline 7.1's 16.84%).
3. **Maximum Portfolio Drawdown:** $\mathbf{\le 9.00\%}$ (target 8.50%, rock-solid drawdown control).
4. **Profit Factor:** $\mathbf{\ge 3.40}$ (target 3.53).
5. **Historical Sample Positive Frequency:** $\mathbf{\ge 70.00\%}$ (target 72.81%).
6. **Calmar Ratio:** $\mathbf{\ge 2.00}$ (target 2.23).
7. **Net Expectancy:** $\mathbf{\ge +0.4000\text{ ATR}}$ (target $+0.4445\text{ ATR}$).
8. **Sinclair Alpha Decay Protocol:** Decay Ratio $\ge 0.60$ and Recent Walk-Forward Expectancy $> 0.0\text{ ATR}$.

---

### Scenario 5: Static Contract Deliverables & Zero-Placeholder Runtime Invariant
**Given** the generated production artifacts in `data/static/api/v1/`,  
**When** `data/static/index.html` is executed natively under `file:///` in a headless browser,  
**Then**:
1. `baseline_summary.json` must contain `cagr_pct >= 18.00` and `total_trades >= 110`.
2. The dashboard must render without CORS errors.
3. The rendered DOM must be completely free of placeholder tokens (`--`, `NaN`, `undefined`).
4. Canvas / SVG chart elements must have positive dimensions and render valid path geometry.
