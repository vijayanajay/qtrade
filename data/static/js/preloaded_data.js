// Auto-generated Static Contract for Zero-Server Local File Preview
// Generated for Baseline 6.6 Top 65 Liquid F&O Dual-Sleeve with Microstructure Screening & Dynamic Exit Compression
window.PRELOADED_EXPERIMENTS = {
  "baseline": {
    "calmar_ratio": 1.88,
    "max_drawdown_pct": 7.67,
    "max_drawdown_rupees": 71649.05,
    "net_expectancy_atr": 0.5039,
    "cagr_pct": 14.46,
    "profit_factor": 3.57,
    "historical_positive_frequency": 74.71,
    "average_duration_days": 4.0,
    "annualized_sharpe": 1.68,
    "deflated_sharpe_ratio": 1.0,
    "sample_trade_count": 87,
    "oos_profitable_years": 4
  },
  "walk_forward_baseline": {
    "calmar_ratio": 0.98,
    "max_drawdown_pct": 9.09,
    "max_drawdown_rupees": 55326.06,
    "net_expectancy_atr": 0.262,
    "cagr_pct": 8.95,
    "profit_factor": 1.96,
    "historical_positive_frequency": 61.9,
    "average_duration_days": 3.6,
    "annualized_sharpe": 1.02,
    "deflated_sharpe_ratio": 1.0,
    "sample_trade_count": 63,
    "oos_profitable_years": 2
  },
  "alpha_decay": {
    "early_expectancy_atr": 0.2591,
    "recent_expectancy_atr": 0.2671,
    "delta_expectancy_atr": 0.0079,
    "decay_ratio": 1.03,
    "early_profit_factor": 1.87,
    "recent_profit_factor": 2.11,
    "early_trade_count": 40,
    "recent_trade_count": 23,
    "annual_breakdown": {
      "2024": {
        "sample_trade_count": 37,
        "net_expectancy_atr": 0.336,
        "profit_factor": 2.14,
        "historical_positive_frequency": 62.16,
        "net_pnl_rupees": 99703.78
      },
      "2025": {
        "sample_trade_count": 14,
        "net_expectancy_atr": 0.3753,
        "profit_factor": 2.53,
        "historical_positive_frequency": 64.29,
        "net_pnl_rupees": 53862.51
      },
      "2026": {
        "sample_trade_count": 10,
        "net_expectancy_atr": -0.0255,
        "profit_factor": 1.26,
        "historical_positive_frequency": 60.0,
        "net_pnl_rupees": 1411.61
      }
    },
    "is_decay_acceptable": true,
    "decay_status": "PASSED",
    "decay_reason": "Alpha decay within acceptable limits"
  },
  "timestamp": "now",
  "architecture": "Baseline 7.0: Top 65 Liquid F&O Dual-Sleeve Ensemble with Tranche Concentration & Elastic Bet Sizing"
};
window.PRELOADED_TRADES = {
  "total_count": 87,
  "total_trades": 87,
  "trades": [
    {
      "trade_id": 0,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-01-07",
      "exit_date": "2022-01-14",
      "shares": 137,
      "buy_raw_price": 1815.45,
      "buy_fill_price": 1817.27,
      "low_t0": 1800.0,
      "highest_high": 1933.0,
      "sell_fill_price": 1880.12,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.36307624601147026,
      "entry_oi_change_pct": 7.387694690308858,
      "rs_sector_63d": 0.0,
      "atr14": 32.77857142857143,
      "gross_gain": 8611.07,
      "gross_loss": 0.0,
      "net_pnl": 8048.84,
      "net_pnl_in_atr": 1.7923,
      "total_statutory_charges": 562.23
    },
    {
      "trade_id": 1,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-04",
      "exit_date": "2022-04-11",
      "shares": 310,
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
      "gross_gain": 991.38,
      "gross_loss": 0.0,
      "net_pnl": 595.87,
      "net_pnl_in_atr": 0.0971,
      "total_statutory_charges": 395.51
    },
    {
      "trade_id": 2,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 1134,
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
      "gross_gain": 2660.36,
      "gross_loss": 0.0,
      "net_pnl": 2092.51,
      "net_pnl_in_atr": 0.4177,
      "total_statutory_charges": 567.85
    },
    {
      "trade_id": 3,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 286,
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
      "gross_gain": 392.68,
      "gross_loss": 0.0,
      "net_pnl": -172.09,
      "net_pnl_in_atr": -0.0317,
      "total_statutory_charges": 564.77
    },
    {
      "trade_id": 4,
      "symbol": "BANKBARODA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 1776,
      "buy_raw_price": 179.4,
      "buy_fill_price": 179.58,
      "low_t0": 172.8,
      "highest_high": 190.0,
      "sell_fill_price": 185.04,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.42028579433779617,
      "entry_oi_change_pct": 2.646274907983247,
      "rs_sector_63d": 9.177761405934906,
      "atr14": 4.360714285714287,
      "gross_gain": 9698.03,
      "gross_loss": 0.0,
      "net_pnl": 8979.17,
      "net_pnl_in_atr": 1.1594,
      "total_statutory_charges": 718.86
    },
    {
      "trade_id": 5,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-26",
      "exit_date": "2023-05-31",
      "shares": 131,
      "buy_raw_price": 2458.0,
      "buy_fill_price": 2460.46,
      "low_t0": 2416.05,
      "highest_high": 2537.7,
      "sell_fill_price": 2497.5,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0717227812045035,
      "entry_oi_change_pct": -92.67166499039956,
      "rs_sector_63d": -6.48194657287516,
      "atr14": 31.221428571428564,
      "gross_gain": 4852.5,
      "gross_loss": 0.0,
      "net_pnl": 4131.13,
      "net_pnl_in_atr": 1.0101,
      "total_statutory_charges": 721.37
    },
    {
      "trade_id": 6,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-01",
      "exit_date": "2023-06-08",
      "shares": 1403,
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
      "gross_gain": 11542.55,
      "gross_loss": 0.0,
      "net_pnl": 10803.5,
      "net_pnl_in_atr": 1.6371,
      "total_statutory_charges": 739.05
    },
    {
      "trade_id": 7,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-21",
      "exit_date": "2023-06-23",
      "shares": 35,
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
      "gross_loss": 5311.32,
      "net_pnl": -6045.68,
      "net_pnl_in_atr": -1.2132,
      "total_statutory_charges": 734.36
    },
    {
      "trade_id": 8,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-07",
      "exit_date": "2023-07-14",
      "shares": 77,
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
      "gross_gain": 3169.32,
      "gross_loss": 0.0,
      "net_pnl": 2434.59,
      "net_pnl_in_atr": 0.217,
      "total_statutory_charges": 734.73
    },
    {
      "trade_id": 9,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-17",
      "exit_date": "2023-07-20",
      "shares": 1758,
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
      "gross_gain": 6806.18,
      "gross_loss": 0.0,
      "net_pnl": 6062.11,
      "net_pnl_in_atr": 0.881,
      "total_statutory_charges": 744.07
    },
    {
      "trade_id": 10,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-31",
      "exit_date": "2023-08-03",
      "shares": 81,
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
      "gross_gain": 7440.66,
      "gross_loss": 0.0,
      "net_pnl": 6708.56,
      "net_pnl_in_atr": 0.7104,
      "total_statutory_charges": 732.1
    },
    {
      "trade_id": 11,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-16",
      "exit_date": "2023-08-18",
      "shares": 138,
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
      "gross_gain": 28109.22,
      "gross_loss": 0.0,
      "net_pnl": 27327.92,
      "net_pnl_in_atr": 2.8791,
      "total_statutory_charges": 781.3
    },
    {
      "trade_id": 12,
      "symbol": "ADANIPORTS",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-04",
      "exit_date": "2023-09-08",
      "shares": 433,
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
      "gross_gain": 6846.79,
      "gross_loss": 0.0,
      "net_pnl": 6061.8,
      "net_pnl_in_atr": 0.494,
      "total_statutory_charges": 784.99
    },
    {
      "trade_id": 13,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-14",
      "exit_date": "2023-09-21",
      "shares": 71,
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
      "gross_gain": 9338.78,
      "gross_loss": 0.0,
      "net_pnl": 8528.61,
      "net_pnl_in_atr": 0.9984,
      "total_statutory_charges": 810.17
    },
    {
      "trade_id": 14,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-27",
      "exit_date": "2023-09-28",
      "shares": 324,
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
      "gross_gain": 1462.49,
      "gross_loss": 0.0,
      "net_pnl": 649.25,
      "net_pnl_in_atr": 0.1371,
      "total_statutory_charges": 813.24
    },
    {
      "trade_id": 15,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-19",
      "exit_date": "2023-10-23",
      "shares": 50,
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
      "gross_gain": 1150.0,
      "gross_loss": 0.0,
      "net_pnl": 509.2,
      "net_pnl_in_atr": 0.0711,
      "total_statutory_charges": 640.8
    },
    {
      "trade_id": 16,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-26",
      "exit_date": "2023-10-30",
      "shares": 1269,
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
      "gross_gain": 4592.7,
      "gross_loss": 0.0,
      "net_pnl": 3936.22,
      "net_pnl_in_atr": 0.6615,
      "total_statutory_charges": 656.48
    },
    {
      "trade_id": 17,
      "symbol": "RECLTD",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-27",
      "exit_date": "2023-10-30",
      "shares": 1098,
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
      "gross_gain": 1178.15,
      "gross_loss": 0.0,
      "net_pnl": 524.72,
      "net_pnl_in_atr": 0.0495,
      "total_statutory_charges": 653.43
    },
    {
      "trade_id": 18,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-14",
      "exit_date": "2023-12-15",
      "shares": 184,
      "buy_raw_price": 2006.0,
      "buy_fill_price": 2008.01,
      "low_t0": 1976.05,
      "highest_high": 2130.0,
      "sell_fill_price": 2092.89,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.7041547636943274,
      "entry_oi_change_pct": 2.6428212430892946,
      "rs_sector_63d": -10.969386534146327,
      "atr14": 46.696428571428605,
      "gross_gain": 15618.66,
      "gross_loss": 0.0,
      "net_pnl": 14781.35,
      "net_pnl_in_atr": 1.7203,
      "total_statutory_charges": 837.31
    },
    {
      "trade_id": 19,
      "symbol": "M&M",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-22",
      "exit_date": "2023-12-29",
      "shares": 185,
      "buy_raw_price": 1630.0,
      "buy_fill_price": 1631.63,
      "low_t0": 1620.4,
      "highest_high": 1758.0,
      "sell_fill_price": 1754.16,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.37029103038813105,
      "entry_oi_change_pct": -4.133067348486977,
      "rs_sector_63d": -11.288681526542351,
      "atr14": 41.42857142857143,
      "gross_gain": 22668.05,
      "gross_loss": 0.0,
      "net_pnl": 21973.71,
      "net_pnl_in_atr": 2.867,
      "total_statutory_charges": 694.34
    },
    {
      "trade_id": 20,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-22",
      "exit_date": "2024-01-01",
      "shares": 149,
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
      "gross_gain": 2215.64,
      "gross_loss": 0.0,
      "net_pnl": 1540.48,
      "net_pnl_in_atr": 0.1591,
      "total_statutory_charges": 675.16
    },
    {
      "trade_id": 21,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-05",
      "exit_date": "2024-01-11",
      "shares": 250,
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
      "gross_loss": 2001.22,
      "net_pnl": -2697.09,
      "net_pnl_in_atr": -0.2973,
      "total_statutory_charges": 695.87
    },
    {
      "trade_id": 22,
      "symbol": "M&M",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-10",
      "exit_date": "2024-01-12",
      "shares": 189,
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
      "gross_loss": 7617.64,
      "net_pnl": -8301.4,
      "net_pnl_in_atr": -1.1352,
      "total_statutory_charges": 683.76
    },
    {
      "trade_id": 23,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-23",
      "shares": 2959,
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
      "gross_gain": 1537.2,
      "gross_loss": 0.0,
      "net_pnl": 676.55,
      "net_pnl_in_atr": 0.0485,
      "total_statutory_charges": 860.65
    },
    {
      "trade_id": 24,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-25",
      "exit_date": "2024-01-25",
      "shares": 133,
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
      "gross_loss": 10955.67,
      "net_pnl": -11803.39,
      "net_pnl_in_atr": -1.1157,
      "total_statutory_charges": 847.72
    },
    {
      "trade_id": 25,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-29",
      "exit_date": "2024-02-05",
      "shares": 303,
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
      "gross_gain": 7578.03,
      "gross_loss": 0.0,
      "net_pnl": 6727.57,
      "net_pnl_in_atr": 0.6427,
      "total_statutory_charges": 850.46
    },
    {
      "trade_id": 26,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-07",
      "exit_date": "2024-02-09",
      "shares": 103,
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
      "gross_gain": 9161.35,
      "gross_loss": 0.0,
      "net_pnl": 8472.48,
      "net_pnl_in_atr": 0.8553,
      "total_statutory_charges": 688.87
    },
    {
      "trade_id": 27,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-15",
      "exit_date": "2024-02-22",
      "shares": 31,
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
      "gross_gain": 1219.67,
      "gross_loss": 0.0,
      "net_pnl": 540.07,
      "net_pnl_in_atr": 0.0721,
      "total_statutory_charges": 679.6
    },
    {
      "trade_id": 28,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-26",
      "exit_date": "2024-02-29",
      "shares": 278,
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
      "gross_loss": 413.69,
      "net_pnl": -1104.76,
      "net_pnl_in_atr": -0.1642,
      "total_statutory_charges": 691.07
    },
    {
      "trade_id": 29,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-07",
      "exit_date": "2024-03-11",
      "shares": 80,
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
      "gross_gain": 26252.0,
      "gross_loss": 0.0,
      "net_pnl": 25532.48,
      "net_pnl_in_atr": 2.8807,
      "total_statutory_charges": 719.52
    },
    {
      "trade_id": 30,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-06",
      "exit_date": "2024-03-13",
      "shares": 192,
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
      "gross_gain": 4319.42,
      "gross_loss": 0.0,
      "net_pnl": 3625.98,
      "net_pnl_in_atr": 0.5719,
      "total_statutory_charges": 693.44
    },
    {
      "trade_id": 31,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-14",
      "exit_date": "2024-03-21",
      "shares": 234,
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
      "gross_gain": 2015.01,
      "gross_loss": 0.0,
      "net_pnl": 1289.92,
      "net_pnl_in_atr": 0.0923,
      "total_statutory_charges": 725.09
    },
    {
      "trade_id": 32,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-18",
      "exit_date": "2024-03-26",
      "shares": 39,
      "buy_raw_price": 8343.0,
      "buy_fill_price": 8351.34,
      "low_t0": 8110.0,
      "highest_high": 9050.0,
      "sell_fill_price": 8951.59,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.06107272444223758,
      "entry_oi_change_pct": 0.08620689655172414,
      "rs_sector_63d": 16.602297924891076,
      "atr14": 275.1892857142858,
      "gross_gain": 23409.63,
      "gross_loss": 0.0,
      "net_pnl": 22661.52,
      "net_pnl_in_atr": 2.1115,
      "total_statutory_charges": 748.11
    },
    {
      "trade_id": 33,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-05",
      "exit_date": "2024-04-10",
      "shares": 75,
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
      "gross_gain": 1343.21,
      "gross_loss": 0.0,
      "net_pnl": 594.25,
      "net_pnl_in_atr": 0.0593,
      "total_statutory_charges": 748.96
    },
    {
      "trade_id": 34,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-04",
      "exit_date": "2024-04-12",
      "shares": 85,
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
      "gross_gain": 8147.25,
      "gross_loss": 0.0,
      "net_pnl": 7391.87,
      "net_pnl_in_atr": 0.7621,
      "total_statutory_charges": 755.38
    },
    {
      "trade_id": 35,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-22",
      "exit_date": "2024-04-29",
      "shares": 583,
      "buy_raw_price": 585.05,
      "buy_fill_price": 585.64,
      "low_t0": 562.7,
      "highest_high": 624.75,
      "sell_fill_price": 620.23,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.11231101511859252,
      "entry_oi_change_pct": -9.914484233030466,
      "rs_sector_63d": 18.034956792162863,
      "atr14": 14.342857142857156,
      "gross_gain": 20168.86,
      "gross_loss": 0.0,
      "net_pnl": 19389.17,
      "net_pnl_in_atr": 2.3188,
      "total_statutory_charges": 779.69
    },
    {
      "trade_id": 36,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-08",
      "exit_date": "2024-05-15",
      "shares": 35,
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
      "gross_gain": 12254.83,
      "gross_loss": 0.0,
      "net_pnl": 11277.25,
      "net_pnl_in_atr": 1.0375,
      "total_statutory_charges": 977.58
    },
    {
      "trade_id": 37,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-16",
      "exit_date": "2024-05-17",
      "shares": 55,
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
      "gross_gain": 38004.73,
      "gross_loss": 0.0,
      "net_pnl": 36982.2,
      "net_pnl_in_atr": 2.8828,
      "total_statutory_charges": 1022.53
    },
    {
      "trade_id": 38,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-21",
      "exit_date": "2024-05-28",
      "shares": 37,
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
      "gross_gain": 7142.1,
      "gross_loss": 0.0,
      "net_pnl": 6097.54,
      "net_pnl_in_atr": 0.5485,
      "total_statutory_charges": 1044.56
    },
    {
      "trade_id": 39,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-06",
      "shares": 418,
      "buy_raw_price": 627.0,
      "buy_fill_price": 627.63,
      "low_t0": 594.25,
      "highest_high": 700.65,
      "sell_fill_price": 679.68,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.03851783375697016,
      "entry_oi_change_pct": -8.362678352505412,
      "rs_sector_63d": 7.000273234862622,
      "atr14": 27.057142857142853,
      "gross_gain": 21758.15,
      "gross_loss": 0.0,
      "net_pnl": 21152.55,
      "net_pnl_in_atr": 1.8703,
      "total_statutory_charges": 605.6
    },
    {
      "trade_id": 40,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-10",
      "shares": 631,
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
      "gross_gain": 15012.12,
      "gross_loss": 0.0,
      "net_pnl": 14408.38,
      "net_pnl_in_atr": 0.8873,
      "total_statutory_charges": 603.74
    },
    {
      "trade_id": 41,
      "symbol": "HAL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-06-06",
      "exit_date": "2024-06-10",
      "shares": 26,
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
      "gross_gain": 9189.44,
      "gross_loss": 0.0,
      "net_pnl": 8922.53,
      "net_pnl_in_atr": 0.9469,
      "total_statutory_charges": 266.91
    },
    {
      "trade_id": 42,
      "symbol": "BHEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-07",
      "exit_date": "2024-06-14",
      "shares": 1005,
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
      "gross_gain": 26241.55,
      "gross_loss": 0.0,
      "net_pnl": 25590.57,
      "net_pnl_in_atr": 1.1967,
      "total_statutory_charges": 650.98
    },
    {
      "trade_id": 43,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-20",
      "exit_date": "2024-06-26",
      "shares": 861,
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
      "gross_gain": 16922.31,
      "gross_loss": 0.0,
      "net_pnl": 16261.66,
      "net_pnl_in_atr": 0.9948,
      "total_statutory_charges": 660.65
    },
    {
      "trade_id": 44,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-27",
      "exit_date": "2024-07-02",
      "shares": 666,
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
      "gross_gain": 9609.05,
      "gross_loss": 0.0,
      "net_pnl": 8944.21,
      "net_pnl_in_atr": 0.8741,
      "total_statutory_charges": 664.84
    },
    {
      "trade_id": 45,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-01",
      "exit_date": "2024-07-02",
      "shares": 43,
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
      "gross_loss": 9164.59,
      "net_pnl": -9800.81,
      "net_pnl_in_atr": -1.1033,
      "total_statutory_charges": 636.22
    },
    {
      "trade_id": 46,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-10",
      "exit_date": "2024-07-16",
      "shares": 322,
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
      "gross_loss": 4330.88,
      "net_pnl": -5494.01,
      "net_pnl_in_atr": -0.4644,
      "total_statutory_charges": 1163.13
    },
    {
      "trade_id": 47,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-19",
      "exit_date": "2024-07-19",
      "shares": 94,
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
      "gross_loss": 12449.36,
      "net_pnl": -13590.79,
      "net_pnl_in_atr": -1.138,
      "total_statutory_charges": 1141.43
    },
    {
      "trade_id": 48,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-22",
      "exit_date": "2024-07-23",
      "shares": 263,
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
      "gross_loss": 10730.4,
      "net_pnl": -11632.02,
      "net_pnl_in_atr": -1.1261,
      "total_statutory_charges": 901.62
    },
    {
      "trade_id": 49,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-23",
      "exit_date": "2024-07-23",
      "shares": 81,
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
      "gross_loss": 15310.21,
      "net_pnl": -16203.45,
      "net_pnl_in_atr": -1.0863,
      "total_statutory_charges": 893.24
    },
    {
      "trade_id": 50,
      "symbol": "COALINDIA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-31",
      "shares": 816,
      "buy_raw_price": 486.7,
      "buy_fill_price": 487.19,
      "low_t0": 464.55,
      "highest_high": 525.6,
      "sell_fill_price": 514.8,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.020533880903453264,
      "entry_oi_change_pct": -33.991879280043634,
      "rs_sector_63d": 17.013163474044333,
      "atr14": 13.710714285714277,
      "gross_gain": 22532.45,
      "gross_loss": 0.0,
      "net_pnl": 21625.58,
      "net_pnl_in_atr": 1.9329,
      "total_statutory_charges": 906.87
    },
    {
      "trade_id": 51,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-31",
      "shares": 1313,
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
      "gross_gain": 18431.24,
      "gross_loss": 0.0,
      "net_pnl": 17528.55,
      "net_pnl_in_atr": 1.0659,
      "total_statutory_charges": 902.69
    },
    {
      "trade_id": 52,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-02",
      "exit_date": "2024-08-05",
      "shares": 132,
      "buy_raw_price": 3010.0,
      "buy_fill_price": 3013.01,
      "low_t0": 3008.6,
      "highest_high": 3018.65,
      "sell_fill_price": 2954.12,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.04289579621196308,
      "entry_oi_change_pct": -4.582445204702455,
      "rs_sector_63d": 3.155523814239732,
      "atr14": 55.928571428571395,
      "gross_gain": 0.0,
      "gross_loss": 7773.48,
      "net_pnl": -8649.33,
      "net_pnl_in_atr": -1.1716,
      "total_statutory_charges": 875.85
    },
    {
      "trade_id": 53,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-09",
      "shares": 75,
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
      "gross_gain": 46275.37,
      "gross_loss": 0.0,
      "net_pnl": 45333.91,
      "net_pnl_in_atr": 2.9108,
      "total_statutory_charges": 941.46
    },
    {
      "trade_id": 54,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-13",
      "shares": 234,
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
      "gross_gain": 7883.41,
      "gross_loss": 0.0,
      "net_pnl": 6958.94,
      "net_pnl_in_atr": 0.6847,
      "total_statutory_charges": 924.47
    },
    {
      "trade_id": 55,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-22",
      "exit_date": "2024-08-29",
      "shares": 297,
      "buy_raw_price": 1473.7,
      "buy_fill_price": 1475.17,
      "low_t0": 1447.7,
      "highest_high": 1571.7,
      "sell_fill_price": 1568.61,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.16741262086155123,
      "entry_oi_change_pct": -0.23223409196470043,
      "rs_sector_63d": -8.410809208250091,
      "atr14": 31.67142857142861,
      "gross_gain": 27750.58,
      "gross_loss": 0.0,
      "net_pnl": 26748.11,
      "net_pnl_in_atr": 2.8436,
      "total_statutory_charges": 1002.47
    },
    {
      "trade_id": 56,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-05",
      "exit_date": "2024-09-06",
      "shares": 1822,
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
      "gross_gain": 11755.45,
      "gross_loss": 0.0,
      "net_pnl": 10737.83,
      "net_pnl_in_atr": 0.6746,
      "total_statutory_charges": 1017.62
    },
    {
      "trade_id": 57,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-10",
      "exit_date": "2024-09-13",
      "shares": 85,
      "buy_raw_price": 6679.2,
      "buy_fill_price": 6685.88,
      "low_t0": 6575.0,
      "highest_high": 6924.5,
      "sell_fill_price": 6794.65,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2108343337334645,
      "entry_oi_change_pct": -3.2884069720308067,
      "rs_sector_63d": -12.170794840082282,
      "atr14": 118.06785714285706,
      "gross_gain": 9245.52,
      "gross_loss": 0.0,
      "net_pnl": 7972.93,
      "net_pnl_in_atr": 0.7945,
      "total_statutory_charges": 1272.59
    },
    {
      "trade_id": 58,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-24",
      "shares": 302,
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
      "gross_loss": 11445.5,
      "net_pnl": -12716.19,
      "net_pnl_in_atr": -1.1687,
      "total_statutory_charges": 1270.69
    },
    {
      "trade_id": 59,
      "symbol": "ITC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-04",
      "exit_date": "2024-10-04",
      "shares": 892,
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
      "gross_loss": 6966.52,
      "net_pnl": -7971.34,
      "net_pnl_in_atr": -1.2224,
      "total_statutory_charges": 1004.82
    },
    {
      "trade_id": 60,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-09",
      "exit_date": "2024-10-10",
      "shares": 135,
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
      "gross_gain": 1811.09,
      "gross_loss": 0.0,
      "net_pnl": 801.75,
      "net_pnl_in_atr": 0.0577,
      "total_statutory_charges": 1009.34
    },
    {
      "trade_id": 61,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-07",
      "exit_date": "2024-10-14",
      "shares": 38,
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
      "gross_gain": 3846.57,
      "gross_loss": 0.0,
      "net_pnl": 2847.2,
      "net_pnl_in_atr": 0.2594,
      "total_statutory_charges": 999.37
    },
    {
      "trade_id": 62,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-25",
      "exit_date": "2024-10-29",
      "shares": 363,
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
      "gross_gain": 27193.33,
      "gross_loss": 0.0,
      "net_pnl": 26157.93,
      "net_pnl_in_atr": 2.8358,
      "total_statutory_charges": 1035.4
    },
    {
      "trade_id": 63,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-30",
      "exit_date": "2024-11-04",
      "shares": 275,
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
      "gross_loss": 9893.89,
      "net_pnl": -10879.5,
      "net_pnl_in_atr": -1.1505,
      "total_statutory_charges": 985.61
    },
    {
      "trade_id": 64,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-12-20",
      "exit_date": "2024-12-20",
      "shares": 260,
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
      "gross_loss": 8876.4,
      "net_pnl": -9890.99,
      "net_pnl_in_atr": -1.174,
      "total_statutory_charges": 1014.59
    },
    {
      "trade_id": 65,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-01-08",
      "exit_date": "2025-01-08",
      "shares": 39,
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
      "gross_loss": 10489.77,
      "net_pnl": -11486.96,
      "net_pnl_in_atr": -1.1434,
      "total_statutory_charges": 997.19
    },
    {
      "trade_id": 66,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-05",
      "exit_date": "2025-05-09",
      "shares": 35,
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
      "gross_loss": 9656.76,
      "net_pnl": -10337.98,
      "net_pnl_in_atr": -1.105,
      "total_statutory_charges": 681.22
    },
    {
      "trade_id": 67,
      "symbol": "HINDUNILVR",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-20",
      "shares": 188,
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
      "gross_gain": 1774.72,
      "gross_loss": 0.0,
      "net_pnl": 785.84,
      "net_pnl_in_atr": 0.1095,
      "total_statutory_charges": 988.88
    },
    {
      "trade_id": 68,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-22",
      "shares": 518,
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
      "gross_loss": 21066.18,
      "net_pnl": -22033.44,
      "net_pnl_in_atr": -1.0675,
      "total_statutory_charges": 967.26
    },
    {
      "trade_id": 69,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-22",
      "exit_date": "2025-05-28",
      "shares": 1142,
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
      "gross_gain": 5166.41,
      "gross_loss": 0.0,
      "net_pnl": 4180.39,
      "net_pnl_in_atr": 0.2994,
      "total_statutory_charges": 986.02
    },
    {
      "trade_id": 70,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-05",
      "shares": 307,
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
      "gross_gain": 6613.39,
      "gross_loss": 0.0,
      "net_pnl": 5638.08,
      "net_pnl_in_atr": 0.7238,
      "total_statutory_charges": 975.31
    },
    {
      "trade_id": 71,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-06",
      "shares": 225,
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
      "gross_gain": 9649.82,
      "gross_loss": 0.0,
      "net_pnl": 8672.81,
      "net_pnl_in_atr": 1.2754,
      "total_statutory_charges": 977.01
    },
    {
      "trade_id": 72,
      "symbol": "APOLLOHOSP",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-12",
      "exit_date": "2025-06-17",
      "shares": 63,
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
      "gross_gain": 6534.86,
      "gross_loss": 0.0,
      "net_pnl": 5556.54,
      "net_pnl_in_atr": 0.7493,
      "total_statutory_charges": 978.32
    },
    {
      "trade_id": 73,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-20",
      "exit_date": "2025-10-21",
      "shares": 74,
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
      "gross_gain": 2228.14,
      "gross_loss": 0.0,
      "net_pnl": 986.19,
      "net_pnl_in_atr": 0.0845,
      "total_statutory_charges": 1241.95
    },
    {
      "trade_id": 74,
      "symbol": "IDEA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-31",
      "exit_date": "2025-11-04",
      "shares": 63925,
      "buy_raw_price": 8.73,
      "buy_fill_price": 8.74,
      "low_t0": 8.21,
      "highest_high": 9.96,
      "sell_fill_price": 9.57,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.687285223288956,
      "entry_oi_change_pct": 3.174142244460329,
      "rs_sector_63d": 13.610668605745445,
      "atr14": 0.5092857142857143,
      "gross_gain": 53138.93,
      "gross_loss": 0.0,
      "net_pnl": 51842.35,
      "net_pnl_in_atr": 1.5924,
      "total_statutory_charges": 1296.58
    },
    {
      "trade_id": 75,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-07",
      "exit_date": "2025-11-14",
      "shares": 748,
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
      "gross_gain": 10144.0,
      "gross_loss": 0.0,
      "net_pnl": 8821.38,
      "net_pnl_in_atr": 0.5739,
      "total_statutory_charges": 1322.62
    },
    {
      "trade_id": 76,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-18",
      "exit_date": "2025-11-24",
      "shares": 87,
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
      "gross_gain": 36550.01,
      "gross_loss": 0.0,
      "net_pnl": 35189.24,
      "net_pnl_in_atr": 2.8391,
      "total_statutory_charges": 1360.77
    },
    {
      "trade_id": 77,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-03",
      "exit_date": "2025-12-09",
      "shares": 1721,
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
      "gross_loss": 8035.35,
      "net_pnl": -9401.52,
      "net_pnl_in_atr": -0.6875,
      "total_statutory_charges": 1366.17
    },
    {
      "trade_id": 78,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-15",
      "exit_date": "2025-12-22",
      "shares": 253,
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
      "gross_gain": 2523.68,
      "gross_loss": 0.0,
      "net_pnl": 1476.99,
      "net_pnl_in_atr": 0.123,
      "total_statutory_charges": 1046.69
    },
    {
      "trade_id": 79,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-01-13",
      "exit_date": "2026-01-20",
      "shares": 4059,
      "buy_raw_price": 150.99,
      "buy_fill_price": 151.14,
      "low_t0": 146.96,
      "highest_high": 159.1,
      "sell_fill_price": 156.36,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.44660711904780787,
      "entry_oi_change_pct": 1.3724053724053724,
      "rs_sector_63d": 9.43462609136012,
      "atr14": 3.4364285714285643,
      "gross_gain": 21183.96,
      "gross_loss": 0.0,
      "net_pnl": 19798.57,
      "net_pnl_in_atr": 1.4194,
      "total_statutory_charges": 1385.39
    },
    {
      "trade_id": 80,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-27",
      "exit_date": "2026-06-01",
      "shares": 438,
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
      "gross_loss": 20791.86,
      "net_pnl": -21881.14,
      "net_pnl_in_atr": -1.0773,
      "total_statutory_charges": 1089.28
    },
    {
      "trade_id": 81,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-03",
      "exit_date": "2026-07-08",
      "shares": 335,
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
      "gross_gain": 1956.27,
      "gross_loss": 0.0,
      "net_pnl": 865.86,
      "net_pnl_in_atr": 0.0476,
      "total_statutory_charges": 1090.41
    },
    {
      "trade_id": 82,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-09",
      "exit_date": "2026-07-13",
      "shares": 112,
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
      "gross_gain": 10727.36,
      "gross_loss": 0.0,
      "net_pnl": 9632.38,
      "net_pnl_in_atr": 0.9172,
      "total_statutory_charges": 1094.98
    },
    {
      "trade_id": 83,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-29",
      "exit_date": "2026-08-03",
      "shares": 322,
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
      "gross_gain": 10669.41,
      "gross_loss": 0.0,
      "net_pnl": 9286.4,
      "net_pnl_in_atr": 0.8939,
      "total_statutory_charges": 1383.01
    },
    {
      "trade_id": 84,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-28",
      "exit_date": "2026-08-31",
      "shares": 625,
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
      "gross_loss": 10454.37,
      "net_pnl": -11829.79,
      "net_pnl_in_atr": -1.2018,
      "total_statutory_charges": 1375.42
    },
    {
      "trade_id": 85,
      "symbol": "PNB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-01",
      "exit_date": "2026-09-04",
      "shares": 5386,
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
      "gross_gain": 9993.78,
      "gross_loss": 0.0,
      "net_pnl": 8611.6,
      "net_pnl_in_atr": 0.7163,
      "total_statutory_charges": 1382.18
    },
    {
      "trade_id": 86,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-09",
      "exit_date": "2026-09-11",
      "shares": 625,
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
      "gross_loss": 13465.0,
      "net_pnl": -14833.13,
      "net_pnl_in_atr": -1.1541,
      "total_statutory_charges": 1368.13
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
      "equity": 499593.11
    },
    {
      "date": "2022-01-10",
      "equity": 504586.76
    },
    {
      "date": "2022-01-11",
      "equity": 505251.21
    },
    {
      "date": "2022-01-12",
      "equity": 508244.66
    },
    {
      "date": "2022-01-13",
      "equity": 510895.61
    },
    {
      "date": "2022-01-14",
      "equity": 508048.22
    },
    {
      "date": "2022-01-17",
      "equity": 508048.22
    },
    {
      "date": "2022-01-18",
      "equity": 508048.22
    },
    {
      "date": "2022-01-19",
      "equity": 508048.22
    },
    {
      "date": "2022-01-20",
      "equity": 508048.22
    },
    {
      "date": "2022-01-21",
      "equity": 508048.22
    },
    {
      "date": "2022-01-24",
      "equity": 508048.22
    },
    {
      "date": "2022-01-25",
      "equity": 508048.22
    },
    {
      "date": "2022-01-27",
      "equity": 508048.22
    },
    {
      "date": "2022-01-28",
      "equity": 508048.22
    },
    {
      "date": "2022-01-31",
      "equity": 508048.22
    },
    {
      "date": "2022-02-01",
      "equity": 508048.22
    },
    {
      "date": "2022-02-02",
      "equity": 508048.22
    },
    {
      "date": "2022-02-03",
      "equity": 508048.22
    },
    {
      "date": "2022-02-04",
      "equity": 508048.22
    },
    {
      "date": "2022-02-07",
      "equity": 508048.22
    },
    {
      "date": "2022-02-08",
      "equity": 508048.22
    },
    {
      "date": "2022-02-09",
      "equity": 508048.22
    },
    {
      "date": "2022-02-10",
      "equity": 508048.22
    },
    {
      "date": "2022-02-11",
      "equity": 508048.22
    },
    {
      "date": "2022-02-14",
      "equity": 508048.22
    },
    {
      "date": "2022-02-15",
      "equity": 508048.22
    },
    {
      "date": "2022-02-16",
      "equity": 508048.22
    },
    {
      "date": "2022-02-17",
      "equity": 508048.22
    },
    {
      "date": "2022-02-18",
      "equity": 508048.22
    },
    {
      "date": "2022-02-21",
      "equity": 508048.22
    },
    {
      "date": "2022-02-22",
      "equity": 508048.22
    },
    {
      "date": "2022-02-23",
      "equity": 508048.22
    },
    {
      "date": "2022-02-24",
      "equity": 508048.22
    },
    {
      "date": "2022-02-25",
      "equity": 508048.22
    },
    {
      "date": "2022-02-28",
      "equity": 508048.22
    },
    {
      "date": "2022-03-02",
      "equity": 508048.22
    },
    {
      "date": "2022-03-03",
      "equity": 508048.22
    },
    {
      "date": "2022-03-04",
      "equity": 508048.22
    },
    {
      "date": "2022-03-07",
      "equity": 508048.22
    },
    {
      "date": "2022-03-08",
      "equity": 508048.22
    },
    {
      "date": "2022-03-09",
      "equity": 508048.22
    },
    {
      "date": "2022-03-10",
      "equity": 508048.22
    },
    {
      "date": "2022-03-11",
      "equity": 508048.22
    },
    {
      "date": "2022-03-14",
      "equity": 508048.22
    },
    {
      "date": "2022-03-15",
      "equity": 508048.22
    },
    {
      "date": "2022-03-16",
      "equity": 508048.22
    },
    {
      "date": "2022-03-17",
      "equity": 508048.22
    },
    {
      "date": "2022-03-21",
      "equity": 508048.22
    },
    {
      "date": "2022-03-22",
      "equity": 508048.22
    },
    {
      "date": "2022-03-23",
      "equity": 508048.22
    },
    {
      "date": "2022-03-24",
      "equity": 508048.22
    },
    {
      "date": "2022-03-25",
      "equity": 508048.22
    },
    {
      "date": "2022-03-28",
      "equity": 508048.22
    },
    {
      "date": "2022-03-29",
      "equity": 508048.22
    },
    {
      "date": "2022-03-30",
      "equity": 508048.22
    },
    {
      "date": "2022-03-31",
      "equity": 508048.22
    },
    {
      "date": "2022-04-01",
      "equity": 508048.22
    },
    {
      "date": "2022-04-04",
      "equity": 512676.52
    },
    {
      "date": "2022-04-05",
      "equity": 512475.02
    },
    {
      "date": "2022-04-06",
      "equity": 510739.02
    },
    {
      "date": "2022-04-07",
      "equity": 508724.02
    },
    {
      "date": "2022-04-08",
      "equity": 510894.02
    },
    {
      "date": "2022-04-11",
      "equity": 508644.71
    },
    {
      "date": "2022-04-12",
      "equity": 508644.71
    },
    {
      "date": "2022-04-13",
      "equity": 508644.71
    },
    {
      "date": "2022-04-18",
      "equity": 508644.71
    },
    {
      "date": "2022-04-19",
      "equity": 508644.71
    },
    {
      "date": "2022-04-20",
      "equity": 508644.71
    },
    {
      "date": "2022-04-21",
      "equity": 508644.71
    },
    {
      "date": "2022-04-22",
      "equity": 508644.71
    },
    {
      "date": "2022-04-25",
      "equity": 508644.71
    },
    {
      "date": "2022-04-26",
      "equity": 508644.71
    },
    {
      "date": "2022-04-27",
      "equity": 508644.71
    },
    {
      "date": "2022-04-28",
      "equity": 508644.71
    },
    {
      "date": "2022-04-29",
      "equity": 508644.71
    },
    {
      "date": "2022-05-02",
      "equity": 508644.71
    },
    {
      "date": "2022-05-04",
      "equity": 508644.71
    },
    {
      "date": "2022-05-05",
      "equity": 508644.71
    },
    {
      "date": "2022-05-06",
      "equity": 508644.71
    },
    {
      "date": "2022-05-09",
      "equity": 508644.71
    },
    {
      "date": "2022-05-10",
      "equity": 508644.71
    },
    {
      "date": "2022-05-11",
      "equity": 508644.71
    },
    {
      "date": "2022-05-12",
      "equity": 508644.71
    },
    {
      "date": "2022-05-13",
      "equity": 508644.71
    },
    {
      "date": "2022-05-16",
      "equity": 508644.71
    },
    {
      "date": "2022-05-17",
      "equity": 508644.71
    },
    {
      "date": "2022-05-18",
      "equity": 508644.71
    },
    {
      "date": "2022-05-19",
      "equity": 508644.71
    },
    {
      "date": "2022-05-20",
      "equity": 508644.71
    },
    {
      "date": "2022-05-23",
      "equity": 508644.71
    },
    {
      "date": "2022-05-24",
      "equity": 508644.71
    },
    {
      "date": "2022-05-25",
      "equity": 508644.71
    },
    {
      "date": "2022-05-26",
      "equity": 508644.71
    },
    {
      "date": "2022-05-27",
      "equity": 508644.71
    },
    {
      "date": "2022-05-30",
      "equity": 508644.71
    },
    {
      "date": "2022-05-31",
      "equity": 508644.71
    },
    {
      "date": "2022-06-01",
      "equity": 508644.71
    },
    {
      "date": "2022-06-02",
      "equity": 508644.71
    },
    {
      "date": "2022-06-03",
      "equity": 508644.71
    },
    {
      "date": "2022-06-06",
      "equity": 508644.71
    },
    {
      "date": "2022-06-07",
      "equity": 508644.71
    },
    {
      "date": "2022-06-08",
      "equity": 508644.71
    },
    {
      "date": "2022-06-09",
      "equity": 508644.71
    },
    {
      "date": "2022-06-10",
      "equity": 508644.71
    },
    {
      "date": "2022-06-13",
      "equity": 508644.71
    },
    {
      "date": "2022-06-14",
      "equity": 508644.71
    },
    {
      "date": "2022-06-15",
      "equity": 508644.71
    },
    {
      "date": "2022-06-16",
      "equity": 508644.71
    },
    {
      "date": "2022-06-17",
      "equity": 508644.71
    },
    {
      "date": "2022-06-20",
      "equity": 508644.71
    },
    {
      "date": "2022-06-21",
      "equity": 508644.71
    },
    {
      "date": "2022-06-22",
      "equity": 508644.71
    },
    {
      "date": "2022-06-23",
      "equity": 508644.71
    },
    {
      "date": "2022-06-24",
      "equity": 508644.71
    },
    {
      "date": "2022-06-27",
      "equity": 508644.71
    },
    {
      "date": "2022-06-28",
      "equity": 508644.71
    },
    {
      "date": "2022-06-29",
      "equity": 508644.71
    },
    {
      "date": "2022-06-30",
      "equity": 508644.71
    },
    {
      "date": "2022-07-01",
      "equity": 508644.71
    },
    {
      "date": "2022-07-04",
      "equity": 508644.71
    },
    {
      "date": "2022-07-05",
      "equity": 508644.71
    },
    {
      "date": "2022-07-06",
      "equity": 508644.71
    },
    {
      "date": "2022-07-07",
      "equity": 508644.71
    },
    {
      "date": "2022-07-08",
      "equity": 508644.71
    },
    {
      "date": "2022-07-11",
      "equity": 508644.71
    },
    {
      "date": "2022-07-12",
      "equity": 508644.71
    },
    {
      "date": "2022-07-13",
      "equity": 508644.71
    },
    {
      "date": "2022-07-14",
      "equity": 508644.71
    },
    {
      "date": "2022-07-15",
      "equity": 508644.71
    },
    {
      "date": "2022-07-18",
      "equity": 508644.71
    },
    {
      "date": "2022-07-19",
      "equity": 508644.71
    },
    {
      "date": "2022-07-20",
      "equity": 508644.71
    },
    {
      "date": "2022-07-21",
      "equity": 508644.71
    },
    {
      "date": "2022-07-22",
      "equity": 508644.71
    },
    {
      "date": "2022-07-25",
      "equity": 508644.71
    },
    {
      "date": "2022-07-26",
      "equity": 508644.71
    },
    {
      "date": "2022-07-27",
      "equity": 508644.71
    },
    {
      "date": "2022-07-28",
      "equity": 508644.71
    },
    {
      "date": "2022-07-29",
      "equity": 508644.71
    },
    {
      "date": "2022-08-01",
      "equity": 508644.71
    },
    {
      "date": "2022-08-02",
      "equity": 508644.71
    },
    {
      "date": "2022-08-03",
      "equity": 508644.71
    },
    {
      "date": "2022-08-04",
      "equity": 508644.71
    },
    {
      "date": "2022-08-05",
      "equity": 508644.71
    },
    {
      "date": "2022-08-08",
      "equity": 508644.71
    },
    {
      "date": "2022-08-10",
      "equity": 508644.71
    },
    {
      "date": "2022-08-11",
      "equity": 508644.71
    },
    {
      "date": "2022-08-12",
      "equity": 508644.71
    },
    {
      "date": "2022-08-16",
      "equity": 508644.71
    },
    {
      "date": "2022-08-17",
      "equity": 508644.71
    },
    {
      "date": "2022-08-18",
      "equity": 508644.71
    },
    {
      "date": "2022-08-19",
      "equity": 508644.71
    },
    {
      "date": "2022-08-22",
      "equity": 508644.71
    },
    {
      "date": "2022-08-23",
      "equity": 508644.71
    },
    {
      "date": "2022-08-24",
      "equity": 508644.71
    },
    {
      "date": "2022-08-25",
      "equity": 508644.71
    },
    {
      "date": "2022-08-26",
      "equity": 508644.71
    },
    {
      "date": "2022-08-29",
      "equity": 508644.71
    },
    {
      "date": "2022-08-30",
      "equity": 508644.71
    },
    {
      "date": "2022-09-01",
      "equity": 508644.71
    },
    {
      "date": "2022-09-02",
      "equity": 508644.71
    },
    {
      "date": "2022-09-05",
      "equity": 508644.71
    },
    {
      "date": "2022-09-06",
      "equity": 509545.89
    },
    {
      "date": "2022-09-07",
      "equity": 510524.79
    },
    {
      "date": "2022-09-08",
      "equity": 510682.09
    },
    {
      "date": "2022-09-09",
      "equity": 507751.29
    },
    {
      "date": "2022-09-12",
      "equity": 508284.19
    },
    {
      "date": "2022-09-13",
      "equity": 510568.81
    },
    {
      "date": "2022-09-14",
      "equity": 510568.81
    },
    {
      "date": "2022-09-15",
      "equity": 510568.81
    },
    {
      "date": "2022-09-16",
      "equity": 510568.81
    },
    {
      "date": "2022-09-19",
      "equity": 510568.81
    },
    {
      "date": "2022-09-20",
      "equity": 510568.81
    },
    {
      "date": "2022-09-21",
      "equity": 510568.81
    },
    {
      "date": "2022-09-22",
      "equity": 510568.81
    },
    {
      "date": "2022-09-23",
      "equity": 510568.81
    },
    {
      "date": "2022-09-26",
      "equity": 510568.81
    },
    {
      "date": "2022-09-27",
      "equity": 510568.81
    },
    {
      "date": "2022-09-28",
      "equity": 510568.81
    },
    {
      "date": "2022-09-29",
      "equity": 510568.81
    },
    {
      "date": "2022-09-30",
      "equity": 510568.81
    },
    {
      "date": "2022-10-03",
      "equity": 510568.81
    },
    {
      "date": "2022-10-04",
      "equity": 510568.81
    },
    {
      "date": "2022-10-06",
      "equity": 510568.81
    },
    {
      "date": "2022-10-07",
      "equity": 510568.81
    },
    {
      "date": "2022-10-10",
      "equity": 510568.81
    },
    {
      "date": "2022-10-11",
      "equity": 510568.81
    },
    {
      "date": "2022-10-12",
      "equity": 510568.81
    },
    {
      "date": "2022-10-13",
      "equity": 510568.81
    },
    {
      "date": "2022-10-14",
      "equity": 510568.81
    },
    {
      "date": "2022-10-17",
      "equity": 510568.81
    },
    {
      "date": "2022-10-18",
      "equity": 510568.81
    },
    {
      "date": "2022-10-19",
      "equity": 510568.81
    },
    {
      "date": "2022-10-20",
      "equity": 510568.81
    },
    {
      "date": "2022-10-21",
      "equity": 510568.81
    },
    {
      "date": "2022-10-24",
      "equity": 510568.81
    },
    {
      "date": "2022-10-25",
      "equity": 510568.81
    },
    {
      "date": "2022-10-27",
      "equity": 510568.81
    },
    {
      "date": "2022-10-28",
      "equity": 510568.81
    },
    {
      "date": "2022-10-31",
      "equity": 510568.81
    },
    {
      "date": "2022-11-01",
      "equity": 510568.81
    },
    {
      "date": "2022-11-02",
      "equity": 510568.81
    },
    {
      "date": "2022-11-03",
      "equity": 510568.81
    },
    {
      "date": "2022-11-04",
      "equity": 510568.81
    },
    {
      "date": "2022-11-07",
      "equity": 510568.81
    },
    {
      "date": "2022-11-09",
      "equity": 510568.81
    },
    {
      "date": "2022-11-10",
      "equity": 510568.81
    },
    {
      "date": "2022-11-11",
      "equity": 510568.81
    },
    {
      "date": "2022-11-14",
      "equity": 510568.81
    },
    {
      "date": "2022-11-15",
      "equity": 510568.81
    },
    {
      "date": "2022-11-16",
      "equity": 510568.81
    },
    {
      "date": "2022-11-17",
      "equity": 510568.81
    },
    {
      "date": "2022-11-18",
      "equity": 510568.81
    },
    {
      "date": "2022-11-21",
      "equity": 510568.81
    },
    {
      "date": "2022-11-22",
      "equity": 510568.81
    },
    {
      "date": "2022-11-23",
      "equity": 510568.81
    },
    {
      "date": "2022-11-24",
      "equity": 510568.81
    },
    {
      "date": "2022-11-25",
      "equity": 510568.81
    },
    {
      "date": "2022-11-28",
      "equity": 510568.81
    },
    {
      "date": "2022-11-29",
      "equity": 510568.81
    },
    {
      "date": "2022-11-30",
      "equity": 510568.81
    },
    {
      "date": "2022-12-01",
      "equity": 510568.81
    },
    {
      "date": "2022-12-02",
      "equity": 510568.81
    },
    {
      "date": "2022-12-05",
      "equity": 510568.81
    },
    {
      "date": "2022-12-06",
      "equity": 510568.81
    },
    {
      "date": "2022-12-07",
      "equity": 510568.81
    },
    {
      "date": "2022-12-08",
      "equity": 510568.81
    },
    {
      "date": "2022-12-09",
      "equity": 510568.81
    },
    {
      "date": "2022-12-12",
      "equity": 510568.81
    },
    {
      "date": "2022-12-13",
      "equity": 510568.81
    },
    {
      "date": "2022-12-14",
      "equity": 510568.81
    },
    {
      "date": "2022-12-15",
      "equity": 510568.81
    },
    {
      "date": "2022-12-16",
      "equity": 510568.81
    },
    {
      "date": "2022-12-19",
      "equity": 510568.81
    },
    {
      "date": "2022-12-20",
      "equity": 510568.81
    },
    {
      "date": "2022-12-21",
      "equity": 510568.81
    },
    {
      "date": "2022-12-22",
      "equity": 510568.81
    },
    {
      "date": "2022-12-23",
      "equity": 510568.81
    },
    {
      "date": "2022-12-26",
      "equity": 510568.81
    },
    {
      "date": "2022-12-27",
      "equity": 510568.81
    },
    {
      "date": "2022-12-28",
      "equity": 510568.81
    },
    {
      "date": "2022-12-29",
      "equity": 510568.81
    },
    {
      "date": "2022-12-30",
      "equity": 510568.81
    },
    {
      "date": "2023-01-02",
      "equity": 510568.81
    },
    {
      "date": "2023-01-03",
      "equity": 510568.81
    },
    {
      "date": "2023-01-04",
      "equity": 510568.81
    },
    {
      "date": "2023-01-05",
      "equity": 510568.81
    },
    {
      "date": "2023-01-06",
      "equity": 510568.81
    },
    {
      "date": "2023-01-09",
      "equity": 510568.81
    },
    {
      "date": "2023-01-10",
      "equity": 510568.81
    },
    {
      "date": "2023-01-11",
      "equity": 510568.81
    },
    {
      "date": "2023-01-12",
      "equity": 510568.81
    },
    {
      "date": "2023-01-13",
      "equity": 510568.81
    },
    {
      "date": "2023-01-16",
      "equity": 510568.81
    },
    {
      "date": "2023-01-17",
      "equity": 510568.81
    },
    {
      "date": "2023-01-18",
      "equity": 510568.81
    },
    {
      "date": "2023-01-19",
      "equity": 510568.81
    },
    {
      "date": "2023-01-20",
      "equity": 510568.81
    },
    {
      "date": "2023-01-23",
      "equity": 510568.81
    },
    {
      "date": "2023-01-24",
      "equity": 510568.81
    },
    {
      "date": "2023-01-25",
      "equity": 510568.81
    },
    {
      "date": "2023-01-27",
      "equity": 510568.81
    },
    {
      "date": "2023-01-30",
      "equity": 510568.81
    },
    {
      "date": "2023-01-31",
      "equity": 510568.81
    },
    {
      "date": "2023-02-01",
      "equity": 510568.81
    },
    {
      "date": "2023-02-02",
      "equity": 510568.81
    },
    {
      "date": "2023-02-03",
      "equity": 510568.81
    },
    {
      "date": "2023-02-06",
      "equity": 510568.81
    },
    {
      "date": "2023-02-07",
      "equity": 510568.81
    },
    {
      "date": "2023-02-08",
      "equity": 510568.81
    },
    {
      "date": "2023-02-09",
      "equity": 510568.81
    },
    {
      "date": "2023-02-10",
      "equity": 510568.81
    },
    {
      "date": "2023-02-13",
      "equity": 510568.81
    },
    {
      "date": "2023-02-14",
      "equity": 510568.81
    },
    {
      "date": "2023-02-15",
      "equity": 510568.81
    },
    {
      "date": "2023-02-16",
      "equity": 510568.81
    },
    {
      "date": "2023-02-17",
      "equity": 510568.81
    },
    {
      "date": "2023-02-20",
      "equity": 510568.81
    },
    {
      "date": "2023-02-21",
      "equity": 510568.81
    },
    {
      "date": "2023-02-22",
      "equity": 510568.81
    },
    {
      "date": "2023-02-23",
      "equity": 510568.81
    },
    {
      "date": "2023-02-24",
      "equity": 510568.81
    },
    {
      "date": "2023-02-27",
      "equity": 510568.81
    },
    {
      "date": "2023-02-28",
      "equity": 510568.81
    },
    {
      "date": "2023-03-01",
      "equity": 510568.81
    },
    {
      "date": "2023-03-02",
      "equity": 510568.81
    },
    {
      "date": "2023-03-03",
      "equity": 510568.81
    },
    {
      "date": "2023-03-06",
      "equity": 510568.81
    },
    {
      "date": "2023-03-08",
      "equity": 510568.81
    },
    {
      "date": "2023-03-09",
      "equity": 510568.81
    },
    {
      "date": "2023-03-10",
      "equity": 510568.81
    },
    {
      "date": "2023-03-13",
      "equity": 510568.81
    },
    {
      "date": "2023-03-14",
      "equity": 510568.81
    },
    {
      "date": "2023-03-15",
      "equity": 510568.81
    },
    {
      "date": "2023-03-16",
      "equity": 510568.81
    },
    {
      "date": "2023-03-17",
      "equity": 510568.81
    },
    {
      "date": "2023-03-20",
      "equity": 510568.81
    },
    {
      "date": "2023-03-21",
      "equity": 510568.81
    },
    {
      "date": "2023-03-22",
      "equity": 510568.81
    },
    {
      "date": "2023-03-23",
      "equity": 510568.81
    },
    {
      "date": "2023-03-24",
      "equity": 510568.81
    },
    {
      "date": "2023-03-27",
      "equity": 510568.81
    },
    {
      "date": "2023-03-28",
      "equity": 510568.81
    },
    {
      "date": "2023-03-29",
      "equity": 510568.81
    },
    {
      "date": "2023-03-31",
      "equity": 510568.81
    },
    {
      "date": "2023-04-03",
      "equity": 510568.81
    },
    {
      "date": "2023-04-05",
      "equity": 510568.81
    },
    {
      "date": "2023-04-06",
      "equity": 510568.81
    },
    {
      "date": "2023-04-10",
      "equity": 510568.81
    },
    {
      "date": "2023-04-11",
      "equity": 510568.81
    },
    {
      "date": "2023-04-12",
      "equity": 510568.81
    },
    {
      "date": "2023-04-13",
      "equity": 510568.81
    },
    {
      "date": "2023-04-17",
      "equity": 510568.81
    },
    {
      "date": "2023-04-18",
      "equity": 510568.81
    },
    {
      "date": "2023-04-19",
      "equity": 510568.81
    },
    {
      "date": "2023-04-20",
      "equity": 510568.81
    },
    {
      "date": "2023-04-21",
      "equity": 510568.81
    },
    {
      "date": "2023-04-24",
      "equity": 510568.81
    },
    {
      "date": "2023-04-25",
      "equity": 510568.81
    },
    {
      "date": "2023-04-26",
      "equity": 510568.81
    },
    {
      "date": "2023-04-27",
      "equity": 510568.81
    },
    {
      "date": "2023-04-28",
      "equity": 510568.81
    },
    {
      "date": "2023-05-02",
      "equity": 510568.81
    },
    {
      "date": "2023-05-03",
      "equity": 510568.81
    },
    {
      "date": "2023-05-04",
      "equity": 510568.81
    },
    {
      "date": "2023-05-05",
      "equity": 510568.81
    },
    {
      "date": "2023-05-08",
      "equity": 510568.81
    },
    {
      "date": "2023-05-09",
      "equity": 510568.81
    },
    {
      "date": "2023-05-10",
      "equity": 510568.81
    },
    {
      "date": "2023-05-11",
      "equity": 508650.73
    },
    {
      "date": "2023-05-12",
      "equity": 509094.73
    },
    {
      "date": "2023-05-15",
      "equity": 518152.33
    },
    {
      "date": "2023-05-16",
      "equity": 522858.73
    },
    {
      "date": "2023-05-17",
      "equity": 519546.91
    },
    {
      "date": "2023-05-18",
      "equity": 519546.91
    },
    {
      "date": "2023-05-19",
      "equity": 519546.91
    },
    {
      "date": "2023-05-22",
      "equity": 519546.91
    },
    {
      "date": "2023-05-23",
      "equity": 519546.91
    },
    {
      "date": "2023-05-24",
      "equity": 519546.91
    },
    {
      "date": "2023-05-25",
      "equity": 519546.91
    },
    {
      "date": "2023-05-26",
      "equity": 525578.15
    },
    {
      "date": "2023-05-29",
      "equity": 527425.25
    },
    {
      "date": "2023-05-30",
      "equity": 527340.1
    },
    {
      "date": "2023-05-31",
      "equity": 523677.78
    },
    {
      "date": "2023-06-01",
      "equity": 523425.24
    },
    {
      "date": "2023-06-02",
      "equity": 525670.04
    },
    {
      "date": "2023-06-05",
      "equity": 527073.04
    },
    {
      "date": "2023-06-06",
      "equity": 526652.14
    },
    {
      "date": "2023-06-07",
      "equity": 532123.84
    },
    {
      "date": "2023-06-08",
      "equity": 534485.42
    },
    {
      "date": "2023-06-09",
      "equity": 534485.42
    },
    {
      "date": "2023-06-12",
      "equity": 534485.42
    },
    {
      "date": "2023-06-13",
      "equity": 534485.42
    },
    {
      "date": "2023-06-14",
      "equity": 534485.42
    },
    {
      "date": "2023-06-15",
      "equity": 534485.42
    },
    {
      "date": "2023-06-16",
      "equity": 534485.42
    },
    {
      "date": "2023-06-19",
      "equity": 534485.42
    },
    {
      "date": "2023-06-20",
      "equity": 534485.42
    },
    {
      "date": "2023-06-21",
      "equity": 532012.67
    },
    {
      "date": "2023-06-22",
      "equity": 530689.67
    },
    {
      "date": "2023-06-23",
      "equity": 528439.81
    },
    {
      "date": "2023-06-26",
      "equity": 528439.81
    },
    {
      "date": "2023-06-27",
      "equity": 528439.81
    },
    {
      "date": "2023-06-28",
      "equity": 528439.81
    },
    {
      "date": "2023-06-30",
      "equity": 528439.81
    },
    {
      "date": "2023-07-03",
      "equity": 528439.81
    },
    {
      "date": "2023-07-04",
      "equity": 528439.81
    },
    {
      "date": "2023-07-05",
      "equity": 528439.81
    },
    {
      "date": "2023-07-06",
      "equity": 528439.81
    },
    {
      "date": "2023-07-07",
      "equity": 526109.02
    },
    {
      "date": "2023-07-10",
      "equity": 525685.52
    },
    {
      "date": "2023-07-11",
      "equity": 537069.97
    },
    {
      "date": "2023-07-12",
      "equity": 533216.12
    },
    {
      "date": "2023-07-13",
      "equity": 530240.07
    },
    {
      "date": "2023-07-14",
      "equity": 530874.4
    },
    {
      "date": "2023-07-17",
      "equity": 527112.28
    },
    {
      "date": "2023-07-18",
      "equity": 528606.58
    },
    {
      "date": "2023-07-19",
      "equity": 537748.18
    },
    {
      "date": "2023-07-20",
      "equity": 536933.79
    },
    {
      "date": "2023-07-21",
      "equity": 536933.79
    },
    {
      "date": "2023-07-24",
      "equity": 536933.79
    },
    {
      "date": "2023-07-25",
      "equity": 536933.79
    },
    {
      "date": "2023-07-26",
      "equity": 536933.79
    },
    {
      "date": "2023-07-27",
      "equity": 536933.79
    },
    {
      "date": "2023-07-28",
      "equity": 536933.79
    },
    {
      "date": "2023-07-31",
      "equity": 544870.17
    },
    {
      "date": "2023-08-01",
      "equity": 545967.72
    },
    {
      "date": "2023-08-02",
      "equity": 545299.47
    },
    {
      "date": "2023-08-03",
      "equity": 543642.35
    },
    {
      "date": "2023-08-04",
      "equity": 543642.35
    },
    {
      "date": "2023-08-07",
      "equity": 543642.35
    },
    {
      "date": "2023-08-08",
      "equity": 543642.35
    },
    {
      "date": "2023-08-09",
      "equity": 543642.35
    },
    {
      "date": "2023-08-10",
      "equity": 543642.35
    },
    {
      "date": "2023-08-11",
      "equity": 543642.35
    },
    {
      "date": "2023-08-14",
      "equity": 543642.35
    },
    {
      "date": "2023-08-16",
      "equity": 542628.05
    },
    {
      "date": "2023-08-17",
      "equity": 547402.85
    },
    {
      "date": "2023-08-18",
      "equity": 570970.27
    },
    {
      "date": "2023-08-21",
      "equity": 570970.27
    },
    {
      "date": "2023-08-22",
      "equity": 570970.27
    },
    {
      "date": "2023-08-23",
      "equity": 570970.27
    },
    {
      "date": "2023-08-24",
      "equity": 570970.27
    },
    {
      "date": "2023-08-25",
      "equity": 570970.27
    },
    {
      "date": "2023-08-28",
      "equity": 570970.27
    },
    {
      "date": "2023-08-29",
      "equity": 570970.27
    },
    {
      "date": "2023-08-30",
      "equity": 570970.27
    },
    {
      "date": "2023-08-31",
      "equity": 570970.27
    },
    {
      "date": "2023-09-01",
      "equity": 570970.27
    },
    {
      "date": "2023-09-04",
      "equity": 567805.04
    },
    {
      "date": "2023-09-05",
      "equity": 569493.74
    },
    {
      "date": "2023-09-06",
      "equity": 570403.04
    },
    {
      "date": "2023-09-07",
      "equity": 571637.09
    },
    {
      "date": "2023-09-08",
      "equity": 577031.01
    },
    {
      "date": "2023-09-11",
      "equity": 577031.01
    },
    {
      "date": "2023-09-12",
      "equity": 577031.01
    },
    {
      "date": "2023-09-13",
      "equity": 577031.01
    },
    {
      "date": "2023-09-14",
      "equity": 583771.04
    },
    {
      "date": "2023-09-15",
      "equity": 583689.39
    },
    {
      "date": "2023-09-18",
      "equity": 581449.34
    },
    {
      "date": "2023-09-20",
      "equity": 592266.19
    },
    {
      "date": "2023-09-21",
      "equity": 585559.47
    },
    {
      "date": "2023-09-22",
      "equity": 585559.47
    },
    {
      "date": "2023-09-25",
      "equity": 585559.47
    },
    {
      "date": "2023-09-26",
      "equity": 585559.47
    },
    {
      "date": "2023-09-27",
      "equity": 589664.55
    },
    {
      "date": "2023-09-28",
      "equity": 586207.47
    },
    {
      "date": "2023-09-29",
      "equity": 586207.47
    },
    {
      "date": "2023-10-03",
      "equity": 586207.47
    },
    {
      "date": "2023-10-04",
      "equity": 586207.47
    },
    {
      "date": "2023-10-05",
      "equity": 586207.47
    },
    {
      "date": "2023-10-06",
      "equity": 586207.47
    },
    {
      "date": "2023-10-09",
      "equity": 586207.47
    },
    {
      "date": "2023-10-10",
      "equity": 586207.47
    },
    {
      "date": "2023-10-11",
      "equity": 586207.47
    },
    {
      "date": "2023-10-12",
      "equity": 586207.47
    },
    {
      "date": "2023-10-13",
      "equity": 586207.47
    },
    {
      "date": "2023-10-16",
      "equity": 586207.47
    },
    {
      "date": "2023-10-17",
      "equity": 586207.47
    },
    {
      "date": "2023-10-18",
      "equity": 586207.47
    },
    {
      "date": "2023-10-19",
      "equity": 590867.47
    },
    {
      "date": "2023-10-20",
      "equity": 593784.97
    },
    {
      "date": "2023-10-23",
      "equity": 586716.67
    },
    {
      "date": "2023-10-25",
      "equity": 586716.67
    },
    {
      "date": "2023-10-26",
      "equity": 587440.0
    },
    {
      "date": "2023-10-27",
      "equity": 600067.99
    },
    {
      "date": "2023-10-30",
      "equity": 591175.4
    },
    {
      "date": "2023-10-31",
      "equity": 591175.4
    },
    {
      "date": "2023-11-01",
      "equity": 591175.4
    },
    {
      "date": "2023-11-02",
      "equity": 591175.4
    },
    {
      "date": "2023-11-03",
      "equity": 591175.4
    },
    {
      "date": "2023-11-06",
      "equity": 591175.4
    },
    {
      "date": "2023-11-07",
      "equity": 591175.4
    },
    {
      "date": "2023-11-08",
      "equity": 591175.4
    },
    {
      "date": "2023-11-09",
      "equity": 591175.4
    },
    {
      "date": "2023-11-10",
      "equity": 591175.4
    },
    {
      "date": "2023-11-13",
      "equity": 591175.4
    },
    {
      "date": "2023-11-15",
      "equity": 591175.4
    },
    {
      "date": "2023-11-16",
      "equity": 591175.4
    },
    {
      "date": "2023-11-17",
      "equity": 591175.4
    },
    {
      "date": "2023-11-20",
      "equity": 591175.4
    },
    {
      "date": "2023-11-21",
      "equity": 591175.4
    },
    {
      "date": "2023-11-22",
      "equity": 591175.4
    },
    {
      "date": "2023-11-23",
      "equity": 591175.4
    },
    {
      "date": "2023-11-24",
      "equity": 591175.4
    },
    {
      "date": "2023-11-28",
      "equity": 591175.4
    },
    {
      "date": "2023-11-29",
      "equity": 591175.4
    },
    {
      "date": "2023-11-30",
      "equity": 591175.4
    },
    {
      "date": "2023-12-01",
      "equity": 591175.4
    },
    {
      "date": "2023-12-04",
      "equity": 591175.4
    },
    {
      "date": "2023-12-05",
      "equity": 591175.4
    },
    {
      "date": "2023-12-06",
      "equity": 591175.4
    },
    {
      "date": "2023-12-07",
      "equity": 591175.4
    },
    {
      "date": "2023-12-08",
      "equity": 591175.4
    },
    {
      "date": "2023-12-11",
      "equity": 591175.4
    },
    {
      "date": "2023-12-12",
      "equity": 591175.4
    },
    {
      "date": "2023-12-13",
      "equity": 591175.4
    },
    {
      "date": "2023-12-14",
      "equity": 611468.76
    },
    {
      "date": "2023-12-15",
      "equity": 605956.01
    },
    {
      "date": "2023-12-18",
      "equity": 605956.01
    },
    {
      "date": "2023-12-19",
      "equity": 605956.01
    },
    {
      "date": "2023-12-20",
      "equity": 605956.01
    },
    {
      "date": "2023-12-21",
      "equity": 605956.01
    },
    {
      "date": "2023-12-22",
      "equity": 609945.19
    },
    {
      "date": "2023-12-26",
      "equity": 612189.89
    },
    {
      "date": "2023-12-27",
      "equity": 619052.74
    },
    {
      "date": "2023-12-28",
      "equity": 627021.99
    },
    {
      "date": "2023-12-29",
      "equity": 631113.85
    },
    {
      "date": "2024-01-01",
      "equity": 629470.19
    },
    {
      "date": "2024-01-02",
      "equity": 629470.19
    },
    {
      "date": "2024-01-03",
      "equity": 629470.19
    },
    {
      "date": "2024-01-04",
      "equity": 629470.19
    },
    {
      "date": "2024-01-05",
      "equity": 627507.69
    },
    {
      "date": "2024-01-08",
      "equity": 622670.19
    },
    {
      "date": "2024-01-09",
      "equity": 624345.19
    },
    {
      "date": "2024-01-10",
      "equity": 623041.93
    },
    {
      "date": "2024-01-11",
      "equity": 623374.21
    },
    {
      "date": "2024-01-12",
      "equity": 618473.86
    },
    {
      "date": "2024-01-15",
      "equity": 618473.86
    },
    {
      "date": "2024-01-16",
      "equity": 618473.86
    },
    {
      "date": "2024-01-17",
      "equity": 618473.86
    },
    {
      "date": "2024-01-18",
      "equity": 618473.86
    },
    {
      "date": "2024-01-19",
      "equity": 631552.64
    },
    {
      "date": "2024-01-23",
      "equity": 619151.89
    },
    {
      "date": "2024-01-24",
      "equity": 619151.89
    },
    {
      "date": "2024-01-25",
      "equity": 607348.96
    },
    {
      "date": "2024-01-29",
      "equity": 612893.86
    },
    {
      "date": "2024-01-30",
      "equity": 607333.81
    },
    {
      "date": "2024-01-31",
      "equity": 616181.41
    },
    {
      "date": "2024-02-01",
      "equity": 617423.71
    },
    {
      "date": "2024-02-02",
      "equity": 617802.46
    },
    {
      "date": "2024-02-05",
      "equity": 614076.53
    },
    {
      "date": "2024-02-06",
      "equity": 614076.53
    },
    {
      "date": "2024-02-07",
      "equity": 612211.2
    },
    {
      "date": "2024-02-08",
      "equity": 627398.55
    },
    {
      "date": "2024-02-09",
      "equity": 622549.51
    },
    {
      "date": "2024-02-12",
      "equity": 622549.51
    },
    {
      "date": "2024-02-13",
      "equity": 622549.51
    },
    {
      "date": "2024-02-14",
      "equity": 622549.51
    },
    {
      "date": "2024-02-15",
      "equity": 621574.87
    },
    {
      "date": "2024-02-16",
      "equity": 624733.77
    },
    {
      "date": "2024-02-19",
      "equity": 624299.77
    },
    {
      "date": "2024-02-20",
      "equity": 626679.02
    },
    {
      "date": "2024-02-21",
      "equity": 626351.97
    },
    {
      "date": "2024-02-22",
      "equity": 623089.45
    },
    {
      "date": "2024-02-23",
      "equity": 623089.45
    },
    {
      "date": "2024-02-26",
      "equity": 620540.19
    },
    {
      "date": "2024-02-27",
      "equity": 625391.29
    },
    {
      "date": "2024-02-28",
      "equity": 625738.79
    },
    {
      "date": "2024-02-29",
      "equity": 621984.16
    },
    {
      "date": "2024-03-01",
      "equity": 621984.16
    },
    {
      "date": "2024-03-04",
      "equity": 621984.16
    },
    {
      "date": "2024-03-05",
      "equity": 621984.16
    },
    {
      "date": "2024-03-06",
      "equity": 627665.44
    },
    {
      "date": "2024-03-07",
      "equity": 631072.64
    },
    {
      "date": "2024-03-11",
      "equity": 652132.32
    },
    {
      "date": "2024-03-12",
      "equity": 651546.72
    },
    {
      "date": "2024-03-13",
      "equity": 651143.2
    },
    {
      "date": "2024-03-14",
      "equity": 657568.84
    },
    {
      "date": "2024-03-15",
      "equity": 661429.84
    },
    {
      "date": "2024-03-18",
      "equity": 668604.28
    },
    {
      "date": "2024-03-19",
      "equity": 664400.08
    },
    {
      "date": "2024-03-20",
      "equity": 664548.28
    },
    {
      "date": "2024-03-21",
      "equity": 668003.99
    },
    {
      "date": "2024-03-22",
      "equity": 675595.34
    },
    {
      "date": "2024-03-26",
      "equity": 675094.49
    },
    {
      "date": "2024-03-27",
      "equity": 675094.49
    },
    {
      "date": "2024-03-28",
      "equity": 675094.49
    },
    {
      "date": "2024-04-01",
      "equity": 675094.49
    },
    {
      "date": "2024-04-02",
      "equity": 675094.49
    },
    {
      "date": "2024-04-03",
      "equity": 675094.49
    },
    {
      "date": "2024-04-04",
      "equity": 679280.74
    },
    {
      "date": "2024-04-05",
      "equity": 676273.74
    },
    {
      "date": "2024-04-08",
      "equity": 681474.99
    },
    {
      "date": "2024-04-09",
      "equity": 673462.49
    },
    {
      "date": "2024-04-10",
      "equity": 681400.78
    },
    {
      "date": "2024-04-12",
      "equity": 683080.65
    },
    {
      "date": "2024-04-15",
      "equity": 683080.65
    },
    {
      "date": "2024-04-16",
      "equity": 683080.65
    },
    {
      "date": "2024-04-18",
      "equity": 683080.65
    },
    {
      "date": "2024-04-19",
      "equity": 683080.65
    },
    {
      "date": "2024-04-22",
      "equity": 691335.93
    },
    {
      "date": "2024-04-23",
      "equity": 692385.33
    },
    {
      "date": "2024-04-24",
      "equity": 689674.38
    },
    {
      "date": "2024-04-25",
      "equity": 701276.08
    },
    {
      "date": "2024-04-26",
      "equity": 701713.33
    },
    {
      "date": "2024-04-29",
      "equity": 702466.93
    },
    {
      "date": "2024-04-30",
      "equity": 702466.93
    },
    {
      "date": "2024-05-02",
      "equity": 702466.93
    },
    {
      "date": "2024-05-03",
      "equity": 702466.93
    },
    {
      "date": "2024-05-06",
      "equity": 702466.93
    },
    {
      "date": "2024-05-07",
      "equity": 702466.93
    },
    {
      "date": "2024-05-08",
      "equity": 707337.53
    },
    {
      "date": "2024-05-09",
      "equity": 705976.03
    },
    {
      "date": "2024-05-10",
      "equity": 711955.78
    },
    {
      "date": "2024-05-13",
      "equity": 711898.03
    },
    {
      "date": "2024-05-14",
      "equity": 716810.28
    },
    {
      "date": "2024-05-15",
      "equity": 713744.25
    },
    {
      "date": "2024-05-16",
      "equity": 725669.35
    },
    {
      "date": "2024-05-17",
      "equity": 750726.72
    },
    {
      "date": "2024-05-21",
      "equity": 745567.07
    },
    {
      "date": "2024-05-22",
      "equity": 747714.92
    },
    {
      "date": "2024-05-23",
      "equity": 762646.27
    },
    {
      "date": "2024-05-24",
      "equity": 765071.62
    },
    {
      "date": "2024-05-27",
      "equity": 761580.67
    },
    {
      "date": "2024-05-28",
      "equity": 756824.27
    },
    {
      "date": "2024-05-29",
      "equity": 756824.27
    },
    {
      "date": "2024-05-30",
      "equity": 756824.27
    },
    {
      "date": "2024-05-31",
      "equity": 756824.27
    },
    {
      "date": "2024-06-03",
      "equity": 756824.27
    },
    {
      "date": "2024-06-04",
      "equity": 756824.27
    },
    {
      "date": "2024-06-05",
      "equity": 798517.11
    },
    {
      "date": "2024-06-06",
      "equity": 802724.35
    },
    {
      "date": "2024-06-07",
      "equity": 817801.0
    },
    {
      "date": "2024-06-10",
      "equity": 806501.7
    },
    {
      "date": "2024-06-11",
      "equity": 817305.45
    },
    {
      "date": "2024-06-12",
      "equity": 817255.2
    },
    {
      "date": "2024-06-13",
      "equity": 826099.2
    },
    {
      "date": "2024-06-14",
      "equity": 826895.42
    },
    {
      "date": "2024-06-18",
      "equity": 826895.42
    },
    {
      "date": "2024-06-19",
      "equity": 826895.42
    },
    {
      "date": "2024-06-20",
      "equity": 827076.23
    },
    {
      "date": "2024-06-21",
      "equity": 827205.38
    },
    {
      "date": "2024-06-24",
      "equity": 830132.78
    },
    {
      "date": "2024-06-25",
      "equity": 833878.13
    },
    {
      "date": "2024-06-26",
      "equity": 843153.42
    },
    {
      "date": "2024-06-27",
      "equity": 843726.18
    },
    {
      "date": "2024-06-28",
      "equity": 850852.38
    },
    {
      "date": "2024-07-01",
      "equity": 857283.98
    },
    {
      "date": "2024-07-02",
      "equity": 842298.15
    },
    {
      "date": "2024-07-03",
      "equity": 842298.15
    },
    {
      "date": "2024-07-04",
      "equity": 842298.15
    },
    {
      "date": "2024-07-05",
      "equity": 842298.15
    },
    {
      "date": "2024-07-08",
      "equity": 842298.15
    },
    {
      "date": "2024-07-09",
      "equity": 842298.15
    },
    {
      "date": "2024-07-10",
      "equity": 840533.59
    },
    {
      "date": "2024-07-11",
      "equity": 839181.19
    },
    {
      "date": "2024-07-12",
      "equity": 839438.79
    },
    {
      "date": "2024-07-15",
      "equity": 839245.59
    },
    {
      "date": "2024-07-16",
      "equity": 836804.12
    },
    {
      "date": "2024-07-18",
      "equity": 836804.12
    },
    {
      "date": "2024-07-19",
      "equity": 823213.33
    },
    {
      "date": "2024-07-22",
      "equity": 823473.7
    },
    {
      "date": "2024-07-23",
      "equity": 795378.26
    },
    {
      "date": "2024-07-24",
      "equity": 797226.92
    },
    {
      "date": "2024-07-25",
      "equity": 799162.67
    },
    {
      "date": "2024-07-26",
      "equity": 823191.12
    },
    {
      "date": "2024-07-29",
      "equity": 840101.77
    },
    {
      "date": "2024-07-30",
      "equity": 841709.72
    },
    {
      "date": "2024-07-31",
      "equity": 834532.98
    },
    {
      "date": "2024-08-01",
      "equity": 834532.98
    },
    {
      "date": "2024-08-02",
      "equity": 832637.46
    },
    {
      "date": "2024-08-05",
      "equity": 825883.65
    },
    {
      "date": "2024-08-06",
      "equity": 812860.41
    },
    {
      "date": "2024-08-07",
      "equity": 841230.36
    },
    {
      "date": "2024-08-08",
      "equity": 842755.11
    },
    {
      "date": "2024-08-09",
      "equity": 873274.05
    },
    {
      "date": "2024-08-12",
      "equity": 879510.15
    },
    {
      "date": "2024-08-13",
      "equity": 878176.18
    },
    {
      "date": "2024-08-14",
      "equity": 878176.18
    },
    {
      "date": "2024-08-16",
      "equity": 878176.18
    },
    {
      "date": "2024-08-19",
      "equity": 878176.18
    },
    {
      "date": "2024-08-20",
      "equity": 878176.18
    },
    {
      "date": "2024-08-21",
      "equity": 878176.18
    },
    {
      "date": "2024-08-22",
      "equity": 881496.64
    },
    {
      "date": "2024-08-23",
      "equity": 887555.44
    },
    {
      "date": "2024-08-26",
      "equity": 889575.04
    },
    {
      "date": "2024-08-27",
      "equity": 892307.44
    },
    {
      "date": "2024-08-28",
      "equity": 902286.64
    },
    {
      "date": "2024-08-29",
      "equity": 904925.39
    },
    {
      "date": "2024-08-30",
      "equity": 904925.39
    },
    {
      "date": "2024-09-02",
      "equity": 904925.39
    },
    {
      "date": "2024-09-03",
      "equity": 904925.39
    },
    {
      "date": "2024-09-04",
      "equity": 904925.39
    },
    {
      "date": "2024-09-05",
      "equity": 916859.49
    },
    {
      "date": "2024-09-06",
      "equity": 915659.67
    },
    {
      "date": "2024-09-09",
      "equity": 915659.67
    },
    {
      "date": "2024-09-10",
      "equity": 915788.87
    },
    {
      "date": "2024-09-11",
      "equity": 926294.87
    },
    {
      "date": "2024-09-12",
      "equity": 929456.87
    },
    {
      "date": "2024-09-13",
      "equity": 923632.53
    },
    {
      "date": "2024-09-16",
      "equity": 923632.53
    },
    {
      "date": "2024-09-17",
      "equity": 923632.53
    },
    {
      "date": "2024-09-18",
      "equity": 923632.53
    },
    {
      "date": "2024-09-19",
      "equity": 923632.53
    },
    {
      "date": "2024-09-20",
      "equity": 923632.53
    },
    {
      "date": "2024-09-23",
      "equity": 919265.61
    },
    {
      "date": "2024-09-24",
      "equity": 910916.04
    },
    {
      "date": "2024-09-25",
      "equity": 910916.04
    },
    {
      "date": "2024-09-26",
      "equity": 910916.04
    },
    {
      "date": "2024-09-27",
      "equity": 910916.04
    },
    {
      "date": "2024-09-30",
      "equity": 910916.04
    },
    {
      "date": "2024-10-01",
      "equity": 910916.04
    },
    {
      "date": "2024-10-03",
      "equity": 910916.04
    },
    {
      "date": "2024-10-04",
      "equity": 902944.7
    },
    {
      "date": "2024-10-07",
      "equity": 896518.14
    },
    {
      "date": "2024-10-08",
      "equity": 906856.04
    },
    {
      "date": "2024-10-09",
      "equity": 908221.54
    },
    {
      "date": "2024-10-10",
      "equity": 905488.6
    },
    {
      "date": "2024-10-11",
      "equity": 907196.7
    },
    {
      "date": "2024-10-14",
      "equity": 906594.43
    },
    {
      "date": "2024-10-15",
      "equity": 906594.43
    },
    {
      "date": "2024-10-16",
      "equity": 906594.43
    },
    {
      "date": "2024-10-17",
      "equity": 906594.43
    },
    {
      "date": "2024-10-18",
      "equity": 906594.43
    },
    {
      "date": "2024-10-21",
      "equity": 906594.43
    },
    {
      "date": "2024-10-22",
      "equity": 906594.43
    },
    {
      "date": "2024-10-23",
      "equity": 906594.43
    },
    {
      "date": "2024-10-24",
      "equity": 906594.43
    },
    {
      "date": "2024-10-25",
      "equity": 909117.28
    },
    {
      "date": "2024-10-28",
      "equity": 922693.48
    },
    {
      "date": "2024-10-29",
      "equity": 932751.36
    },
    {
      "date": "2024-10-30",
      "equity": 933829.36
    },
    {
      "date": "2024-10-31",
      "equity": 928123.11
    },
    {
      "date": "2024-11-01",
      "equity": 929181.86
    },
    {
      "date": "2024-11-04",
      "equity": 921871.25
    },
    {
      "date": "2024-11-05",
      "equity": 921871.25
    },
    {
      "date": "2024-11-06",
      "equity": 921871.25
    },
    {
      "date": "2024-11-07",
      "equity": 921871.25
    },
    {
      "date": "2024-11-08",
      "equity": 921871.25
    },
    {
      "date": "2024-11-11",
      "equity": 921871.25
    },
    {
      "date": "2024-11-12",
      "equity": 921871.25
    },
    {
      "date": "2024-11-13",
      "equity": 921871.25
    },
    {
      "date": "2024-11-14",
      "equity": 921871.25
    },
    {
      "date": "2024-11-18",
      "equity": 921871.25
    },
    {
      "date": "2024-11-19",
      "equity": 921871.25
    },
    {
      "date": "2024-11-21",
      "equity": 921871.25
    },
    {
      "date": "2024-11-22",
      "equity": 921871.25
    },
    {
      "date": "2024-11-25",
      "equity": 921871.25
    },
    {
      "date": "2024-11-26",
      "equity": 921871.25
    },
    {
      "date": "2024-11-27",
      "equity": 921871.25
    },
    {
      "date": "2024-11-28",
      "equity": 921871.25
    },
    {
      "date": "2024-11-29",
      "equity": 921871.25
    },
    {
      "date": "2024-12-02",
      "equity": 921871.25
    },
    {
      "date": "2024-12-03",
      "equity": 921871.25
    },
    {
      "date": "2024-12-04",
      "equity": 921871.25
    },
    {
      "date": "2024-12-05",
      "equity": 921871.25
    },
    {
      "date": "2024-12-06",
      "equity": 921871.25
    },
    {
      "date": "2024-12-09",
      "equity": 921871.25
    },
    {
      "date": "2024-12-10",
      "equity": 921871.25
    },
    {
      "date": "2024-12-11",
      "equity": 921871.25
    },
    {
      "date": "2024-12-12",
      "equity": 921871.25
    },
    {
      "date": "2024-12-13",
      "equity": 921871.25
    },
    {
      "date": "2024-12-16",
      "equity": 921871.25
    },
    {
      "date": "2024-12-17",
      "equity": 921871.25
    },
    {
      "date": "2024-12-18",
      "equity": 921871.25
    },
    {
      "date": "2024-12-19",
      "equity": 921871.25
    },
    {
      "date": "2024-12-20",
      "equity": 911980.26
    },
    {
      "date": "2024-12-23",
      "equity": 911980.26
    },
    {
      "date": "2024-12-24",
      "equity": 911980.26
    },
    {
      "date": "2024-12-26",
      "equity": 911980.26
    },
    {
      "date": "2024-12-27",
      "equity": 911980.26
    },
    {
      "date": "2024-12-30",
      "equity": 911980.26
    },
    {
      "date": "2024-12-31",
      "equity": 911980.26
    },
    {
      "date": "2025-01-01",
      "equity": 911980.26
    },
    {
      "date": "2025-01-02",
      "equity": 911980.26
    },
    {
      "date": "2025-01-03",
      "equity": 911980.26
    },
    {
      "date": "2025-01-06",
      "equity": 911980.26
    },
    {
      "date": "2025-01-07",
      "equity": 911980.26
    },
    {
      "date": "2025-01-08",
      "equity": 900493.24
    },
    {
      "date": "2025-01-09",
      "equity": 900493.24
    },
    {
      "date": "2025-01-10",
      "equity": 900493.24
    },
    {
      "date": "2025-01-13",
      "equity": 900493.24
    },
    {
      "date": "2025-01-14",
      "equity": 900493.24
    },
    {
      "date": "2025-01-15",
      "equity": 900493.24
    },
    {
      "date": "2025-01-16",
      "equity": 900493.24
    },
    {
      "date": "2025-01-17",
      "equity": 900493.24
    },
    {
      "date": "2025-01-20",
      "equity": 900493.24
    },
    {
      "date": "2025-01-21",
      "equity": 900493.24
    },
    {
      "date": "2025-01-22",
      "equity": 900493.24
    },
    {
      "date": "2025-01-23",
      "equity": 900493.24
    },
    {
      "date": "2025-01-24",
      "equity": 900493.24
    },
    {
      "date": "2025-01-27",
      "equity": 900493.24
    },
    {
      "date": "2025-01-28",
      "equity": 900493.24
    },
    {
      "date": "2025-01-29",
      "equity": 900493.24
    },
    {
      "date": "2025-01-30",
      "equity": 900493.24
    },
    {
      "date": "2025-01-31",
      "equity": 900493.24
    },
    {
      "date": "2025-02-03",
      "equity": 900493.24
    },
    {
      "date": "2025-02-04",
      "equity": 900493.24
    },
    {
      "date": "2025-02-05",
      "equity": 900493.24
    },
    {
      "date": "2025-02-06",
      "equity": 900493.24
    },
    {
      "date": "2025-02-07",
      "equity": 900493.24
    },
    {
      "date": "2025-02-10",
      "equity": 900493.24
    },
    {
      "date": "2025-02-11",
      "equity": 900493.24
    },
    {
      "date": "2025-02-12",
      "equity": 900493.24
    },
    {
      "date": "2025-02-13",
      "equity": 900493.24
    },
    {
      "date": "2025-02-14",
      "equity": 900493.24
    },
    {
      "date": "2025-02-17",
      "equity": 900493.24
    },
    {
      "date": "2025-02-18",
      "equity": 900493.24
    },
    {
      "date": "2025-02-19",
      "equity": 900493.24
    },
    {
      "date": "2025-02-20",
      "equity": 900493.24
    },
    {
      "date": "2025-02-21",
      "equity": 900493.24
    },
    {
      "date": "2025-02-24",
      "equity": 900493.24
    },
    {
      "date": "2025-02-25",
      "equity": 900493.24
    },
    {
      "date": "2025-02-27",
      "equity": 900493.24
    },
    {
      "date": "2025-02-28",
      "equity": 900493.24
    },
    {
      "date": "2025-03-03",
      "equity": 900493.24
    },
    {
      "date": "2025-03-04",
      "equity": 900493.24
    },
    {
      "date": "2025-03-05",
      "equity": 900493.24
    },
    {
      "date": "2025-03-06",
      "equity": 900493.24
    },
    {
      "date": "2025-03-07",
      "equity": 900493.24
    },
    {
      "date": "2025-03-10",
      "equity": 900493.24
    },
    {
      "date": "2025-03-11",
      "equity": 900493.24
    },
    {
      "date": "2025-03-12",
      "equity": 900493.24
    },
    {
      "date": "2025-03-13",
      "equity": 900493.24
    },
    {
      "date": "2025-03-17",
      "equity": 900493.24
    },
    {
      "date": "2025-03-18",
      "equity": 900493.24
    },
    {
      "date": "2025-03-19",
      "equity": 900493.24
    },
    {
      "date": "2025-03-20",
      "equity": 900493.24
    },
    {
      "date": "2025-03-21",
      "equity": 900493.24
    },
    {
      "date": "2025-03-24",
      "equity": 900493.24
    },
    {
      "date": "2025-03-25",
      "equity": 900493.24
    },
    {
      "date": "2025-03-26",
      "equity": 900493.24
    },
    {
      "date": "2025-03-27",
      "equity": 900493.24
    },
    {
      "date": "2025-03-28",
      "equity": 900493.24
    },
    {
      "date": "2025-04-01",
      "equity": 900493.24
    },
    {
      "date": "2025-04-02",
      "equity": 900493.24
    },
    {
      "date": "2025-04-03",
      "equity": 900493.24
    },
    {
      "date": "2025-04-04",
      "equity": 900493.24
    },
    {
      "date": "2025-04-07",
      "equity": 900493.24
    },
    {
      "date": "2025-04-08",
      "equity": 900493.24
    },
    {
      "date": "2025-04-09",
      "equity": 900493.24
    },
    {
      "date": "2025-04-11",
      "equity": 900493.24
    },
    {
      "date": "2025-04-15",
      "equity": 900493.24
    },
    {
      "date": "2025-04-16",
      "equity": 900493.24
    },
    {
      "date": "2025-04-17",
      "equity": 900493.24
    },
    {
      "date": "2025-04-21",
      "equity": 900493.24
    },
    {
      "date": "2025-04-22",
      "equity": 900493.24
    },
    {
      "date": "2025-04-23",
      "equity": 900493.24
    },
    {
      "date": "2025-04-24",
      "equity": 900493.24
    },
    {
      "date": "2025-04-25",
      "equity": 900493.24
    },
    {
      "date": "2025-04-28",
      "equity": 900493.24
    },
    {
      "date": "2025-04-29",
      "equity": 900493.24
    },
    {
      "date": "2025-04-30",
      "equity": 900493.24
    },
    {
      "date": "2025-05-02",
      "equity": 900493.24
    },
    {
      "date": "2025-05-05",
      "equity": 902089.94
    },
    {
      "date": "2025-05-06",
      "equity": 897382.44
    },
    {
      "date": "2025-05-07",
      "equity": 903997.44
    },
    {
      "date": "2025-05-08",
      "equity": 898607.44
    },
    {
      "date": "2025-05-09",
      "equity": 890155.17
    },
    {
      "date": "2025-05-12",
      "equity": 890155.17
    },
    {
      "date": "2025-05-13",
      "equity": 890155.17
    },
    {
      "date": "2025-05-14",
      "equity": 890155.17
    },
    {
      "date": "2025-05-15",
      "equity": 890155.17
    },
    {
      "date": "2025-05-16",
      "equity": 890207.11
    },
    {
      "date": "2025-05-19",
      "equity": 900086.31
    },
    {
      "date": "2025-05-20",
      "equity": 886584.63
    },
    {
      "date": "2025-05-21",
      "equity": 882621.93
    },
    {
      "date": "2025-05-22",
      "equity": 866120.21
    },
    {
      "date": "2025-05-23",
      "equity": 865720.51
    },
    {
      "date": "2025-05-26",
      "equity": 862180.31
    },
    {
      "date": "2025-05-27",
      "equity": 866006.01
    },
    {
      "date": "2025-05-28",
      "equity": 873082.51
    },
    {
      "date": "2025-05-29",
      "equity": 873082.51
    },
    {
      "date": "2025-05-30",
      "equity": 876027.62
    },
    {
      "date": "2025-06-02",
      "equity": 870937.22
    },
    {
      "date": "2025-06-03",
      "equity": 866732.32
    },
    {
      "date": "2025-06-04",
      "equity": 875993.32
    },
    {
      "date": "2025-06-05",
      "equity": 882268.23
    },
    {
      "date": "2025-06-06",
      "equity": 887393.22
    },
    {
      "date": "2025-06-09",
      "equity": 887393.22
    },
    {
      "date": "2025-06-10",
      "equity": 887393.22
    },
    {
      "date": "2025-06-11",
      "equity": 887393.22
    },
    {
      "date": "2025-06-12",
      "equity": 891020.13
    },
    {
      "date": "2025-06-13",
      "equity": 890894.13
    },
    {
      "date": "2025-06-16",
      "equity": 898422.63
    },
    {
      "date": "2025-06-17",
      "equity": 892949.89
    },
    {
      "date": "2025-06-18",
      "equity": 892949.89
    },
    {
      "date": "2025-06-19",
      "equity": 892949.89
    },
    {
      "date": "2025-06-20",
      "equity": 892949.89
    },
    {
      "date": "2025-06-23",
      "equity": 892949.89
    },
    {
      "date": "2025-06-24",
      "equity": 892949.89
    },
    {
      "date": "2025-06-25",
      "equity": 892949.89
    },
    {
      "date": "2025-06-26",
      "equity": 892949.89
    },
    {
      "date": "2025-06-27",
      "equity": 892949.89
    },
    {
      "date": "2025-06-30",
      "equity": 892949.89
    },
    {
      "date": "2025-07-01",
      "equity": 892949.89
    },
    {
      "date": "2025-07-02",
      "equity": 892949.89
    },
    {
      "date": "2025-07-03",
      "equity": 892949.89
    },
    {
      "date": "2025-07-04",
      "equity": 892949.89
    },
    {
      "date": "2025-07-07",
      "equity": 892949.89
    },
    {
      "date": "2025-07-08",
      "equity": 892949.89
    },
    {
      "date": "2025-07-09",
      "equity": 892949.89
    },
    {
      "date": "2025-07-10",
      "equity": 892949.89
    },
    {
      "date": "2025-07-11",
      "equity": 892949.89
    },
    {
      "date": "2025-07-14",
      "equity": 892949.89
    },
    {
      "date": "2025-07-15",
      "equity": 892949.89
    },
    {
      "date": "2025-07-16",
      "equity": 892949.89
    },
    {
      "date": "2025-07-17",
      "equity": 892949.89
    },
    {
      "date": "2025-07-18",
      "equity": 892949.89
    },
    {
      "date": "2025-07-21",
      "equity": 892949.89
    },
    {
      "date": "2025-07-22",
      "equity": 892949.89
    },
    {
      "date": "2025-07-23",
      "equity": 892949.89
    },
    {
      "date": "2025-07-24",
      "equity": 892949.89
    },
    {
      "date": "2025-07-25",
      "equity": 892949.89
    },
    {
      "date": "2025-07-28",
      "equity": 892949.89
    },
    {
      "date": "2025-07-29",
      "equity": 892949.89
    },
    {
      "date": "2025-07-30",
      "equity": 892949.89
    },
    {
      "date": "2025-07-31",
      "equity": 892949.89
    },
    {
      "date": "2025-08-01",
      "equity": 892949.89
    },
    {
      "date": "2025-08-04",
      "equity": 892949.89
    },
    {
      "date": "2025-08-05",
      "equity": 892949.89
    },
    {
      "date": "2025-08-06",
      "equity": 892949.89
    },
    {
      "date": "2025-08-07",
      "equity": 892949.89
    },
    {
      "date": "2025-08-08",
      "equity": 892949.89
    },
    {
      "date": "2025-08-11",
      "equity": 892949.89
    },
    {
      "date": "2025-08-12",
      "equity": 892949.89
    },
    {
      "date": "2025-08-13",
      "equity": 892949.89
    },
    {
      "date": "2025-08-14",
      "equity": 892949.89
    },
    {
      "date": "2025-08-18",
      "equity": 892949.89
    },
    {
      "date": "2025-08-19",
      "equity": 892949.89
    },
    {
      "date": "2025-08-20",
      "equity": 892949.89
    },
    {
      "date": "2025-08-21",
      "equity": 892949.89
    },
    {
      "date": "2025-08-22",
      "equity": 892949.89
    },
    {
      "date": "2025-08-25",
      "equity": 892949.89
    },
    {
      "date": "2025-08-26",
      "equity": 892949.89
    },
    {
      "date": "2025-08-28",
      "equity": 892949.89
    },
    {
      "date": "2025-08-29",
      "equity": 892949.89
    },
    {
      "date": "2025-09-01",
      "equity": 892949.89
    },
    {
      "date": "2025-09-02",
      "equity": 892949.89
    },
    {
      "date": "2025-09-03",
      "equity": 892949.89
    },
    {
      "date": "2025-09-04",
      "equity": 892949.89
    },
    {
      "date": "2025-09-05",
      "equity": 892949.89
    },
    {
      "date": "2025-09-08",
      "equity": 892949.89
    },
    {
      "date": "2025-09-09",
      "equity": 892949.89
    },
    {
      "date": "2025-09-10",
      "equity": 892949.89
    },
    {
      "date": "2025-09-11",
      "equity": 892949.89
    },
    {
      "date": "2025-09-12",
      "equity": 892949.89
    },
    {
      "date": "2025-09-15",
      "equity": 892949.89
    },
    {
      "date": "2025-09-16",
      "equity": 892949.89
    },
    {
      "date": "2025-09-17",
      "equity": 892949.89
    },
    {
      "date": "2025-09-18",
      "equity": 892949.89
    },
    {
      "date": "2025-09-19",
      "equity": 892949.89
    },
    {
      "date": "2025-09-22",
      "equity": 892949.89
    },
    {
      "date": "2025-09-23",
      "equity": 892949.89
    },
    {
      "date": "2025-09-24",
      "equity": 892949.89
    },
    {
      "date": "2025-09-25",
      "equity": 892949.89
    },
    {
      "date": "2025-09-26",
      "equity": 892949.89
    },
    {
      "date": "2025-09-29",
      "equity": 892949.89
    },
    {
      "date": "2025-09-30",
      "equity": 892949.89
    },
    {
      "date": "2025-10-01",
      "equity": 892949.89
    },
    {
      "date": "2025-10-03",
      "equity": 892949.89
    },
    {
      "date": "2025-10-06",
      "equity": 892949.89
    },
    {
      "date": "2025-10-07",
      "equity": 892949.89
    },
    {
      "date": "2025-10-08",
      "equity": 892949.89
    },
    {
      "date": "2025-10-09",
      "equity": 892949.89
    },
    {
      "date": "2025-10-10",
      "equity": 892949.89
    },
    {
      "date": "2025-10-13",
      "equity": 892949.89
    },
    {
      "date": "2025-10-14",
      "equity": 892949.89
    },
    {
      "date": "2025-10-15",
      "equity": 892949.89
    },
    {
      "date": "2025-10-16",
      "equity": 892949.89
    },
    {
      "date": "2025-10-17",
      "equity": 892949.89
    },
    {
      "date": "2025-10-20",
      "equity": 903011.67
    },
    {
      "date": "2025-10-21",
      "equity": 893936.08
    },
    {
      "date": "2025-10-23",
      "equity": 893936.08
    },
    {
      "date": "2025-10-24",
      "equity": 893936.08
    },
    {
      "date": "2025-10-27",
      "equity": 893936.08
    },
    {
      "date": "2025-10-28",
      "equity": 893936.08
    },
    {
      "date": "2025-10-29",
      "equity": 893936.08
    },
    {
      "date": "2025-10-30",
      "equity": 893936.08
    },
    {
      "date": "2025-10-31",
      "equity": 893296.83
    },
    {
      "date": "2025-11-03",
      "equity": 945076.08
    },
    {
      "date": "2025-11-04",
      "equity": 945697.25
    },
    {
      "date": "2025-11-06",
      "equity": 945697.25
    },
    {
      "date": "2025-11-07",
      "equity": 946527.53
    },
    {
      "date": "2025-11-10",
      "equity": 942637.93
    },
    {
      "date": "2025-11-11",
      "equity": 949033.33
    },
    {
      "date": "2025-11-12",
      "equity": 949519.53
    },
    {
      "date": "2025-11-13",
      "equity": 962646.93
    },
    {
      "date": "2025-11-14",
      "equity": 954517.51
    },
    {
      "date": "2025-11-17",
      "equity": 954517.51
    },
    {
      "date": "2025-11-18",
      "equity": 952139.8
    },
    {
      "date": "2025-11-19",
      "equity": 959273.8
    },
    {
      "date": "2025-11-20",
      "equity": 979196.8
    },
    {
      "date": "2025-11-21",
      "equity": 979979.8
    },
    {
      "date": "2025-11-24",
      "equity": 989707.18
    },
    {
      "date": "2025-11-25",
      "equity": 989707.18
    },
    {
      "date": "2025-11-26",
      "equity": 989707.18
    },
    {
      "date": "2025-11-27",
      "equity": 989707.18
    },
    {
      "date": "2025-11-28",
      "equity": 989707.18
    },
    {
      "date": "2025-12-01",
      "equity": 989707.18
    },
    {
      "date": "2025-12-02",
      "equity": 989707.18
    },
    {
      "date": "2025-12-03",
      "equity": 988055.02
    },
    {
      "date": "2025-12-04",
      "equity": 983924.62
    },
    {
      "date": "2025-12-05",
      "equity": 991324.92
    },
    {
      "date": "2025-12-08",
      "equity": 986592.17
    },
    {
      "date": "2025-12-09",
      "equity": 980303.94
    },
    {
      "date": "2025-12-10",
      "equity": 980303.94
    },
    {
      "date": "2025-12-11",
      "equity": 980303.94
    },
    {
      "date": "2025-12-12",
      "equity": 980303.94
    },
    {
      "date": "2025-12-15",
      "equity": 983630.89
    },
    {
      "date": "2025-12-16",
      "equity": 982821.29
    },
    {
      "date": "2025-12-17",
      "equity": 977229.99
    },
    {
      "date": "2025-12-18",
      "equity": 979785.29
    },
    {
      "date": "2025-12-19",
      "equity": 977407.09
    },
    {
      "date": "2025-12-22",
      "equity": 981782.19
    },
    {
      "date": "2025-12-23",
      "equity": 981782.19
    },
    {
      "date": "2025-12-24",
      "equity": 981782.19
    },
    {
      "date": "2025-12-26",
      "equity": 981782.19
    },
    {
      "date": "2025-12-29",
      "equity": 981782.19
    },
    {
      "date": "2025-12-30",
      "equity": 981782.19
    },
    {
      "date": "2025-12-31",
      "equity": 981782.19
    },
    {
      "date": "2026-01-01",
      "equity": 981782.19
    },
    {
      "date": "2026-01-02",
      "equity": 981782.19
    },
    {
      "date": "2026-01-05",
      "equity": 981782.19
    },
    {
      "date": "2026-01-06",
      "equity": 981782.19
    },
    {
      "date": "2026-01-07",
      "equity": 981782.19
    },
    {
      "date": "2026-01-08",
      "equity": 981782.19
    },
    {
      "date": "2026-01-09",
      "equity": 981782.19
    },
    {
      "date": "2026-01-12",
      "equity": 981782.19
    },
    {
      "date": "2026-01-13",
      "equity": 980645.67
    },
    {
      "date": "2026-01-14",
      "equity": 992944.44
    },
    {
      "date": "2026-01-16",
      "equity": 1006095.6
    },
    {
      "date": "2026-01-19",
      "equity": 1004999.67
    },
    {
      "date": "2026-01-20",
      "equity": 1001584.78
    },
    {
      "date": "2026-01-21",
      "equity": 1001584.78
    },
    {
      "date": "2026-01-22",
      "equity": 1001584.78
    },
    {
      "date": "2026-01-23",
      "equity": 1001584.78
    },
    {
      "date": "2026-01-27",
      "equity": 1001584.78
    },
    {
      "date": "2026-01-28",
      "equity": 1001584.78
    },
    {
      "date": "2026-01-29",
      "equity": 1001584.78
    },
    {
      "date": "2026-01-30",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-02",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-03",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-04",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-05",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-06",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-09",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-10",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-11",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-12",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-13",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-16",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-17",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-18",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-19",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-20",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-23",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-24",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-25",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-26",
      "equity": 1001584.78
    },
    {
      "date": "2026-02-27",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-02",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-04",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-05",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-06",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-09",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-10",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-11",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-12",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-13",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-16",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-17",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-18",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-19",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-20",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-23",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-24",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-25",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-27",
      "equity": 1001584.78
    },
    {
      "date": "2026-03-30",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-01",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-02",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-06",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-07",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-08",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-09",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-10",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-13",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-15",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-16",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-17",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-20",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-21",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-22",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-23",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-24",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-27",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-28",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-29",
      "equity": 1001584.78
    },
    {
      "date": "2026-04-30",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-04",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-05",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-06",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-07",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-08",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-11",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-12",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-13",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-14",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-15",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-18",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-19",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-20",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-21",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-22",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-25",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-26",
      "equity": 1001584.78
    },
    {
      "date": "2026-05-27",
      "equity": 995917.06
    },
    {
      "date": "2026-05-29",
      "equity": 991799.86
    },
    {
      "date": "2026-06-01",
      "equity": 979703.64
    },
    {
      "date": "2026-06-02",
      "equity": 979703.64
    },
    {
      "date": "2026-06-03",
      "equity": 979703.64
    },
    {
      "date": "2026-06-04",
      "equity": 979703.64
    },
    {
      "date": "2026-06-05",
      "equity": 979703.64
    },
    {
      "date": "2026-06-08",
      "equity": 979703.64
    },
    {
      "date": "2026-06-09",
      "equity": 979703.64
    },
    {
      "date": "2026-06-10",
      "equity": 979703.64
    },
    {
      "date": "2026-06-11",
      "equity": 979703.64
    },
    {
      "date": "2026-06-12",
      "equity": 979703.64
    },
    {
      "date": "2026-06-15",
      "equity": 979703.64
    },
    {
      "date": "2026-06-16",
      "equity": 979703.64
    },
    {
      "date": "2026-06-17",
      "equity": 979703.64
    },
    {
      "date": "2026-06-18",
      "equity": 979703.64
    },
    {
      "date": "2026-06-19",
      "equity": 979703.64
    },
    {
      "date": "2026-06-22",
      "equity": 979703.64
    },
    {
      "date": "2026-06-23",
      "equity": 979703.64
    },
    {
      "date": "2026-06-24",
      "equity": 979703.64
    },
    {
      "date": "2026-06-25",
      "equity": 979703.64
    },
    {
      "date": "2026-06-29",
      "equity": 979703.64
    },
    {
      "date": "2026-06-30",
      "equity": 979703.64
    },
    {
      "date": "2026-07-01",
      "equity": 979703.64
    },
    {
      "date": "2026-07-02",
      "equity": 979703.64
    },
    {
      "date": "2026-07-03",
      "equity": 980420.54
    },
    {
      "date": "2026-07-06",
      "equity": 986417.04
    },
    {
      "date": "2026-07-07",
      "equity": 997907.54
    },
    {
      "date": "2026-07-08",
      "equity": 980569.63
    },
    {
      "date": "2026-07-09",
      "equity": 983319.23
    },
    {
      "date": "2026-07-10",
      "equity": 997644.03
    },
    {
      "date": "2026-07-13",
      "equity": 990202.01
    },
    {
      "date": "2026-07-14",
      "equity": 990202.01
    },
    {
      "date": "2026-07-15",
      "equity": 990202.01
    },
    {
      "date": "2026-07-16",
      "equity": 990202.01
    },
    {
      "date": "2026-07-17",
      "equity": 990202.01
    },
    {
      "date": "2026-07-20",
      "equity": 990202.01
    },
    {
      "date": "2026-07-21",
      "equity": 990202.01
    },
    {
      "date": "2026-07-22",
      "equity": 990202.01
    },
    {
      "date": "2026-07-23",
      "equity": 990202.01
    },
    {
      "date": "2026-07-24",
      "equity": 990202.01
    },
    {
      "date": "2026-07-27",
      "equity": 990202.01
    },
    {
      "date": "2026-07-28",
      "equity": 990202.01
    },
    {
      "date": "2026-07-29",
      "equity": 1000853.77
    },
    {
      "date": "2026-07-30",
      "equity": 1002978.97
    },
    {
      "date": "2026-07-31",
      "equity": 1007873.37
    },
    {
      "date": "2026-08-03",
      "equity": 999486.86
    },
    {
      "date": "2026-08-04",
      "equity": 999486.86
    },
    {
      "date": "2026-08-05",
      "equity": 999486.86
    },
    {
      "date": "2026-08-06",
      "equity": 999486.86
    },
    {
      "date": "2026-08-07",
      "equity": 999486.86
    },
    {
      "date": "2026-08-10",
      "equity": 999486.86
    },
    {
      "date": "2026-08-11",
      "equity": 999486.86
    },
    {
      "date": "2026-08-12",
      "equity": 999486.86
    },
    {
      "date": "2026-08-13",
      "equity": 999486.86
    },
    {
      "date": "2026-08-14",
      "equity": 999486.86
    },
    {
      "date": "2026-08-17",
      "equity": 999486.86
    },
    {
      "date": "2026-08-18",
      "equity": 999486.86
    },
    {
      "date": "2026-08-19",
      "equity": 999486.86
    },
    {
      "date": "2026-08-20",
      "equity": 999486.86
    },
    {
      "date": "2026-08-21",
      "equity": 999486.86
    },
    {
      "date": "2026-08-24",
      "equity": 999486.86
    },
    {
      "date": "2026-08-25",
      "equity": 999486.86
    },
    {
      "date": "2026-08-26",
      "equity": 999486.86
    },
    {
      "date": "2026-08-27",
      "equity": 999486.86
    },
    {
      "date": "2026-08-28",
      "equity": 996986.86
    },
    {
      "date": "2026-08-31",
      "equity": 987655.19
    },
    {
      "date": "2026-09-01",
      "equity": 990994.51
    },
    {
      "date": "2026-09-02",
      "equity": 1000581.59
    },
    {
      "date": "2026-09-03",
      "equity": 996919.11
    },
    {
      "date": "2026-09-04",
      "equity": 996290.97
    },
    {
      "date": "2026-09-07",
      "equity": 996290.97
    },
    {
      "date": "2026-09-08",
      "equity": 996290.97
    },
    {
      "date": "2026-09-09",
      "equity": 1001922.22
    },
    {
      "date": "2026-09-10",
      "equity": 995234.72
    },
    {
      "date": "2026-09-11",
      "equity": 981460.34
    },
    {
      "date": "2026-09-15",
      "equity": 981460.34
    },
    {
      "date": "2026-09-16",
      "equity": 981460.34
    },
    {
      "date": "2026-09-17",
      "equity": 981460.34
    },
    {
      "date": "2026-09-18",
      "equity": 981460.34
    },
    {
      "date": "2026-09-21",
      "equity": 981460.34
    },
    {
      "date": "2026-09-22",
      "equity": 981460.34
    },
    {
      "date": "2026-09-23",
      "equity": 981460.34
    },
    {
      "date": "2026-09-24",
      "equity": 981460.34
    },
    {
      "date": "2026-09-25",
      "equity": 981460.34
    },
    {
      "date": "2026-09-28",
      "equity": 981460.34
    },
    {
      "date": "2026-09-29",
      "equity": 981460.34
    },
    {
      "date": "2026-09-30",
      "equity": 981460.34
    },
    {
      "date": "2026-10-01",
      "equity": 981460.34
    },
    {
      "date": "2026-10-05",
      "equity": 981460.34
    },
    {
      "date": "2026-10-06",
      "equity": 981460.34
    },
    {
      "date": "2026-10-07",
      "equity": 981460.34
    },
    {
      "date": "2026-10-08",
      "equity": 981460.34
    },
    {
      "date": "2026-10-09",
      "equity": 981460.34
    }
  ]
};
window.__QTRADE_STATIC_DATA__ = {
  baseline: window.PRELOADED_EXPERIMENTS.baseline,
  scorecard: window.PRELOADED_EXPERIMENTS,
  trades: window.PRELOADED_TRADES,
  equity: window.PRELOADED_EQUITY
};
