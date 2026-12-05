window.__PAPERTRADE_STATUS__ = {
  "timestamp": "2026-12-04T14:00:58.023837",
  "scan_date": "2026-12-03",
  "market_realized_vol20": 14.72,
  "vol_regime": "normal",
  "vol_scaler": 1.0,
  "portfolio": {
    "initial_capital": 500000.0,
    "cash": 76.16,
    "total_equity": 513798.16,
    "active_position_count": 4,
    "max_tranches": 4,
    "unrealized_pnl_rupees": 14353.1,
    "market_realized_vol20": 14.72,
    "vol_regime": "normal",
    "vol_scaler": 1.0
  },
  "open_positions": [
    {
      "symbol": "INDUSTOWER",
      "entry_date": "2026-11-11",
      "entry_price": 387.9,
      "shares": 716,
      "invested_amount": 277736.4,
      "atr14": 10.26,
      "initial_stop_price": 377.64,
      "current_stop_price": 388.93,
      "target_price": 418.68,
      "highest_close": 397.5,
      "ratchet_active": false,
      "holding_days": 16,
      "entry_friction": 308.65,
      "current_price": 377.5,
      "unrealized_pnl": -7446.4,
      "unrealized_pnl_in_atr": -1.0136
    },
    {
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "vertical_days": 6,
      "entry_date": "2026-11-13",
      "entry_price": 7548.5,
      "shares": 19,
      "invested_amount": 143421.5,
      "atr14": 185.32142857142858,
      "initial_stop_price": 7363.18,
      "current_stop_price": 7965.84,
      "target_price": 8104.46,
      "highest_close": 8058.5,
      "ratchet_active": true,
      "holding_days": 14,
      "entry_friction": 159.38,
      "unrealized_pnl": 11846.5,
      "unrealized_pnl_in_atr": 3.3644,
      "current_price": 8172.0
    },
    {
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "vertical_days": 6,
      "entry_date": "2026-11-13",
      "entry_price": 4843.0,
      "shares": 16,
      "invested_amount": 77488.0,
      "atr14": 147.87142857142848,
      "initial_stop_price": 4695.13,
      "current_stop_price": 4695.13,
      "target_price": 5286.61,
      "highest_close": 4843.0,
      "ratchet_active": false,
      "holding_days": 14,
      "entry_friction": 86.11,
      "unrealized_pnl": 10032.0,
      "unrealized_pnl_in_atr": 4.2402,
      "current_price": 5470.0
    },
    {
      "symbol": "TATASTEEL",
      "sleeve": "sleeve_a_swing",
      "vertical_days": 6,
      "entry_date": "2026-11-18",
      "entry_price": 180.75,
      "shares": 4,
      "invested_amount": 723.0,
      "atr14": 4.907857142857144,
      "initial_stop_price": 175.84,
      "current_stop_price": 175.84,
      "target_price": 195.47,
      "highest_close": 180.89,
      "ratchet_active": false,
      "holding_days": 11,
      "entry_friction": 0.81,
      "unrealized_pnl": -79.0,
      "unrealized_pnl_in_atr": -4.0242,
      "current_price": 161.0
    }
  ],
  "today_actionable_buys": [
    {
      "symbol": "INDUSINDBK",
      "tier": "TIER_1_ACTIONABLE_BUY",
      "sleeve": "sleeve_a_swing",
      "close_p": 926.0,
      "entry_price": 926.0,
      "low_p": 916.0,
      "atr14": 29.61,
      "atr14_val": 29.610714285714298,
      "meta_prob": 0.5546,
      "shares": 166,
      "invested_amount": 153716.0,
      "target_price": 1014.83,
      "initial_stop_price": 896.39,
      "opening_confirmation_floor": 916.0,
      "opening_ceiling_price": 943.77,
      "acceleration_ratchet_trigger": 985.22,
      "risk_budget": 14294.87,
      "expected_holding_days": 6,
      "gtt_guidance": "[Sleeve A: Core Swing] Buy at Open if Low_T (Rs.916.0) <= Open <= Ceiling (Rs.943.77). SL: Rs.896.39 (-1.0 ATR). Target: Rs.1014.83 (+3.0 ATR). Acceleration Ratchet armed at +2.0 ATR (Rs.985.22): locks min +1.0 ATR and trails at 0.50 ATR."
    }
  ],
  "tier2_close_to_buy_radar": [],
  "tier3_conviction_radar": [
    {
      "symbol": "ULTRACEMCO",
      "tier": "TIER_3_CONVICTION_RADAR",
      "meta_prob": 0.4494,
      "entry_price": 12223.0,
      "atr14": 272.86,
      "status_note": "Near-miss setup, pruned to preserve expectancy."
    }
  ],
  "candidate_audit_log": [
    {
      "symbol": "SBIN",
      "status": "DISQUALIFIED",
      "close": 1116.0,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.12 < 0.35 (closed near dead low of day); Delivery ratio 0.47x < 1.10x hurdle; RSI3 0.0 collapsed below 35.0 support band.",
      "range_pos": 0.12,
      "delivery_ratio": 0.47,
      "rsi3": 0.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "ITC",
      "status": "DISQUALIFIED",
      "close": 299.0,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.13 < 0.35 (closed near dead low of day); Delivery ratio 0.91x < 1.08x hurdle; RSI3 0.0 collapsed below 35.0 support band.",
      "range_pos": 0.13,
      "delivery_ratio": 0.91,
      "rsi3": 0.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "PNB",
      "status": "DISQUALIFIED",
      "close": 145.7,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.13 < 0.35 (closed near dead low of day); Delivery ratio 0.56x < 1.08x hurdle; RSI3 12.6 collapsed below 35.0 support band.",
      "range_pos": 0.13,
      "delivery_ratio": 0.56,
      "rsi3": 12.6,
      "date": "2026-12-03"
    },
    {
      "symbol": "RELIANCE",
      "status": "DISQUALIFIED",
      "close": 1335.7,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.17 < 0.35 (closed near dead low of day); RSI3 0.0 collapsed below 35.0 support band.",
      "range_pos": 0.17,
      "delivery_ratio": 1.74,
      "rsi3": 0.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "HCLTECH",
      "status": "DISQUALIFIED",
      "close": 1378.5,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.21 < 0.35 (closed near dead low of day); Delivery ratio 0.62x < 1.10x hurdle; RSI3 0.0 collapsed below 35.0 support band.",
      "range_pos": 0.21,
      "delivery_ratio": 0.62,
      "rsi3": 0.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "TCS",
      "status": "DISQUALIFIED",
      "close": 2500.0,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.21 < 0.35 (closed near dead low of day); Delivery ratio 0.68x < 1.10x hurdle; RSI3 16.6 collapsed below 35.0 support band.",
      "range_pos": 0.21,
      "delivery_ratio": 0.68,
      "rsi3": 16.6,
      "date": "2026-12-03"
    },
    {
      "symbol": "AXISBANK",
      "status": "DISQUALIFIED",
      "close": 1407.5,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_WEAK_DELIVERY"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.23 < 0.35 (closed near dead low of day); Delivery ratio 0.62x < 1.10x hurdle.",
      "range_pos": 0.23,
      "delivery_ratio": 0.62,
      "rsi3": 87.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "ICICIBANK",
      "status": "DISQUALIFIED",
      "close": 1643.0,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.24 < 0.35 (closed near dead low of day); Delivery ratio 0.61x < 1.08x hurdle; RSI3 8.0 collapsed below 35.0 support band.",
      "range_pos": 0.24,
      "delivery_ratio": 0.61,
      "rsi3": 8.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "PERSISTENT",
      "status": "DISQUALIFIED",
      "close": 6148.0,
      "rejection_codes": [
        "REJECTED_FALLING_KNIFE",
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Range Pos 0.30 < 0.35 (closed near dead low of day); Delivery ratio 0.32x < 1.08x hurdle; RSI3 0.0 collapsed below 35.0 support band.",
      "range_pos": 0.3,
      "delivery_ratio": 0.32,
      "rsi3": 0.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "HDFCBANK",
      "status": "DISQUALIFIED",
      "close": 862.0,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.39x < 1.08x hurdle; RSI3 19.2 collapsed below 35.0 support band.",
      "range_pos": 0.38,
      "delivery_ratio": 0.39,
      "rsi3": 19.2,
      "date": "2026-12-03"
    },
    {
      "symbol": "COFORGE",
      "status": "DISQUALIFIED",
      "close": 2065.0,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.43x < 1.10x hurdle; RSI3 5.1 collapsed below 35.0 support band.",
      "range_pos": 0.41,
      "delivery_ratio": 0.43,
      "rsi3": 5.1,
      "date": "2026-12-03"
    },
    {
      "symbol": "ULTRACEMCO",
      "status": "DISQUALIFIED",
      "close": 12223.0,
      "rejection_codes": [
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: RSI3 0.0 collapsed below 35.0 support band.",
      "range_pos": 0.46,
      "delivery_ratio": 1.16,
      "rsi3": 0.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "KOTAKBANK",
      "status": "DISQUALIFIED",
      "close": 517.35,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.52x < 1.08x hurdle.",
      "range_pos": 0.54,
      "delivery_ratio": 0.52,
      "rsi3": 77.6,
      "date": "2026-12-03"
    },
    {
      "symbol": "HAL",
      "status": "DISQUALIFIED",
      "close": 5470.0,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.73x < 1.08x hurdle.",
      "range_pos": 0.55,
      "delivery_ratio": 0.73,
      "rsi3": 100.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "VBL",
      "status": "DISQUALIFIED",
      "close": 427.2,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN",
        "REJECTED_EMA50_DOWNTREND"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.78x < 1.10x hurdle; RSI3 10.2 collapsed below 35.0 support band; Close Rs.427.20 <= 50 EMA Rs.427.76.",
      "range_pos": 0.68,
      "delivery_ratio": 0.78,
      "rsi3": 10.2,
      "date": "2026-12-03"
    },
    {
      "symbol": "BANKBARODA",
      "status": "DISQUALIFIED",
      "close": 276.85,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.72x < 1.08x hurdle; RSI3 6.4 collapsed below 35.0 support band.",
      "range_pos": 0.73,
      "delivery_ratio": 0.72,
      "rsi3": 6.4,
      "date": "2026-12-03"
    },
    {
      "symbol": "TRENT",
      "status": "DISQUALIFIED",
      "close": 3445.0,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 1.00x < 1.08x hurdle.",
      "range_pos": 0.8,
      "delivery_ratio": 1.0,
      "rsi3": 96.6,
      "date": "2026-12-03"
    },
    {
      "symbol": "BHARTIARTL",
      "status": "DISQUALIFIED",
      "close": 2053.9,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 1.02x < 1.08x hurdle; RSI3 3.9 collapsed below 35.0 support band.",
      "range_pos": 0.88,
      "delivery_ratio": 1.02,
      "rsi3": 3.9,
      "date": "2026-12-03"
    },
    {
      "symbol": "ADANIPORTS",
      "status": "DISQUALIFIED",
      "close": 1921.9,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.55x < 1.08x hurdle.",
      "range_pos": 1.0,
      "delivery_ratio": 0.55,
      "rsi3": 100.0,
      "date": "2026-12-03"
    },
    {
      "symbol": "APOLLOHOSP",
      "status": "DISQUALIFIED",
      "close": 9384.0,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.53x < 1.10x hurdle.",
      "range_pos": 1.0,
      "delivery_ratio": 0.53,
      "rsi3": 99.3,
      "date": "2026-12-03"
    },
    {
      "symbol": "DLF",
      "status": "DISQUALIFIED",
      "close": 801.05,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY",
        "REJECTED_RSI3_BREAKDOWN"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.96x < 1.08x hurdle; RSI3 28.9 collapsed below 35.0 support band.",
      "range_pos": 1.0,
      "delivery_ratio": 0.96,
      "rsi3": 28.9,
      "date": "2026-12-03"
    },
    {
      "symbol": "HINDUNILVR",
      "status": "DISQUALIFIED",
      "close": 2167.4,
      "rejection_codes": [
        "REJECTED_WEAK_DELIVERY"
      ],
      "audit_note": "Avoided falling knife: Delivery ratio 0.99x < 1.08x hurdle.",
      "range_pos": 1.0,
      "delivery_ratio": 0.99,
      "rsi3": 64.4,
      "date": "2026-12-03"
    }
  ],
  "replay_summary": {
    "replayed_sessions_count": 1,
    "last_processed_date": "2026-12-03",
    "actions_logged": [
      "[2026-12-03] Expired ULTRACEMCO: EXECUTION_REJECTED (Capacity exhausted or insufficient cash)",
      "[2026-12-03] Expired PAYTM: EXECUTION_REJECTED (Capacity exhausted or insufficient cash)",
      "[2026-12-03] Actionable Sell: INDUSTOWER -> Sell at Open (Trigger: STOP_HIT at Rs.388.93)",
      "[2026-12-03] Actionable Sell: EICHERMOT -> Sell at Open (Trigger: TARGET +3.0 ATR at Rs.8,104.46)",
      "[2026-12-03] Actionable Sell: HAL -> Sell at Open (Trigger: TARGET +3.0 ATR at Rs.5,286.61)",
      "[2026-12-03] Actionable Sell: TATASTEEL -> Sell at Open (Trigger: STOP_HIT at Rs.175.84)"
    ]
  },
  "performance_scorecard": {
    "paper": {
      "summary": {
        "total_trades": 0,
        "wins": 0,
        "losses": 0,
        "win_rate_pct": 0.0,
        "total_net_pnl": 0.0,
        "total_return_pct": 0.0,
        "profit_factor": 1.0,
        "net_expectancy_atr": 0.0
      },
      "yearly": [],
      "monthly": []
    },
    "historical": {
      "summary": {
        "total_trades": 144,
        "wins": 93,
        "losses": 51,
        "win_rate_pct": 64.58,
        "total_net_pnl": 728726.82,
        "total_return_pct": 145.75,
        "profit_factor": 3.31,
        "net_expectancy_atr": 0.3092
      },
      "yearly": [
        {
          "year": "2022",
          "trades_count": 11,
          "wins": 8,
          "losses": 3,
          "win_rate_pct": 72.73,
          "net_pnl": 20693.14,
          "return_pct": 4.14,
          "net_expectancy_atr": 0.1396
        },
        {
          "year": "2023",
          "trades_count": 26,
          "wins": 19,
          "losses": 7,
          "win_rate_pct": 73.08,
          "net_pnl": 145290.62,
          "return_pct": 29.06,
          "net_expectancy_atr": 0.5475
        },
        {
          "year": "2024",
          "trades_count": 61,
          "wins": 41,
          "losses": 20,
          "win_rate_pct": 67.21,
          "net_pnl": 330201.75,
          "return_pct": 66.04,
          "net_expectancy_atr": 0.4293
        },
        {
          "year": "2025",
          "trades_count": 25,
          "wins": 12,
          "losses": 13,
          "win_rate_pct": 48.0,
          "net_pnl": 79669.82,
          "return_pct": 15.93,
          "net_expectancy_atr": -0.0145
        },
        {
          "year": "2026",
          "trades_count": 21,
          "wins": 13,
          "losses": 8,
          "win_rate_pct": 61.9,
          "net_pnl": 152871.49,
          "return_pct": 30.57,
          "net_expectancy_atr": 0.1398
        }
      ],
      "monthly": [
        {
          "month": "2022-01",
          "trades_count": 1,
          "wins": 1,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 5275.7,
          "return_pct": 1.06,
          "net_expectancy_atr": 0.925
        },
        {
          "month": "2022-02",
          "trades_count": 1,
          "wins": 0,
          "losses": 1,
          "win_rate_pct": 0.0,
          "net_pnl": -1654.0,
          "return_pct": -0.33,
          "net_expectancy_atr": -0.913
        },
        {
          "month": "2022-03",
          "trades_count": 1,
          "wins": 1,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 5973.5,
          "return_pct": 1.19,
          "net_expectancy_atr": 0.5179
        },
        {
          "month": "2022-04",
          "trades_count": 2,
          "wins": 2,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 1974.14,
          "return_pct": 0.39,
          "net_expectancy_atr": 0.2795
        },
        {
          "month": "2022-05",
          "trades_count": 1,
          "wins": 1,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 2184.82,
          "return_pct": 0.44,
          "net_expectancy_atr": 0.4171
        },
        {
          "month": "2022-09",
          "trades_count": 2,
          "wins": 1,
          "losses": 1,
          "win_rate_pct": 50.0,
          "net_pnl": 2555.81,
          "return_pct": 0.51,
          "net_expectancy_atr": 0.193
        },
        {
          "month": "2022-11",
          "trades_count": 2,
          "wins": 2,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 15272.69,
          "return_pct": 3.05,
          "net_expectancy_atr": 0.669
        },
        {
          "month": "2022-12",
          "trades_count": 1,
          "wins": 0,
          "losses": 1,
          "win_rate_pct": 0.0,
          "net_pnl": -10889.52,
          "return_pct": -2.18,
          "net_expectancy_atr": -1.6945
        },
        {
          "month": "2023-05",
          "trades_count": 4,
          "wins": 4,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 36159.88,
          "return_pct": 7.23,
          "net_expectancy_atr": 1.4406
        },
        {
          "month": "2023-06",
          "trades_count": 5,
          "wins": 2,
          "losses": 3,
          "win_rate_pct": 40.0,
          "net_pnl": 55.68,
          "return_pct": 0.01,
          "net_expectancy_atr": -0.2744
        },
        {
          "month": "2023-07",
          "trades_count": 3,
          "wins": 3,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 9402.89,
          "return_pct": 1.88,
          "net_expectancy_atr": 0.4162
        },
        {
          "month": "2023-08",
          "trades_count": 3,
          "wins": 2,
          "losses": 1,
          "win_rate_pct": 66.67,
          "net_pnl": 42870.18,
          "return_pct": 8.57,
          "net_expectancy_atr": 1.0432
        },
        {
          "month": "2023-09",
          "trades_count": 4,
          "wins": 3,
          "losses": 1,
          "win_rate_pct": 75.0,
          "net_pnl": 24841.52,
          "return_pct": 4.97,
          "net_expectancy_atr": 0.6387
        },
        {
          "month": "2023-10",
          "trades_count": 5,
          "wins": 3,
          "losses": 2,
          "win_rate_pct": 60.0,
          "net_pnl": -2928.09,
          "return_pct": -0.59,
          "net_expectancy_atr": -0.2084
        },
        {
          "month": "2023-12",
          "trades_count": 2,
          "wins": 2,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 34888.56,
          "return_pct": 6.98,
          "net_expectancy_atr": 1.9766
        },
        {
          "month": "2024-01",
          "trades_count": 6,
          "wins": 4,
          "losses": 2,
          "win_rate_pct": 66.67,
          "net_pnl": -3705.24,
          "return_pct": -0.74,
          "net_expectancy_atr": -0.1161
        },
        {
          "month": "2024-02",
          "trades_count": 5,
          "wins": 4,
          "losses": 1,
          "win_rate_pct": 80.0,
          "net_pnl": 26538.98,
          "return_pct": 5.31,
          "net_expectancy_atr": 0.3931
        },
        {
          "month": "2024-03",
          "trades_count": 5,
          "wins": 4,
          "losses": 1,
          "win_rate_pct": 80.0,
          "net_pnl": 32959.11,
          "return_pct": 6.59,
          "net_expectancy_atr": 0.7122
        },
        {
          "month": "2024-04",
          "trades_count": 3,
          "wins": 3,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 33876.94,
          "return_pct": 6.78,
          "net_expectancy_atr": 0.9627
        },
        {
          "month": "2024-05",
          "trades_count": 7,
          "wins": 5,
          "losses": 2,
          "win_rate_pct": 71.43,
          "net_pnl": 53702.09,
          "return_pct": 10.74,
          "net_expectancy_atr": 0.8435
        },
        {
          "month": "2024-06",
          "trades_count": 6,
          "wins": 6,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 110689.27,
          "return_pct": 22.14,
          "net_expectancy_atr": 1.2619
        },
        {
          "month": "2024-07",
          "trades_count": 8,
          "wins": 3,
          "losses": 5,
          "win_rate_pct": 37.5,
          "net_pnl": 628.22,
          "return_pct": 0.13,
          "net_expectancy_atr": -0.0386
        },
        {
          "month": "2024-08",
          "trades_count": 4,
          "wins": 3,
          "losses": 1,
          "win_rate_pct": 75.0,
          "net_pnl": 68371.96,
          "return_pct": 13.67,
          "net_expectancy_atr": 1.3075
        },
        {
          "month": "2024-09",
          "trades_count": 5,
          "wins": 3,
          "losses": 2,
          "win_rate_pct": 60.0,
          "net_pnl": 14788.57,
          "return_pct": 2.96,
          "net_expectancy_atr": 0.1552
        },
        {
          "month": "2024-10",
          "trades_count": 7,
          "wins": 4,
          "losses": 3,
          "win_rate_pct": 57.14,
          "net_pnl": 10874.03,
          "return_pct": 2.17,
          "net_expectancy_atr": 0.119
        },
        {
          "month": "2024-11",
          "trades_count": 3,
          "wins": 2,
          "losses": 1,
          "win_rate_pct": 66.67,
          "net_pnl": 10684.05,
          "return_pct": 2.14,
          "net_expectancy_atr": 0.2638
        },
        {
          "month": "2024-12",
          "trades_count": 2,
          "wins": 0,
          "losses": 2,
          "win_rate_pct": 0.0,
          "net_pnl": -29206.23,
          "return_pct": -5.84,
          "net_expectancy_atr": -1.1636
        },
        {
          "month": "2025-01",
          "trades_count": 1,
          "wins": 0,
          "losses": 1,
          "win_rate_pct": 0.0,
          "net_pnl": -15905.0,
          "return_pct": -3.18,
          "net_expectancy_atr": -1.1434
        },
        {
          "month": "2025-05",
          "trades_count": 4,
          "wins": 1,
          "losses": 3,
          "win_rate_pct": 25.0,
          "net_pnl": -32192.93,
          "return_pct": -6.44,
          "net_expectancy_atr": -0.5929
        },
        {
          "month": "2025-06",
          "trades_count": 4,
          "wins": 4,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 24939.11,
          "return_pct": 4.99,
          "net_expectancy_atr": 0.763
        },
        {
          "month": "2025-07",
          "trades_count": 1,
          "wins": 0,
          "losses": 1,
          "win_rate_pct": 0.0,
          "net_pnl": -14773.14,
          "return_pct": -2.95,
          "net_expectancy_atr": -1.2773
        },
        {
          "month": "2025-08",
          "trades_count": 1,
          "wins": 1,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 16034.31,
          "return_pct": 3.21,
          "net_expectancy_atr": 1.0014
        },
        {
          "month": "2025-10",
          "trades_count": 2,
          "wins": 1,
          "losses": 1,
          "win_rate_pct": 50.0,
          "net_pnl": -4269.23,
          "return_pct": -0.85,
          "net_expectancy_atr": -0.2547
        },
        {
          "month": "2025-11",
          "trades_count": 5,
          "wins": 3,
          "losses": 2,
          "win_rate_pct": 60.0,
          "net_pnl": 134160.36,
          "return_pct": 26.83,
          "net_expectancy_atr": 0.5762
        },
        {
          "month": "2025-12",
          "trades_count": 7,
          "wins": 2,
          "losses": 5,
          "win_rate_pct": 28.57,
          "net_pnl": -28323.66,
          "return_pct": -5.66,
          "net_expectancy_atr": -0.2851
        },
        {
          "month": "2026-01",
          "trades_count": 2,
          "wins": 2,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 41884.7,
          "return_pct": 8.38,
          "net_expectancy_atr": 1.2438
        },
        {
          "month": "2026-02",
          "trades_count": 1,
          "wins": 0,
          "losses": 1,
          "win_rate_pct": 0.0,
          "net_pnl": -1877.53,
          "return_pct": -0.38,
          "net_expectancy_atr": -0.2792
        },
        {
          "month": "2026-05",
          "trades_count": 1,
          "wins": 1,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 15422.38,
          "return_pct": 3.08,
          "net_expectancy_atr": 0.6177
        },
        {
          "month": "2026-06",
          "trades_count": 2,
          "wins": 1,
          "losses": 1,
          "win_rate_pct": 50.0,
          "net_pnl": 3842.97,
          "return_pct": 0.77,
          "net_expectancy_atr": 0.1521
        },
        {
          "month": "2026-07",
          "trades_count": 3,
          "wins": 3,
          "losses": 0,
          "win_rate_pct": 100.0,
          "net_pnl": 108057.42,
          "return_pct": 21.61,
          "net_expectancy_atr": 1.3708
        },
        {
          "month": "2026-08",
          "trades_count": 4,
          "wins": 3,
          "losses": 1,
          "win_rate_pct": 75.0,
          "net_pnl": 2378.65,
          "return_pct": 0.48,
          "net_expectancy_atr": 0.0242
        },
        {
          "month": "2026-09",
          "trades_count": 8,
          "wins": 3,
          "losses": 5,
          "win_rate_pct": 37.5,
          "net_pnl": -16837.1,
          "return_pct": -3.37,
          "net_expectancy_atr": -0.5505
        }
      ]
    }
  },
  "pending_orders": [
    {
      "symbol": "INDUSINDBK",
      "scan_date": "2026-12-03",
      "target_open_date": "NEXT_SESSION",
      "shares": 166,
      "entry_price": 926.0,
      "atr14": 29.610714285714298,
      "opening_floor": 916.0,
      "opening_ceiling": 943.77,
      "initial_stop": 896.39,
      "target_price": 1014.83,
      "sleeve": "sleeve_a_swing"
    }
  ],
  "conviction_radar_near_misses": [
    {
      "symbol": "ULTRACEMCO",
      "tier": "TIER_3_CONVICTION_RADAR",
      "meta_prob": 0.4494,
      "entry_price": 12223.0,
      "atr14": 272.86,
      "status_note": "Near-miss setup, pruned to preserve expectancy."
    }
  ],
  "coiling_watchlist": [],
  "actionable_sells": [
    {
      "symbol": "INDUSTOWER",
      "reason": "STOP_HIT",
      "exit_price": 388.93,
      "shares": 716,
      "holding_days": 16,
      "target_action": "Sell at Open (Trigger: STOP_HIT at Rs.388.93)"
    },
    {
      "symbol": "EICHERMOT",
      "reason": "TARGET_REACHED",
      "exit_price": 8104.46,
      "shares": 19,
      "holding_days": 14,
      "target_action": "Sell at Open (Trigger: TARGET +3.0 ATR at Rs.8,104.46)"
    },
    {
      "symbol": "HAL",
      "reason": "TARGET_REACHED",
      "exit_price": 5286.61,
      "shares": 16,
      "holding_days": 14,
      "target_action": "Sell at Open (Trigger: TARGET +3.0 ATR at Rs.5,286.61)"
    },
    {
      "symbol": "TATASTEEL",
      "reason": "STOP_HIT",
      "exit_price": 175.84,
      "shares": 4,
      "holding_days": 11,
      "target_action": "Sell at Open (Trigger: STOP_HIT at Rs.175.84)"
    }
  ],
  "dormant_count": 61
};
