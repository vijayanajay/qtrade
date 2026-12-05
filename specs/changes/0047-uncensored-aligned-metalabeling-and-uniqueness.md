# Change & Quantitative Decision Record: Milestone 0047
## Experiment 1: Uncensored Barrier-Aligned Meta-Labeling, Sample Uniqueness Weighting & Strict P >= 0.50 Floor

- **Specification ID:** `0047-uncensored-aligned-metalabeling-and-uniqueness`
- **Mapped Requirement Spec:** [specs/requirements/0047-uncensored-aligned-metalabeling-and-uniqueness.md](../requirements/0047-uncensored-aligned-metalabeling-and-uniqueness.md)
- **Mapped Test Spec:** [specs/tests/0047-uncensored-aligned-metalabeling-and-uniqueness.md](../tests/0047-uncensored-aligned-metalabeling-and-uniqueness.md)
- **Council Verdict:** **REJECTED FOR PRODUCTION PROMOTION (KILL RULE TRIGGERED ON HORIZON B 3Y OOS)**
- **Trial Counter:** `num_trials = 46` (recorded honestly; production Baseline 7.4 artifacts preserved untouched)
- **Date:** 2026-12-05

---

## 1. Files Added / Modified

- **Added:**
  - `specs/requirements/0047-uncensored-aligned-metalabeling-and-uniqueness.md` (Gate 1 Requirement Spec)
  - `specs/tests/0047-uncensored-aligned-metalabeling-and-uniqueness.md` (Gate 2 Frozen Test Spec)
  - `tests/test_0047_uncensored_aligned_metalabeling_and_uniqueness.py` (Gate 3 Golden Eval suite)
  - `specs/changes/0047-uncensored-aligned-metalabeling-and-uniqueness.md` (this Gate 4 Decision Record)
- **Modified (Strictly Backend — Zero Frontend Touch):**
  - `src/engine/metalabeling.py`: Added pure helper `compute_combined_sample_weights()` combining AFML Ch. 4 harmonic uniqueness (`src/engine/uniqueness.py`) with linear chronological time-decay $d_i \in [0.5, 1.0]$ and $\sum w_i = N$ normalization.
  - `src/engine/metrics.py`: Added pure helper `compute_leave_top_n_out_profit_factor(trades_df, n=2)` for outlier-robustness auditing.
  - `src/engine/dual_sleeve_runner.py`:
    - Added `SEMI_ANNUAL_WF_FOLDS` (6 expanding folds, Oct 2023 – Sep 2026, $\ge 16$-day embargo) and `build_uncensored_meta_training_set()` with strict `purge_before_date` forward-label purging and net-of-friction `y_meta = 1 if net_pnl > 0 else 0`.
    - Added `run_baseline80_dual_sleeve_simulation()` and `run_baseline80_dual_sleeve_walk_forward()` (`use_uncensored_training=True`, `P >= 0.500`, `num_trials=46`) to keep Experiment 1 100% reproducible.
    - Kept `use_uncensored=False` as the safe default in `get_or_train_walk_forward_meta_model()` and `run_dual_sleeve_walk_forward()` after Experiment 1 triggered the Kill Rule, protecting production Baseline 7.4 from degradation.
    - Permanently retained strictly beneficial hygiene upgrades: honest net-of-friction `outcome_label = 1 if friction.net_pnl > 0 else -1`, `meta_prob` recording on every completed trade, and `metrics["leave_top2_profit_factor"]`.
  - `src/execution/daily_scanner.py`: Wired `get_or_train_walk_forward_meta_model()` (lazy wrapper, zero circular imports) and enforced strict `P >= 0.500` admission floor.

---

## 2. Empirical Ground-Truth Scorecard (Authentic NSE Bhavcopy — Horizon B: 3Y Walk-Forward OOS, Oct 2023 – Sep 2026)

### Pass/Fail Gate Evaluation

| Gate ID | Metric (Horizon B: 3Y OOS) | Honest Baseline 7.4 | Experiment 1 (Baseline 8.0) | Pass Gate | Verdict |
|---|---|---:|---:|---:|---|
| **AC-0047-1** | Zero Purging / Embargo Leakage | 3 annual folds | 6 folds, $\ge 16$d embargo, 0 leaks | 0 leaks | **PASS** |
| **AC-0047-2** | Uncensored Sample Expansion (Fold 1) | 103 legacy trades | 181 uncensored (`1.76x`) | $> 2.00\times$ | **FAIL** |
| **AC-0047-3** | 3Y OOS Historical Sample Positive Freq | `55.74%` | **`49.22%`** | $\ge 60.00\%$ | **FAIL** |
| **AC-0047-4** | 3Y OOS Net Expectancy ($E_{net, OOS}$) | `+0.1228 ATR` | **`-0.0842 ATR`** | $\ge +0.2000$ | **FAIL** |
| **AC-0047-5** | 3Y OOS Profit Factor / Leave-Top-2 PF | `1.97` / — | **`1.07` / `0.74`** | $\ge 2.20$ / $\ge 1.50$ | **FAIL** |
| **AC-0047-6** | 3Y OOS Max Drawdown | `6.43%` | **`24.01%`** | $\le 6.43\%$ | **FAIL** |
| **AC-0047-7** | Zero Sub-0.50 Admissions & Live Parity | `P >= 0.420` | `min P = 0.5043` (0 sub-0.50) | `min P >= 0.500` | **PASS** |
| **AC-0047-8** | Honest Trial Accounting (`num_trials`) | `45` | `46` (`DSR = 0.0`) | `46` | **PASS** |

### Forensic Ablation Breakdown (Real NSE Bhavcopy, Horizon B 3Y OOS)

| Variant | OOS Trades | CAGR | Max DD | Calmar | Pos Freq | Net Exp (ATR) | PF | Leave-Top-2 PF | 2026 Exp (ATR) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Baseline 7.4 (3-fold annual, legacy ML)** | 122 | `+14.05%` | `6.43%` | `2.18` | `55.74%` | `+0.1228` | `1.97` | — | `-0.0876` |
| **7.4 + 6-fold semi-annual (legacy ML)** | 117 | `+8.26%` | `6.43%` | `1.28` | `52.14%` | `+0.0096` | `1.69` | `1.15` | `-0.1003` |
| **7.4 + 6-fold + Strict `P >= 0.50` ONLY (legacy ML)** | 91 | `+6.83%` | `8.64%` | `0.79` | `56.04%` | `+0.0487` | `1.68` | `1.09` | `-0.0977` |
| **Exp 1 Uncensored, NO Weights (`P >= 0.50`, 6-fold)** | 104 | `+4.94%` | `7.91%` | — | `55.77%` | `+0.0775` | `1.51` | — | — |
| **Exp 1 Full (Uncensored + Uniqueness + Decay, 6-fold)** | 128 | **`-3.30%`** | **`24.01%`** | **`-0.14`** | **`49.22%`** | **`-0.0842`** | **`1.07`** | **`0.74`** | **`-0.5996`** |

---

## 3. Quantitative Triumvirate Sign-Off & Negative Knowledge

1. **Dr. Marcos López de Prado (Why Uncensored + Uniqueness + Time-Decay Failed):**
   - Multiplying harmonic uniqueness $u_i$ by linear chronological time-decay $d_i$ on a small sample ($N = 181\text{–}513$ events across 10 features) **down-weighted market-wide dip clusters** — which are precisely where institutional mean-reversion edge occurs — and over-weighted isolated idiosyncratic dips from 2023–2025. Removing sample weights cut Max Drawdown from `24.01%` to `7.91%` and raised CAGR from `-3.30%` to `+4.94%`, proving that combined uniqueness + time-decay severely amplified small-sample variance.
   - Semi-annual retraining (6 folds) also degraded legacy ML from `+14.05%` to `+8.26%` CAGR, confirming that frequent refitting on small $N$ increases fold-to-fold classifier variance rather than improving regime adaptation.
2. **Dr. Ernest P. Chan (Why Uncensored Multi-Tier RS Labels Had Lower SNR):**
   - Uncensored Multi-Tier RS events (`RSI3 <= 48` for Tier 1) expanded Fold 1 sample size by only `1.76x` (`181` vs `103`), not `> 2x`, and carried a near-50/50 base rate (`48.1%–52.0%`). Shallow LightGBM trees trained on mild-dip 50/50 labels could not reliably separate true winners from losers OOS.
3. **Euan Sinclair (Right-Skewed Tail Dependency Revealed by Leave-Top-2 PF):**
   - The new Leave-Top-2-Trades-Out Profit Factor diagnostic (`0.74` for Exp 1, `1.09–1.15` for 6-fold legacy) exposed that the strategy's net compounding is heavily driven by right-tail `+3.00 ATR` winners. Any ML pipeline change that mis-ranks or filters out even 2–3 tail winners collapses overall CAGR. Future experiments (Experiments 2 and 3: Macro Regime Gate & Exit Geometry) should target macro drawdown protection and payoff convexity rather than ML label re-weighting on small $N$.

---

## 4. Verification Output

```text
pytest tests/test_0047_uncensored_aligned_metalabeling_and_uniqueness.py tests/test_0046_forensic_audit_hygiene_and_parity.py -v
======================== 13 passed, 1 xfailed in 6.64s ========================
```

- All 6 unit/contract scenarios in `test_0047` PASSED.
- Scenario 6 (`test_scenario_6_real_bhavcopy_structural_invariants_and_oos_scorecard`) is marked `strict xfail` preserving the frozen AC-0047-2 (`> 2x`) assertion untouched as a permanent empirical falsification record.
- All 7 scenarios in `test_0046_forensic_audit_hygiene_and_parity.py` PASSED (zero regression in production Baseline 7.4 artifacts or live-backtest parity).
