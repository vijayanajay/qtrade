# Test Spec: 0009 Three-Path Empirical Strategy Tournament
## Frozen Golden Eval for Experiments 4, 5, and 6

### Scenario 1: Experiment 4 (Extended Horizon Breakout) Signal & Barrier Verification
- **Given:**
  - Daily bars dataframe for a constituent equity.
  - A valid 20-day high breakout with delivery volume $> 1.5\times$ 20d SMA and positive OI.
- **When:**
  - `run_experiment_simulation(df, "extended_breakout", n_trials=5)` is executed.
- **Then:**
  - Upper barrier is configured to $+3.0 \times \text{ATR}$.
  - Lower barrier is configured to $-1.5 \times \text{ATR}$.
  - Vertical horizon is configured to 7 holding days.
  - Returns valid trade ledger and performance metrics with $N_{\text{trials}} = 5$.

---

### Scenario 2: Experiment 5 (Institutional Mean-Reversion Pullback) Signal & Barrier Verification
- **Given:**
  - A stock in a primary uptrend ($Close > 50\text{d EMA}$).
  - A short-term liquidity dip where $RSI_3 < 35$ and delivery volume $> 1.5\times$ 20d SMA.
- **When:**
  - `run_experiment_simulation(df, "institutional_pullback", n_trials=6)` is executed.
- **Then:**
  - Position is entered at Day $T+1$ Open with $0.10\%$ slippage.
  - Exit triggers when Close crosses above 20-day SMA or reaches $+1.5 \times \text{ATR}$, or hits lower stop $-1.0 \times \text{ATR}$, or reaches 5-day vertical horizon.
  - Computes Sinclair $MFE / MAE$ ratio and Chan itemized friction for each trade.

---

### Scenario 3: Experiment 6 (Market Breadth Expansion Gate) Verification
- **Given:**
  - Universe daily bars across Top NSE constituents.
- **When:**
  - Market breadth is $< 60\%$ (fewer than 60% of stocks above their 50d EMA).
- **Then:**
  - Any 20-day breakout signal on that date is blocked from execution.
- **When:**
  - Market breadth is $\ge 60\%$.
- **Then:**
  - Breakout signal is allocated up to available tranche capacity.

---

### Scenario 4: Master 7-Trial Tournament Comparison & DSR Evaluation
- **Given:**
  - All 6 experimental configurations (Baseline, Meta-Labeling, Sector Momentum, Market Regime, Extended Breakout, Institutional Pullback, Regime Breadth).
- **When:**
  - `execute_full_benchmark_suite()` runs across all 7 trials.
- **Then:**
  - Each experiment receives its proper cumulative $N_{\text{trials}} \in [1, 7]$.
  - DSR is computed for all 7 variations.
  - An experiment is assigned `ADOPT` only if $\Delta \text{Calmar} \ge +20\%$, $\text{Max DD} \le 9.78\%$, $E_{\text{net}} > 0.05 \text{ ATR}$, and $DSR > 0.50$.
  - Output is exported to `data/static/api/v1/experiments_scorecard.json` and `data/static/js/preloaded_data.js`.
