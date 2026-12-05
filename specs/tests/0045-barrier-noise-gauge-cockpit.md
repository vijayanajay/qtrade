# Frozen Test Specification: Milestone 0045
## Triple-Barrier Progress Gauge & Historical Noise-Band Guardrail (Frontend Cockpit)

- **Test Specification ID:** `0045-barrier-noise-gauge-cockpit`
- **Matching Requirement Spec:** [specs/requirements/0045-barrier-noise-gauge-cockpit.md](file:///d:/Code/qtrade/specs/requirements/0045-barrier-noise-gauge-cockpit.md)
- **Status:** APPROVED & FROZEN (USER SIGN-OFF 2026-11-13)
- **Council Authors:** Quantitative Engineering Team (Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado)
- **Target Implementation File:** `tests/test_0045_barrier_noise_gauge_cockpit.py`
- **Date:** 2026-11-13

---

### Scenario 1: Routine Pullback Noise Band & Cushion Math (Euan Sinclair Lens)
**Given** an active Sleeve A position (`entry_price = 4843.00`, `current_stop_price = 4695.13`, `target_price = 5286.61`, `atr14 = 147.87`, `sleeve = "sleeve_a_swing"`, `ratchet_active = false`),  
**When** `computeBarrierGaugeState(pos)` evaluates at `current_price = 4809.80` (`-0.22 ATR`) and at `current_price = 4770.00` (`-0.49 ATR`),  
**Then**:
1. The returned object must compute `zoneKey === "NOISE_BAND"`.
2. At `4770.00`, `cushionRupees` must equal `74.87` (within `0.05`) and `cushionAtr` must be approximately `+0.51 ATR`.
3. Normalized bar positions (`markerPct`, `entryPct`, `ratchetPct`) must all satisfy $0 \le \text{pct} \le 100$ with `markerPct < entryPct` and `markerPct > 0`.
4. The context message must explicitly state the remaining GTT Stop cushion and reference the observed Baseline 7.4 historical MAE frequencies (`66.7%` dipped $\ge 0.25\text{ ATR}$, `39.8%` dipped $\ge 0.50\text{ ATR}$), with **zero** predictive claims ("will bounce", "guaranteed").

---

### Scenario 2: Deep Barrier Test Zone & Boundary Clamp Invariants (Dr. Ernest P. Chan Lens)
**Given** an active position dipping deeply below `-0.60 ATR` (`current_price = 4730.00`, `-0.76 ATR`) as well as degenerate edge inputs (`atr14 = 0`, missing `current_price`, or `current_price < current_stop_price` / `current_price > target_price`),  
**When** `computeBarrierGaugeState(pos)` is executed,  
**Then**:
1. For `4730.00` (`-0.76 ATR`), `zoneKey` must equal `"DEEP_TEST"`, reporting positive remaining stop cushion and instructing reliance on the Broker GTT Stop if breached.
2. When `current_price < current_stop_price` or `current_price > target_price`, `markerPct` must clamp strictly within `[0, 100]`.
3. When `atr14 <= 0` or `current_price` is omitted, no field in the returned state or rendered string may contain `NaN`, `Infinity`, or `undefined`.

---

### Scenario 3: Positive Drift, Ratchet Activation & Sleeve B Scaling (Dr. Marcos López de Prado Lens)
**Given**:
- A Sleeve A position with `current_price` at `+0.50 ATR` (`zoneKey === "ADVANCING"`) and `+1.25 ATR` with `ratchet_active = true` (`zoneKey === "PROFIT_RATCHET"`).
- A Sleeve B Tactical position (`sleeve = "sleeve_b_tactical"`, `entry_price = 1000.00`, `current_stop_price = 984.00`, `target_price = 1035.00`, `atr14 = 20.00`, `vertical_days = 3`).  
**When** `computeBarrierGaugeState(pos)` evaluates each case,  
**Then**:
1. Sleeve A at `+1.25 ATR` must report `"PROFIT_RATCHET"` noting stop protection above entry and distance to target.
2. Sleeve B Tactical must correctly normalize `entryPct` along `[984.00, 1035.00]` (`~31.4%`) rather than hardcoding a Sleeve A `+3.00 ATR` scale, and omit invalid Sleeve A `+1.00 ATR` ratchet markers when the target is `+1.75 ATR` or adjust proportionally within `[0, 100]`.

---

### Scenario 4: Actionable Sell Override Precedence & SEBI Safe Harbor Audit
**Given** an active holding in `open_positions` whose symbol also appears in `data.actionable_sells` (e.g., `STOP_HIT` or `TIME_COMPRESSION_DAY4`),  
**When** `renderActiveHoldings(data)` renders the cockpit cards in a live browser DOM,  
**Then**:
1. The red `🔴 ACTIONABLE SELL` alert banner and red card border must take visual precedence over any `"NOISE_BAND"` reassurance message so a genuine exit signal is never obscured by hold reassurance.
2. All rendered DOM text across active cards must contain zero SEBI-forbidden terms (`"Win Rate"`, `"Target Price Prediction"`, `"Forecast"`, `"Signal"`, `"Guaranteed"`).

---

### Scenario 5: Real Browser DOM & Zero-Server `file:///` Verification
**Given** the real production deliverables on disk (`data/static/papertrade.html`, `data/static/js/papertrade.js`, `data/static/css/styles.css`, `data/static/js/papertrade_preloaded.js`),  
**When** `file:///d:/Code/qtrade/data/static/papertrade.html` is opened directly in a headless Chromium/Playwright browser without any HTTP server daemon,  
**Then**:
1. Every rendered card in `#active-positions-container` displays a `.barrier-gauge-container` progress track, live price pin, entry/stop/target markers, cushion callout, and context banner.
2. Zero console errors or uncaught JS exceptions occur, and zero placeholder tokens (`--`, `NaN`, `undefined`) appear in any rendered holding card or gauge label.

