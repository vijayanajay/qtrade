# src/engine/portfolio.py
# Kailash Nadh Radical Simplicity & Dr. Ernest P. Chan Capital Allocation
# Multi-position tranche manager with delivery ratio priority and 6% drawdown circuit breaker

from dataclasses import dataclass
from typing import Any, Dict, List, Optional
import math
import polars as pl

# ponytail: ceiling is volatility parity with 25% single-position cap, upgrade path is dynamic covariance matrix risk-budgeting


@dataclass
class PortfolioPosition:
    """Represents an active multi-day equity position."""
    symbol: str
    entry_date: Any
    shares: int
    buy_raw_price: float
    buy_fill_price: float
    invested_amount: float
    atr14: float


def compute_afml_bet_size(meta_prob: float) -> float:
    """Computes the continuous bet sizing scalar m in [0, 1] using AFML Chapter 10 (Snippet 10.1).
    
    In accordance with Dr. Marcos López de Prado:
    - Tests the null hypothesis H0: p = 0.50 (random coin toss / zero edge).
    - z = (p - 0.50) / sqrt(p * (1 - p)).
    - Sizing scalar m = 2 * Phi(z) - 1 where Phi is the standard normal CDF.
    - Flat zone: For p <= 0.50, m = 0.0 (marginal risk suppressed).
    - Steep zone: Accelerates rapidly for p >= 0.80 toward 1.0 (full conviction).
    """
    p = float(meta_prob)
    if p <= 0.50:
        return 0.0
    if p >= 1.0:
        return 1.0

    variance = p * (1.0 - p)
    if variance <= 0.0:
        return 1.0

    z = (p - 0.50) / math.sqrt(variance)
    phi_z = 0.5 * (1.0 + math.erf(z / math.sqrt(2.0)))
    m = (2.0 * phi_z) - 1.0
    return max(0.0, min(1.0, float(m)))


def simulate_portfolio_backtest(
    candidate_signals: pl.DataFrame,
    initial_capital: float = 500000.0,
    num_tranches: int = 5,
    tranche_size: float = 100000.0,
    current_equity: Optional[float] = None,
    available_cash: Optional[float] = None,
    max_drawdown_circuit_breaker: float = 0.06,
    slippage_pct: float = 0.0010,
    sizing_mode: str = "fixed",
    risk_per_trade_pct: float = 0.01,
    max_position_equity_pct: Optional[float] = None,
    in_cooloff_regime: Optional[bool] = None,
) -> Dict[str, Any]:
    """Allocates capital tranches to candidate signals using fixed, volatility parity, or continuous AFML sigmoid sizing.
    
    In accordance with Dr. Ernest P. Chan and Dr. Marcos López de Prado:
    - Fixed Sizing: floor(tranche_size / buy_fill_price). Maximum num_tranches positions.
    - Volatility Parity Sizing: floor(risk_budget / stop_loss_distance) where risk_budget = equity * risk_per_trade_pct.
    - Continuous AFML Meta Sizing: scales risk budget by (1.0 + m) where m in [0, 1] is the normal CDF sigmoid scalar.
    - Priority tie-breaker: When candidate signals exceed available tranches, candidates are prioritized by descending
      predicted meta_prob (expected edge). When meta_prob is absent, falls back to legacy delivery_ratio descending.
    - Dynamic Risk Protocol: If drawdown > max_drawdown_circuit_breaker, halts during cool-off;
      resumes under de-leveraged active regime (50% risk per trade) post-cool-off.
    """
    equity = current_equity if current_equity is not None else initial_capital
    cash = available_cash if available_cash is not None else equity
    drawdown = (initial_capital - equity) / initial_capital if initial_capital > 0 else 0.0

    # 1. Circuit breaker / Cool-off check
    if in_cooloff_regime is True or (in_cooloff_regime is None and drawdown > max_drawdown_circuit_breaker):
        all_candidates = candidate_signals["symbol"].to_list() if len(candidate_signals) > 0 else []
        return {
            "circuit_breaker_active": True,
            "allocated_symbols": [],
            "rejected_symbols": all_candidates,
            "rejection_reason": f"Circuit breaker active: drawdown exceeds {max_drawdown_circuit_breaker * 100:.1f}%",
            "positions": {},
        }

    # De-leverage risk by 50% if in drawdown recovery regime
    effective_risk_pct = risk_per_trade_pct * 0.50 if (drawdown > max_drawdown_circuit_breaker and in_cooloff_regime is False) else risk_per_trade_pct
    effective_tranche_size = tranche_size * 0.50 if (drawdown > max_drawdown_circuit_breaker and in_cooloff_regime is False) else tranche_size

    # 2. Sort candidate signals: prioritize predicted meta_prob if present, fallback to delivery_ratio
    if "meta_prob" in candidate_signals.columns:
        sorted_signals = candidate_signals.sort(["meta_prob", "delivery_ratio"], descending=[True, True])
    else:
        sorted_signals = candidate_signals.sort("delivery_ratio", descending=True)

    allocated_syms: List[str] = []
    rejected_syms: List[str] = []
    positions: Dict[str, Dict[str, Any]] = {}

    for idx, row in enumerate(sorted_signals.iter_rows(named=True)):
        sym = row["symbol"]
        if idx < num_tranches:
            next_open = float(row["next_open"])
            buy_fill = round(next_open * (1.0 + slippage_pct), 2)
            atr14 = float(row.get("atr14", 0.0))

            if sizing_mode == "volatility_parity":
                # Volatility parity: equal dollar risk per trade
                risk_budget = equity * effective_risk_pct
                stop_dist = atr14 if atr14 > 0 else (next_open * 0.02)
                target_shares = int(risk_budget // stop_dist) if stop_dist > 0 else int(effective_tranche_size // buy_fill)

                # Cap single position exposure when max_position_equity_pct is specified
                if max_position_equity_pct is not None:
                    max_position_cost = equity * max_position_equity_pct
                    shares_cap = int(max_position_cost // buy_fill)
                    shares = min(target_shares, shares_cap)
                else:
                    shares = target_shares

                # Cash constraint: cannot exceed available cash
                shares = min(shares, int(cash // buy_fill))
            elif sizing_mode == "continuous_meta":
                # Dr. Marcos López de Prado Continuous Probability Bet Sizing (AFML Ch. 10)
                # Multiplier scales with model confidence via normal CDF sigmoid: m = 2*Phi(z) - 1
                meta_prob = float(row.get("meta_prob", 0.50))
                m = compute_afml_bet_size(meta_prob)
                risk_budget = equity * effective_risk_pct * (1.0 + m)
                stop_dist = atr14 if atr14 > 0 else (next_open * 0.02)
                target_shares = int(risk_budget // stop_dist) if stop_dist > 0 else int(effective_tranche_size // buy_fill)

                if max_position_equity_pct is not None:
                    max_position_cost = equity * max_position_equity_pct
                    shares_cap = int(max_position_cost // buy_fill)
                    shares = min(target_shares, shares_cap)
                else:
                    shares = target_shares

                shares = min(shares, int(cash // buy_fill))
            else:
                # Fixed tranche sizing
                shares = int(effective_tranche_size // buy_fill)
                if available_cash is not None:
                    shares = min(shares, int(cash // buy_fill))

            if shares < 1:
                rejected_syms.append(sym)
                continue

            invested = round(shares * buy_fill, 2)
            allocated_syms.append(sym)
            positions[sym] = {
                "symbol": sym,
                "shares": shares,
                "buy_raw_price": next_open,
                "buy_fill_price": buy_fill,
                "invested_amount": invested,
                "atr14": atr14,
            }
        else:
            rejected_syms.append(sym)

    return {
        "circuit_breaker_active": False,
        "allocated_symbols": allocated_syms,
        "rejected_symbols": rejected_syms,
        "rejection_reason": None if not rejected_syms else "Capital capacity limit reached",
        "positions": positions,
    }
