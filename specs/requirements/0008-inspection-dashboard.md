# Gate 1 Requirement Spec: 0008-inspection-dashboard

## Title
Milestone 5B: Inspection Dashboard UI (Decoupled Static Client Presentation Layer)

---

## User Value Rationale
Quantitative research is incomplete without visual verification of empirical trade behavior across time. While terminal tables and flat JSON contracts provide mathematical proof, a quantitative trader or risk manager requires interactive visual inspection to verify:
1. **Regime Behavior:** How the equity curve navigated historical market stress regimes (such as the early 2022 correction or 2024 volatility spikes).
2. **Drawdown Duration:** The exact duration, depth, and underwater recovery periods of portfolio equity.
3. **Excursion Path Distribution:** Whether the $+2.0 \times ATR$ take-profit or $-1.0 \times ATR$ stop-loss barriers were hit early or suffered adverse excursion.
4. **Frictional Drag:** How much gross profit was consumed by Indian statutory taxes (STT, stamp duty, GST, exchange fees) and execution slippage.

Milestone 5B delivers a **Kailash Nadh radically simple, high-aesthetic Inspection Dashboard** (`data/static/`):
- **100% Decoupled Static Architecture:** Pure Vanilla HTML5, modern CSS, and HTML5 Canvas. Zero Node.js/npm dependencies, zero webpack/vite bundlers, and zero server-side Python runtime.
- **SEBI Safe-Harbor Compliance:** Prominent statutory disclosures, strictly enforcing descriptive retrospective terminology (`historical_sample_positive_frequency`, `observed_mfe_atr`, `observed_mae_atr`).
- **Parallel Dev Seam:** Consumes solely the frozen JSON contracts in `data/static/api/v1/`.

---

## Scope vs. Negative Scope

### What Is In Scope (Strictly Frontend Static UI)
- **Static Assets in `data/static/`:**
  - `data/static/index.html`: Semantic, responsive HTML5 layout with accessible heading hierarchy and unique element IDs.
  - `data/static/css/styles.css`: Sleek dark-mode design system with curated HSL color palette, Google Font (Inter), subtle glassmorphism, responsive grid layout, and smooth micro-animations.
  - `data/static/js/app.js`: Lightweight, modular Vanilla JavaScript engine that:
    - Fetches the 4 frozen contract endpoints from `api/v1/`:
      - `baseline_metrics.json`
      - `experiments_scorecard.json`
      - `historical_trades.json`
      - `equity_curve.json`
    - Renders an interactive, zero-dependency HTML5 Canvas chart displaying:
      - Portfolio Equity Curve (with Cash balance line).
      - Drawdown Waterfall Chart (shaded peak-to-trough drawdown area).
      - Crosshair scrubbing with interactive hover tooltip displaying Date, Equity, and Drawdown %.
    - Renders the **Empirical Experiment Scorecard Comparison Matrix** (Baseline vs. Exp 1 vs. Exp 2 vs. Exp 3) with Deflated Sharpe Ratio multi-trial indicators ($N_1 \dots N_4$) and adoption status badges (`BASELINE`, `ADOPT`, `REJECT`).
    - Renders a searchable, paginated/filterable **Historical Closed Trades Table** with:
      - Outcome badge (`Upper Barrier`, `Lower Barrier`, `Vertical Exit`, `Adverse Gap`).
      - Clickable inspection modal/drawer showing the full **Chan Frictional Breakdown** (STT, Stamp Duty, Exchange Charges, SEBI fees, GST, Slippage) down to exact paise.
      - **Sinclair Excursion Metrics**: `observed_mfe_atr` and `observed_mae_atr` visual progress bars.
- **SEBI Statutory Disclosure Banner:**
  - Prominent, non-dismissible statutory header stating:
    *"Research and educational historical pattern analysis only. All metrics represent past observations under specific historical regimes. Zero predictive claims or buy/sell recommendations."*

### What Is Out of Scope (Negative Scope)
- **No Python or Server Runtimes in Frontend:** Zero Python code, zero Jinja2/Django templates. The frontend is 100% static client assets.
- **No Node.js / NPM Ecosystem:** No React, Vue, Svelte, Tailwind CLI, Webpack, or npm dependencies. All code runs natively in modern web browsers.
- **No Heavy Third-Party Charting Bloat:** No D3.js (500KB) or Chart.js bloat. High-performance, lightweight Canvas renderer written in native JavaScript.
- **No Live Trading or Broker Connectivity:** No Zerodha Kite / Angel One broker login or live order submission. This is strictly a historical research inspection dashboard.

---

## Quantitative Triumvirate Audit (Mandatory Default Review)

### 1. Dr. Ernest P. Chan Lens (Friction, Stationarity & Sizing)
- **Visualizing Frictional Erosion:**
  - *Audit:* The dashboard must provide a visual breakdown of Gross Return vs. Net Return after statutory deductions, making the heavy toll of Indian delivery taxes (STT + Stamp Duty + GST) transparent to the user.
- **Account Sizing Verification:**
  - *Audit:* The equity chart must display cash vs. invested capital to prove the 5-tranche bounded capital rule was never violated.

### 2. Euan Sinclair Lens (Expectancy, Volatility & Microstructure)
- **Excursion Visualization (MFE / MAE):**
  - *Audit:* In the trades table, trades must display horizontal excursion bars showing how far price drifted into favorable ($MFE$) and adverse ($MAE$) territory in ATR units.
- **Drawdown Duration Reality:**
  - *Audit:* The drawdown waterfall chart must clearly show underwater time, preventing psychological overconfidence from simple ending CAGR figures.

### 3. Dr. Marcos López de Prado Lens (Financial ML Rigor & Anti-Leakage)
- **Multiple Testing Transparency:**
  - *Audit:* In the Experiment Scorecard view, the Deflated Sharpe Ratio must explicitly show the trial count penalty ($N_{\text{trials}} = 1, 2, 3, 4$), visibly educating the trader that testing multiple strategies lowers statistical significance.
- **Zero Information Leakage in Time Series:**
  - *Audit:* Chart timelines and trade tables must display only closed, finalized historical daily bars with zero lookahead indicators.

---

## Ceilings & Boundaries (Ponytail Annotations)
- `app.js`: `# ponytail: ceiling is native 2D Canvas equity and drawdown renderer, upgrade path is WebGL accelerated multi-year candlestick replay`.
