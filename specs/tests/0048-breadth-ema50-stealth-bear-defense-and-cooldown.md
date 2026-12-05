# Test Spec (Golden Eval): Milestone 0048
## Experiment 2: Two-Factor Macro Breadth / EMA50 Stealth-Bear Throttle & 10-Day Stop-Out Cooldown

- **Specification ID:** `0048-breadth-ema50-stealth-bear-defense-and-cooldown`
- **Mapped Requirement Spec:** [specs/requirements/0048-breadth-ema50-stealth-bear-defense-and-cooldown.md](../requirements/0048-breadth-ema50-stealth-bear-defense-and-cooldown.md)
- **Status:** FROZEN (APPROVED BY USER DIRECTIVE)
- **Date:** 2026-12-05

> **IMMUTABLE GOLDEN EVAL RULE:** Once approved by the user, this test spec is **FROZEN**. No scenario may be relaxed, deleted, or weakened during Gate 3 implementation to make broken code pass.

---

## Scenario 1: Two-Factor Macro Regime Classifier (`classify_macro_regime`) & `breadth_50` Computation
**Council Lenses:** Dr. Ernest P. Chan (Stationarity) & Euan Sinclair (Stealth-Bear Tail Truncation)

- **Given**:
  - **Part A (`classify_macro_regime`):** Exact boundary states of `(nifty_close, nifty_ema50, nifty_ema200, breadth_50)`:
    1. `nifty_close = 99.0`, `nifty_ema50 = 95.0`, `nifty_ema200 = 100.0`, `breadth_50 = 0.80` (`close < ema200`).
    2. `nifty_close = 105.0`, `nifty_ema50 = 110.0`, `nifty_ema200 = 100.0`, `breadth_50 = 0.39` (`close < ema50` AND `breadth_50 < 0.40`).
    3. `nifty_close = 105.0`, `nifty_ema50 = 110.0`, `nifty_ema200 = 100.0`, `breadth_50 = 0.40` (`close >= ema200`, `close < ema50`, `breadth_50 >= 0.40`).
    4. `nifty_close = 115.0`, `nifty_ema50 = 110.0`, `nifty_ema200 = 100.0`, `breadth_50 = 0.30` (`close >= ema200` AND `close >= ema50`).
  - **Part B (`breadth_50` in `compute_benchmark_realized_volatility`):** A 10-stock DataFrame where on Day $T$, exactly 3 of 10 stocks have `close > ema50` and 7 have `close <= ema50`.
- **When** `classify_macro_regime()` and `compute_benchmark_realized_volatility(df)` execute:
  - **Then**:
    1. Case 1 returns `("BEAR_HALT", 0.0)` (no `0.975 * EMA200` buffer).
    2. Case 2 returns `("BEAR_HALT", 0.0)` (stealth-bear halt).
    3. Case 3 returns `("CAUTION_THROTTLE", 0.50)`.
    4. Case 4 returns `("BULL_FULL", 1.00)`.
    5. `compute_benchmark_realized_volatility(df)` contains `"breadth_50"` strictly in `[0.0, 1.0]`, equal to `0.30` (`pytest.approx(0.30)`) on Day $T$.

---

## Scenario 2: Zero Future Lookahead in Day $T$ `breadth_50` and Two-Factor Macro Multiplier $M_T$
**Council Lens:** Dr. Marcos López de Prado (Zero Information Leakage)

- **Given** a multi-stock historical DataFrame where Day $T$ Close is in `BULL_FULL` (`M_T = 1.00`) and generates a valid pullback candidate whose Day $T+1$ Open passes the opening bracket:
- **When** we run `run_dual_sleeve_simulation(..., use_two_factor_macro=True)` twice:
  - **Run 1 (Original):** Day $T+1$ closes normally (`BULL_FULL`).
  - **Run 2 (Future Close Crash):** Day $T+1$'s `close` crashes by `-50%` across all stocks so Day $T+1$ `breadth_50` drops to `0.0` and `nifty_close < nifty_ema200`, while Day $T$ bars and Day $T+1$ `open` remain identical.
- **Then**:
  1. `breadth_50` and `M_T` on Day $T$ are identical across Run 1 and Run 2.
  2. Both runs admit the exact same entry on Day $T+1$ Open (same `symbol`, `entry_date`, `buy_raw_price`, `shares`).

---

## Scenario 3: `CAUTION_THROTTLE` Half-Sizing & Tier 1 RS >= 0.80 Exclusivity
**Council Lenses:** Dr. Ernest P. Chan (Capital Allocation) & Euan Sinclair (Regime Scaling)

- **Given** a Day $T$ session in `CAUTION_THROTTLE` (`nifty_close >= nifty_ema200`, `nifty_close < nifty_ema50`, `breadth_50 = 0.50`) with two valid pullback candidates:
  - Stock A: `rank_rs_63 = 0.85` (Tier 1 Super Leader, `prob = 0.60`).
  - Stock B: `rank_rs_63 = 0.70` (Tier 2 Leader, `prob = 0.65`).
- **When** `run_dual_sleeve_simulation(..., use_two_factor_macro=True)` and `run_daily_conviction_scan(..., use_two_factor_macro=True)` execute:
  - **Then**:
    1. Stock B (`rank_rs_63 = 0.70 < 0.80`) is strictly excluded during `CAUTION_THROTTLE`.
    2. Stock A (`rank_rs_63 = 0.85 >= 0.80`) is admitted with effective position size scaled by `0.50x` compared to `BULL_FULL` (`shares_caution <= int(shares_bull * 0.50) + 1`).

---

## Scenario 4: 10-Trading-Day Per-Symbol Stop-Out Cooldown (Backtest & Live Ledger Parity)
**Council Lens:** Euan Sinclair (Institutional Liquidation Persistence & Adverse-Selection Blocking)

- **Given**:
  - **Part A (Backtest Cooldown):** A stock (`"TITAN"`) enters on Day 10, suffers an un-ratcheted lower-barrier stop-out (`net_pnl < 0`, `is_ratcheted == False`) on Day 12, and fires two subsequent valid pullback signals:
    - Signal 1 on Day 15 (`3` trading days elapsed, `< 10`).
    - Signal 2 on Day 23 (`11` trading days elapsed, `>= 10`).
  - **Part B (Live Ledger & Scanner Parity):** A `PortfolioLedger` in `tmp_path` containing a closed un-ratcheted stop-out trade for `"TITAN"` exited `4` trading days prior to `latest_date`, plus a closed profitable trade for `"RELIANCE"` exited `4` trading days prior.
- **When** `run_dual_sleeve_simulation(..., stopout_cooldown_days=10)` and `run_daily_conviction_scan(..., ledger=ledger, stopout_cooldown_days=10)` execute:
  - **Then**:
    1. In **Part A**, `"TITAN"` Signal 1 (Day 15) is **blocked**; Signal 2 (Day 23) is **admitted**.
    2. In **Part B**, `"TITAN"` is blocked from `tier1_buys` and logged in `candidate_audit_log` with reason `"REJECTED_STOPOUT_COOLDOWN"`, while `"RELIANCE"` (profitable exit, NOT an un-ratcheted stop-out) is NOT blocked.

---

## Scenario 5: Ground-Truth Real NSE Bhavcopy Horizon B (3Y OOS) Evaluation & Kill Rule Audit
**Council Lenses:** Kailash Nadh (Ground-Truth Runtime Law) & Quantitative Triumvirate (`num_trials = 47`)

- **Given** the authentic NSE Bhavcopy archive in `data/parquet/fo_daily_bars/` (Top 65 F&O stocks, 2021–2026):
- **When** Experiment 2 (`run_baseline81_dual_sleeve_walk_forward` on top of Honest Baseline 7.4 with `use_two_factor_macro=True`, `stopout_cooldown_days=10`, `num_trials=47`) executes:
  - **Then** the test verifies all structural invariants unconditionally:
    1. **AC-0048-2:** Zero un-ratcheted stop-out symbols in OOS trades are re-entered within `< 10` trading sessions.
    2. **AC-0048-8:** `metrics["num_trials"] == 47`.
  - **And** prints the honest Horizon B (3Y OOS) Scorecard comparing Experiment 2 against Honest Baseline 7.4 (`14.05%` CAGR, `6.43%` Max DD, `2.18` Calmar, `122` trades, `-0.0876 ATR` 2026 Exp) so the Kill Rule (Calmar lift $\ge +15\%$ / $\ge 2.65$, Max DD $\le 5.20\%$, Trades $\ge 65$) is enforced transparently.
