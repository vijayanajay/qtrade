# src/engine/friction.py
# Kailash Nadh Radical Simplicity & Dr. Ernest P. Chan Frictional Realism
# Comprehensive Indian statutory taxation stack + slippage model for NSE Cash Delivery

from dataclasses import dataclass

# ponytail: ceiling is standard NSE delivery schedule and flat 0.10% slippage, upgrade path is volatility-dependent slippage model


@dataclass(frozen=True)
class StatutoryFriction:
    """Detailed itemized statutory charges and execution slippage for a completed roundtrip trade."""
    shares: int
    buy_raw_price: float
    sell_raw_price: float
    buy_fill_price: float
    sell_fill_price: float
    buy_turnover: float
    sell_turnover: float
    total_turnover: float
    stt: float
    stamp_duty: float
    exchange_charges: float
    sebi_charges: float
    brokerage: float
    gst: float
    total_statutory_charges: float
    gross_pnl: float
    net_pnl: float


def compute_trade_friction(
    shares: int,
    buy_raw_price: float,
    sell_raw_price: float,
    slippage_pct: float = 0.0010,
    brokerage_per_order: float = 0.0,
) -> StatutoryFriction:
    """Computes exact Indian statutory taxes and bid-ask slippage for a roundtrip delivery equity trade.
    
    In accordance with Dr. Ernest P. Chan:
    - Delivery STT: 0.10% on buy turnover + 0.10% on sell turnover.
    - Stamp Duty: 0.015% on buy turnover only.
    - NSE Exchange Charges: 0.00297% on total turnover.
    - SEBI Turnover Fees: 0.0001% (₹10 per crore) on total turnover.
    - GST: 18% on (Brokerage + Exchange Charges + SEBI Fees).
    - Slippage: 0.10% deducted on buy (higher fill) and sell (lower fill).
    """
    buy_fill = buy_raw_price * (1.0 + slippage_pct)
    sell_fill = sell_raw_price * (1.0 - slippage_pct)

    buy_turnover = round(shares * buy_fill, 2)
    sell_turnover = round(shares * sell_fill, 2)
    total_turnover = round(buy_turnover + sell_turnover, 2)

    # Statutory calculations
    stt = round((0.001 * buy_turnover) + (0.001 * sell_turnover), 2)
    stamp_duty = round(0.00015 * buy_turnover, 2)
    exchange_charges = round(0.0000297 * total_turnover, 2)
    sebi_charges = round(0.000001 * total_turnover, 2)
    
    brokerage = round(brokerage_per_order * 2.0, 2)
    gst = round(0.18 * (brokerage + exchange_charges + sebi_charges), 2)

    total_statutory = round(stt + stamp_duty + exchange_charges + sebi_charges + brokerage + gst, 2)
    
    gross_pnl = round(sell_turnover - buy_turnover, 2)
    net_pnl = round(gross_pnl - total_statutory, 2)

    return StatutoryFriction(
        shares=shares,
        buy_raw_price=buy_raw_price,
        sell_raw_price=sell_raw_price,
        buy_fill_price=buy_fill,
        sell_fill_price=sell_fill,
        buy_turnover=buy_turnover,
        sell_turnover=sell_turnover,
        total_turnover=total_turnover,
        stt=stt,
        stamp_duty=stamp_duty,
        exchange_charges=exchange_charges,
        sebi_charges=sebi_charges,
        brokerage=brokerage,
        gst=gst,
        total_statutory_charges=total_statutory,
        gross_pnl=gross_pnl,
        net_pnl=net_pnl,
    )
