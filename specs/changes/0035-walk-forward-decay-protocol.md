# Change & Decision Record: Milestone 0035
## Dual-Horizon Walk-Forward & Alpha Decay Protocol

- **Record ID:** `0035-walk-forward-decay-protocol`
- **Milestone:** Baseline Protocol Hardening (Dual-Horizon Standard & Alpha Decay Tracking)
- **Council Author:** Quantitative Engineering Team (López de Prado, Chan, Sinclair)
- **Date:** 2026-10-24
- **Status:** COMPLETED & VERIFIED (GATE 4)

---

## 1. Summary of Changes

### Code & Specifications
1. **`BRD.md` (§6.4) (Updated):**
   - Formally codified the **Mandatory Dual-Horizon Evaluation Standard** across all quantitative experiments:
     - **Horizon A:** 5-Year Full Ground-Truth Backtest (Oct 2021 – Sep 2026) for macro regime resilience and capital compounding.
     - **Horizon B:** 3-Year Expanding-Window Purged Walk-Forward Out-of-Sample (Oct 2023 – Sep 2026) with $\ge 10$-day embargo gap for authentic out-of-sample edge verification.
   - Formalized the **Strategy Alpha Decay Metric Gatekeeper**:
     - Early OOS (Oct 2023 – Mar 2025) vs Recent OOS (Apr 2025 – Sep 2026).
     - $\Delta E_{OOS} = E_{net, \text{Recent}} - E_{net, \text{Early}}$ and $\text{Decay Ratio} = \frac{E_{net, \text{Recent}}}{E_{net, \text{Early}}}$.
     - Minimum acceptance criteria: $\text{Decay Ratio} \ge 0.60$, Recent OOS $PF \ge 1.30$, Late-period expectancy $> 0.0\text{ ATR}$.
2. **`specs/requirements/0035-walk-forward-decay-protocol.md` (Added):**
   - Formal Gate 1 requirement specification complete with user value rationale, Quantitative Triumvirate Audit, scope/negative scope, and pass/fail gates.
3. **`specs/tests/0035-walk-forward-decay-protocol.md` (Added):**
   - Formal Gate 2 frozen evaluation specification with 5 immutable scenarios.
4. **`src/engine/metrics.py` (Modified):**
   - Implemented `verify_alpha_decay_gatekeeper(decay_metrics, min_decay_ratio=0.60, min_recent_pf=1.30) -> Tuple[bool, str]`.
   - Implemented `compute_alpha_decay_metrics(trades_df, split_date="2025-04-01") -> Dict[str, Any]` computing early/recent expectancy, $\Delta E_{OOS}$, $\text{Decay Ratio}$, early/recent profit factors, annual breakdowns for 2024, 2025, 2026, and gatekeeper evaluation badge.
5. **`src/engine/dual_sleeve_runner.py` (Modified):**
   - Enhanced `run_dual_sleeve_simulation` to accept `start_date`, `end_date`, and callable `meta_model_or_fn`.
   - Implemented `get_or_train_walk_forward_meta_model(train_slice)` with deterministic caching for expanding training windows.
   - Implemented `run_dual_sleeve_walk_forward(df, ...)` simulating the 3-year out-of-sample period (Oct 2023 – Sep 2026) across 3 annual folds with a 16-day embargo gap.
   - Updated `execute_dual_sleeve_benchmark()` to execute both Horizon A and Horizon B simulations, exporting synchronized dual-horizon payloads to `baseline_metrics.json`, `experiments_scorecard.json`, `preloaded_data.js`, and `BASELINE.md`.
6. **`data/static/js/app.js` (Modified):**
   - Updated `renderScorecardTable()` to display both `BASELINE 6.5 (HORIZON A: 5Y FULL)` and `BASELINE 6.5 (HORIZON B: 3Y WF OOS)` side-by-side.
   - Rendered the `SINCLAIR ALPHA DECAY (2023–2026 OOS)` diagnostics row with $\Delta E_{OOS}$, $\text{Decay Ratio}$, recent profit factor, and gatekeeper status badge.
7. **`tests/test_0035_walk_forward_decay_protocol.py` (Added):**
   - 5-scenario golden test suite verifying expanding window invariants, dual-horizon metric synchronization, alpha decay calculation, frictional realism, and static API contracts.
8. **`BASELINE.md` & Production Static JSON Contracts (Regenerated):**
   - Updated `BASELINE.md` with Section 3.1 (Horizon A: 5-Year Ground Truth), Section 3.2 (Horizon B: 3-Year Walk-Forward OOS), and Section 3.3 (Strategy Alpha Decay Trajectory).
   - Exported `data/static/api/v1/baseline_metrics.json` containing `walk_forward_metrics`, `alpha_decay`, and `folds_meta`.
   - Exported `data/static/api/v1/experiments_scorecard.json` containing `walk_forward_baseline`.

---

## 2. Quantitative Triumvirate Sign-Off

### Dr. Marcos López de Prado Lens (Walk-Forward ML Rigor & Anti-Leakage)
- **Sign-off:** Approved.
- **Observations:** In-sample meta-labeling scoring has been completely excised as a proof of future alpha. The 3-year out-of-sample expanding-window walk-forward protocol enforces strict chronological causality: models for test fold $K$ are fitted strictly on past data separated by a $\ge 10$-day embargo gap (16 days actual). Zero bar overlap and zero lookahead leakage exist.

### Dr. Ernest P. Chan Lens (Frictional Realism & Trade Velocity Maintenance)
- **Sign-off:** Approved.
- **Observations:** All 89 trades executed during the 3-year walk-forward out-of-sample period (2023–2026) reflect exact $0.10\%$ slippage and Indian statutory tax deductions (STT, GST, stamp duty, exchange turnover charges). Trade velocity is maintained at $2.47\text{ trades/month}$ ($89 / 36$), comfortably exceeding the $2.0\text{ trades/month}$ liquidity floor.

### Euan Sinclair Lens (Expectancy Dynamics & Alpha Decay Diagnosis)
- **Sign-off:** Approved.
- **Observations:** The dual-horizon framework exposed genuine market reality:
  - Baseline 6.5 achieves an outstanding $+0.3846\text{ ATR}$ Net Expectancy and $2.49$ Profit Factor during Early OOS (Year 2024: $52$ trades, $+0.5068\text{ ATR}$, $PF = 2.94$).
  - However, in Recent OOS (2025–2026), expectancy degraded to $-0.0874\text{ ATR}$ ($PF = 1.25$) due to market chop and evolving volatility microstructure.
  - Overall 3-Year Walk-Forward OOS preserves positive expectancy ($+0.2149\text{ ATR}$, $PF = 1.95$, Win Rate $58.43\%$, $89$ trades).
  - The Sinclair Alpha Decay Gatekeeper correctly diagnosed `DECAY_DETECTED` ($\Delta E_{OOS} = -0.4720\text{ ATR}$, $\text{Decay Ratio} = -0.23$), providing the precise empirical baseline needed for Milestone 0036 (F&O Microstructure features) to resolve.

---

## 3. Verification & Runtime Evidence

### 3.1 Automated Golden Test Suite Verification
```
============================= test session starts =============================
platform win32 -- Python 3.13.11, pytest-9.1.1, pluggy-1.7.0
rootdir: D:\Code\qtrade
configfile: pytest.ini
collected 22 items

tests\test_0035_walk_forward_decay_protocol.py .....                     [ 22%]
tests\test_dashboard_contract.py .......                                 [ 54%]
tests\test_static_api.py .....                                           [ 77%]
tests\test_0034_gap_envelope_asymmetric_target.py .....                  [100%]

============================= 22 passed in 31.62s =============================
```

### 3.2 Live Browser Runtime Verification (`browser_subagent`)
- Executed natively under `file:///D:/Code/qtrade/data/static/index.html` and `file:///D:/Code/qtrade/data/static/papertrade.html`.
- Canvas equity curve chart renders cleanly.
- Scorecard table displays both Horizon A and Horizon B side-by-side with non-null metrics and the Sinclair Alpha Decay diagnostic row.
- Zero placeholder tokens (`--`, `NaN`, `undefined`) across the entire DOM.
- Artifact recording: `baseline65_dual_horizon_verify_1792817362267.webp`.

---

## 4. Ceilings & Upgrade Paths
- `# ponytail: ceiling is annual expanding-window retraining (3 folds) with 10-day embargo`
- `# ponytail: upgrade path is dynamic rolling quarterly retraining or online recursive LightGBM updating`
- Ready for Milestone 0036: Testing F&O microstructure (Futures Open Interest change, Basis, and Sector Residual Momentum) against this new frozen Dual-Horizon Walk-Forward standard to eliminate recent alpha decay.
