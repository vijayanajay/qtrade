// data/static/js/papertrade.js
// Kailash Nadh Radical Simplicity & Forward Paper-Trading Cockpit Engine
// Consumes frozen static JSON contract in api/v1/papertrade_status.json and renders real-time radar

document.addEventListener("DOMContentLoaded", () => {
  initCockpit();
  setupAutoRefresh();
});

let countdownSeconds = 30;
let refreshInterval = null;

async function loadStatusData() {
  let statusData = null;

  // 1. Check if preloaded static data is available (for native zero-server file:/// execution)
  if (typeof window !== "undefined" && window.__PAPERTRADE_STATUS__) {
    statusData = window.__PAPERTRADE_STATUS__;
  }

  // 2. If served over HTTP or if fetch is available, fetch fresh JSON contract
  try {
    const res = await fetch("api/v1/papertrade_status.json?t=" + new Date().getTime());
    if (res.ok) {
      statusData = await res.json();
    }
  } catch (err) {
    // Expected under file:/// without server, fallback to preloaded data
  }

  return statusData;
}

async function initCockpit() {
  const data = await loadStatusData();
  if (!data) {
    console.warn("No paper-trade status data found.");
    return;
  }

  renderAccountMetrics(data);
  renderActiveHoldings(data);
  renderTier1Buys(data);
  renderTier2Radar(data);
  renderTier3Coiling(data);
  renderCandidateAudit(data);
  renderPerformanceScorecard(data);
  renderTier4Dormant(data);
}

function renderAccountMetrics(data) {
  const p = data.portfolio || {};
  const totalEquity = p.total_equity || p.cash || 500000.0;
  const cash = p.cash !== undefined ? p.cash : 500000.0;
  const activeCount = p.active_position_count || (data.open_positions ? data.open_positions.length : 0);
  const maxTranches = p.max_tranches || 4;
  const unrealizedPnl = p.unrealized_pnl_rupees || 0.0;

  document.getElementById("metric-total-equity").textContent = `Rs.${formatNumber(totalEquity)}`;
  document.getElementById("metric-cash-balance").textContent = `Rs.${formatNumber(cash)}`;
  document.getElementById("metric-active-tranches").textContent = `${activeCount} / ${maxTranches}`;

  const slotsOpen = Math.max(0, maxTranches - activeCount);
  document.getElementById("metric-slots-available").textContent = `${slotsOpen} Slot${slotsOpen === 1 ? '' : 's'} Open (${activeCount === 0 ? '55% Solo Cap' : '30% Base Cap'})`;

  const pnlEl = document.getElementById("metric-unrealized-pnl");
  const pnlSign = unrealizedPnl > 0 ? "+" : "";
  pnlEl.textContent = `${pnlSign}Rs.${formatNumber(unrealizedPnl)}`;
  pnlEl.className = "metric-value " + (unrealizedPnl > 0 ? "val-positive" : (unrealizedPnl < 0 ? "val-negative" : "val-neutral"));

  document.getElementById("metric-scan-date").textContent = data.scan_date || "--";
  if (data.timestamp) {
    const t = new Date(data.timestamp);
    document.getElementById("metric-last-updated").textContent = "Updated " + t.toLocaleTimeString();
  }
}

// ==========================================================================
// Triple-Barrier Progress Gauge (Milestone 0045)
// Descriptive barrier geometry only: no directional call, no forecast.
// ==========================================================================
const BARRIER_HISTORICAL_MAE = { ge025_pct: 66.7, ge050_pct: 39.8 };
const BARRIER_ZONE_LABELS = {
  NOISE_BAND: "Routine Pullback Noise Band",
  DEEP_TEST: "Deep Barrier Test Zone",
  ADVANCING: "Positive Drift Zone",
  PROFIT_RATCHET: "Profit Ratchet Zone"
};

function computeBarrierGaugeState(pos) {
  pos = pos || {};
  const num = (v, fallback) => {
    if (v === null || v === undefined || v === "") return fallback;
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  };
  const round = (v) => (Number.isFinite(v) ? Math.round(v * 100) / 100 : 0.0);

  const entry = num(pos.entry_price, 0.0);
  const stop = num(pos.current_stop_price, entry);
  const target = num(pos.target_price, entry);
  const atr = num(pos.atr14, 0.0);
  const ltp = num(pos.current_price, entry);

  // All track positions normalize along [current_stop_price, target_price].
  const span = target - stop;
  const pct = (price) => {
    if (!(span > 0)) return 50.0;
    const raw = ((price - stop) / span) * 100.0;
    return Number.isFinite(raw) ? Math.min(100.0, Math.max(0.0, raw)) : 50.0;
  };

  const cushionRupees = round(ltp - stop);
  const cushionAtr = atr > 0 ? round((ltp - stop) / atr) : 0.0;
  const pnlAtr = atr > 0 ? (ltp - entry) / atr : 0.0;
  const ratchetPrice = entry + atr;

  let zoneKey = "ADVANCING";
  if (pnlAtr >= 1.0) zoneKey = "PROFIT_RATCHET";
  else if (pnlAtr < -0.60) zoneKey = "DEEP_TEST";
  else if (pnlAtr < 0.0) zoneKey = "NOISE_BAND";

  const atr2 = (v) => (Number.isFinite(v) ? v.toFixed(2) : "0.00");
  const money = (v) => formatNumber(round(v));
  const cushionText = `Rs.${money(cushionRupees)} (${atr2(cushionAtr)} ATR)`;

  let contextMessage;
  if (zoneKey === "NOISE_BAND") {
    contextMessage = `Historical sample observation (Baseline 7.4 positive-exit trades): ` +
      `${BARRIER_HISTORICAL_MAE.ge025_pct}% dipped at least 0.25 ATR and ` +
      `${BARRIER_HISTORICAL_MAE.ge050_pct}% dipped at least 0.50 ATR below entry before reaching target. ` +
      `Remaining cushion: ${cushionText} above stop at Rs.${money(stop)}.`;
  } else if (zoneKey === "DEEP_TEST") {
    contextMessage = `Deep Barrier Test Zone: live price is ${atr2(Math.abs(pnlAtr))} ATR below entry, ` +
      `leaving ${cushionText} above stop at Rs.${money(stop)}. Protection is delegated to the broker GTT ` +
      `stop; the -1.00 ATR lower barrier defines invalidation.`;
  } else if (zoneKey === "ADVANCING") {
    contextMessage = `Positive Drift Zone: live price is +${atr2(pnlAtr)} ATR above entry. ` +
      `Stage 1 breakeven ratchet arms at +1.00 ATR (Rs.${money(ratchetPrice)}); cushion above stop is ${cushionText}.`;
  } else {
    contextMessage = `Profit Ratchet Zone: stop is locked at Rs.${money(stop)} ` +
      `(${atr2(atr > 0 ? (stop - entry) / atr : 0)} ATR vs entry). ` +
      `Live price sits ${atr2(atr > 0 ? (target - ltp) / atr : 0)} ATR from the target at Rs.${money(target)}; ` +
      `cushion above stop is ${cushionText}.`;
  }

  return {
    zoneKey,
    zoneLabel: BARRIER_ZONE_LABELS[zoneKey],
    entryPrice: entry,
    stopPrice: stop,
    targetPrice: target,
    ratchetPrice,
    cushionRupees,
    cushionAtr,
    stopDistAtr: cushionAtr,
    pnlAtr,
    markerPct: pct(ltp),
    entryPct: pct(entry),
    ratchetPct: pct(ratchetPrice),
    deepBoundaryPct: Math.min(pct(entry), pct(entry - 0.60 * atr)),
    contextMessage
  };
}

function renderBarrierGauge(gauge, sellTrigger) {
  const zoneClass = {
    NOISE_BAND: "zone-noise",
    DEEP_TEST: "zone-deep",
    ADVANCING: "zone-advancing",
    PROFIT_RATCHET: "zone-ratchet"
  }[gauge.zoneKey] || "zone-noise";
  const header = sellTrigger ? `Exit Triggered (${sellTrigger.reason})` : gauge.zoneLabel;
  const deepWidth = Math.max(0.0, gauge.deepBoundaryPct);
  const noiseWidth = Math.max(0.0, gauge.entryPct - gauge.deepBoundaryPct);
  const profitWidth = Math.max(0.0, 100.0 - gauge.entryPct);
  const cushionSign = gauge.cushionAtr > 0 ? "+" : "";

  return `
    <div class="barrier-gauge-container" data-zone="${gauge.zoneKey}">
      <div class="barrier-gauge-header">
        <span>${header}</span>
        <span class="barrier-cushion-pill">${cushionSign}${gauge.cushionAtr.toFixed(2)} ATR cushion (Rs.${formatNumber(gauge.cushionRupees)})</span>
      </div>
      <div class="barrier-gauge-track">
        <div class="barrier-zone-deep" style="left: 0%; width: ${deepWidth.toFixed(2)}%;"></div>
        <div class="barrier-zone-noise" style="left: ${deepWidth.toFixed(2)}%; width: ${noiseWidth.toFixed(2)}%;"></div>
        <div class="barrier-zone-profit" style="left: ${gauge.entryPct.toFixed(2)}%; width: ${profitWidth.toFixed(2)}%;"></div>
        <div class="barrier-gauge-tick entry-tick" style="left: ${gauge.entryPct.toFixed(2)}%;"></div>
        <div class="barrier-gauge-tick ratchet-tick" style="left: ${gauge.ratchetPct.toFixed(2)}%;"></div>
        <div class="barrier-gauge-pin" style="left: ${gauge.markerPct.toFixed(2)}%;"></div>
      </div>
      <div class="barrier-gauge-labels">
        <span>Stop Rs.${formatNumber(gauge.stopPrice)}</span>
        <span>Entry Rs.${formatNumber(gauge.entryPrice)}</span>
        <span>Ratchet Rs.${formatNumber(gauge.ratchetPrice)}</span>
        <span>Target Rs.${formatNumber(gauge.targetPrice)}</span>
      </div>
      ${sellTrigger ? "" : `<div class="barrier-context-box ${zoneClass}">${gauge.contextMessage}</div>`}
    </div>
  `;
}

function renderActiveHoldings(data) {
  const container = document.getElementById("active-positions-container");
  const positions = data.open_positions || [];

  if (!positions.length) {
    container.innerHTML = `
      <div class="empty-state-box" style="grid-column: 1 / -1;">
        <span style="font-size: 1.2rem; display: block; margin-bottom: 6px;">🛡️</span>
        No active positions in portfolio. 100% of capital is safe in uninvested cash.<br>
        Review Tier 1 Actionable Buys below to enter next setup.
      </div>
    `;
    return;
  }

  const actionableSells = data.actionable_sells || [];

  container.innerHTML = positions.map(pos => {
    const ltp = pos.current_price || pos.entry_price;
    const pnl = pos.unrealized_pnl || ((ltp - pos.entry_price) * pos.shares);
    const pnlAtr = pos.unrealized_pnl_in_atr || (pos.atr14 > 0 ? (ltp - pos.entry_price) / pos.atr14 : 0.0);
    const pnlSign = pnl >= 0 ? "+" : "";
    const pnlClass = pnl >= 0 ? "val-positive" : "val-negative";
    const isRatcheted = pos.ratchet_active || (pos.current_stop_price > (pos.entry_price - (0.5 * pos.atr14)));

    const sellTrigger = actionableSells.find(s => s.symbol === pos.symbol);
    const gauge = computeBarrierGaugeState(pos);

    let statusBadge = "";
    let borderStyle = "";
    let alertBanner = "";

    if (sellTrigger) {
      statusBadge = `<span class="tier-badge" style="background: rgba(239, 68, 68, 0.2); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.4); font-weight: 700;">🔴 ACTIONABLE SELL: ${sellTrigger.reason}</span>`;
      borderStyle = "border-left: 4px solid #ef4444; background: rgba(239, 68, 68, 0.04);";
      alertBanner = `
        <div style="background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.4); border-radius: 6px; padding: 10px; margin-top: 10px; font-size: 0.82rem; color: #fca5a5;">
          ⚠️ <strong>Exit Action Triggered:</strong> ${sellTrigger.target_action}
        </div>
      `;
    } else {
      const ratchetBadge = isRatcheted
        ? `<span class="tier-badge badge-ratchet-active">RATCHET ARMED (+0.5% Breakeven)</span>`
        : `<span class="tier-badge" style="background: rgba(100, 116, 139, 0.2); color: #94a3b8; border: 1px solid rgba(100, 116, 139, 0.4);">STOP AT -1.0 ATR</span>`;
      statusBadge = `<span class="tier-badge" style="background: rgba(16, 185, 129, 0.15); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.3); font-weight: 700;">🟢 STATUS: HOLD</span> ${ratchetBadge}`;
      borderStyle = `border-left: 4px solid ${isRatcheted ? '#8b5cf6' : '#38bdf8'};`;
    }

    return `
      <div class="cockpit-card" style="${borderStyle}">
        <div class="card-header-row">
          <div>
            <span class="card-symbol">${pos.symbol}</span>
            <span style="font-size: 0.8rem; color: var(--text-muted); margin-left: 8px;">Day ${pos.holding_days || 1}/${pos.vertical_days || 6}</span>
          </div>
          <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
            ${statusBadge}
          </div>
        </div>

        <div class="card-metrics-grid">
          <div>
            <div class="card-metric-label">Live Price / Entry</div>
            <div class="card-metric-val">Rs.${formatNumber(ltp)} <span style="font-size:0.75rem; color:var(--text-muted);">/ ${formatNumber(pos.entry_price)}</span></div>
          </div>
          <div>
            <div class="card-metric-label">Unrealized P&L</div>
            <div class="card-metric-val ${pnlClass}">${pnlSign}Rs.${formatNumber(pnl)} (${pnlSign}${pnlAtr.toFixed(2)} ATR)</div>
          </div>
          <div>
            <div class="card-metric-label">Current Stop Loss</div>
            <div class="card-metric-val" style="color: #f87171;">Rs.${formatNumber(pos.current_stop_price)}</div>
          </div>
          <div>
            <div class="card-metric-label">Target (${pos.sleeve === 'sleeve_b_tactical' ? '+1.75 ATR' : '+3.00 ATR'})</div>
            <div class="card-metric-val" style="color: #34d399;">Rs.${formatNumber(pos.target_price)}</div>
          </div>
        </div>

        ${alertBanner}

        ${renderBarrierGauge(gauge, sellTrigger)}

        <div class="gtt-box">
          <div class="gtt-title">Active Broker GTT Order Levels:</div>
          <div>Target: <strong>Rs.${formatNumber(pos.target_price)}</strong> | Stop: <strong>Rs.${formatNumber(pos.current_stop_price)}</strong></div>
          <button class="copy-btn" onclick="copyText('python -m src.execution.portfolio_ledger --close ${pos.symbol}')">
            📋 Copy Close Trade Command
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function renderTier1Buys(data) {
  const container = document.getElementById("tier1-buys-container");
  const countBadge = document.getElementById("tier1-count-badge");
  const buys = data.today_actionable_buys || [];

  countBadge.textContent = `${buys.length} Setup${buys.length === 1 ? '' : 's'}`;

  if (!buys.length) {
    container.innerHTML = `
      <div class="empty-state-box" style="grid-column: 1 / -1;">
        No Tier 1 triggers today at the regime-adaptive conviction hurdle. Capital remains 100% safe in cash.
      </div>
    `;
    return;
  }

  container.innerHTML = buys.map(item => {
    const probPct = (item.meta_prob * 100).toFixed(1);
    const gttCommand = `python -m src.execution.portfolio_ledger --buy ${item.symbol}`;
    const gttDetails = `BUY ${item.shares} shares @ Rs.${formatNumber(item.entry_price)} | GTT Stop: Rs.${formatNumber(item.initial_stop_price)} | GTT Target: Rs.${formatNumber(item.target_price)}`;

    return `
      <div class="cockpit-card card-tier-1">
        <div class="card-header-row">
          <div>
            <span class="card-symbol">${item.symbol}</span>
            <span class="tier-badge badge-tier-1" style="margin-left: 8px;">${probPct}% Conviction</span>
          </div>
          <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
            <span class="tier-badge" style="background: rgba(56, 189, 248, 0.15); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.3);">⏱️ Next Open Only (09:15 IST)</span>
            <span style="font-size: 0.82rem; font-weight: 700; color: #34d399;">${item.sleeve === 'sleeve_b_tactical' ? 'Sleeve B: Tactical Quick-Exit' : 'Sleeve A: Core Swing'}</span>
          </div>
        </div>

        <div class="card-metrics-grid">
          <div>
            <div class="card-metric-label">Calculated Shares</div>
            <div class="card-metric-val">${item.shares} shares (~Rs.${formatNumber(item.invested_amount)})</div>
          </div>
          <div>
            <div class="card-metric-label">Estimated Entry</div>
            <div class="card-metric-val">Rs.${formatNumber(item.entry_price)}</div>
          </div>
          <div>
            <div class="card-metric-label">Initial Stop (-1.0 ATR)</div>
            <div class="card-metric-val" style="color: #f87171;">Rs.${formatNumber(item.initial_stop_price)}</div>
          </div>
          <div>
            <div class="card-metric-label">${item.sleeve === 'sleeve_b_tactical' ? 'Target (+1.75 ATR)' : 'Target (+3.00 ATR)'}</div>
            <div class="card-metric-val" style="color: #34d399;">Rs.${formatNumber(item.target_price)}</div>
          </div>
        </div>

        <div style="font-size: 0.76rem; color: #94a3b8; background: rgba(0,0,0,0.25); padding: 8px 10px; border-radius: 4px; margin-top: 10px;">
          <strong>Opening Execution Envelope:</strong> Enter at market open strictly between Floor <strong>Rs.${formatNumber(item.opening_confirmation_floor)}</strong> and Ceiling <strong>Rs.${formatNumber(item.opening_ceiling_price)}</strong>. Setup is invalidated if market opens outside this bracket.
        </div>

        <div class="gtt-box">
          <div class="gtt-title">Broker Order & GTT Parameters:</div>
          <div style="font-size: 0.78rem;">${item.gtt_guidance || gttDetails}</div>
          <div style="display: flex; gap: 8px; margin-top: 4px; flex-wrap: wrap;">
            <button class="copy-btn" onclick="copyText('${gttDetails}')">
              📋 Copy GTT Order
            </button>
            <button class="copy-btn" style="background: rgba(16, 185, 129, 0.2); border-color: rgba(16, 185, 129, 0.4);" onclick="copyText('${gttCommand}')">
              ⚡ Copy 1-Line CLI Buy
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderTier2Radar(data) {
  const container = document.getElementById("tier2-radar-container");
  const countBadge = document.getElementById("tier2-count-badge");
  const nearMisses = data.conviction_radar_near_misses || [];

  countBadge.textContent = `${nearMisses.length} Setup${nearMisses.length === 1 ? '' : 's'}`;

  if (!nearMisses.length) {
    container.innerHTML = `
      <div class="empty-state-box" style="grid-column: 1 / -1;">
        No Tier 2 setups today. (All stocks either met the adaptive hurdle or were coiling/dormant).
      </div>
    `;
    return;
  }

  container.innerHTML = nearMisses.map(item => {
    const probPct = (item.meta_prob * 100).toFixed(1);
    return `
      <div class="cockpit-card card-tier-2">
        <div class="card-header-row">
          <span class="card-symbol">${item.symbol}</span>
          <span class="tier-badge badge-tier-2">${probPct}% Conviction</span>
        </div>
        <div class="card-metrics-grid">
          <div>
            <div class="card-metric-label">Close Price</div>
            <div class="card-metric-val">Rs.${formatNumber(item.entry_price || item.close)}</div>
          </div>
          <div>
            <div class="card-metric-label">ATR 14</div>
            <div class="card-metric-val">Rs.${formatNumber(item.atr14)}</div>
          </div>
        </div>
        <div style="font-size: 0.8rem; color: var(--text-muted); background: rgba(0,0,0,0.2); padding: 8px; border-radius: 4px;">
          ${item.status_note || 'Qualified pullback; below Baseline 7.4 adaptive hurdle.'}
        </div>
      </div>
    `;
  }).join("");
}

function renderTier3Coiling(data) {
  const container = document.getElementById("tier3-coiling-container");
  const countBadge = document.getElementById("tier3-count-badge");
  const coiling = data.coiling_watchlist || [];

  countBadge.textContent = `${coiling.length} Stock${coiling.length === 1 ? '' : 's'}`;

  if (!coiling.length) {
    container.innerHTML = `
      <div class="empty-state-box" style="grid-column: 1 / -1;">
        No stocks currently coiling near the 20 EMA support zone.
      </div>
    `;
    return;
  }

  container.innerHTML = coiling.map(item => {
    return `
      <div class="cockpit-card card-tier-3">
        <div class="card-header-row">
          <span class="card-symbol">${item.symbol}</span>
          <span class="tier-badge badge-tier-3">Coiling near 20 EMA</span>
        </div>
        <div class="card-metrics-grid">
          <div>
            <div class="card-metric-label">Close / Dist to 20 EMA</div>
            <div class="card-metric-val">Rs.${formatNumber(item.close)} <span style="font-size:0.75rem; color:#38bdf8;">(${item.dist_ema20_pct}%)</span></div>
          </div>
          <div>
            <div class="card-metric-label">RSI(3) / RS(63) Rank</div>
            <div class="card-metric-val">${item.rsi3.toFixed(1)} / ${item.rank_rs_63.toFixed(2)}</div>
          </div>
        </div>
        <div style="font-size: 0.8rem; color: var(--text-muted); background: rgba(0,0,0,0.2); padding: 8px; border-radius: 4px;">
          ${item.status_note || 'Coiling near 20 EMA support with compressed RSI3. Watch for dip absorption trigger.'}
        </div>
      </div>
    `;
  }).join("");
}

let allAuditLogs = [];

function renderCandidateAudit(data) {
  const container = document.getElementById("candidate-audit-container");
  const countBadge = document.getElementById("audit-count-badge");
  if (!container) return;

  allAuditLogs = data.candidate_audit_log || [];
  if (countBadge) {
    countBadge.textContent = `${allAuditLogs.length} Candidate${allAuditLogs.length === 1 ? '' : 's'}`;
  }

  if (!allAuditLogs.length) {
    container.innerHTML = `
      <div class="empty-state-box">
        No radar candidates rejected today. All leaders either met criteria or remained comfortably above support.
      </div>
    `;
    return;
  }

  const searchInput = document.getElementById("audit-filter-input");
  if (searchInput && !searchInput.dataset.bound) {
    searchInput.dataset.bound = "true";
    searchInput.addEventListener("input", () => {
      renderAuditTableRows();
    });
  }

  renderAuditTableRows();
}

function renderAuditTableRows() {
  const container = document.getElementById("candidate-audit-container");
  if (!container) return;

  const searchInput = document.getElementById("audit-filter-input");
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

  const filtered = query
    ? allAuditLogs.filter(item =>
      (item.symbol && item.symbol.toLowerCase().includes(query)) ||
      (item.date && item.date.toLowerCase().includes(query)) ||
      (item.audit_note && item.audit_note.toLowerCase().includes(query))
    )
    : allAuditLogs;

  const countBadge = document.getElementById("audit-count-badge");
  if (countBadge) {
    countBadge.textContent = query
      ? `${filtered.length} / ${allAuditLogs.length} Filtered`
      : `${allAuditLogs.length} Candidate${allAuditLogs.length === 1 ? '' : 's'}`;
  }

  if (!filtered.length) {
    container.innerHTML = `
      <div class="empty-state-box">
        No disqualified candidates match "${query}".
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="audit-table-wrapper">
      <table class="audit-table">
        <thead>
          <tr>
            <th style="width: 105px;">Date</th>
            <th style="width: 120px;">Symbol</th>
            <th style="width: 110px;">Close</th>
            <th style="width: 95px;">Range Pos</th>
            <th style="width: 95px;">Deliv Ratio</th>
            <th style="width: 80px;">RSI(3)</th>
            <th>Disqualification Rationale & Quantitative Defense</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(item => `
            <tr>
              <td class="date-cell">${item.date || '--'}</td>
              <td class="sym-cell">${item.symbol}</td>
              <td class="val-cell">Rs.${formatNumber(item.close)}</td>
              <td class="val-cell" style="color: ${item.range_pos !== undefined && item.range_pos < 0.35 ? '#f87171' : '#34d399'};">
                ${item.range_pos !== undefined ? item.range_pos : '--'}
              </td>
              <td class="val-cell" style="color: ${item.delivery_ratio !== undefined && item.delivery_ratio < 1.10 ? '#f87171' : '#34d399'};">
                ${item.delivery_ratio !== undefined ? item.delivery_ratio + 'x' : '--'}
              </td>
              <td class="val-cell">
                ${item.rsi3 !== undefined ? item.rsi3 : '--'}
              </td>
              <td class="note-cell">${item.audit_note || 'Avoided falling knife without institutional absorption.'}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderTier4Dormant(data) {
  const dormantCount = data.dormant_count || 0;
  const el = document.getElementById("tier4-dormant-count");
  if (el) {
    el.textContent = `${dormantCount} Blue Chips Inactive / Dormant`;
  }
}

function formatNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return "0.00";
  return Number(num).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function copyText(str) {
  navigator.clipboard.writeText(str).then(() => {
    showToast(`Copied: ${str}`);
  }).catch(() => {
    showToast(`Copied!`);
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast-notification");
  if (!toast) return;
  toast.textContent = msg;
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 2500);
}

function setupAutoRefresh() {
  const btn = document.getElementById("btn-manual-refresh");
  const timerEl = document.getElementById("refresh-timer");

  if (btn) {
    btn.addEventListener("click", () => {
      countdownSeconds = 30;
      initCockpit();
    });
  }

  if (refreshInterval) clearInterval(refreshInterval);

  refreshInterval = setInterval(() => {
    countdownSeconds--;
    if (timerEl) timerEl.textContent = countdownSeconds;

    if (countdownSeconds <= 0) {
      countdownSeconds = 30;
      initCockpit();
    }
  }, 1000);
}

// ==========================================================================
// Performance Scorecard Engine (Milestone 0042)
// ==========================================================================
let currentScorecardData = null;
let activeScorecardTab = "historical";

function switchScorecardTab(tab) {
  activeScorecardTab = tab;
  updateScorecardView();
}
window.switchScorecardTab = switchScorecardTab;

function renderPerformanceScorecard(data) {
  currentScorecardData = data.performance_scorecard || null;
  updateScorecardView();
}

function updateScorecardView() {
  if (!currentScorecardData) return;

  const btnHist = document.getElementById("scorecard-tab-historical");
  const btnPaper = document.getElementById("scorecard-tab-paper");
  if (btnHist && btnPaper) {
    if (currentScorecardData.historical && currentScorecardData.historical.summary) {
      const hCount = currentScorecardData.historical.summary.total_trades || 144;
      btnHist.textContent = `5-Year Benchmark (${hCount} Trades)`;
    }
    if (activeScorecardTab === "historical") {
      btnHist.classList.add("active");
      btnPaper.classList.remove("active");
    } else {
      btnPaper.classList.add("active");
      btnHist.classList.remove("active");
    }
  }

  const ds = currentScorecardData[activeScorecardTab] || {};
  const summary = ds.summary || {};
  const yearly = ds.yearly || [];
  const monthly = ds.monthly || [];

  const tradesCount = summary.total_trades || 0;
  const wins = summary.wins || 0;
  const losses = summary.losses || 0;
  const winRate = summary.win_rate_pct !== undefined ? summary.win_rate_pct : 0.0;
  const netPnl = summary.total_net_pnl !== undefined ? summary.total_net_pnl : 0.0;
  const returnPct = summary.total_return_pct !== undefined ? summary.total_return_pct : 0.0;
  const pf = summary.profit_factor !== undefined ? summary.profit_factor : 0.0;
  const expAtr = summary.net_expectancy_atr !== undefined ? summary.net_expectancy_atr : (summary.avg_expectancy_atr || 0.0);

  // Update KPI Cards
  const kpiTrades = document.getElementById("scorecard-kpi-trades");
  const kpiWl = document.getElementById("scorecard-kpi-wl");
  const kpiWinrate = document.getElementById("scorecard-kpi-winrate");
  const kpiPnl = document.getElementById("scorecard-kpi-pnl");
  const kpiReturn = document.getElementById("scorecard-kpi-return");
  const kpiPf = document.getElementById("scorecard-kpi-pf");
  const kpiExp = document.getElementById("scorecard-kpi-exp");

  if (kpiTrades) kpiTrades.textContent = tradesCount;
  if (kpiWl) kpiWl.textContent = `${wins} Wins / ${losses} Losses`;
  if (kpiWinrate) {
    kpiWinrate.textContent = `${winRate.toFixed(1)}%`;
    kpiWinrate.className = "metric-value " + (winRate >= 50.0 ? "val-positive" : "val-negative");
  }
  if (kpiPnl) {
    const sign = netPnl >= 0 ? "+" : "";
    kpiPnl.textContent = `${sign}Rs.${formatNumber(netPnl)}`;
    kpiPnl.className = "metric-value " + (netPnl >= 0 ? "val-positive" : "val-negative");
  }
  if (kpiReturn) {
    const sign = returnPct >= 0 ? "+" : "";
    kpiReturn.textContent = `${sign}${returnPct.toFixed(2)}% on Rs.5,00,000 Capital`;
  }
  if (kpiPf) kpiPf.textContent = pf.toFixed(2);
  if (kpiExp) {
    const sign = expAtr >= 0 ? "+" : "";
    kpiExp.textContent = `Avg ${sign}${expAtr.toFixed(2)} ATR / Trade`;
  }

  // Update Tables
  const container = document.getElementById("scorecard-tables-container");
  if (!container) return;

  if (tradesCount === 0) {
    container.innerHTML = `
      <div class="empty-state-box">
        <span style="font-size: 1.2rem; display: block; margin-bottom: 6px;">🛡️</span>
        No closed paper trades yet.<br>
        Active in-flight positions (such as INDUSTOWER) are accumulating holding days in the active positions section above.<br>
        As positions hit their Target (+3.0 ATR), Ratchet Trail, or Stop Loss, their realized returns and monthly cadence will automatically record here.
      </div>
    `;
    return;
  }

  // Yearly table markup
  const yearlyHtml = `
    <div>
      <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; display: flex; justify-content: space-between;">
        <span>📅 Yearly Breakdown (${yearly.length} Annual Slices)</span>
        <span style="font-size: 0.75rem; color: var(--text-muted);">Points in time allocated strictly by trade exit_date</span>
      </div>
      <div class="scorecard-table-wrapper">
        <table class="scorecard-table">
          <thead>
            <tr>
              <th style="width: 80px;">Year</th>
              <th style="width: 80px;">Trades</th>
              <th style="width: 70px;">Wins</th>
              <th style="width: 70px;">Losses</th>
              <th style="width: 110px;">Pos Freq %</th>
              <th style="width: 140px;">Net Realized P&L</th>
              <th style="width: 110px;">Return %</th>
              <th>Avg Expectancy</th>
            </tr>
          </thead>
          <tbody>
            ${yearly.map(y => {
    const pnlClass = y.net_pnl >= 0 ? "val-positive" : "val-negative";
    const pnlSign = y.net_pnl >= 0 ? "+" : "";
    const retSign = y.return_pct >= 0 ? "+" : "";
    const expSign = (y.net_expectancy_atr || 0) >= 0 ? "+" : "";
    return `
                <tr>
                  <td class="cell-mono" style="font-weight: 700; color: var(--text-primary);">${y.year}</td>
                  <td class="cell-mono">${y.trades_count}</td>
                  <td class="cell-mono" style="color: #34d399;">${y.wins}</td>
                  <td class="cell-mono" style="color: #f87171;">${y.losses}</td>
                  <td class="cell-mono" style="font-weight: 600;">${y.win_rate_pct.toFixed(1)}%</td>
                  <td class="cell-mono ${pnlClass}" style="font-weight: 700;">${pnlSign}Rs.${formatNumber(y.net_pnl)}</td>
                  <td class="cell-mono ${pnlClass}">${retSign}${y.return_pct.toFixed(2)}%</td>
                  <td class="cell-mono">${expSign}${(y.net_expectancy_atr || 0).toFixed(2)} ATR</td>
                </tr>
              `;
  }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Monthly table markup (show all months in reverse chronological order)
  const sortedMonths = [...monthly].reverse();
  const monthlyHtml = `
    <div>
      <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; display: flex; justify-content: space-between;">
        <span>🗓️ Monthly Cadence & Realized Returns (${monthly.length} Active Months)</span>
        <span style="font-size: 0.75rem; color: var(--text-muted);">Displays trade realization and identified setup breadth</span>
      </div>
      <div class="scorecard-table-wrapper">
        <table class="scorecard-table">
          <thead>
            <tr>
              <th style="width: 95px;">Month</th>
              <th style="width: 80px;">Trades</th>
              <th style="width: 70px;">Wins</th>
              <th style="width: 70px;">Losses</th>
              <th style="width: 110px;">Pos Freq %</th>
              <th style="width: 140px;">Net Realized P&L</th>
              <th style="width: 110px;">Expectancy</th>
              <th>Identified Setups (Breadth)</th>
            </tr>
          </thead>
          <tbody>
            ${sortedMonths.map(m => {
    const pnlClass = m.net_pnl >= 0 ? "val-positive" : "val-negative";
    const pnlSign = m.net_pnl >= 0 ? "+" : "";
    const expSign = (m.net_expectancy_atr || 0) >= 0 ? "+" : "";
    const setupsFound = m.total_identified !== undefined && m.total_identified > 0
      ? `<span style="color: #38bdf8; font-weight: 600;">${m.total_identified} Setups</span> <span style="font-size: 0.72rem; color: var(--text-muted);">(T1: ${m.tier1_identified || 0} / T2: ${m.tier2_identified || 0})</span>`
      : (m.setups_identified !== undefined && m.setups_identified > 0
        ? `<span style="color: #38bdf8; font-weight: 600;">${m.setups_identified} Setups</span>`
        : `<span style="color: var(--text-muted);">-</span>`);
    return `
                <tr>
                  <td class="cell-mono" style="font-weight: 700; color: var(--text-primary);">${m.month}</td>
                  <td class="cell-mono">${m.trades_count}</td>
                  <td class="cell-mono" style="color: #34d399;">${m.wins}</td>
                  <td class="cell-mono" style="color: #f87171;">${m.losses}</td>
                  <td class="cell-mono" style="font-weight: 600;">${m.win_rate_pct.toFixed(1)}%</td>
                  <td class="cell-mono ${pnlClass}" style="font-weight: 700;">${pnlSign}Rs.${formatNumber(m.net_pnl)}</td>
                  <td class="cell-mono">${expSign}${(m.net_expectancy_atr || 0).toFixed(2)} ATR</td>
                  <td>${setupsFound}</td>
                </tr>
              `;
  }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  container.innerHTML = yearlyHtml + monthlyHtml;
}
