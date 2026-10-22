# Test Spec / Golden Eval: 0023 Paper-Trading Scanner & Intraday Barrier Sentinel
## Frozen Behavioral Acceptance Criteria & Quantitative Invariants for Live Forward Testing

- **Document Version:** 1.0.0
- **Status:** Frozen (Approved by User - Gate 2 Frozen Eval)
- **Requirement Mapping:** [`specs/requirements/0023-papertrading-scanner-engine.md`](file:///d:/Code/qtrade/specs/requirements/0023-papertrading-scanner-engine.md)
- **Council Evaluators:** Dr. Ernest P. Chan, Euan Sinclair, Dr. Marcos López de Prado, Kailash Nadh

---

### Scenario 1: Daily EOD Ingestion & 29-Stock Universe Invariant (Dr. Ernest P. Chan Lens)
**Requirement Mapping:** Spec §2.1 & Spec §3.2

- **Given:**
  - Daily market data pipeline and universe module `src/data/universe.py`.
- **When:**
  - `update_daily_session_data()` ingests and updates the daily indicators.
- **Then:**
  - **Strict Universe Count:** Exactly the 29 bedrock mega-cap blue-chip stocks are processed.
  - **Feature Integrity:** All 29 symbols have computed rolling indicators ($ATR_{14}$, $EMA_{20}$, $SMA_{20}$, $RSI_3$, delivery ratio, $RS_{63}$, and distance to EMA20).
  - **Zero NaNs:** Every indicator value is finite and non-null.
  - **F&O Linkage:** 100% of symbols in the scan are strict subsets of `NSE_FO_UNIVERSE_SYMBOLS`.

---

### Scenario 2: Multi-Stage Conviction Radar Categorization Invariant (Euan Sinclair Lens)
**Requirement Mapping:** Spec §2.3 & Spec §3.3

- **Given:**
  - Market close state across the 29 stocks with computed technical indicators and meta-model features.
- **When:**
  - `run_daily_conviction_scan()` evaluates all 29 stocks.
- **Then:**
  - **Tier 1 (Actionable Buys - Baseline 3.5):** Any setup meeting primary dip criteria with meta-probability $\hat{P} \ge 0.575$ is placed in Tier 1. Each actionable setup outputs:
    - `entry_price`: Day $T+1$ Open estimate.
    - `shares`: Sized so $\text{shares} \times \text{entry\_price} \le \text{Equity} \times 0.50$ (capped at 50% = ₹2,50,000 on ₹5L).
    - `risk_budget`: Scaled via AFML sigmoid $1.5\% \times (1.0 + m)$.
    - `target_price`: $\text{Entry} + 2.50 \times ATR_{14}$.
    - `initial_stop_price`: $\text{Entry} - 1.00 \times ATR_{14}$.
  - **Tier 2 (Conviction Radar - Baseline 3.4 Fallback):** Setups meeting primary dip criteria with $\hat{P} \in [0.550, 0.575)$ are placed in Tier 2.
  - **Tier 3 (Coiling Watchlist):** Setups within $0.5 \times ATR_{14}$ of 20 EMA with $RSI_3 \le 40$ and $RS_{63} \ge 0.65$ are placed in Tier 3.
  - **Tier 4 (Dormant):** All remaining stocks not meeting pullback criteria are placed in Tier 4.
  - **Partitioning Invariant:** Every one of the 29 stocks is categorized into exactly one tier with no duplicates:
    $$N_{Tier1} + N_{Tier2} + N_{Tier3} + N_{Tier4} = 29$$

---

### Scenario 3: Intraday Barrier Sentinel Lifecycle Evaluation (Sinclair & López de Prado Lenses)
**Requirement Mapping:** Spec §2.4 & Spec §3.4

- **Given:**
  - An active paper position with entry price = ₹1000.0, $ATR_{14} = 20.0$, initial stop = ₹980.0 ($-1.0\times ATR$), and target = ₹1050.0 ($+2.50\times ATR$).
- **When:**
  - `evaluate_position_barriers(position, live_bar)` is invoked on live market prices:
- **Then:**
  - **Subcase A (Ratchet Trigger):** When daily High reaches ₹1020.0 ($\ge \text{Entry} + 1.00\times ATR$), status updates to `RATCHET_ACTIVE` and stop price ratchets to $\text{Entry} \times 1.0050 = \text{Rs. } 1005.0$.
  - **Subcase B (Target Exit):** When daily High reaches ₹1050.0 ($\ge \text{Entry} + 2.50\times ATR$), status updates to `TARGET_EXIT`, recording exit fill at ₹1050.0 less 0.10% slippage with outcome label $+1$.
  - **Subcase C (Stop Breach):** When daily Low breaches the active stop (e.g. ₹980.0 prior to ratchet, or ₹1005.0 post-ratchet), status updates to `STOP_EXIT`, recording exit fill at the stop price less 0.10% slippage.
  - **Subcase D (Vertical Horizon):** When holding duration reaches Day 6 at 15:20 IST without barrier touches, status updates to `TIME_HORIZON_EXIT` with exit fill at market close.

---

### Scenario 4: Flat-File Portfolio Ledger & Statutory Friction Accounting (Chan & Kailash Nadh Lenses)
**Requirement Mapping:** Spec §2.5 & Spec §3.1

- **Given:**
  - Paper portfolio initialized with ₹5,00,000 cash balance in `data/papertrade/portfolio.json`.
- **When:**
  - Executing paper trade entries and exits through `PortfolioLedger`:
- **Then:**
  - **Concurrency Bound:** Maximum 2 positions can be active simultaneously. Any further entry signals are rejected if active count $= 2$.
  - **Single Position Cap:** Invested amount per position never exceeds $50.0\%$ of current total equity.
  - **Friction Deduction:** Every entry and exit automatically computes and deducts full statutory friction (STT, GST, exchange turnover fees, stamp duty, SEBI fees) and 0.10% half-spread slippage.
  - **Cash Non-Negativity:** Cash balance is strictly non-negative: $\text{Cash} \ge 0.0$.
  - **Audit Journal:** Every completed trade is appended to `data/papertrade/trades.json` with entry date, exit date, holding days, gross P&L, friction charges, net P&L in ₹, and net P&L in ATR.

---

### Scenario 5: Dashboard Production Contract & Zero-Placeholder Invariant (Kailash Nadh Ground-Truth Law)
**Requirement Mapping:** Spec §2.6 & [AGENTS.md Production Runtime Law](file:///d:/Code/qtrade/AGENTS.md)

- **Given:**
  - Destination file `data/static/api/v1/papertrade_status.json` and `data/papertrade/daily_scan.json`.
- **When:**
  - `export_papertrade_dashboard()` executes to serialize current paper-trading state.
- **Then:**
  - Both JSON files exist on disk and are non-empty.
  - `papertrade_status.json` contains top-level keys:
    - `"portfolio"` (containing `total_equity`, `available_cash`, `active_position_count`, `unrealized_pnl_rupees`)
    - `"open_positions"` (list of active position objects with ratchet status and P&L in ATR)
    - `"today_actionable_buys"` (list of Tier 1 setups with calculated share sizes and stops)
    - `"conviction_radar_near_misses"` (list of Tier 2 setups)
    - `"coiling_watchlist"` (list of Tier 3 setups)
  - Zero `--`, `NaN`, or `undefined` placeholder tokens exist in any JSON artifact.
