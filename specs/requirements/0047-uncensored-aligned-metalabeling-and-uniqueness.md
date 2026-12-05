# Requirement Spec: Milestone 0047
## Experiment 1: Uncensored Barrier-Aligned Meta-Labeling, Sample Uniqueness Weighting & Strict P >= 0.50 Floor

- **Specification ID:** `0047-uncensored-aligned-metalabeling-and-uniqueness`
- **Milestone:** Baseline 8.0 Candidate — ML Core Integrity & Sub-0.50 Dilution Removal (`num_trials = 46`)
- **Status:** APPROVED (GATE 1 USER-PROVIDED SPEC)
- **Council Authors:** Quantitative Engineering Team (Dr. Marcos López de Prado, Dr. Ernest P. Chan, Euan Sinclair)
- **Scope Layer:** Strictly Backend (`src/engine/dual_sleeve_runner.py`, `src/engine/metalabeling.py`, `src/execution/daily_scanner.py`)
- **Date:** 2026-12-05

---

## 1. User Value Rationale & Problem Definition

Following Milestone `0046` (Gate 0 Forensic Hygiene), **Horizon B (3-Year Purged Walk-Forward OOS, Oct 2023 – Sep 2026)** established the honest empirical baseline for production (`run.py` / Baseline 7.4):
- **3Y OOS CAGR:** `14.05%` | **Max Drawdown:** `6.43%` | **Calmar Ratio:** `2.18`
- **3Y OOS Historical Sample Positive Frequency:** `55.74%` (`122 trades`)
- **3Y OOS Net Expectancy:** `+0.1228 ATR` (fails the `+0.200 ATR` Council hurdle)
- **2026 OOS Net Expectancy:** `-0.0876 ATR` (`46.67%` positive frequency; `Decay Ratio = 0.42`, `DECAY_DETECTED`)
- **Deflated Sharpe Ratio (`num_trials = 45`):** `0.0915` (`Annualized Sharpe = 1.26`)

A forensic audit of `src/engine/dual_sleeve_runner.py`, `src/execution/daily_scanner.py`, and `data/static/api/v1/historical_trades.json` revealed **four compounding ML engineering defects** directly responsible for low OOS accuracy and negative 2026 expectancy:

1. **Severe Training–Serving Label & Strategy Mismatch (`src/engine/dual_sleeve_runner.py:88-152`):**
   - `get_or_train_walk_forward_meta_model()` trains LightGBM on trades produced by `benchmark_runner.py`'s legacy `baseline_pullback` simulation (`+1.75 ATR` upper barrier, `5d` vertical horizon, old single-tier `RSI3 <= 35` filter, no bilateral opening bracket, no futures basis gate, no trailing profit lock).
   - In production, Baseline 7.4 executes Multi-Tier RS setups (`RSI3 <= 48/44/40`, `delivery_ratio > 1.08/1.10`) with `+3.00 ATR / -1.00 ATR / 6d` barriers, bilateral opening confirmation (`Low_T <= Open <= Close + 0.60 ATR`), and trailing locks. The secondary classifier is being trained to predict a different strategy than the one deployed.
2. **Portfolio Slot Censoring Bias (`src/engine/dual_sleeve_runner.py:106-113`):**
   - Training exclusively on *executed* trades from a 5-tranche simulator with a 6% drawdown cool-off discards ~60–70% of valid historical primary events whenever tranches are occupied or in cool-off, starving Fold 1–3 of statistical breadth and biasing labels toward low-concurrency days.
3. **Unused Sample Uniqueness Engine & Stale 12-Month Retraining (`src/engine/uniqueness.py`, `dual_sleeve_runner.py:148, 700-746`):**
   - `compute_sample_uniqueness()` was built in Milestone `0003` and `train_pullback_metalabel_model()` accepts `sample_weights`, yet `get_or_train_walk_forward_meta_model()` passes `sample_weights=None`. Concurrent market-wide dip clusters are over-weighted by `3x–5x`.
   - Annual retraining freezes Fold 3 (`2025-09-15`) across all of 2026 without adapting to regime shifts.
4. **Negative-Expectancy Sub-0.50 Admissions in Sleeve B (`dual_sleeve_runner.py:476-501`, `historical_trades.json`):**
   - Baseline 7.4 admits Tier 1/Tier 2 candidates scoring `0.420 <= P < 0.480` into `sleeve_b_tactical` with a tight `-0.80 ATR` lower barrier.
   - Forensic tally of all 41 `sleeve_b_tactical` trades in `historical_trades.json`: **13 net positive trades (`+₹42,580`) vs. 28 net negative trades (`-₹83,385`) = `-₹40,805` net loss**, `31.7%` net positive frequency, and **`-0.2923 ATR` net expectancy** (`-₹20,171` net drag in 2026 alone).
   - Additionally, `dual_sleeve_runner.py:309` assigns `outcome_label = 1` whenever `close_p > buy_fill_price` *before* subtracting statutory friction, mislabeling 5 small net-negative scratches as positive outcomes.

**Paying Trader Value:** Aligning the LightGBM training labels to the exact production barriers on uncensored events, activating harmonic sample uniqueness weighting with semi-annual purged retraining, and eliminating sub-0.50 negative-expectancy admissions directly raises OOS accuracy, restores positive net expectancy after taxes, and removes the single largest capital leak (`-₹40.8k`) with zero parameter curve-fitting.

---

## 2. Quantitative Triumvirate Audit

### Dr. Marcos López de Prado Lens (AFML Ch. 3, 4 & 10 — Meta-Labeling Rigor & Anti-Leakage)
- **Uncensored Path-Dependent Event Labeling:** Every primary multi-tier RS event in the training window passing the bilateral opening envelope and basis gate must be independently labeled via the exact production barrier physics, removing path-dependent portfolio censoring and expanding training sample size `~3x`.
- **Harmonic Sample Uniqueness + Time-Decay (`AFML Ch. 4`):** Weighting each training event $i$ by $w_i = u_i \times d_i$ (where $u_i$ is harmonic uniqueness from `src/engine/uniqueness.py` and $d_i \in [0.5, 1.0]$ is linear chronological decay) eliminates collinear cluster over-weighting while gracefully adapting to recent microstructure.
- **Theoretical Null Boundary ($P \ge 0.500$):** In binary meta-labeling, $P < 0.500$ means the classifier estimates the event is more likely to fail than succeed. Admitting trades down to `0.420` contradicts meta-labeling theory and directly caused Sleeve B's `-0.292 ATR` collapse.
- **Strict Purged & Embargoed Semi-Annual Walk-Forward:** Retraining every 6 months with a mandatory `16-day` embargo gap maintains zero bar overlap and zero forward-label leakage across 6 OOS folds (Oct 2023 – Sep 2026).

### Dr. Ernest P. Chan Lens (Statistical Edge, Frictional Viability & Capacity)
- **Net-of-Friction Binary Target ($y_{\text{meta}}$):** A training event must be labeled $y_{\text{meta}} = 1$ **if and only if** `net_pnl > 0` *after* deducting `0.10%` round-trip slippage and full Indian statutory charges (STT, stamp duty, exchange turnover, SEBI fees, 18% GST). Training LightGBM to avoid gross-flat / net-negative frictional scratches directly improves realized rupee compounding.
- **Eliminating Sub-0.50 Statutory Tax Burn:** Retiring sub-0.50 Sleeve B trades eliminates ~28 losing trades and >₹10,000 in deadweight taxes/slippage without reducing core capacity.
- **Zero-Cash-Sweep & Top 65 F&O Invariants:** Uninvested capital remains strictly at `0.0%` yield; universe remains strictly `TOP65_LIQUID_FO_SYMBOLS`.

### Euan Sinclair Lens (Expectancy Asymmetry & Accuracy Uplift)
- **Stopping Noise-Harvesting in Sleeve B:** Pairing weak `0.42–0.48` setups with a `-0.80 ATR` lower barrier guaranteed Day-1 stop-outs (11 of 41 Sleeve B trades stopped out on Day 1). Removing sub-0.50 trades and using Sleeve B strictly as a `P >= 0.500` high-conviction overflow (or consolidating all slots to `P >= 0.500` Core Swing) immediately restores payoff asymmetry and lifts OOS accuracy.
- **Honest Outcome Accounting:** Fixing `outcome_label` to reflect `net_pnl > 0` eliminates illusory positive frequency inflation on scratch exits.

### Kailash Nadh Lens (Radical Simplicity)
- Reuses existing `src/engine/uniqueness.py`, existing `lightgbm.LGBMClassifier`, and existing `data/parquet/fo_daily_bars/` Parquet archives. Zero new external dependencies; zero grid-search loops.

---

## 3. Scope vs. Negative Scope

### What Is Needed (Backend Scope Only — Strict Frontend/Backend Isolation)
1. **Uncensored Strategy-Aligned Event Labeler (`src/engine/dual_sleeve_runner.py`):**
   - Replace `get_or_train_walk_forward_meta_model()`'s call to legacy `benchmark_runner.run_experiment_simulation(..., "baseline_pullback")` with a pure vectorized/chronological helper `build_uncensored_meta_training_set(train_slice)` that:
     - Extracts **every** Day $T$ Close event passing the exact production Multi-Tier RS pullback filter (`use_multi_tier_rs=True`, `close < sma20`, `range_pos >= 0.40`, `close > ema50`, `basis_pct >= -0.12%`) and Day $T+1$ Open bilateral bracket (`Low_T <= Open <= Close + 0.60 ATR`).
     - Simulates each event independently through the exact production Sleeve A path-dependent barrier & friction stack (`+3.00 ATR`, `-1.00 ATR`, `6d`, trailing profit locks, statutory charges + `0.10%` slippage), recording `entry_date`, `exit_date`, 10 stationary features (`extract_pullback_meta_features`), and net-of-friction binary label `y_meta = 1 if net_pnl > 0 else 0`.
2. **Sample Uniqueness + Linear Time-Decay Weighting (`src/engine/dual_sleeve_runner.py` & `src/engine/metalabeling.py`):**
   - Compute harmonic sample uniqueness $u_i$ on the uncensored training events via `compute_sample_uniqueness()` (`src/engine/uniqueness.py`).
   - Compute linear chronological time-decay $d_i \in [0.5, 1.0]$ sorted by `entry_date`, normalize combined weight $w_i = \frac{u_i d_i}{\sum u_j d_j} \times N$, and pass `sample_weights=w` into `train_pullback_metalabel_model()`.
3. **Semi-Annual (6-Month) Purged Walk-Forward Schedule (`src/engine/dual_sleeve_runner.py`):**
   - Upgrade `run_dual_sleeve_walk_forward()` from 3 annual folds to **6 semi-annual expanding folds** covering `2023-10-01` through `2026-09-30`, each enforcing a strict `16-day` embargo gap between `train_end_date` and `test_start_date` and purging any training event with `exit_date >= test_start_date`.
4. **Enforce Strict $P \ge 0.500$ Admission Floor & Honest `outcome_label` (`src/engine/dual_sleeve_runner.py`, `src/execution/daily_scanner.py`):**
   - Eliminate all `P < 0.500` admissions across both sleeves (`sleeve_a_prob_cutoff = 0.500`, `sleeve_b_prob_cutoff = 0.500`, `use_adaptive_hurdle = False`).
   - Set `outcome_label = 1 if friction.net_pnl > 0 else -1` for completed trades.
   - Wire `daily_scanner.py` to train via the exact same `get_or_train_walk_forward_meta_model()` uncensored pipeline (enforcing 1-for-1 live-vs-backtest ML parity).
5. **Honest Multi-Trial Accounting & Robustness Diagnostics:**
   - Increment `num_trials` from `45` to **`46`**.
   - Add Leave-Top-2-Trades-Out OOS Profit Factor check in evaluation output to prove gains are broad-based, not driven by 1–2 outliers.

### What Is NOT Needed (Negative Scope)
- **NO** hyperparameter grid search (`max_depth=3`, `num_leaves=6`, `reg_alpha=0.5`, `reg_lambda=2.0`, `n_estimators=50` remain frozen).
- **NO** changes to the Macro Regime Gate or Exit Geometry (isolated strictly to Experiments 2 and 3 to prevent bundled-hypothesis confounding).
- **NO** new market features or external data feeds (strictly the existing 10 stationary features on authentic Bhavcopy).
- **NO** frontend HTML/CSS/JS modifications (frozen Static API JSON contract only).
- **NO** cash sweeps or non-Top-65 stocks.

---

## 4. Mathematical Specifications

1. **Net-of-Friction Meta-Label:**
   $$y_i = \mathbb{I}\!\left(\text{Net PnL}_i(\text{Slippage} = 0.10\%, \text{Statutory Taxes}) > 0\right)$$
2. **Combined Uniqueness & Time-Decay Sample Weight:**
   $$u_i = \frac{1}{\tau_i} \sum_{t=t_{i,0}}^{t_{i,1}} \frac{1}{c_t}, \qquad d_i = 0.5 + 0.5 \cdot \frac{\text{rank}(t_{i,0})}{N}, \qquad w_i = N \cdot \frac{u_i d_i}{\sum_{j=1}^N u_j d_j}$$
3. **6-Fold Expanding Purged Walk-Forward Schedule (`embargo = 16 days`):**
   - Fold 1: Train $\le$ `2023-09-15` $\to$ Test `2023-10-01` to `2024-03-31`
   - Fold 2: Train $\le$ `2024-03-15` $\to$ Test `2024-04-01` to `2024-09-30`
   - Fold 3: Train $\le$ `2024-09-15` $\to$ Test `2024-10-01` to `2025-03-31`
   - Fold 4: Train $\le$ `2025-03-15` $\to$ Test `2025-04-01` to `2025-09-30`
   - Fold 5: Train $\le$ `2025-09-15` $\to$ Test `2025-10-01` to `2026-03-31`
   - Fold 6: Train $\le$ `2026-03-15` $\to$ Test `2026-04-01` to `2026-09-30`
4. **Admission Rule:** Execute candidate if and only if $\hat{P}(y = 1 \mid X_T) \ge 0.500$.

---

## 5. Acceptance Criteria & Pass/Fail Gates (Evaluated Strictly on Horizon B: 3Y Walk-Forward OOS)

| Gate ID | Horizon B (3Y OOS) Metric | Honest Baseline 7.4 | Experiment 1 Pass Gate |
|---|---|---|---|
| **AC-0047-1** | **Zero Purging/Embargo Leakage** | 16-day embargo | 0 training events with `exit_date >= test_start_date` across all 6 folds |
| **AC-0047-2** | **Uncensored Sample & Uniqueness** | Censored, `w=None` | Training events strictly $> 2\times$ legacy count; $\sum w_i = N$ with $u_i \in (0, 1]$ |
| **AC-0047-3** | **3Y OOS Historical Sample Positive Frequency** | `55.74%` | **$\ge 60.00\%$** (net-of-friction `net_pnl > 0`) |
| **AC-0047-4** | **3Y OOS Net Expectancy ($E_{net, OOS}$)** | `+0.1228 ATR` | **$\ge +0.2000\text{ ATR}$** |
| **AC-0047-5** | **3Y OOS Profit Factor ($PF_{OOS}$)** | `1.97` | **$\ge 2.20$** (and **$\ge 1.50$** after Leave-Top-2-Trades-Out) |
| **AC-0047-6** | **3Y OOS Max Drawdown** | `6.43%` | **$\le 6.43\%$** (zero drawdown degradation) |
| **AC-0047-7** | **Zero Sub-0.50 Admissions & Live Parity** | `P >= 0.420` | Zero trades with `meta_prob < 0.500`; `daily_scanner.py` uses identical uncensored trainer |
| **AC-0047-8** | **Honest Trial Accounting** | `num_trials = 45` | `num_trials = 46` propagated into DSR and static API contracts |

> **Kill Rule:** If Experiment 1 improves Horizon A (in-sample) but fails **AC-0047-3**, **AC-0047-4**, or **AC-0047-6** on Horizon B (3Y OOS), **REJECT** and record negative knowledge in `specs/changes/0047-*.md`.
