# Test Spec (Golden Eval): Milestone 0047
## Experiment 1: Uncensored Barrier-Aligned Meta-Labeling, Sample Uniqueness Weighting & Strict P >= 0.50 Floor

- **Specification ID:** `0047-uncensored-aligned-metalabeling-and-uniqueness`
- **Mapped Requirement Spec:** [specs/requirements/0047-uncensored-aligned-metalabeling-and-uniqueness.md](../requirements/0047-uncensored-aligned-metalabeling-and-uniqueness.md)
- **Status:** FROZEN (GATE 2 APPROVED)
- **Date:** 2026-12-05

> **IMMUTABLE GOLDEN EVAL RULE:** Once approved by the user, this test spec is **FROZEN**. No scenario may be relaxed, deleted, or weakened during Gate 3 implementation to make broken code pass.

---

## Scenario 1: Uncensored Strategy-Aligned Event Extraction & Net-of-Friction Labeling
**Council Lenses:** Dr. Marcos López de Prado (Uncensored Barrier Alignment) & Dr. Ernest P. Chan (Net-of-Friction Target)

- **Given** a multi-stock OHLCV + delivery + basis Polars DataFrame where:
  - **8 distinct symbols** simultaneously satisfy the exact production Multi-Tier RS pullback criteria (`close < sma20`, `range_pos >= 0.40`, `close > ema50`, `basis_pct >= -0.12%`) on Day $T$ Close and pass the Day $T+1$ Open bilateral bracket (`Low_T <= Open <= Close_T + 0.60 * ATR`).
  - One symbol closes marginally above `buy_fill_price` on vertical expiry (`+0.05%` gross) so that `gross_pnl > 0` but `net_pnl < 0` after `0.10%` slippage and statutory charges (scratch loss).
  - One symbol gaps open below `Low_T` (violates lower opening bracket) or above `Close_T + 0.60 * ATR` (violates upper opening bracket).
  - One symbol reaches `+3.00 ATR` upper barrier cleanly (`net_pnl > 0`).
- **When** `build_uncensored_meta_training_set(train_slice)` is invoked:
  - **Then**:
    1. All **8 concurrent valid symbols** are extracted and labeled (no 4-slot or 5-tranche portfolio censoring).
    2. The symbol violating the bilateral opening bracket is excluded from the training set.
    3. The gross-positive / net-negative scratch trade receives `y_meta == 0` (strictly `1 if net_pnl > 0 else 0`).
    4. The `+3.00 ATR` winner receives `y_meta == 1`.
    5. Every row contains `symbol`, `entry_date`, `exit_date`, `y_meta`, `net_pnl`, and the exact 10 stationary features matching `extract_pullback_meta_features()`.

---

## Scenario 2: Harmonic Sample Uniqueness + Linear Time-Decay Weighting Invariants
**Council Lens:** Dr. Marcos López de Prado (AFML Ch. 4 Concurrency & Time-Decay)

- **Given** an uncensored training event DataFrame containing:
  - A concurrent cluster of **5 overlapping events** sharing the same `[entry_date, exit_date]` window early in the sample.
  - **2 isolated non-overlapping events** occurring later in the sample.
- **When** `compute_combined_sample_weights(events_df)` (or the weight builder inside `get_or_train_walk_forward_meta_model`) computes $u_i$, $d_i$, and normalized $w_i$:
  - **Then**:
    1. Every harmonic uniqueness value satisfies $u_i \in (0, 1]$, with the 5-event cluster having $u_i \approx 0.20$ and isolated events having $u_i = 1.0$.
    2. Linear time-decay weights $d_i$ are monotonically non-decreasing with `entry_date` and strictly bounded in $[0.5, 1.0]$.
    3. Final normalized sample weights satisfy $\sum_{i=1}^N w_i = N$ (within `1e-6`), with isolated recent events receiving strictly higher weight than clustered old events ($w_{\text{recent, isolated}} > w_{\text{old, clustered}}$).
    4. `get_or_train_walk_forward_meta_model()` passes non-None `sample_weights` (with length $N$ and sum $N$) into `train_pullback_metalabel_model()`.

---

## Scenario 3: 6-Fold Semi-Annual Purged & Embargoed Walk-Forward Schedule (Zero Leakage)
**Council Lens:** Dr. Marcos López de Prado (Zero Information Leakage & Strict Purging)

- **Given** a multi-year Polars DataFrame spanning `2021-01-01` through `2026-09-30` (synthetic or real):
- **When** `run_dual_sleeve_walk_forward()` executes and constructs its fold schedule:
  - **Then**:
    1. `result["folds_meta"]` contains **exactly 6 semi-annual expanding folds** covering `2023-10-01` to `2026-09-30`:
       - Fold 1: `train_end_date = "2023-09-15"`, `test_start_date = "2023-10-01"`, `test_end_date = "2024-03-31"`
       - Fold 2: `train_end_date = "2024-03-15"`, `test_start_date = "2024-04-01"`, `test_end_date = "2024-09-30"`
       - Fold 3: `train_end_date = "2024-09-15"`, `test_start_date = "2024-10-01"`, `test_end_date = "2025-03-31"`
       - Fold 4: `train_end_date = "2025-03-15"`, `test_start_date = "2025-04-01"`, `test_end_date = "2025-09-30"`
       - Fold 5: `train_end_date = "2025-09-15"`, `test_start_date = "2025-10-01"`, `test_end_date = "2026-03-31"`
       - Fold 6: `train_end_date = "2026-03-15"`, `test_start_date = "2026-04-01"`, `test_end_date = "2026-09-30"`
    2. Every fold enforces `embargo_days == 16` (`(test_start_date - train_end_date).days == 16`).
    3. For every fold, **0 training events** passed to `train_pullback_metalabel_model()` have `exit_date >= test_start_date` (strict forward-label purging).
    4. Passing a `test_start_date` cutoff into `build_uncensored_meta_training_set(train_slice, purge_before_date=test_start_date)` explicitly drops any trade whose exit bar falls on or after `test_start_date`.

---

## Scenario 4: Strict $P \ge 0.500$ Admission Floor, Honest Net `outcome_label` & Live Scanner Parity
**Council Lenses:** Euan Sinclair (Payoff Asymmetry & Noise Removal) & Dr. Ernest P. Chan (Execution Parity)

- **Given**:
  - **Part A (Simulation Sub-0.50 Rejection & Honest `outcome_label`):** A multi-stock DataFrame with valid Tier 1/Tier 2 pullback setups evaluated using a deterministic mock meta-model returning `P = 0.499` for Stock A and `P = 0.501` for Stock B (where Stock B exits as a small gross-positive / net-negative frictional scratch).
  - **Part B (Live Scanner Parity):** `run_daily_conviction_scan()` invoked with a deterministic mock model returning `P = 0.499` vs `P = 0.501`, and also inspected for its default trainer wiring.
- **When** Baseline 8.0 / Experiment 1 simulation (`run_dual_sleeve_simulation(..., sleeve_a_prob_cutoff=0.500, sleeve_b_prob_cutoff=0.500, use_adaptive_hurdle=False)`) and `run_daily_conviction_scan()` execute:
  - **Then**:
    1. Stock A (`P = 0.499`) is **strictly rejected** across both Sleeve A and Sleeve B (`0` trades admitted with `meta_prob < 0.500`).
    2. Stock B (`P = 0.501`) is admitted; when it exits with `gross_pnl > 0` and `net_pnl <= 0`, its recorded `outcome_label` is **`-1`** (never `1`).
    3. In `daily_scanner.py`, Stock A (`P = 0.499`) is excluded from `tier1_buys` while Stock B (`P = 0.501`) is admitted, and `daily_scanner.py` trains via `get_or_train_walk_forward_meta_model()` (not legacy `get_or_train_pullback_meta_model()`).

---

## Scenario 5: Honest Multi-Trial Accounting (`num_trials = 46`) & Leave-Top-2-Trades-Out Profit Factor
**Council Lens:** Dr. Marcos López de Prado (Multiple Testing Deflation & Outlier Robustness)

- **Given** a completed trade list containing 2 large outlier winning trades (`+₹40,000` each), 8 normal winners (`+₹5,000` each), and 5 losing trades (`-₹4,000` each):
- **When** `compute_leave_top_n_out_profit_factor(trades_df, n=2)` and `run_dual_sleeve_walk_forward(..., num_trials=46)` execute:
  - **Then**:
    1. `compute_leave_top_n_out_profit_factor(trades_df, n=2)` drops the 2 highest `net_pnl` trades and returns `40_000 / 20_000 = 2.00` (exact within `1e-4`), rather than the raw `120_000 / 20_000 = 6.00`.
    2. `metrics["num_trials"] == 46` and `metrics["leave_top2_profit_factor"]` is populated as a non-null float in the walk-forward metrics dictionary.

---

## Scenario 6: Ground-Truth Real NSE Bhavcopy Evaluation & Gate Pass/Fail Verification
**Council Lenses:** Kailash Nadh (Ground-Truth Runtime Law) & Quantitative Triumvirate (Horizon B OOS Gates)

- **Given** the authentic NSE Bhavcopy Parquet archive in `data/parquet/fo_daily_bars/` (all Top 65 liquid F&O stocks, 2021–2026):
- **When** the Experiment 1 / Baseline 8.0 candidate walk-forward evaluation (`run_dual_sleeve_walk_forward` with uncensored aligned training, uniqueness weighting, 6 semi-annual folds, `P >= 0.500`, `num_trials = 46`) is executed on real data:
  - **Then** the test verifies all structural invariants unconditionally:
    1. **AC-0047-1:** `len(folds_meta) == 6`, all `embargo_days == 16`, and `0` purged-leakage violations across all 6 folds.
    2. **AC-0047-2:** Uncensored training event count in Fold 1 (`<= 2023-09-15`) is strictly $> 2\times$ the legacy censored `baseline_pullback` trade count, and sample weights satisfy $\sum w_i = N$ with $u_i \in (0, 1]$.
    3. **AC-0047-7:** Zero OOS trades have `meta_prob < 0.500`, and for every trade `(outcome_label == 1) == (net_pnl > 0)`.
    4. **AC-0047-8:** `metrics["num_trials"] == 46` and `metrics["leave_top2_profit_factor"]` is computed and finite.
  - **And** prints the full empirical Horizon B (3Y OOS) Scorecard against the Council Pass/Fail Gates (**AC-0047-3** Positive Freq $\ge 60.00\%$, **AC-0047-4** Net Expectancy $\ge +0.2000\text{ ATR}$, **AC-0047-5** PF $\ge 2.20$ & Leave-Top-2 PF $\ge 1.50$, **AC-0047-6** Max DD $\le 6.43\%$) so the Kill Rule is enforced honestly on real exchange data without ever relaxing or gaming the threshold.

---

## Stop For Approval

**GATE 2 MANDATE:** Please review and approve this frozen Test Spec (`specs/tests/0047-uncensored-aligned-metalabeling-and-uniqueness.md`) before I proceed to Gate 3 (Red $\rightarrow$ Green $\rightarrow$ Verify implementation).
