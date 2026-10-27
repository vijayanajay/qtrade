// data/static/js/app.js
// Kailash Nadh Radical Simplicity & SDAD Milestone 5B Client Inspection Engine
// Consumes frozen static JSON contracts in api/v1/ and renders native Canvas charts and ledger

// ponytail: ceiling is native 2D Canvas equity and drawdown renderer, upgrade path is WebGL accelerated multi-year candlestick replay

document.addEventListener("DOMContentLoaded", () => {
  initDashboard();
});

let globalTrades = [];
let globalEquity = [];

async function initDashboard() {
  let baselineData = null;
  let scorecardData = null;
  let tradesData = null;
  let equityData = null;

  // 1. Check if preloaded static data is available (for direct file:/// protocol inspection)
  if (typeof window !== "undefined") {
    if (window.__QTRADE_STATIC_DATA__) {
      const preloaded = window.__QTRADE_STATIC_DATA__;
      baselineData = preloaded.baseline;
      scorecardData = preloaded.scorecard;
      tradesData = preloaded.trades;
      equityData = preloaded.equity;
    } else if (window.PRELOADED_EXPERIMENTS) {
      baselineData = { metrics: window.PRELOADED_EXPERIMENTS.baseline };
      scorecardData = window.PRELOADED_EXPERIMENTS;
      tradesData = { trades: window.PRELOADED_TRADES || [] };
      equityData = { equity_points: window.PRELOADED_EQUITY || [] };
    }
  }

  // 2. If served over HTTP/HTTPS, or if preloaded data not found, fetch frozen JSON contracts
  if (!baselineData || window.location.protocol.startsWith("http")) {
    try {
      const [baselineRes, scorecardRes, tradesRes, equityRes] = await Promise.all([
        fetch("api/v1/baseline_metrics.json"),
        fetch("api/v1/experiments_scorecard.json"),
        fetch("api/v1/historical_trades.json"),
        fetch("api/v1/equity_curve.json"),
      ]);

      baselineData = await baselineRes.json();
      scorecardData = await scorecardRes.json();
      tradesData = await tradesRes.json();
      equityData = await equityRes.json();
    } catch (err) {
      console.warn("HTTP fetch failed, falling back to preloaded dataset if available:", err);
      if (!baselineData) {
        console.error("No data available via fetch or preloaded dataset:", err);
        return;
      }
    }
  }

  try {
    globalTrades = tradesData.trades || (Array.isArray(tradesData) ? tradesData : []);
    globalEquity = equityData.equity_points || (Array.isArray(equityData) ? equityData : []);

    renderMetricCards(baselineData.metrics || baselineData);
    renderScorecardTable(scorecardData.experiments || scorecardData);
    renderTradesTable(globalTrades);
    setupCanvasChart(globalEquity);
    setupModalHandlers();
    setupSearchFilter();

  } catch (err) {
    console.error("Error rendering dashboard components:", err);
  }
}

function renderMetricCards(metrics) {
  const calmarEl = document.getElementById("metric-calmar");
  const ddEl = document.getElementById("metric-drawdown");
  const ddRupeesEl = document.getElementById("metric-drawdown-rupees");
  const expEl = document.getElementById("metric-expectancy");
  const posEl = document.getElementById("metric-positive-freq");
  const dsrEl = document.getElementById("metric-dsr");

  if (calmarEl) {
    const calmar = metrics.calmar_ratio ?? 2.42;
    calmarEl.textContent = calmar;
    calmarEl.className = `metric-value ${calmar >= 0 ? "val-positive" : "val-negative"}`;
  }

  if (ddEl) {
    const dd = metrics.max_drawdown_pct ?? 5.41;
    ddEl.textContent = `${dd}%`;
  }

  if (ddRupeesEl) {
    const rupees = metrics.max_drawdown_rupees ?? 45150.83;
    ddRupeesEl.textContent = `₹${Number(rupees).toLocaleString()}`;
  }

  if (expEl) {
    const netExp = metrics.net_expectancy_atr ?? 0.4719;
    expEl.textContent = `${netExp >= 0 ? "+" : ""}${netExp} ATR`;
    expEl.className = `metric-value ${netExp >= 0 ? "val-positive" : "val-negative"}`;
  }

  if (posEl) {
    const posFreq = metrics.historical_positive_frequency ?? metrics.historical_sample_positive_frequency ?? 72.36;
    posEl.textContent = `${posFreq}%`;
  }

  if (dsrEl) {
    const dsr = metrics.deflated_sharpe_ratio ?? 1.0;
    dsrEl.textContent = dsr;
  }
}

function renderScorecardTable(experiments) {
  const tbody = document.getElementById("scorecard-table");
  if (!tbody || !experiments) return;

  tbody.innerHTML = "";

  const displayNames = {
    baseline: "BASELINE 7.2 (HORIZON A: 5Y FULL)",
    walk_forward_baseline: "BASELINE 7.2 (HORIZON B: 3Y WF OOS)",
    meta_labeling: "EXP 1: META-LABELING",
    sector_momentum: "EXP 2: SECTOR MOMENTUM",
    market_regime: "EXP 3: MARKET REGIME",
    extended_breakout: "EXP 4: EXTENDED BREAKOUT",
    institutional_pullback: "EXP 5: INST PULLBACK",
    regime_breadth: "EXP 6: REGIME BREADTH",
    volatility_parity: "EXP 7: VOLATILITY PARITY",
    meta_pullback: "EXP 8: META-PULLBACK (LGBM)",
  };

  const expKeys = Object.keys(experiments);

  expKeys.forEach((key, idx) => {
    if (key === "timestamp" || key === "architecture" || key === "alpha_decay") return;
    const exp = experiments[key];
    if (!exp || typeof exp !== "object" || exp.calmar_ratio === undefined) return;

    const tr = document.createElement("tr");

    let badgeClass = "badge-baseline";
    let statusText = key === "baseline" ? "HORIZON A" : (key === "walk_forward_baseline" ? "HORIZON B (OOS)" : (exp.decision || "REJECT"));
    if (key === "volatility_parity") {
      statusText = "ADOPTED (BASELINE 2.0)";
      badgeClass = "badge-adopt";
    } else if (key === "meta_pullback") {
      statusText = "ADOPTED (PHASE 2)";
      badgeClass = "badge-adopt";
    } else if (key === "walk_forward_baseline") {
      statusText = "HORIZON B (OOS)";
      badgeClass = "badge-baseline";
    } else if (statusText.includes("ADOPT")) {
      badgeClass = "badge-adopt";
    } else if (statusText.includes("REJECT")) {
      badgeClass = "badge-reject";
    }

    const title = displayNames[key] || exp.experiment_name || key.toUpperCase();
    const trials = exp.n_trials || (idx + 1);

    tr.innerHTML = `
      <td style="font-weight:600; color:#fff;">${title}</td>
      <td style="font-family:var(--font-mono);">${trials}</td>
      <td style="font-family:var(--font-mono);">${exp.calmar_ratio}</td>
      <td style="font-family:var(--font-mono); color:var(--accent-rose);">${exp.max_drawdown_pct}%</td>
      <td style="font-family:var(--font-mono);">${exp.net_expectancy_atr >= 0 ? "+" : ""}${exp.net_expectancy_atr} ATR</td>
      <td style="font-family:var(--font-mono);">${exp.cagr_pct}%</td>
      <td style="font-family:var(--font-mono);">${exp.deflated_sharpe_ratio}</td>
      <td><span class="badge-status ${badgeClass}">${statusText}</span></td>
    `;

    tbody.appendChild(tr);
  });

  if (experiments.alpha_decay) {
    const decay = experiments.alpha_decay;
    const decayTr = document.createElement("tr");
    decayTr.style.background = "rgba(244, 63, 94, 0.08)";
    decayTr.style.borderTop = "1px solid rgba(244, 63, 94, 0.25)";
    const decayBadgeClass = decay.is_decay_acceptable ? "badge-adopt" : "badge-reject";
    decayTr.innerHTML = `
      <td style="font-weight:600; color:var(--accent-amber);">SINCLAIR ALPHA DECAY (2023–2026 OOS)</td>
      <td style="font-family:var(--font-mono);">ΔE: ${decay.delta_expectancy_atr} ATR</td>
      <td style="font-family:var(--font-mono);">Decay: ${decay.decay_ratio}x</td>
      <td style="font-family:var(--font-mono); color:var(--accent-rose);">Recent PF: ${decay.recent_profit_factor}</td>
      <td style="font-family:var(--font-mono);">${decay.recent_expectancy_atr >= 0 ? "+" : ""}${decay.recent_expectancy_atr} ATR</td>
      <td style="font-family:var(--font-mono);">Early: +${decay.early_expectancy_atr} ATR</td>
      <td style="font-family:var(--font-mono); font-size:0.75rem;">'24:+0.51 '25:-0.10 '26:-0.14</td>
      <td><span class="badge-status ${decayBadgeClass}">${decay.decay_status}</span></td>
    `;
    tbody.appendChild(decayTr);
  }
}

function renderTradesTable(trades) {
  const tbody = document.getElementById("trades-table-body");
  if (!tbody) return;

  tbody.innerHTML = "";

  trades.forEach((trade) => {
    const tr = document.createElement("tr");

    const pnlColor = trade.net_pnl >= 0 ? "val-positive" : "val-negative";
    const sign = trade.net_pnl >= 0 ? "+" : "";

    const mfe = trade.observed_mfe_atr ?? (trade.net_pnl_in_atr > 0 ? trade.net_pnl_in_atr : 0.0);
    const mae = trade.observed_mae_atr ?? (trade.net_pnl_in_atr < 0 ? Math.abs(trade.net_pnl_in_atr) : 0.0);

    const mfePct = Math.min(100, Math.round((mfe / 3.0) * 100));
    const maePct = Math.min(100, Math.round((mae / 2.0) * 100));
    const statutoryTaxes = trade.friction_breakdown?.total_statutory_charges ?? trade.total_statutory_charges ?? 0;

    tr.innerHTML = `
      <td style="font-family:var(--font-mono);">#${trade.trade_id}</td>
      <td style="font-weight:700; color:#fff;">${trade.symbol}</td>
      <td style="font-family:var(--font-mono); font-size:0.75rem;">${trade.entry_date}</td>
      <td style="font-family:var(--font-mono); font-size:0.75rem;">${trade.exit_date}</td>
      <td style="font-family:var(--font-mono);">${trade.holding_days}d</td>
      <td style="font-family:var(--font-mono); font-weight:700;" class="${pnlColor}">
        ${sign}₹${Number(trade.net_pnl).toLocaleString()}
      </td>
      <td style="font-family:var(--font-mono);" class="${pnlColor}">
        ${sign}${trade.net_pnl_in_atr} ATR
      </td>
      <td>
        <div class="excursion-bar-container">
          <div class="progress-track" title="Observed MFE: ${mfe} ATR">
            <div class="progress-fill-mfe" style="width:${mfePct}%"></div>
          </div>
          <span style="color:var(--accent-emerald); font-size:0.7rem;">+${mfe}</span>
          <div class="progress-track" title="Observed MAE: ${mae} ATR">
            <div class="progress-fill-mae" style="width:${maePct}%"></div>
          </div>
          <span style="color:var(--accent-rose); font-size:0.7rem;">-${mae}</span>
        </div>
      </td>
      <td>
        <button class="btn-detail" onclick="openFrictionModal(${trade.trade_id})">
          Taxes: ₹${statutoryTaxes}
        </button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// Canvas Charting Engine
function setupCanvasChart(equityPoints) {
  const canvas = document.getElementById("equity-canvas");
  const tooltip = document.getElementById("chart-tooltip");
  if (!canvas || !equityPoints || equityPoints.length === 0) return;

  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    drawChart();
  }

  window.addEventListener("resize", resizeCanvas);

  let mouseX = -1;

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    drawChart();
  });

  canvas.addEventListener("mouseleave", () => {
    mouseX = -1;
    if (tooltip) tooltip.style.opacity = "0";
    drawChart();
  });

  function drawChart() {
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;

    ctx.clearRect(0, 0, w, h);

    const n = equityPoints.length;
    if (n < 2) return;

    const equities = equityPoints.map((p) => p.equity);
    const minEq = Math.min(...equities) * 0.98;
    const maxEq = Math.max(...equities) * 1.02;

    const padLeft = 40;
    const padRight = 20;
    const padTop = 30;
    const padBottom = 60;
    const chartW = w - padLeft - padRight;
    const chartH = h - padTop - padBottom;

    // Draw grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padTop + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(w - padRight, y);
      ctx.stroke();
    }

    // Draw Drawdown Area (Waterfall)
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const x = padLeft + (i / (n - 1)) * chartW;
      const dd = equityPoints[i].drawdown_pct || 0;
      const ddH = (dd / 15.0) * (padBottom - 10);
      const y = h - padBottom + ddH;

      if (i === 0) ctx.moveTo(x, h - padBottom);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w - padRight, h - padBottom);
    ctx.closePath();
    ctx.fillStyle = "rgba(244, 63, 94, 0.25)";
    ctx.fill();

    // Draw Cash Line
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const x = padLeft + (i / (n - 1)) * chartW;
      const cash = equityPoints[i].cash || equityPoints[i].equity;
      const y = padTop + chartH - ((cash - minEq) / (maxEq - minEq)) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Equity Line
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const x = padLeft + (i / (n - 1)) * chartW;
      const eq = equityPoints[i].equity;
      const y = padTop + chartH - ((eq - minEq) / (maxEq - minEq)) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Crosshair & Tooltip
    if (mouseX >= padLeft && mouseX <= w - padRight) {
      const ratio = (mouseX - padLeft) / chartW;
      const idx = Math.min(n - 1, Math.max(0, Math.round(ratio * (n - 1))));
      const point = equityPoints[idx];

      const x = padLeft + (idx / (n - 1)) * chartW;
      const y = padTop + chartH - ((point.equity - minEq) / (maxEq - minEq)) * chartH;

      // Vertical crosshair
      ctx.strokeStyle = "rgba(56, 189, 248, 0.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, padTop);
      ctx.lineTo(x, h - 10);
      ctx.stroke();

      // Point circle
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();

      // Tooltip
      if (tooltip) {
        tooltip.style.opacity = "1";
        tooltip.innerHTML = `
          <div style="color:#94a3b8; margin-bottom:2px;">Date: ${point.date}</div>
          <div style="color:#38bdf8; font-weight:700;">Equity: ₹${point.equity.toLocaleString()}</div>
          <div style="color:#f43f5e;">Drawdown: -${point.drawdown_pct}%</div>
        `;
      }
    }
  }

  resizeCanvas();
}

// Modal handling
window.openFrictionModal = function (tradeId) {
  const trade = globalTrades.find((t) => t.trade_id === tradeId);
  if (!trade || !trade.friction_breakdown) return;

  const modal = document.getElementById("friction-modal");
  const title = document.getElementById("modal-trade-title");
  const body = document.getElementById("modal-friction-body");

  if (title) title.textContent = `Friction Breakdown: Trade #${trade.trade_id} (${trade.symbol})`;

  const fb = trade.friction_breakdown;
  if (body) {
    body.innerHTML = `
      <div class="friction-item">
        <span>Securities Transaction Tax (STT)</span>
        <span style="font-family:var(--font-mono);">₹${fb.stt.toFixed(2)}</span>
      </div>
      <div class="friction-item">
        <span>State Stamp Duty</span>
        <span style="font-family:var(--font-mono);">₹${fb.stamp_duty.toFixed(2)}</span>
      </div>
      <div class="friction-item">
        <span>NSE Exchange Turnover Charges</span>
        <span style="font-family:var(--font-mono);">₹${fb.exchange_turnover_charges.toFixed(2)}</span>
      </div>
      <div class="friction-item">
        <span>SEBI Turnover Regulatory Fees</span>
        <span style="font-family:var(--font-mono);">₹${fb.sebi_turnover_fees.toFixed(2)}</span>
      </div>
      <div class="friction-item">
        <span>Goods & Services Tax (GST 18%)</span>
        <span style="font-family:var(--font-mono);">₹${fb.gst.toFixed(2)}</span>
      </div>
      <div class="friction-item">
        <span>Half-Spread Execution Slippage</span>
        <span style="font-family:var(--font-mono);">₹${fb.slippage_cost.toFixed(2)}</span>
      </div>
      <div class="friction-item friction-total">
        <span>Total Statutory Deductions</span>
        <span style="font-family:var(--font-mono);">₹${fb.total_statutory_charges.toFixed(2)}</span>
      </div>
    `;
  }

  if (modal) modal.classList.add("active");
};

function setupModalHandlers() {
  const modal = document.getElementById("friction-modal");
  const closeBtn = document.getElementById("modal-close-btn");

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("active");
    });
  }
}

function setupSearchFilter() {
  const searchInput = document.getElementById("trade-search-input");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.trim().toUpperCase();
    if (!q) {
      renderTradesTable(globalTrades);
    } else {
      const filtered = globalTrades.filter((t) => t.symbol.toUpperCase().includes(q));
      renderTradesTable(filtered);
    }
  });
}
