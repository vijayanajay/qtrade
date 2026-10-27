// Auto-generated Static Contract for Zero-Server Local File Preview
// Generated for Baseline 7.2 Top 65 Liquid F&O Multi-Tier RS Leader Dip Engine, Acceleration Profit Ratchet & 3-Slot Elastic Sizing
window.PRELOADED_EXPERIMENTS = {
  "baseline": {
    "calmar_ratio": 2.26,
    "max_drawdown_pct": 8.52,
    "max_drawdown_rupees": 85769.61,
    "net_expectancy_atr": 0.4258,
    "cagr_pct": 19.29,
    "profit_factor": 3.63,
    "historical_positive_frequency": 72.32,
    "average_duration_days": 4.0,
    "annualized_sharpe": 1.68,
    "deflated_sharpe_ratio": 1.0,
    "sample_trade_count": 112,
    "oos_profitable_years": 4
  },
  "walk_forward_baseline": {
    "calmar_ratio": 1.58,
    "max_drawdown_pct": 11.6,
    "max_drawdown_rupees": 80631.49,
    "net_expectancy_atr": 0.344,
    "cagr_pct": 18.36,
    "profit_factor": 2.62,
    "historical_positive_frequency": 63.01,
    "average_duration_days": 3.7,
    "annualized_sharpe": 1.4,
    "deflated_sharpe_ratio": 1.0,
    "sample_trade_count": 73,
    "oos_profitable_years": 2
  },
  "alpha_decay": {
    "early_expectancy_atr": 0.3827,
    "recent_expectancy_atr": 0.2853,
    "delta_expectancy_atr": -0.0975,
    "decay_ratio": 0.75,
    "early_profit_factor": 2.26,
    "recent_profit_factor": 3.21,
    "early_trade_count": 44,
    "recent_trade_count": 29,
    "annual_breakdown": {
      "2024": {
        "sample_trade_count": 40,
        "net_expectancy_atr": 0.5022,
        "profit_factor": 2.84,
        "historical_positive_frequency": 65.0,
        "net_pnl_rupees": 185734.38
      },
      "2025": {
        "sample_trade_count": 13,
        "net_expectancy_atr": 0.4259,
        "profit_factor": 2.72,
        "historical_positive_frequency": 61.54,
        "net_pnl_rupees": 86085.81
      },
      "2026": {
        "sample_trade_count": 17,
        "net_expectancy_atr": 0.0937,
        "profit_factor": 3.07,
        "historical_positive_frequency": 64.71,
        "net_pnl_rupees": 76226.07
      }
    },
    "is_decay_acceptable": true,
    "decay_status": "PASSED",
    "decay_reason": "Alpha decay within acceptable limits"
  },
  "timestamp": "now",
  "architecture": "Baseline 7.2: Top 65 Liquid F&O Multi-Tier RS Leader Dip Engine, Acceleration Profit Ratchet & 3-Slot Elastic Sizing"
};
window.PRELOADED_TRADES = {
  "total_count": 112,
  "total_trades": 112,
  "trades": [
    {
      "trade_id": 0,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-01-07",
      "exit_date": "2022-01-13",
      "shares": 196,
      "buy_raw_price": 1815.45,
      "buy_fill_price": 1817.27,
      "low_t0": 1800.0,
      "highest_high": 1912.5,
      "sell_fill_price": 1870.74,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.36307624601147026,
      "entry_oi_change_pct": 7.387694690308858,
      "rs_sector_63d": 0.0,
      "atr14": 32.77857142857143,
      "gross_gain": 10481.01,
      "gross_loss": 0.0,
      "net_pnl": 9678.55,
      "net_pnl_in_atr": 1.5065,
      "total_statutory_charges": 802.46
    },
    {
      "trade_id": 1,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-04",
      "exit_date": "2022-04-11",
      "shares": 444,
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
      "gross_gain": 1419.91,
      "gross_loss": 0.0,
      "net_pnl": 853.45,
      "net_pnl_in_atr": 0.0971,
      "total_statutory_charges": 566.46
    },
    {
      "trade_id": 2,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 1623,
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
      "gross_gain": 3807.56,
      "gross_loss": 0.0,
      "net_pnl": 2994.83,
      "net_pnl_in_atr": 0.4177,
      "total_statutory_charges": 812.73
    },
    {
      "trade_id": 3,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 165,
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
      "gross_gain": 226.55,
      "gross_loss": 0.0,
      "net_pnl": -99.28,
      "net_pnl_in_atr": -0.0317,
      "total_statutory_charges": 325.83
    },
    {
      "trade_id": 4,
      "symbol": "BANKBARODA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 2548,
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
      "gross_gain": 16690.93,
      "gross_loss": 0.0,
      "net_pnl": 15656.7,
      "net_pnl_in_atr": 1.4091,
      "total_statutory_charges": 1034.23
    },
    {
      "trade_id": 5,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 184,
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
      "gross_gain": 222.27,
      "gross_loss": 0.0,
      "net_pnl": 98.42,
      "net_pnl_in_atr": 0.0666,
      "total_statutory_charges": 123.85
    },
    {
      "trade_id": 6,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-26",
      "exit_date": "2023-05-30",
      "shares": 191,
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
      "gross_gain": 9821.6,
      "gross_loss": 0.0,
      "net_pnl": 8766.98,
      "net_pnl_in_atr": 1.4702,
      "total_statutory_charges": 1054.62
    },
    {
      "trade_id": 7,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-01",
      "exit_date": "2023-06-08",
      "shares": 2056,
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
      "gross_gain": 16914.81,
      "gross_loss": 0.0,
      "net_pnl": 15831.79,
      "net_pnl_in_atr": 1.6371,
      "total_statutory_charges": 1083.02
    },
    {
      "trade_id": 8,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-02",
      "exit_date": "2023-06-09",
      "shares": 332,
      "buy_raw_price": 175.9,
      "buy_fill_price": 176.08,
      "low_t0": 171.85,
      "highest_high": 184.35,
      "sell_fill_price": 182.7,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.4013761467866829,
      "entry_oi_change_pct": -2.4090541632983022,
      "rs_sector_63d": -36.88596666772913,
      "atr14": 2.9392857142857167,
      "gross_gain": 2199.2,
      "gross_loss": 0.0,
      "net_pnl": 2067.0,
      "net_pnl_in_atr": 2.1182,
      "total_statutory_charges": 132.2
    },
    {
      "trade_id": 9,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-21",
      "exit_date": "2023-06-23",
      "shares": 52,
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
      "gross_loss": 7891.1,
      "net_pnl": -8982.14,
      "net_pnl_in_atr": -1.2132,
      "total_statutory_charges": 1091.04
    },
    {
      "trade_id": 10,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-23",
      "exit_date": "2023-06-23",
      "shares": 25,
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
      "gross_loss": 1790.81,
      "net_pnl": -1922.0,
      "net_pnl_in_atr": -1.1093,
      "total_statutory_charges": 131.19
    },
    {
      "trade_id": 11,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-07",
      "exit_date": "2023-07-14",
      "shares": 113,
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
      "gross_gain": 4651.08,
      "gross_loss": 0.0,
      "net_pnl": 3572.83,
      "net_pnl_in_atr": 0.217,
      "total_statutory_charges": 1078.25
    },
    {
      "trade_id": 12,
      "symbol": "HINDUNILVR",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-13",
      "exit_date": "2023-07-19",
      "shares": 23,
      "buy_raw_price": 2684.95,
      "buy_fill_price": 2687.63,
      "low_t0": 2642.5,
      "highest_high": 2703.2,
      "sell_fill_price": 2668.93,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.11781646812405934,
      "entry_oi_change_pct": -2.6803441429516877,
      "rs_sector_63d": 10.696522363909652,
      "atr14": 45.97857142857145,
      "gross_gain": 0.0,
      "gross_loss": 430.21,
      "net_pnl": -567.14,
      "net_pnl_in_atr": -0.5363,
      "total_statutory_charges": 136.93
    },
    {
      "trade_id": 13,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-17",
      "exit_date": "2023-07-20",
      "shares": 1816,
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
      "gross_gain": 7030.73,
      "gross_loss": 0.0,
      "net_pnl": 6262.1,
      "net_pnl_in_atr": 0.881,
      "total_statutory_charges": 768.63
    },
    {
      "trade_id": 14,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-31",
      "exit_date": "2023-08-03",
      "shares": 108,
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
      "gross_gain": 9920.88,
      "gross_loss": 0.0,
      "net_pnl": 8944.73,
      "net_pnl_in_atr": 0.7104,
      "total_statutory_charges": 976.15
    },
    {
      "trade_id": 15,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-16",
      "exit_date": "2023-08-18",
      "shares": 204,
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
      "gross_gain": 41552.76,
      "gross_loss": 0.0,
      "net_pnl": 40397.82,
      "net_pnl_in_atr": 2.8791,
      "total_statutory_charges": 1154.94
    },
    {
      "trade_id": 16,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-01",
      "exit_date": "2023-09-07",
      "shares": 476,
      "buy_raw_price": 1112.0,
      "buy_fill_price": 1113.11,
      "low_t0": 1101.7,
      "highest_high": 1149.0,
      "sell_fill_price": 1133.7,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.11694854264112857,
      "entry_oi_change_pct": -77.2355469291557,
      "rs_sector_63d": 6.273705288234199,
      "atr14": 18.889285714285702,
      "gross_gain": 9799.89,
      "gross_loss": 0.0,
      "net_pnl": 8612.19,
      "net_pnl_in_atr": 0.9578,
      "total_statutory_charges": 1187.7
    },
    {
      "trade_id": 17,
      "symbol": "ADANIPORTS",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-04",
      "exit_date": "2023-09-08",
      "shares": 91,
      "buy_raw_price": 807.55,
      "buy_fill_price": 808.36,
      "low_t0": 779.65,
      "highest_high": 828.8,
      "sell_fill_price": 824.17,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6691682301430057,
      "entry_oi_change_pct": 2.2433097752719764,
      "rs_sector_63d": -0.18881409801572602,
      "atr14": 28.339285714285705,
      "gross_gain": 1438.93,
      "gross_loss": 0.0,
      "net_pnl": 1273.96,
      "net_pnl_in_atr": 0.494,
      "total_statutory_charges": 164.97
    },
    {
      "trade_id": 18,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-14",
      "exit_date": "2023-09-21",
      "shares": 107,
      "buy_raw_price": 5067.95,
      "buy_fill_price": 5073.02,
      "low_t0": 4849.45,
      "highest_high": 5358.55,
      "sell_fill_price": 5204.55,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2765991196414712,
      "entry_oi_change_pct": 7.459867799811143,
      "rs_sector_63d": 17.7116605477948,
      "atr14": 120.31785714285726,
      "gross_gain": 14073.93,
      "gross_loss": 0.0,
      "net_pnl": 12852.97,
      "net_pnl_in_atr": 0.9984,
      "total_statutory_charges": 1220.96
    },
    {
      "trade_id": 19,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-27",
      "exit_date": "2023-09-28",
      "shares": 495,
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
      "gross_gain": 2234.36,
      "gross_loss": 0.0,
      "net_pnl": 991.91,
      "net_pnl_in_atr": 0.1371,
      "total_statutory_charges": 1242.45
    },
    {
      "trade_id": 20,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-19",
      "exit_date": "2023-10-23",
      "shares": 77,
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
      "gross_gain": 1771.0,
      "gross_loss": 0.0,
      "net_pnl": 784.18,
      "net_pnl_in_atr": 0.0711,
      "total_statutory_charges": 986.82
    },
    {
      "trade_id": 21,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-26",
      "exit_date": "2023-10-30",
      "shares": 1937,
      "buy_raw_price": 230.85,
      "buy_fill_price": 231.08,
      "low_t0": 228.35,
      "highest_high": 238.45,
      "sell_fill_price": 234.7,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.06464124111155323,
      "entry_oi_change_pct": -24.851518184851518,
      "rs_sector_63d": 12.865105151602533,
      "atr14": 4.689285714285715,
      "gross_gain": 7010.29,
      "gross_loss": 0.0,
      "net_pnl": 6008.24,
      "net_pnl_in_atr": 0.6615,
      "total_statutory_charges": 1002.05
    },
    {
      "trade_id": 22,
      "symbol": "RECLTD",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-27",
      "exit_date": "2023-10-30",
      "shares": 675,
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
      "gross_gain": 724.27,
      "gross_loss": 0.0,
      "net_pnl": 322.58,
      "net_pnl_in_atr": 0.0495,
      "total_statutory_charges": 401.69
    },
    {
      "trade_id": 23,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-14",
      "exit_date": "2023-12-15",
      "shares": 281,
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
      "gross_gain": 27126.05,
      "gross_loss": 0.0,
      "net_pnl": 25843.91,
      "net_pnl_in_atr": 1.9696,
      "total_statutory_charges": 1282.14
    },
    {
      "trade_id": 24,
      "symbol": "M&M",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-22",
      "exit_date": "2023-12-29",
      "shares": 116,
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
      "gross_gain": 9963.24,
      "gross_loss": 0.0,
      "net_pnl": 9532.27,
      "net_pnl_in_atr": 1.9835,
      "total_statutory_charges": 430.97
    },
    {
      "trade_id": 25,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-22",
      "exit_date": "2024-01-01",
      "shares": 231,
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
      "gross_gain": 3434.99,
      "gross_loss": 0.0,
      "net_pnl": 2388.26,
      "net_pnl_in_atr": 0.1591,
      "total_statutory_charges": 1046.73
    },
    {
      "trade_id": 26,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-05",
      "exit_date": "2024-01-11",
      "shares": 381,
      "buy_raw_price": 1254.9,
      "buy_fill_price": 1256.15,
      "low_t0": 1231.7,
      "highest_high": 1271.85,
      "sell_fill_price": 1248.15,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.41282565130228155,
      "entry_oi_change_pct": 0.5815243929506814,
      "rs_sector_63d": -9.148865548609999,
      "atr14": 36.28928571428571,
      "gross_gain": 0.0,
      "gross_loss": 3049.87,
      "net_pnl": -4110.36,
      "net_pnl_in_atr": -0.2973,
      "total_statutory_charges": 1060.49
    },
    {
      "trade_id": 27,
      "symbol": "M&M",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-10",
      "exit_date": "2024-01-12",
      "shares": 117,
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
      "gross_loss": 4715.68,
      "net_pnl": -5138.96,
      "net_pnl_in_atr": -1.1352,
      "total_statutory_charges": 423.28
    },
    {
      "trade_id": 28,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-23",
      "shares": 4522,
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
      "gross_gain": 2349.18,
      "gross_loss": 0.0,
      "net_pnl": 1033.92,
      "net_pnl_in_atr": 0.0485,
      "total_statutory_charges": 1315.26
    },
    {
      "trade_id": 29,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-24",
      "shares": 306,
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
      "gross_gain": 206.55,
      "gross_loss": 0.0,
      "net_pnl": 46.36,
      "net_pnl_in_atr": 0.0308,
      "total_statutory_charges": 160.19
    },
    {
      "trade_id": 30,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-25",
      "exit_date": "2024-01-25",
      "shares": 203,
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
      "gross_loss": 16721.81,
      "net_pnl": -18015.71,
      "net_pnl_in_atr": -1.1157,
      "total_statutory_charges": 1293.9
    },
    {
      "trade_id": 31,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-29",
      "exit_date": "2024-02-05",
      "shares": 421,
      "buy_raw_price": 1250.0,
      "buy_fill_price": 1251.25,
      "low_t0": 1221.0,
      "highest_high": 1320.0,
      "sell_fill_price": 1276.26,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 23.40833425209469,
      "atr14": 34.546428571428564,
      "gross_gain": 10529.21,
      "gross_loss": 0.0,
      "net_pnl": 9347.57,
      "net_pnl_in_atr": 0.6427,
      "total_statutory_charges": 1181.64
    },
    {
      "trade_id": 32,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-01",
      "exit_date": "2024-02-05",
      "shares": 38,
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
      "gross_gain": 469.34,
      "gross_loss": 0.0,
      "net_pnl": 207.72,
      "net_pnl_in_atr": 0.0607,
      "total_statutory_charges": 261.62
    },
    {
      "trade_id": 33,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-07",
      "exit_date": "2024-02-09",
      "shares": 157,
      "buy_raw_price": 2964.9,
      "buy_fill_price": 2967.86,
      "low_t0": 2907.05,
      "highest_high": 3132.0,
      "sell_fill_price": 3056.81,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.21801957105910502,
      "entry_oi_change_pct": 3.078358208955224,
      "rs_sector_63d": 0.6628971493676445,
      "atr14": 96.17499999999998,
      "gross_gain": 13964.38,
      "gross_loss": 0.0,
      "net_pnl": 12914.35,
      "net_pnl_in_atr": 0.8553,
      "total_statutory_charges": 1050.03
    },
    {
      "trade_id": 34,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-15",
      "exit_date": "2024-02-22",
      "shares": 48,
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
      "gross_gain": 1888.52,
      "gross_loss": 0.0,
      "net_pnl": 836.24,
      "net_pnl_in_atr": 0.0721,
      "total_statutory_charges": 1052.28
    },
    {
      "trade_id": 35,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-26",
      "exit_date": "2024-02-29",
      "shares": 426,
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
      "gross_loss": 633.93,
      "net_pnl": -1692.9,
      "net_pnl_in_atr": -0.1642,
      "total_statutory_charges": 1058.97
    },
    {
      "trade_id": 36,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-28",
      "exit_date": "2024-03-04",
      "shares": 115,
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
      "gross_loss": 3682.3,
      "net_pnl": -4105.73,
      "net_pnl_in_atr": -1.1751,
      "total_statutory_charges": 423.43
    },
    {
      "trade_id": 37,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-07",
      "exit_date": "2024-03-11",
      "shares": 49,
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
      "gross_gain": 16079.35,
      "gross_loss": 0.0,
      "net_pnl": 15638.64,
      "net_pnl_in_atr": 2.8807,
      "total_statutory_charges": 440.71
    },
    {
      "trade_id": 38,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-06",
      "exit_date": "2024-03-13",
      "shares": 292,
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
      "gross_gain": 6569.12,
      "gross_loss": 0.0,
      "net_pnl": 5514.5,
      "net_pnl_in_atr": 0.5719,
      "total_statutory_charges": 1054.62
    },
    {
      "trade_id": 39,
      "symbol": "TATASTEEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-15",
      "exit_date": "2024-03-20",
      "shares": 1374,
      "buy_raw_price": 142.9,
      "buy_fill_price": 143.04,
      "low_t0": 138.35,
      "highest_high": 152.45,
      "sell_fill_price": 148.47,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5616005615966272,
      "entry_oi_change_pct": 2.591264667535854,
      "rs_sector_63d": -11.843144449852122,
      "atr14": 5.107142857142857,
      "gross_gain": 7456.84,
      "gross_loss": 0.0,
      "net_pnl": 7012.31,
      "net_pnl_in_atr": 0.9993,
      "total_statutory_charges": 444.53
    },
    {
      "trade_id": 40,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-14",
      "exit_date": "2024-03-21",
      "shares": 351,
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
      "gross_gain": 3022.51,
      "gross_loss": 0.0,
      "net_pnl": 1934.87,
      "net_pnl_in_atr": 0.0923,
      "total_statutory_charges": 1087.64
    },
    {
      "trade_id": 41,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-05",
      "exit_date": "2024-04-10",
      "shares": 44,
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
      "gross_gain": 788.02,
      "gross_loss": 0.0,
      "net_pnl": 348.61,
      "net_pnl_in_atr": 0.0592,
      "total_statutory_charges": 439.41
    },
    {
      "trade_id": 42,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-04",
      "exit_date": "2024-04-12",
      "shares": 125,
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
      "gross_gain": 11981.25,
      "gross_loss": 0.0,
      "net_pnl": 10870.4,
      "net_pnl_in_atr": 0.7621,
      "total_statutory_charges": 1110.85
    },
    {
      "trade_id": 43,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-22",
      "exit_date": "2024-04-29",
      "shares": 858,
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
      "gross_gain": 26576.51,
      "gross_loss": 0.0,
      "net_pnl": 25432.24,
      "net_pnl_in_atr": 2.0666,
      "total_statutory_charges": 1144.27
    },
    {
      "trade_id": 44,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-08",
      "exit_date": "2024-05-15",
      "shares": 52,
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
      "gross_gain": 18207.18,
      "gross_loss": 0.0,
      "net_pnl": 16754.77,
      "net_pnl_in_atr": 1.0375,
      "total_statutory_charges": 1452.41
    },
    {
      "trade_id": 45,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-14",
      "exit_date": "2024-05-17",
      "shares": 377,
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
      "gross_gain": 7277.7,
      "gross_loss": 0.0,
      "net_pnl": 7080.82,
      "net_pnl_in_atr": 2.8832,
      "total_statutory_charges": 196.88
    },
    {
      "trade_id": 46,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-16",
      "exit_date": "2024-05-17",
      "shares": 58,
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
      "gross_gain": 40077.71,
      "gross_loss": 0.0,
      "net_pnl": 38999.42,
      "net_pnl_in_atr": 2.8828,
      "total_statutory_charges": 1078.29
    },
    {
      "trade_id": 47,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-17",
      "exit_date": "2024-05-24",
      "shares": 21,
      "buy_raw_price": 8891.0,
      "buy_fill_price": 8899.89,
      "low_t0": 8710.0,
      "highest_high": 9024.0,
      "sell_fill_price": 8939.25,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.48186116762563813,
      "entry_oi_change_pct": 2.879808737231037,
      "rs_sector_63d": -3.2750293052332857,
      "atr14": 253.92500000000032,
      "gross_gain": 826.54,
      "gross_loss": 0.0,
      "net_pnl": 410.32,
      "net_pnl_in_atr": 0.0769,
      "total_statutory_charges": 416.22
    },
    {
      "trade_id": 48,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-23",
      "exit_date": "2024-05-27",
      "shares": 158,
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
      "gross_gain": 705.38,
      "gross_loss": 0.0,
      "net_pnl": 312.55,
      "net_pnl_in_atr": 0.0979,
      "total_statutory_charges": 392.83
    },
    {
      "trade_id": 49,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-21",
      "exit_date": "2024-05-28",
      "shares": 34,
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
      "gross_gain": 6563.01,
      "gross_loss": 0.0,
      "net_pnl": 5603.14,
      "net_pnl_in_atr": 0.5485,
      "total_statutory_charges": 959.87
    },
    {
      "trade_id": 50,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-28",
      "exit_date": "2024-05-31",
      "shares": 1829,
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
      "gross_loss": 17621.23,
      "net_pnl": -18353.08,
      "net_pnl_in_atr": -1.0619,
      "total_statutory_charges": 731.85
    },
    {
      "trade_id": 51,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-06",
      "shares": 359,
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
      "gross_gain": 21110.28,
      "gross_loss": 0.0,
      "net_pnl": 20587.64,
      "net_pnl_in_atr": 2.1195,
      "total_statutory_charges": 522.64
    },
    {
      "trade_id": 52,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-10",
      "shares": 929,
      "buy_raw_price": 419.0,
      "buy_fill_price": 419.42,
      "low_t0": 366.3,
      "highest_high": 462.95,
      "sell_fill_price": 443.21,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.17949024769611227,
      "entry_oi_change_pct": -3.1318841733683676,
      "rs_sector_63d": 37.984659944444545,
      "atr14": 25.735714285714277,
      "gross_gain": 22101.84,
      "gross_loss": 0.0,
      "net_pnl": 21212.98,
      "net_pnl_in_atr": 0.8873,
      "total_statutory_charges": 888.86
    },
    {
      "trade_id": 53,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-06",
      "exit_date": "2024-06-13",
      "shares": 37,
      "buy_raw_price": 4450.0,
      "buy_fill_price": 4454.45,
      "low_t0": 3920.0,
      "highest_high": 5117.55,
      "sell_fill_price": 5094.6,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.4719466654446985,
      "entry_oi_change_pct": 11.553702389401467,
      "rs_sector_63d": 14.239448490300536,
      "atr14": 362.4357142857142,
      "gross_gain": 23685.55,
      "gross_loss": 0.0,
      "net_pnl": 23294.73,
      "net_pnl_in_atr": 1.7371,
      "total_statutory_charges": 390.82
    },
    {
      "trade_id": 54,
      "symbol": "BHEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-07",
      "exit_date": "2024-06-14",
      "shares": 885,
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
      "gross_gain": 23108.23,
      "gross_loss": 0.0,
      "net_pnl": 22534.98,
      "net_pnl_in_atr": 1.1967,
      "total_statutory_charges": 573.25
    },
    {
      "trade_id": 55,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-20",
      "exit_date": "2024-06-26",
      "shares": 1290,
      "buy_raw_price": 335.75,
      "buy_fill_price": 336.09,
      "low_t0": 311.4,
      "highest_high": 358.0,
      "sell_fill_price": 355.74,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.37425149700486754,
      "entry_oi_change_pct": 19.23564189189189,
      "rs_sector_63d": 8.996249436926085,
      "atr14": 18.98571428571429,
      "gross_gain": 25353.98,
      "gross_loss": 0.0,
      "net_pnl": 24364.16,
      "net_pnl_in_atr": 0.9948,
      "total_statutory_charges": 989.82
    },
    {
      "trade_id": 56,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-27",
      "exit_date": "2024-07-02",
      "shares": 1007,
      "buy_raw_price": 442.0,
      "buy_fill_price": 442.44,
      "low_t0": 426.05,
      "highest_high": 473.1,
      "sell_fill_price": 456.87,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.22619316896578556,
      "entry_oi_change_pct": -49.911646586345384,
      "rs_sector_63d": 33.56140443485204,
      "atr14": 15.364285714285712,
      "gross_gain": 14529.0,
      "gross_loss": 0.0,
      "net_pnl": 13523.74,
      "net_pnl_in_atr": 0.8741,
      "total_statutory_charges": 1005.26
    },
    {
      "trade_id": 57,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-01",
      "exit_date": "2024-07-02",
      "shares": 38,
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
      "gross_loss": 8098.94,
      "net_pnl": -8661.17,
      "net_pnl_in_atr": -1.1033,
      "total_statutory_charges": 562.23
    },
    {
      "trade_id": 58,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-10",
      "exit_date": "2024-07-16",
      "shares": 490,
      "buy_raw_price": 1629.95,
      "buy_fill_price": 1631.58,
      "low_t0": 1620.35,
      "highest_high": 1640.0,
      "sell_fill_price": 1618.13,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4857928505954896,
      "entry_oi_change_pct": 1.7262906272343423,
      "rs_sector_63d": 11.25223939055747,
      "atr14": 36.73928571428574,
      "gross_gain": 0.0,
      "gross_loss": 6590.48,
      "net_pnl": -8360.44,
      "net_pnl_in_atr": -0.4644,
      "total_statutory_charges": 1769.96
    },
    {
      "trade_id": 59,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-19",
      "exit_date": "2024-07-19",
      "shares": 141,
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
      "gross_loss": 18674.03,
      "net_pnl": -20386.17,
      "net_pnl_in_atr": -1.138,
      "total_statutory_charges": 1712.14
    },
    {
      "trade_id": 60,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-22",
      "exit_date": "2024-07-23",
      "shares": 396,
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
      "gross_loss": 16156.8,
      "net_pnl": -17514.37,
      "net_pnl_in_atr": -1.1261,
      "total_statutory_charges": 1357.57
    },
    {
      "trade_id": 61,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-23",
      "exit_date": "2024-07-23",
      "shares": 49,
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
      "gross_loss": 9261.73,
      "net_pnl": -9802.08,
      "net_pnl_in_atr": -1.0863,
      "total_statutory_charges": 540.35
    },
    {
      "trade_id": 62,
      "symbol": "COALINDIA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-31",
      "shares": 1232,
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
      "gross_gain": 38233.03,
      "gross_loss": 0.0,
      "net_pnl": 36859.46,
      "net_pnl_in_atr": 2.1821,
      "total_statutory_charges": 1373.57
    },
    {
      "trade_id": 63,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-31",
      "shares": 797,
      "buy_raw_price": 302.5,
      "buy_fill_price": 302.8,
      "low_t0": 281.1,
      "highest_high": 326.55,
      "sell_fill_price": 316.84,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.06634599436036663,
      "entry_oi_change_pct": -27.29002624671916,
      "rs_sector_63d": 2.7430071508641696,
      "atr14": 12.524999999999993,
      "gross_gain": 11187.89,
      "gross_loss": 0.0,
      "net_pnl": 10639.94,
      "net_pnl_in_atr": 1.0659,
      "total_statutory_charges": 547.95
    },
    {
      "trade_id": 64,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-09",
      "shares": 47,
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
      "gross_gain": 28999.23,
      "gross_loss": 0.0,
      "net_pnl": 28409.26,
      "net_pnl_in_atr": 2.9108,
      "total_statutory_charges": 589.97
    },
    {
      "trade_id": 65,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-13",
      "shares": 359,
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
      "gross_gain": 12094.64,
      "gross_loss": 0.0,
      "net_pnl": 10676.31,
      "net_pnl_in_atr": 0.6847,
      "total_statutory_charges": 1418.33
    },
    {
      "trade_id": 66,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-22",
      "exit_date": "2024-08-29",
      "shares": 448,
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
      "gross_gain": 32227.46,
      "gross_loss": 0.0,
      "net_pnl": 30725.31,
      "net_pnl_in_atr": 2.1655,
      "total_statutory_charges": 1502.15
    },
    {
      "trade_id": 67,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-05",
      "exit_date": "2024-09-06",
      "shares": 2754,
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
      "gross_gain": 17768.67,
      "gross_loss": 0.0,
      "net_pnl": 16230.51,
      "net_pnl_in_atr": 0.6746,
      "total_statutory_charges": 1538.16
    },
    {
      "trade_id": 68,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-06",
      "exit_date": "2024-09-13",
      "shares": 41,
      "buy_raw_price": 6649.0,
      "buy_fill_price": 6655.65,
      "low_t0": 6476.3,
      "highest_high": 6924.5,
      "sell_fill_price": 6781.94,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2173324509685604,
      "entry_oi_change_pct": -1.0389110672887307,
      "rs_sector_63d": -15.797430478045499,
      "atr14": 135.0285714285714,
      "gross_gain": 5177.93,
      "gross_loss": 0.0,
      "net_pnl": 4566.11,
      "net_pnl_in_atr": 0.8248,
      "total_statutory_charges": 611.82
    },
    {
      "trade_id": 69,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-11",
      "exit_date": "2024-09-17",
      "shares": 378,
      "buy_raw_price": 1612.0,
      "buy_fill_price": 1613.61,
      "low_t0": 1578.5,
      "highest_high": 1672.0,
      "sell_fill_price": 1642.52,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.16175189747407562,
      "entry_oi_change_pct": -0.21871094447420103,
      "rs_sector_63d": -4.575072282744969,
      "atr14": 34.45714285714288,
      "gross_gain": 10927.22,
      "gross_loss": 0.0,
      "net_pnl": 9560.32,
      "net_pnl_in_atr": 0.734,
      "total_statutory_charges": 1366.9
    },
    {
      "trade_id": 70,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-24",
      "shares": 71,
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
      "gross_loss": 2690.83,
      "net_pnl": -2989.57,
      "net_pnl_in_atr": -1.1687,
      "total_statutory_charges": 298.74
    },
    {
      "trade_id": 71,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-27",
      "shares": 524,
      "buy_raw_price": 1624.95,
      "buy_fill_price": 1626.57,
      "low_t0": 1582.4,
      "highest_high": 1664.8,
      "sell_fill_price": 1607.64,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.11097068524391017,
      "entry_oi_change_pct": -0.02308615753993905,
      "rs_sector_63d": -5.3934453790546435,
      "atr14": 38.01428571428572,
      "gross_gain": 0.0,
      "gross_loss": 9921.91,
      "net_pnl": -11805.87,
      "net_pnl_in_atr": -0.5927,
      "total_statutory_charges": 1883.96
    },
    {
      "trade_id": 72,
      "symbol": "ITC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-04",
      "exit_date": "2024-10-04",
      "shares": 1361,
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
      "gross_loss": 10629.41,
      "net_pnl": -12162.57,
      "net_pnl_in_atr": -1.2224,
      "total_statutory_charges": 1533.16
    },
    {
      "trade_id": 73,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-09",
      "exit_date": "2024-10-10",
      "shares": 83,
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
      "gross_gain": 1113.49,
      "gross_loss": 0.0,
      "net_pnl": 492.92,
      "net_pnl_in_atr": 0.0577,
      "total_statutory_charges": 620.57
    },
    {
      "trade_id": 74,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-07",
      "exit_date": "2024-10-14",
      "shares": 58,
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
      "gross_gain": 5871.08,
      "gross_loss": 0.0,
      "net_pnl": 4345.73,
      "net_pnl_in_atr": 0.2594,
      "total_statutory_charges": 1525.35
    },
    {
      "trade_id": 75,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-25",
      "exit_date": "2024-10-29",
      "shares": 371,
      "buy_raw_price": 1856.8,
      "buy_fill_price": 1858.66,
      "low_t0": 1829.45,
      "highest_high": 1922.7,
      "sell_fill_price": 1888.19,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.302882795175341,
      "entry_oi_change_pct": 0.12064733535798976,
      "rs_sector_63d": 1.0457497938364586,
      "atr14": 34.564285714285724,
      "gross_gain": 10956.82,
      "gross_loss": 0.0,
      "net_pnl": 9412.95,
      "net_pnl_in_atr": 0.734,
      "total_statutory_charges": 1543.87
    },
    {
      "trade_id": 76,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-25",
      "exit_date": "2024-10-29",
      "shares": 222,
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
      "gross_gain": 16630.63,
      "gross_loss": 0.0,
      "net_pnl": 15997.41,
      "net_pnl_in_atr": 2.8358,
      "total_statutory_charges": 633.22
    },
    {
      "trade_id": 77,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-30",
      "exit_date": "2024-11-04",
      "shares": 378,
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
      "gross_loss": 13599.61,
      "net_pnl": -14954.38,
      "net_pnl_in_atr": -1.1505,
      "total_statutory_charges": 1354.77
    },
    {
      "trade_id": 78,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-11-19",
      "exit_date": "2024-11-26",
      "shares": 406,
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
      "gross_gain": 27914.94,
      "gross_loss": 0.0,
      "net_pnl": 26337.9,
      "net_pnl_in_atr": 1.8759,
      "total_statutory_charges": 1577.04
    },
    {
      "trade_id": 79,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-12-20",
      "exit_date": "2024-12-20",
      "shares": 404,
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
      "gross_loss": 13792.56,
      "net_pnl": -15369.1,
      "net_pnl_in_atr": -1.174,
      "total_statutory_charges": 1576.54
    },
    {
      "trade_id": 80,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-12-31",
      "exit_date": "2024-12-31",
      "shares": 372,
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
      "gross_loss": 15319.82,
      "net_pnl": -16869.97,
      "net_pnl_in_atr": -1.1532,
      "total_statutory_charges": 1550.15
    },
    {
      "trade_id": 81,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-01-08",
      "exit_date": "2025-01-08",
      "shares": 59,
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
      "gross_loss": 15869.14,
      "net_pnl": -17377.71,
      "net_pnl_in_atr": -1.1434,
      "total_statutory_charges": 1508.57
    },
    {
      "trade_id": 82,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-05",
      "exit_date": "2025-05-09",
      "shares": 50,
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
      "gross_loss": 13795.37,
      "net_pnl": -14768.54,
      "net_pnl_in_atr": -1.105,
      "total_statutory_charges": 973.17
    },
    {
      "trade_id": 83,
      "symbol": "HINDUNILVR",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-20",
      "shares": 283,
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
      "gross_gain": 2671.52,
      "gross_loss": 0.0,
      "net_pnl": 1182.94,
      "net_pnl_in_atr": 0.1095,
      "total_statutory_charges": 1488.58
    },
    {
      "trade_id": 84,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-22",
      "shares": 315,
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
      "gross_loss": 12810.51,
      "net_pnl": -13398.72,
      "net_pnl_in_atr": -1.0675,
      "total_statutory_charges": 588.21
    },
    {
      "trade_id": 85,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-22",
      "exit_date": "2025-05-28",
      "shares": 1211,
      "buy_raw_price": 386.0,
      "buy_fill_price": 386.39,
      "low_t0": 385.05,
      "highest_high": 398.95,
      "sell_fill_price": 390.91,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2191003995354638,
      "entry_oi_change_pct": -0.4598155096053485,
      "rs_sector_63d": 12.096769857677705,
      "atr14": 12.22499999999999,
      "gross_gain": 5478.56,
      "gross_loss": 0.0,
      "net_pnl": 4432.96,
      "net_pnl_in_atr": 0.2994,
      "total_statutory_charges": 1045.6
    },
    {
      "trade_id": 86,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-05",
      "shares": 468,
      "buy_raw_price": 1418.0,
      "buy_fill_price": 1419.42,
      "low_t0": 1408.6,
      "highest_high": 1454.7,
      "sell_fill_price": 1440.96,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0987445337846737,
      "entry_oi_change_pct": -63.01864101022249,
      "rs_sector_63d": 3.2141172475936397,
      "atr14": 25.37142857142859,
      "gross_gain": 10081.66,
      "gross_loss": 0.0,
      "net_pnl": 8594.86,
      "net_pnl_in_atr": 0.7238,
      "total_statutory_charges": 1486.8
    },
    {
      "trade_id": 87,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-06",
      "shares": 138,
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
      "gross_gain": 5918.56,
      "gross_loss": 0.0,
      "net_pnl": 5319.32,
      "net_pnl_in_atr": 1.2754,
      "total_statutory_charges": 599.24
    },
    {
      "trade_id": 88,
      "symbol": "APOLLOHOSP",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-12",
      "exit_date": "2025-06-17",
      "shares": 97,
      "buy_raw_price": 6932.0,
      "buy_fill_price": 6938.93,
      "low_t0": 6863.0,
      "highest_high": 7138.0,
      "sell_fill_price": 7042.66,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2526163839768672,
      "entry_oi_change_pct": -1.1132908288376655,
      "rs_sector_63d": 2.834134970844268,
      "atr14": 117.71428571428571,
      "gross_gain": 10061.62,
      "gross_loss": 0.0,
      "net_pnl": 8555.31,
      "net_pnl_in_atr": 0.7493,
      "total_statutory_charges": 1506.31
    },
    {
      "trade_id": 89,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-20",
      "exit_date": "2025-10-21",
      "shares": 112,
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
      "gross_gain": 3372.32,
      "gross_loss": 0.0,
      "net_pnl": 1492.62,
      "net_pnl_in_atr": 0.0845,
      "total_statutory_charges": 1879.7
    },
    {
      "trade_id": 90,
      "symbol": "IDEA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-31",
      "exit_date": "2025-11-04",
      "shares": 97484,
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
      "gross_gain": 93708.44,
      "gross_loss": 0.0,
      "net_pnl": 91718.06,
      "net_pnl_in_atr": 1.8474,
      "total_statutory_charges": 1990.38
    },
    {
      "trade_id": 91,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-07",
      "exit_date": "2025-11-14",
      "shares": 1130,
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
      "gross_gain": 15324.5,
      "gross_loss": 0.0,
      "net_pnl": 13326.43,
      "net_pnl_in_atr": 0.5739,
      "total_statutory_charges": 1998.07
    },
    {
      "trade_id": 92,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-10",
      "exit_date": "2025-11-14",
      "shares": 22,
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
      "gross_loss": 3053.16,
      "net_pnl": -3386.24,
      "net_pnl_in_atr": -1.1657,
      "total_statutory_charges": 333.08
    },
    {
      "trade_id": 93,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-18",
      "exit_date": "2025-11-24",
      "shares": 137,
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
      "gross_gain": 57555.76,
      "gross_loss": 0.0,
      "net_pnl": 55412.94,
      "net_pnl_in_atr": 2.8391,
      "total_statutory_charges": 2142.82
    },
    {
      "trade_id": 94,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-05",
      "exit_date": "2025-12-08",
      "shares": 199,
      "buy_raw_price": 948.85,
      "buy_fill_price": 949.8,
      "low_t0": 944.45,
      "highest_high": 973.3,
      "sell_fill_price": 961.94,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.632844636641037,
      "entry_oi_change_pct": 4.307799200972729,
      "rs_sector_63d": 1.7757943295117204,
      "atr14": 13.860714285714298,
      "gross_gain": 2416.09,
      "gross_loss": 0.0,
      "net_pnl": 1993.52,
      "net_pnl_in_atr": 0.7227,
      "total_statutory_charges": 422.57
    },
    {
      "trade_id": 95,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-03",
      "exit_date": "2025-12-09",
      "shares": 2571,
      "buy_raw_price": 359.0,
      "buy_fill_price": 359.36,
      "low_t0": 354.25,
      "highest_high": 363.0,
      "sell_fill_price": 354.69,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2648083623685967,
      "entry_oi_change_pct": -3.7771155312218445,
      "rs_sector_63d": 6.3575736184893845,
      "atr14": 7.946428571428568,
      "gross_gain": 0.0,
      "gross_loss": 12004.0,
      "net_pnl": -14044.91,
      "net_pnl_in_atr": -0.6875,
      "total_statutory_charges": 2040.91
    },
    {
      "trade_id": 96,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-15",
      "exit_date": "2025-12-22",
      "shares": 367,
      "buy_raw_price": 1855.0,
      "buy_fill_price": 1856.85,
      "low_t0": 1825.8,
      "highest_high": 1887.3,
      "sell_fill_price": 1866.83,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4916261480278224,
      "entry_oi_change_pct": -1.956171845982419,
      "rs_sector_63d": -2.7739246258843036,
      "atr14": 47.46428571428573,
      "gross_gain": 3660.83,
      "gross_loss": 0.0,
      "net_pnl": 2142.51,
      "net_pnl_in_atr": 0.123,
      "total_statutory_charges": 1518.32
    },
    {
      "trade_id": 97,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-01-13",
      "exit_date": "2026-01-20",
      "shares": 6504,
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
      "gross_gain": 39537.88,
      "gross_loss": 0.0,
      "net_pnl": 37312.19,
      "net_pnl_in_atr": 1.6694,
      "total_statutory_charges": 2225.69
    },
    {
      "trade_id": 98,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-27",
      "exit_date": "2026-06-01",
      "shares": 712,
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
      "gross_loss": 33798.64,
      "net_pnl": -35569.33,
      "net_pnl_in_atr": -1.0773,
      "total_statutory_charges": 1770.69
    },
    {
      "trade_id": 99,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-03",
      "exit_date": "2026-07-08",
      "shares": 538,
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
      "gross_gain": 3141.7,
      "gross_loss": 0.0,
      "net_pnl": 1390.53,
      "net_pnl_in_atr": 0.0476,
      "total_statutory_charges": 1751.17
    },
    {
      "trade_id": 100,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-09",
      "exit_date": "2026-07-13",
      "shares": 181,
      "buy_raw_price": 4350.0,
      "buy_fill_price": 4354.35,
      "low_t0": 4305.8,
      "highest_high": 4524.9,
      "sell_fill_price": 4450.13,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.02291108209040188,
      "entry_oi_change_pct": -2.534363063540302,
      "rs_sector_63d": -5.523917288516849,
      "atr14": 93.7642857142857,
      "gross_gain": 17336.18,
      "gross_loss": 0.0,
      "net_pnl": 15566.62,
      "net_pnl_in_atr": 0.9172,
      "total_statutory_charges": 1769.56
    },
    {
      "trade_id": 101,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-27",
      "exit_date": "2026-07-28",
      "shares": 667,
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
      "gross_gain": 99512.73,
      "gross_loss": 0.0,
      "net_pnl": 97190.5,
      "net_pnl_in_atr": 2.8981,
      "total_statutory_charges": 2322.23
    },
    {
      "trade_id": 102,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-29",
      "exit_date": "2026-08-03",
      "shares": 566,
      "buy_raw_price": 1915.2,
      "buy_fill_price": 1917.12,
      "low_t0": 1892.4,
      "highest_high": 1987.4,
      "sell_fill_price": 1950.25,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.11567988221678877,
      "entry_oi_change_pct": -37.717354244800546,
      "rs_sector_63d": -6.506662758546324,
      "atr14": 32.26428571428572,
      "gross_gain": 18754.3,
      "gross_loss": 0.0,
      "net_pnl": 16323.31,
      "net_pnl_in_atr": 0.8939,
      "total_statutory_charges": 2430.99
    },
    {
      "trade_id": 103,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-13",
      "exit_date": "2026-08-18",
      "shares": 361,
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
      "gross_gain": 4315.32,
      "gross_loss": 0.0,
      "net_pnl": 1912.61,
      "net_pnl_in_atr": 0.0897,
      "total_statutory_charges": 2402.71
    },
    {
      "trade_id": 104,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-14",
      "exit_date": "2026-08-19",
      "shares": 11,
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
      "gross_gain": 616.34,
      "gross_loss": 0.0,
      "net_pnl": 272.88,
      "net_pnl_in_atr": 0.0657,
      "total_statutory_charges": 343.46
    },
    {
      "trade_id": 105,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-28",
      "exit_date": "2026-08-31",
      "shares": 1092,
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
      "gross_loss": 18265.88,
      "net_pnl": -20669.0,
      "net_pnl_in_atr": -1.2018,
      "total_statutory_charges": 2403.12
    },
    {
      "trade_id": 106,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-02",
      "exit_date": "2026-09-02",
      "shares": 17,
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
      "gross_loss": 2078.93,
      "net_pnl": -2374.04,
      "net_pnl_in_atr": -1.2193,
      "total_statutory_charges": 295.11
    },
    {
      "trade_id": 107,
      "symbol": "PNB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-01",
      "exit_date": "2026-09-04",
      "shares": 9407,
      "buy_raw_price": 114.49,
      "buy_fill_price": 114.6,
      "low_t0": 113.16,
      "highest_high": 118.25,
      "sell_fill_price": 116.46,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6215530070855101,
      "entry_oi_change_pct": -0.5161952485887644,
      "rs_sector_63d": 4.421786239354288,
      "atr14": 2.232142857142858,
      "gross_gain": 17454.78,
      "gross_loss": 0.0,
      "net_pnl": 15040.71,
      "net_pnl_in_atr": 0.7163,
      "total_statutory_charges": 2414.07
    },
    {
      "trade_id": 108,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-03",
      "exit_date": "2026-09-09",
      "shares": 128,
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
      "gross_loss": 2595.47,
      "net_pnl": -2893.8,
      "net_pnl_in_atr": -1.1749,
      "total_statutory_charges": 298.33
    },
    {
      "trade_id": 109,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-09",
      "exit_date": "2026-09-11",
      "shares": 771,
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
      "gross_loss": 16610.42,
      "net_pnl": -18298.14,
      "net_pnl_in_atr": -1.1541,
      "total_statutory_charges": 1687.72
    },
    {
      "trade_id": 110,
      "symbol": "PNB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-09",
      "exit_date": "2026-09-11",
      "shares": 2833,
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
      "gross_gain": 1316.64,
      "gross_loss": 0.0,
      "net_pnl": 588.92,
      "net_pnl_in_atr": 0.1007,
      "total_statutory_charges": 727.72
    },
    {
      "trade_id": 111,
      "symbol": "TITAN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-10",
      "exit_date": "2026-09-15",
      "shares": 26,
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
      "gross_loss": 2094.05,
      "net_pnl": -2381.12,
      "net_pnl_in_atr": -1.2112,
      "total_statutory_charges": 287.07
    }
  ]
};
window.PRELOADED_EQUITY = {
  "point_count": 1234,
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
      "equity": 499417.88
    },
    {
      "date": "2022-01-10",
      "equity": 506562.08
    },
    {
      "date": "2022-01-11",
      "equity": 507512.68
    },
    {
      "date": "2022-01-12",
      "equity": 511795.28
    },
    {
      "date": "2022-01-13",
      "equity": 509677.66
    },
    {
      "date": "2022-01-14",
      "equity": 509677.66
    },
    {
      "date": "2022-01-17",
      "equity": 509677.66
    },
    {
      "date": "2022-01-18",
      "equity": 509677.66
    },
    {
      "date": "2022-01-19",
      "equity": 509677.66
    },
    {
      "date": "2022-01-20",
      "equity": 509677.66
    },
    {
      "date": "2022-01-21",
      "equity": 509677.66
    },
    {
      "date": "2022-01-24",
      "equity": 509677.66
    },
    {
      "date": "2022-01-25",
      "equity": 509677.66
    },
    {
      "date": "2022-01-27",
      "equity": 509677.66
    },
    {
      "date": "2022-01-28",
      "equity": 509677.66
    },
    {
      "date": "2022-01-31",
      "equity": 509677.66
    },
    {
      "date": "2022-02-01",
      "equity": 509677.66
    },
    {
      "date": "2022-02-02",
      "equity": 509677.66
    },
    {
      "date": "2022-02-03",
      "equity": 509677.66
    },
    {
      "date": "2022-02-04",
      "equity": 509677.66
    },
    {
      "date": "2022-02-07",
      "equity": 509677.66
    },
    {
      "date": "2022-02-08",
      "equity": 509677.66
    },
    {
      "date": "2022-02-09",
      "equity": 509677.66
    },
    {
      "date": "2022-02-10",
      "equity": 509677.66
    },
    {
      "date": "2022-02-11",
      "equity": 509677.66
    },
    {
      "date": "2022-02-14",
      "equity": 509677.66
    },
    {
      "date": "2022-02-15",
      "equity": 509677.66
    },
    {
      "date": "2022-02-16",
      "equity": 509677.66
    },
    {
      "date": "2022-02-17",
      "equity": 509677.66
    },
    {
      "date": "2022-02-18",
      "equity": 509677.66
    },
    {
      "date": "2022-02-21",
      "equity": 509677.66
    },
    {
      "date": "2022-02-22",
      "equity": 509677.66
    },
    {
      "date": "2022-02-23",
      "equity": 509677.66
    },
    {
      "date": "2022-02-24",
      "equity": 509677.66
    },
    {
      "date": "2022-02-25",
      "equity": 509677.66
    },
    {
      "date": "2022-02-28",
      "equity": 509677.66
    },
    {
      "date": "2022-03-02",
      "equity": 509677.66
    },
    {
      "date": "2022-03-03",
      "equity": 509677.66
    },
    {
      "date": "2022-03-04",
      "equity": 509677.66
    },
    {
      "date": "2022-03-07",
      "equity": 509677.66
    },
    {
      "date": "2022-03-08",
      "equity": 509677.66
    },
    {
      "date": "2022-03-09",
      "equity": 509677.66
    },
    {
      "date": "2022-03-10",
      "equity": 509677.66
    },
    {
      "date": "2022-03-11",
      "equity": 509677.66
    },
    {
      "date": "2022-03-14",
      "equity": 509677.66
    },
    {
      "date": "2022-03-15",
      "equity": 509677.66
    },
    {
      "date": "2022-03-16",
      "equity": 509677.66
    },
    {
      "date": "2022-03-17",
      "equity": 509677.66
    },
    {
      "date": "2022-03-21",
      "equity": 509677.66
    },
    {
      "date": "2022-03-22",
      "equity": 509677.66
    },
    {
      "date": "2022-03-23",
      "equity": 509677.66
    },
    {
      "date": "2022-03-24",
      "equity": 509677.66
    },
    {
      "date": "2022-03-25",
      "equity": 509677.66
    },
    {
      "date": "2022-03-28",
      "equity": 509677.66
    },
    {
      "date": "2022-03-29",
      "equity": 509677.66
    },
    {
      "date": "2022-03-30",
      "equity": 509677.66
    },
    {
      "date": "2022-03-31",
      "equity": 509677.66
    },
    {
      "date": "2022-04-01",
      "equity": 509677.66
    },
    {
      "date": "2022-04-04",
      "equity": 516306.58
    },
    {
      "date": "2022-04-05",
      "equity": 516017.98
    },
    {
      "date": "2022-04-06",
      "equity": 513531.58
    },
    {
      "date": "2022-04-07",
      "equity": 510645.58
    },
    {
      "date": "2022-04-08",
      "equity": 513753.58
    },
    {
      "date": "2022-04-11",
      "equity": 510532.0
    },
    {
      "date": "2022-04-12",
      "equity": 510532.0
    },
    {
      "date": "2022-04-13",
      "equity": 510532.0
    },
    {
      "date": "2022-04-18",
      "equity": 510532.0
    },
    {
      "date": "2022-04-19",
      "equity": 510532.0
    },
    {
      "date": "2022-04-20",
      "equity": 510532.0
    },
    {
      "date": "2022-04-21",
      "equity": 510532.0
    },
    {
      "date": "2022-04-22",
      "equity": 510532.0
    },
    {
      "date": "2022-04-25",
      "equity": 510532.0
    },
    {
      "date": "2022-04-26",
      "equity": 510532.0
    },
    {
      "date": "2022-04-27",
      "equity": 510532.0
    },
    {
      "date": "2022-04-28",
      "equity": 510532.0
    },
    {
      "date": "2022-04-29",
      "equity": 510532.0
    },
    {
      "date": "2022-05-02",
      "equity": 510532.0
    },
    {
      "date": "2022-05-04",
      "equity": 510532.0
    },
    {
      "date": "2022-05-05",
      "equity": 510532.0
    },
    {
      "date": "2022-05-06",
      "equity": 510532.0
    },
    {
      "date": "2022-05-09",
      "equity": 510532.0
    },
    {
      "date": "2022-05-10",
      "equity": 510532.0
    },
    {
      "date": "2022-05-11",
      "equity": 510532.0
    },
    {
      "date": "2022-05-12",
      "equity": 510532.0
    },
    {
      "date": "2022-05-13",
      "equity": 510532.0
    },
    {
      "date": "2022-05-16",
      "equity": 510532.0
    },
    {
      "date": "2022-05-17",
      "equity": 510532.0
    },
    {
      "date": "2022-05-18",
      "equity": 510532.0
    },
    {
      "date": "2022-05-19",
      "equity": 510532.0
    },
    {
      "date": "2022-05-20",
      "equity": 510532.0
    },
    {
      "date": "2022-05-23",
      "equity": 510532.0
    },
    {
      "date": "2022-05-24",
      "equity": 510532.0
    },
    {
      "date": "2022-05-25",
      "equity": 510532.0
    },
    {
      "date": "2022-05-26",
      "equity": 510532.0
    },
    {
      "date": "2022-05-27",
      "equity": 510532.0
    },
    {
      "date": "2022-05-30",
      "equity": 510532.0
    },
    {
      "date": "2022-05-31",
      "equity": 510532.0
    },
    {
      "date": "2022-06-01",
      "equity": 510532.0
    },
    {
      "date": "2022-06-02",
      "equity": 510532.0
    },
    {
      "date": "2022-06-03",
      "equity": 510532.0
    },
    {
      "date": "2022-06-06",
      "equity": 510532.0
    },
    {
      "date": "2022-06-07",
      "equity": 510532.0
    },
    {
      "date": "2022-06-08",
      "equity": 510532.0
    },
    {
      "date": "2022-06-09",
      "equity": 510532.0
    },
    {
      "date": "2022-06-10",
      "equity": 510532.0
    },
    {
      "date": "2022-06-13",
      "equity": 510532.0
    },
    {
      "date": "2022-06-14",
      "equity": 510532.0
    },
    {
      "date": "2022-06-15",
      "equity": 510532.0
    },
    {
      "date": "2022-06-16",
      "equity": 510532.0
    },
    {
      "date": "2022-06-17",
      "equity": 510532.0
    },
    {
      "date": "2022-06-20",
      "equity": 510532.0
    },
    {
      "date": "2022-06-21",
      "equity": 510532.0
    },
    {
      "date": "2022-06-22",
      "equity": 510532.0
    },
    {
      "date": "2022-06-23",
      "equity": 510532.0
    },
    {
      "date": "2022-06-24",
      "equity": 510532.0
    },
    {
      "date": "2022-06-27",
      "equity": 510532.0
    },
    {
      "date": "2022-06-28",
      "equity": 510532.0
    },
    {
      "date": "2022-06-29",
      "equity": 510532.0
    },
    {
      "date": "2022-06-30",
      "equity": 510532.0
    },
    {
      "date": "2022-07-01",
      "equity": 510532.0
    },
    {
      "date": "2022-07-04",
      "equity": 510532.0
    },
    {
      "date": "2022-07-05",
      "equity": 510532.0
    },
    {
      "date": "2022-07-06",
      "equity": 510532.0
    },
    {
      "date": "2022-07-07",
      "equity": 510532.0
    },
    {
      "date": "2022-07-08",
      "equity": 510532.0
    },
    {
      "date": "2022-07-11",
      "equity": 510532.0
    },
    {
      "date": "2022-07-12",
      "equity": 510532.0
    },
    {
      "date": "2022-07-13",
      "equity": 510532.0
    },
    {
      "date": "2022-07-14",
      "equity": 510532.0
    },
    {
      "date": "2022-07-15",
      "equity": 510532.0
    },
    {
      "date": "2022-07-18",
      "equity": 510532.0
    },
    {
      "date": "2022-07-19",
      "equity": 510532.0
    },
    {
      "date": "2022-07-20",
      "equity": 510532.0
    },
    {
      "date": "2022-07-21",
      "equity": 510532.0
    },
    {
      "date": "2022-07-22",
      "equity": 510532.0
    },
    {
      "date": "2022-07-25",
      "equity": 510532.0
    },
    {
      "date": "2022-07-26",
      "equity": 510532.0
    },
    {
      "date": "2022-07-27",
      "equity": 510532.0
    },
    {
      "date": "2022-07-28",
      "equity": 510532.0
    },
    {
      "date": "2022-07-29",
      "equity": 510532.0
    },
    {
      "date": "2022-08-01",
      "equity": 510532.0
    },
    {
      "date": "2022-08-02",
      "equity": 510532.0
    },
    {
      "date": "2022-08-03",
      "equity": 510532.0
    },
    {
      "date": "2022-08-04",
      "equity": 510532.0
    },
    {
      "date": "2022-08-05",
      "equity": 510532.0
    },
    {
      "date": "2022-08-08",
      "equity": 510532.0
    },
    {
      "date": "2022-08-10",
      "equity": 510532.0
    },
    {
      "date": "2022-08-11",
      "equity": 510532.0
    },
    {
      "date": "2022-08-12",
      "equity": 510532.0
    },
    {
      "date": "2022-08-16",
      "equity": 510532.0
    },
    {
      "date": "2022-08-17",
      "equity": 510532.0
    },
    {
      "date": "2022-08-18",
      "equity": 510532.0
    },
    {
      "date": "2022-08-19",
      "equity": 510532.0
    },
    {
      "date": "2022-08-22",
      "equity": 510532.0
    },
    {
      "date": "2022-08-23",
      "equity": 510532.0
    },
    {
      "date": "2022-08-24",
      "equity": 510532.0
    },
    {
      "date": "2022-08-25",
      "equity": 510532.0
    },
    {
      "date": "2022-08-26",
      "equity": 510532.0
    },
    {
      "date": "2022-08-29",
      "equity": 510532.0
    },
    {
      "date": "2022-08-30",
      "equity": 510532.0
    },
    {
      "date": "2022-09-01",
      "equity": 510532.0
    },
    {
      "date": "2022-09-02",
      "equity": 510532.0
    },
    {
      "date": "2022-09-05",
      "equity": 510532.0
    },
    {
      "date": "2022-09-06",
      "equity": 511855.99
    },
    {
      "date": "2022-09-07",
      "equity": 511791.04
    },
    {
      "date": "2022-09-08",
      "equity": 511881.79
    },
    {
      "date": "2022-09-09",
      "equity": 508737.79
    },
    {
      "date": "2022-09-12",
      "equity": 510062.44
    },
    {
      "date": "2022-09-13",
      "equity": 513433.54
    },
    {
      "date": "2022-09-14",
      "equity": 513433.54
    },
    {
      "date": "2022-09-15",
      "equity": 513433.54
    },
    {
      "date": "2022-09-16",
      "equity": 513433.54
    },
    {
      "date": "2022-09-19",
      "equity": 513433.54
    },
    {
      "date": "2022-09-20",
      "equity": 513433.54
    },
    {
      "date": "2022-09-21",
      "equity": 513433.54
    },
    {
      "date": "2022-09-22",
      "equity": 513433.54
    },
    {
      "date": "2022-09-23",
      "equity": 513433.54
    },
    {
      "date": "2022-09-26",
      "equity": 513433.54
    },
    {
      "date": "2022-09-27",
      "equity": 513433.54
    },
    {
      "date": "2022-09-28",
      "equity": 513433.54
    },
    {
      "date": "2022-09-29",
      "equity": 513433.54
    },
    {
      "date": "2022-09-30",
      "equity": 513433.54
    },
    {
      "date": "2022-10-03",
      "equity": 513433.54
    },
    {
      "date": "2022-10-04",
      "equity": 513433.54
    },
    {
      "date": "2022-10-06",
      "equity": 513433.54
    },
    {
      "date": "2022-10-07",
      "equity": 513433.54
    },
    {
      "date": "2022-10-10",
      "equity": 513433.54
    },
    {
      "date": "2022-10-11",
      "equity": 513433.54
    },
    {
      "date": "2022-10-12",
      "equity": 513433.54
    },
    {
      "date": "2022-10-13",
      "equity": 513433.54
    },
    {
      "date": "2022-10-14",
      "equity": 513433.54
    },
    {
      "date": "2022-10-17",
      "equity": 513433.54
    },
    {
      "date": "2022-10-18",
      "equity": 513433.54
    },
    {
      "date": "2022-10-19",
      "equity": 513433.54
    },
    {
      "date": "2022-10-20",
      "equity": 513433.54
    },
    {
      "date": "2022-10-21",
      "equity": 513433.54
    },
    {
      "date": "2022-10-24",
      "equity": 513433.54
    },
    {
      "date": "2022-10-25",
      "equity": 513433.54
    },
    {
      "date": "2022-10-27",
      "equity": 513433.54
    },
    {
      "date": "2022-10-28",
      "equity": 513433.54
    },
    {
      "date": "2022-10-31",
      "equity": 513433.54
    },
    {
      "date": "2022-11-01",
      "equity": 513433.54
    },
    {
      "date": "2022-11-02",
      "equity": 513433.54
    },
    {
      "date": "2022-11-03",
      "equity": 513433.54
    },
    {
      "date": "2022-11-04",
      "equity": 513433.54
    },
    {
      "date": "2022-11-07",
      "equity": 513433.54
    },
    {
      "date": "2022-11-09",
      "equity": 513433.54
    },
    {
      "date": "2022-11-10",
      "equity": 513433.54
    },
    {
      "date": "2022-11-11",
      "equity": 513433.54
    },
    {
      "date": "2022-11-14",
      "equity": 513433.54
    },
    {
      "date": "2022-11-15",
      "equity": 513433.54
    },
    {
      "date": "2022-11-16",
      "equity": 513433.54
    },
    {
      "date": "2022-11-17",
      "equity": 513433.54
    },
    {
      "date": "2022-11-18",
      "equity": 513433.54
    },
    {
      "date": "2022-11-21",
      "equity": 513433.54
    },
    {
      "date": "2022-11-22",
      "equity": 513433.54
    },
    {
      "date": "2022-11-23",
      "equity": 513433.54
    },
    {
      "date": "2022-11-24",
      "equity": 513433.54
    },
    {
      "date": "2022-11-25",
      "equity": 513433.54
    },
    {
      "date": "2022-11-28",
      "equity": 513433.54
    },
    {
      "date": "2022-11-29",
      "equity": 513433.54
    },
    {
      "date": "2022-11-30",
      "equity": 513433.54
    },
    {
      "date": "2022-12-01",
      "equity": 513433.54
    },
    {
      "date": "2022-12-02",
      "equity": 513433.54
    },
    {
      "date": "2022-12-05",
      "equity": 513433.54
    },
    {
      "date": "2022-12-06",
      "equity": 513433.54
    },
    {
      "date": "2022-12-07",
      "equity": 513433.54
    },
    {
      "date": "2022-12-08",
      "equity": 513433.54
    },
    {
      "date": "2022-12-09",
      "equity": 513433.54
    },
    {
      "date": "2022-12-12",
      "equity": 513433.54
    },
    {
      "date": "2022-12-13",
      "equity": 513433.54
    },
    {
      "date": "2022-12-14",
      "equity": 513433.54
    },
    {
      "date": "2022-12-15",
      "equity": 513433.54
    },
    {
      "date": "2022-12-16",
      "equity": 513433.54
    },
    {
      "date": "2022-12-19",
      "equity": 513433.54
    },
    {
      "date": "2022-12-20",
      "equity": 513433.54
    },
    {
      "date": "2022-12-21",
      "equity": 513433.54
    },
    {
      "date": "2022-12-22",
      "equity": 513433.54
    },
    {
      "date": "2022-12-23",
      "equity": 513433.54
    },
    {
      "date": "2022-12-26",
      "equity": 513433.54
    },
    {
      "date": "2022-12-27",
      "equity": 513433.54
    },
    {
      "date": "2022-12-28",
      "equity": 513433.54
    },
    {
      "date": "2022-12-29",
      "equity": 513433.54
    },
    {
      "date": "2022-12-30",
      "equity": 513433.54
    },
    {
      "date": "2023-01-02",
      "equity": 513433.54
    },
    {
      "date": "2023-01-03",
      "equity": 513433.54
    },
    {
      "date": "2023-01-04",
      "equity": 513433.54
    },
    {
      "date": "2023-01-05",
      "equity": 513433.54
    },
    {
      "date": "2023-01-06",
      "equity": 513433.54
    },
    {
      "date": "2023-01-09",
      "equity": 513433.54
    },
    {
      "date": "2023-01-10",
      "equity": 513433.54
    },
    {
      "date": "2023-01-11",
      "equity": 513433.54
    },
    {
      "date": "2023-01-12",
      "equity": 513433.54
    },
    {
      "date": "2023-01-13",
      "equity": 513433.54
    },
    {
      "date": "2023-01-16",
      "equity": 513433.54
    },
    {
      "date": "2023-01-17",
      "equity": 513433.54
    },
    {
      "date": "2023-01-18",
      "equity": 513433.54
    },
    {
      "date": "2023-01-19",
      "equity": 513433.54
    },
    {
      "date": "2023-01-20",
      "equity": 513433.54
    },
    {
      "date": "2023-01-23",
      "equity": 513433.54
    },
    {
      "date": "2023-01-24",
      "equity": 513433.54
    },
    {
      "date": "2023-01-25",
      "equity": 513433.54
    },
    {
      "date": "2023-01-27",
      "equity": 513433.54
    },
    {
      "date": "2023-01-30",
      "equity": 513433.54
    },
    {
      "date": "2023-01-31",
      "equity": 513433.54
    },
    {
      "date": "2023-02-01",
      "equity": 513433.54
    },
    {
      "date": "2023-02-02",
      "equity": 513433.54
    },
    {
      "date": "2023-02-03",
      "equity": 513433.54
    },
    {
      "date": "2023-02-06",
      "equity": 513433.54
    },
    {
      "date": "2023-02-07",
      "equity": 513433.54
    },
    {
      "date": "2023-02-08",
      "equity": 513433.54
    },
    {
      "date": "2023-02-09",
      "equity": 513433.54
    },
    {
      "date": "2023-02-10",
      "equity": 513433.54
    },
    {
      "date": "2023-02-13",
      "equity": 513433.54
    },
    {
      "date": "2023-02-14",
      "equity": 513433.54
    },
    {
      "date": "2023-02-15",
      "equity": 513433.54
    },
    {
      "date": "2023-02-16",
      "equity": 513433.54
    },
    {
      "date": "2023-02-17",
      "equity": 513433.54
    },
    {
      "date": "2023-02-20",
      "equity": 513433.54
    },
    {
      "date": "2023-02-21",
      "equity": 513433.54
    },
    {
      "date": "2023-02-22",
      "equity": 513433.54
    },
    {
      "date": "2023-02-23",
      "equity": 513433.54
    },
    {
      "date": "2023-02-24",
      "equity": 513433.54
    },
    {
      "date": "2023-02-27",
      "equity": 513433.54
    },
    {
      "date": "2023-02-28",
      "equity": 513433.54
    },
    {
      "date": "2023-03-01",
      "equity": 513433.54
    },
    {
      "date": "2023-03-02",
      "equity": 513433.54
    },
    {
      "date": "2023-03-03",
      "equity": 513433.54
    },
    {
      "date": "2023-03-06",
      "equity": 513433.54
    },
    {
      "date": "2023-03-08",
      "equity": 513433.54
    },
    {
      "date": "2023-03-09",
      "equity": 513433.54
    },
    {
      "date": "2023-03-10",
      "equity": 513433.54
    },
    {
      "date": "2023-03-13",
      "equity": 513433.54
    },
    {
      "date": "2023-03-14",
      "equity": 513433.54
    },
    {
      "date": "2023-03-15",
      "equity": 513433.54
    },
    {
      "date": "2023-03-16",
      "equity": 513433.54
    },
    {
      "date": "2023-03-17",
      "equity": 513433.54
    },
    {
      "date": "2023-03-20",
      "equity": 513433.54
    },
    {
      "date": "2023-03-21",
      "equity": 513433.54
    },
    {
      "date": "2023-03-22",
      "equity": 513433.54
    },
    {
      "date": "2023-03-23",
      "equity": 513433.54
    },
    {
      "date": "2023-03-24",
      "equity": 513433.54
    },
    {
      "date": "2023-03-27",
      "equity": 513433.54
    },
    {
      "date": "2023-03-28",
      "equity": 513433.54
    },
    {
      "date": "2023-03-29",
      "equity": 513433.54
    },
    {
      "date": "2023-03-31",
      "equity": 513433.54
    },
    {
      "date": "2023-04-03",
      "equity": 513433.54
    },
    {
      "date": "2023-04-05",
      "equity": 513433.54
    },
    {
      "date": "2023-04-06",
      "equity": 513433.54
    },
    {
      "date": "2023-04-10",
      "equity": 513433.54
    },
    {
      "date": "2023-04-11",
      "equity": 513433.54
    },
    {
      "date": "2023-04-12",
      "equity": 513433.54
    },
    {
      "date": "2023-04-13",
      "equity": 513433.54
    },
    {
      "date": "2023-04-17",
      "equity": 513433.54
    },
    {
      "date": "2023-04-18",
      "equity": 513433.54
    },
    {
      "date": "2023-04-19",
      "equity": 513433.54
    },
    {
      "date": "2023-04-20",
      "equity": 513433.54
    },
    {
      "date": "2023-04-21",
      "equity": 513433.54
    },
    {
      "date": "2023-04-24",
      "equity": 513433.54
    },
    {
      "date": "2023-04-25",
      "equity": 513433.54
    },
    {
      "date": "2023-04-26",
      "equity": 513433.54
    },
    {
      "date": "2023-04-27",
      "equity": 513433.54
    },
    {
      "date": "2023-04-28",
      "equity": 513433.54
    },
    {
      "date": "2023-05-02",
      "equity": 513433.54
    },
    {
      "date": "2023-05-03",
      "equity": 513433.54
    },
    {
      "date": "2023-05-04",
      "equity": 513433.54
    },
    {
      "date": "2023-05-05",
      "equity": 513433.54
    },
    {
      "date": "2023-05-08",
      "equity": 513433.54
    },
    {
      "date": "2023-05-09",
      "equity": 513433.54
    },
    {
      "date": "2023-05-10",
      "equity": 513433.54
    },
    {
      "date": "2023-05-11",
      "equity": 510460.9
    },
    {
      "date": "2023-05-12",
      "equity": 510343.5
    },
    {
      "date": "2023-05-15",
      "equity": 524515.9
    },
    {
      "date": "2023-05-16",
      "equity": 531590.1
    },
    {
      "date": "2023-05-17",
      "equity": 529187.5
    },
    {
      "date": "2023-05-18",
      "equity": 529187.5
    },
    {
      "date": "2023-05-19",
      "equity": 529187.5
    },
    {
      "date": "2023-05-22",
      "equity": 529187.5
    },
    {
      "date": "2023-05-23",
      "equity": 529187.5
    },
    {
      "date": "2023-05-24",
      "equity": 529187.5
    },
    {
      "date": "2023-05-25",
      "equity": 529187.5
    },
    {
      "date": "2023-05-26",
      "equity": 537981.14
    },
    {
      "date": "2023-05-29",
      "equity": 540674.24
    },
    {
      "date": "2023-05-30",
      "equity": 537954.1
    },
    {
      "date": "2023-05-31",
      "equity": 537954.1
    },
    {
      "date": "2023-06-01",
      "equity": 537584.02
    },
    {
      "date": "2023-06-02",
      "equity": 540365.66
    },
    {
      "date": "2023-06-05",
      "equity": 542272.26
    },
    {
      "date": "2023-06-06",
      "equity": 542087.06
    },
    {
      "date": "2023-06-07",
      "equity": 550752.86
    },
    {
      "date": "2023-06-08",
      "equity": 555774.0
    },
    {
      "date": "2023-06-09",
      "equity": 555857.6
    },
    {
      "date": "2023-06-12",
      "equity": 555857.6
    },
    {
      "date": "2023-06-13",
      "equity": 555857.6
    },
    {
      "date": "2023-06-14",
      "equity": 555857.6
    },
    {
      "date": "2023-06-15",
      "equity": 555857.6
    },
    {
      "date": "2023-06-16",
      "equity": 555857.6
    },
    {
      "date": "2023-06-19",
      "equity": 555857.6
    },
    {
      "date": "2023-06-20",
      "equity": 555857.6
    },
    {
      "date": "2023-06-21",
      "equity": 552183.8
    },
    {
      "date": "2023-06-22",
      "equity": 550218.2
    },
    {
      "date": "2023-06-23",
      "equity": 544953.62
    },
    {
      "date": "2023-06-26",
      "equity": 544953.62
    },
    {
      "date": "2023-06-27",
      "equity": 544953.62
    },
    {
      "date": "2023-06-28",
      "equity": 544953.62
    },
    {
      "date": "2023-06-30",
      "equity": 544953.62
    },
    {
      "date": "2023-07-03",
      "equity": 544953.62
    },
    {
      "date": "2023-07-04",
      "equity": 544953.62
    },
    {
      "date": "2023-07-05",
      "equity": 544953.62
    },
    {
      "date": "2023-07-06",
      "equity": 544953.62
    },
    {
      "date": "2023-07-07",
      "equity": 541533.11
    },
    {
      "date": "2023-07-10",
      "equity": 540911.61
    },
    {
      "date": "2023-07-11",
      "equity": 557618.66
    },
    {
      "date": "2023-07-12",
      "equity": 551963.01
    },
    {
      "date": "2023-07-13",
      "equity": 546838.17
    },
    {
      "date": "2023-07-14",
      "equity": 548279.66
    },
    {
      "date": "2023-07-17",
      "equity": 544503.82
    },
    {
      "date": "2023-07-18",
      "equity": 546072.72
    },
    {
      "date": "2023-07-19",
      "equity": 555059.98
    },
    {
      "date": "2023-07-20",
      "equity": 554218.71
    },
    {
      "date": "2023-07-21",
      "equity": 554218.71
    },
    {
      "date": "2023-07-24",
      "equity": 554218.71
    },
    {
      "date": "2023-07-25",
      "equity": 554218.71
    },
    {
      "date": "2023-07-26",
      "equity": 554218.71
    },
    {
      "date": "2023-07-27",
      "equity": 554218.71
    },
    {
      "date": "2023-07-28",
      "equity": 554218.71
    },
    {
      "date": "2023-07-31",
      "equity": 564800.55
    },
    {
      "date": "2023-08-01",
      "equity": 566263.95
    },
    {
      "date": "2023-08-02",
      "equity": 565372.95
    },
    {
      "date": "2023-08-03",
      "equity": 563163.44
    },
    {
      "date": "2023-08-04",
      "equity": 563163.44
    },
    {
      "date": "2023-08-07",
      "equity": 563163.44
    },
    {
      "date": "2023-08-08",
      "equity": 563163.44
    },
    {
      "date": "2023-08-09",
      "equity": 563163.44
    },
    {
      "date": "2023-08-10",
      "equity": 563163.44
    },
    {
      "date": "2023-08-11",
      "equity": 563163.44
    },
    {
      "date": "2023-08-14",
      "equity": 563163.44
    },
    {
      "date": "2023-08-16",
      "equity": 561664.04
    },
    {
      "date": "2023-08-17",
      "equity": 568722.44
    },
    {
      "date": "2023-08-18",
      "equity": 603561.26
    },
    {
      "date": "2023-08-21",
      "equity": 603561.26
    },
    {
      "date": "2023-08-22",
      "equity": 603561.26
    },
    {
      "date": "2023-08-23",
      "equity": 603561.26
    },
    {
      "date": "2023-08-24",
      "equity": 603561.26
    },
    {
      "date": "2023-08-25",
      "equity": 603561.26
    },
    {
      "date": "2023-08-28",
      "equity": 603561.26
    },
    {
      "date": "2023-08-29",
      "equity": 603561.26
    },
    {
      "date": "2023-08-30",
      "equity": 603561.26
    },
    {
      "date": "2023-08-31",
      "equity": 603561.26
    },
    {
      "date": "2023-09-01",
      "equity": 601604.9
    },
    {
      "date": "2023-09-04",
      "equity": 600892.09
    },
    {
      "date": "2023-09-05",
      "equity": 612194.99
    },
    {
      "date": "2023-09-06",
      "equity": 617360.29
    },
    {
      "date": "2023-09-07",
      "equity": 612314.54
    },
    {
      "date": "2023-09-08",
      "equity": 613448.14
    },
    {
      "date": "2023-09-11",
      "equity": 613448.14
    },
    {
      "date": "2023-09-12",
      "equity": 613448.14
    },
    {
      "date": "2023-09-13",
      "equity": 613448.14
    },
    {
      "date": "2023-09-14",
      "equity": 623605.65
    },
    {
      "date": "2023-09-15",
      "equity": 623482.6
    },
    {
      "date": "2023-09-18",
      "equity": 620106.75
    },
    {
      "date": "2023-09-20",
      "equity": 636408.2
    },
    {
      "date": "2023-09-21",
      "equity": 626300.89
    },
    {
      "date": "2023-09-22",
      "equity": 626300.89
    },
    {
      "date": "2023-09-25",
      "equity": 626300.89
    },
    {
      "date": "2023-09-26",
      "equity": 626300.89
    },
    {
      "date": "2023-09-27",
      "equity": 632572.54
    },
    {
      "date": "2023-09-28",
      "equity": 627290.89
    },
    {
      "date": "2023-09-29",
      "equity": 627290.89
    },
    {
      "date": "2023-10-03",
      "equity": 627290.89
    },
    {
      "date": "2023-10-04",
      "equity": 627290.89
    },
    {
      "date": "2023-10-05",
      "equity": 627290.89
    },
    {
      "date": "2023-10-06",
      "equity": 627290.89
    },
    {
      "date": "2023-10-09",
      "equity": 627290.89
    },
    {
      "date": "2023-10-10",
      "equity": 627290.89
    },
    {
      "date": "2023-10-11",
      "equity": 627290.89
    },
    {
      "date": "2023-10-12",
      "equity": 627290.89
    },
    {
      "date": "2023-10-13",
      "equity": 627290.89
    },
    {
      "date": "2023-10-16",
      "equity": 627290.89
    },
    {
      "date": "2023-10-17",
      "equity": 627290.89
    },
    {
      "date": "2023-10-18",
      "equity": 627290.89
    },
    {
      "date": "2023-10-19",
      "equity": 634467.29
    },
    {
      "date": "2023-10-20",
      "equity": 638960.24
    },
    {
      "date": "2023-10-23",
      "equity": 628075.07
    },
    {
      "date": "2023-10-25",
      "equity": 628075.07
    },
    {
      "date": "2023-10-26",
      "equity": 629179.16
    },
    {
      "date": "2023-10-27",
      "equity": 642668.81
    },
    {
      "date": "2023-10-30",
      "equity": 634405.52
    },
    {
      "date": "2023-10-31",
      "equity": 634405.52
    },
    {
      "date": "2023-11-01",
      "equity": 634405.52
    },
    {
      "date": "2023-11-02",
      "equity": 634405.52
    },
    {
      "date": "2023-11-03",
      "equity": 634405.52
    },
    {
      "date": "2023-11-06",
      "equity": 634405.52
    },
    {
      "date": "2023-11-07",
      "equity": 634405.52
    },
    {
      "date": "2023-11-08",
      "equity": 634405.52
    },
    {
      "date": "2023-11-09",
      "equity": 634405.52
    },
    {
      "date": "2023-11-10",
      "equity": 634405.52
    },
    {
      "date": "2023-11-13",
      "equity": 634405.52
    },
    {
      "date": "2023-11-15",
      "equity": 634405.52
    },
    {
      "date": "2023-11-16",
      "equity": 634405.52
    },
    {
      "date": "2023-11-17",
      "equity": 634405.52
    },
    {
      "date": "2023-11-20",
      "equity": 634405.52
    },
    {
      "date": "2023-11-21",
      "equity": 634405.52
    },
    {
      "date": "2023-11-22",
      "equity": 634405.52
    },
    {
      "date": "2023-11-23",
      "equity": 634405.52
    },
    {
      "date": "2023-11-24",
      "equity": 634405.52
    },
    {
      "date": "2023-11-28",
      "equity": 634405.52
    },
    {
      "date": "2023-11-29",
      "equity": 634405.52
    },
    {
      "date": "2023-11-30",
      "equity": 634405.52
    },
    {
      "date": "2023-12-01",
      "equity": 634405.52
    },
    {
      "date": "2023-12-04",
      "equity": 634405.52
    },
    {
      "date": "2023-12-05",
      "equity": 634405.52
    },
    {
      "date": "2023-12-06",
      "equity": 634405.52
    },
    {
      "date": "2023-12-07",
      "equity": 634405.52
    },
    {
      "date": "2023-12-08",
      "equity": 634405.52
    },
    {
      "date": "2023-12-11",
      "equity": 634405.52
    },
    {
      "date": "2023-12-12",
      "equity": 634405.52
    },
    {
      "date": "2023-12-13",
      "equity": 634405.52
    },
    {
      "date": "2023-12-14",
      "equity": 665397.01
    },
    {
      "date": "2023-12-15",
      "equity": 660248.31
    },
    {
      "date": "2023-12-18",
      "equity": 660248.31
    },
    {
      "date": "2023-12-19",
      "equity": 660248.31
    },
    {
      "date": "2023-12-20",
      "equity": 660248.31
    },
    {
      "date": "2023-12-21",
      "equity": 660248.31
    },
    {
      "date": "2023-12-22",
      "equity": 665985.35
    },
    {
      "date": "2023-12-26",
      "equity": 664682.65
    },
    {
      "date": "2023-12-27",
      "equity": 670932.5
    },
    {
      "date": "2023-12-28",
      "equity": 675344.75
    },
    {
      "date": "2023-12-29",
      "equity": 674717.05
    },
    {
      "date": "2024-01-01",
      "equity": 672168.82
    },
    {
      "date": "2024-01-02",
      "equity": 672168.82
    },
    {
      "date": "2024-01-03",
      "equity": 672168.82
    },
    {
      "date": "2024-01-04",
      "equity": 672168.82
    },
    {
      "date": "2024-01-05",
      "equity": 669177.97
    },
    {
      "date": "2024-01-08",
      "equity": 661805.62
    },
    {
      "date": "2024-01-09",
      "equity": 664358.32
    },
    {
      "date": "2024-01-10",
      "equity": 664739.29
    },
    {
      "date": "2024-01-11",
      "equity": 665955.5
    },
    {
      "date": "2024-01-12",
      "equity": 662921.95
    },
    {
      "date": "2024-01-15",
      "equity": 662921.95
    },
    {
      "date": "2024-01-16",
      "equity": 662921.95
    },
    {
      "date": "2024-01-17",
      "equity": 662921.95
    },
    {
      "date": "2024-01-18",
      "equity": 662921.95
    },
    {
      "date": "2024-01-19",
      "equity": 682961.21
    },
    {
      "date": "2024-01-23",
      "equity": 664790.45
    },
    {
      "date": "2024-01-24",
      "equity": 664006.02
    },
    {
      "date": "2024-01-25",
      "equity": 645991.01
    },
    {
      "date": "2024-01-29",
      "equity": 653695.31
    },
    {
      "date": "2024-01-30",
      "equity": 645969.96
    },
    {
      "date": "2024-01-31",
      "equity": 658263.16
    },
    {
      "date": "2024-02-01",
      "equity": 660396.24
    },
    {
      "date": "2024-02-02",
      "equity": 661805.99
    },
    {
      "date": "2024-02-05",
      "equity": 655546.26
    },
    {
      "date": "2024-02-06",
      "equity": 655546.26
    },
    {
      "date": "2024-02-07",
      "equity": 652702.99
    },
    {
      "date": "2024-02-08",
      "equity": 675852.64
    },
    {
      "date": "2024-02-09",
      "equity": 668461.38
    },
    {
      "date": "2024-02-12",
      "equity": 668461.38
    },
    {
      "date": "2024-02-13",
      "equity": 668461.38
    },
    {
      "date": "2024-02-14",
      "equity": 668461.38
    },
    {
      "date": "2024-02-15",
      "equity": 666952.26
    },
    {
      "date": "2024-02-16",
      "equity": 671843.46
    },
    {
      "date": "2024-02-19",
      "equity": 671171.46
    },
    {
      "date": "2024-02-20",
      "equity": 674855.46
    },
    {
      "date": "2024-02-21",
      "equity": 674349.06
    },
    {
      "date": "2024-02-22",
      "equity": 669297.42
    },
    {
      "date": "2024-02-23",
      "equity": 669297.42
    },
    {
      "date": "2024-02-26",
      "equity": 665391.0
    },
    {
      "date": "2024-02-27",
      "equity": 672824.7
    },
    {
      "date": "2024-02-28",
      "equity": 673308.9
    },
    {
      "date": "2024-02-29",
      "equity": 667860.16
    },
    {
      "date": "2024-03-01",
      "equity": 665652.16
    },
    {
      "date": "2024-03-04",
      "equity": 663497.98
    },
    {
      "date": "2024-03-05",
      "equity": 663497.98
    },
    {
      "date": "2024-03-06",
      "equity": 672138.26
    },
    {
      "date": "2024-03-07",
      "equity": 673082.85
    },
    {
      "date": "2024-03-11",
      "equity": 686156.3
    },
    {
      "date": "2024-03-12",
      "equity": 685265.7
    },
    {
      "date": "2024-03-13",
      "equity": 684652.0
    },
    {
      "date": "2024-03-14",
      "equity": 694290.46
    },
    {
      "date": "2024-03-15",
      "equity": 698240.8
    },
    {
      "date": "2024-03-18",
      "equity": 710022.55
    },
    {
      "date": "2024-03-19",
      "equity": 695484.55
    },
    {
      "date": "2024-03-20",
      "equity": 695146.7
    },
    {
      "date": "2024-03-21",
      "equity": 693602.76
    },
    {
      "date": "2024-03-22",
      "equity": 693602.76
    },
    {
      "date": "2024-03-26",
      "equity": 693602.76
    },
    {
      "date": "2024-03-27",
      "equity": 693602.76
    },
    {
      "date": "2024-03-28",
      "equity": 693602.76
    },
    {
      "date": "2024-04-01",
      "equity": 693602.76
    },
    {
      "date": "2024-04-02",
      "equity": 693602.76
    },
    {
      "date": "2024-04-03",
      "equity": 693602.76
    },
    {
      "date": "2024-04-04",
      "equity": 699759.01
    },
    {
      "date": "2024-04-05",
      "equity": 692690.49
    },
    {
      "date": "2024-04-08",
      "equity": 695685.54
    },
    {
      "date": "2024-04-09",
      "equity": 688768.44
    },
    {
      "date": "2024-04-10",
      "equity": 702351.39
    },
    {
      "date": "2024-04-12",
      "equity": 704821.79
    },
    {
      "date": "2024-04-15",
      "equity": 704821.79
    },
    {
      "date": "2024-04-16",
      "equity": 704821.79
    },
    {
      "date": "2024-04-18",
      "equity": 704821.79
    },
    {
      "date": "2024-04-19",
      "equity": 704821.79
    },
    {
      "date": "2024-04-22",
      "equity": 716971.07
    },
    {
      "date": "2024-04-23",
      "equity": 718515.47
    },
    {
      "date": "2024-04-24",
      "equity": 714525.77
    },
    {
      "date": "2024-04-25",
      "equity": 731599.97
    },
    {
      "date": "2024-04-26",
      "equity": 732243.47
    },
    {
      "date": "2024-04-29",
      "equity": 730249.78
    },
    {
      "date": "2024-04-30",
      "equity": 730249.78
    },
    {
      "date": "2024-05-02",
      "equity": 730249.78
    },
    {
      "date": "2024-05-03",
      "equity": 730249.78
    },
    {
      "date": "2024-05-06",
      "equity": 730249.78
    },
    {
      "date": "2024-05-07",
      "equity": 730249.78
    },
    {
      "date": "2024-05-08",
      "equity": 737486.1
    },
    {
      "date": "2024-05-09",
      "equity": 735463.3
    },
    {
      "date": "2024-05-10",
      "equity": 744347.5
    },
    {
      "date": "2024-05-13",
      "equity": 744261.7
    },
    {
      "date": "2024-05-14",
      "equity": 753433.59
    },
    {
      "date": "2024-05-15",
      "equity": 749594.64
    },
    {
      "date": "2024-05-16",
      "equity": 764074.05
    },
    {
      "date": "2024-05-17",
      "equity": 790580.59
    },
    {
      "date": "2024-05-21",
      "equity": 786679.29
    },
    {
      "date": "2024-05-22",
      "equity": 788334.84
    },
    {
      "date": "2024-05-23",
      "equity": 808188.58
    },
    {
      "date": "2024-05-24",
      "equity": 809089.96
    },
    {
      "date": "2024-05-27",
      "equity": 803779.67
    },
    {
      "date": "2024-05-28",
      "equity": 794049.95
    },
    {
      "date": "2024-05-29",
      "equity": 797250.7
    },
    {
      "date": "2024-05-30",
      "equity": 792220.95
    },
    {
      "date": "2024-05-31",
      "equity": 781063.8
    },
    {
      "date": "2024-06-03",
      "equity": 781063.8
    },
    {
      "date": "2024-06-04",
      "equity": 781063.8
    },
    {
      "date": "2024-06-05",
      "equity": 825108.5
    },
    {
      "date": "2024-06-06",
      "equity": 837815.83
    },
    {
      "date": "2024-06-07",
      "equity": 856213.63
    },
    {
      "date": "2024-06-10",
      "equity": 840693.11
    },
    {
      "date": "2024-06-11",
      "equity": 851831.16
    },
    {
      "date": "2024-06-12",
      "equity": 852985.71
    },
    {
      "date": "2024-06-13",
      "equity": 867990.09
    },
    {
      "date": "2024-06-14",
      "equity": 868691.24
    },
    {
      "date": "2024-06-18",
      "equity": 868691.24
    },
    {
      "date": "2024-06-19",
      "equity": 868691.24
    },
    {
      "date": "2024-06-20",
      "equity": 868962.14
    },
    {
      "date": "2024-06-21",
      "equity": 869155.64
    },
    {
      "date": "2024-06-24",
      "equity": 873541.64
    },
    {
      "date": "2024-06-25",
      "equity": 879153.14
    },
    {
      "date": "2024-06-26",
      "equity": 893049.92
    },
    {
      "date": "2024-06-27",
      "equity": 893915.94
    },
    {
      "date": "2024-06-28",
      "equity": 904690.84
    },
    {
      "date": "2024-07-01",
      "equity": 914977.44
    },
    {
      "date": "2024-07-02",
      "equity": 897914.5
    },
    {
      "date": "2024-07-03",
      "equity": 897914.5
    },
    {
      "date": "2024-07-04",
      "equity": 897914.5
    },
    {
      "date": "2024-07-05",
      "equity": 897914.5
    },
    {
      "date": "2024-07-08",
      "equity": 897914.5
    },
    {
      "date": "2024-07-09",
      "equity": 897914.5
    },
    {
      "date": "2024-07-10",
      "equity": 895229.3
    },
    {
      "date": "2024-07-11",
      "equity": 893171.3
    },
    {
      "date": "2024-07-12",
      "equity": 893563.3
    },
    {
      "date": "2024-07-15",
      "equity": 893269.3
    },
    {
      "date": "2024-07-16",
      "equity": 889554.04
    },
    {
      "date": "2024-07-18",
      "equity": 889554.04
    },
    {
      "date": "2024-07-19",
      "equity": 869167.86
    },
    {
      "date": "2024-07-22",
      "equity": 869559.9
    },
    {
      "date": "2024-07-23",
      "equity": 841851.65
    },
    {
      "date": "2024-07-24",
      "equity": 847843.27
    },
    {
      "date": "2024-07-25",
      "equity": 849165.62
    },
    {
      "date": "2024-07-26",
      "equity": 875427.47
    },
    {
      "date": "2024-07-29",
      "equity": 887386.72
    },
    {
      "date": "2024-07-30",
      "equity": 893666.87
    },
    {
      "date": "2024-07-31",
      "equity": 889348.97
    },
    {
      "date": "2024-08-01",
      "equity": 889348.97
    },
    {
      "date": "2024-08-02",
      "equity": 889348.97
    },
    {
      "date": "2024-08-05",
      "equity": 889348.97
    },
    {
      "date": "2024-08-06",
      "equity": 878881.51
    },
    {
      "date": "2024-08-07",
      "equity": 905271.21
    },
    {
      "date": "2024-08-08",
      "equity": 895927.26
    },
    {
      "date": "2024-08-09",
      "equity": 920913.61
    },
    {
      "date": "2024-08-12",
      "equity": 930480.96
    },
    {
      "date": "2024-08-13",
      "equity": 928434.38
    },
    {
      "date": "2024-08-14",
      "equity": 928434.38
    },
    {
      "date": "2024-08-16",
      "equity": 928434.38
    },
    {
      "date": "2024-08-19",
      "equity": 928434.38
    },
    {
      "date": "2024-08-20",
      "equity": 928434.38
    },
    {
      "date": "2024-08-21",
      "equity": 928434.38
    },
    {
      "date": "2024-08-22",
      "equity": 933443.02
    },
    {
      "date": "2024-08-23",
      "equity": 942582.22
    },
    {
      "date": "2024-08-26",
      "equity": 945628.62
    },
    {
      "date": "2024-08-27",
      "equity": 949750.22
    },
    {
      "date": "2024-08-28",
      "equity": 964803.02
    },
    {
      "date": "2024-08-29",
      "equity": 959161.35
    },
    {
      "date": "2024-08-30",
      "equity": 959161.35
    },
    {
      "date": "2024-09-02",
      "equity": 959161.35
    },
    {
      "date": "2024-09-03",
      "equity": 959161.35
    },
    {
      "date": "2024-09-04",
      "equity": 959161.35
    },
    {
      "date": "2024-09-05",
      "equity": 977200.05
    },
    {
      "date": "2024-09-06",
      "equity": 973953.54
    },
    {
      "date": "2024-09-09",
      "equity": 975728.84
    },
    {
      "date": "2024-09-10",
      "equity": 976688.24
    },
    {
      "date": "2024-09-11",
      "equity": 977594.06
    },
    {
      "date": "2024-09-12",
      "equity": 994484.96
    },
    {
      "date": "2024-09-13",
      "equity": 995994.88
    },
    {
      "date": "2024-09-16",
      "equity": 993329.98
    },
    {
      "date": "2024-09-17",
      "equity": 989513.64
    },
    {
      "date": "2024-09-18",
      "equity": 989513.64
    },
    {
      "date": "2024-09-19",
      "equity": 989513.64
    },
    {
      "date": "2024-09-20",
      "equity": 989513.64
    },
    {
      "date": "2024-09-23",
      "equity": 978310.9
    },
    {
      "date": "2024-09-24",
      "equity": 992041.72
    },
    {
      "date": "2024-09-25",
      "equity": 974042.32
    },
    {
      "date": "2024-09-26",
      "equity": 976243.12
    },
    {
      "date": "2024-09-27",
      "equity": 974720.72
    },
    {
      "date": "2024-09-30",
      "equity": 974720.72
    },
    {
      "date": "2024-10-01",
      "equity": 974720.72
    },
    {
      "date": "2024-10-03",
      "equity": 974720.72
    },
    {
      "date": "2024-10-04",
      "equity": 962558.15
    },
    {
      "date": "2024-10-07",
      "equity": 952749.19
    },
    {
      "date": "2024-10-08",
      "equity": 968528.09
    },
    {
      "date": "2024-10-09",
      "equity": 966908.39
    },
    {
      "date": "2024-10-10",
      "equity": 965709.58
    },
    {
      "date": "2024-10-11",
      "equity": 968316.68
    },
    {
      "date": "2024-10-14",
      "equity": 967397.43
    },
    {
      "date": "2024-10-15",
      "equity": 967397.43
    },
    {
      "date": "2024-10-16",
      "equity": 967397.43
    },
    {
      "date": "2024-10-17",
      "equity": 967397.43
    },
    {
      "date": "2024-10-18",
      "equity": 967397.43
    },
    {
      "date": "2024-10-21",
      "equity": 967397.43
    },
    {
      "date": "2024-10-22",
      "equity": 967397.43
    },
    {
      "date": "2024-10-23",
      "equity": 967397.43
    },
    {
      "date": "2024-10-24",
      "equity": 967397.43
    },
    {
      "date": "2024-10-25",
      "equity": 969585.87
    },
    {
      "date": "2024-10-28",
      "equity": 993656.17
    },
    {
      "date": "2024-10-29",
      "equity": 992805.99
    },
    {
      "date": "2024-10-30",
      "equity": 994287.75
    },
    {
      "date": "2024-10-31",
      "equity": 986444.25
    },
    {
      "date": "2024-11-01",
      "equity": 987899.55
    },
    {
      "date": "2024-11-04",
      "equity": 977850.78
    },
    {
      "date": "2024-11-05",
      "equity": 977850.78
    },
    {
      "date": "2024-11-06",
      "equity": 977850.78
    },
    {
      "date": "2024-11-07",
      "equity": 977850.78
    },
    {
      "date": "2024-11-08",
      "equity": 977850.78
    },
    {
      "date": "2024-11-11",
      "equity": 977850.78
    },
    {
      "date": "2024-11-12",
      "equity": 977850.78
    },
    {
      "date": "2024-11-13",
      "equity": 977850.78
    },
    {
      "date": "2024-11-14",
      "equity": 977850.78
    },
    {
      "date": "2024-11-18",
      "equity": 977850.78
    },
    {
      "date": "2024-11-19",
      "equity": 988626.02
    },
    {
      "date": "2024-11-21",
      "equity": 988199.72
    },
    {
      "date": "2024-11-22",
      "equity": 989986.12
    },
    {
      "date": "2024-11-25",
      "equity": 1006226.12
    },
    {
      "date": "2024-11-26",
      "equity": 1004190.3
    },
    {
      "date": "2024-11-27",
      "equity": 1004190.3
    },
    {
      "date": "2024-11-28",
      "equity": 1004190.3
    },
    {
      "date": "2024-11-29",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-02",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-03",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-04",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-05",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-06",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-09",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-10",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-11",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-12",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-13",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-16",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-17",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-18",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-19",
      "equity": 1004190.3
    },
    {
      "date": "2024-12-20",
      "equity": 988821.2
    },
    {
      "date": "2024-12-23",
      "equity": 988821.2
    },
    {
      "date": "2024-12-24",
      "equity": 988821.2
    },
    {
      "date": "2024-12-26",
      "equity": 988821.2
    },
    {
      "date": "2024-12-27",
      "equity": 988821.2
    },
    {
      "date": "2024-12-30",
      "equity": 988821.2
    },
    {
      "date": "2024-12-31",
      "equity": 971952.09
    },
    {
      "date": "2025-01-01",
      "equity": 971952.09
    },
    {
      "date": "2025-01-02",
      "equity": 971952.09
    },
    {
      "date": "2025-01-03",
      "equity": 971952.09
    },
    {
      "date": "2025-01-06",
      "equity": 971952.09
    },
    {
      "date": "2025-01-07",
      "equity": 971952.09
    },
    {
      "date": "2025-01-08",
      "equity": 954574.29
    },
    {
      "date": "2025-01-09",
      "equity": 954574.29
    },
    {
      "date": "2025-01-10",
      "equity": 954574.29
    },
    {
      "date": "2025-01-13",
      "equity": 954574.29
    },
    {
      "date": "2025-01-14",
      "equity": 954574.29
    },
    {
      "date": "2025-01-15",
      "equity": 954574.29
    },
    {
      "date": "2025-01-16",
      "equity": 954574.29
    },
    {
      "date": "2025-01-17",
      "equity": 954574.29
    },
    {
      "date": "2025-01-20",
      "equity": 954574.29
    },
    {
      "date": "2025-01-21",
      "equity": 954574.29
    },
    {
      "date": "2025-01-22",
      "equity": 954574.29
    },
    {
      "date": "2025-01-23",
      "equity": 954574.29
    },
    {
      "date": "2025-01-24",
      "equity": 954574.29
    },
    {
      "date": "2025-01-27",
      "equity": 954574.29
    },
    {
      "date": "2025-01-28",
      "equity": 954574.29
    },
    {
      "date": "2025-01-29",
      "equity": 954574.29
    },
    {
      "date": "2025-01-30",
      "equity": 954574.29
    },
    {
      "date": "2025-01-31",
      "equity": 954574.29
    },
    {
      "date": "2025-02-03",
      "equity": 954574.29
    },
    {
      "date": "2025-02-04",
      "equity": 954574.29
    },
    {
      "date": "2025-02-05",
      "equity": 954574.29
    },
    {
      "date": "2025-02-06",
      "equity": 954574.29
    },
    {
      "date": "2025-02-07",
      "equity": 954574.29
    },
    {
      "date": "2025-02-10",
      "equity": 954574.29
    },
    {
      "date": "2025-02-11",
      "equity": 954574.29
    },
    {
      "date": "2025-02-12",
      "equity": 954574.29
    },
    {
      "date": "2025-02-13",
      "equity": 954574.29
    },
    {
      "date": "2025-02-14",
      "equity": 954574.29
    },
    {
      "date": "2025-02-17",
      "equity": 954574.29
    },
    {
      "date": "2025-02-18",
      "equity": 954574.29
    },
    {
      "date": "2025-02-19",
      "equity": 954574.29
    },
    {
      "date": "2025-02-20",
      "equity": 954574.29
    },
    {
      "date": "2025-02-21",
      "equity": 954574.29
    },
    {
      "date": "2025-02-24",
      "equity": 954574.29
    },
    {
      "date": "2025-02-25",
      "equity": 954574.29
    },
    {
      "date": "2025-02-27",
      "equity": 954574.29
    },
    {
      "date": "2025-02-28",
      "equity": 954574.29
    },
    {
      "date": "2025-03-03",
      "equity": 954574.29
    },
    {
      "date": "2025-03-04",
      "equity": 954574.29
    },
    {
      "date": "2025-03-05",
      "equity": 954574.29
    },
    {
      "date": "2025-03-06",
      "equity": 954574.29
    },
    {
      "date": "2025-03-07",
      "equity": 954574.29
    },
    {
      "date": "2025-03-10",
      "equity": 954574.29
    },
    {
      "date": "2025-03-11",
      "equity": 954574.29
    },
    {
      "date": "2025-03-12",
      "equity": 954574.29
    },
    {
      "date": "2025-03-13",
      "equity": 954574.29
    },
    {
      "date": "2025-03-17",
      "equity": 954574.29
    },
    {
      "date": "2025-03-18",
      "equity": 954574.29
    },
    {
      "date": "2025-03-19",
      "equity": 954574.29
    },
    {
      "date": "2025-03-20",
      "equity": 954574.29
    },
    {
      "date": "2025-03-21",
      "equity": 954574.29
    },
    {
      "date": "2025-03-24",
      "equity": 954574.29
    },
    {
      "date": "2025-03-25",
      "equity": 954574.29
    },
    {
      "date": "2025-03-26",
      "equity": 954574.29
    },
    {
      "date": "2025-03-27",
      "equity": 954574.29
    },
    {
      "date": "2025-03-28",
      "equity": 954574.29
    },
    {
      "date": "2025-04-01",
      "equity": 954574.29
    },
    {
      "date": "2025-04-02",
      "equity": 954574.29
    },
    {
      "date": "2025-04-03",
      "equity": 954574.29
    },
    {
      "date": "2025-04-04",
      "equity": 954574.29
    },
    {
      "date": "2025-04-07",
      "equity": 954574.29
    },
    {
      "date": "2025-04-08",
      "equity": 954574.29
    },
    {
      "date": "2025-04-09",
      "equity": 954574.29
    },
    {
      "date": "2025-04-11",
      "equity": 954574.29
    },
    {
      "date": "2025-04-15",
      "equity": 954574.29
    },
    {
      "date": "2025-04-16",
      "equity": 954574.29
    },
    {
      "date": "2025-04-17",
      "equity": 954574.29
    },
    {
      "date": "2025-04-21",
      "equity": 954574.29
    },
    {
      "date": "2025-04-22",
      "equity": 954574.29
    },
    {
      "date": "2025-04-23",
      "equity": 954574.29
    },
    {
      "date": "2025-04-24",
      "equity": 954574.29
    },
    {
      "date": "2025-04-25",
      "equity": 954574.29
    },
    {
      "date": "2025-04-28",
      "equity": 954574.29
    },
    {
      "date": "2025-04-29",
      "equity": 954574.29
    },
    {
      "date": "2025-04-30",
      "equity": 954574.29
    },
    {
      "date": "2025-05-02",
      "equity": 954574.29
    },
    {
      "date": "2025-05-05",
      "equity": 956855.29
    },
    {
      "date": "2025-05-06",
      "equity": 950130.29
    },
    {
      "date": "2025-05-07",
      "equity": 959580.29
    },
    {
      "date": "2025-05-08",
      "equity": 951880.29
    },
    {
      "date": "2025-05-09",
      "equity": 939805.62
    },
    {
      "date": "2025-05-12",
      "equity": 939805.62
    },
    {
      "date": "2025-05-13",
      "equity": 939805.62
    },
    {
      "date": "2025-05-14",
      "equity": 939805.62
    },
    {
      "date": "2025-05-15",
      "equity": 939805.62
    },
    {
      "date": "2025-05-16",
      "equity": 943048.79
    },
    {
      "date": "2025-05-19",
      "equity": 949275.69
    },
    {
      "date": "2025-05-20",
      "equity": 938339.41
    },
    {
      "date": "2025-05-21",
      "equity": 935929.66
    },
    {
      "date": "2025-05-22",
      "equity": 924634.46
    },
    {
      "date": "2025-05-23",
      "equity": 924210.61
    },
    {
      "date": "2025-05-26",
      "equity": 920456.51
    },
    {
      "date": "2025-05-27",
      "equity": 924513.36
    },
    {
      "date": "2025-05-28",
      "equity": 932017.42
    },
    {
      "date": "2025-05-29",
      "equity": 932017.42
    },
    {
      "date": "2025-05-30",
      "equity": 934237.72
    },
    {
      "date": "2025-06-02",
      "equity": 929101.72
    },
    {
      "date": "2025-06-03",
      "equity": 924229.12
    },
    {
      "date": "2025-06-04",
      "equity": 934943.92
    },
    {
      "date": "2025-06-05",
      "equity": 942787.6
    },
    {
      "date": "2025-06-06",
      "equity": 945930.92
    },
    {
      "date": "2025-06-09",
      "equity": 945930.92
    },
    {
      "date": "2025-06-10",
      "equity": 945930.92
    },
    {
      "date": "2025-06-11",
      "equity": 945930.92
    },
    {
      "date": "2025-06-12",
      "equity": 951515.21
    },
    {
      "date": "2025-06-13",
      "equity": 951321.21
    },
    {
      "date": "2025-06-16",
      "equity": 962912.71
    },
    {
      "date": "2025-06-17",
      "equity": 954486.42
    },
    {
      "date": "2025-06-18",
      "equity": 954486.42
    },
    {
      "date": "2025-06-19",
      "equity": 954486.42
    },
    {
      "date": "2025-06-20",
      "equity": 954486.42
    },
    {
      "date": "2025-06-23",
      "equity": 954486.42
    },
    {
      "date": "2025-06-24",
      "equity": 954486.42
    },
    {
      "date": "2025-06-25",
      "equity": 954486.42
    },
    {
      "date": "2025-06-26",
      "equity": 954486.42
    },
    {
      "date": "2025-06-27",
      "equity": 954486.42
    },
    {
      "date": "2025-06-30",
      "equity": 954486.42
    },
    {
      "date": "2025-07-01",
      "equity": 954486.42
    },
    {
      "date": "2025-07-02",
      "equity": 954486.42
    },
    {
      "date": "2025-07-03",
      "equity": 954486.42
    },
    {
      "date": "2025-07-04",
      "equity": 954486.42
    },
    {
      "date": "2025-07-07",
      "equity": 954486.42
    },
    {
      "date": "2025-07-08",
      "equity": 954486.42
    },
    {
      "date": "2025-07-09",
      "equity": 954486.42
    },
    {
      "date": "2025-07-10",
      "equity": 954486.42
    },
    {
      "date": "2025-07-11",
      "equity": 954486.42
    },
    {
      "date": "2025-07-14",
      "equity": 954486.42
    },
    {
      "date": "2025-07-15",
      "equity": 954486.42
    },
    {
      "date": "2025-07-16",
      "equity": 954486.42
    },
    {
      "date": "2025-07-17",
      "equity": 954486.42
    },
    {
      "date": "2025-07-18",
      "equity": 954486.42
    },
    {
      "date": "2025-07-21",
      "equity": 954486.42
    },
    {
      "date": "2025-07-22",
      "equity": 954486.42
    },
    {
      "date": "2025-07-23",
      "equity": 954486.42
    },
    {
      "date": "2025-07-24",
      "equity": 954486.42
    },
    {
      "date": "2025-07-25",
      "equity": 954486.42
    },
    {
      "date": "2025-07-28",
      "equity": 954486.42
    },
    {
      "date": "2025-07-29",
      "equity": 954486.42
    },
    {
      "date": "2025-07-30",
      "equity": 954486.42
    },
    {
      "date": "2025-07-31",
      "equity": 954486.42
    },
    {
      "date": "2025-08-01",
      "equity": 954486.42
    },
    {
      "date": "2025-08-04",
      "equity": 954486.42
    },
    {
      "date": "2025-08-05",
      "equity": 954486.42
    },
    {
      "date": "2025-08-06",
      "equity": 954486.42
    },
    {
      "date": "2025-08-07",
      "equity": 954486.42
    },
    {
      "date": "2025-08-08",
      "equity": 954486.42
    },
    {
      "date": "2025-08-11",
      "equity": 954486.42
    },
    {
      "date": "2025-08-12",
      "equity": 954486.42
    },
    {
      "date": "2025-08-13",
      "equity": 954486.42
    },
    {
      "date": "2025-08-14",
      "equity": 954486.42
    },
    {
      "date": "2025-08-18",
      "equity": 954486.42
    },
    {
      "date": "2025-08-19",
      "equity": 954486.42
    },
    {
      "date": "2025-08-20",
      "equity": 954486.42
    },
    {
      "date": "2025-08-21",
      "equity": 954486.42
    },
    {
      "date": "2025-08-22",
      "equity": 954486.42
    },
    {
      "date": "2025-08-25",
      "equity": 954486.42
    },
    {
      "date": "2025-08-26",
      "equity": 954486.42
    },
    {
      "date": "2025-08-28",
      "equity": 954486.42
    },
    {
      "date": "2025-08-29",
      "equity": 954486.42
    },
    {
      "date": "2025-09-01",
      "equity": 954486.42
    },
    {
      "date": "2025-09-02",
      "equity": 954486.42
    },
    {
      "date": "2025-09-03",
      "equity": 954486.42
    },
    {
      "date": "2025-09-04",
      "equity": 954486.42
    },
    {
      "date": "2025-09-05",
      "equity": 954486.42
    },
    {
      "date": "2025-09-08",
      "equity": 954486.42
    },
    {
      "date": "2025-09-09",
      "equity": 954486.42
    },
    {
      "date": "2025-09-10",
      "equity": 954486.42
    },
    {
      "date": "2025-09-11",
      "equity": 954486.42
    },
    {
      "date": "2025-09-12",
      "equity": 954486.42
    },
    {
      "date": "2025-09-15",
      "equity": 954486.42
    },
    {
      "date": "2025-09-16",
      "equity": 954486.42
    },
    {
      "date": "2025-09-17",
      "equity": 954486.42
    },
    {
      "date": "2025-09-18",
      "equity": 954486.42
    },
    {
      "date": "2025-09-19",
      "equity": 954486.42
    },
    {
      "date": "2025-09-22",
      "equity": 954486.42
    },
    {
      "date": "2025-09-23",
      "equity": 954486.42
    },
    {
      "date": "2025-09-24",
      "equity": 954486.42
    },
    {
      "date": "2025-09-25",
      "equity": 954486.42
    },
    {
      "date": "2025-09-26",
      "equity": 954486.42
    },
    {
      "date": "2025-09-29",
      "equity": 954486.42
    },
    {
      "date": "2025-09-30",
      "equity": 954486.42
    },
    {
      "date": "2025-10-01",
      "equity": 954486.42
    },
    {
      "date": "2025-10-03",
      "equity": 954486.42
    },
    {
      "date": "2025-10-06",
      "equity": 954486.42
    },
    {
      "date": "2025-10-07",
      "equity": 954486.42
    },
    {
      "date": "2025-10-08",
      "equity": 954486.42
    },
    {
      "date": "2025-10-09",
      "equity": 954486.42
    },
    {
      "date": "2025-10-10",
      "equity": 954486.42
    },
    {
      "date": "2025-10-13",
      "equity": 954486.42
    },
    {
      "date": "2025-10-14",
      "equity": 954486.42
    },
    {
      "date": "2025-10-15",
      "equity": 954486.42
    },
    {
      "date": "2025-10-16",
      "equity": 954486.42
    },
    {
      "date": "2025-10-17",
      "equity": 954486.42
    },
    {
      "date": "2025-10-20",
      "equity": 969715.06
    },
    {
      "date": "2025-10-21",
      "equity": 955979.04
    },
    {
      "date": "2025-10-23",
      "equity": 955979.04
    },
    {
      "date": "2025-10-24",
      "equity": 955979.04
    },
    {
      "date": "2025-10-27",
      "equity": 955979.04
    },
    {
      "date": "2025-10-28",
      "equity": 955979.04
    },
    {
      "date": "2025-10-29",
      "equity": 955979.04
    },
    {
      "date": "2025-10-30",
      "equity": 955979.04
    },
    {
      "date": "2025-10-31",
      "equity": 955004.2
    },
    {
      "date": "2025-11-03",
      "equity": 1033966.24
    },
    {
      "date": "2025-11-04",
      "equity": 1047573.3
    },
    {
      "date": "2025-11-06",
      "equity": 1047573.3
    },
    {
      "date": "2025-11-07",
      "equity": 1048827.6
    },
    {
      "date": "2025-11-10",
      "equity": 1042723.46
    },
    {
      "date": "2025-11-11",
      "equity": 1052527.96
    },
    {
      "date": "2025-11-12",
      "equity": 1053394.46
    },
    {
      "date": "2025-11-13",
      "equity": 1072697.96
    },
    {
      "date": "2025-11-14",
      "equity": 1057511.79
    },
    {
      "date": "2025-11-17",
      "equity": 1057511.79
    },
    {
      "date": "2025-11-18",
      "equity": 1053767.58
    },
    {
      "date": "2025-11-19",
      "equity": 1065001.58
    },
    {
      "date": "2025-11-20",
      "equity": 1096374.58
    },
    {
      "date": "2025-11-21",
      "equity": 1097607.58
    },
    {
      "date": "2025-11-24",
      "equity": 1112925.41
    },
    {
      "date": "2025-11-25",
      "equity": 1112925.41
    },
    {
      "date": "2025-11-26",
      "equity": 1112925.41
    },
    {
      "date": "2025-11-27",
      "equity": 1112925.41
    },
    {
      "date": "2025-11-28",
      "equity": 1112925.41
    },
    {
      "date": "2025-12-01",
      "equity": 1112925.41
    },
    {
      "date": "2025-12-02",
      "equity": 1112925.41
    },
    {
      "date": "2025-12-03",
      "equity": 1110457.25
    },
    {
      "date": "2025-12-04",
      "equity": 1104286.85
    },
    {
      "date": "2025-12-05",
      "equity": 1119660.45
    },
    {
      "date": "2025-12-08",
      "equity": 1110265.19
    },
    {
      "date": "2025-12-09",
      "equity": 1100871.22
    },
    {
      "date": "2025-12-10",
      "equity": 1100871.22
    },
    {
      "date": "2025-12-11",
      "equity": 1100871.22
    },
    {
      "date": "2025-12-12",
      "equity": 1100871.22
    },
    {
      "date": "2025-12-15",
      "equity": 1105697.27
    },
    {
      "date": "2025-12-16",
      "equity": 1104522.87
    },
    {
      "date": "2025-12-17",
      "equity": 1096412.17
    },
    {
      "date": "2025-12-18",
      "equity": 1100118.87
    },
    {
      "date": "2025-12-19",
      "equity": 1096669.07
    },
    {
      "date": "2025-12-22",
      "equity": 1103015.56
    },
    {
      "date": "2025-12-23",
      "equity": 1103015.56
    },
    {
      "date": "2025-12-24",
      "equity": 1103015.56
    },
    {
      "date": "2025-12-26",
      "equity": 1103015.56
    },
    {
      "date": "2025-12-29",
      "equity": 1103015.56
    },
    {
      "date": "2025-12-30",
      "equity": 1103015.56
    },
    {
      "date": "2025-12-31",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-01",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-02",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-05",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-06",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-07",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-08",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-09",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-12",
      "equity": 1103015.56
    },
    {
      "date": "2026-01-13",
      "equity": 1101194.44
    },
    {
      "date": "2026-01-14",
      "equity": 1120901.56
    },
    {
      "date": "2026-01-16",
      "equity": 1141974.52
    },
    {
      "date": "2026-01-19",
      "equity": 1140218.44
    },
    {
      "date": "2026-01-20",
      "equity": 1140334.19
    },
    {
      "date": "2026-01-21",
      "equity": 1140334.19
    },
    {
      "date": "2026-01-22",
      "equity": 1140334.19
    },
    {
      "date": "2026-01-23",
      "equity": 1140334.19
    },
    {
      "date": "2026-01-27",
      "equity": 1140334.19
    },
    {
      "date": "2026-01-28",
      "equity": 1140334.19
    },
    {
      "date": "2026-01-29",
      "equity": 1140334.19
    },
    {
      "date": "2026-01-30",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-02",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-03",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-04",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-05",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-06",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-09",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-10",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-11",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-12",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-13",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-16",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-17",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-18",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-19",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-20",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-23",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-24",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-25",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-26",
      "equity": 1140334.19
    },
    {
      "date": "2026-02-27",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-02",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-04",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-05",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-06",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-09",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-10",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-11",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-12",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-13",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-16",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-17",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-18",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-19",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-20",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-23",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-24",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-25",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-27",
      "equity": 1140334.19
    },
    {
      "date": "2026-03-30",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-01",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-02",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-06",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-07",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-08",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-09",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-10",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-13",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-15",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-16",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-17",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-20",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-21",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-22",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-23",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-24",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-27",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-28",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-29",
      "equity": 1140334.19
    },
    {
      "date": "2026-04-30",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-04",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-05",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-06",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-07",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-08",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-11",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-12",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-13",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-14",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-15",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-18",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-19",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-20",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-21",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-22",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-25",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-26",
      "equity": 1140334.19
    },
    {
      "date": "2026-05-27",
      "equity": 1131120.91
    },
    {
      "date": "2026-05-29",
      "equity": 1124428.11
    },
    {
      "date": "2026-06-01",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-02",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-03",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-04",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-05",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-08",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-09",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-10",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-11",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-12",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-15",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-16",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-17",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-18",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-19",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-22",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-23",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-24",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-25",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-29",
      "equity": 1104764.86
    },
    {
      "date": "2026-06-30",
      "equity": 1104764.86
    },
    {
      "date": "2026-07-01",
      "equity": 1104764.86
    },
    {
      "date": "2026-07-02",
      "equity": 1104764.86
    },
    {
      "date": "2026-07-03",
      "equity": 1105916.18
    },
    {
      "date": "2026-07-06",
      "equity": 1115546.38
    },
    {
      "date": "2026-07-07",
      "equity": 1133999.78
    },
    {
      "date": "2026-07-08",
      "equity": 1106155.61
    },
    {
      "date": "2026-07-09",
      "equity": 1110599.16
    },
    {
      "date": "2026-07-10",
      "equity": 1133749.06
    },
    {
      "date": "2026-07-13",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-14",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-15",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-16",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-17",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-20",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-21",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-22",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-23",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-24",
      "equity": 1121722.23
    },
    {
      "date": "2026-07-27",
      "equity": 1142666.03
    },
    {
      "date": "2026-07-28",
      "equity": 1218909.73
    },
    {
      "date": "2026-07-29",
      "equity": 1237633.01
    },
    {
      "date": "2026-07-30",
      "equity": 1241368.61
    },
    {
      "date": "2026-07-31",
      "equity": 1249971.81
    },
    {
      "date": "2026-08-03",
      "equity": 1235230.32
    },
    {
      "date": "2026-08-04",
      "equity": 1235230.32
    },
    {
      "date": "2026-08-05",
      "equity": 1235230.32
    },
    {
      "date": "2026-08-06",
      "equity": 1235230.32
    },
    {
      "date": "2026-08-07",
      "equity": 1235230.32
    },
    {
      "date": "2026-08-10",
      "equity": 1235230.32
    },
    {
      "date": "2026-08-11",
      "equity": 1235230.32
    },
    {
      "date": "2026-08-12",
      "equity": 1235230.32
    },
    {
      "date": "2026-08-13",
      "equity": 1226461.63
    },
    {
      "date": "2026-08-14",
      "equity": 1252980.72
    },
    {
      "date": "2026-08-17",
      "equity": 1241789.92
    },
    {
      "date": "2026-08-18",
      "equity": 1238538.45
    },
    {
      "date": "2026-08-19",
      "equity": 1237414.43
    },
    {
      "date": "2026-08-20",
      "equity": 1237414.43
    },
    {
      "date": "2026-08-21",
      "equity": 1237414.43
    },
    {
      "date": "2026-08-24",
      "equity": 1237414.43
    },
    {
      "date": "2026-08-25",
      "equity": 1237414.43
    },
    {
      "date": "2026-08-26",
      "equity": 1237414.43
    },
    {
      "date": "2026-08-27",
      "equity": 1237414.43
    },
    {
      "date": "2026-08-28",
      "equity": 1233046.43
    },
    {
      "date": "2026-08-31",
      "equity": 1216742.15
    },
    {
      "date": "2026-09-01",
      "equity": 1222574.49
    },
    {
      "date": "2026-09-02",
      "equity": 1236944.91
    },
    {
      "date": "2026-09-03",
      "equity": 1229375.67
    },
    {
      "date": "2026-09-04",
      "equity": 1229750.58
    },
    {
      "date": "2026-09-07",
      "equity": 1229686.58
    },
    {
      "date": "2026-09-08",
      "equity": 1228931.38
    },
    {
      "date": "2026-09-09",
      "equity": 1234183.52
    },
    {
      "date": "2026-09-10",
      "equity": 1229849.74
    },
    {
      "date": "2026-09-11",
      "equity": 1208941.29
    },
    {
      "date": "2026-09-15",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-16",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-17",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-18",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-21",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-22",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-23",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-24",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-25",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-28",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-29",
      "equity": 1206456.18
    },
    {
      "date": "2026-09-30",
      "equity": 1206456.18
    },
    {
      "date": "2026-10-01",
      "equity": 1206456.18
    },
    {
      "date": "2026-10-05",
      "equity": 1206456.18
    },
    {
      "date": "2026-10-06",
      "equity": 1206456.18
    },
    {
      "date": "2026-10-07",
      "equity": 1206456.18
    },
    {
      "date": "2026-10-08",
      "equity": 1206456.18
    },
    {
      "date": "2026-10-09",
      "equity": 1206456.18
    }
  ]
};
window.__QTRADE_STATIC_DATA__ = {
  baseline: window.PRELOADED_EXPERIMENTS.baseline,
  scorecard: window.PRELOADED_EXPERIMENTS,
  trades: window.PRELOADED_TRADES,
  equity: window.PRELOADED_EQUITY
};
