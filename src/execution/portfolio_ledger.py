# src/execution/portfolio_ledger.py
# Kailash Nadh Radical Simplicity & Flat-File Paper Portfolio Ledger
# Manages ₹5L account, 3-slot elastic concurrency, Baseline 7.2 stops & dynamic acceleration ratchets

import json
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from src.engine.friction import compute_trade_friction


class PortfolioLedger:
    """Manages paper-trading capital balance, active positions, and trade history via flat JSON files."""

    def __init__(
        self,
        data_dir: str = "data/papertrade",
        initial_capital: float = 500000.0,
        num_tranches: int = 4,
        max_position_equity_pct: float = 0.55,
    ):
        self.data_dir = Path(data_dir)
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.portfolio_file = self.data_dir / "portfolio.json"
        self.trades_file = self.data_dir / "trades.json"
        self.pending_orders_file = self.data_dir / "pending_orders.json"
        self.scan_history_file = self.data_dir / "scan_history.json"

        self.initial_capital = initial_capital
        self.num_tranches = num_tranches
        self.max_position_equity_pct = max_position_equity_pct
        self.last_processed_date: Optional[str] = None

        self._load_or_init()

    def _load_or_init(self) -> None:
        """Loads state from disk if present, else initializes fresh ledger."""
        if self.portfolio_file.exists():
            with open(self.portfolio_file, "r", encoding="utf-8") as f:
                state = json.load(f)
            self.cash = float(state.get("cash", self.initial_capital))
            self.total_equity = float(state.get("total_equity", self.cash))
            self.open_positions: Dict[str, Dict[str, Any]] = state.get("open_positions", {})
            self.last_processed_date = state.get("last_processed_date", None)
        else:
            self.cash = self.initial_capital
            self.total_equity = self.initial_capital
            self.open_positions = {}
            self.last_processed_date = None
            self._save_state()

        if not self.trades_file.exists():
            with open(self.trades_file, "w", encoding="utf-8") as f:
                json.dump([], f, indent=2)

        if not self.pending_orders_file.exists():
            with open(self.pending_orders_file, "w", encoding="utf-8") as f:
                json.dump([], f, indent=2)

        if not self.scan_history_file.exists():
            with open(self.scan_history_file, "w", encoding="utf-8") as f:
                json.dump([], f, indent=2)

    def _save_state(self) -> None:
        """Persists current portfolio state to disk."""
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
            "last_processed_date": self.last_processed_date,
            "open_positions": self.open_positions,
        }

        with open(self.portfolio_file, "w", encoding="utf-8") as f:
            json.dump(state, f, indent=2)

    def queue_pending_order(self, order: Dict[str, Any]) -> None:
        """Queues an actionable buy setup for execution at the next market open."""
        orders = self.get_pending_orders()
        sym = order["symbol"].strip().upper()
        orders = [o for o in orders if o.get("symbol", "").strip().upper() != sym]
        orders.append(order)
        with open(self.pending_orders_file, "w", encoding="utf-8") as f:
            json.dump(orders, f, indent=2)

    def get_pending_orders(self) -> List[Dict[str, Any]]:
        """Retrieves list of active queued pending orders from disk."""
        if not self.pending_orders_file.exists():
            return []
        try:
            with open(self.pending_orders_file, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []

    def clear_pending_orders(self) -> None:
        """Clears all queued pending orders."""
        with open(self.pending_orders_file, "w", encoding="utf-8") as f:
            json.dump([], f, indent=2)

    def execute_pending_orders_at_open(
        self,
        opening_bars: Dict[str, Dict[str, Any]],
        current_date: str,
    ) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
        """Evaluates pending orders against official open prices within GTT opening bracket."""
        pending = self.get_pending_orders()
        if not pending:
            return [], []

        executed_fills: List[Dict[str, Any]] = []
        expired_orders: List[Dict[str, Any]] = []
        remaining_orders: List[Dict[str, Any]] = []

        for order in pending:
            sym = order["symbol"].strip().upper()
            if sym not in opening_bars:
                remaining_orders.append(order)
                continue

            bar = opening_bars[sym]
            open_p = float(bar.get("open", 0.0))
            floor_p = float(order.get("opening_floor", 0.0))
            ceiling_p = float(order.get("opening_ceiling", 1e9))

            if floor_p <= open_p <= ceiling_p:
                atr14 = float(order.get("atr14", 10.0))
                shares = int(order.get("shares", 0))
                sleeve = str(order.get("sleeve", "sleeve_a_swing"))
                pos = self.open_position(
                    symbol=sym,
                    entry_price=open_p,
                    shares=shares,
                    atr14=atr14,
                    entry_date=current_date,
                    sleeve=sleeve,
                )
                if pos is not None:
                    executed_fills.append({
                        "symbol": sym,
                        "fill_price": open_p,
                        "shares": pos["shares"],
                        "entry_date": current_date,
                        "target_price": pos["target_price"],
                        "stop_price": pos["initial_stop_price"],
                        "note": f"Filled @ Rs.{open_p:,.2f} within bracket [Rs.{floor_p:,.2f}, Rs.{ceiling_p:,.2f}]",
                    })
                else:
                    expired_orders.append({
                        "symbol": sym,
                        "reason": "EXECUTION_REJECTED",
                        "open_price": open_p,
                        "note": "Capacity exhausted or insufficient cash",
                    })
            elif open_p > ceiling_p:
                expired_orders.append({
                    "symbol": sym,
                    "reason": "EXPIRED_GAP_UP",
                    "open_price": open_p,
                    "ceiling_price": ceiling_p,
                    "note": f"Open Rs.{open_p:,.2f} exceeded ceiling Rs.{ceiling_p:,.2f} (+0.60 ATR)",
                })
            elif open_p < floor_p:
                expired_orders.append({
                    "symbol": sym,
                    "reason": "EXPIRED_GAP_DOWN",
                    "open_price": open_p,
                    "floor_price": floor_p,
                    "note": f"Open Rs.{open_p:,.2f} fell below floor Rs.{floor_p:,.2f}",
                })

        with open(self.pending_orders_file, "w", encoding="utf-8") as f:
            json.dump(remaining_orders, f, indent=2)

        return executed_fills, expired_orders

    def open_position(
        self,
        symbol: str,
        entry_price: float,
        shares: int,
        atr14: float,
        entry_date: str,
        sleeve: str = "sleeve_a_swing",
        target_price: Optional[float] = None,
        initial_stop_price: Optional[float] = None,
        min_fill_cash_pct: float = 0.06,
    ) -> Optional[Dict[str, Any]]:
        """Opens a new position enforcing max 4 slots, 55% solo cap, and friction deduction."""
        clean_sym = symbol.strip().upper()

        # 1. Concurrency Bound (4 max concurrent slots)
        if len(self.open_positions) >= self.num_tranches:
            return None

        # 2. Duplicate symbol check
        if clean_sym in self.open_positions:
            return None

        # 3. Position Cap (with opening gap drift tolerance up to +1.5%)
        invested_amount = shares * entry_price
        max_allowed_cost = self.total_equity * self.max_position_equity_pct
        gap_tolerance = max(500.0, max_allowed_cost * 0.015)
        if invested_amount > max_allowed_cost + gap_tolerance:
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
            # Enforce minimum residual cash floor (6% of equity) to prevent dust fills
            if self.cash < (self.total_equity * min_fill_cash_pct):
                return None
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

        # Baseline 7.4 Dual-Velocity Target / Stop
        is_tactical = (sleeve == "sleeve_b_tactical")
        default_stop = round(entry_price - (0.80 * atr14 if is_tactical else 1.00 * atr14), 2)
        default_target = round(entry_price + (1.75 * atr14 if is_tactical else 3.00 * atr14), 2)
        actual_stop = initial_stop_price if initial_stop_price is not None else default_stop
        actual_target = target_price if target_price is not None else default_target
        v_days = 3 if is_tactical else 6

        pos_data = {
            "symbol": clean_sym,
            "sleeve": sleeve,
            "vertical_days": v_days,
            "entry_date": entry_date,
            "entry_price": float(entry_price),
            "shares": int(shares),
            "invested_amount": round(invested_amount, 2),
            "atr14": float(atr14),
            "initial_stop_price": actual_stop,
            "current_stop_price": actual_stop,
            "target_price": actual_target,
            "highest_close": float(entry_price),
            "ratchet_active": False,
            "holding_days": 1,
            "entry_friction": round(entry_friction.total_statutory_charges / 2.0, 2),
            "unrealized_pnl": 0.0,
            "unrealized_pnl_in_atr": 0.0,
        }

        self.open_positions[clean_sym] = pos_data
        self._save_state()
        return pos_data

    def evaluate_active_positions(
        self,
        session_data: Dict[str, Dict[str, Any]],
    ) -> Tuple[List[Dict[str, Any]], List[str]]:
        """Evaluates active holdings against session prices, ratchets stops, and detects ACTIONABLE SELLS."""
        actionable_sells: List[Dict[str, Any]] = []
        updated_symbols: List[str] = []

        for sym, pos in list(self.open_positions.items()):
            if sym not in session_data:
                continue

            bar = session_data[sym]
            high = float(bar.get("high", pos["entry_price"]))
            low = float(bar.get("low", pos["entry_price"]))
            close = float(bar.get("close", pos["entry_price"]))
            atr = pos["atr14"]

            # 1. First evaluate exits against barriers active at the start of today's session
            if low <= pos["current_stop_price"]:
                reason = "ACCELERATION_RATCHET_TRAIL" if pos.get("ratchet_active") else "STOP_HIT"
                actionable_sells.append({
                    "symbol": sym,
                    "reason": reason,
                    "exit_price": pos["current_stop_price"],
                    "shares": pos["shares"],
                    "holding_days": pos.get("holding_days", 1),
                    "target_action": f"Sell at Open (Trigger: {reason} at Rs.{pos['current_stop_price']:,.2f})",
                })
            elif high >= pos["target_price"]:
                actionable_sells.append({
                    "symbol": sym,
                    "reason": "TARGET_REACHED",
                    "exit_price": pos["target_price"],
                    "shares": pos["shares"],
                    "holding_days": pos.get("holding_days", 1),
                    "target_action": f"Sell at Open (Trigger: TARGET +3.0 ATR at Rs.{pos['target_price']:,.2f})",
                })
            elif pos.get("holding_days", 1) >= pos.get("vertical_days", (3 if pos.get("sleeve") == "sleeve_b_tactical" else 6)):
                v_days = pos.get("vertical_days", (3 if pos.get("sleeve") == "sleeve_b_tactical" else 6))
                actionable_sells.append({
                    "symbol": sym,
                    "reason": f"TIME_HORIZON_DAY{v_days}",
                    "exit_price": close,
                    "shares": pos["shares"],
                    "holding_days": pos["holding_days"],
                    "target_action": f"Sell at Open (Trigger: Day {v_days} Vertical Horizon Expiry)",
                })
            elif pos.get("sleeve", "sleeve_a_swing") == "sleeve_a_swing" and pos.get("holding_days", 1) >= 3 and ((high - pos["entry_price"]) / (atr + 1e-9)) < 0.25:
                actionable_sells.append({
                    "symbol": sym,
                    "reason": "TIME_COMPRESSION_DAY4",
                    "exit_price": close,
                    "shares": pos["shares"],
                    "holding_days": pos["holding_days"],
                    "target_action": "Sell at Open (Trigger: Day 3 Stagnation Exit Compression to Day 4)",
                })
            else:
                # 2. Position remains active: update highest price and adjust stop ratchets for subsequent sessions
                prev_highest = pos.get("highest_close", pos["entry_price"])
                highest_close = max(prev_highest, close)
                pos["highest_close"] = highest_close

                gain_in_atr = (high - pos["entry_price"]) / (atr + 1e-9)

                # Dynamic Acceleration Profit Ratchet (+2.0 ATR trigger)
                if gain_in_atr >= 2.00:
                    accel_stop = max(
                        round(pos["entry_price"] * 1.010, 2),
                        round(highest_close - 0.50 * atr, 2),
                    )
                    if accel_stop > pos["current_stop_price"]:
                        pos["current_stop_price"] = accel_stop
                        pos["ratchet_active"] = True

                # Dynamic Trailing Profit Lock (+1.5 ATR trigger, 0.50 ATR trail)
                elif gain_in_atr >= 1.50:
                    trail_stop = round(highest_close - 0.50 * atr, 2)
                    if trail_stop > pos["current_stop_price"]:
                        pos["current_stop_price"] = trail_stop

                # Breakeven Ratchet (+1.0 ATR trigger)
                elif gain_in_atr >= 1.00:
                    be_stop = round(pos["entry_price"] + 0.10 * atr, 2)
                    if be_stop > pos["current_stop_price"]:
                        pos["current_stop_price"] = be_stop

            # Update mark-to-market
            pos["current_price"] = close
            pos["unrealized_pnl"] = round((close - pos["entry_price"]) * pos["shares"], 2)
            pos["unrealized_pnl_in_atr"] = round(
                pos["unrealized_pnl"] / ((pos["shares"] * atr) + 1e-9), 4
            )
            updated_symbols.append(sym)

        self._save_state()
        return actionable_sells, updated_symbols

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
            "holding_days": pos.get("holding_days", 1),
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

    def get_active_stopout_cooldowns(
        self,
        trading_dates: List[Any],
        as_of_date: Any,
        cooldown_days: int = 10,
    ) -> Dict[str, int]:
        """Returns {symbol: trading_days_elapsed} for symbols with an un-ratcheted stop-out within cooldown_days."""
        if cooldown_days <= 0 or not self.trades_file.exists():
            return {}
        try:
            with open(self.trades_file, "r", encoding="utf-8") as f:
                trades = json.load(f)
        except Exception:
            return {}

        sorted_dates = sorted({str(d) for d in trading_dates})
        date_to_idx = {d: i for i, d in enumerate(sorted_dates)}
        as_of_str = str(as_of_date)
        if as_of_str not in date_to_idx:
            return {}
        as_of_idx = date_to_idx[as_of_str]

        last_stop_idx: Dict[str, int] = {}
        for t in trades:
            net_pnl = float(t.get("net_pnl", 0.0))
            is_ratcheted = bool(t.get("is_ratcheted", False))
            if net_pnl < 0.0 and not is_ratcheted:
                ex_str = str(t.get("exit_date", ""))
                if ex_str in date_to_idx:
                    sym = str(t.get("symbol", "")).upper().strip()
                    ex_idx = date_to_idx[ex_str]
                    if sym not in last_stop_idx or ex_idx > last_stop_idx[sym]:
                        last_stop_idx[sym] = ex_idx

        active: Dict[str, int] = {}
        for sym, ex_idx in last_stop_idx.items():
            elapsed = as_of_idx - ex_idx
            if 0 <= elapsed < cooldown_days:
                active[sym] = elapsed
        return active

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
            print(f"[Error] Scan file {s_file} not found. Please run 'python run.py' first.")
            return None

        with open(s_file, "r", encoding="utf-8") as f:
            scan_data = json.load(f)

        candidates = scan_data.get("tier1_actionable_buys", [])
        matched = next((c for c in candidates if c["symbol"].upper() == clean_sym), None)

        if not matched:
            print(f"[Error] Symbol {clean_sym} not found among Tier 1 actionable setups in {s_file.name}.")
            return None

        shares = int(matched.get("shares", 0))
        entry_price = float(matched.get("entry_price", 0.0))
        atr14 = float(matched.get("atr14", 0.0))
        e_date = entry_date or scan_data.get("scan_date", "2026-10-27")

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
            print(f"  Target: Rs.{pos['target_price']:,.2f} (+3.00 ATR) | Initial Stop: Rs.{pos['initial_stop_price']:,.2f} (-1.0 ATR)")
            print(f"  Remaining Cash: Rs.{self.cash:,.2f} | Open Positions: {len(self.open_positions)}/3")
        else:
            print(f"[Execution Rejected] Could not open {clean_sym}. Check available cash or max slots (3/3).")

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
        d = exit_date or "2026-10-27"

        trade = self.close_position(clean_sym, exit_price=p, exit_date=d, reason=reason)
        if trade:
            pnl_sign = "+" if trade["net_pnl"] >= 0 else ""
            print(f"[Trade Closed] EXIT {clean_sym} @ Rs.{trade['exit_price']:,.2f} | Net P&L: {pnl_sign}Rs.{trade['net_pnl']:,.2f} ({trade['net_pnl_in_atr']:.2f} ATR)")
            print(f"  Total Cash: Rs.{self.cash:,.2f} | Remaining Open Positions: {len(self.open_positions)}/3")
        return trade

    def record_scan_cadence(self, scan_date: str, tier1_count: int, tier2_count: int) -> None:
        """Records the count of setups identified on scan_date for monthly cadence tracking."""
        history = []
        if self.scan_history_file.exists():
            try:
                with open(self.scan_history_file, "r", encoding="utf-8") as f:
                    history = json.load(f)
            except Exception:
                history = []

        existing = next((h for h in history if h.get("scan_date") == scan_date), None)
        if existing:
            existing["tier1_count"] = tier1_count
            existing["tier2_count"] = tier2_count
            existing["total_setups"] = tier1_count + tier2_count
        else:
            history.append({
                "scan_date": scan_date,
                "tier1_count": tier1_count,
                "tier2_count": tier2_count,
                "total_setups": tier1_count + tier2_count,
            })

        with open(self.scan_history_file, "w", encoding="utf-8") as f:
            json.dump(history, f, indent=2)

    def get_monthly_cadence(self) -> Dict[str, Dict[str, int]]:
        """Aggregates identified setups by YYYY-MM."""
        if not self.scan_history_file.exists():
            return {}
        try:
            with open(self.scan_history_file, "r", encoding="utf-8") as f:
                history = json.load(f)
        except Exception:
            return {}

        monthly: Dict[str, Dict[str, int]] = {}
        for h in history:
            d = str(h.get("scan_date", ""))
            if len(d) >= 7:
                m = d[:7]
                if m not in monthly:
                    monthly[m] = {"tier1_count": 0, "tier2_count": 0, "total_setups": 0}
                monthly[m]["tier1_count"] += int(h.get("tier1_count", 0))
                monthly[m]["tier2_count"] += int(h.get("tier2_count", 0))
                monthly[m]["total_setups"] += int(h.get("total_setups", 0))
        return monthly

    def get_performance_scorecard(self, include_historical: bool = True) -> Dict[str, Any]:
        """Returns monthly and yearly performance scorecard for paper trades and historical benchmark."""
        from src.engine.metrics import compute_monthly_yearly_performance

        paper_trades = []
        if self.trades_file.exists():
            try:
                with open(self.trades_file, "r", encoding="utf-8") as f:
                    paper_trades = json.load(f)
            except Exception:
                paper_trades = []

        paper_scorecard = compute_monthly_yearly_performance(paper_trades, self.initial_capital)
        monthly_cadence = self.get_monthly_cadence()
        for m_obj in paper_scorecard.get("monthly", []):
            m_key = m_obj["month"]
            if m_key in monthly_cadence:
                m_obj["setups_identified"] = monthly_cadence[m_key]["total_setups"]
                m_obj["tier1_count"] = monthly_cadence[m_key]["tier1_count"]
                m_obj["tier2_count"] = monthly_cadence[m_key]["tier2_count"]

        hist_scorecard = {"summary": {}, "yearly": [], "monthly": []}
        if include_historical:
            repo_root = Path(__file__).resolve().parent.parent.parent
            hist_paths = [
                repo_root / "data" / "static" / "api" / "v1" / "historical_trades.json",
                Path("data/static/api/v1/historical_trades.json"),
            ]
            for hp in hist_paths:
                if hp.exists():
                    try:
                        with open(hp, "r", encoding="utf-8") as f:
                            h_data = json.load(f)
                        h_trades = h_data.get("trades", [])
                        hist_scorecard = compute_monthly_yearly_performance(h_trades, 500000.0)
                        break
                    except Exception:
                        pass

        return {
            "paper": paper_scorecard,
            "historical": hist_scorecard,
        }
