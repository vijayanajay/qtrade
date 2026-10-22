# src/execution/portfolio_ledger.py
# Kailash Nadh Radical Simplicity & Flat-File Paper Portfolio Ledger
# Manages ₹5L account, 2-tranche concurrency bound, 50% cap, and friction accounting

import json
from pathlib import Path
from typing import Any, Dict, List, Optional

from src.engine.friction import compute_trade_friction


class PortfolioLedger:
    """Manages paper-trading capital balance, active positions, and trade history via flat JSON files."""

    def __init__(
        self,
        data_dir: str = "data/papertrade",
        initial_capital: float = 500000.0,
        num_tranches: int = 2,
        max_position_equity_pct: float = 0.50,
    ):
        self.data_dir = Path(data_dir)
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.portfolio_file = self.data_dir / "portfolio.json"
        self.trades_file = self.data_dir / "trades.json"

        self.initial_capital = initial_capital
        self.num_tranches = num_tranches
        self.max_position_equity_pct = max_position_equity_pct

        self._load_or_init()

    def _load_or_init(self) -> None:
        """Loads state from disk if present, else initializes fresh ledger."""
        if self.portfolio_file.exists():
            with open(self.portfolio_file, "r", encoding="utf-8") as f:
                state = json.load(f)
            self.cash = float(state.get("cash", self.initial_capital))
            self.total_equity = float(state.get("total_equity", self.cash))
            self.open_positions: Dict[str, Dict[str, Any]] = state.get("open_positions", {})
        else:
            self.cash = self.initial_capital
            self.total_equity = self.initial_capital
            self.open_positions = {}
            self._save_state()

        if not self.trades_file.exists():
            with open(self.trades_file, "w", encoding="utf-8") as f:
                json.dump([], f, indent=2)

    def _save_state(self) -> None:
        """Persists current portfolio state to disk."""
        # Calculate unrealized equity
        unrealized_pnl = sum(
            pos.get("unrealized_pnl", 0.0) for pos in self.open_positions.values()
        )
        invested_capital = sum(
            pos["shares"] * pos["entry_price"] for pos in self.open_positions.values()
        )
        self.total_equity = round(self.cash + invested_capital + unrealized_pnl, 2)

        state = {
            "initial_capital": self.initial_capital,
            "cash": round(self.cash, 2),
            "total_equity": self.total_equity,
            "invested_capital": round(invested_capital, 2),
            "unrealized_pnl": round(unrealized_pnl, 2),
            "active_position_count": len(self.open_positions),
            "open_positions": self.open_positions,
        }

        with open(self.portfolio_file, "w", encoding="utf-8") as f:
            json.dump(state, f, indent=2)

    def open_position(
        self,
        symbol: str,
        entry_price: float,
        shares: int,
        atr14: float,
        entry_date: str,
    ) -> Optional[Dict[str, Any]]:
        """Opens a new position enforcing max 2 tranches, 50% cap, and friction deduction."""
        clean_sym = symbol.strip().upper()

        # 1. Concurrency Bound
        if len(self.open_positions) >= self.num_tranches:
            return None

        # 2. Duplicate symbol check
        if clean_sym in self.open_positions:
            return None

        # 3. Position Cap
        invested_amount = shares * entry_price
        max_allowed_cost = self.total_equity * self.max_position_equity_pct
        if invested_amount > max_allowed_cost + 500.0:
            # Scale down shares to fit cap
            shares = int(max_allowed_cost // entry_price)
            invested_amount = shares * entry_price

        if shares <= 0:
            return None

        # 4. Entry friction calculation
        entry_friction = compute_trade_friction(
            shares=shares,
            buy_raw_price=entry_price,
            sell_raw_price=entry_price,
            slippage_pct=0.0010,
        )
        total_entry_cost = invested_amount + entry_friction.total_statutory_charges / 2.0

        if total_entry_cost > self.cash:
            # Bound by cash
            shares = int((self.cash * 0.99) // entry_price)
            if shares <= 0:
                return None
            invested_amount = shares * entry_price
            entry_friction = compute_trade_friction(
                shares=shares,
                buy_raw_price=entry_price,
                sell_raw_price=entry_price,
                slippage_pct=0.0010,
            )
            total_entry_cost = invested_amount + entry_friction.total_statutory_charges / 2.0

        self.cash -= total_entry_cost

        initial_stop = round(entry_price - (1.00 * atr14), 2)
        target_price = round(entry_price + (2.50 * atr14), 2)

        pos_data = {
            "symbol": clean_sym,
            "entry_date": entry_date,
            "entry_price": float(entry_price),
            "shares": int(shares),
            "invested_amount": round(invested_amount, 2),
            "atr14": float(atr14),
            "initial_stop_price": initial_stop,
            "current_stop_price": initial_stop,
            "target_price": target_price,
            "ratchet_active": False,
            "holding_days": 1,
            "entry_friction": round(entry_friction.total_statutory_charges / 2.0, 2),
            "unrealized_pnl": 0.0,
            "unrealized_pnl_in_atr": 0.0,
        }

        self.open_positions[clean_sym] = pos_data
        self._save_state()
        return pos_data

    def close_position(
        self,
        symbol: str,
        exit_price: float,
        exit_date: str,
        reason: str,
    ) -> Optional[Dict[str, Any]]:
        """Closes an active position, calculates friction, updates cash and appends to trade journal."""
        clean_sym = symbol.strip().upper()
        if clean_sym not in self.open_positions:
            return None

        pos = self.open_positions.pop(clean_sym)
        shares = pos["shares"]
        entry_price = pos["entry_price"]
        atr14 = pos["atr14"]

        gross_value = shares * exit_price
        gross_pnl = gross_value - (shares * entry_price)

        friction = compute_trade_friction(
            shares=shares,
            buy_raw_price=entry_price,
            sell_raw_price=exit_price,
            slippage_pct=0.0010,
        )
        total_friction = friction.total_statutory_charges
        net_pnl = gross_pnl - total_friction
        net_pnl_in_atr = net_pnl / (shares * atr14) if (shares * atr14) > 0 else 0.0

        # Return invested capital + net PnL back into cash
        self.cash += (shares * entry_price) + net_pnl
        self._save_state()

        trade_record = {
            "symbol": clean_sym,
            "entry_date": pos["entry_date"],
            "exit_date": exit_date,
            "entry_price": entry_price,
            "exit_price": round(exit_price, 2),
            "shares": shares,
            "invested_amount": pos["invested_amount"],
            "atr14": atr14,
            "holding_days": pos["holding_days"],
            "exit_reason": reason,
            "gross_gain": round(max(0.0, gross_pnl), 2),
            "gross_loss": round(max(0.0, -gross_pnl), 2),
            "total_friction": round(total_friction, 2),
            "net_pnl": round(net_pnl, 2),
            "net_pnl_in_atr": round(net_pnl_in_atr, 4),
            "outcome_label": 1 if net_pnl > 0 else -1,
        }

        # Append to trades.json
        trades: List[Dict[str, Any]] = []
        if self.trades_file.exists():
            with open(self.trades_file, "r", encoding="utf-8") as f:
                try:
                    trades = json.load(f)
                except Exception:
                    trades = []

        trades.append(trade_record)
        with open(self.trades_file, "w", encoding="utf-8") as f:
            json.dump(trades, f, indent=2)

        return trade_record

    def execute_cli_buy(
        self,
        symbol: str,
        scan_file: Optional[str] = None,
        entry_date: Optional[str] = None,
    ) -> Optional[Dict[str, Any]]:
        """1-Line trade entry helper: loads setup parameters directly from daily_scan.json and opens position."""
        clean_sym = symbol.strip().upper()
        s_file = Path(scan_file) if scan_file else self.data_dir / "daily_scan.json"

        if not s_file.exists():
            print(f"[Error] Scan file {s_file} not found. Please run 'python -m src.execution.daily_scanner' first.")
            return None

        with open(s_file, "r", encoding="utf-8") as f:
            scan_data = json.load(f)

        # Look in tier1 actionable buys first, then tier2
        candidates = scan_data.get("tier1_actionable_buys", []) + scan_data.get("tier2_conviction_radar", [])
        matched = next((c for c in candidates if c["symbol"].upper() == clean_sym), None)

        if not matched:
            print(f"[Error] Symbol {clean_sym} not found among qualified setups in {s_file.name}.")
            return None

        shares = int(matched.get("shares", 0))
        entry_price = float(matched.get("entry_price", 0.0))
        atr14 = float(matched.get("atr14", 0.0))
        e_date = entry_date or scan_data.get("scan_date", "2026-10-22")

        if shares <= 0 or entry_price <= 0:
            print(f"[Error] Invalid sizing for {clean_sym}: shares={shares}, entry_price={entry_price}")
            return None

        pos = self.open_position(
            symbol=clean_sym,
            entry_price=entry_price,
            shares=shares,
            atr14=atr14,
            entry_date=e_date,
        )

        if pos is not None:
            print(f"[Trade Recorded] OPEN {clean_sym} x {shares} @ Rs.{entry_price:,.2f}")
            print(f"  Target: Rs.{pos['target_price']:,.2f} (+2.50 ATR) | Initial Stop: Rs.{pos['initial_stop_price']:,.2f} (-1.0 ATR)")
            print(f"  Remaining Cash: Rs.{self.cash:,.2f} | Open Tranches: {len(self.open_positions)}/2")
        else:
            print(f"[Execution Rejected] Could not open {clean_sym}. Check available cash or max tranches (2/2).")

        return pos

    def execute_cli_close(
        self,
        symbol: str,
        exit_price: Optional[float] = None,
        exit_date: Optional[str] = None,
        reason: str = "MANUAL_CLOSE",
    ) -> Optional[Dict[str, Any]]:
        """1-Line trade exit helper: closes position, logs to trades.json, and restores cash."""
        clean_sym = symbol.strip().upper()
        if clean_sym not in self.open_positions:
            print(f"[Error] No open position found for {clean_sym}.")
            return None

        pos = self.open_positions[clean_sym]
        p = exit_price if exit_price is not None else pos.get("current_price", pos["entry_price"])
        d = exit_date or "2026-10-22"

        trade = self.close_position(clean_sym, exit_price=p, exit_date=d, reason=reason)
        if trade:
            pnl_sign = "+" if trade["net_pnl"] >= 0 else ""
            print(f"[Trade Closed] EXIT {clean_sym} @ Rs.{trade['exit_price']:,.2f} | Net P&L: {pnl_sign}Rs.{trade['net_pnl']:,.2f} ({trade['net_pnl_in_atr']:.2f} ATR)")
            print(f"  Total Cash: Rs.{self.cash:,.2f} | Remaining Open Positions: {len(self.open_positions)}/2")
        return trade


def main() -> None:
    import argparse
    parser = argparse.ArgumentParser(description="Qtrade Paper-Trading Portfolio Ledger CLI")
    parser.add_argument("--buy", type=str, help="Open a position for SYMBOL using today's daily_scan.json setup")
    parser.add_argument("--close", type=str, help="Close an open position for SYMBOL")
    parser.add_argument("--price", type=float, help="Optional exit price when closing a position")
    parser.add_argument("--reason", type=str, default="MANUAL_CLOSE", help="Reason for trade exit")
    parser.add_argument("--status", action="store_true", help="Display current portfolio holdings and balance")

    args = parser.parse_args()
    ledger = PortfolioLedger()

    if args.buy:
        ledger.execute_cli_buy(args.buy)
    elif args.close:
        ledger.execute_cli_close(args.close, exit_price=args.price, reason=args.reason)
    elif args.status or (not args.buy and not args.close):
        print("=" * 60)
        print("  QTRADE PAPER-TRADING PORTFOLIO STATUS")
        print("=" * 60)
        print(f"  Total Portfolio Equity: Rs.{ledger.total_equity:,.2f}")
        print(f"  Uninvested Cash:        Rs.{ledger.cash:,.2f}")
        print(f"  Active Positions:       {len(ledger.open_positions)} / 2")
        print("-" * 60)
        if not ledger.open_positions:
            print("  No active positions. 100% capital safe in cash.")
        for sym, p in ledger.open_positions.items():
            r_tag = " [RATCHET ARMED]" if p.get("ratchet_active") else ""
            print(f"  * {sym}: {p['shares']} shares @ Rs.{p['entry_price']:,.2f} | Current: Rs.{p.get('current_price', p['entry_price']):,.2f}")
            print(f"    Stop: Rs.{p['current_stop_price']:,.2f}{r_tag} | Target: Rs.{p['target_price']:,.2f} | Day {p.get('holding_days', 1)}/6")
        print("=" * 60)


if __name__ == "__main__":
    main()

