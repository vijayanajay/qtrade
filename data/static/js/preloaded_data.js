// Auto-generated Static Contract for Zero-Server Local File Preview
// Generated for Baseline 7.4 Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine
window.PRELOADED_EXPERIMENTS = {
  "baseline": {
    "calmar_ratio": 2.3,
    "max_drawdown_pct": 8.43,
    "max_drawdown_rupees": 86556.09,
    "net_expectancy_atr": 0.3092,
    "cagr_pct": 19.34,
    "profit_factor": 3.31,
    "historical_positive_frequency": 66.67,
    "average_duration_days": 3.8,
    "annualized_sharpe": 1.81,
    "deflated_sharpe_ratio": 1.0,
    "sample_trade_count": 144,
    "oos_profitable_years": 4
  },
  "walk_forward_baseline": {
    "calmar_ratio": 1.35,
    "max_drawdown_pct": 10.43,
    "max_drawdown_rupees": 69283.07,
    "net_expectancy_atr": 0.2295,
    "cagr_pct": 14.07,
    "profit_factor": 2.06,
    "historical_positive_frequency": 59.18,
    "average_duration_days": 3.6,
    "annualized_sharpe": 1.21,
    "deflated_sharpe_ratio": 1.0,
    "sample_trade_count": 98,
    "oos_profitable_years": 2
  },
  "alpha_decay": {
    "early_expectancy_atr": 0.415,
    "recent_expectancy_atr": 0.0111,
    "delta_expectancy_atr": -0.4039,
    "decay_ratio": 0.03,
    "early_profit_factor": 2.09,
    "recent_profit_factor": 2.03,
    "early_trade_count": 53,
    "recent_trade_count": 45,
    "annual_breakdown": {
      "2024": {
        "sample_trade_count": 47,
        "net_expectancy_atr": 0.5016,
        "profit_factor": 2.51,
        "historical_positive_frequency": 65.96,
        "net_pnl_rupees": 154576.45
      },
      "2025": {
        "sample_trade_count": 23,
        "net_expectancy_atr": -0.0324,
        "profit_factor": 1.8,
        "historical_positive_frequency": 43.48,
        "net_pnl_rupees": 49279.44
      },
      "2026": {
        "sample_trade_count": 23,
        "net_expectancy_atr": 0.0044,
        "profit_factor": 2.04,
        "historical_positive_frequency": 60.87,
        "net_pnl_rupees": 51688.98
      }
    },
    "is_decay_acceptable": false,
    "decay_status": "DECAY_DETECTED",
    "decay_reason": "Decay Ratio 0.03 < 0.60 (Severe Alpha Decay)"
  },
  "timestamp": "now",
  "architecture": "Baseline 7.4: Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine"
};
window.PRELOADED_TRADES = {
  "total_count": 144,
  "total_trades": 144,
  "trades": [
    {
      "trade_id": 0,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-01-07",
      "exit_date": "2022-01-11",
      "shares": 174,
      "buy_raw_price": 1815.45,
      "buy_fill_price": 1817.27,
      "low_t0": 1800.0,
      "highest_high": 1870.0,
      "sell_fill_price": 1851.66,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.36307624601147026,
      "entry_oi_change_pct": 7.387694690308858,
      "rs_sector_63d": 0.0,
      "atr14": 32.77857142857143,
      "gross_gain": 5984.65,
      "gross_loss": 0.0,
      "net_pnl": 5275.7,
      "net_pnl_in_atr": 0.925,
      "total_statutory_charges": 708.95
    },
    {
      "trade_id": 1,
      "symbol": "NTPC",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2022-02-16",
      "exit_date": "2022-02-18",
      "shares": 471,
      "buy_raw_price": 134.9,
      "buy_fill_price": 135.03,
      "low_t0": 130.65,
      "highest_high": 136.7,
      "sell_fill_price": 131.82,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": -2.500322206469906,
      "rs_sector_63d": -10.76114103383585,
      "atr14": 3.846428571428569,
      "gross_gain": 0.0,
      "gross_loss": 1514.22,
      "net_pnl": -1654.0,
      "net_pnl_in_atr": -0.913,
      "total_statutory_charges": 139.78
    },
    {
      "trade_id": 2,
      "symbol": "NATIONALUM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-03-21",
      "exit_date": "2022-03-28",
      "shares": 1871,
      "buy_raw_price": 119.0,
      "buy_fill_price": 119.12,
      "low_t0": 112.5,
      "highest_high": 127.45,
      "sell_fill_price": 122.58,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": -1.2634357910616631,
      "rs_sector_63d": 8.494072960690179,
      "atr14": 6.164285714285717,
      "gross_gain": 6475.53,
      "gross_loss": 0.0,
      "net_pnl": 5973.5,
      "net_pnl_in_atr": 0.5179,
      "total_statutory_charges": 502.03
    },
    {
      "trade_id": 3,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-04",
      "exit_date": "2022-04-11",
      "shares": 394,
      "buy_raw_price": 572.0,
      "buy_fill_price": 572.57,
      "low_t0": 561.45,
      "highest_high": 590.95,
      "sell_fill_price": 575.77,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4119193689738657,
      "entry_oi_change_pct": 4.097205916881897,
      "rs_sector_63d": 12.609258501711713,
      "atr14": 19.796428571428546,
      "gross_gain": 1260.01,
      "gross_loss": 0.0,
      "net_pnl": 757.33,
      "net_pnl_in_atr": 0.0971,
      "total_statutory_charges": 502.68
    },
    {
      "trade_id": 4,
      "symbol": "ITC",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2022-04-26",
      "exit_date": "2022-04-28",
      "shares": 357,
      "buy_raw_price": 256.6,
      "buy_fill_price": 256.86,
      "low_t0": 252.5,
      "highest_high": 263.7,
      "sell_fill_price": 260.84,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2350636630744931,
      "entry_oi_change_pct": -15.685546479443731,
      "rs_sector_63d": 8.085700557204817,
      "atr14": 7.3785714285714255,
      "gross_gain": 1422.07,
      "gross_loss": 0.0,
      "net_pnl": 1216.81,
      "net_pnl_in_atr": 0.4619,
      "total_statutory_charges": 205.26
    },
    {
      "trade_id": 5,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-27",
      "exit_date": "2022-05-02",
      "shares": 256,
      "buy_raw_price": 910.05,
      "buy_fill_price": 910.96,
      "low_t0": 904.05,
      "highest_high": 967.05,
      "sell_fill_price": 921.53,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.09258754969761814,
      "entry_oi_change_pct": -51.01464713715047,
      "rs_sector_63d": 6.202026604094386,
      "atr14": 20.460714285714282,
      "gross_gain": 2705.91,
      "gross_loss": 0.0,
      "net_pnl": 2184.82,
      "net_pnl_in_atr": 0.4171,
      "total_statutory_charges": 521.09
    },
    {
      "trade_id": 6,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 1449,
      "buy_raw_price": 224.0,
      "buy_fill_price": 224.22,
      "low_t0": 221.7,
      "highest_high": 228.0,
      "sell_fill_price": 226.57,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6490599820919866,
      "entry_oi_change_pct": 7.380801017164654,
      "rs_sector_63d": -9.686367560902081,
      "atr14": 4.417857142857138,
      "gross_gain": 3399.35,
      "gross_loss": 0.0,
      "net_pnl": 2673.75,
      "net_pnl_in_atr": 0.4177,
      "total_statutory_charges": 725.6
    },
    {
      "trade_id": 7,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 196,
      "buy_raw_price": 887.0,
      "buy_fill_price": 887.89,
      "low_t0": 864.45,
      "highest_high": 901.9,
      "sell_fill_price": 889.26,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2656567940309028,
      "entry_oi_change_pct": -1.1682457915555147,
      "rs_sector_63d": -8.538449734161736,
      "atr14": 18.989285714285717,
      "gross_gain": 269.11,
      "gross_loss": 0.0,
      "net_pnl": -117.94,
      "net_pnl_in_atr": -0.0317,
      "total_statutory_charges": 387.05
    },
    {
      "trade_id": 8,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-11-02",
      "exit_date": "2022-11-10",
      "shares": 5117,
      "buy_raw_price": 63.75,
      "buy_fill_price": 63.81,
      "low_t0": 62.7,
      "highest_high": 67.5,
      "sell_fill_price": 65.43,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 7.6083757650478,
      "atr14": 2.2250000000000036,
      "gross_gain": 8270.35,
      "gross_loss": 0.0,
      "net_pnl": 7536.08,
      "net_pnl_in_atr": 0.6619,
      "total_statutory_charges": 734.27
    },
    {
      "trade_id": 9,
      "symbol": "AXISBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-11-14",
      "exit_date": "2022-11-21",
      "shares": 486,
      "buy_raw_price": 850.5,
      "buy_fill_price": 851.35,
      "low_t0": 844.15,
      "highest_high": 870.95,
      "sell_fill_price": 869.18,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6524039026676185,
      "entry_oi_change_pct": 2.345051186960094,
      "rs_sector_63d": -4.332392052226329,
      "atr14": 23.55000000000001,
      "gross_gain": 8665.14,
      "gross_loss": 0.0,
      "net_pnl": 7736.61,
      "net_pnl_in_atr": 0.676,
      "total_statutory_charges": 928.53
    },
    {
      "trade_id": 10,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-12-01",
      "exit_date": "2022-12-02",
      "shares": 46,
      "buy_raw_price": 9019.05,
      "buy_fill_price": 9028.07,
      "low_t0": 8870.0,
      "highest_high": 9028.07,
      "sell_fill_price": 8811.18,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": true,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6580010363097843,
      "entry_oi_change_pct": -0.24270208319288072,
      "rs_sector_63d": 1.489111733181671,
      "atr14": 139.7035714285716,
      "gross_gain": 0.0,
      "gross_loss": 9976.9,
      "net_pnl": -10889.52,
      "net_pnl_in_atr": -1.6945,
      "total_statutory_charges": 912.62
    },
    {
      "trade_id": 11,
      "symbol": "BANKBARODA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 2292,
      "buy_raw_price": 179.4,
      "buy_fill_price": 179.58,
      "low_t0": 172.8,
      "highest_high": 190.0,
      "sell_fill_price": 186.13,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.42028579433779617,
      "entry_oi_change_pct": 2.646274907983247,
      "rs_sector_63d": 9.177761405934906,
      "atr14": 4.360714285714287,
      "gross_gain": 15013.98,
      "gross_loss": 0.0,
      "net_pnl": 14083.67,
      "net_pnl_in_atr": 1.4091,
      "total_statutory_charges": 930.31
    },
    {
      "trade_id": 12,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 360,
      "buy_raw_price": 302.0,
      "buy_fill_price": 302.3,
      "low_t0": 293.0,
      "highest_high": 310.95,
      "sell_fill_price": 303.51,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5485372340407221,
      "entry_oi_change_pct": -7.6006124234470684,
      "rs_sector_63d": -1.1544121959827818,
      "atr14": 8.035714285714281,
      "gross_gain": 434.88,
      "gross_loss": 0.0,
      "net_pnl": 192.56,
      "net_pnl_in_atr": 0.0666,
      "total_statutory_charges": 242.32
    },
    {
      "trade_id": 13,
      "symbol": "ITC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-22",
      "exit_date": "2023-05-29",
      "shares": 870,
      "buy_raw_price": 421.95,
      "buy_fill_price": 422.37,
      "low_t0": 411.35,
      "highest_high": 451.8,
      "sell_fill_price": 444.9,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.26199833273725043,
      "entry_oi_change_pct": -7.2445437966939235,
      "rs_sector_63d": -0.5265164786304268,
      "atr14": 7.657142857142844,
      "gross_gain": 19599.4,
      "gross_loss": 0.0,
      "net_pnl": 18762.42,
      "net_pnl_in_atr": 2.8165,
      "total_statutory_charges": 836.98
    },
    {
      "trade_id": 14,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-26",
      "exit_date": "2023-05-30",
      "shares": 68,
      "buy_raw_price": 2458.0,
      "buy_fill_price": 2460.46,
      "low_t0": 2416.05,
      "highest_high": 2537.7,
      "sell_fill_price": 2511.88,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0717227812045035,
      "entry_oi_change_pct": -92.67166499039956,
      "rs_sector_63d": -6.48194657287516,
      "atr14": 31.221428571428564,
      "gross_gain": 3496.7,
      "gross_loss": 0.0,
      "net_pnl": 3121.23,
      "net_pnl_in_atr": 1.4702,
      "total_statutory_charges": 375.47
    },
    {
      "trade_id": 15,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-02",
      "exit_date": "2023-06-07",
      "shares": 662,
      "buy_raw_price": 175.9,
      "buy_fill_price": 176.08,
      "low_t0": 171.85,
      "highest_high": 178.0,
      "sell_fill_price": 177.17,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4013761467866829,
      "entry_oi_change_pct": -2.4090541632983022,
      "rs_sector_63d": -36.88596666772913,
      "atr14": 2.9392857142857167,
      "gross_gain": 724.29,
      "gross_loss": 0.0,
      "net_pnl": 464.49,
      "net_pnl_in_atr": 0.2387,
      "total_statutory_charges": 259.8
    },
    {
      "trade_id": 16,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-01",
      "exit_date": "2023-06-08",
      "shares": 1888,
      "buy_raw_price": 232.95,
      "buy_fill_price": 233.18,
      "low_t0": 230.0,
      "highest_high": 245.45,
      "sell_fill_price": 241.41,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.3634808638000255,
      "entry_oi_change_pct": 1.2461576804851708,
      "rs_sector_63d": -24.52275632845091,
      "atr14": 4.70357142857143,
      "gross_gain": 15532.67,
      "gross_loss": 0.0,
      "net_pnl": 14538.14,
      "net_pnl_in_atr": 1.6371,
      "total_statutory_charges": 994.53
    },
    {
      "trade_id": 17,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2023-06-19",
      "exit_date": "2023-06-20",
      "shares": 45,
      "buy_raw_price": 2820.0,
      "buy_fill_price": 2822.82,
      "low_t0": 2805.0,
      "highest_high": 2827.7,
      "sell_fill_price": 2762.71,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.3513356049503471,
      "entry_oi_change_pct": -0.21365446246479555,
      "rs_sector_63d": -2.483473462934171,
      "atr14": 71.6821428571429,
      "gross_gain": 0.0,
      "gross_loss": 2704.95,
      "net_pnl": -2984.46,
      "net_pnl_in_atr": -0.9252,
      "total_statutory_charges": 279.51
    },
    {
      "trade_id": 18,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-21",
      "exit_date": "2023-06-23",
      "shares": 47,
      "buy_raw_price": 9502.0,
      "buy_fill_price": 9511.5,
      "low_t0": 9420.0,
      "highest_high": 9537.0,
      "sell_fill_price": 9359.75,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.47091792121863646,
      "entry_oi_change_pct": 2.1052631578947367,
      "rs_sector_63d": -9.269523325454546,
      "atr14": 142.3821428571425,
      "gross_gain": 0.0,
      "gross_loss": 7132.34,
      "net_pnl": -8118.48,
      "net_pnl_in_atr": -1.2132,
      "total_statutory_charges": 986.14
    },
    {
      "trade_id": 19,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-23",
      "exit_date": "2023-06-23",
      "shares": 50,
      "buy_raw_price": 2392.3,
      "buy_fill_price": 2394.69,
      "low_t0": 2360.0,
      "highest_high": 2394.69,
      "sell_fill_price": 2323.06,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.177286474084815,
      "entry_oi_change_pct": -2.410847647498133,
      "rs_sector_63d": 15.740675533165266,
      "atr14": 69.30714285714284,
      "gross_gain": 0.0,
      "gross_loss": 3581.61,
      "net_pnl": -3844.01,
      "net_pnl_in_atr": -1.1093,
      "total_statutory_charges": 262.4
    },
    {
      "trade_id": 20,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-07",
      "exit_date": "2023-07-14",
      "shares": 103,
      "buy_raw_price": 4270.0,
      "buy_fill_price": 4274.27,
      "low_t0": 4176.2,
      "highest_high": 4430.0,
      "sell_fill_price": 4315.43,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.49286518963563336,
      "entry_oi_change_pct": -4.594041391858085,
      "rs_sector_63d": 17.282423800675314,
      "atr14": 145.68571428571425,
      "gross_gain": 4239.48,
      "gross_loss": 0.0,
      "net_pnl": 3256.65,
      "net_pnl_in_atr": 0.217,
      "total_statutory_charges": 982.83
    },
    {
      "trade_id": 21,
      "symbol": "HINDUNILVR",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-13",
      "exit_date": "2023-07-20",
      "shares": 43,
      "buy_raw_price": 2684.95,
      "buy_fill_price": 2687.63,
      "low_t0": 2642.5,
      "highest_high": 2716.3,
      "sell_fill_price": 2700.55,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.11781646812405934,
      "entry_oi_change_pct": -2.6803441429516877,
      "rs_sector_63d": 10.696522363909652,
      "atr14": 45.97857142857145,
      "gross_gain": 555.35,
      "gross_loss": 0.0,
      "net_pnl": 297.93,
      "net_pnl_in_atr": 0.1507,
      "total_statutory_charges": 257.42
    },
    {
      "trade_id": 22,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-17",
      "exit_date": "2023-07-20",
      "shares": 1696,
      "buy_raw_price": 188.45,
      "buy_fill_price": 188.64,
      "low_t0": 184.75,
      "highest_high": 196.6,
      "sell_fill_price": 192.51,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.133368898372188,
      "entry_oi_change_pct": -1.6843166918809886,
      "rs_sector_63d": -2.7188467324187915,
      "atr14": 3.9142857142857133,
      "gross_gain": 6566.15,
      "gross_loss": 0.0,
      "net_pnl": 5848.31,
      "net_pnl_in_atr": 0.881,
      "total_statutory_charges": 717.84
    },
    {
      "trade_id": 23,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-31",
      "exit_date": "2023-08-03",
      "shares": 98,
      "buy_raw_price": 4020.0,
      "buy_fill_price": 4024.02,
      "low_t0": 4000.05,
      "highest_high": 4485.0,
      "sell_fill_price": 4115.88,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6730485283982967,
      "entry_oi_change_pct": 5.926946933149552,
      "rs_sector_63d": 5.8852071396885535,
      "atr14": 116.57857142857142,
      "gross_gain": 9002.28,
      "gross_loss": 0.0,
      "net_pnl": 8116.52,
      "net_pnl_in_atr": 0.7104,
      "total_statutory_charges": 885.76
    },
    {
      "trade_id": 24,
      "symbol": "DLF",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2023-08-03",
      "exit_date": "2023-08-07",
      "shares": 262,
      "buy_raw_price": 493.5,
      "buy_fill_price": 493.99,
      "low_t0": 482.25,
      "highest_high": 496.5,
      "sell_fill_price": 488.66,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.648298217178587,
      "entry_oi_change_pct": -0.31504439261895995,
      "rs_sector_63d": 0.0,
      "atr14": 13.97142857142856,
      "gross_gain": 0.0,
      "gross_loss": 1397.38,
      "net_pnl": -1683.58,
      "net_pnl_in_atr": -0.4599,
      "total_statutory_charges": 286.2
    },
    {
      "trade_id": 25,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-16",
      "exit_date": "2023-08-18",
      "shares": 184,
      "buy_raw_price": 2450.0,
      "buy_fill_price": 2452.45,
      "low_t0": 2400.05,
      "highest_high": 2665.95,
      "sell_fill_price": 2656.14,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.07532573289898843,
      "entry_oi_change_pct": -2.883729947172006,
      "rs_sector_63d": 12.847964095712388,
      "atr14": 68.78214285714287,
      "gross_gain": 37478.96,
      "gross_loss": 0.0,
      "net_pnl": 36437.24,
      "net_pnl_in_atr": 2.8791,
      "total_statutory_charges": 1041.72
    },
    {
      "trade_id": 26,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-01",
      "exit_date": "2023-09-07",
      "shares": 426,
      "buy_raw_price": 1112.0,
      "buy_fill_price": 1113.11,
      "low_t0": 1101.7,
      "highest_high": 1149.0,
      "sell_fill_price": 1138.42,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.11694854264112857,
      "entry_oi_change_pct": -77.2355469291557,
      "rs_sector_63d": 6.273705288234199,
      "atr14": 18.889285714285702,
      "gross_gain": 10781.21,
      "gross_loss": 0.0,
      "net_pnl": 9716.18,
      "net_pnl_in_atr": 1.2075,
      "total_statutory_charges": 1065.03
    },
    {
      "trade_id": 27,
      "symbol": "ADANIPORTS",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-04",
      "exit_date": "2023-09-07",
      "shares": 167,
      "buy_raw_price": 807.55,
      "buy_fill_price": 808.36,
      "low_t0": 779.65,
      "highest_high": 812.95,
      "sell_fill_price": 809.09,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6691682301430057,
      "entry_oi_change_pct": 2.2433097752719764,
      "rs_sector_63d": -0.18881409801572602,
      "atr14": 28.339285714285705,
      "gross_gain": 122.32,
      "gross_loss": 0.0,
      "net_pnl": -177.82,
      "net_pnl_in_atr": -0.0376,
      "total_statutory_charges": 300.14
    },
    {
      "trade_id": 28,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-14",
      "exit_date": "2023-09-21",
      "shares": 96,
      "buy_raw_price": 5067.95,
      "buy_fill_price": 5073.02,
      "low_t0": 4849.45,
      "highest_high": 5358.55,
      "sell_fill_price": 5234.6,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2765991196414712,
      "entry_oi_change_pct": 7.459867799811143,
      "rs_sector_63d": 17.7116605477948,
      "atr14": 120.31785714285726,
      "gross_gain": 15511.88,
      "gross_loss": 0.0,
      "net_pnl": 14413.45,
      "net_pnl_in_atr": 1.2479,
      "total_statutory_charges": 1098.43
    },
    {
      "trade_id": 29,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-27",
      "exit_date": "2023-09-28",
      "shares": 444,
      "buy_raw_price": 1126.15,
      "buy_fill_price": 1127.28,
      "low_t0": 1118.5,
      "highest_high": 1152.0,
      "sell_fill_price": 1131.79,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.12879157969523097,
      "entry_oi_change_pct": -15.351314207180897,
      "rs_sector_63d": 6.411948755626818,
      "atr14": 14.614285714285709,
      "gross_gain": 2004.15,
      "gross_loss": 0.0,
      "net_pnl": 889.71,
      "net_pnl_in_atr": 0.1371,
      "total_statutory_charges": 1114.44
    },
    {
      "trade_id": 30,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2023-10-05",
      "exit_date": "2023-10-09",
      "shares": 19,
      "buy_raw_price": 5729.0,
      "buy_fill_price": 5734.73,
      "low_t0": 5630.0,
      "highest_high": 5799.0,
      "sell_fill_price": 5617.02,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4409194311962962,
      "entry_oi_change_pct": 11.79935737236701,
      "rs_sector_63d": 9.575250579928909,
      "atr14": 140.1071428571428,
      "gross_gain": 0.0,
      "gross_loss": 2236.47,
      "net_pnl": -2476.31,
      "net_pnl_in_atr": -0.9302,
      "total_statutory_charges": 239.84
    },
    {
      "trade_id": 31,
      "symbol": "ADANIPORTS",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-16",
      "exit_date": "2023-10-18",
      "shares": 423,
      "buy_raw_price": 818.5,
      "buy_fill_price": 819.32,
      "low_t0": 805.85,
      "highest_high": 819.32,
      "sell_fill_price": 800.34,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.3379416282637936,
      "entry_oi_change_pct": 1.1889317928603043,
      "rs_sector_63d": 2.1830472181308362,
      "atr14": 18.18214285714286,
      "gross_gain": 0.0,
      "gross_loss": 8027.91,
      "net_pnl": -8789.85,
      "net_pnl_in_atr": -1.1429,
      "total_statutory_charges": 761.94
    },
    {
      "trade_id": 32,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-19",
      "exit_date": "2023-10-23",
      "shares": 68,
      "buy_raw_price": 5750.0,
      "buy_fill_price": 5755.75,
      "low_t0": 5625.75,
      "highest_high": 5948.95,
      "sell_fill_price": 5778.75,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.03586580938634165,
      "entry_oi_change_pct": -4.3617151984273255,
      "rs_sector_63d": 12.382566775422484,
      "atr14": 143.24642857142857,
      "gross_gain": 1564.0,
      "gross_loss": 0.0,
      "net_pnl": 692.53,
      "net_pnl_in_atr": 0.0711,
      "total_statutory_charges": 871.47
    },
    {
      "trade_id": 33,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-26",
      "exit_date": "2023-10-30",
      "shares": 1706,
      "buy_raw_price": 230.85,
      "buy_fill_price": 231.08,
      "low_t0": 228.35,
      "highest_high": 238.45,
      "sell_fill_price": 235.87,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.06464124111155323,
      "entry_oi_change_pct": -24.851518184851518,
      "rs_sector_63d": 12.865105151602533,
      "atr14": 4.689285714285715,
      "gross_gain": 8170.29,
      "gross_loss": 0.0,
      "net_pnl": 7285.68,
      "net_pnl_in_atr": 0.9107,
      "total_statutory_charges": 884.61
    },
    {
      "trade_id": 34,
      "symbol": "RECLTD",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-27",
      "exit_date": "2023-10-30",
      "shares": 753,
      "buy_raw_price": 267.0,
      "buy_fill_price": 267.27,
      "low_t0": 259.45,
      "highest_high": 279.55,
      "sell_fill_price": 268.34,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.05644402634032467,
      "entry_oi_change_pct": -60.048426150121074,
      "rs_sector_63d": 45.57872701318205,
      "atr14": 9.657142857142848,
      "gross_gain": 807.97,
      "gross_loss": 0.0,
      "net_pnl": 359.86,
      "net_pnl_in_atr": 0.0495,
      "total_statutory_charges": 448.11
    },
    {
      "trade_id": 35,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-14",
      "exit_date": "2023-12-15",
      "shares": 248,
      "buy_raw_price": 2006.0,
      "buy_fill_price": 2008.01,
      "low_t0": 1976.05,
      "highest_high": 2130.0,
      "sell_fill_price": 2104.54,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.7041547636943274,
      "entry_oi_change_pct": 2.6428212430892946,
      "rs_sector_63d": -10.969386534146327,
      "atr14": 46.696428571428605,
      "gross_gain": 23940.43,
      "gross_loss": 0.0,
      "net_pnl": 22808.87,
      "net_pnl_in_atr": 1.9696,
      "total_statutory_charges": 1131.56
    },
    {
      "trade_id": 36,
      "symbol": "M&M",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-22",
      "exit_date": "2023-12-29",
      "shares": 147,
      "buy_raw_price": 1630.0,
      "buy_fill_price": 1631.63,
      "low_t0": 1620.4,
      "highest_high": 1758.0,
      "sell_fill_price": 1717.52,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.37029103038813105,
      "entry_oi_change_pct": -4.133067348486977,
      "rs_sector_63d": -11.288681526542351,
      "atr14": 41.42857142857143,
      "gross_gain": 12625.83,
      "gross_loss": 0.0,
      "net_pnl": 12079.69,
      "net_pnl_in_atr": 1.9835,
      "total_statutory_charges": 546.14
    },
    {
      "trade_id": 37,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-22",
      "exit_date": "2024-01-01",
      "shares": 203,
      "buy_raw_price": 2029.9,
      "buy_fill_price": 2031.93,
      "low_t0": 1972.0,
      "highest_high": 2076.8,
      "sell_fill_price": 2046.8,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4412821974859647,
      "entry_oi_change_pct": -1.5608064166486018,
      "rs_sector_63d": -8.3620281644406,
      "atr14": 64.98928571428573,
      "gross_gain": 3018.63,
      "gross_loss": 0.0,
      "net_pnl": 2098.78,
      "net_pnl_in_atr": 0.1591,
      "total_statutory_charges": 919.85
    },
    {
      "trade_id": 38,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-05",
      "exit_date": "2024-01-12",
      "shares": 336,
      "buy_raw_price": 1254.9,
      "buy_fill_price": 1256.15,
      "low_t0": 1231.7,
      "highest_high": 1311.75,
      "sell_fill_price": 1306.74,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.41282565130228155,
      "entry_oi_change_pct": 0.5815243929506814,
      "rs_sector_63d": -9.148865548609999,
      "atr14": 36.28928571428571,
      "gross_gain": 16996.59,
      "gross_loss": 0.0,
      "net_pnl": 16040.95,
      "net_pnl_in_atr": 1.3156,
      "total_statutory_charges": 955.64
    },
    {
      "trade_id": 39,
      "symbol": "M&M",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-10",
      "exit_date": "2024-01-12",
      "shares": 149,
      "buy_raw_price": 1645.0,
      "buy_fill_price": 1646.64,
      "low_t0": 1615.0,
      "highest_high": 1651.25,
      "sell_fill_price": 1606.34,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4110681636907606,
      "entry_oi_change_pct": -2.46390760346487,
      "rs_sector_63d": -14.772867469531459,
      "atr14": 38.692857142857164,
      "gross_gain": 0.0,
      "gross_loss": 6005.44,
      "net_pnl": -6544.49,
      "net_pnl_in_atr": -1.1352,
      "total_statutory_charges": 539.05
    },
    {
      "trade_id": 40,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-23",
      "shares": 4101,
      "buy_raw_price": 130.5,
      "buy_fill_price": 130.63,
      "low_t0": 121.6,
      "highest_high": 137.3,
      "sell_fill_price": 131.15,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": -18.948543405112908,
      "atr14": 4.714285714285717,
      "gross_gain": 2130.47,
      "gross_loss": 0.0,
      "net_pnl": 937.67,
      "net_pnl_in_atr": 0.0485,
      "total_statutory_charges": 1192.8
    },
    {
      "trade_id": 41,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-24",
      "shares": 603,
      "buy_raw_price": 235.0,
      "buy_fill_price": 235.23,
      "low_t0": 226.05,
      "highest_high": 247.0,
      "sell_fill_price": 235.91,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.10708931248615512,
      "entry_oi_change_pct": -4.428771456723539,
      "rs_sector_63d": -21.383193897804546,
      "atr14": 4.917857142857138,
      "gross_gain": 407.03,
      "gross_loss": 0.0,
      "net_pnl": 91.36,
      "net_pnl_in_atr": 0.0308,
      "total_statutory_charges": 315.67
    },
    {
      "trade_id": 42,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-25",
      "exit_date": "2024-01-25",
      "shares": 184,
      "buy_raw_price": 2903.45,
      "buy_fill_price": 2906.35,
      "low_t0": 2871.25,
      "highest_high": 2926.35,
      "sell_fill_price": 2823.98,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.21526115483296934,
      "entry_oi_change_pct": -51.36851251545633,
      "rs_sector_63d": -3.6356882304073466,
      "atr14": 79.54642857142858,
      "gross_gain": 0.0,
      "gross_loss": 15156.71,
      "net_pnl": -16329.51,
      "net_pnl_in_atr": -1.1157,
      "total_statutory_charges": 1172.8
    },
    {
      "trade_id": 43,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-29",
      "exit_date": "2024-02-05",
      "shares": 383,
      "buy_raw_price": 1250.0,
      "buy_fill_price": 1251.25,
      "low_t0": 1221.0,
      "highest_high": 1320.0,
      "sell_fill_price": 1284.89,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 23.40833425209469,
      "atr14": 34.546428571428564,
      "gross_gain": 12884.12,
      "gross_loss": 0.0,
      "net_pnl": 11805.71,
      "net_pnl_in_atr": 0.8923,
      "total_statutory_charges": 1078.41
    },
    {
      "trade_id": 44,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-01",
      "exit_date": "2024-02-05",
      "shares": 59,
      "buy_raw_price": 3089.0,
      "buy_fill_price": 3092.09,
      "low_t0": 2992.3,
      "highest_high": 3213.15,
      "sell_fill_price": 3104.44,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5069729020552656,
      "entry_oi_change_pct": 0.9938733832539142,
      "rs_sector_63d": 6.689837324530259,
      "atr14": 90.04999999999993,
      "gross_gain": 728.71,
      "gross_loss": 0.0,
      "net_pnl": 322.5,
      "net_pnl_in_atr": 0.0607,
      "total_statutory_charges": 406.21
    },
    {
      "trade_id": 45,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-07",
      "exit_date": "2024-02-09",
      "shares": 143,
      "buy_raw_price": 2964.9,
      "buy_fill_price": 2967.86,
      "low_t0": 2907.05,
      "highest_high": 3132.0,
      "sell_fill_price": 3080.83,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.21801957105910502,
      "entry_oi_change_pct": 3.078358208955224,
      "rs_sector_63d": 0.6628971493676445,
      "atr14": 96.17499999999998,
      "gross_gain": 16154.01,
      "gross_loss": 0.0,
      "net_pnl": 15194.06,
      "net_pnl_in_atr": 1.1048,
      "total_statutory_charges": 959.95
    },
    {
      "trade_id": 46,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-15",
      "exit_date": "2024-02-22",
      "shares": 44,
      "buy_raw_price": 9835.9,
      "buy_fill_price": 9845.74,
      "low_t0": 9703.95,
      "highest_high": 10115.0,
      "sell_fill_price": 9885.08,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.47661374364000786,
      "entry_oi_change_pct": 2.6605957540183223,
      "rs_sector_63d": -18.560326338532533,
      "atr14": 241.6571428571428,
      "gross_gain": 1731.14,
      "gross_loss": 0.0,
      "net_pnl": 766.55,
      "net_pnl_in_atr": 0.0721,
      "total_statutory_charges": 964.59
    },
    {
      "trade_id": 47,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-26",
      "exit_date": "2024-02-29",
      "shares": 390,
      "buy_raw_price": 1118.1,
      "buy_fill_price": 1119.22,
      "low_t0": 1115.3,
      "highest_high": 1152.65,
      "sell_fill_price": 1117.73,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.035531867643769546,
      "entry_oi_change_pct": -7.096317698045343,
      "rs_sector_63d": -8.96250112799192,
      "atr14": 24.20714285714288,
      "gross_gain": 0.0,
      "gross_loss": 580.36,
      "net_pnl": -1549.84,
      "net_pnl_in_atr": -0.1642,
      "total_statutory_charges": 969.48
    },
    {
      "trade_id": 48,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-28",
      "exit_date": "2024-03-04",
      "shares": 151,
      "buy_raw_price": 1670.0,
      "buy_fill_price": 1671.67,
      "low_t0": 1652.8,
      "highest_high": 1687.8,
      "sell_fill_price": 1639.65,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.08716037509011625,
      "entry_oi_change_pct": -41.87685660275452,
      "rs_sector_63d": -6.214997546170908,
      "atr14": 30.38214285714285,
      "gross_gain": 0.0,
      "gross_loss": 4835.02,
      "net_pnl": -5391.0,
      "net_pnl_in_atr": -1.1751,
      "total_statutory_charges": 555.98
    },
    {
      "trade_id": 49,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-07",
      "exit_date": "2024-03-11",
      "shares": 64,
      "buy_raw_price": 3890.0,
      "buy_fill_price": 3893.89,
      "low_t0": 3750.25,
      "highest_high": 4243.95,
      "sell_fill_price": 4222.04,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.45841942148748493,
      "entry_oi_change_pct": 1.9277108433734942,
      "rs_sector_63d": -1.8413089824866873,
      "atr14": 110.7928571428571,
      "gross_gain": 21001.6,
      "gross_loss": 0.0,
      "net_pnl": 20425.98,
      "net_pnl_in_atr": 2.8807,
      "total_statutory_charges": 575.62
    },
    {
      "trade_id": 50,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-06",
      "exit_date": "2024-03-13",
      "shares": 267,
      "buy_raw_price": 1613.0,
      "buy_fill_price": 1614.61,
      "low_t0": 1607.05,
      "highest_high": 1665.0,
      "sell_fill_price": 1637.11,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.25627566616219644,
      "entry_oi_change_pct": -0.40137909741161937,
      "rs_sector_63d": 4.710773119185102,
      "atr14": 33.02142857142859,
      "gross_gain": 6006.7,
      "gross_loss": 0.0,
      "net_pnl": 5042.36,
      "net_pnl_in_atr": 0.5719,
      "total_statutory_charges": 964.34
    },
    {
      "trade_id": 51,
      "symbol": "TATASTEEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-15",
      "exit_date": "2024-03-20",
      "shares": 1826,
      "buy_raw_price": 142.9,
      "buy_fill_price": 143.04,
      "low_t0": 138.35,
      "highest_high": 152.45,
      "sell_fill_price": 149.45,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5616005615966272,
      "entry_oi_change_pct": 2.591264667535854,
      "rs_sector_63d": -11.843144449852122,
      "atr14": 5.107142857142857,
      "gross_gain": 11699.36,
      "gross_loss": 0.0,
      "net_pnl": 11106.75,
      "net_pnl_in_atr": 1.191,
      "total_statutory_charges": 592.61
    },
    {
      "trade_id": 52,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-14",
      "exit_date": "2024-03-21",
      "shares": 322,
      "buy_raw_price": 1388.85,
      "buy_fill_price": 1390.24,
      "low_t0": 1367.0,
      "highest_high": 1447.85,
      "sell_fill_price": 1398.85,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 22.240790734339008,
      "atr14": 59.72499999999999,
      "gross_gain": 2772.79,
      "gross_loss": 0.0,
      "net_pnl": 1775.02,
      "net_pnl_in_atr": 0.0923,
      "total_statutory_charges": 997.77
    },
    {
      "trade_id": 53,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-05",
      "exit_date": "2024-04-10",
      "shares": 58,
      "buy_raw_price": 4480.5,
      "buy_fill_price": 4484.98,
      "low_t0": 4462.75,
      "highest_high": 4673.25,
      "sell_fill_price": 4502.89,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.4974629390109337,
      "entry_oi_change_pct": 1.845748187211602,
      "rs_sector_63d": -9.089697261894152,
      "atr14": 133.72499999999997,
      "gross_gain": 1038.75,
      "gross_loss": 0.0,
      "net_pnl": 459.55,
      "net_pnl_in_atr": 0.0593,
      "total_statutory_charges": 579.2
    },
    {
      "trade_id": 54,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-04",
      "exit_date": "2024-04-12",
      "shares": 115,
      "buy_raw_price": 3950.0,
      "buy_fill_price": 3953.95,
      "low_t0": 3843.0,
      "highest_high": 4113.95,
      "sell_fill_price": 4049.8,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6997463578773921,
      "entry_oi_change_pct": 4.369189907038513,
      "rs_sector_63d": -7.864707903347597,
      "atr14": 114.10357142857141,
      "gross_gain": 11022.75,
      "gross_loss": 0.0,
      "net_pnl": 10000.76,
      "net_pnl_in_atr": 0.7621,
      "total_statutory_charges": 1021.99
    },
    {
      "trade_id": 55,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-22",
      "exit_date": "2024-04-29",
      "shares": 790,
      "buy_raw_price": 585.05,
      "buy_fill_price": 585.64,
      "low_t0": 562.7,
      "highest_high": 624.75,
      "sell_fill_price": 616.61,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.11231101511859252,
      "entry_oi_change_pct": -9.914484233030466,
      "rs_sector_63d": 18.034956792162863,
      "atr14": 14.342857142857156,
      "gross_gain": 24470.21,
      "gross_loss": 0.0,
      "net_pnl": 23416.63,
      "net_pnl_in_atr": 2.0666,
      "total_statutory_charges": 1053.58
    },
    {
      "trade_id": 56,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-08",
      "exit_date": "2024-05-15",
      "shares": 48,
      "buy_raw_price": 12392.0,
      "buy_fill_price": 12404.39,
      "low_t0": 12239.0,
      "highest_high": 12872.4,
      "sell_fill_price": 12754.53,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.3049162693453818,
      "entry_oi_change_pct": 3.121516164994426,
      "rs_sector_63d": 5.322294997679002,
      "atr14": 310.5607142857143,
      "gross_gain": 16806.62,
      "gross_loss": 0.0,
      "net_pnl": 15465.93,
      "net_pnl_in_atr": 1.0375,
      "total_statutory_charges": 1340.69
    },
    {
      "trade_id": 57,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-14",
      "exit_date": "2024-05-17",
      "shares": 709,
      "buy_raw_price": 225.75,
      "buy_fill_price": 225.98,
      "low_t0": 221.0,
      "highest_high": 249.65,
      "sell_fill_price": 245.28,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5561735261376811,
      "entry_oi_change_pct": 7.858286629303443,
      "rs_sector_63d": -3.0947109386394906,
      "atr14": 6.514285714285718,
      "gross_gain": 13686.71,
      "gross_loss": 0.0,
      "net_pnl": 13316.47,
      "net_pnl_in_atr": 2.8832,
      "total_statutory_charges": 370.24
    },
    {
      "trade_id": 58,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-16",
      "exit_date": "2024-05-17",
      "shares": 54,
      "buy_raw_price": 8035.0,
      "buy_fill_price": 8043.03,
      "low_t0": 7932.55,
      "highest_high": 9062.0,
      "sell_fill_price": 8734.03,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.4350321183286825,
      "entry_oi_change_pct": 6.371665465032445,
      "rs_sector_63d": 6.190216208762578,
      "atr14": 233.24642857142848,
      "gross_gain": 37313.73,
      "gross_loss": 0.0,
      "net_pnl": 36309.79,
      "net_pnl_in_atr": 2.8828,
      "total_statutory_charges": 1003.94
    },
    {
      "trade_id": 59,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-05-17",
      "exit_date": "2024-05-22",
      "shares": 19,
      "buy_raw_price": 8891.0,
      "buy_fill_price": 8899.89,
      "low_t0": 8710.0,
      "highest_high": 8958.35,
      "sell_fill_price": 8796.74,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.48186116762563813,
      "entry_oi_change_pct": 2.879808737231037,
      "rs_sector_63d": -3.2750293052332857,
      "atr14": 253.92500000000032,
      "gross_gain": 0.0,
      "gross_loss": 1959.87,
      "net_pnl": -2333.66,
      "net_pnl_in_atr": -0.4837,
      "total_statutory_charges": 373.79
    },
    {
      "trade_id": 60,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-23",
      "exit_date": "2024-05-27",
      "shares": 335,
      "buy_raw_price": 1115.55,
      "buy_fill_price": 1116.67,
      "low_t0": 1098.1,
      "highest_high": 1147.8,
      "sell_fill_price": 1121.13,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.29700297002944936,
      "entry_oi_change_pct": -1.2207256177332277,
      "rs_sector_63d": 15.30481090395579,
      "atr14": 20.203571428571472,
      "gross_gain": 1495.59,
      "gross_loss": 0.0,
      "net_pnl": 662.67,
      "net_pnl_in_atr": 0.0979,
      "total_statutory_charges": 832.92
    },
    {
      "trade_id": 61,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-21",
      "exit_date": "2024-05-28",
      "shares": 27,
      "buy_raw_price": 12600.15,
      "buy_fill_price": 12612.75,
      "low_t0": 12322.3,
      "highest_high": 13058.5,
      "sell_fill_price": 12805.78,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.012261203179995647,
      "entry_oi_change_pct": -3.401039206424185,
      "rs_sector_63d": -1.1559689580138226,
      "atr14": 300.47857142857146,
      "gross_gain": 5211.81,
      "gross_loss": 0.0,
      "net_pnl": 4449.57,
      "net_pnl_in_atr": 0.5485,
      "total_statutory_charges": 762.24
    },
    {
      "trade_id": 62,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-28",
      "exit_date": "2024-05-31",
      "shares": 1412,
      "buy_raw_price": 184.35,
      "buy_fill_price": 184.53,
      "low_t0": 178.4,
      "highest_high": 185.4,
      "sell_fill_price": 174.9,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 0.4584137102438959,
      "atr14": 9.45,
      "gross_gain": 0.0,
      "gross_loss": 13603.7,
      "net_pnl": -14168.68,
      "net_pnl_in_atr": -1.0618,
      "total_statutory_charges": 564.98
    },
    {
      "trade_id": 63,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-06",
      "shares": 279,
      "buy_raw_price": 627.0,
      "buy_fill_price": 627.63,
      "low_t0": 594.25,
      "highest_high": 700.65,
      "sell_fill_price": 686.43,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.03851783375697016,
      "entry_oi_change_pct": -8.362678352505412,
      "rs_sector_63d": 7.000273234862622,
      "atr14": 27.057142857142853,
      "gross_gain": 16406.04,
      "gross_loss": 0.0,
      "net_pnl": 15999.86,
      "net_pnl_in_atr": 2.1195,
      "total_statutory_charges": 406.18
    },
    {
      "trade_id": 64,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-10",
      "shares": 854,
      "buy_raw_price": 419.0,
      "buy_fill_price": 419.42,
      "low_t0": 366.3,
      "highest_high": 462.95,
      "sell_fill_price": 449.63,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.17949024769611227,
      "entry_oi_change_pct": -3.1318841733683676,
      "rs_sector_63d": 37.984659944444545,
      "atr14": 25.735714285714277,
      "gross_gain": 25800.19,
      "gross_loss": 0.0,
      "net_pnl": 24977.41,
      "net_pnl_in_atr": 1.1365,
      "total_statutory_charges": 822.78
    },
    {
      "trade_id": 65,
      "symbol": "HAL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-06-06",
      "exit_date": "2024-06-10",
      "shares": 20,
      "buy_raw_price": 4450.0,
      "buy_fill_price": 4454.45,
      "low_t0": 3920.0,
      "highest_high": 4844.0,
      "sell_fill_price": 4807.89,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4719466654446985,
      "entry_oi_change_pct": 11.553702389401467,
      "rs_sector_63d": 14.239448490300536,
      "atr14": 362.4357142857142,
      "gross_gain": 7068.8,
      "gross_loss": 0.0,
      "net_pnl": 6863.48,
      "net_pnl_in_atr": 0.9469,
      "total_statutory_charges": 205.32
    },
    {
      "trade_id": 66,
      "symbol": "BEL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-06-06",
      "exit_date": "2024-06-10",
      "shares": 340,
      "buy_raw_price": 267.0,
      "buy_fill_price": 267.27,
      "low_t0": 230.0,
      "highest_high": 292.0,
      "sell_fill_price": 283.12,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5185327443805571,
      "entry_oi_change_pct": 5.709539865132884,
      "rs_sector_63d": -0.6406340440346234,
      "atr14": 21.728571428571428,
      "gross_gain": 5390.02,
      "gross_loss": 0.0,
      "net_pnl": 5182.48,
      "net_pnl_in_atr": 0.7015,
      "total_statutory_charges": 207.54
    },
    {
      "trade_id": 67,
      "symbol": "BHEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-07",
      "exit_date": "2024-06-14",
      "shares": 983,
      "buy_raw_price": 279.0,
      "buy_fill_price": 279.28,
      "low_t0": 267.0,
      "highest_high": 309.45,
      "sell_fill_price": 305.39,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.539665407445441,
      "entry_oi_change_pct": -3.8772563176895307,
      "rs_sector_63d": -13.479594344912247,
      "atr14": 21.27857142857143,
      "gross_gain": 25667.11,
      "gross_loss": 0.0,
      "net_pnl": 25030.38,
      "net_pnl_in_atr": 1.1967,
      "total_statutory_charges": 636.73
    },
    {
      "trade_id": 68,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-20",
      "exit_date": "2024-06-27",
      "shares": 1169,
      "buy_raw_price": 335.75,
      "buy_fill_price": 336.09,
      "low_t0": 311.4,
      "highest_high": 369.2,
      "sell_fill_price": 364.78,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.37425149700486754,
      "entry_oi_change_pct": 19.23564189189189,
      "rs_sector_63d": 8.996249436926085,
      "atr14": 18.98571428571429,
      "gross_gain": 33543.58,
      "gross_loss": 0.0,
      "net_pnl": 32635.66,
      "net_pnl_in_atr": 1.4705,
      "total_statutory_charges": 907.92
    },
    {
      "trade_id": 69,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-27",
      "exit_date": "2024-07-02",
      "shares": 659,
      "buy_raw_price": 442.0,
      "buy_fill_price": 442.44,
      "low_t0": 426.05,
      "highest_high": 473.1,
      "sell_fill_price": 460.71,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.22619316896578556,
      "entry_oi_change_pct": -49.911646586345384,
      "rs_sector_63d": 33.56140443485204,
      "atr14": 15.364285714285712,
      "gross_gain": 12038.61,
      "gross_loss": 0.0,
      "net_pnl": 11378.12,
      "net_pnl_in_atr": 1.1238,
      "total_statutory_charges": 660.49
    },
    {
      "trade_id": 70,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-01",
      "exit_date": "2024-07-02",
      "shares": 29,
      "buy_raw_price": 6750.0,
      "buy_fill_price": 6756.75,
      "low_t0": 6616.0,
      "highest_high": 6786.0,
      "sell_fill_price": 6543.62,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2826619185399118,
      "entry_oi_change_pct": 85.52727272727273,
      "rs_sector_63d": 5.203706830220938,
      "atr14": 206.5785714285714,
      "gross_gain": 0.0,
      "gross_loss": 6180.77,
      "net_pnl": -6609.85,
      "net_pnl_in_atr": -1.1033,
      "total_statutory_charges": 429.08
    },
    {
      "trade_id": 71,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-10",
      "exit_date": "2024-07-15",
      "shares": 448,
      "buy_raw_price": 1629.95,
      "buy_fill_price": 1631.58,
      "low_t0": 1620.35,
      "highest_high": 1640.0,
      "sell_fill_price": 1620.48,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4857928505954896,
      "entry_oi_change_pct": 1.7262906272343423,
      "rs_sector_63d": 11.25223939055747,
      "atr14": 36.73928571428574,
      "gross_gain": 0.0,
      "gross_loss": 4972.78,
      "net_pnl": -6592.12,
      "net_pnl_in_atr": -0.4005,
      "total_statutory_charges": 1619.34
    },
    {
      "trade_id": 72,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-19",
      "exit_date": "2024-07-19",
      "shares": 129,
      "buy_raw_price": 5519.95,
      "buy_fill_price": 5525.47,
      "low_t0": 5417.1,
      "highest_high": 5527.75,
      "sell_fill_price": 5393.03,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.32714187052445803,
      "entry_oi_change_pct": 1.5665796344647518,
      "rs_sector_63d": 10.36211076341921,
      "atr14": 127.04642857142842,
      "gross_gain": 0.0,
      "gross_loss": 17084.75,
      "net_pnl": -18651.18,
      "net_pnl_in_atr": -1.138,
      "total_statutory_charges": 1566.43
    },
    {
      "trade_id": 73,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-22",
      "exit_date": "2024-07-23",
      "shares": 364,
      "buy_raw_price": 1560.0,
      "buy_fill_price": 1561.56,
      "low_t0": 1539.0,
      "highest_high": 1573.35,
      "sell_fill_price": 1520.76,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": -4.009685759394046,
      "atr14": 39.27500000000003,
      "gross_gain": 0.0,
      "gross_loss": 14851.2,
      "net_pnl": -16099.06,
      "net_pnl_in_atr": -1.1261,
      "total_statutory_charges": 1247.86
    },
    {
      "trade_id": 74,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-23",
      "exit_date": "2024-07-23",
      "shares": 65,
      "buy_raw_price": 5045.0,
      "buy_fill_price": 5050.04,
      "low_t0": 4678.0,
      "highest_high": 5069.0,
      "sell_fill_price": 4861.03,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.02701485817199647,
      "entry_oi_change_pct": -11.17178408378838,
      "rs_sector_63d": 5.424818869779667,
      "atr14": 184.14642857142852,
      "gross_gain": 0.0,
      "gross_loss": 12285.97,
      "net_pnl": -13002.76,
      "net_pnl_in_atr": -1.0863,
      "total_statutory_charges": 716.79
    },
    {
      "trade_id": 75,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-30",
      "shares": 1056,
      "buy_raw_price": 302.5,
      "buy_fill_price": 302.8,
      "low_t0": 281.1,
      "highest_high": 326.55,
      "sell_fill_price": 319.02,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.06634599436036663,
      "entry_oi_change_pct": -27.29002624671916,
      "rs_sector_63d": 2.7430071508641696,
      "atr14": 12.524999999999993,
      "gross_gain": 17125.68,
      "gross_loss": 0.0,
      "net_pnl": 16397.29,
      "net_pnl_in_atr": 1.2397,
      "total_statutory_charges": 728.39
    },
    {
      "trade_id": 76,
      "symbol": "COALINDIA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-31",
      "shares": 1130,
      "buy_raw_price": 486.7,
      "buy_fill_price": 487.19,
      "low_t0": 464.55,
      "highest_high": 525.6,
      "sell_fill_price": 518.22,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.020533880903453264,
      "entry_oi_change_pct": -33.991879280043634,
      "rs_sector_63d": 17.013163474044333,
      "atr14": 13.710714285714277,
      "gross_gain": 35067.63,
      "gross_loss": 0.0,
      "net_pnl": 33807.78,
      "net_pnl_in_atr": 2.1821,
      "total_statutory_charges": 1259.85
    },
    {
      "trade_id": 77,
      "symbol": "COFORGE",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-08",
      "shares": 10,
      "buy_raw_price": 5926.35,
      "buy_fill_price": 5932.28,
      "low_t0": 5749.0,
      "highest_high": 6099.0,
      "sell_fill_price": 5839.25,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.3764594161486854,
      "entry_oi_change_pct": 1.8163555704360927,
      "rs_sector_63d": 12.053467435113191,
      "atr14": 199.86071428571404,
      "gross_gain": 0.0,
      "gross_loss": 930.26,
      "net_pnl": -1061.15,
      "net_pnl_in_atr": -0.5309,
      "total_statutory_charges": 130.89
    },
    {
      "trade_id": 78,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-09",
      "shares": 52,
      "buy_raw_price": 5355.1,
      "buy_fill_price": 5360.46,
      "low_t0": 5226.05,
      "highest_high": 6373.85,
      "sell_fill_price": 5977.46,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5863210458395426,
      "entry_oi_change_pct": 1.808841617827943,
      "rs_sector_63d": -5.866379646665699,
      "atr14": 207.66071428571428,
      "gross_gain": 32084.25,
      "gross_loss": 0.0,
      "net_pnl": 31431.51,
      "net_pnl_in_atr": 2.9108,
      "total_statutory_charges": 652.74
    },
    {
      "trade_id": 79,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-13",
      "shares": 330,
      "buy_raw_price": 1760.2,
      "buy_fill_price": 1761.96,
      "low_t0": 1718.55,
      "highest_high": 1810.0,
      "sell_fill_price": 1795.65,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5907871453846681,
      "entry_oi_change_pct": 4.441177286471192,
      "rs_sector_63d": 4.193312841397521,
      "atr14": 43.4321428571429,
      "gross_gain": 11117.63,
      "gross_loss": 0.0,
      "net_pnl": 9813.87,
      "net_pnl_in_atr": 0.6847,
      "total_statutory_charges": 1303.76
    },
    {
      "trade_id": 80,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-22",
      "exit_date": "2024-08-29",
      "shares": 411,
      "buy_raw_price": 1473.7,
      "buy_fill_price": 1475.17,
      "low_t0": 1447.7,
      "highest_high": 1571.7,
      "sell_fill_price": 1547.11,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.16741262086155123,
      "entry_oi_change_pct": -0.23223409196470043,
      "rs_sector_63d": -8.410809208250091,
      "atr14": 31.67142857142861,
      "gross_gain": 29565.82,
      "gross_loss": 0.0,
      "net_pnl": 28187.73,
      "net_pnl_in_atr": 2.1655,
      "total_statutory_charges": 1378.09
    },
    {
      "trade_id": 81,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-05",
      "exit_date": "2024-09-06",
      "shares": 2519,
      "buy_raw_price": 248.05,
      "buy_fill_price": 248.3,
      "low_t0": 240.4,
      "highest_high": 262.15,
      "sell_fill_price": 254.75,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": -8.069384929019755,
      "atr14": 8.736428571428567,
      "gross_gain": 16252.46,
      "gross_loss": 0.0,
      "net_pnl": 14845.55,
      "net_pnl_in_atr": 0.6746,
      "total_statutory_charges": 1406.91
    },
    {
      "trade_id": 82,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-06",
      "exit_date": "2024-09-13",
      "shares": 54,
      "buy_raw_price": 6649.0,
      "buy_fill_price": 6655.65,
      "low_t0": 6476.3,
      "highest_high": 6924.5,
      "sell_fill_price": 6815.67,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2173324509685604,
      "entry_oi_change_pct": -1.0389110672887307,
      "rs_sector_63d": -15.797430478045499,
      "atr14": 135.0285714285714,
      "gross_gain": 8641.13,
      "gross_loss": 0.0,
      "net_pnl": 7833.41,
      "net_pnl_in_atr": 1.0743,
      "total_statutory_charges": 807.72
    },
    {
      "trade_id": 83,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-11",
      "exit_date": "2024-09-17",
      "shares": 325,
      "buy_raw_price": 1612.0,
      "buy_fill_price": 1613.61,
      "low_t0": 1578.5,
      "highest_high": 1672.0,
      "sell_fill_price": 1647.35,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.16175189747407562,
      "entry_oi_change_pct": -0.21871094447420103,
      "rs_sector_63d": -4.575072282744969,
      "atr14": 34.45714285714288,
      "gross_gain": 10964.85,
      "gross_loss": 0.0,
      "net_pnl": 9787.98,
      "net_pnl_in_atr": 0.874,
      "total_statutory_charges": 1176.87
    },
    {
      "trade_id": 84,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-24",
      "shares": 126,
      "buy_raw_price": 1909.0,
      "buy_fill_price": 1910.91,
      "low_t0": 1867.4,
      "highest_high": 1918.9,
      "sell_fill_price": 1873.01,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.14954742227461176,
      "entry_oi_change_pct": -8.62338356530499,
      "rs_sector_63d": 3.0686874967303837,
      "atr14": 36.02857142857142,
      "gross_gain": 0.0,
      "gross_loss": 4775.27,
      "net_pnl": -5305.44,
      "net_pnl_in_atr": -1.1687,
      "total_statutory_charges": 530.17
    },
    {
      "trade_id": 85,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-30",
      "shares": 480,
      "buy_raw_price": 1624.95,
      "buy_fill_price": 1626.57,
      "low_t0": 1582.4,
      "highest_high": 1664.8,
      "sell_fill_price": 1604.39,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.11097068524391017,
      "entry_oi_change_pct": -0.02308615753993905,
      "rs_sector_63d": -5.3934453790546435,
      "atr14": 38.01428571428572,
      "gross_gain": 0.0,
      "gross_loss": 10648.78,
      "net_pnl": -12372.93,
      "net_pnl_in_atr": -0.6781,
      "total_statutory_charges": 1724.15
    },
    {
      "trade_id": 86,
      "symbol": "ITC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-04",
      "exit_date": "2024-10-04",
      "shares": 1243,
      "buy_raw_price": 510.0,
      "buy_fill_price": 510.51,
      "low_t0": 508.1,
      "highest_high": 517.35,
      "sell_fill_price": 502.7,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.8678693320314709,
      "entry_oi_change_pct": -0.5563028280110929,
      "rs_sector_63d": 29.249995977136784,
      "atr14": 7.310714285714283,
      "gross_gain": 0.0,
      "gross_loss": 9707.83,
      "net_pnl": -11108.05,
      "net_pnl_in_atr": -1.2224,
      "total_statutory_charges": 1400.22
    },
    {
      "trade_id": 87,
      "symbol": "ITC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-08",
      "exit_date": "2024-10-09",
      "shares": 578,
      "buy_raw_price": 510.0,
      "buy_fill_price": 510.51,
      "low_t0": 506.75,
      "highest_high": 512.55,
      "sell_fill_price": 501.85,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.7154057232443904,
      "entry_oi_change_pct": -0.4983416115245623,
      "rs_sector_63d": 30.159742058643253,
      "atr14": 8.160714285714286,
      "gross_gain": 0.0,
      "gross_loss": 5005.48,
      "net_pnl": -5656.08,
      "net_pnl_in_atr": -1.1991,
      "total_statutory_charges": 650.6
    },
    {
      "trade_id": 88,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-10-09",
      "exit_date": "2024-10-10",
      "shares": 21,
      "buy_raw_price": 3354.5,
      "buy_fill_price": 3357.85,
      "low_t0": 3278.0,
      "highest_high": 3480.0,
      "sell_fill_price": 3371.27,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.4550506112394523,
      "entry_oi_change_pct": 1.8753167764825138,
      "rs_sector_63d": 7.425499561922875,
      "atr14": 102.96071428571427,
      "gross_gain": 281.73,
      "gross_loss": 0.0,
      "net_pnl": 124.72,
      "net_pnl_in_atr": 0.0577,
      "total_statutory_charges": 157.01
    },
    {
      "trade_id": 89,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-07",
      "exit_date": "2024-10-14",
      "shares": 53,
      "buy_raw_price": 11774.4,
      "buy_fill_price": 11786.17,
      "low_t0": 11639.0,
      "highest_high": 12030.95,
      "sell_fill_price": 11887.4,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4221021877972254,
      "entry_oi_change_pct": 0.41880763004152877,
      "rs_sector_63d": 20.185596105284596,
      "atr14": 288.875,
      "gross_gain": 5364.96,
      "gross_loss": 0.0,
      "net_pnl": 3971.12,
      "net_pnl_in_atr": 0.2594,
      "total_statutory_charges": 1393.84
    },
    {
      "trade_id": 90,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-10-22",
      "exit_date": "2024-10-22",
      "shares": 667,
      "buy_raw_price": 267.0,
      "buy_fill_price": 267.27,
      "low_t0": 254.5,
      "highest_high": 270.9,
      "sell_fill_price": 258.85,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": -13.062584618923498,
      "atr14": 10.20714285714284,
      "gross_gain": 0.0,
      "gross_loss": 5614.14,
      "net_pnl": -6004.51,
      "net_pnl_in_atr": -0.882,
      "total_statutory_charges": 390.37
    },
    {
      "trade_id": 91,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-25",
      "exit_date": "2024-10-29",
      "shares": 335,
      "buy_raw_price": 1856.8,
      "buy_fill_price": 1858.66,
      "low_t0": 1829.45,
      "highest_high": 1922.7,
      "sell_fill_price": 1896.82,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.302882795175341,
      "entry_oi_change_pct": 0.12064733535798976,
      "rs_sector_63d": 1.0457497938364586,
      "atr14": 34.564285714285724,
      "gross_gain": 12784.67,
      "gross_loss": 0.0,
      "net_pnl": 11387.61,
      "net_pnl_in_atr": 0.9835,
      "total_statutory_charges": 1397.06
    },
    {
      "trade_id": 92,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-25",
      "exit_date": "2024-10-29",
      "shares": 252,
      "buy_raw_price": 1247.25,
      "buy_fill_price": 1248.5,
      "low_t0": 1241.05,
      "highest_high": 1335.35,
      "sell_fill_price": 1323.41,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.3113151067648755,
      "entry_oi_change_pct": -5.108428907697701,
      "rs_sector_63d": 7.99919184997069,
      "atr14": 25.410714285714302,
      "gross_gain": 18878.01,
      "gross_loss": 0.0,
      "net_pnl": 18159.22,
      "net_pnl_in_atr": 2.8358,
      "total_statutory_charges": 718.79
    },
    {
      "trade_id": 93,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-30",
      "exit_date": "2024-11-04",
      "shares": 343,
      "buy_raw_price": 1627.8,
      "buy_fill_price": 1629.43,
      "low_t0": 1610.0,
      "highest_high": 1651.0,
      "sell_fill_price": 1593.45,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.045812717610380665,
      "entry_oi_change_pct": -35.245328099667205,
      "rs_sector_63d": 31.90378917245242,
      "atr14": 34.38571428571429,
      "gross_gain": 0.0,
      "gross_loss": 12340.39,
      "net_pnl": -13569.72,
      "net_pnl_in_atr": -1.1505,
      "total_statutory_charges": 1229.33
    },
    {
      "trade_id": 94,
      "symbol": "TECHM",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-11-05",
      "exit_date": "2024-11-07",
      "shares": 109,
      "buy_raw_price": 1638.3,
      "buy_fill_price": 1639.94,
      "low_t0": 1608.05,
      "highest_high": 1715.5,
      "sell_fill_price": 1646.49,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.28076171874982303,
      "entry_oi_change_pct": -2.790356665372838,
      "rs_sector_63d": 1.2217661113329346,
      "atr14": 43.91428571428576,
      "gross_gain": 714.14,
      "gross_loss": 0.0,
      "net_pnl": 316.13,
      "net_pnl_in_atr": 0.066,
      "total_statutory_charges": 398.01
    },
    {
      "trade_id": 95,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-11-19",
      "exit_date": "2024-11-26",
      "shares": 369,
      "buy_raw_price": 1714.0,
      "buy_fill_price": 1715.71,
      "low_t0": 1695.0,
      "highest_high": 1810.0,
      "sell_fill_price": 1784.47,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.005864758665172155,
      "entry_oi_change_pct": -2.2219826036949177,
      "rs_sector_63d": 9.588301053990499,
      "atr14": 34.58214285714286,
      "gross_gain": 25370.96,
      "gross_loss": 0.0,
      "net_pnl": 23937.64,
      "net_pnl_in_atr": 1.8759,
      "total_statutory_charges": 1433.32
    },
    {
      "trade_id": 96,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-12-20",
      "exit_date": "2024-12-20",
      "shares": 366,
      "buy_raw_price": 1770.0,
      "buy_fill_price": 1771.77,
      "low_t0": 1735.0,
      "highest_high": 1771.77,
      "sell_fill_price": 1737.63,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2736056089148372,
      "entry_oi_change_pct": -4.025436438898554,
      "rs_sector_63d": 2.38189004078009,
      "atr14": 32.40357142857147,
      "gross_gain": 0.0,
      "gross_loss": 12495.24,
      "net_pnl": -13923.48,
      "net_pnl_in_atr": -1.174,
      "total_statutory_charges": 1428.24
    },
    {
      "trade_id": 97,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-12-31",
      "exit_date": "2024-12-31",
      "shares": 337,
      "buy_raw_price": 1892.3,
      "buy_fill_price": 1894.19,
      "low_t0": 1886.5,
      "highest_high": 1897.0,
      "sell_fill_price": 1853.01,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4879328436513681,
      "entry_oi_change_pct": -0.7991144685354747,
      "rs_sector_63d": -4.674751612225978,
      "atr14": 39.32500000000003,
      "gross_gain": 0.0,
      "gross_loss": 13878.44,
      "net_pnl": -15282.75,
      "net_pnl_in_atr": -1.1532,
      "total_statutory_charges": 1404.31
    },
    {
      "trade_id": 98,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-01-08",
      "exit_date": "2025-01-08",
      "shares": 54,
      "buy_raw_price": 11618.55,
      "buy_fill_price": 11630.17,
      "low_t0": 11485.15,
      "highest_high": 11630.17,
      "sell_fill_price": 11361.2,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.22550146102567423,
      "entry_oi_change_pct": 0.09036020864993634,
      "rs_sector_63d": 8.794854522697932,
      "atr14": 257.59999999999997,
      "gross_gain": 0.0,
      "gross_loss": 14524.3,
      "net_pnl": -15905.0,
      "net_pnl_in_atr": -1.1434,
      "total_statutory_charges": 1380.7
    },
    {
      "trade_id": 99,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-05",
      "exit_date": "2025-05-09",
      "shares": 45,
      "buy_raw_price": 8877.5,
      "buy_fill_price": 8886.38,
      "low_t0": 8566.0,
      "highest_high": 9074.5,
      "sell_fill_price": 8610.47,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.3441466854724576,
      "entry_oi_change_pct": 1.2250345583678917,
      "rs_sector_63d": 11.855342263006811,
      "atr14": 267.29285714285714,
      "gross_gain": 0.0,
      "gross_loss": 12415.84,
      "net_pnl": -13291.7,
      "net_pnl_in_atr": -1.105,
      "total_statutory_charges": 875.86
    },
    {
      "trade_id": 100,
      "symbol": "HINDUNILVR",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-20",
      "shares": 258,
      "buy_raw_price": 2360.0,
      "buy_fill_price": 2362.36,
      "low_t0": 2340.0,
      "highest_high": 2405.0,
      "sell_fill_price": 2371.8,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.3736413043476752,
      "entry_oi_change_pct": 0.4195721545916558,
      "rs_sector_63d": 3.7815091052855507,
      "atr14": 38.17142857142858,
      "gross_gain": 2435.52,
      "gross_loss": 0.0,
      "net_pnl": 1078.44,
      "net_pnl_in_atr": 0.1095,
      "total_statutory_charges": 1357.08
    },
    {
      "trade_id": 101,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-22",
      "shares": 372,
      "buy_raw_price": 858.3,
      "buy_fill_price": 859.16,
      "low_t0": 838.1,
      "highest_high": 881.85,
      "sell_fill_price": 818.49,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.3966402239846023,
      "entry_oi_change_pct": 3.1663730178706264,
      "rs_sector_63d": 0.7423626910135184,
      "atr14": 39.84642857142858,
      "gross_gain": 0.0,
      "gross_loss": 15128.61,
      "net_pnl": -15823.25,
      "net_pnl_in_atr": -1.0675,
      "total_statutory_charges": 694.64
    },
    {
      "trade_id": 102,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-22",
      "exit_date": "2025-05-27",
      "shares": 1102,
      "buy_raw_price": 386.0,
      "buy_fill_price": 386.39,
      "low_t0": 385.05,
      "highest_high": 389.2,
      "sell_fill_price": 383.47,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2191003995354638,
      "entry_oi_change_pct": -0.4598155096053485,
      "rs_sector_63d": 12.096769857677705,
      "atr14": 12.22499999999999,
      "gross_gain": 0.0,
      "gross_loss": 3213.43,
      "net_pnl": -4156.42,
      "net_pnl_in_atr": -0.3085,
      "total_statutory_charges": 942.99
    },
    {
      "trade_id": 103,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-06",
      "shares": 422,
      "buy_raw_price": 1418.0,
      "buy_fill_price": 1419.42,
      "low_t0": 1408.6,
      "highest_high": 1454.7,
      "sell_fill_price": 1442.06,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0987445337846737,
      "entry_oi_change_pct": -63.01864101022249,
      "rs_sector_63d": 3.2141172475936397,
      "atr14": 25.37142857142859,
      "gross_gain": 9554.92,
      "gross_loss": 0.0,
      "net_pnl": 8213.79,
      "net_pnl_in_atr": 0.7672,
      "total_statutory_charges": 1341.13
    },
    {
      "trade_id": 104,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-06",
      "shares": 165,
      "buy_raw_price": 1931.9,
      "buy_fill_price": 1933.83,
      "low_t0": 1907.3,
      "highest_high": 1996.3,
      "sell_fill_price": 1976.72,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.005188067444869373,
      "entry_oi_change_pct": -72.70528029774366,
      "rs_sector_63d": 4.3510765617456695,
      "atr14": 30.221428571428564,
      "gross_gain": 7076.54,
      "gross_loss": 0.0,
      "net_pnl": 6360.06,
      "net_pnl_in_atr": 1.2754,
      "total_statutory_charges": 716.48
    },
    {
      "trade_id": 105,
      "symbol": "APOLLOHOSP",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-12",
      "exit_date": "2025-06-17",
      "shares": 87,
      "buy_raw_price": 6932.0,
      "buy_fill_price": 6938.93,
      "low_t0": 6863.0,
      "highest_high": 7138.0,
      "sell_fill_price": 7072.06,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2526163839768672,
      "entry_oi_change_pct": -1.1132908288376655,
      "rs_sector_63d": 2.834134970844268,
      "atr14": 117.71428571428571,
      "gross_gain": 11582.14,
      "gross_loss": 0.0,
      "net_pnl": 10228.47,
      "net_pnl_in_atr": 0.9988,
      "total_statutory_charges": 1353.67
    },
    {
      "trade_id": 106,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-13",
      "exit_date": "2025-06-20",
      "shares": 413,
      "buy_raw_price": 867.2,
      "buy_fill_price": 868.07,
      "low_t0": 864.4,
      "highest_high": 897.35,
      "sell_fill_price": 870.33,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.12285012284998818,
      "entry_oi_change_pct": -4.075330329570192,
      "rs_sector_63d": 20.504517540899663,
      "atr14": 31.68214285714287,
      "gross_gain": 934.54,
      "gross_loss": 0.0,
      "net_pnl": 136.79,
      "net_pnl_in_atr": 0.0105,
      "total_statutory_charges": 797.75
    },
    {
      "trade_id": 107,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-17",
      "exit_date": "2025-07-21",
      "shares": 516,
      "buy_raw_price": 1487.4,
      "buy_fill_price": 1488.89,
      "low_t0": 1471.5,
      "highest_high": 1489.6,
      "sell_fill_price": 1463.54,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2557889068388277,
      "entry_oi_change_pct": 2.019952053205475,
      "rs_sector_63d": 11.429375148979812,
      "atr14": 22.414285714285743,
      "gross_gain": 0.0,
      "gross_loss": 13079.26,
      "net_pnl": -14773.14,
      "net_pnl_in_atr": -1.2773,
      "total_statutory_charges": 1693.88
    },
    {
      "trade_id": 108,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-08-19",
      "exit_date": "2025-08-21",
      "shares": 1093,
      "buy_raw_price": 500.4,
      "buy_fill_price": 500.9,
      "low_t0": 493.25,
      "highest_high": 524.55,
      "sell_fill_price": 516.7,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2801120448173622,
      "entry_oi_change_pct": -0.5882170830624439,
      "rs_sector_63d": 1.6666176178403864,
      "atr14": 14.650000000000006,
      "gross_gain": 17268.96,
      "gross_loss": 0.0,
      "net_pnl": 16034.31,
      "net_pnl_in_atr": 1.0014,
      "total_statutory_charges": 1234.65
    },
    {
      "trade_id": 109,
      "symbol": "COALINDIA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-09-30",
      "exit_date": "2025-10-03",
      "shares": 1974,
      "buy_raw_price": 389.7,
      "buy_fill_price": 390.09,
      "low_t0": 385.6,
      "highest_high": 394.9,
      "sell_fill_price": 388.11,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.10301313417433611,
      "entry_oi_change_pct": -58.795562599049134,
      "rs_sector_63d": 1.4005742043630285,
      "atr14": 4.789285714285703,
      "gross_gain": 0.0,
      "gross_loss": 3907.93,
      "net_pnl": -5615.26,
      "net_pnl_in_atr": -0.594,
      "total_statutory_charges": 1707.33
    },
    {
      "trade_id": 110,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-20",
      "exit_date": "2025-10-21",
      "shares": 101,
      "buy_raw_price": 7530.0,
      "buy_fill_price": 7537.53,
      "low_t0": 7239.5,
      "highest_high": 7700.0,
      "sell_fill_price": 7567.64,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2621143894078551,
      "entry_oi_change_pct": 0.7170704539125592,
      "rs_sector_63d": 1.786806149305078,
      "atr14": 157.75,
      "gross_gain": 3041.11,
      "gross_loss": 0.0,
      "net_pnl": 1346.03,
      "net_pnl_in_atr": 0.0845,
      "total_statutory_charges": 1695.08
    },
    {
      "trade_id": 111,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-03",
      "exit_date": "2025-11-03",
      "shares": 12,
      "buy_raw_price": 16016.0,
      "buy_fill_price": 16032.02,
      "low_t0": 15949.0,
      "highest_high": 16100.0,
      "sell_fill_price": 15776.94,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6239960459656108,
      "entry_oi_change_pct": 6.129217791411043,
      "rs_sector_63d": 7.12631864463955,
      "atr14": 239.28571428571428,
      "gross_gain": 0.0,
      "gross_loss": 3060.91,
      "net_pnl": -3485.31,
      "net_pnl_in_atr": -1.2138,
      "total_statutory_charges": 424.4
    },
    {
      "trade_id": 112,
      "symbol": "IDEA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-31",
      "exit_date": "2025-11-04",
      "shares": 87749,
      "buy_raw_price": 8.73,
      "buy_fill_price": 8.74,
      "low_t0": 8.21,
      "highest_high": 9.96,
      "sell_fill_price": 9.7,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.687285223288956,
      "entry_oi_change_pct": 3.174142244460329,
      "rs_sector_63d": 13.610668605745445,
      "atr14": 0.5092857142857143,
      "gross_gain": 84350.48,
      "gross_loss": 0.0,
      "net_pnl": 82558.87,
      "net_pnl_in_atr": 1.8474,
      "total_statutory_charges": 1791.61
    },
    {
      "trade_id": 113,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-07",
      "exit_date": "2025-11-14",
      "shares": 1004,
      "buy_raw_price": 788.5,
      "buy_fill_price": 789.29,
      "low_t0": 770.15,
      "highest_high": 816.5,
      "sell_fill_price": 802.85,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.3995433789949241,
      "entry_oi_change_pct": 16.93816452770379,
      "rs_sector_63d": -3.3574417854707796,
      "atr14": 20.55000000000001,
      "gross_gain": 13615.75,
      "gross_loss": 0.0,
      "net_pnl": 11840.46,
      "net_pnl_in_atr": 0.5739,
      "total_statutory_charges": 1775.29
    },
    {
      "trade_id": 114,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-10",
      "exit_date": "2025-11-14",
      "shares": 37,
      "buy_raw_price": 6870.0,
      "buy_fill_price": 6876.87,
      "low_t0": 6720.5,
      "highest_high": 6946.5,
      "sell_fill_price": 6738.09,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.27592216090614635,
      "entry_oi_change_pct": 3.000283045570337,
      "rs_sector_63d": 4.8107546192736415,
      "atr14": 132.03571428571428,
      "gross_gain": 0.0,
      "gross_loss": 5134.86,
      "net_pnl": -5695.02,
      "net_pnl_in_atr": -1.1657,
      "total_statutory_charges": 560.16
    },
    {
      "trade_id": 115,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-18",
      "exit_date": "2025-11-24",
      "shares": 121,
      "buy_raw_price": 6835.0,
      "buy_fill_price": 6841.83,
      "low_t0": 6675.0,
      "highest_high": 7284.5,
      "sell_fill_price": 7261.95,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.15443447565816232,
      "entry_oi_change_pct": -6.14801558058743,
      "rs_sector_63d": 1.6712643137791972,
      "atr14": 142.46428571428572,
      "gross_gain": 50833.92,
      "gross_loss": 0.0,
      "net_pnl": 48941.36,
      "net_pnl_in_atr": 2.8391,
      "total_statutory_charges": 1892.56
    },
    {
      "trade_id": 116,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-05",
      "exit_date": "2025-12-08",
      "shares": 306,
      "buy_raw_price": 948.85,
      "buy_fill_price": 949.8,
      "low_t0": 944.45,
      "highest_high": 973.3,
      "sell_fill_price": 965.4,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.632844636641037,
      "entry_oi_change_pct": 4.307799200972729,
      "rs_sector_63d": 1.7757943295117204,
      "atr14": 13.860714285714298,
      "gross_gain": 4773.95,
      "gross_loss": 0.0,
      "net_pnl": 4123.06,
      "net_pnl_in_atr": 0.9721,
      "total_statutory_charges": 650.89
    },
    {
      "trade_id": 117,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-03",
      "exit_date": "2025-12-10",
      "shares": 2262,
      "buy_raw_price": 359.0,
      "buy_fill_price": 359.36,
      "low_t0": 354.25,
      "highest_high": 363.0,
      "sell_fill_price": 354.79,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2648083623685967,
      "entry_oi_change_pct": -3.7771155312218445,
      "rs_sector_63d": 6.3575736184893845,
      "atr14": 7.946428571428568,
      "gross_gain": 0.0,
      "gross_loss": 10335.08,
      "net_pnl": -12130.95,
      "net_pnl_in_atr": -0.6749,
      "total_statutory_charges": 1795.87
    },
    {
      "trade_id": 118,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2025-12-10",
      "exit_date": "2025-12-10",
      "shares": 39,
      "buy_raw_price": 6321.5,
      "buy_fill_price": 6327.82,
      "low_t0": 6217.0,
      "highest_high": 6373.0,
      "sell_fill_price": 6222.62,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.45223738495708465,
      "entry_oi_change_pct": 1.3510194055514615,
      "rs_sector_63d": 13.260725162115898,
      "atr14": 123.71428571428571,
      "gross_gain": 0.0,
      "gross_loss": 4102.86,
      "net_pnl": -4647.09,
      "net_pnl_in_atr": -0.9632,
      "total_statutory_charges": 544.23
    },
    {
      "trade_id": 119,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-11",
      "exit_date": "2025-12-15",
      "shares": 484,
      "buy_raw_price": 1778.0,
      "buy_fill_price": 1779.78,
      "low_t0": 1767.9,
      "highest_high": 1811.8,
      "sell_fill_price": 1777.22,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.40884906188719494,
      "entry_oi_change_pct": -1.6812988574864702,
      "rs_sector_63d": 11.24405067118083,
      "atr14": 25.100000000000055,
      "gross_gain": 0.0,
      "gross_loss": 1238.07,
      "net_pnl": -3151.23,
      "net_pnl_in_atr": -0.2594,
      "total_statutory_charges": 1913.16
    },
    {
      "trade_id": 120,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2025-12-12",
      "exit_date": "2025-12-16",
      "shares": 36,
      "buy_raw_price": 6240.0,
      "buy_fill_price": 6246.24,
      "low_t0": 6019.0,
      "highest_high": 6357.0,
      "sell_fill_price": 6256.74,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.3143133462281892,
      "entry_oi_change_pct": -1.7390499976874336,
      "rs_sector_63d": 8.217536642585266,
      "atr14": 149.32142857142858,
      "gross_gain": 378.0,
      "gross_loss": 0.0,
      "net_pnl": -122.15,
      "net_pnl_in_atr": -0.0227,
      "total_statutory_charges": 500.15
    },
    {
      "trade_id": 121,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-18",
      "exit_date": "2025-12-18",
      "shares": 90,
      "buy_raw_price": 7135.0,
      "buy_fill_price": 7142.13,
      "low_t0": 7080.5,
      "highest_high": 7144.0,
      "sell_fill_price": 7012.15,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.13315579227694538,
      "entry_oi_change_pct": -1.680970701390944,
      "rs_sector_63d": -0.18924436761225305,
      "atr14": 122.96428571428571,
      "gross_gain": 0.0,
      "gross_loss": 11698.65,
      "net_pnl": -13115.1,
      "net_pnl_in_atr": -1.1851,
      "total_statutory_charges": 1416.45
    },
    {
      "trade_id": 122,
      "symbol": "BHEL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2025-12-22",
      "exit_date": "2025-12-24",
      "shares": 700,
      "buy_raw_price": 276.0,
      "buy_fill_price": 276.28,
      "low_t0": 272.5,
      "highest_high": 285.5,
      "sell_fill_price": 277.92,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2538531278322575,
      "entry_oi_change_pct": -3.5523586779047704,
      "rs_sector_63d": 16.902010190371243,
      "atr14": 7.467857142857143,
      "gross_gain": 1150.8,
      "gross_loss": 0.0,
      "net_pnl": 719.8,
      "net_pnl_in_atr": 0.1377,
      "total_statutory_charges": 431.0
    },
    {
      "trade_id": 123,
      "symbol": "KOTAKBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-31",
      "exit_date": "2026-01-01",
      "shares": 393,
      "buy_raw_price": 2158.0,
      "buy_fill_price": 2160.16,
      "low_t0": 2138.9,
      "highest_high": 2220.9,
      "sell_fill_price": 2188.71,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.018581316486247525,
      "entry_oi_change_pct": -73.56329963949953,
      "rs_sector_63d": -4.6458081923739805,
      "atr14": 28.99285714285715,
      "gross_gain": 11220.94,
      "gross_loss": 0.0,
      "net_pnl": 9322.58,
      "net_pnl_in_atr": 0.8182,
      "total_statutory_charges": 1898.36
    },
    {
      "trade_id": 124,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-01-13",
      "exit_date": "2026-01-20",
      "shares": 5676,
      "buy_raw_price": 150.99,
      "buy_fill_price": 151.14,
      "low_t0": 146.96,
      "highest_high": 159.1,
      "sell_fill_price": 157.22,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.44660711904780787,
      "entry_oi_change_pct": 1.3724053724053724,
      "rs_sector_63d": 9.43462609136012,
      "atr14": 3.4364285714285643,
      "gross_gain": 34504.46,
      "gross_loss": 0.0,
      "net_pnl": 32562.12,
      "net_pnl_in_atr": 1.6694,
      "total_statutory_charges": 1942.34
    },
    {
      "trade_id": 125,
      "symbol": "TECHM",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-02-05",
      "exit_date": "2026-02-09",
      "shares": 123,
      "buy_raw_price": 1630.1,
      "buy_fill_price": 1631.73,
      "low_t0": 1598.0,
      "highest_high": 1659.1,
      "sell_fill_price": 1620.08,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.1762596486961848,
      "entry_oi_change_pct": -0.08301051466519092,
      "rs_sector_63d": 14.221684606617295,
      "atr14": 54.67857142857141,
      "gross_gain": 0.0,
      "gross_loss": 1432.96,
      "net_pnl": -1877.53,
      "net_pnl_in_atr": -0.2792,
      "total_statutory_charges": 444.57
    },
    {
      "trade_id": 126,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-20",
      "exit_date": "2026-05-27",
      "shares": 163,
      "buy_raw_price": 4300.0,
      "buy_fill_price": 4304.3,
      "low_t0": 4285.2,
      "highest_high": 4474.0,
      "sell_fill_price": 4408.59,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.15000461552659697,
      "entry_oi_change_pct": -1.3447757232593116,
      "rs_sector_63d": -13.619959967568628,
      "atr14": 153.1642857142858,
      "gross_gain": 16999.27,
      "gross_loss": 0.0,
      "net_pnl": 15422.38,
      "net_pnl_in_atr": 0.6177,
      "total_statutory_charges": 1576.89
    },
    {
      "trade_id": 127,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-27",
      "exit_date": "2026-06-01",
      "shares": 360,
      "buy_raw_price": 1140.0,
      "buy_fill_price": 1141.14,
      "low_t0": 1098.6,
      "highest_high": 1157.8,
      "sell_fill_price": 1093.67,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.07069635913745803,
      "entry_oi_change_pct": -4.963537991060927,
      "rs_sector_63d": 1.5194779579283733,
      "atr14": 46.37142857142859,
      "gross_gain": 0.0,
      "gross_loss": 17089.2,
      "net_pnl": -17984.48,
      "net_pnl_in_atr": -1.0773,
      "total_statutory_charges": 895.28
    },
    {
      "trade_id": 128,
      "symbol": "APOLLOHOSP",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-06-03",
      "exit_date": "2026-06-09",
      "shares": 86,
      "buy_raw_price": 8109.5,
      "buy_fill_price": 8117.61,
      "low_t0": 7816.0,
      "highest_high": 8538.5,
      "sell_fill_price": 8389.74,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.883861796155401,
      "entry_oi_change_pct": 7.182737286856798,
      "rs_sector_63d": 0.7122961645494996,
      "atr14": 183.71428571428572,
      "gross_gain": 23403.22,
      "gross_loss": 0.0,
      "net_pnl": 21827.45,
      "net_pnl_in_atr": 1.3815,
      "total_statutory_charges": 1575.77
    },
    {
      "trade_id": 129,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-03",
      "exit_date": "2026-07-08",
      "shares": 491,
      "buy_raw_price": 1460.4,
      "buy_fill_price": 1461.86,
      "low_t0": 1390.1,
      "highest_high": 1522.9,
      "sell_fill_price": 1467.7,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.18725293016144984,
      "entry_oi_change_pct": -4.361660466027022,
      "rs_sector_63d": 31.687127549242042,
      "atr14": 54.250000000000036,
      "gross_gain": 2867.24,
      "gross_loss": 0.0,
      "net_pnl": 1269.05,
      "net_pnl_in_atr": 0.0476,
      "total_statutory_charges": 1598.19
    },
    {
      "trade_id": 130,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-09",
      "exit_date": "2026-07-13",
      "shares": 165,
      "buy_raw_price": 4350.0,
      "buy_fill_price": 4354.35,
      "low_t0": 4305.8,
      "highest_high": 4524.9,
      "sell_fill_price": 4473.54,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.02291108209040188,
      "entry_oi_change_pct": -2.534363063540302,
      "rs_sector_63d": -5.523917288516849,
      "atr14": 93.7642857142857,
      "gross_gain": 19666.35,
      "gross_loss": 0.0,
      "net_pnl": 18049.21,
      "net_pnl_in_atr": 1.1666,
      "total_statutory_charges": 1617.14
    },
    {
      "trade_id": 131,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-27",
      "exit_date": "2026-07-28",
      "shares": 609,
      "buy_raw_price": 1495.5,
      "buy_fill_price": 1497.0,
      "low_t0": 1430.0,
      "highest_high": 1692.8,
      "sell_fill_price": 1646.19,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.06735367414287913,
      "entry_oi_change_pct": -45.58053703912929,
      "rs_sector_63d": 22.472687811862183,
      "atr14": 50.27857142857145,
      "gross_gain": 90859.45,
      "gross_loss": 0.0,
      "net_pnl": 88739.16,
      "net_pnl_in_atr": 2.8981,
      "total_statutory_charges": 2120.29
    },
    {
      "trade_id": 132,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-29",
      "exit_date": "2026-08-03",
      "shares": 512,
      "buy_raw_price": 1915.2,
      "buy_fill_price": 1917.12,
      "low_t0": 1892.4,
      "highest_high": 1987.4,
      "sell_fill_price": 1958.31,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.11567988221678877,
      "entry_oi_change_pct": -37.717354244800546,
      "rs_sector_63d": -6.506662758546324,
      "atr14": 32.26428571428572,
      "gross_gain": 21091.74,
      "gross_loss": 0.0,
      "net_pnl": 18888.42,
      "net_pnl_in_atr": 1.1434,
      "total_statutory_charges": 2203.32
    },
    {
      "trade_id": 133,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-13",
      "exit_date": "2026-08-18",
      "shares": 327,
      "buy_raw_price": 2986.2,
      "buy_fill_price": 2989.19,
      "low_t0": 2943.0,
      "highest_high": 3058.6,
      "sell_fill_price": 3001.14,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.04019157986401417,
      "entry_oi_change_pct": -0.6487756044971508,
      "rs_sector_63d": 14.337818020329825,
      "atr14": 59.057142857142935,
      "gross_gain": 3908.89,
      "gross_loss": 0.0,
      "net_pnl": 1732.46,
      "net_pnl_in_atr": 0.0897,
      "total_statutory_charges": 2176.43
    },
    {
      "trade_id": 134,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-14",
      "exit_date": "2026-08-19",
      "shares": 20,
      "buy_raw_price": 14009.0,
      "buy_fill_price": 14023.01,
      "low_t0": 13645.0,
      "highest_high": 14550.0,
      "sell_fill_price": 14079.04,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.27787673672958474,
      "entry_oi_change_pct": -4.748977172790885,
      "rs_sector_63d": 9.832831813324248,
      "atr14": 377.57142857142856,
      "gross_gain": 1120.62,
      "gross_loss": 0.0,
      "net_pnl": 496.16,
      "net_pnl_in_atr": 0.0657,
      "total_statutory_charges": 624.46
    },
    {
      "trade_id": 135,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-28",
      "exit_date": "2026-08-31",
      "shares": 990,
      "buy_raw_price": 997.0,
      "buy_fill_price": 998.0,
      "low_t0": 994.5,
      "highest_high": 1016.6,
      "sell_fill_price": 981.27,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.05982650314083403,
      "entry_oi_change_pct": -0.32026261534458256,
      "rs_sector_63d": 6.0462658073721975,
      "atr14": 15.749999999999991,
      "gross_gain": 0.0,
      "gross_loss": 16559.73,
      "net_pnl": -18738.39,
      "net_pnl_in_atr": -1.2018,
      "total_statutory_charges": 2178.66
    },
    {
      "trade_id": 136,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-02",
      "exit_date": "2026-09-02",
      "shares": 33,
      "buy_raw_price": 7860.0,
      "buy_fill_price": 7867.86,
      "low_t0": 7860.0,
      "highest_high": 7893.0,
      "sell_fill_price": 7745.57,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.07528230865745604,
      "entry_oi_change_pct": 0.006097560975609756,
      "rs_sector_63d": 0.8743750336026057,
      "atr14": 114.53571428571429,
      "gross_gain": 0.0,
      "gross_loss": 4035.57,
      "net_pnl": -4608.43,
      "net_pnl_in_atr": -1.2193,
      "total_statutory_charges": 572.86
    },
    {
      "trade_id": 137,
      "symbol": "PNB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-01",
      "exit_date": "2026-09-04",
      "shares": 8542,
      "buy_raw_price": 114.49,
      "buy_fill_price": 114.6,
      "low_t0": 113.16,
      "highest_high": 118.25,
      "sell_fill_price": 116.78,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6215530070855101,
      "entry_oi_change_pct": -0.5161952485887644,
      "rs_sector_63d": 4.421786239354288,
      "atr14": 2.232142857142858,
      "gross_gain": 18583.21,
      "gross_loss": 0.0,
      "net_pnl": 16388.28,
      "net_pnl_in_atr": 0.8595,
      "total_statutory_charges": 2194.93
    },
    {
      "trade_id": 138,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-03",
      "exit_date": "2026-09-09",
      "shares": 247,
      "buy_raw_price": 1057.1,
      "buy_fill_price": 1058.16,
      "low_t0": 1034.8,
      "highest_high": 1070.0,
      "sell_fill_price": 1037.88,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5966474097920246,
      "entry_oi_change_pct": 0.001220986312743434,
      "rs_sector_63d": 7.346271075596441,
      "atr14": 19.24285714285715,
      "gross_gain": 0.0,
      "gross_loss": 5008.44,
      "net_pnl": -5584.12,
      "net_pnl_in_atr": -1.1749,
      "total_statutory_charges": 575.68
    },
    {
      "trade_id": 139,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-09",
      "exit_date": "2026-09-11",
      "shares": 722,
      "buy_raw_price": 994.0,
      "buy_fill_price": 994.99,
      "low_t0": 988.3,
      "highest_high": 1010.0,
      "sell_fill_price": 973.45,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6514984464261285,
      "entry_oi_change_pct": -0.3936375321336761,
      "rs_sector_63d": 11.98796084511082,
      "atr14": 20.564285714285727,
      "gross_gain": 0.0,
      "gross_loss": 15554.77,
      "net_pnl": -17135.23,
      "net_pnl_in_atr": -1.1541,
      "total_statutory_charges": 1580.46
    },
    {
      "trade_id": 140,
      "symbol": "PNB",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-09-09",
      "exit_date": "2026-09-11",
      "shares": 2405,
      "buy_raw_price": 115.25,
      "buy_fill_price": 115.37,
      "low_t0": 114.95,
      "highest_high": 118.2,
      "sell_fill_price": 115.83,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.41379310344471204,
      "entry_oi_change_pct": -0.6788427347664457,
      "rs_sector_63d": 7.358831994630851,
      "atr14": 2.0650000000000026,
      "gross_gain": 1117.72,
      "gross_loss": 0.0,
      "net_pnl": 499.94,
      "net_pnl_in_atr": 0.1007,
      "total_statutory_charges": 617.78
    },
    {
      "trade_id": 141,
      "symbol": "TITAN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-10",
      "exit_date": "2026-09-15",
      "shares": 51,
      "buy_raw_price": 5000.5,
      "buy_fill_price": 5005.5,
      "low_t0": 4968.0,
      "highest_high": 5021.0,
      "sell_fill_price": 4924.96,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.09990009990007993,
      "entry_oi_change_pct": -1.7304084835955742,
      "rs_sector_63d": 12.596112131322078,
      "atr14": 75.61428571428561,
      "gross_gain": 0.0,
      "gross_loss": 4107.57,
      "net_pnl": -4670.66,
      "net_pnl_in_atr": -1.2112,
      "total_statutory_charges": 563.09
    },
    {
      "trade_id": 142,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-09-17",
      "exit_date": "2026-09-21",
      "shares": 22,
      "buy_raw_price": 11568.0,
      "buy_fill_price": 11579.57,
      "low_t0": 11379.0,
      "highest_high": 11579.57,
      "sell_fill_price": 11448.54,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.051755369619593566,
      "entry_oi_change_pct": 0.5353620738236123,
      "rs_sector_63d": 14.05828164081189,
      "atr14": 240.07142857142858,
      "gross_gain": 0.0,
      "gross_loss": 2882.62,
      "net_pnl": -3445.81,
      "net_pnl_in_atr": -0.6524,
      "total_statutory_charges": 563.19
    },
    {
      "trade_id": 143,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-17",
      "exit_date": "2026-09-23",
      "shares": 550,
      "buy_raw_price": 1766.8,
      "buy_fill_price": 1768.57,
      "low_t0": 1717.0,
      "highest_high": 1841.0,
      "sell_fill_price": 1775.63,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.15848757570602645,
      "entry_oi_change_pct": 5.304466393960557,
      "rs_sector_63d": 17.281532541007184,
      "atr14": 65.90714285714287,
      "gross_gain": 3884.76,
      "gross_loss": 0.0,
      "net_pnl": 1718.93,
      "net_pnl_in_atr": 0.0474,
      "total_statutory_charges": 2165.83
    }
  ]
};
window.PRELOADED_EQUITY = {
  "point_count": 1255,
  "equity_points": [
    {
      "date": "2021-10-11",
      "equity": 500000.0
    },
    {
      "date": "2021-10-12",
      "equity": 500000.0
    },
    {
      "date": "2021-10-13",
      "equity": 500000.0
    },
    {
      "date": "2021-10-14",
      "equity": 500000.0
    },
    {
      "date": "2021-10-18",
      "equity": 500000.0
    },
    {
      "date": "2021-10-19",
      "equity": 500000.0
    },
    {
      "date": "2021-10-20",
      "equity": 500000.0
    },
    {
      "date": "2021-10-21",
      "equity": 500000.0
    },
    {
      "date": "2021-10-22",
      "equity": 500000.0
    },
    {
      "date": "2021-10-25",
      "equity": 500000.0
    },
    {
      "date": "2021-10-26",
      "equity": 500000.0
    },
    {
      "date": "2021-10-27",
      "equity": 500000.0
    },
    {
      "date": "2021-10-28",
      "equity": 500000.0
    },
    {
      "date": "2021-10-29",
      "equity": 500000.0
    },
    {
      "date": "2021-11-01",
      "equity": 500000.0
    },
    {
      "date": "2021-11-02",
      "equity": 500000.0
    },
    {
      "date": "2021-11-03",
      "equity": 500000.0
    },
    {
      "date": "2021-11-04",
      "equity": 500000.0
    },
    {
      "date": "2021-11-08",
      "equity": 500000.0
    },
    {
      "date": "2021-11-09",
      "equity": 500000.0
    },
    {
      "date": "2021-11-10",
      "equity": 500000.0
    },
    {
      "date": "2021-11-11",
      "equity": 500000.0
    },
    {
      "date": "2021-11-12",
      "equity": 500000.0
    },
    {
      "date": "2021-11-15",
      "equity": 500000.0
    },
    {
      "date": "2021-11-16",
      "equity": 500000.0
    },
    {
      "date": "2021-11-17",
      "equity": 500000.0
    },
    {
      "date": "2021-11-18",
      "equity": 500000.0
    },
    {
      "date": "2021-11-22",
      "equity": 500000.0
    },
    {
      "date": "2021-11-23",
      "equity": 500000.0
    },
    {
      "date": "2021-11-24",
      "equity": 500000.0
    },
    {
      "date": "2021-11-25",
      "equity": 500000.0
    },
    {
      "date": "2021-11-26",
      "equity": 500000.0
    },
    {
      "date": "2021-11-29",
      "equity": 500000.0
    },
    {
      "date": "2021-11-30",
      "equity": 500000.0
    },
    {
      "date": "2021-12-01",
      "equity": 500000.0
    },
    {
      "date": "2021-12-02",
      "equity": 500000.0
    },
    {
      "date": "2021-12-03",
      "equity": 500000.0
    },
    {
      "date": "2021-12-06",
      "equity": 500000.0
    },
    {
      "date": "2021-12-07",
      "equity": 500000.0
    },
    {
      "date": "2021-12-08",
      "equity": 500000.0
    },
    {
      "date": "2021-12-09",
      "equity": 500000.0
    },
    {
      "date": "2021-12-10",
      "equity": 500000.0
    },
    {
      "date": "2021-12-13",
      "equity": 500000.0
    },
    {
      "date": "2021-12-14",
      "equity": 500000.0
    },
    {
      "date": "2021-12-15",
      "equity": 500000.0
    },
    {
      "date": "2021-12-16",
      "equity": 500000.0
    },
    {
      "date": "2021-12-17",
      "equity": 500000.0
    },
    {
      "date": "2021-12-20",
      "equity": 500000.0
    },
    {
      "date": "2021-12-21",
      "equity": 500000.0
    },
    {
      "date": "2021-12-22",
      "equity": 500000.0
    },
    {
      "date": "2021-12-23",
      "equity": 500000.0
    },
    {
      "date": "2021-12-24",
      "equity": 500000.0
    },
    {
      "date": "2021-12-27",
      "equity": 500000.0
    },
    {
      "date": "2021-12-28",
      "equity": 500000.0
    },
    {
      "date": "2021-12-29",
      "equity": 500000.0
    },
    {
      "date": "2021-12-30",
      "equity": 500000.0
    },
    {
      "date": "2021-12-31",
      "equity": 500000.0
    },
    {
      "date": "2022-01-03",
      "equity": 500000.0
    },
    {
      "date": "2022-01-04",
      "equity": 500000.0
    },
    {
      "date": "2022-01-05",
      "equity": 500000.0
    },
    {
      "date": "2022-01-06",
      "equity": 500000.0
    },
    {
      "date": "2022-01-07",
      "equity": 499483.22
    },
    {
      "date": "2022-01-10",
      "equity": 505825.52
    },
    {
      "date": "2022-01-11",
      "equity": 505274.91
    },
    {
      "date": "2022-01-12",
      "equity": 505274.91
    },
    {
      "date": "2022-01-13",
      "equity": 505274.91
    },
    {
      "date": "2022-01-14",
      "equity": 505274.91
    },
    {
      "date": "2022-01-17",
      "equity": 505274.91
    },
    {
      "date": "2022-01-18",
      "equity": 505274.91
    },
    {
      "date": "2022-01-19",
      "equity": 505274.91
    },
    {
      "date": "2022-01-20",
      "equity": 505274.91
    },
    {
      "date": "2022-01-21",
      "equity": 505274.91
    },
    {
      "date": "2022-01-24",
      "equity": 505274.91
    },
    {
      "date": "2022-01-25",
      "equity": 505274.91
    },
    {
      "date": "2022-01-27",
      "equity": 505274.91
    },
    {
      "date": "2022-01-28",
      "equity": 505274.91
    },
    {
      "date": "2022-01-31",
      "equity": 505274.91
    },
    {
      "date": "2022-02-01",
      "equity": 505274.91
    },
    {
      "date": "2022-02-02",
      "equity": 505274.91
    },
    {
      "date": "2022-02-03",
      "equity": 505274.91
    },
    {
      "date": "2022-02-04",
      "equity": 505274.91
    },
    {
      "date": "2022-02-07",
      "equity": 505274.91
    },
    {
      "date": "2022-02-08",
      "equity": 505274.91
    },
    {
      "date": "2022-02-09",
      "equity": 505274.91
    },
    {
      "date": "2022-02-10",
      "equity": 505274.91
    },
    {
      "date": "2022-02-11",
      "equity": 505274.91
    },
    {
      "date": "2022-02-14",
      "equity": 505274.91
    },
    {
      "date": "2022-02-15",
      "equity": 505274.91
    },
    {
      "date": "2022-02-16",
      "equity": 504412.98
    },
    {
      "date": "2022-02-17",
      "equity": 504201.03
    },
    {
      "date": "2022-02-18",
      "equity": 503623.22
    },
    {
      "date": "2022-02-21",
      "equity": 503623.22
    },
    {
      "date": "2022-02-22",
      "equity": 503623.22
    },
    {
      "date": "2022-02-23",
      "equity": 503623.22
    },
    {
      "date": "2022-02-24",
      "equity": 503623.22
    },
    {
      "date": "2022-02-25",
      "equity": 503623.22
    },
    {
      "date": "2022-02-28",
      "equity": 503623.22
    },
    {
      "date": "2022-03-02",
      "equity": 503623.22
    },
    {
      "date": "2022-03-03",
      "equity": 503623.22
    },
    {
      "date": "2022-03-04",
      "equity": 503623.22
    },
    {
      "date": "2022-03-07",
      "equity": 503623.22
    },
    {
      "date": "2022-03-08",
      "equity": 503623.22
    },
    {
      "date": "2022-03-09",
      "equity": 503623.22
    },
    {
      "date": "2022-03-10",
      "equity": 503623.22
    },
    {
      "date": "2022-03-11",
      "equity": 503623.22
    },
    {
      "date": "2022-03-14",
      "equity": 503623.22
    },
    {
      "date": "2022-03-15",
      "equity": 503623.22
    },
    {
      "date": "2022-03-16",
      "equity": 503623.22
    },
    {
      "date": "2022-03-17",
      "equity": 503623.22
    },
    {
      "date": "2022-03-21",
      "equity": 510508.5
    },
    {
      "date": "2022-03-22",
      "equity": 509385.9
    },
    {
      "date": "2022-03-23",
      "equity": 511163.35
    },
    {
      "date": "2022-03-24",
      "equity": 512940.8
    },
    {
      "date": "2022-03-25",
      "equity": 508450.4
    },
    {
      "date": "2022-03-28",
      "equity": 509594.85
    },
    {
      "date": "2022-03-29",
      "equity": 509594.85
    },
    {
      "date": "2022-03-30",
      "equity": 509594.85
    },
    {
      "date": "2022-03-31",
      "equity": 509594.85
    },
    {
      "date": "2022-04-01",
      "equity": 509594.85
    },
    {
      "date": "2022-04-04",
      "equity": 515477.27
    },
    {
      "date": "2022-04-05",
      "equity": 515221.17
    },
    {
      "date": "2022-04-06",
      "equity": 513014.77
    },
    {
      "date": "2022-04-07",
      "equity": 510453.77
    },
    {
      "date": "2022-04-08",
      "equity": 513211.77
    },
    {
      "date": "2022-04-11",
      "equity": 510352.97
    },
    {
      "date": "2022-04-12",
      "equity": 510352.97
    },
    {
      "date": "2022-04-13",
      "equity": 510352.97
    },
    {
      "date": "2022-04-18",
      "equity": 510352.97
    },
    {
      "date": "2022-04-19",
      "equity": 510352.97
    },
    {
      "date": "2022-04-20",
      "equity": 510352.97
    },
    {
      "date": "2022-04-21",
      "equity": 510352.97
    },
    {
      "date": "2022-04-22",
      "equity": 510352.97
    },
    {
      "date": "2022-04-25",
      "equity": 510352.97
    },
    {
      "date": "2022-04-26",
      "equity": 511099.1
    },
    {
      "date": "2022-04-27",
      "equity": 509337.29
    },
    {
      "date": "2022-04-28",
      "equity": 514138.81
    },
    {
      "date": "2022-04-29",
      "equity": 516097.21
    },
    {
      "date": "2022-05-02",
      "equity": 513753.4
    },
    {
      "date": "2022-05-04",
      "equity": 513753.4
    },
    {
      "date": "2022-05-05",
      "equity": 513753.4
    },
    {
      "date": "2022-05-06",
      "equity": 513753.4
    },
    {
      "date": "2022-05-09",
      "equity": 513753.4
    },
    {
      "date": "2022-05-10",
      "equity": 513753.4
    },
    {
      "date": "2022-05-11",
      "equity": 513753.4
    },
    {
      "date": "2022-05-12",
      "equity": 513753.4
    },
    {
      "date": "2022-05-13",
      "equity": 513753.4
    },
    {
      "date": "2022-05-16",
      "equity": 513753.4
    },
    {
      "date": "2022-05-17",
      "equity": 513753.4
    },
    {
      "date": "2022-05-18",
      "equity": 513753.4
    },
    {
      "date": "2022-05-19",
      "equity": 513753.4
    },
    {
      "date": "2022-05-20",
      "equity": 513753.4
    },
    {
      "date": "2022-05-23",
      "equity": 513753.4
    },
    {
      "date": "2022-05-24",
      "equity": 513753.4
    },
    {
      "date": "2022-05-25",
      "equity": 513753.4
    },
    {
      "date": "2022-05-26",
      "equity": 513753.4
    },
    {
      "date": "2022-05-27",
      "equity": 513753.4
    },
    {
      "date": "2022-05-30",
      "equity": 513753.4
    },
    {
      "date": "2022-05-31",
      "equity": 513753.4
    },
    {
      "date": "2022-06-01",
      "equity": 513753.4
    },
    {
      "date": "2022-06-02",
      "equity": 513753.4
    },
    {
      "date": "2022-06-03",
      "equity": 513753.4
    },
    {
      "date": "2022-06-06",
      "equity": 513753.4
    },
    {
      "date": "2022-06-07",
      "equity": 513753.4
    },
    {
      "date": "2022-06-08",
      "equity": 513753.4
    },
    {
      "date": "2022-06-09",
      "equity": 513753.4
    },
    {
      "date": "2022-06-10",
      "equity": 513753.4
    },
    {
      "date": "2022-06-13",
      "equity": 513753.4
    },
    {
      "date": "2022-06-14",
      "equity": 513753.4
    },
    {
      "date": "2022-06-15",
      "equity": 513753.4
    },
    {
      "date": "2022-06-16",
      "equity": 513753.4
    },
    {
      "date": "2022-06-17",
      "equity": 513753.4
    },
    {
      "date": "2022-06-20",
      "equity": 513753.4
    },
    {
      "date": "2022-06-21",
      "equity": 513753.4
    },
    {
      "date": "2022-06-22",
      "equity": 513753.4
    },
    {
      "date": "2022-06-23",
      "equity": 513753.4
    },
    {
      "date": "2022-06-24",
      "equity": 513753.4
    },
    {
      "date": "2022-06-27",
      "equity": 513753.4
    },
    {
      "date": "2022-06-28",
      "equity": 513753.4
    },
    {
      "date": "2022-06-29",
      "equity": 513753.4
    },
    {
      "date": "2022-06-30",
      "equity": 513753.4
    },
    {
      "date": "2022-07-01",
      "equity": 513753.4
    },
    {
      "date": "2022-07-04",
      "equity": 513753.4
    },
    {
      "date": "2022-07-05",
      "equity": 513753.4
    },
    {
      "date": "2022-07-06",
      "equity": 513753.4
    },
    {
      "date": "2022-07-07",
      "equity": 513753.4
    },
    {
      "date": "2022-07-08",
      "equity": 513753.4
    },
    {
      "date": "2022-07-11",
      "equity": 513753.4
    },
    {
      "date": "2022-07-12",
      "equity": 513753.4
    },
    {
      "date": "2022-07-13",
      "equity": 513753.4
    },
    {
      "date": "2022-07-14",
      "equity": 513753.4
    },
    {
      "date": "2022-07-15",
      "equity": 513753.4
    },
    {
      "date": "2022-07-18",
      "equity": 513753.4
    },
    {
      "date": "2022-07-19",
      "equity": 513753.4
    },
    {
      "date": "2022-07-20",
      "equity": 513753.4
    },
    {
      "date": "2022-07-21",
      "equity": 513753.4
    },
    {
      "date": "2022-07-22",
      "equity": 513753.4
    },
    {
      "date": "2022-07-25",
      "equity": 513753.4
    },
    {
      "date": "2022-07-26",
      "equity": 513753.4
    },
    {
      "date": "2022-07-27",
      "equity": 513753.4
    },
    {
      "date": "2022-07-28",
      "equity": 513753.4
    },
    {
      "date": "2022-07-29",
      "equity": 513753.4
    },
    {
      "date": "2022-08-01",
      "equity": 513753.4
    },
    {
      "date": "2022-08-02",
      "equity": 513753.4
    },
    {
      "date": "2022-08-03",
      "equity": 513753.4
    },
    {
      "date": "2022-08-04",
      "equity": 513753.4
    },
    {
      "date": "2022-08-05",
      "equity": 513753.4
    },
    {
      "date": "2022-08-08",
      "equity": 513753.4
    },
    {
      "date": "2022-08-10",
      "equity": 513753.4
    },
    {
      "date": "2022-08-11",
      "equity": 513753.4
    },
    {
      "date": "2022-08-12",
      "equity": 513753.4
    },
    {
      "date": "2022-08-16",
      "equity": 513753.4
    },
    {
      "date": "2022-08-17",
      "equity": 513753.4
    },
    {
      "date": "2022-08-18",
      "equity": 513753.4
    },
    {
      "date": "2022-08-19",
      "equity": 513753.4
    },
    {
      "date": "2022-08-22",
      "equity": 513753.4
    },
    {
      "date": "2022-08-23",
      "equity": 513753.4
    },
    {
      "date": "2022-08-24",
      "equity": 513753.4
    },
    {
      "date": "2022-08-25",
      "equity": 513753.4
    },
    {
      "date": "2022-08-26",
      "equity": 513753.4
    },
    {
      "date": "2022-08-29",
      "equity": 513753.4
    },
    {
      "date": "2022-08-30",
      "equity": 513753.4
    },
    {
      "date": "2022-09-01",
      "equity": 513753.4
    },
    {
      "date": "2022-09-02",
      "equity": 513753.4
    },
    {
      "date": "2022-09-05",
      "equity": 513753.4
    },
    {
      "date": "2022-09-06",
      "equity": 514928.63
    },
    {
      "date": "2022-09-07",
      "equity": 515162.78
    },
    {
      "date": "2022-09-08",
      "equity": 515270.58
    },
    {
      "date": "2022-09-09",
      "equity": 512254.28
    },
    {
      "date": "2022-09-12",
      "equity": 513324.93
    },
    {
      "date": "2022-09-13",
      "equity": 516314.42
    },
    {
      "date": "2022-09-14",
      "equity": 516314.42
    },
    {
      "date": "2022-09-15",
      "equity": 516314.42
    },
    {
      "date": "2022-09-16",
      "equity": 516314.42
    },
    {
      "date": "2022-09-19",
      "equity": 516314.42
    },
    {
      "date": "2022-09-20",
      "equity": 516314.42
    },
    {
      "date": "2022-09-21",
      "equity": 516314.42
    },
    {
      "date": "2022-09-22",
      "equity": 516314.42
    },
    {
      "date": "2022-09-23",
      "equity": 516314.42
    },
    {
      "date": "2022-09-26",
      "equity": 516314.42
    },
    {
      "date": "2022-09-27",
      "equity": 516314.42
    },
    {
      "date": "2022-09-28",
      "equity": 516314.42
    },
    {
      "date": "2022-09-29",
      "equity": 516314.42
    },
    {
      "date": "2022-09-30",
      "equity": 516314.42
    },
    {
      "date": "2022-10-03",
      "equity": 516314.42
    },
    {
      "date": "2022-10-04",
      "equity": 516314.42
    },
    {
      "date": "2022-10-06",
      "equity": 516314.42
    },
    {
      "date": "2022-10-07",
      "equity": 516314.42
    },
    {
      "date": "2022-10-10",
      "equity": 516314.42
    },
    {
      "date": "2022-10-11",
      "equity": 516314.42
    },
    {
      "date": "2022-10-12",
      "equity": 516314.42
    },
    {
      "date": "2022-10-13",
      "equity": 516314.42
    },
    {
      "date": "2022-10-14",
      "equity": 516314.42
    },
    {
      "date": "2022-10-17",
      "equity": 516314.42
    },
    {
      "date": "2022-10-18",
      "equity": 516314.42
    },
    {
      "date": "2022-10-19",
      "equity": 516314.42
    },
    {
      "date": "2022-10-20",
      "equity": 516314.42
    },
    {
      "date": "2022-10-21",
      "equity": 516314.42
    },
    {
      "date": "2022-10-24",
      "equity": 516314.42
    },
    {
      "date": "2022-10-25",
      "equity": 516314.42
    },
    {
      "date": "2022-10-27",
      "equity": 516314.42
    },
    {
      "date": "2022-10-28",
      "equity": 516314.42
    },
    {
      "date": "2022-10-31",
      "equity": 516314.42
    },
    {
      "date": "2022-11-01",
      "equity": 516314.42
    },
    {
      "date": "2022-11-02",
      "equity": 512169.65
    },
    {
      "date": "2022-11-03",
      "equity": 508076.05
    },
    {
      "date": "2022-11-04",
      "equity": 512169.65
    },
    {
      "date": "2022-11-07",
      "equity": 522915.35
    },
    {
      "date": "2022-11-09",
      "equity": 523938.75
    },
    {
      "date": "2022-11-10",
      "equity": 523869.69
    },
    {
      "date": "2022-11-11",
      "equity": 523869.69
    },
    {
      "date": "2022-11-14",
      "equity": 523699.59
    },
    {
      "date": "2022-11-15",
      "equity": 527417.49
    },
    {
      "date": "2022-11-16",
      "equity": 525837.99
    },
    {
      "date": "2022-11-17",
      "equity": 527198.79
    },
    {
      "date": "2022-11-18",
      "equity": 527684.79
    },
    {
      "date": "2022-11-21",
      "equity": 531606.54
    },
    {
      "date": "2022-11-22",
      "equity": 531606.54
    },
    {
      "date": "2022-11-23",
      "equity": 531606.54
    },
    {
      "date": "2022-11-24",
      "equity": 531606.54
    },
    {
      "date": "2022-11-25",
      "equity": 531606.54
    },
    {
      "date": "2022-11-28",
      "equity": 531606.54
    },
    {
      "date": "2022-11-29",
      "equity": 531606.54
    },
    {
      "date": "2022-11-30",
      "equity": 531606.54
    },
    {
      "date": "2022-12-01",
      "equity": 528390.22
    },
    {
      "date": "2022-12-02",
      "equity": 520716.98
    },
    {
      "date": "2022-12-05",
      "equity": 520716.98
    },
    {
      "date": "2022-12-06",
      "equity": 520716.98
    },
    {
      "date": "2022-12-07",
      "equity": 520716.98
    },
    {
      "date": "2022-12-08",
      "equity": 520716.98
    },
    {
      "date": "2022-12-09",
      "equity": 520716.98
    },
    {
      "date": "2022-12-12",
      "equity": 520716.98
    },
    {
      "date": "2022-12-13",
      "equity": 520716.98
    },
    {
      "date": "2022-12-14",
      "equity": 520716.98
    },
    {
      "date": "2022-12-15",
      "equity": 520716.98
    },
    {
      "date": "2022-12-16",
      "equity": 520716.98
    },
    {
      "date": "2022-12-19",
      "equity": 520716.98
    },
    {
      "date": "2022-12-20",
      "equity": 520716.98
    },
    {
      "date": "2022-12-21",
      "equity": 520716.98
    },
    {
      "date": "2022-12-22",
      "equity": 520716.98
    },
    {
      "date": "2022-12-23",
      "equity": 520716.98
    },
    {
      "date": "2022-12-26",
      "equity": 520716.98
    },
    {
      "date": "2022-12-27",
      "equity": 520716.98
    },
    {
      "date": "2022-12-28",
      "equity": 520716.98
    },
    {
      "date": "2022-12-29",
      "equity": 520716.98
    },
    {
      "date": "2022-12-30",
      "equity": 520716.98
    },
    {
      "date": "2023-01-02",
      "equity": 520716.98
    },
    {
      "date": "2023-01-03",
      "equity": 520716.98
    },
    {
      "date": "2023-01-04",
      "equity": 520716.98
    },
    {
      "date": "2023-01-05",
      "equity": 520716.98
    },
    {
      "date": "2023-01-06",
      "equity": 520716.98
    },
    {
      "date": "2023-01-09",
      "equity": 520716.98
    },
    {
      "date": "2023-01-10",
      "equity": 520716.98
    },
    {
      "date": "2023-01-11",
      "equity": 520716.98
    },
    {
      "date": "2023-01-12",
      "equity": 520716.98
    },
    {
      "date": "2023-01-13",
      "equity": 520716.98
    },
    {
      "date": "2023-01-16",
      "equity": 520716.98
    },
    {
      "date": "2023-01-17",
      "equity": 520716.98
    },
    {
      "date": "2023-01-18",
      "equity": 520716.98
    },
    {
      "date": "2023-01-19",
      "equity": 520716.98
    },
    {
      "date": "2023-01-20",
      "equity": 520716.98
    },
    {
      "date": "2023-01-23",
      "equity": 520716.98
    },
    {
      "date": "2023-01-24",
      "equity": 520716.98
    },
    {
      "date": "2023-01-25",
      "equity": 520716.98
    },
    {
      "date": "2023-01-27",
      "equity": 520716.98
    },
    {
      "date": "2023-01-30",
      "equity": 520716.98
    },
    {
      "date": "2023-01-31",
      "equity": 520716.98
    },
    {
      "date": "2023-02-01",
      "equity": 520716.98
    },
    {
      "date": "2023-02-02",
      "equity": 520716.98
    },
    {
      "date": "2023-02-03",
      "equity": 520716.98
    },
    {
      "date": "2023-02-06",
      "equity": 520716.98
    },
    {
      "date": "2023-02-07",
      "equity": 520716.98
    },
    {
      "date": "2023-02-08",
      "equity": 520716.98
    },
    {
      "date": "2023-02-09",
      "equity": 520716.98
    },
    {
      "date": "2023-02-10",
      "equity": 520716.98
    },
    {
      "date": "2023-02-13",
      "equity": 520716.98
    },
    {
      "date": "2023-02-14",
      "equity": 520716.98
    },
    {
      "date": "2023-02-15",
      "equity": 520716.98
    },
    {
      "date": "2023-02-16",
      "equity": 520716.98
    },
    {
      "date": "2023-02-17",
      "equity": 520716.98
    },
    {
      "date": "2023-02-20",
      "equity": 520716.98
    },
    {
      "date": "2023-02-21",
      "equity": 520716.98
    },
    {
      "date": "2023-02-22",
      "equity": 520716.98
    },
    {
      "date": "2023-02-23",
      "equity": 520716.98
    },
    {
      "date": "2023-02-24",
      "equity": 520716.98
    },
    {
      "date": "2023-02-27",
      "equity": 520716.98
    },
    {
      "date": "2023-02-28",
      "equity": 520716.98
    },
    {
      "date": "2023-03-01",
      "equity": 520716.98
    },
    {
      "date": "2023-03-02",
      "equity": 520716.98
    },
    {
      "date": "2023-03-03",
      "equity": 520716.98
    },
    {
      "date": "2023-03-06",
      "equity": 520716.98
    },
    {
      "date": "2023-03-08",
      "equity": 520716.98
    },
    {
      "date": "2023-03-09",
      "equity": 520716.98
    },
    {
      "date": "2023-03-10",
      "equity": 520716.98
    },
    {
      "date": "2023-03-13",
      "equity": 520716.98
    },
    {
      "date": "2023-03-14",
      "equity": 520716.98
    },
    {
      "date": "2023-03-15",
      "equity": 520716.98
    },
    {
      "date": "2023-03-16",
      "equity": 520716.98
    },
    {
      "date": "2023-03-17",
      "equity": 520716.98
    },
    {
      "date": "2023-03-20",
      "equity": 520716.98
    },
    {
      "date": "2023-03-21",
      "equity": 520716.98
    },
    {
      "date": "2023-03-22",
      "equity": 520716.98
    },
    {
      "date": "2023-03-23",
      "equity": 520716.98
    },
    {
      "date": "2023-03-24",
      "equity": 520716.98
    },
    {
      "date": "2023-03-27",
      "equity": 520716.98
    },
    {
      "date": "2023-03-28",
      "equity": 520716.98
    },
    {
      "date": "2023-03-29",
      "equity": 520716.98
    },
    {
      "date": "2023-03-31",
      "equity": 520716.98
    },
    {
      "date": "2023-04-03",
      "equity": 520716.98
    },
    {
      "date": "2023-04-05",
      "equity": 520716.98
    },
    {
      "date": "2023-04-06",
      "equity": 520716.98
    },
    {
      "date": "2023-04-10",
      "equity": 520716.98
    },
    {
      "date": "2023-04-11",
      "equity": 520716.98
    },
    {
      "date": "2023-04-12",
      "equity": 520716.98
    },
    {
      "date": "2023-04-13",
      "equity": 520716.98
    },
    {
      "date": "2023-04-17",
      "equity": 520716.98
    },
    {
      "date": "2023-04-18",
      "equity": 520716.98
    },
    {
      "date": "2023-04-19",
      "equity": 520716.98
    },
    {
      "date": "2023-04-20",
      "equity": 520716.98
    },
    {
      "date": "2023-04-21",
      "equity": 520716.98
    },
    {
      "date": "2023-04-24",
      "equity": 520716.98
    },
    {
      "date": "2023-04-25",
      "equity": 520716.98
    },
    {
      "date": "2023-04-26",
      "equity": 520716.98
    },
    {
      "date": "2023-04-27",
      "equity": 520716.98
    },
    {
      "date": "2023-04-28",
      "equity": 520716.98
    },
    {
      "date": "2023-05-02",
      "equity": 520716.98
    },
    {
      "date": "2023-05-03",
      "equity": 520716.98
    },
    {
      "date": "2023-05-04",
      "equity": 520716.98
    },
    {
      "date": "2023-05-05",
      "equity": 520716.98
    },
    {
      "date": "2023-05-08",
      "equity": 520716.98
    },
    {
      "date": "2023-05-09",
      "equity": 520716.98
    },
    {
      "date": "2023-05-10",
      "equity": 520716.98
    },
    {
      "date": "2023-05-11",
      "equity": 517809.62
    },
    {
      "date": "2023-05-12",
      "equity": 516906.62
    },
    {
      "date": "2023-05-15",
      "equity": 530899.82
    },
    {
      "date": "2023-05-16",
      "equity": 537603.62
    },
    {
      "date": "2023-05-17",
      "equity": 534992.55
    },
    {
      "date": "2023-05-18",
      "equity": 534992.55
    },
    {
      "date": "2023-05-19",
      "equity": 534992.55
    },
    {
      "date": "2023-05-22",
      "equity": 537063.15
    },
    {
      "date": "2023-05-23",
      "equity": 540891.15
    },
    {
      "date": "2023-05-24",
      "equity": 544675.65
    },
    {
      "date": "2023-05-25",
      "equity": 551331.15
    },
    {
      "date": "2023-05-26",
      "equity": 556593.37
    },
    {
      "date": "2023-05-29",
      "equity": 557846.19
    },
    {
      "date": "2023-05-30",
      "equity": 556877.76
    },
    {
      "date": "2023-05-31",
      "equity": 556877.76
    },
    {
      "date": "2023-06-01",
      "equity": 556537.92
    },
    {
      "date": "2023-06-02",
      "equity": 558545.86
    },
    {
      "date": "2023-06-05",
      "equity": 560135.96
    },
    {
      "date": "2023-06-06",
      "equity": 560430.16
    },
    {
      "date": "2023-06-07",
      "equity": 568705.3
    },
    {
      "date": "2023-06-08",
      "equity": 571883.25
    },
    {
      "date": "2023-06-09",
      "equity": 571883.25
    },
    {
      "date": "2023-06-12",
      "equity": 571883.25
    },
    {
      "date": "2023-06-13",
      "equity": 571883.25
    },
    {
      "date": "2023-06-14",
      "equity": 571883.25
    },
    {
      "date": "2023-06-15",
      "equity": 571883.25
    },
    {
      "date": "2023-06-16",
      "equity": 571883.25
    },
    {
      "date": "2023-06-19",
      "equity": 570073.35
    },
    {
      "date": "2023-06-20",
      "equity": 568898.79
    },
    {
      "date": "2023-06-21",
      "equity": 565578.24
    },
    {
      "date": "2023-06-22",
      "equity": 563801.64
    },
    {
      "date": "2023-06-23",
      "equity": 556936.5
    },
    {
      "date": "2023-06-26",
      "equity": 556936.5
    },
    {
      "date": "2023-06-27",
      "equity": 556936.5
    },
    {
      "date": "2023-06-28",
      "equity": 556936.5
    },
    {
      "date": "2023-06-30",
      "equity": 556936.5
    },
    {
      "date": "2023-07-03",
      "equity": 556936.5
    },
    {
      "date": "2023-07-04",
      "equity": 556936.5
    },
    {
      "date": "2023-07-05",
      "equity": 556936.5
    },
    {
      "date": "2023-07-06",
      "equity": 556936.5
    },
    {
      "date": "2023-07-07",
      "equity": 553818.69
    },
    {
      "date": "2023-07-10",
      "equity": 553252.19
    },
    {
      "date": "2023-07-11",
      "equity": 568480.74
    },
    {
      "date": "2023-07-12",
      "equity": 563325.59
    },
    {
      "date": "2023-07-13",
      "equity": 557928.65
    },
    {
      "date": "2023-07-14",
      "equity": 559731.76
    },
    {
      "date": "2023-07-17",
      "equity": 556308.72
    },
    {
      "date": "2023-07-18",
      "equity": 557797.62
    },
    {
      "date": "2023-07-19",
      "equity": 566135.22
    },
    {
      "date": "2023-07-20",
      "equity": 566336.97
    },
    {
      "date": "2023-07-21",
      "equity": 566336.97
    },
    {
      "date": "2023-07-24",
      "equity": 566336.97
    },
    {
      "date": "2023-07-25",
      "equity": 566336.97
    },
    {
      "date": "2023-07-26",
      "equity": 566336.97
    },
    {
      "date": "2023-07-27",
      "equity": 566336.97
    },
    {
      "date": "2023-07-28",
      "equity": 566336.97
    },
    {
      "date": "2023-07-31",
      "equity": 575939.01
    },
    {
      "date": "2023-08-01",
      "equity": 577266.91
    },
    {
      "date": "2023-08-02",
      "equity": 576458.41
    },
    {
      "date": "2023-08-03",
      "equity": 572975.81
    },
    {
      "date": "2023-08-04",
      "equity": 573316.41
    },
    {
      "date": "2023-08-07",
      "equity": 572770.83
    },
    {
      "date": "2023-08-08",
      "equity": 572770.83
    },
    {
      "date": "2023-08-09",
      "equity": 572770.83
    },
    {
      "date": "2023-08-10",
      "equity": 572770.83
    },
    {
      "date": "2023-08-11",
      "equity": 572770.83
    },
    {
      "date": "2023-08-14",
      "equity": 572770.83
    },
    {
      "date": "2023-08-16",
      "equity": 571418.43
    },
    {
      "date": "2023-08-17",
      "equity": 577784.83
    },
    {
      "date": "2023-08-18",
      "equity": 609208.07
    },
    {
      "date": "2023-08-21",
      "equity": 609208.07
    },
    {
      "date": "2023-08-22",
      "equity": 609208.07
    },
    {
      "date": "2023-08-23",
      "equity": 609208.07
    },
    {
      "date": "2023-08-24",
      "equity": 609208.07
    },
    {
      "date": "2023-08-25",
      "equity": 609208.07
    },
    {
      "date": "2023-08-28",
      "equity": 609208.07
    },
    {
      "date": "2023-08-29",
      "equity": 609208.07
    },
    {
      "date": "2023-08-30",
      "equity": 609208.07
    },
    {
      "date": "2023-08-31",
      "equity": 609208.07
    },
    {
      "date": "2023-09-01",
      "equity": 607457.21
    },
    {
      "date": "2023-09-04",
      "equity": 606193.84
    },
    {
      "date": "2023-09-05",
      "equity": 616643.14
    },
    {
      "date": "2023-09-06",
      "equity": 621445.54
    },
    {
      "date": "2023-09-07",
      "equity": 618746.87
    },
    {
      "date": "2023-09-08",
      "equity": 618746.87
    },
    {
      "date": "2023-09-11",
      "equity": 618746.87
    },
    {
      "date": "2023-09-12",
      "equity": 618746.87
    },
    {
      "date": "2023-09-13",
      "equity": 618746.87
    },
    {
      "date": "2023-09-14",
      "equity": 627860.15
    },
    {
      "date": "2023-09-15",
      "equity": 627749.75
    },
    {
      "date": "2023-09-18",
      "equity": 624720.95
    },
    {
      "date": "2023-09-20",
      "equity": 639346.55
    },
    {
      "date": "2023-09-21",
      "equity": 633160.12
    },
    {
      "date": "2023-09-22",
      "equity": 633160.12
    },
    {
      "date": "2023-09-25",
      "equity": 633160.12
    },
    {
      "date": "2023-09-26",
      "equity": 633160.12
    },
    {
      "date": "2023-09-27",
      "equity": 638785.6
    },
    {
      "date": "2023-09-28",
      "equity": 634048.12
    },
    {
      "date": "2023-09-29",
      "equity": 634048.12
    },
    {
      "date": "2023-10-03",
      "equity": 634048.12
    },
    {
      "date": "2023-10-04",
      "equity": 634048.12
    },
    {
      "date": "2023-10-05",
      "equity": 634135.9
    },
    {
      "date": "2023-10-06",
      "equity": 634301.2
    },
    {
      "date": "2023-10-09",
      "equity": 631571.79
    },
    {
      "date": "2023-10-10",
      "equity": 631571.79
    },
    {
      "date": "2023-10-11",
      "equity": 631571.79
    },
    {
      "date": "2023-10-12",
      "equity": 631571.79
    },
    {
      "date": "2023-10-13",
      "equity": 631571.79
    },
    {
      "date": "2023-10-16",
      "equity": 625789.38
    },
    {
      "date": "2023-10-17",
      "equity": 625556.73
    },
    {
      "date": "2023-10-18",
      "equity": 622781.31
    },
    {
      "date": "2023-10-19",
      "equity": 629118.91
    },
    {
      "date": "2023-10-20",
      "equity": 633086.71
    },
    {
      "date": "2023-10-23",
      "equity": 623473.84
    },
    {
      "date": "2023-10-25",
      "equity": 623473.84
    },
    {
      "date": "2023-10-26",
      "equity": 624446.26
    },
    {
      "date": "2023-10-27",
      "equity": 637243.3
    },
    {
      "date": "2023-10-30",
      "equity": 631118.57
    },
    {
      "date": "2023-10-31",
      "equity": 631118.57
    },
    {
      "date": "2023-11-01",
      "equity": 631118.57
    },
    {
      "date": "2023-11-02",
      "equity": 631118.57
    },
    {
      "date": "2023-11-03",
      "equity": 631118.57
    },
    {
      "date": "2023-11-06",
      "equity": 631118.57
    },
    {
      "date": "2023-11-07",
      "equity": 631118.57
    },
    {
      "date": "2023-11-08",
      "equity": 631118.57
    },
    {
      "date": "2023-11-09",
      "equity": 631118.57
    },
    {
      "date": "2023-11-10",
      "equity": 631118.57
    },
    {
      "date": "2023-11-13",
      "equity": 631118.57
    },
    {
      "date": "2023-11-15",
      "equity": 631118.57
    },
    {
      "date": "2023-11-16",
      "equity": 631118.57
    },
    {
      "date": "2023-11-17",
      "equity": 631118.57
    },
    {
      "date": "2023-11-20",
      "equity": 631118.57
    },
    {
      "date": "2023-11-21",
      "equity": 631118.57
    },
    {
      "date": "2023-11-22",
      "equity": 631118.57
    },
    {
      "date": "2023-11-23",
      "equity": 631118.57
    },
    {
      "date": "2023-11-24",
      "equity": 631118.57
    },
    {
      "date": "2023-11-28",
      "equity": 631118.57
    },
    {
      "date": "2023-11-29",
      "equity": 631118.57
    },
    {
      "date": "2023-11-30",
      "equity": 631118.57
    },
    {
      "date": "2023-12-01",
      "equity": 631118.57
    },
    {
      "date": "2023-12-04",
      "equity": 631118.57
    },
    {
      "date": "2023-12-05",
      "equity": 631118.57
    },
    {
      "date": "2023-12-06",
      "equity": 631118.57
    },
    {
      "date": "2023-12-07",
      "equity": 631118.57
    },
    {
      "date": "2023-12-08",
      "equity": 631118.57
    },
    {
      "date": "2023-12-11",
      "equity": 631118.57
    },
    {
      "date": "2023-12-12",
      "equity": 631118.57
    },
    {
      "date": "2023-12-13",
      "equity": 631118.57
    },
    {
      "date": "2023-12-14",
      "equity": 658470.49
    },
    {
      "date": "2023-12-15",
      "equity": 653926.45
    },
    {
      "date": "2023-12-18",
      "equity": 653926.45
    },
    {
      "date": "2023-12-19",
      "equity": 653926.45
    },
    {
      "date": "2023-12-20",
      "equity": 653926.45
    },
    {
      "date": "2023-12-21",
      "equity": 653926.45
    },
    {
      "date": "2023-12-22",
      "equity": 659086.15
    },
    {
      "date": "2023-12-26",
      "equity": 659203.05
    },
    {
      "date": "2023-12-27",
      "equity": 665853.4
    },
    {
      "date": "2023-12-28",
      "equity": 671826.15
    },
    {
      "date": "2023-12-29",
      "equity": 670344.25
    },
    {
      "date": "2024-01-01",
      "equity": 668104.9
    },
    {
      "date": "2024-01-02",
      "equity": 668104.9
    },
    {
      "date": "2024-01-03",
      "equity": 668104.9
    },
    {
      "date": "2024-01-04",
      "equity": 668104.9
    },
    {
      "date": "2024-01-05",
      "equity": 665467.3
    },
    {
      "date": "2024-01-08",
      "equity": 658965.7
    },
    {
      "date": "2024-01-09",
      "equity": 661216.9
    },
    {
      "date": "2024-01-10",
      "equity": 660918.74
    },
    {
      "date": "2024-01-11",
      "equity": 663156.39
    },
    {
      "date": "2024-01-12",
      "equity": 677603.75
    },
    {
      "date": "2024-01-15",
      "equity": 677603.75
    },
    {
      "date": "2024-01-16",
      "equity": 677603.75
    },
    {
      "date": "2024-01-17",
      "equity": 677603.75
    },
    {
      "date": "2024-01-18",
      "equity": 677603.75
    },
    {
      "date": "2024-01-19",
      "equity": 695832.68
    },
    {
      "date": "2024-01-23",
      "equity": 680183.63
    },
    {
      "date": "2024-01-24",
      "equity": 678637.84
    },
    {
      "date": "2024-01-25",
      "equity": 662308.96
    },
    {
      "date": "2024-01-29",
      "equity": 669317.86
    },
    {
      "date": "2024-01-30",
      "equity": 662289.81
    },
    {
      "date": "2024-01-31",
      "equity": 673473.41
    },
    {
      "date": "2024-02-01",
      "equity": 675675.6
    },
    {
      "date": "2024-02-02",
      "equity": 677526.1
    },
    {
      "date": "2024-02-05",
      "equity": 674437.11
    },
    {
      "date": "2024-02-06",
      "equity": 674437.11
    },
    {
      "date": "2024-02-07",
      "equity": 671847.38
    },
    {
      "date": "2024-02-08",
      "equity": 692932.73
    },
    {
      "date": "2024-02-09",
      "equity": 689631.87
    },
    {
      "date": "2024-02-12",
      "equity": 689631.87
    },
    {
      "date": "2024-02-13",
      "equity": 689631.87
    },
    {
      "date": "2024-02-14",
      "equity": 689631.87
    },
    {
      "date": "2024-02-15",
      "equity": 688248.51
    },
    {
      "date": "2024-02-16",
      "equity": 692732.11
    },
    {
      "date": "2024-02-19",
      "equity": 692116.11
    },
    {
      "date": "2024-02-20",
      "equity": 695493.11
    },
    {
      "date": "2024-02-21",
      "equity": 695028.91
    },
    {
      "date": "2024-02-22",
      "equity": 690398.24
    },
    {
      "date": "2024-02-23",
      "equity": 690398.24
    },
    {
      "date": "2024-02-26",
      "equity": 686821.94
    },
    {
      "date": "2024-02-27",
      "equity": 693627.44
    },
    {
      "date": "2024-02-28",
      "equity": 694051.52
    },
    {
      "date": "2024-02-29",
      "equity": 689184.39
    },
    {
      "date": "2024-03-01",
      "equity": 686285.19
    },
    {
      "date": "2024-03-04",
      "equity": 683456.66
    },
    {
      "date": "2024-03-05",
      "equity": 683456.66
    },
    {
      "date": "2024-03-06",
      "equity": 691357.19
    },
    {
      "date": "2024-03-07",
      "equity": 693340.18
    },
    {
      "date": "2024-03-11",
      "equity": 710301.32
    },
    {
      "date": "2024-03-12",
      "equity": 709486.97
    },
    {
      "date": "2024-03-13",
      "equity": 708925.8
    },
    {
      "date": "2024-03-14",
      "equity": 717767.92
    },
    {
      "date": "2024-03-15",
      "equity": 720634.08
    },
    {
      "date": "2024-03-18",
      "equity": 735966.58
    },
    {
      "date": "2024-03-19",
      "equity": 722092.48
    },
    {
      "date": "2024-03-20",
      "equity": 723228.87
    },
    {
      "date": "2024-03-21",
      "equity": 721812.5
    },
    {
      "date": "2024-03-22",
      "equity": 721812.5
    },
    {
      "date": "2024-03-26",
      "equity": 721812.5
    },
    {
      "date": "2024-03-27",
      "equity": 721812.5
    },
    {
      "date": "2024-03-28",
      "equity": 721812.5
    },
    {
      "date": "2024-04-01",
      "equity": 721812.5
    },
    {
      "date": "2024-04-02",
      "equity": 721812.5
    },
    {
      "date": "2024-04-03",
      "equity": 721812.5
    },
    {
      "date": "2024-04-04",
      "equity": 727476.25
    },
    {
      "date": "2024-04-05",
      "equity": 721672.61
    },
    {
      "date": "2024-04-08",
      "equity": 725657.96
    },
    {
      "date": "2024-04-09",
      "equity": 718008.26
    },
    {
      "date": "2024-04-10",
      "equity": 730000.08
    },
    {
      "date": "2024-04-12",
      "equity": 732272.84
    },
    {
      "date": "2024-04-15",
      "equity": 732272.84
    },
    {
      "date": "2024-04-16",
      "equity": 732272.84
    },
    {
      "date": "2024-04-18",
      "equity": 732272.84
    },
    {
      "date": "2024-04-19",
      "equity": 732272.84
    },
    {
      "date": "2024-04-22",
      "equity": 743459.24
    },
    {
      "date": "2024-04-23",
      "equity": 744881.24
    },
    {
      "date": "2024-04-24",
      "equity": 741207.74
    },
    {
      "date": "2024-04-25",
      "equity": 756928.74
    },
    {
      "date": "2024-04-26",
      "equity": 757521.24
    },
    {
      "date": "2024-04-29",
      "equity": 755685.56
    },
    {
      "date": "2024-04-30",
      "equity": 755685.56
    },
    {
      "date": "2024-05-02",
      "equity": 755685.56
    },
    {
      "date": "2024-05-03",
      "equity": 755685.56
    },
    {
      "date": "2024-05-06",
      "equity": 755685.56
    },
    {
      "date": "2024-05-07",
      "equity": 755685.56
    },
    {
      "date": "2024-05-08",
      "equity": 762365.24
    },
    {
      "date": "2024-05-09",
      "equity": 760498.04
    },
    {
      "date": "2024-05-10",
      "equity": 768698.84
    },
    {
      "date": "2024-05-13",
      "equity": 768619.64
    },
    {
      "date": "2024-05-14",
      "equity": 778880.17
    },
    {
      "date": "2024-05-15",
      "equity": 776022.42
    },
    {
      "date": "2024-05-16",
      "equity": 791311.15
    },
    {
      "date": "2024-05-17",
      "equity": 818510.5
    },
    {
      "date": "2024-05-21",
      "equity": 815505.35
    },
    {
      "date": "2024-05-22",
      "equity": 816243.67
    },
    {
      "date": "2024-05-23",
      "equity": 833112.57
    },
    {
      "date": "2024-05-24",
      "equity": 834028.17
    },
    {
      "date": "2024-05-27",
      "equity": 827023.1
    },
    {
      "date": "2024-05-28",
      "equity": 819415.06
    },
    {
      "date": "2024-05-29",
      "equity": 821886.06
    },
    {
      "date": "2024-05-30",
      "equity": 818003.06
    },
    {
      "date": "2024-05-31",
      "equity": 809389.68
    },
    {
      "date": "2024-06-03",
      "equity": 809389.68
    },
    {
      "date": "2024-06-04",
      "equity": 809389.68
    },
    {
      "date": "2024-06-05",
      "equity": 846428.78
    },
    {
      "date": "2024-06-06",
      "equity": 857830.82
    },
    {
      "date": "2024-06-07",
      "equity": 877943.58
    },
    {
      "date": "2024-06-10",
      "equity": 867492.31
    },
    {
      "date": "2024-06-11",
      "equity": 878059.56
    },
    {
      "date": "2024-06-12",
      "equity": 878010.41
    },
    {
      "date": "2024-06-13",
      "equity": 886660.81
    },
    {
      "date": "2024-06-14",
      "equity": 887439.6
    },
    {
      "date": "2024-06-18",
      "equity": 887439.6
    },
    {
      "date": "2024-06-19",
      "equity": 887439.6
    },
    {
      "date": "2024-06-20",
      "equity": 887685.09
    },
    {
      "date": "2024-06-21",
      "equity": 887860.44
    },
    {
      "date": "2024-06-24",
      "equity": 891835.04
    },
    {
      "date": "2024-06-25",
      "equity": 896920.19
    },
    {
      "date": "2024-06-26",
      "equity": 910831.29
    },
    {
      "date": "2024-06-27",
      "equity": 920637.03
    },
    {
      "date": "2024-06-28",
      "equity": 927688.33
    },
    {
      "date": "2024-07-01",
      "equity": 934334.13
    },
    {
      "date": "2024-07-02",
      "equity": 924839.88
    },
    {
      "date": "2024-07-03",
      "equity": 924839.88
    },
    {
      "date": "2024-07-04",
      "equity": 924839.88
    },
    {
      "date": "2024-07-05",
      "equity": 924839.88
    },
    {
      "date": "2024-07-08",
      "equity": 924839.88
    },
    {
      "date": "2024-07-09",
      "equity": 924839.88
    },
    {
      "date": "2024-07-10",
      "equity": 922384.84
    },
    {
      "date": "2024-07-11",
      "equity": 920503.24
    },
    {
      "date": "2024-07-12",
      "equity": 920861.64
    },
    {
      "date": "2024-07-15",
      "equity": 918247.74
    },
    {
      "date": "2024-07-16",
      "equity": 918247.74
    },
    {
      "date": "2024-07-18",
      "equity": 918247.74
    },
    {
      "date": "2024-07-19",
      "equity": 899596.55
    },
    {
      "date": "2024-07-22",
      "equity": 899956.91
    },
    {
      "date": "2024-07-23",
      "equity": 870495.05
    },
    {
      "date": "2024-07-24",
      "equity": 875113.15
    },
    {
      "date": "2024-07-25",
      "equity": 876764.75
    },
    {
      "date": "2024-07-26",
      "equity": 903598.45
    },
    {
      "date": "2024-07-29",
      "equity": 918288.65
    },
    {
      "date": "2024-07-30",
      "equity": 923235.78
    },
    {
      "date": "2024-07-31",
      "equity": 920699.03
    },
    {
      "date": "2024-08-01",
      "equity": 920699.03
    },
    {
      "date": "2024-08-02",
      "equity": 920699.03
    },
    {
      "date": "2024-08-05",
      "equity": 920699.03
    },
    {
      "date": "2024-08-06",
      "equity": 909484.91
    },
    {
      "date": "2024-08-07",
      "equity": 937164.41
    },
    {
      "date": "2024-08-08",
      "equity": 928179.82
    },
    {
      "date": "2024-08-09",
      "equity": 953969.8
    },
    {
      "date": "2024-08-12",
      "equity": 962764.3
    },
    {
      "date": "2024-08-13",
      "equity": 960883.04
    },
    {
      "date": "2024-08-14",
      "equity": 960883.04
    },
    {
      "date": "2024-08-16",
      "equity": 960883.04
    },
    {
      "date": "2024-08-19",
      "equity": 960883.04
    },
    {
      "date": "2024-08-20",
      "equity": 960883.04
    },
    {
      "date": "2024-08-21",
      "equity": 960883.04
    },
    {
      "date": "2024-08-22",
      "equity": 965478.02
    },
    {
      "date": "2024-08-23",
      "equity": 973862.42
    },
    {
      "date": "2024-08-26",
      "equity": 976657.22
    },
    {
      "date": "2024-08-27",
      "equity": 980438.42
    },
    {
      "date": "2024-08-28",
      "equity": 994248.02
    },
    {
      "date": "2024-08-29",
      "equity": 989072.29
    },
    {
      "date": "2024-08-30",
      "equity": 989072.29
    },
    {
      "date": "2024-09-02",
      "equity": 989072.29
    },
    {
      "date": "2024-09-03",
      "equity": 989072.29
    },
    {
      "date": "2024-09-04",
      "equity": 989072.29
    },
    {
      "date": "2024-09-05",
      "equity": 1005571.74
    },
    {
      "date": "2024-09-06",
      "equity": 1002025.63
    },
    {
      "date": "2024-09-09",
      "equity": 1004363.83
    },
    {
      "date": "2024-09-10",
      "equity": 1005627.43
    },
    {
      "date": "2024-09-11",
      "equity": 1008723.58
    },
    {
      "date": "2024-09-12",
      "equity": 1023943.63
    },
    {
      "date": "2024-09-13",
      "equity": 1025539.29
    },
    {
      "date": "2024-09-16",
      "equity": 1023248.04
    },
    {
      "date": "2024-09-17",
      "equity": 1021534.92
    },
    {
      "date": "2024-09-18",
      "equity": 1021534.92
    },
    {
      "date": "2024-09-19",
      "equity": 1021534.92
    },
    {
      "date": "2024-09-20",
      "equity": 1021534.92
    },
    {
      "date": "2024-09-23",
      "equity": 1010391.36
    },
    {
      "date": "2024-09-24",
      "equity": 1021283.75
    },
    {
      "date": "2024-09-25",
      "equity": 1004795.75
    },
    {
      "date": "2024-09-26",
      "equity": 1006811.75
    },
    {
      "date": "2024-09-27",
      "equity": 1007915.75
    },
    {
      "date": "2024-09-30",
      "equity": 1003858.8
    },
    {
      "date": "2024-10-01",
      "equity": 1003858.8
    },
    {
      "date": "2024-10-03",
      "equity": 1003858.8
    },
    {
      "date": "2024-10-04",
      "equity": 992750.75
    },
    {
      "date": "2024-10-07",
      "equity": 983787.39
    },
    {
      "date": "2024-10-08",
      "equity": 996726.36
    },
    {
      "date": "2024-10-09",
      "equity": 989419.06
    },
    {
      "date": "2024-10-10",
      "equity": 989648.47
    },
    {
      "date": "2024-10-11",
      "equity": 992030.82
    },
    {
      "date": "2024-10-14",
      "equity": 991190.83
    },
    {
      "date": "2024-10-15",
      "equity": 991190.83
    },
    {
      "date": "2024-10-16",
      "equity": 991190.83
    },
    {
      "date": "2024-10-17",
      "equity": 991190.83
    },
    {
      "date": "2024-10-18",
      "equity": 991190.83
    },
    {
      "date": "2024-10-21",
      "equity": 991190.83
    },
    {
      "date": "2024-10-22",
      "equity": 985184.32
    },
    {
      "date": "2024-10-23",
      "equity": 985184.32
    },
    {
      "date": "2024-10-24",
      "equity": 985184.32
    },
    {
      "date": "2024-10-25",
      "equity": 987518.62
    },
    {
      "date": "2024-10-28",
      "equity": 1011180.92
    },
    {
      "date": "2024-10-29",
      "equity": 1014729.39
    },
    {
      "date": "2024-10-30",
      "equity": 1016073.95
    },
    {
      "date": "2024-10-31",
      "equity": 1008956.7
    },
    {
      "date": "2024-11-01",
      "equity": 1010277.25
    },
    {
      "date": "2024-11-04",
      "equity": 1001158.92
    },
    {
      "date": "2024-11-05",
      "equity": 1000364.31
    },
    {
      "date": "2024-11-06",
      "equity": 1007002.41
    },
    {
      "date": "2024-11-07",
      "equity": 1001474.86
    },
    {
      "date": "2024-11-08",
      "equity": 1001474.86
    },
    {
      "date": "2024-11-11",
      "equity": 1001474.86
    },
    {
      "date": "2024-11-12",
      "equity": 1001474.86
    },
    {
      "date": "2024-11-13",
      "equity": 1001474.86
    },
    {
      "date": "2024-11-14",
      "equity": 1001474.86
    },
    {
      "date": "2024-11-18",
      "equity": 1001474.86
    },
    {
      "date": "2024-11-19",
      "equity": 1011268.12
    },
    {
      "date": "2024-11-21",
      "equity": 1010880.67
    },
    {
      "date": "2024-11-22",
      "equity": 1012504.27
    },
    {
      "date": "2024-11-25",
      "equity": 1027264.27
    },
    {
      "date": "2024-11-26",
      "equity": 1025413.98
    },
    {
      "date": "2024-11-27",
      "equity": 1025413.98
    },
    {
      "date": "2024-11-28",
      "equity": 1025413.98
    },
    {
      "date": "2024-11-29",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-02",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-03",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-04",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-05",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-06",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-09",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-10",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-11",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-12",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-13",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-16",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-17",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-18",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-19",
      "equity": 1025413.98
    },
    {
      "date": "2024-12-20",
      "equity": 1011490.5
    },
    {
      "date": "2024-12-23",
      "equity": 1011490.5
    },
    {
      "date": "2024-12-24",
      "equity": 1011490.5
    },
    {
      "date": "2024-12-26",
      "equity": 1011490.5
    },
    {
      "date": "2024-12-27",
      "equity": 1011490.5
    },
    {
      "date": "2024-12-30",
      "equity": 1011490.5
    },
    {
      "date": "2024-12-31",
      "equity": 996208.53
    },
    {
      "date": "2025-01-01",
      "equity": 996208.53
    },
    {
      "date": "2025-01-02",
      "equity": 996208.53
    },
    {
      "date": "2025-01-03",
      "equity": 996208.53
    },
    {
      "date": "2025-01-06",
      "equity": 996208.53
    },
    {
      "date": "2025-01-07",
      "equity": 996208.53
    },
    {
      "date": "2025-01-08",
      "equity": 980303.45
    },
    {
      "date": "2025-01-09",
      "equity": 980303.45
    },
    {
      "date": "2025-01-10",
      "equity": 980303.45
    },
    {
      "date": "2025-01-13",
      "equity": 980303.45
    },
    {
      "date": "2025-01-14",
      "equity": 980303.45
    },
    {
      "date": "2025-01-15",
      "equity": 980303.45
    },
    {
      "date": "2025-01-16",
      "equity": 980303.45
    },
    {
      "date": "2025-01-17",
      "equity": 980303.45
    },
    {
      "date": "2025-01-20",
      "equity": 980303.45
    },
    {
      "date": "2025-01-21",
      "equity": 980303.45
    },
    {
      "date": "2025-01-22",
      "equity": 980303.45
    },
    {
      "date": "2025-01-23",
      "equity": 980303.45
    },
    {
      "date": "2025-01-24",
      "equity": 980303.45
    },
    {
      "date": "2025-01-27",
      "equity": 980303.45
    },
    {
      "date": "2025-01-28",
      "equity": 980303.45
    },
    {
      "date": "2025-01-29",
      "equity": 980303.45
    },
    {
      "date": "2025-01-30",
      "equity": 980303.45
    },
    {
      "date": "2025-01-31",
      "equity": 980303.45
    },
    {
      "date": "2025-02-03",
      "equity": 980303.45
    },
    {
      "date": "2025-02-04",
      "equity": 980303.45
    },
    {
      "date": "2025-02-05",
      "equity": 980303.45
    },
    {
      "date": "2025-02-06",
      "equity": 980303.45
    },
    {
      "date": "2025-02-07",
      "equity": 980303.45
    },
    {
      "date": "2025-02-10",
      "equity": 980303.45
    },
    {
      "date": "2025-02-11",
      "equity": 980303.45
    },
    {
      "date": "2025-02-12",
      "equity": 980303.45
    },
    {
      "date": "2025-02-13",
      "equity": 980303.45
    },
    {
      "date": "2025-02-14",
      "equity": 980303.45
    },
    {
      "date": "2025-02-17",
      "equity": 980303.45
    },
    {
      "date": "2025-02-18",
      "equity": 980303.45
    },
    {
      "date": "2025-02-19",
      "equity": 980303.45
    },
    {
      "date": "2025-02-20",
      "equity": 980303.45
    },
    {
      "date": "2025-02-21",
      "equity": 980303.45
    },
    {
      "date": "2025-02-24",
      "equity": 980303.45
    },
    {
      "date": "2025-02-25",
      "equity": 980303.45
    },
    {
      "date": "2025-02-27",
      "equity": 980303.45
    },
    {
      "date": "2025-02-28",
      "equity": 980303.45
    },
    {
      "date": "2025-03-03",
      "equity": 980303.45
    },
    {
      "date": "2025-03-04",
      "equity": 980303.45
    },
    {
      "date": "2025-03-05",
      "equity": 980303.45
    },
    {
      "date": "2025-03-06",
      "equity": 980303.45
    },
    {
      "date": "2025-03-07",
      "equity": 980303.45
    },
    {
      "date": "2025-03-10",
      "equity": 980303.45
    },
    {
      "date": "2025-03-11",
      "equity": 980303.45
    },
    {
      "date": "2025-03-12",
      "equity": 980303.45
    },
    {
      "date": "2025-03-13",
      "equity": 980303.45
    },
    {
      "date": "2025-03-17",
      "equity": 980303.45
    },
    {
      "date": "2025-03-18",
      "equity": 980303.45
    },
    {
      "date": "2025-03-19",
      "equity": 980303.45
    },
    {
      "date": "2025-03-20",
      "equity": 980303.45
    },
    {
      "date": "2025-03-21",
      "equity": 980303.45
    },
    {
      "date": "2025-03-24",
      "equity": 980303.45
    },
    {
      "date": "2025-03-25",
      "equity": 980303.45
    },
    {
      "date": "2025-03-26",
      "equity": 980303.45
    },
    {
      "date": "2025-03-27",
      "equity": 980303.45
    },
    {
      "date": "2025-03-28",
      "equity": 980303.45
    },
    {
      "date": "2025-04-01",
      "equity": 980303.45
    },
    {
      "date": "2025-04-02",
      "equity": 980303.45
    },
    {
      "date": "2025-04-03",
      "equity": 980303.45
    },
    {
      "date": "2025-04-04",
      "equity": 980303.45
    },
    {
      "date": "2025-04-07",
      "equity": 980303.45
    },
    {
      "date": "2025-04-08",
      "equity": 980303.45
    },
    {
      "date": "2025-04-09",
      "equity": 980303.45
    },
    {
      "date": "2025-04-11",
      "equity": 980303.45
    },
    {
      "date": "2025-04-15",
      "equity": 980303.45
    },
    {
      "date": "2025-04-16",
      "equity": 980303.45
    },
    {
      "date": "2025-04-17",
      "equity": 980303.45
    },
    {
      "date": "2025-04-21",
      "equity": 980303.45
    },
    {
      "date": "2025-04-22",
      "equity": 980303.45
    },
    {
      "date": "2025-04-23",
      "equity": 980303.45
    },
    {
      "date": "2025-04-24",
      "equity": 980303.45
    },
    {
      "date": "2025-04-25",
      "equity": 980303.45
    },
    {
      "date": "2025-04-28",
      "equity": 980303.45
    },
    {
      "date": "2025-04-29",
      "equity": 980303.45
    },
    {
      "date": "2025-04-30",
      "equity": 980303.45
    },
    {
      "date": "2025-05-02",
      "equity": 980303.45
    },
    {
      "date": "2025-05-05",
      "equity": 982356.35
    },
    {
      "date": "2025-05-06",
      "equity": 976303.85
    },
    {
      "date": "2025-05-07",
      "equity": 984808.85
    },
    {
      "date": "2025-05-08",
      "equity": 977878.85
    },
    {
      "date": "2025-05-09",
      "equity": 967011.64
    },
    {
      "date": "2025-05-12",
      "equity": 967011.64
    },
    {
      "date": "2025-05-13",
      "equity": 967011.64
    },
    {
      "date": "2025-05-14",
      "equity": 967011.64
    },
    {
      "date": "2025-05-15",
      "equity": 967011.64
    },
    {
      "date": "2025-05-16",
      "equity": 969390.64
    },
    {
      "date": "2025-05-19",
      "equity": 976645.24
    },
    {
      "date": "2025-05-20",
      "equity": 964961.56
    },
    {
      "date": "2025-05-21",
      "equity": 962115.76
    },
    {
      "date": "2025-05-22",
      "equity": 949577.32
    },
    {
      "date": "2025-05-23",
      "equity": 949191.62
    },
    {
      "date": "2025-05-26",
      "equity": 945775.42
    },
    {
      "date": "2025-05-27",
      "equity": 948105.37
    },
    {
      "date": "2025-05-28",
      "equity": 948105.37
    },
    {
      "date": "2025-05-29",
      "equity": 948105.37
    },
    {
      "date": "2025-05-30",
      "equity": 950556.48
    },
    {
      "date": "2025-06-02",
      "equity": 945406.08
    },
    {
      "date": "2025-06-03",
      "equity": 940708.18
    },
    {
      "date": "2025-06-04",
      "equity": 951043.18
    },
    {
      "date": "2025-06-05",
      "equity": 960404.98
    },
    {
      "date": "2025-06-06",
      "equity": 962678.69
    },
    {
      "date": "2025-06-09",
      "equity": 962678.69
    },
    {
      "date": "2025-06-10",
      "equity": 962678.69
    },
    {
      "date": "2025-06-11",
      "equity": 962678.69
    },
    {
      "date": "2025-06-12",
      "equity": 967687.28
    },
    {
      "date": "2025-06-13",
      "equity": 973369.62
    },
    {
      "date": "2025-06-16",
      "equity": 981742.42
    },
    {
      "date": "2025-06-17",
      "equity": 971701.37
    },
    {
      "date": "2025-06-18",
      "equity": 982583.92
    },
    {
      "date": "2025-06-19",
      "equity": 972961.02
    },
    {
      "date": "2025-06-20",
      "equity": 973042.96
    },
    {
      "date": "2025-06-23",
      "equity": 973042.96
    },
    {
      "date": "2025-06-24",
      "equity": 973042.96
    },
    {
      "date": "2025-06-25",
      "equity": 973042.96
    },
    {
      "date": "2025-06-26",
      "equity": 973042.96
    },
    {
      "date": "2025-06-27",
      "equity": 973042.96
    },
    {
      "date": "2025-06-30",
      "equity": 973042.96
    },
    {
      "date": "2025-07-01",
      "equity": 973042.96
    },
    {
      "date": "2025-07-02",
      "equity": 973042.96
    },
    {
      "date": "2025-07-03",
      "equity": 973042.96
    },
    {
      "date": "2025-07-04",
      "equity": 973042.96
    },
    {
      "date": "2025-07-07",
      "equity": 973042.96
    },
    {
      "date": "2025-07-08",
      "equity": 973042.96
    },
    {
      "date": "2025-07-09",
      "equity": 973042.96
    },
    {
      "date": "2025-07-10",
      "equity": 973042.96
    },
    {
      "date": "2025-07-11",
      "equity": 973042.96
    },
    {
      "date": "2025-07-14",
      "equity": 973042.96
    },
    {
      "date": "2025-07-15",
      "equity": 973042.96
    },
    {
      "date": "2025-07-16",
      "equity": 973042.96
    },
    {
      "date": "2025-07-17",
      "equity": 966598.12
    },
    {
      "date": "2025-07-18",
      "equity": 966391.72
    },
    {
      "date": "2025-07-21",
      "equity": 958268.48
    },
    {
      "date": "2025-07-22",
      "equity": 958268.48
    },
    {
      "date": "2025-07-23",
      "equity": 958268.48
    },
    {
      "date": "2025-07-24",
      "equity": 958268.48
    },
    {
      "date": "2025-07-25",
      "equity": 958268.48
    },
    {
      "date": "2025-07-28",
      "equity": 958268.48
    },
    {
      "date": "2025-07-29",
      "equity": 958268.48
    },
    {
      "date": "2025-07-30",
      "equity": 958268.48
    },
    {
      "date": "2025-07-31",
      "equity": 958268.48
    },
    {
      "date": "2025-08-01",
      "equity": 958268.48
    },
    {
      "date": "2025-08-04",
      "equity": 958268.48
    },
    {
      "date": "2025-08-05",
      "equity": 958268.48
    },
    {
      "date": "2025-08-06",
      "equity": 958268.48
    },
    {
      "date": "2025-08-07",
      "equity": 958268.48
    },
    {
      "date": "2025-08-08",
      "equity": 958268.48
    },
    {
      "date": "2025-08-11",
      "equity": 958268.48
    },
    {
      "date": "2025-08-12",
      "equity": 958268.48
    },
    {
      "date": "2025-08-13",
      "equity": 958268.48
    },
    {
      "date": "2025-08-14",
      "equity": 958268.48
    },
    {
      "date": "2025-08-18",
      "equity": 958268.48
    },
    {
      "date": "2025-08-19",
      "equity": 963186.98
    },
    {
      "date": "2025-08-20",
      "equity": 976576.23
    },
    {
      "date": "2025-08-21",
      "equity": 974303.23
    },
    {
      "date": "2025-08-22",
      "equity": 974303.23
    },
    {
      "date": "2025-08-25",
      "equity": 974303.23
    },
    {
      "date": "2025-08-26",
      "equity": 974303.23
    },
    {
      "date": "2025-08-28",
      "equity": 974303.23
    },
    {
      "date": "2025-08-29",
      "equity": 974303.23
    },
    {
      "date": "2025-09-01",
      "equity": 974303.23
    },
    {
      "date": "2025-09-02",
      "equity": 974303.23
    },
    {
      "date": "2025-09-03",
      "equity": 974303.23
    },
    {
      "date": "2025-09-04",
      "equity": 974303.23
    },
    {
      "date": "2025-09-05",
      "equity": 974303.23
    },
    {
      "date": "2025-09-08",
      "equity": 974303.23
    },
    {
      "date": "2025-09-09",
      "equity": 974303.23
    },
    {
      "date": "2025-09-10",
      "equity": 974303.23
    },
    {
      "date": "2025-09-11",
      "equity": 974303.23
    },
    {
      "date": "2025-09-12",
      "equity": 974303.23
    },
    {
      "date": "2025-09-15",
      "equity": 974303.23
    },
    {
      "date": "2025-09-16",
      "equity": 974303.23
    },
    {
      "date": "2025-09-17",
      "equity": 974303.23
    },
    {
      "date": "2025-09-18",
      "equity": 974303.23
    },
    {
      "date": "2025-09-19",
      "equity": 974303.23
    },
    {
      "date": "2025-09-22",
      "equity": 974303.23
    },
    {
      "date": "2025-09-23",
      "equity": 974303.23
    },
    {
      "date": "2025-09-24",
      "equity": 974303.23
    },
    {
      "date": "2025-09-25",
      "equity": 974303.23
    },
    {
      "date": "2025-09-26",
      "equity": 974303.23
    },
    {
      "date": "2025-09-29",
      "equity": 974303.23
    },
    {
      "date": "2025-09-30",
      "equity": 974026.87
    },
    {
      "date": "2025-10-01",
      "equity": 971164.57
    },
    {
      "date": "2025-10-03",
      "equity": 968687.38
    },
    {
      "date": "2025-10-06",
      "equity": 968687.38
    },
    {
      "date": "2025-10-07",
      "equity": 968687.38
    },
    {
      "date": "2025-10-08",
      "equity": 968687.38
    },
    {
      "date": "2025-10-09",
      "equity": 968687.38
    },
    {
      "date": "2025-10-10",
      "equity": 968687.38
    },
    {
      "date": "2025-10-13",
      "equity": 968687.38
    },
    {
      "date": "2025-10-14",
      "equity": 968687.38
    },
    {
      "date": "2025-10-15",
      "equity": 968687.38
    },
    {
      "date": "2025-10-16",
      "equity": 968687.38
    },
    {
      "date": "2025-10-17",
      "equity": 968687.38
    },
    {
      "date": "2025-10-20",
      "equity": 982420.35
    },
    {
      "date": "2025-10-21",
      "equity": 970033.41
    },
    {
      "date": "2025-10-23",
      "equity": 970033.41
    },
    {
      "date": "2025-10-24",
      "equity": 970033.41
    },
    {
      "date": "2025-10-27",
      "equity": 970033.41
    },
    {
      "date": "2025-10-28",
      "equity": 970033.41
    },
    {
      "date": "2025-10-29",
      "equity": 970033.41
    },
    {
      "date": "2025-10-30",
      "equity": 970033.41
    },
    {
      "date": "2025-10-31",
      "equity": 969155.92
    },
    {
      "date": "2025-11-03",
      "equity": 1036747.25
    },
    {
      "date": "2025-11-04",
      "equity": 1048995.48
    },
    {
      "date": "2025-11-06",
      "equity": 1048995.48
    },
    {
      "date": "2025-11-07",
      "equity": 1050109.92
    },
    {
      "date": "2025-11-10",
      "equity": 1044505.43
    },
    {
      "date": "2025-11-11",
      "equity": 1053330.13
    },
    {
      "date": "2025-11-12",
      "equity": 1054204.73
    },
    {
      "date": "2025-11-13",
      "equity": 1070936.93
    },
    {
      "date": "2025-11-14",
      "equity": 1055139.41
    },
    {
      "date": "2025-11-17",
      "equity": 1055139.41
    },
    {
      "date": "2025-11-18",
      "equity": 1051832.48
    },
    {
      "date": "2025-11-19",
      "equity": 1061754.48
    },
    {
      "date": "2025-11-20",
      "equity": 1089463.48
    },
    {
      "date": "2025-11-21",
      "equity": 1090552.48
    },
    {
      "date": "2025-11-24",
      "equity": 1104081.37
    },
    {
      "date": "2025-11-25",
      "equity": 1104081.37
    },
    {
      "date": "2025-11-26",
      "equity": 1104081.37
    },
    {
      "date": "2025-11-27",
      "equity": 1104081.37
    },
    {
      "date": "2025-11-28",
      "equity": 1104081.37
    },
    {
      "date": "2025-12-01",
      "equity": 1104081.37
    },
    {
      "date": "2025-12-02",
      "equity": 1104081.37
    },
    {
      "date": "2025-12-03",
      "equity": 1101909.85
    },
    {
      "date": "2025-12-04",
      "equity": 1096481.05
    },
    {
      "date": "2025-12-05",
      "equity": 1112847.85
    },
    {
      "date": "2025-12-08",
      "equity": 1104109.86
    },
    {
      "date": "2025-12-09",
      "equity": 1098454.86
    },
    {
      "date": "2025-12-10",
      "equity": 1091423.84
    },
    {
      "date": "2025-12-11",
      "equity": 1104695.12
    },
    {
      "date": "2025-12-12",
      "equity": 1101313.68
    },
    {
      "date": "2025-12-15",
      "equity": 1090117.0
    },
    {
      "date": "2025-12-16",
      "equity": 1088149.49
    },
    {
      "date": "2025-12-17",
      "equity": 1088149.49
    },
    {
      "date": "2025-12-18",
      "equity": 1075034.84
    },
    {
      "date": "2025-12-19",
      "equity": 1075034.84
    },
    {
      "date": "2025-12-22",
      "equity": 1078933.84
    },
    {
      "date": "2025-12-23",
      "equity": 1078968.84
    },
    {
      "date": "2025-12-24",
      "equity": 1075751.84
    },
    {
      "date": "2025-12-26",
      "equity": 1075751.84
    },
    {
      "date": "2025-12-29",
      "equity": 1075751.84
    },
    {
      "date": "2025-12-30",
      "equity": 1075751.84
    },
    {
      "date": "2025-12-31",
      "equity": 1091841.26
    },
    {
      "date": "2026-01-01",
      "equity": 1085073.63
    },
    {
      "date": "2026-01-02",
      "equity": 1085073.63
    },
    {
      "date": "2026-01-05",
      "equity": 1085073.63
    },
    {
      "date": "2026-01-06",
      "equity": 1085073.63
    },
    {
      "date": "2026-01-07",
      "equity": 1085073.63
    },
    {
      "date": "2026-01-08",
      "equity": 1085073.63
    },
    {
      "date": "2026-01-09",
      "equity": 1085073.63
    },
    {
      "date": "2026-01-12",
      "equity": 1085073.63
    },
    {
      "date": "2026-01-13",
      "equity": 1083484.35
    },
    {
      "date": "2026-01-14",
      "equity": 1100682.63
    },
    {
      "date": "2026-01-16",
      "equity": 1119072.87
    },
    {
      "date": "2026-01-19",
      "equity": 1117540.35
    },
    {
      "date": "2026-01-20",
      "equity": 1117641.37
    },
    {
      "date": "2026-01-21",
      "equity": 1117641.37
    },
    {
      "date": "2026-01-22",
      "equity": 1117641.37
    },
    {
      "date": "2026-01-23",
      "equity": 1117641.37
    },
    {
      "date": "2026-01-27",
      "equity": 1117641.37
    },
    {
      "date": "2026-01-28",
      "equity": 1117641.37
    },
    {
      "date": "2026-01-29",
      "equity": 1117641.37
    },
    {
      "date": "2026-01-30",
      "equity": 1117641.37
    },
    {
      "date": "2026-02-02",
      "equity": 1117641.37
    },
    {
      "date": "2026-02-03",
      "equity": 1117641.37
    },
    {
      "date": "2026-02-04",
      "equity": 1117641.37
    },
    {
      "date": "2026-02-05",
      "equity": 1119421.18
    },
    {
      "date": "2026-02-06",
      "equity": 1116186.28
    },
    {
      "date": "2026-02-09",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-10",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-11",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-12",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-13",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-16",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-17",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-18",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-19",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-20",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-23",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-24",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-25",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-26",
      "equity": 1115763.85
    },
    {
      "date": "2026-02-27",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-02",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-04",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-05",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-06",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-09",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-10",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-11",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-12",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-13",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-16",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-17",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-18",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-19",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-20",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-23",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-24",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-25",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-27",
      "equity": 1115763.85
    },
    {
      "date": "2026-03-30",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-01",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-02",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-06",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-07",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-08",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-09",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-10",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-13",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-15",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-16",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-17",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-20",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-21",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-22",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-23",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-24",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-27",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-28",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-29",
      "equity": 1115763.85
    },
    {
      "date": "2026-04-30",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-04",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-05",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-06",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-07",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-08",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-11",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-12",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-13",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-14",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-15",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-18",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-19",
      "equity": 1115763.85
    },
    {
      "date": "2026-05-20",
      "equity": 1119382.45
    },
    {
      "date": "2026-05-21",
      "equity": 1126538.15
    },
    {
      "date": "2026-05-22",
      "equity": 1126212.15
    },
    {
      "date": "2026-05-25",
      "equity": 1135584.65
    },
    {
      "date": "2026-05-26",
      "equity": 1135878.05
    },
    {
      "date": "2026-05-27",
      "equity": 1126527.83
    },
    {
      "date": "2026-05-29",
      "equity": 1123143.83
    },
    {
      "date": "2026-06-01",
      "equity": 1113201.75
    },
    {
      "date": "2026-06-02",
      "equity": 1113201.75
    },
    {
      "date": "2026-06-03",
      "equity": 1128070.29
    },
    {
      "date": "2026-06-04",
      "equity": 1124501.29
    },
    {
      "date": "2026-06-05",
      "equity": 1129274.29
    },
    {
      "date": "2026-06-08",
      "equity": 1133918.29
    },
    {
      "date": "2026-06-09",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-10",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-11",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-12",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-15",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-16",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-17",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-18",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-19",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-22",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-23",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-24",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-25",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-29",
      "equity": 1135029.16
    },
    {
      "date": "2026-06-30",
      "equity": 1135029.16
    },
    {
      "date": "2026-07-01",
      "equity": 1135029.16
    },
    {
      "date": "2026-07-02",
      "equity": 1135029.16
    },
    {
      "date": "2026-07-03",
      "equity": 1136079.9
    },
    {
      "date": "2026-07-06",
      "equity": 1144868.8
    },
    {
      "date": "2026-07-07",
      "equity": 1161710.1
    },
    {
      "date": "2026-07-08",
      "equity": 1136298.41
    },
    {
      "date": "2026-07-09",
      "equity": 1140349.16
    },
    {
      "date": "2026-07-10",
      "equity": 1161452.66
    },
    {
      "date": "2026-07-13",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-14",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-15",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-16",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-17",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-20",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-21",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-22",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-23",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-24",
      "equity": 1154347.62
    },
    {
      "date": "2026-07-27",
      "equity": 1173470.22
    },
    {
      "date": "2026-07-28",
      "equity": 1243084.04
    },
    {
      "date": "2026-07-29",
      "equity": 1260021.0
    },
    {
      "date": "2026-07-30",
      "equity": 1263400.2
    },
    {
      "date": "2026-07-31",
      "equity": 1271182.6
    },
    {
      "date": "2026-08-03",
      "equity": 1261970.0
    },
    {
      "date": "2026-08-04",
      "equity": 1261970.0
    },
    {
      "date": "2026-08-05",
      "equity": 1261970.0
    },
    {
      "date": "2026-08-06",
      "equity": 1261970.0
    },
    {
      "date": "2026-08-07",
      "equity": 1261970.0
    },
    {
      "date": "2026-08-10",
      "equity": 1261970.0
    },
    {
      "date": "2026-08-11",
      "equity": 1261970.0
    },
    {
      "date": "2026-08-12",
      "equity": 1261970.0
    },
    {
      "date": "2026-08-13",
      "equity": 1254027.17
    },
    {
      "date": "2026-08-14",
      "equity": 1279122.37
    },
    {
      "date": "2026-08-17",
      "equity": 1267931.77
    },
    {
      "date": "2026-08-18",
      "equity": 1266241.02
    },
    {
      "date": "2026-08-19",
      "equity": 1264197.36
    },
    {
      "date": "2026-08-20",
      "equity": 1264197.36
    },
    {
      "date": "2026-08-21",
      "equity": 1264197.36
    },
    {
      "date": "2026-08-24",
      "equity": 1264197.36
    },
    {
      "date": "2026-08-25",
      "equity": 1264197.36
    },
    {
      "date": "2026-08-26",
      "equity": 1264197.36
    },
    {
      "date": "2026-08-27",
      "equity": 1264197.36
    },
    {
      "date": "2026-08-28",
      "equity": 1260237.36
    },
    {
      "date": "2026-08-31",
      "equity": 1245456.0
    },
    {
      "date": "2026-09-01",
      "equity": 1250752.04
    },
    {
      "date": "2026-09-02",
      "equity": 1261348.37
    },
    {
      "date": "2026-09-03",
      "equity": 1253277.29
    },
    {
      "date": "2026-09-04",
      "equity": 1257852.18
    },
    {
      "date": "2026-09-07",
      "equity": 1257728.68
    },
    {
      "date": "2026-09-08",
      "equity": 1256271.38
    },
    {
      "date": "2026-09-09",
      "equity": 1258771.78
    },
    {
      "date": "2026-09-10",
      "equity": 1254819.08
    },
    {
      "date": "2026-09-11",
      "equity": 1235249.54
    },
    {
      "date": "2026-09-15",
      "equity": 1230374.91
    },
    {
      "date": "2026-09-16",
      "equity": 1230374.91
    },
    {
      "date": "2026-09-17",
      "equity": 1242060.87
    },
    {
      "date": "2026-09-18",
      "equity": 1266568.87
    },
    {
      "date": "2026-09-21",
      "equity": 1251915.56
    },
    {
      "date": "2026-09-22",
      "equity": 1245865.56
    },
    {
      "date": "2026-09-23",
      "equity": 1228646.23
    },
    {
      "date": "2026-09-24",
      "equity": 1228646.23
    },
    {
      "date": "2026-09-25",
      "equity": 1228646.23
    },
    {
      "date": "2026-09-28",
      "equity": 1228646.23
    },
    {
      "date": "2026-09-29",
      "equity": 1228646.23
    },
    {
      "date": "2026-09-30",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-01",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-05",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-06",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-07",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-08",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-09",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-12",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-13",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-14",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-15",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-16",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-19",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-21",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-22",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-23",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-26",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-27",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-28",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-29",
      "equity": 1228646.23
    },
    {
      "date": "2026-10-30",
      "equity": 1228646.23
    },
    {
      "date": "2026-11-02",
      "equity": 1228646.23
    },
    {
      "date": "2026-11-03",
      "equity": 1228646.23
    },
    {
      "date": "2026-11-04",
      "equity": 1228646.23
    },
    {
      "date": "2026-11-05",
      "equity": 1228646.23
    },
    {
      "date": "2026-11-06",
      "equity": 1228646.23
    },
    {
      "date": "2026-11-09",
      "equity": 1228646.23
    },
    {
      "date": "2026-11-11",
      "equity": 1228646.23
    }
  ]
};
window.__QTRADE_STATIC_DATA__ = {
  baseline: window.PRELOADED_EXPERIMENTS.baseline,
  scorecard: window.PRELOADED_EXPERIMENTS,
  trades: window.PRELOADED_TRADES,
  equity: window.PRELOADED_EQUITY
};
