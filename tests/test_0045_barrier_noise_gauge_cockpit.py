# tests/test_0045_barrier_noise_gauge_cockpit.py
# Frozen Test Suite for Milestone 0045: Triple-Barrier Progress Gauge & Historical Noise-Band Guardrail

import json
import subprocess
from pathlib import Path
import pytest


PAPERTRADE_JS = Path("data/static/js/papertrade.js")
PAPERTRADE_HTML = Path("data/static/papertrade.html")
PAPERTRADE_STATUS_JSON = Path("data/static/api/v1/papertrade_status.json")

SEBI_FORBIDDEN_PHRASES = [
    "win rate",
    "target price prediction",
    "will bounce",
    "guaranteed",
    "buy the dip",
]


def _run_node_eval(js_snippet: str) -> dict:
    """Executes papertrade.js inside Node with a minimal DOM harness and returns parsed JSON result."""
    runner_script = f"""
    const fs = require('fs');
    const vm = require('vm');

    const elements = {{}};
    const makeEl = (id) => ({{
      id,
      innerHTML: '',
      textContent: '',
      className: '',
      style: {{}},
      dataset: {{}},
      classList: {{ add() {{}}, remove() {{}} }},
      addEventListener() {{}},
      querySelectorAll() {{ return []; }}
    }});

    const document = {{
      addEventListener() {{}},
      getElementById(id) {{
        if (!elements[id]) elements[id] = makeEl(id);
        return elements[id];
      }}
    }};

    const sandbox = {{
      window: {{}},
      document,
      navigator: {{ clipboard: {{ writeText: () => Promise.resolve() }} }},
      console,
      Math,
      Number,
      Date,
      setTimeout,
      clearInterval,
      setInterval,
      fetch: () => Promise.reject(new Error('offline')),
    }};
    sandbox.window = sandbox;

    const ctx = vm.createContext(sandbox);
    const code = fs.readFileSync({json.dumps(str(PAPERTRADE_JS))}, 'utf8');
    vm.runInContext(code, ctx);

    const payload = vm.runInContext(`(() => {{
      {js_snippet}
    }})()`, ctx);
    process.stdout.write(JSON.stringify({{ payload, activeHtml: elements['active-positions-container'] ? elements['active-positions-container'].innerHTML : '' }}));
    """
    proc = subprocess.run(
        ["node", "-e", runner_script],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    assert proc.returncode == 0, f"Node execution failed:\nSTDERR:\n{proc.stderr}\nSTDOUT:\n{proc.stdout}"
    return json.loads(proc.stdout)


def test_scenario_1_routine_pullback_noise_band_and_cushion_math():
    """Scenario 1: HAL-style -0.22 ATR and -0.49 ATR dips classify into NOISE_BAND with accurate cushion and historical MAE context."""
    res = _run_node_eval("""
    const posMid = {
      symbol: 'HAL', sleeve: 'sleeve_a_swing', entry_price: 4843.00,
      current_price: 4809.80, current_stop_price: 4695.13, target_price: 5286.61,
      atr14: 147.87, ratchet_active: false, holding_days: 1, vertical_days: 6
    };
    const posLow = { ...posMid, current_price: 4770.00 };
    return {
      mid: computeBarrierGaugeState(posMid),
      low: computeBarrierGaugeState(posLow)
    };
    """)
    mid = res["payload"]["mid"]
    low = res["payload"]["low"]

    assert mid["zoneKey"] == "NOISE_BAND"
    assert low["zoneKey"] == "NOISE_BAND"

    # Cushion math at 4770.00 vs stop 4695.13 -> 74.87 Rs (~+0.51 ATR)
    assert abs(low["cushionRupees"] - 74.87) <= 0.1
    assert abs(low["cushionAtr"] - 0.51) <= 0.03

    # Percentage bounds & geometry
    for st in (mid, low):
        assert 0.0 <= st["markerPct"] <= 100.0
        assert 0.0 <= st["entryPct"] <= 100.0
        assert 0.0 <= st["ratchetPct"] <= 100.0
        assert st["markerPct"] < st["entryPct"]
        assert st["markerPct"] > 0.0

    msg_lower = low["contextMessage"].lower()
    assert "66.7%" in msg_lower and "39.8%" in msg_lower
    assert "4,695.13" in low["contextMessage"] or "4695.13" in low["contextMessage"]
    for forbidden in SEBI_FORBIDDEN_PHRASES:
        assert forbidden not in msg_lower


def test_scenario_2_deep_barrier_test_and_degenerate_clamp_invariants():
    """Scenario 2: Deep dips (< -0.60 ATR), boundary overshoots, and zero-ATR inputs remain valid with zero NaN/undefined."""
    res = _run_node_eval("""
    const deep = {
      symbol: 'HAL', sleeve: 'sleeve_a_swing', entry_price: 4843.00,
      current_price: 4730.00, current_stop_price: 4695.13, target_price: 5286.61,
      atr14: 147.87, ratchet_active: false
    };
    const belowStop = { ...deep, current_price: 4600.00 };
    const aboveTarget = { ...deep, current_price: 5400.00 };
    const degenerate = {
      symbol: 'TEST', entry_price: 100.0, current_stop_price: 100.0, target_price: 100.0, atr14: 0
    };
    return {
      deep: computeBarrierGaugeState(deep),
      belowStop: computeBarrierGaugeState(belowStop),
      aboveTarget: computeBarrierGaugeState(aboveTarget),
      degenerate: computeBarrierGaugeState(degenerate),
    };
    """)
    p = res["payload"]
    assert p["deep"]["zoneKey"] == "DEEP_TEST"
    assert p["deep"]["cushionRupees"] > 0
    assert "gtt" in p["deep"]["contextMessage"].lower()

    assert p["belowStop"]["markerPct"] == 0.0
    assert p["aboveTarget"]["markerPct"] == 100.0

    deg_str = json.dumps(p["degenerate"]).lower()
    assert "nan" not in deg_str
    assert "infinity" not in deg_str
    assert "undefined" not in deg_str
    assert 0.0 <= p["degenerate"]["markerPct"] <= 100.0


def test_scenario_3_positive_drift_ratchet_and_sleeve_b_scaling():
    """Scenario 3: Positive drift (+0.50 ATR), Ratchet zone (+1.25 ATR), and Sleeve B (-0.80 to +1.75 ATR) scale cleanly."""
    res = _run_node_eval("""
    const advancing = {
      symbol: 'INFY', sleeve: 'sleeve_a_swing', entry_price: 1500.00,
      current_price: 1515.00, current_stop_price: 1470.00, target_price: 1590.00,
      atr14: 30.00, ratchet_active: false
    };
    const ratcheted = {
      symbol: 'INFY', sleeve: 'sleeve_a_swing', entry_price: 1500.00,
      current_price: 1537.50, current_stop_price: 1507.50, target_price: 1590.00,
      atr14: 30.00, ratchet_active: true
    };
    const sleeveB = {
      symbol: 'TCS', sleeve: 'sleeve_b_tactical', entry_price: 1000.00,
      current_price: 995.00, current_stop_price: 984.00, target_price: 1035.00,
      atr14: 20.00, ratchet_active: false, vertical_days: 3
    };
    return {
      advancing: computeBarrierGaugeState(advancing),
      ratcheted: computeBarrierGaugeState(ratcheted),
      sleeveB: computeBarrierGaugeState(sleeveB),
    };
    """)
    adv = res["payload"]["advancing"]
    rat = res["payload"]["ratcheted"]
    sb = res["payload"]["sleeveB"]

    assert adv["zoneKey"] == "ADVANCING"
    assert rat["zoneKey"] == "PROFIT_RATCHET"
    assert sb["zoneKey"] == "NOISE_BAND"
    # Sleeve B: (1000 - 984) / (1035 - 984) = 16 / 51 = 31.37%
    assert abs(sb["entryPct"] - 31.37) <= 0.5
    assert sb["markerPct"] < sb["entryPct"]


def test_scenario_4_actionable_sell_precedence_and_sebi_compliance():
    """Scenario 4: Actionable Sell alert dominates over Noise Band hold reassurance; zero forbidden phrases rendered."""
    res = _run_node_eval("""
    const data = {
      open_positions: [{
        symbol: 'HAL', sleeve: 'sleeve_a_swing', entry_price: 4843.00,
        current_price: 4809.80, current_stop_price: 4695.13, target_price: 5286.61,
        atr14: 147.87, holding_days: 3, vertical_days: 6, ratchet_active: false,
        unrealized_pnl: -531.20, unrealized_pnl_in_atr: -0.22
      }],
      actionable_sells: [{
        symbol: 'HAL',
        reason: 'TIME_COMPRESSION_DAY4',
        target_action: 'Sell at Open (Trigger: Day 3 Stagnation Exit Compression to Day 4)'
      }]
    };
    renderActiveHoldings(data);
    return { ok: true };
    """)
    html = res["activeHtml"]
    html_lower = html.lower()
    assert "actionable sell: time_compression_day4" in html_lower
    assert "exit action triggered:" in html_lower
    assert "routine pullback noise band" not in html_lower
    for forbidden in SEBI_FORBIDDEN_PHRASES:
        assert forbidden not in html_lower


def test_scenario_5_production_status_contract_and_dom_rendering():
    """Scenario 5: Real production papertrade_status.json renders barrier gauge & context without NaN/--/undefined."""
    assert PAPERTRADE_HTML.exists()
    assert PAPERTRADE_JS.exists()
    assert PAPERTRADE_STATUS_JSON.exists()

    prod_data = json.loads(PAPERTRADE_STATUS_JSON.read_text(encoding="utf-8"))
    if not prod_data.get("open_positions"):
        pytest.skip("No open positions currently in papertrade_status.json")

    res = _run_node_eval(f"""
    const data = {json.dumps(prod_data)};
    renderActiveHoldings(data);
    return {{ count: data.open_positions.length }};
    """)
    html = res["activeHtml"]
    assert "barrier-gauge-container" in html
    assert "barrier-gauge-pin" in html
    assert "above stop" in html.lower() or "cushion" in html.lower()
    assert "NaN" not in html
    assert "undefined" not in html
    assert ">--<" not in html
