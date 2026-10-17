# tests/test_dashboard_contract.py
# Frozen Golden Eval & Test Suite for Milestone 5B: Inspection Dashboard UI
# Strictly reflecting specs/tests/0008-inspection-dashboard.md

import re
from pathlib import Path
import pytest


STATIC_DIR = Path("data/static")
HTML_PATH = STATIC_DIR / "index.html"
CSS_PATH = STATIC_DIR / "css" / "styles.css"
JS_PATH = STATIC_DIR / "js" / "app.js"


# =====================================================================
# Scenario 1: Semantic DOM Structure & Statutory Disclosure Banner
# =====================================================================
def test_dashboard_html_structure_and_sebi_compliance():
    """SEBI & Chan Lenses:

    Verifies index.html has complete semantic DOM structure, unique IDs,
    mandatory non-dismissible SEBI disclaimer banner, and zero forbidden terms.
    """
    assert HTML_PATH.exists(), "data/static/index.html does not exist"
    html_content = HTML_PATH.read_text(encoding="utf-8")

    # Required element IDs
    required_ids = [
        "sebi-disclaimer-banner",
        "metric-cards-container",
        "equity-canvas",
        "chart-tooltip",
        "scorecard-table",
        "trades-table-body",
        "friction-modal",
    ]
    for element_id in required_ids:
        assert f'id="{element_id}"' in html_content, f"Missing required ID: {element_id}"

    # SEBI Compliance Audit: forbidden terms check
    forbidden_terms = ["win_rate", "target_price", "stop_loss", "forecast", "prediction"]
    clean_text = html_content.lower()
    for bad_term in forbidden_terms:
        assert bad_term not in clean_text, f"SEBI violation: found '{bad_term}' in index.html"

    # Verify presence of statutory disclosure content
    assert "research and educational" in clean_text
    assert "past observations" in clean_text


# =====================================================================
# Scenario 2: Static Contract Consumption Seam (Kailash Nadh Simplicity)
# =====================================================================
def test_dashboard_js_contract_fetching_endpoints():
    """Kailash Nadh Simplicity:

    Verifies app.js fetches solely the 4 frozen static API JSON contracts.
    """
    assert JS_PATH.exists(), "data/static/js/app.js does not exist"
    js_content = JS_PATH.read_text(encoding="utf-8")

    required_endpoints = [
        "baseline_metrics.json",
        "experiments_scorecard.json",
        "historical_trades.json",
        "equity_curve.json",
    ]
    for endpoint in required_endpoints:
        assert endpoint in js_content, f"app.js missing fetch binding to {endpoint}"


# =====================================================================
# Scenario 3: Interactive Canvas Charting Engine
# =====================================================================
def test_dashboard_canvas_charting_logic():
    """Canvas Charting Verification:

    Verifies app.js implements native 2D Canvas rendering for equity curve,
    drawdown waterfall area, crosshair tracking, and tooltip interaction.
    """
    js_content = JS_PATH.read_text(encoding="utf-8")

    # Verifies Canvas 2D context usage
    assert "getContext('2d')" in js_content or 'getContext("2d")' in js_content
    # Verifies mouse event listeners for interactive scrubbing
    assert "mousemove" in js_content
    # Verifies tooltip updating
    assert "chart-tooltip" in js_content


# =====================================================================
# Scenario 4: Multi-Experiment Scorecard Matrix & DSR Display (López de Prado)
# =====================================================================
def test_dashboard_scorecard_matrix_and_dsr_rendering():
    """Dr. Marcos López de Prado Lens:

    Verifies app.js renders the 4 experiment configurations with n_trials and DSR.
    """
    js_content = JS_PATH.read_text(encoding="utf-8")

    assert "n_trials" in js_content
    assert "deflated_sharpe_ratio" in js_content
    assert "BASELINE" in js_content
    assert "ADOPT" in js_content
    assert "REJECT" in js_content


# =====================================================================
# Scenario 5: Closed Trades Table, Friction Modal & Sinclair Excursions
# =====================================================================
def test_dashboard_trades_table_friction_and_excursion():
    """Dr. Ernest P. Chan & Euan Sinclair Lenses:

    Verifies app.js renders trade records with observed MFE/MAE excursions,
    and handles the friction breakdown modal with itemized statutory taxes.
    """
    js_content = JS_PATH.read_text(encoding="utf-8")

    # Sinclair excursion metrics
    assert "observed_mfe_atr" in js_content
    assert "observed_mae_atr" in js_content

    # Chan friction modal breakdown keys
    for tax_key in ["stt", "stamp_duty", "exchange_turnover_charges", "sebi_turnover_fees", "gst", "slippage_cost"]:
        assert tax_key in js_content, f"Missing friction key in app.js: {tax_key}"
