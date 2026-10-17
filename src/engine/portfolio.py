# src/engine/portfolio.py
# Kailash Nadh Radical Simplicity & Dr. Ernest P. Chan Capital Allocation
# Multi-position tranche manager with delivery ratio priority and 6% drawdown circuit breaker

from dataclasses import dataclass
from typing import Any, Dict, List, Optional
import math
import polars as pl

# ponytail: ceiling is 5 equal ₹1L tranches and descending delivery_ratio ranking, upgrade path is fractional Kelly / volatility parity allocation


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


def simulate_portfolio_backtest(
    candidate_signals: pl.DataFrame,
    initial_capital: float = 500000.0,
    num_tranches: int = 5,
    tranche_size: float = 100000.0,
    current_equity: Optional[float] = None,
    max_drawdown_circuit_breaker: float = 0.06,
    slippage_pct: float = 0.0010,
) -> Dict[str, Any]:
    """Allocates capital tranches to candidate breakout signals.
    
    In accordance with Dr. Ernest P. Chan and Kailash Nadh:
    - Bounded capital allocation: maximum 5 positions of ₹1,00,000 each.
    - Sizing: floor(tranche_size / buy_fill_price). Zero leverage.
    - Priority tie-breaker: When candidates > available tranches, rank by descending delivery_ratio.
    - Circuit Breaker: If current equity drawdown > 6.0%, halt all new entries.
    """
    equity = current_equity if current_equity is not None else initial_capital
    drawdown = (initial_capital - equity) / initial_capital if initial_capital > 0 else 0.0

    # 1. Circuit breaker check
    if drawdown > max_drawdown_circuit_breaker:
        all_candidates = candidate_signals["symbol"].to_list() if len(candidate_signals) > 0 else []
        return {
            "circuit_breaker_active": True,
            "allocated_symbols": [],
            "rejected_symbols": all_candidates,
            "rejection_reason": f"Circuit breaker active: drawdown exceeds {max_drawdown_circuit_breaker * 100:.1f}%",
            "positions": {},
        }

    # 2. Sort candidate signals by descending institutional accumulation (delivery_ratio)
    sorted_signals = candidate_signals.sort("delivery_ratio", descending=True)
    all_syms = sorted_signals["symbol"].to_list()

    allocated_syms: List[str] = []
    rejected_syms: List[str] = []
    positions: Dict[str, Dict[str, Any]] = {}

    for idx, row in enumerate(sorted_signals.iter_rows(named=True)):
        sym = row["symbol"]
        if idx < num_tranches:
            next_open = float(row["next_open"])
            buy_fill = round(next_open * (1.0 + slippage_pct), 2)
            shares = int(tranche_size // buy_fill)
            invested = round(shares * buy_fill, 2)

            allocated_syms.append(sym)
            positions[sym] = {
                "symbol": sym,
                "shares": shares,
                "buy_raw_price": next_open,
                "buy_fill_price": buy_fill,
                "invested_amount": invested,
                "atr14": float(row.get("atr14", 0.0)),
            }
        else:
            rejected_syms.append(sym)

    return {
        "circuit_breaker_active": False,
        "allocated_symbols": allocated_syms,
        "rejected_symbols": rejected_syms,
        "rejection_reason": None if not rejected_syms else "Capital capacity limit reached (max 5 tranches)",
        "positions": positions,
    }
