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
  renderTier4Dormant(data);
}

function renderAccountMetrics(data) {
  const p = data.portfolio || {};
  const totalEquity = p.total_equity || p.cash || 500000.0;
  const cash = p.cash !== undefined ? p.cash : 500000.0;
  const activeCount = p.active_position_count || (data.open_positions ? data.open_positions.length : 0);
  const maxTranches = p.max_tranches || 2;
  const unrealizedPnl = p.unrealized_pnl_rupees || 0.0;

  document.getElementById("metric-total-equity").textContent = `Rs.${formatNumber(totalEquity)}`;
  document.getElementById("metric-cash-balance").textContent = `Rs.${formatNumber(cash)}`;
  document.getElementById("metric-active-tranches").textContent = `${activeCount} / ${maxTranches}`;
  
  const slotsOpen = Math.max(0, maxTranches - activeCount);
  document.getElementById("metric-slots-available").textContent = `${slotsOpen} Slot${slotsOpen === 1 ? '' : 's'} Open (50% Cap)`;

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

  container.innerHTML = positions.map(pos => {
    const ltp = pos.current_price || pos.entry_price;
    const pnl = pos.unrealized_pnl || ((ltp - pos.entry_price) * pos.shares);
    const pnlAtr = pos.unrealized_pnl_in_atr || (pos.atr14 > 0 ? (ltp - pos.entry_price) / pos.atr14 : 0.0);
    const pnlSign = pnl >= 0 ? "+" : "";
    const pnlClass = pnl >= 0 ? "val-positive" : "val-negative";
    const isRatcheted = pos.ratchet_active || (pos.current_stop_price > (pos.entry_price - (0.5 * pos.atr14)));

    const ratchetBadge = isRatcheted 
      ? `<span class="tier-badge badge-ratchet-active">RATCHET ARMED (+0.5% Breakeven)</span>`
      : `<span class="tier-badge" style="background: rgba(100, 116, 139, 0.2); color: #94a3b8; border: 1px solid rgba(100, 116, 139, 0.4);">STOP AT -1.0 ATR</span>`;

    return `
      <div class="cockpit-card" style="border-left: 4px solid ${isRatcheted ? '#8b5cf6' : '#38bdf8'};">
        <div class="card-header-row">
          <div>
            <span class="card-symbol">${pos.symbol}</span>
            <span style="font-size: 0.8rem; color: var(--text-muted); margin-left: 8px;">Day ${pos.holding_days || 1}/6</span>
          </div>
          ${ratchetBadge}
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
        No Tier 1 triggers today at the 0.575 conviction hurdle. Capital remains 100% safe in cash.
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
          <span style="font-size: 0.82rem; font-weight: 700; color: #34d399;">${item.sleeve === 'sleeve_b_tactical' ? 'Sleeve B Tactical' : 'Baseline 6.5 Swing'}</span>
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
        No Tier 2 setups today. (All stocks either met the 0.575 hurdle or were coiling/dormant).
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
          ${item.status_note || 'Qualified under Baseline 3.4 (0.55 cutoff); below Baseline 3.5 hurdle (0.575).'}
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
