# Requirement Spec: Milestone 0045
## Triple-Barrier Progress Gauge & Historical Noise-Band Guardrail (Frontend Cockpit)

- **Specification ID:** `0045-barrier-noise-gauge-cockpit`
- **Milestone:** Baseline 7.4 Cockpit Behavioral Guardrail (Frontend Only)
- **Status:** APPROVED (USER SIGN-OFF 2026-11-13)
- **Council Authors:** Quantitative Engineering Team (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Scope Layer:** Strictly Frontend (`data/static/js/papertrade.js`, `data/static/css/styles.css`)
- **Date:** 2026-11-13

---

## 1. User Value Rationale & Problem Definition

In live forward execution of a daily swing strategy, traders frequently succumb to intraday loss-aversion panic when an active holding dips mildly below entry (for example, a `-0.22 ATR` to `-0.49 ATR` intraday shakeout while the `-1.00 ATR` hard stop remains untouched).
- Currently, the active position card in [papertrade.html](file:///d:/Code/qtrade/data/static/papertrade.html) renders negative unrealized P&L (e.g., `Rs.-531.20 (-0.22 ATR)`) in red without visually contextualizing how close or far that dip actually is from the volatility-calibrated Lower Barrier.
- Empirical analysis of the **93 historical winning trades** in Baseline 7.4 (`data/static/api/v1/historical_trades.json` & NSE Bhavcopy daily bars) reveals:
  - Median Maximum Adverse Excursion (MAE) of winning trades: **`-0.37 ATR`** (Day 1 mean MAE: **`-0.33 ATR`**).
  - **`66.7%`** of Baseline 7.4 winning trades dipped at least **`-0.25 ATR`** below entry before closing profitably.
  - **`39.8%`** of Baseline 7.4 winning trades dipped **`-0.50 ATR` or deeper** before rallying to target/ratchet exit.
- Manual panic-selling mid-noise locks in avoidable losses and double statutory friction while forfeiting the positive expectancy of the Triple Barrier geometry.

Paying traders need a **visual Triple-Barrier Progress Gauge** and **Historical Noise-Band Context Banner** directly inside each active holding card so they see at a glance:
1. Exact live spatial position along the Stop $\leftrightarrow$ Entry $\leftrightarrow$ Ratchet $\leftrightarrow$ Target track.
2. Exact remaining ATR & Rupee cushion above the active GTT Stop Loss.
3. Descriptive historical MAE context distinguishing **routine shakeout noise** from genuine **Lower Barrier invalidation**.

---

## 2. Quantitative Triumvirate Audit

### Dr. Ernest P. Chan (Statistical Edge & Frictional Execution Discipline)
- **Eliminating Discretionary Slippage Leakage:** Manual market exits inside the noise band surrender both the spread/slippage (10 bps + STT/charges) and the positive drift of the setup. Keeping execution anchored strictly to pre-set Broker GTT brackets preserves the realized `3.31` Profit Factor.
- **Pre-Capped Volatility Parity Risk:** Every position is already risk-bounded at entry ($\approx 1.8\%\text{--}2.8\%$ of total equity per full `-1.00 ATR` stop). Highlighting the exact Rupee & ATR cushion to the stop eliminates exaggerated tail-fear.

### Euan Sinclair (Volatility Dynamics & Behavioral Noise Separation)
- **Routine Volatility vs. Thesis Invalidation:** By scaling distances in ATR units (`atr14`), a `-0.49 ATR` dip is objectively half of 1 daily average range—pure noise rather than structural failure. Separating the barrier track into labeled zones (`Deep Test Zone`, `Routine Pullback Noise Band`, `Advancing Zone`, `Ratchet/Profit Zone`) aligns the trader's mental model with volatility physics.
- **No Premature Guessing:** Reinforces Day-3 Time Compression (`TIME_COMPRESSION_DAY4`) and Hard GTT Stop execution rather than intraday tick-watching.

### Dr. Marcos López de Prado (Triple Barrier Rigor & SEBI Safe Harbor)
- **Path-Dependent Triple Barrier Coordinates:** Plots the live fill price against all path-dependent coordinates already present in the frozen static JSON contract (`current_stop_price`, `entry_price`, `target_price`, `atr14`, `sleeve`, `ratchet_active`).
- **Strict SEBI Safe Harbor Phrasing:** Strictly avoids predictive claims (no "will bounce", "guaranteed recovery", or "buy the dip"). Copy uses only **observed historical sample frequencies** (e.g., *"Historical sample observation: 39.8% of Baseline 7.4 winners experienced >= 0.50 ATR adverse excursion"*) and objective distance-to-barrier measurements.

---

## 3. Scope vs. Negative Scope

### What Is Needed (Frontend-Only Scope)
1. **Barrier State Computation Helper (`data/static/js/papertrade.js`):**
   - Pure JS function `computeBarrierGaugeState(pos)` taking an active position object from `papertrade_status.json` (`entry_price`, `current_price`, `current_stop_price`, `target_price`, `atr14`, `sleeve`, `ratchet_active`).
   - Computes:
     - `stopDistAtr` and `cushionRupees` (exact distance from live LTP to `current_stop_price`).
     - `markerPct`: normalized `[0, 100]` position along `[current_stop_price, target_price]`, plus `entryPct` and `ratchetPct` (for `+1.00 ATR` or Sleeve B ratchet awareness).
     - `zoneKey` & `contextMessage`:
       - When `pnlAtr < 0` and `pnlAtr >= -0.60`: **Routine Pullback Noise Band** — displays cushion above GTT Stop and observed Baseline 7.4 historical MAE frequency (`66.7% >= 0.25 ATR`, `39.8% >= 0.50 ATR`).
       - When `pnlAtr < -0.60` (and above stop): **Deep Barrier Test Zone** — displays exact remaining cushion to Hard GTT Stop and instructs letting broker GTT enforce protection if breached.
       - When `0 <= pnlAtr < 1.00`: **Positive Drift Zone** — displays distance toward Stage 1 Breakeven Ratchet (`+1.00 ATR`).
       - When `pnlAtr >= 1.00`: **Ratchet / Profit Zone** — highlights locked stop protection and distance to Target.
       - If an `actionable_sells` trigger exists for the symbol, the red **Actionable Sell Alert Banner** overrides and remains visually dominant.
2. **Cockpit UI Visualization (`data/static/js/papertrade.js` & `data/static/css/styles.css`):**
   - Compact dark-theme **Triple-Barrier Progress Bar** embedded cleanly inside each active holding card (`.cockpit-card`) above the Broker GTT box.
   - Distinct color segments (red stop zone $\to$ amber noise zone $\to$ slate/teal entry-to-ratchet $\to$ emerald profit zone) with vertical tick markers and a high-contrast current-price pin.
   - Concise **Barrier Context Callout** showing remaining stop cushion and historical MAE reference.
   - Strict preservation of existing DOM IDs (`#active-positions-container`, etc.), responsive grid layout, and zero-server `file:///` offline compatibility via `papertrade_preloaded.js`.

### What Is NOT Needed (Negative Scope)
- **NO Backend Changes:** `src/execution/`, `src/engine/`, and the `papertrade_status.json` schema remain untouched (strict Frontend/Backend isolation).
- **NO Intraday Price Prediction:** No directional probability, rebound forecast, or buy/average-down suggestions.
- **NO External Libraries:** Zero Chart.js/React/NPM dependencies; 100% vanilla HTML/CSS/JS (Kailash Nadh radical simplicity).

---

## 4. Acceptance Criteria

| Gate ID | Criterion | Verification Method |
|---|---|---|
| **AC-0045-1** | Pure computation helper `computeBarrierGaugeState(pos)` clamps percentages in `[0, 100]`, handles edge cases (`atr14 <= 0`, missing `current_price`, `ratchet_active=true`, `sleeve_b_tactical`), and returns zero `NaN`/`undefined`. | Automated Playwright / Node / Python headless browser runtime evaluation against boundary test cases. |
| **AC-0045-2** | Active position card renders the **Barrier Progress Track** (`Stop`, `Entry`, `Target` ticks + live price pin) and exact cushion to stop (`+X.XX ATR` / `Rs.Y`). | Live browser DOM verification on `file:///.../data/static/papertrade.html` via `browser` subagent. |
| **AC-0045-3** | Routine pullback state (`-0.22 ATR` / `-0.49 ATR`) displays the **Routine Pullback Noise Band** context banner with historical Baseline 7.4 MAE stats and zero SEBI-forbidden predictive copy. | Simulated DOM state & live rendered inspection confirming exact banner text and zero forbidden terms. |
| **AC-0045-4** | Zero-server `file:///` offline execution remains 100% functional with zero placeholder tokens (`--`, `NaN`, `undefined`) or console errors. | Live browser verification on `file:///` URL. |

