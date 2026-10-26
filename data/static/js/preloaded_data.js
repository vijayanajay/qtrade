// Auto-generated Static Contract for Zero-Server Local File Preview
// Generated for Baseline 6.6 Top 65 Liquid F&O Dual-Sleeve with Microstructure Screening & Dynamic Exit Compression
window.PRELOADED_EXPERIMENTS = {
  "baseline": {
    "calmar_ratio": 2.42,
    "max_drawdown_pct": 5.41,
    "max_drawdown_rupees": 45150.83,
    "net_expectancy_atr": 0.4719,
    "cagr_pct": 13.12,
    "profit_factor": 3.38,
    "historical_positive_frequency": 72.36,
    "average_duration_days": 4.1,
    "annualized_sharpe": 1.92,
    "deflated_sharpe_ratio": 1.0,
    "sample_trade_count": 123,
    "oos_profitable_years": 5
  },
  "walk_forward_baseline": {
    "calmar_ratio": 1.51,
    "max_drawdown_pct": 6.58,
    "max_drawdown_rupees": 41923.65,
    "net_expectancy_atr": 0.3342,
    "cagr_pct": 9.94,
    "profit_factor": 2.28,
    "historical_positive_frequency": 62.34,
    "average_duration_days": 3.5,
    "annualized_sharpe": 1.43,
    "deflated_sharpe_ratio": 1.0,
    "sample_trade_count": 77,
    "oos_profitable_years": 2
  },
  "alpha_decay": {
    "early_expectancy_atr": 0.4147,
    "recent_expectancy_atr": 0.1933,
    "delta_expectancy_atr": -0.2214,
    "decay_ratio": 0.47,
    "early_profit_factor": 2.53,
    "recent_profit_factor": 1.92,
    "early_trade_count": 49,
    "recent_trade_count": 28,
    "annual_breakdown": {
      "2024": {
        "sample_trade_count": 46,
        "net_expectancy_atr": 0.4866,
        "profit_factor": 2.87,
        "historical_positive_frequency": 65.22,
        "net_pnl_rupees": 131333.55
      },
      "2025": {
        "sample_trade_count": 15,
        "net_expectancy_atr": 0.4266,
        "profit_factor": 2.7,
        "historical_positive_frequency": 66.67,
        "net_pnl_rupees": 43396.36
      },
      "2026": {
        "sample_trade_count": 14,
        "net_expectancy_atr": -0.1522,
        "profit_factor": 1.09,
        "historical_positive_frequency": 50.0,
        "net_pnl_rupees": -4935.55
      }
    },
    "is_decay_acceptable": false,
    "decay_status": "DECAY_DETECTED",
    "decay_reason": "Decay Ratio 0.47 < 0.60 (Severe Alpha Decay)"
  },
  "timestamp": "now",
  "architecture": "Baseline 6.6: Top 65 Liquid F&O Dual-Sleeve Ensemble with Microstructure Screening & Dynamic Exit Compression"
};
window.PRELOADED_TRADES = {
  "total_count": 123,
  "total_trades": 123,
  "trades": [
    {
      "trade_id": 0,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-01-07",
      "exit_date": "2022-01-11",
      "shares": 89,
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
      "gross_gain": 3061.11,
      "gross_loss": 0.0,
      "net_pnl": 2698.48,
      "net_pnl_in_atr": 0.925,
      "total_statutory_charges": 362.63
    },
    {
      "trade_id": 1,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-04",
      "exit_date": "2022-04-11",
      "shares": 199,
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
      "gross_gain": 636.4,
      "gross_loss": 0.0,
      "net_pnl": 382.51,
      "net_pnl_in_atr": 0.0971,
      "total_statutory_charges": 253.89
    },
    {
      "trade_id": 2,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-08-30",
      "exit_date": "2022-09-01",
      "shares": 40,
      "buy_raw_price": 4050.25,
      "buy_fill_price": 4054.3,
      "low_t0": 3985.5,
      "highest_high": 4131.75,
      "sell_fill_price": 4005.99,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.5198446669394938,
      "entry_oi_change_pct": 5.784546597736482,
      "rs_sector_63d": -6.5825723125605,
      "atr14": 51.846428571428596,
      "gross_gain": 0.0,
      "gross_loss": 1932.41,
      "net_pnl": -2290.83,
      "net_pnl_in_atr": -1.1046,
      "total_statutory_charges": 358.42
    },
    {
      "trade_id": 3,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 725,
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
      "gross_gain": 1700.85,
      "gross_loss": 0.0,
      "net_pnl": 1337.79,
      "net_pnl_in_atr": 0.4177,
      "total_statutory_charges": 363.06
    },
    {
      "trade_id": 4,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 183,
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
      "gross_gain": 251.26,
      "gross_loss": 0.0,
      "net_pnl": -110.12,
      "net_pnl_in_atr": -0.0317,
      "total_statutory_charges": 361.38
    },
    {
      "trade_id": 5,
      "symbol": "BANKBARODA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 1135,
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
      "gross_gain": 7434.93,
      "gross_loss": 0.0,
      "net_pnl": 6974.24,
      "net_pnl_in_atr": 1.4091,
      "total_statutory_charges": 460.69
    },
    {
      "trade_id": 6,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 674,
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
      "gross_gain": 814.19,
      "gross_loss": 0.0,
      "net_pnl": 360.51,
      "net_pnl_in_atr": 0.0666,
      "total_statutory_charges": 453.68
    },
    {
      "trade_id": 7,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-26",
      "exit_date": "2023-05-30",
      "shares": 84,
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
      "gross_gain": 4319.45,
      "gross_loss": 0.0,
      "net_pnl": 3855.64,
      "net_pnl_in_atr": 1.4702,
      "total_statutory_charges": 463.81
    },
    {
      "trade_id": 8,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-01",
      "exit_date": "2023-06-08",
      "shares": 894,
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
      "gross_gain": 7354.98,
      "gross_loss": 0.0,
      "net_pnl": 6884.06,
      "net_pnl_in_atr": 1.6371,
      "total_statutory_charges": 470.92
    },
    {
      "trade_id": 9,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-02",
      "exit_date": "2023-06-09",
      "shares": 1183,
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
      "gross_gain": 7836.31,
      "gross_loss": 0.0,
      "net_pnl": 7365.26,
      "net_pnl_in_atr": 2.1182,
      "total_statutory_charges": 471.05
    },
    {
      "trade_id": 10,
      "symbol": "WIPRO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-15",
      "exit_date": "2023-06-15",
      "shares": 539,
      "buy_raw_price": 397.1,
      "buy_fill_price": 397.5,
      "low_t0": 392.7,
      "highest_high": 397.5,
      "sell_fill_price": 391.66,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -1.3368646739782175,
      "entry_oi_change_pct": 8.310790501953711,
      "rs_sector_63d": 0.8379898320746753,
      "atr14": 5.446428571428576,
      "gross_gain": 0.0,
      "gross_loss": 3146.2,
      "net_pnl": -3619.11,
      "net_pnl_in_atr": -1.2328,
      "total_statutory_charges": 472.91
    },
    {
      "trade_id": 11,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-21",
      "exit_date": "2023-06-23",
      "shares": 22,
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
      "gross_loss": 3338.54,
      "net_pnl": -3800.14,
      "net_pnl_in_atr": -1.2132,
      "total_statutory_charges": 461.6
    },
    {
      "trade_id": 12,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-07",
      "exit_date": "2023-07-14",
      "shares": 49,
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
      "gross_gain": 2016.84,
      "gross_loss": 0.0,
      "net_pnl": 1549.27,
      "net_pnl_in_atr": 0.217,
      "total_statutory_charges": 467.57
    },
    {
      "trade_id": 13,
      "symbol": "HINDUNILVR",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-13",
      "exit_date": "2023-07-20",
      "shares": 79,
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
      "gross_gain": 1020.29,
      "gross_loss": 0.0,
      "net_pnl": 547.35,
      "net_pnl_in_atr": 0.1507,
      "total_statutory_charges": 472.94
    },
    {
      "trade_id": 14,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-17",
      "exit_date": "2023-07-20",
      "shares": 1121,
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
      "gross_gain": 4340.01,
      "gross_loss": 0.0,
      "net_pnl": 3865.54,
      "net_pnl_in_atr": 0.881,
      "total_statutory_charges": 474.47
    },
    {
      "trade_id": 15,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-26",
      "exit_date": "2023-07-28",
      "shares": 51,
      "buy_raw_price": 4140.0,
      "buy_fill_price": 4144.14,
      "low_t0": 4002.6,
      "highest_high": 4185.7,
      "sell_fill_price": 4024.44,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.6236475479587006,
      "entry_oi_change_pct": -35.788381742738586,
      "rs_sector_63d": 7.802184988244711,
      "atr14": 115.67142857142865,
      "gross_gain": 0.0,
      "gross_loss": 6104.7,
      "net_pnl": -6568.09,
      "net_pnl_in_atr": -1.1134,
      "total_statutory_charges": 463.39
    },
    {
      "trade_id": 16,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-31",
      "exit_date": "2023-08-03",
      "shares": 52,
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
      "gross_gain": 4776.72,
      "gross_loss": 0.0,
      "net_pnl": 4306.73,
      "net_pnl_in_atr": 0.7104,
      "total_statutory_charges": 469.99
    },
    {
      "trade_id": 17,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-16",
      "exit_date": "2023-08-18",
      "shares": 86,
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
      "gross_gain": 17517.34,
      "gross_loss": 0.0,
      "net_pnl": 17030.44,
      "net_pnl_in_atr": 2.8791,
      "total_statutory_charges": 486.9
    },
    {
      "trade_id": 18,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-01",
      "exit_date": "2023-09-07",
      "shares": 197,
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
      "gross_gain": 4985.68,
      "gross_loss": 0.0,
      "net_pnl": 4493.18,
      "net_pnl_in_atr": 1.2075,
      "total_statutory_charges": 492.5
    },
    {
      "trade_id": 19,
      "symbol": "ADANIPORTS",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-04",
      "exit_date": "2023-09-11",
      "shares": 271,
      "buy_raw_price": 807.55,
      "buy_fill_price": 808.36,
      "low_t0": 779.65,
      "highest_high": 887.2,
      "sell_fill_price": 881.57,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6691682301430057,
      "entry_oi_change_pct": 2.2433097752719764,
      "rs_sector_63d": -0.18881409801572602,
      "atr14": 28.339285714285705,
      "gross_gain": 19840.57,
      "gross_loss": 0.0,
      "net_pnl": 19333.15,
      "net_pnl_in_atr": 2.5174,
      "total_statutory_charges": 507.42
    },
    {
      "trade_id": 20,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-14",
      "exit_date": "2023-09-21",
      "shares": 45,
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
      "gross_gain": 7271.19,
      "gross_loss": 0.0,
      "net_pnl": 6756.31,
      "net_pnl_in_atr": 1.2479,
      "total_statutory_charges": 514.88
    },
    {
      "trade_id": 21,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-27",
      "exit_date": "2023-09-28",
      "shares": 205,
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
      "gross_gain": 925.34,
      "gross_loss": 0.0,
      "net_pnl": 410.8,
      "net_pnl_in_atr": 0.1371,
      "total_statutory_charges": 514.54
    },
    {
      "trade_id": 22,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-05",
      "exit_date": "2023-10-05",
      "shares": 148,
      "buy_raw_price": 1249.0,
      "buy_fill_price": 1250.25,
      "low_t0": 1225.0,
      "highest_high": 1253.95,
      "sell_fill_price": 1226.94,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.27832681214934957,
      "entry_oi_change_pct": 6.036896130931018,
      "rs_sector_63d": -3.268013975313445,
      "atr14": 22.082142857142912,
      "gross_gain": 0.0,
      "gross_loss": 3449.73,
      "net_pnl": -3857.4,
      "net_pnl_in_atr": -1.1803,
      "total_statutory_charges": 407.67
    },
    {
      "trade_id": 23,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-19",
      "exit_date": "2023-10-23",
      "shares": 32,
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
      "gross_gain": 736.0,
      "gross_loss": 0.0,
      "net_pnl": 325.9,
      "net_pnl_in_atr": 0.0711,
      "total_statutory_charges": 410.1
    },
    {
      "trade_id": 24,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-26",
      "exit_date": "2023-10-30",
      "shares": 799,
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
      "gross_gain": 3826.53,
      "gross_loss": 0.0,
      "net_pnl": 3412.23,
      "net_pnl_in_atr": 0.9107,
      "total_statutory_charges": 414.3
    },
    {
      "trade_id": 25,
      "symbol": "RECLTD",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-27",
      "exit_date": "2023-10-30",
      "shares": 691,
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
      "gross_gain": 741.44,
      "gross_loss": 0.0,
      "net_pnl": 330.24,
      "net_pnl_in_atr": 0.0495,
      "total_statutory_charges": 411.2
    },
    {
      "trade_id": 26,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-27",
      "exit_date": "2023-11-01",
      "shares": 149,
      "buy_raw_price": 1237.0,
      "buy_fill_price": 1238.24,
      "low_t0": 1212.05,
      "highest_high": 1285.95,
      "sell_fill_price": 1265.64,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.20701412566957986,
      "entry_oi_change_pct": -67.26698262243286,
      "rs_sector_63d": 6.295473827511389,
      "atr14": 25.87857142857141,
      "gross_gain": 4083.05,
      "gross_loss": 0.0,
      "net_pnl": 3668.79,
      "net_pnl_in_atr": 0.9515,
      "total_statutory_charges": 414.26
    },
    {
      "trade_id": 27,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-14",
      "exit_date": "2023-12-15",
      "shares": 116,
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
      "gross_gain": 11197.94,
      "gross_loss": 0.0,
      "net_pnl": 10668.65,
      "net_pnl_in_atr": 1.9696,
      "total_statutory_charges": 529.29
    },
    {
      "trade_id": 28,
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
      "trade_id": 29,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-12-22",
      "exit_date": "2024-01-01",
      "shares": 93,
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
      "gross_gain": 1382.92,
      "gross_loss": 0.0,
      "net_pnl": 961.5,
      "net_pnl_in_atr": 0.1591,
      "total_statutory_charges": 421.42
    },
    {
      "trade_id": 30,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-05",
      "exit_date": "2024-01-12",
      "shares": 154,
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
      "gross_gain": 7790.11,
      "gross_loss": 0.0,
      "net_pnl": 7352.11,
      "net_pnl_in_atr": 1.3156,
      "total_statutory_charges": 438.0
    },
    {
      "trade_id": 31,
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
      "trade_id": 32,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-23",
      "shares": 1862,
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
      "gross_gain": 967.31,
      "gross_loss": 0.0,
      "net_pnl": 425.72,
      "net_pnl_in_atr": 0.0485,
      "total_statutory_charges": 541.59
    },
    {
      "trade_id": 33,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-24",
      "shares": 1034,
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
      "gross_gain": 697.95,
      "gross_loss": 0.0,
      "net_pnl": 156.66,
      "net_pnl_in_atr": 0.0308,
      "total_statutory_charges": 541.29
    },
    {
      "trade_id": 34,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-25",
      "exit_date": "2024-01-25",
      "shares": 83,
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
      "gross_loss": 6837.0,
      "net_pnl": -7366.04,
      "net_pnl_in_atr": -1.1157,
      "total_statutory_charges": 529.04
    },
    {
      "trade_id": 35,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-29",
      "exit_date": "2024-02-05",
      "shares": 192,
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
      "gross_gain": 6458.88,
      "gross_loss": 0.0,
      "net_pnl": 5918.26,
      "net_pnl_in_atr": 0.8923,
      "total_statutory_charges": 540.62
    },
    {
      "trade_id": 36,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-01",
      "exit_date": "2024-02-05",
      "shares": 62,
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
      "gross_gain": 765.76,
      "gross_loss": 0.0,
      "net_pnl": 338.91,
      "net_pnl_in_atr": 0.0607,
      "total_statutory_charges": 426.85
    },
    {
      "trade_id": 37,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-07",
      "exit_date": "2024-02-09",
      "shares": 65,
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
      "gross_gain": 7342.73,
      "gross_loss": 0.0,
      "net_pnl": 6906.38,
      "net_pnl_in_atr": 1.1048,
      "total_statutory_charges": 436.35
    },
    {
      "trade_id": 38,
      "symbol": "PFC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-13",
      "exit_date": "2024-02-20",
      "shares": 468,
      "buy_raw_price": 419.9,
      "buy_fill_price": 420.32,
      "low_t0": 412.95,
      "highest_high": 442.95,
      "sell_fill_price": 425.67,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.5776258399137599,
      "entry_oi_change_pct": 4.7737697491364175,
      "rs_sector_63d": 51.697576436339816,
      "atr14": 22.724999999999998,
      "gross_gain": 2503.85,
      "gross_loss": 0.0,
      "net_pnl": 2064.07,
      "net_pnl_in_atr": 0.1941,
      "total_statutory_charges": 439.78
    },
    {
      "trade_id": 39,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-15",
      "exit_date": "2024-02-22",
      "shares": 20,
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
      "gross_gain": 786.88,
      "gross_loss": 0.0,
      "net_pnl": 348.43,
      "net_pnl_in_atr": 0.0721,
      "total_statutory_charges": 438.45
    },
    {
      "trade_id": 40,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-26",
      "exit_date": "2024-02-29",
      "shares": 176,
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
      "gross_loss": 261.91,
      "net_pnl": -699.41,
      "net_pnl_in_atr": -0.1642,
      "total_statutory_charges": 437.5
    },
    {
      "trade_id": 41,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-28",
      "exit_date": "2024-03-04",
      "shares": 148,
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
      "gross_loss": 4738.96,
      "net_pnl": -5283.91,
      "net_pnl_in_atr": -1.1751,
      "total_statutory_charges": 544.95
    },
    {
      "trade_id": 42,
      "symbol": "PNB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-01",
      "exit_date": "2024-03-11",
      "shares": 1602,
      "buy_raw_price": 123.05,
      "buy_fill_price": 123.17,
      "low_t0": 118.7,
      "highest_high": 132.95,
      "sell_fill_price": 129.11,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.1641362330720946,
      "entry_oi_change_pct": -59.982986997205,
      "rs_sector_63d": 36.247014396715635,
      "atr14": 4.8142857142857185,
      "gross_gain": 9510.99,
      "gross_loss": 0.0,
      "net_pnl": 9062.6,
      "net_pnl_in_atr": 1.1751,
      "total_statutory_charges": 448.39
    },
    {
      "trade_id": 43,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-07",
      "exit_date": "2024-03-11",
      "shares": 51,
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
      "gross_gain": 16735.65,
      "gross_loss": 0.0,
      "net_pnl": 16276.96,
      "net_pnl_in_atr": 2.8807,
      "total_statutory_charges": 458.69
    },
    {
      "trade_id": 44,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-06",
      "exit_date": "2024-03-13",
      "shares": 123,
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
      "gross_gain": 2767.13,
      "gross_loss": 0.0,
      "net_pnl": 2322.89,
      "net_pnl_in_atr": 0.5719,
      "total_statutory_charges": 444.24
    },
    {
      "trade_id": 45,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-15",
      "exit_date": "2024-03-18",
      "shares": 278,
      "buy_raw_price": 739.25,
      "buy_fill_price": 739.99,
      "low_t0": 734.05,
      "highest_high": 746.55,
      "sell_fill_price": 722.16,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.573510559340701,
      "entry_oi_change_pct": 1.8892243586348147,
      "rs_sector_63d": 11.639196821080146,
      "atr14": 17.103571428571424,
      "gross_gain": 0.0,
      "gross_loss": 4956.53,
      "net_pnl": -5408.6,
      "net_pnl_in_atr": -1.1375,
      "total_statutory_charges": 452.07
    },
    {
      "trade_id": 46,
      "symbol": "TATASTEEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-15",
      "exit_date": "2024-03-20",
      "shares": 1439,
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
      "gross_gain": 9219.82,
      "gross_loss": 0.0,
      "net_pnl": 8752.79,
      "net_pnl_in_atr": 1.191,
      "total_statutory_charges": 467.03
    },
    {
      "trade_id": 47,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-14",
      "exit_date": "2024-03-21",
      "shares": 147,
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
      "gross_gain": 1265.84,
      "gross_loss": 0.0,
      "net_pnl": 810.33,
      "net_pnl_in_atr": 0.0923,
      "total_statutory_charges": 455.51
    },
    {
      "trade_id": 48,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-19",
      "exit_date": "2024-03-27",
      "shares": 284,
      "buy_raw_price": 730.0,
      "buy_fill_price": 730.73,
      "low_t0": 722.1,
      "highest_high": 750.6,
      "sell_fill_price": 733.65,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.4104247896567338,
      "entry_oi_change_pct": 1.6645564277876255,
      "rs_sector_63d": 9.890004345709185,
      "atr14": 17.83214285714285,
      "gross_gain": 829.28,
      "gross_loss": 0.0,
      "net_pnl": 367.2,
      "net_pnl_in_atr": 0.0725,
      "total_statutory_charges": 462.08
    },
    {
      "trade_id": 49,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-05",
      "exit_date": "2024-04-10",
      "shares": 46,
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
      "gross_gain": 823.84,
      "gross_loss": 0.0,
      "net_pnl": 364.48,
      "net_pnl_in_atr": 0.0593,
      "total_statutory_charges": 459.36
    },
    {
      "trade_id": 50,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-04",
      "exit_date": "2024-04-12",
      "shares": 52,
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
      "gross_gain": 4984.2,
      "gross_loss": 0.0,
      "net_pnl": 4522.08,
      "net_pnl_in_atr": 0.7621,
      "total_statutory_charges": 462.12
    },
    {
      "trade_id": 51,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-22",
      "exit_date": "2024-04-29",
      "shares": 348,
      "buy_raw_price": 594.85,
      "buy_fill_price": 595.44,
      "low_t0": 564.2,
      "highest_high": 624.5,
      "sell_fill_price": 618.18,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.1621713895524599,
      "entry_oi_change_pct": -13.708981001727116,
      "rs_sector_63d": 9.704834850116498,
      "atr14": 19.071428571428587,
      "gross_gain": 7911.83,
      "gross_loss": 0.0,
      "net_pnl": 7443.12,
      "net_pnl_in_atr": 1.1215,
      "total_statutory_charges": 468.71
    },
    {
      "trade_id": 52,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-22",
      "exit_date": "2024-04-29",
      "shares": 354,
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
      "gross_gain": 10965.13,
      "gross_loss": 0.0,
      "net_pnl": 10493.02,
      "net_pnl_in_atr": 2.0666,
      "total_statutory_charges": 472.11
    },
    {
      "trade_id": 53,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-08",
      "exit_date": "2024-05-15",
      "shares": 21,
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
      "gross_gain": 7352.9,
      "gross_loss": 0.0,
      "net_pnl": 6766.35,
      "net_pnl_in_atr": 1.0375,
      "total_statutory_charges": 586.55
    },
    {
      "trade_id": 54,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-14",
      "exit_date": "2024-05-17",
      "shares": 952,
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
      "gross_gain": 18377.65,
      "gross_loss": 0.0,
      "net_pnl": 17880.49,
      "net_pnl_in_atr": 2.8832,
      "total_statutory_charges": 497.16
    },
    {
      "trade_id": 55,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-16",
      "exit_date": "2024-05-17",
      "shares": 33,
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
      "gross_gain": 22802.84,
      "gross_loss": 0.0,
      "net_pnl": 22189.34,
      "net_pnl_in_atr": 2.8828,
      "total_statutory_charges": 613.5
    },
    {
      "trade_id": 56,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-23",
      "exit_date": "2024-05-27",
      "shares": 255,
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
      "gross_gain": 1138.43,
      "gross_loss": 0.0,
      "net_pnl": 504.41,
      "net_pnl_in_atr": 0.0979,
      "total_statutory_charges": 634.02
    },
    {
      "trade_id": 57,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-21",
      "exit_date": "2024-05-28",
      "shares": 22,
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
      "gross_gain": 4246.66,
      "gross_loss": 0.0,
      "net_pnl": 3625.57,
      "net_pnl_in_atr": 0.5485,
      "total_statutory_charges": 621.09
    },
    {
      "trade_id": 58,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-28",
      "exit_date": "2024-05-31",
      "shares": 1251,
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
      "gross_loss": 12052.57,
      "net_pnl": -12553.13,
      "net_pnl_in_atr": -1.0618,
      "total_statutory_charges": 500.56
    },
    {
      "trade_id": 59,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-06",
      "shares": 252,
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
      "gross_gain": 14818.36,
      "gross_loss": 0.0,
      "net_pnl": 14451.51,
      "net_pnl_in_atr": 2.1195,
      "total_statutory_charges": 366.85
    },
    {
      "trade_id": 60,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-10",
      "shares": 377,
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
      "gross_gain": 11389.55,
      "gross_loss": 0.0,
      "net_pnl": 11026.33,
      "net_pnl_in_atr": 1.1365,
      "total_statutory_charges": 363.22
    },
    {
      "trade_id": 61,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-06",
      "exit_date": "2024-06-13",
      "shares": 36,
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
      "gross_gain": 23045.4,
      "gross_loss": 0.0,
      "net_pnl": 22665.13,
      "net_pnl_in_atr": 1.7371,
      "total_statutory_charges": 380.27
    },
    {
      "trade_id": 62,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-06",
      "exit_date": "2024-06-13",
      "shares": 613,
      "buy_raw_price": 267.0,
      "buy_fill_price": 267.27,
      "low_t0": 230.0,
      "highest_high": 303.0,
      "sell_fill_price": 300.6,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5185327443805571,
      "entry_oi_change_pct": 5.709539865132884,
      "rs_sector_63d": -0.6406340440346234,
      "atr14": 21.728571428571428,
      "gross_gain": 20433.13,
      "gross_loss": 0.0,
      "net_pnl": 20047.84,
      "net_pnl_in_atr": 1.5051,
      "total_statutory_charges": 385.29
    },
    {
      "trade_id": 63,
      "symbol": "BHEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-07",
      "exit_date": "2024-06-14",
      "shares": 596,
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
      "gross_gain": 15562.16,
      "gross_loss": 0.0,
      "net_pnl": 15176.1,
      "net_pnl_in_atr": 1.1967,
      "total_statutory_charges": 386.06
    },
    {
      "trade_id": 64,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-20",
      "exit_date": "2024-06-27",
      "shares": 527,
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
      "gross_gain": 15121.87,
      "gross_loss": 0.0,
      "net_pnl": 14712.56,
      "net_pnl_in_atr": 1.4705,
      "total_statutory_charges": 409.31
    },
    {
      "trade_id": 65,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-27",
      "exit_date": "2024-07-02",
      "shares": 405,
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
      "gross_gain": 7398.54,
      "gross_loss": 0.0,
      "net_pnl": 6992.63,
      "net_pnl_in_atr": 1.1238,
      "total_statutory_charges": 405.91
    },
    {
      "trade_id": 66,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-01",
      "exit_date": "2024-07-02",
      "shares": 26,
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
      "gross_loss": 5541.38,
      "net_pnl": -5926.07,
      "net_pnl_in_atr": -1.1033,
      "total_statutory_charges": 384.69
    },
    {
      "trade_id": 67,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-10",
      "exit_date": "2024-07-18",
      "shares": 197,
      "buy_raw_price": 1629.95,
      "buy_fill_price": 1631.58,
      "low_t0": 1620.35,
      "highest_high": 1640.0,
      "sell_fill_price": 1613.19,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4857928505954896,
      "entry_oi_change_pct": 1.7262906272343423,
      "rs_sector_63d": 11.25223939055747,
      "atr14": 36.73928571428574,
      "gross_gain": 0.0,
      "gross_loss": 3622.82,
      "net_pnl": -4333.4,
      "net_pnl_in_atr": -0.5987,
      "total_statutory_charges": 710.58
    },
    {
      "trade_id": 68,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-19",
      "exit_date": "2024-07-19",
      "shares": 58,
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
      "gross_loss": 7681.52,
      "net_pnl": -8385.8,
      "net_pnl_in_atr": -1.138,
      "total_statutory_charges": 704.28
    },
    {
      "trade_id": 69,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-22",
      "exit_date": "2024-07-23",
      "shares": 162,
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
      "gross_loss": 6609.6,
      "net_pnl": -7164.98,
      "net_pnl_in_atr": -1.1261,
      "total_statutory_charges": 555.38
    },
    {
      "trade_id": 70,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-23",
      "exit_date": "2024-07-23",
      "shares": 50,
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
      "gross_loss": 9450.75,
      "net_pnl": -10002.14,
      "net_pnl_in_atr": -1.0863,
      "total_statutory_charges": 551.39
    },
    {
      "trade_id": 71,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-23",
      "exit_date": "2024-07-23",
      "shares": 21,
      "buy_raw_price": 11649.95,
      "buy_fill_price": 11661.6,
      "low_t0": 11231.3,
      "highest_high": 11735.4,
      "sell_fill_price": 11403.44,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.22404196010661123,
      "entry_oi_change_pct": -30.989418247427707,
      "rs_sector_63d": 13.179521488002331,
      "atr14": 246.74642857142862,
      "gross_gain": 0.0,
      "gross_loss": 5421.36,
      "net_pnl": -5960.01,
      "net_pnl_in_atr": -1.1502,
      "total_statutory_charges": 538.65
    },
    {
      "trade_id": 72,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-29",
      "shares": 744,
      "buy_raw_price": 330.9,
      "buy_fill_price": 331.23,
      "low_t0": 321.1,
      "highest_high": 345.9,
      "sell_fill_price": 339.46,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.10471204188451028,
      "entry_oi_change_pct": -46.748796606021045,
      "rs_sector_63d": 10.767168767850759,
      "atr14": 7.964285714285702,
      "gross_gain": 6122.45,
      "gross_loss": 0.0,
      "net_pnl": 5568.41,
      "net_pnl_in_atr": 0.9397,
      "total_statutory_charges": 554.04
    },
    {
      "trade_id": 73,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-30",
      "shares": 814,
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
      "gross_gain": 13201.05,
      "gross_loss": 0.0,
      "net_pnl": 12639.58,
      "net_pnl_in_atr": 1.2397,
      "total_statutory_charges": 561.47
    },
    {
      "trade_id": 74,
      "symbol": "COALINDIA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-31",
      "shares": 506,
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
      "gross_gain": 15702.85,
      "gross_loss": 0.0,
      "net_pnl": 15138.7,
      "net_pnl_in_atr": 2.1821,
      "total_statutory_charges": 564.15
    },
    {
      "trade_id": 75,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-02",
      "exit_date": "2024-08-05",
      "shares": 85,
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
      "gross_loss": 5005.65,
      "net_pnl": -5569.65,
      "net_pnl_in_atr": -1.1716,
      "total_statutory_charges": 564.0
    },
    {
      "trade_id": 76,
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
      "trade_id": 77,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-13",
      "shares": 145,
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
      "gross_gain": 4885.02,
      "gross_loss": 0.0,
      "net_pnl": 4312.16,
      "net_pnl_in_atr": 0.6847,
      "total_statutory_charges": 572.86
    },
    {
      "trade_id": 78,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-08",
      "exit_date": "2024-08-16",
      "shares": 180,
      "buy_raw_price": 1435.0,
      "buy_fill_price": 1436.43,
      "low_t0": 1422.6,
      "highest_high": 1491.0,
      "sell_fill_price": 1482.07,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.26010057222107846,
      "entry_oi_change_pct": -1.1343466982205432,
      "rs_sector_63d": -9.049736183292612,
      "atr14": 36.2928571428572,
      "gross_gain": 8214.3,
      "gross_loss": 0.0,
      "net_pnl": 7631.16,
      "net_pnl_in_atr": 1.1681,
      "total_statutory_charges": 583.14
    },
    {
      "trade_id": 79,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-22",
      "exit_date": "2024-08-29",
      "shares": 182,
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
      "gross_gain": 13092.41,
      "gross_loss": 0.0,
      "net_pnl": 12482.15,
      "net_pnl_in_atr": 2.1655,
      "total_statutory_charges": 610.26
    },
    {
      "trade_id": 80,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-05",
      "exit_date": "2024-09-06",
      "shares": 1098,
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
      "gross_gain": 7084.24,
      "gross_loss": 0.0,
      "net_pnl": 6471.0,
      "net_pnl_in_atr": 0.6746,
      "total_statutory_charges": 613.24
    },
    {
      "trade_id": 81,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-06",
      "exit_date": "2024-09-13",
      "shares": 51,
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
      "gross_gain": 8161.07,
      "gross_loss": 0.0,
      "net_pnl": 7398.21,
      "net_pnl_in_atr": 1.0743,
      "total_statutory_charges": 762.86
    },
    {
      "trade_id": 82,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-11",
      "exit_date": "2024-09-17",
      "shares": 213,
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
      "gross_gain": 7186.19,
      "gross_loss": 0.0,
      "net_pnl": 6414.9,
      "net_pnl_in_atr": 0.874,
      "total_statutory_charges": 771.29
    },
    {
      "trade_id": 83,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-30",
      "shares": 197,
      "buy_raw_price": 1764.0,
      "buy_fill_price": 1765.76,
      "low_t0": 1721.4,
      "highest_high": 1828.55,
      "sell_fill_price": 1806.19,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.21022130053111807,
      "entry_oi_change_pct": 0.4274320645685085,
      "rs_sector_63d": 0.29229365737157664,
      "atr14": 36.34642857142857,
      "gross_gain": 7963.92,
      "gross_loss": 0.0,
      "net_pnl": 7182.58,
      "net_pnl_in_atr": 1.0031,
      "total_statutory_charges": 781.34
    },
    {
      "trade_id": 84,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-30",
      "shares": 214,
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
      "gross_loss": 4747.58,
      "net_pnl": -5516.27,
      "net_pnl_in_atr": -0.6781,
      "total_statutory_charges": 768.69
    },
    {
      "trade_id": 85,
      "symbol": "ITC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-04",
      "exit_date": "2024-10-04",
      "shares": 548,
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
      "gross_loss": 4279.88,
      "net_pnl": -4897.2,
      "net_pnl_in_atr": -1.2224,
      "total_statutory_charges": 617.32
    },
    {
      "trade_id": 86,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-04",
      "exit_date": "2024-10-07",
      "shares": 147,
      "buy_raw_price": 1889.55,
      "buy_fill_price": 1891.44,
      "low_t0": 1881.0,
      "highest_high": 1954.1,
      "sell_fill_price": 1921.28,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.5281504172385506,
      "entry_oi_change_pct": -3.715936626281454,
      "rs_sector_63d": 3.700030950671051,
      "atr14": 37.73214285714284,
      "gross_gain": 4386.55,
      "gross_loss": 0.0,
      "net_pnl": 3764.06,
      "net_pnl_in_atr": 0.6786,
      "total_statutory_charges": 622.49
    },
    {
      "trade_id": 87,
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
      "trade_id": 88,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-07",
      "exit_date": "2024-10-14",
      "shares": 23,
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
      "gross_gain": 2328.19,
      "gross_loss": 0.0,
      "net_pnl": 1723.32,
      "net_pnl_in_atr": 0.2594,
      "total_statutory_charges": 604.87
    },
    {
      "trade_id": 89,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-25",
      "exit_date": "2024-10-29",
      "shares": 224,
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
      "gross_gain": 16780.46,
      "gross_loss": 0.0,
      "net_pnl": 16141.53,
      "net_pnl_in_atr": 2.8358,
      "total_statutory_charges": 638.93
    },
    {
      "trade_id": 90,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-30",
      "exit_date": "2024-11-04",
      "shares": 175,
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
      "gross_loss": 6296.11,
      "net_pnl": -6923.31,
      "net_pnl_in_atr": -1.1505,
      "total_statutory_charges": 627.2
    },
    {
      "trade_id": 91,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-12-20",
      "exit_date": "2024-12-20",
      "shares": 159,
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
      "gross_loss": 5428.26,
      "net_pnl": -6048.72,
      "net_pnl_in_atr": -1.174,
      "total_statutory_charges": 620.46
    },
    {
      "trade_id": 92,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-01-08",
      "exit_date": "2025-01-08",
      "shares": 24,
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
      "gross_loss": 6455.25,
      "net_pnl": -7068.9,
      "net_pnl_in_atr": -1.1434,
      "total_statutory_charges": 613.65
    },
    {
      "trade_id": 93,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-05",
      "exit_date": "2025-05-09",
      "shares": 21,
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
      "gross_loss": 5794.06,
      "net_pnl": -6202.79,
      "net_pnl_in_atr": -1.105,
      "total_statutory_charges": 408.73
    },
    {
      "trade_id": 94,
      "symbol": "HINDUNILVR",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-20",
      "shares": 117,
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
      "gross_gain": 1104.48,
      "gross_loss": 0.0,
      "net_pnl": 489.06,
      "net_pnl_in_atr": 0.1095,
      "total_statutory_charges": 615.42
    },
    {
      "trade_id": 95,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-22",
      "shares": 322,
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
      "gross_loss": 13095.19,
      "net_pnl": -13696.45,
      "net_pnl_in_atr": -1.0675,
      "total_statutory_charges": 601.26
    },
    {
      "trade_id": 96,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-22",
      "exit_date": "2025-05-29",
      "shares": 712,
      "buy_raw_price": 386.0,
      "buy_fill_price": 386.39,
      "low_t0": 385.05,
      "highest_high": 398.95,
      "sell_fill_price": 387.93,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2191003995354638,
      "entry_oi_change_pct": -0.4598155096053485,
      "rs_sector_63d": 12.096769857677705,
      "atr14": 12.22499999999999,
      "gross_gain": 1099.33,
      "gross_loss": 0.0,
      "net_pnl": 486.78,
      "net_pnl_in_atr": 0.0559,
      "total_statutory_charges": 612.55
    },
    {
      "trade_id": 97,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-06",
      "shares": 192,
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
      "gross_gain": 4347.26,
      "gross_loss": 0.0,
      "net_pnl": 3737.07,
      "net_pnl_in_atr": 0.7672,
      "total_statutory_charges": 610.19
    },
    {
      "trade_id": 98,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-06",
      "shares": 141,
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
      "gross_gain": 6047.22,
      "gross_loss": 0.0,
      "net_pnl": 5434.95,
      "net_pnl_in_atr": 1.2754,
      "total_statutory_charges": 612.27
    },
    {
      "trade_id": 99,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-03",
      "exit_date": "2025-06-10",
      "shares": 624,
      "buy_raw_price": 436.0,
      "buy_fill_price": 436.44,
      "low_t0": 425.9,
      "highest_high": 467.7,
      "sell_fill_price": 464.45,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.1618871415352513,
      "entry_oi_change_pct": 0.10564375734670496,
      "rs_sector_63d": -5.670651329910186,
      "atr14": 9.492857142857149,
      "gross_gain": 17480.74,
      "gross_loss": 0.0,
      "net_pnl": 16857.37,
      "net_pnl_in_atr": 2.8458,
      "total_statutory_charges": 623.37
    },
    {
      "trade_id": 100,
      "symbol": "APOLLOHOSP",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-12",
      "exit_date": "2025-06-17",
      "shares": 40,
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
      "gross_gain": 5325.12,
      "gross_loss": 0.0,
      "net_pnl": 4702.74,
      "net_pnl_in_atr": 0.9988,
      "total_statutory_charges": 622.38
    },
    {
      "trade_id": 101,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-20",
      "exit_date": "2025-10-21",
      "shares": 46,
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
      "gross_gain": 1385.06,
      "gross_loss": 0.0,
      "net_pnl": 613.04,
      "net_pnl_in_atr": 0.0845,
      "total_statutory_charges": 772.02
    },
    {
      "trade_id": 102,
      "symbol": "IDEA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-31",
      "exit_date": "2025-11-04",
      "shares": 40472,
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
      "gross_gain": 38904.52,
      "gross_loss": 0.0,
      "net_pnl": 38078.19,
      "net_pnl_in_atr": 1.8474,
      "total_statutory_charges": 826.33
    },
    {
      "trade_id": 103,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-07",
      "exit_date": "2025-11-14",
      "shares": 467,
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
      "gross_gain": 6333.22,
      "gross_loss": 0.0,
      "net_pnl": 5507.47,
      "net_pnl_in_atr": 0.5739,
      "total_statutory_charges": 825.75
    },
    {
      "trade_id": 104,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-10",
      "exit_date": "2025-11-14",
      "shares": 53,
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
      "gross_loss": 7355.34,
      "net_pnl": -8157.74,
      "net_pnl_in_atr": -1.1657,
      "total_statutory_charges": 802.4
    },
    {
      "trade_id": 105,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-18",
      "exit_date": "2025-11-24",
      "shares": 53,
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
      "gross_gain": 22266.1,
      "gross_loss": 0.0,
      "net_pnl": 21437.13,
      "net_pnl_in_atr": 2.8391,
      "total_statutory_charges": 828.97
    },
    {
      "trade_id": 106,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-05",
      "exit_date": "2025-12-08",
      "shares": 395,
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
      "gross_gain": 6162.45,
      "gross_loss": 0.0,
      "net_pnl": 5322.26,
      "net_pnl_in_atr": 0.9721,
      "total_statutory_charges": 840.19
    },
    {
      "trade_id": 107,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-03",
      "exit_date": "2025-12-10",
      "shares": 1048,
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
      "gross_loss": 4788.31,
      "net_pnl": -5620.35,
      "net_pnl_in_atr": -0.6749,
      "total_statutory_charges": 832.04
    },
    {
      "trade_id": 108,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-15",
      "exit_date": "2025-12-22",
      "shares": 162,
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
      "gross_gain": 1615.95,
      "gross_loss": 0.0,
      "net_pnl": 945.74,
      "net_pnl_in_atr": 0.123,
      "total_statutory_charges": 670.21
    },
    {
      "trade_id": 109,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-01-07",
      "exit_date": "2026-01-12",
      "shares": 232,
      "buy_raw_price": 1620.8,
      "buy_fill_price": 1622.42,
      "low_t0": 1597.3,
      "highest_high": 1677.2,
      "sell_fill_price": 1657.54,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.32790942275547086,
      "entry_oi_change_pct": 1.4759175067536403,
      "rs_sector_63d": 3.5415226050431894,
      "atr14": 28.7571428571429,
      "gross_gain": 8147.65,
      "gross_loss": 0.0,
      "net_pnl": 7302.68,
      "net_pnl_in_atr": 1.0946,
      "total_statutory_charges": 844.97
    },
    {
      "trade_id": 110,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-01-13",
      "exit_date": "2026-01-20",
      "shares": 2514,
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
      "gross_gain": 15282.63,
      "gross_loss": 0.0,
      "net_pnl": 14422.33,
      "net_pnl_in_atr": 1.6694,
      "total_statutory_charges": 860.3
    },
    {
      "trade_id": 111,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-27",
      "exit_date": "2026-06-01",
      "shares": 270,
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
      "gross_loss": 12816.9,
      "net_pnl": -13488.37,
      "net_pnl_in_atr": -1.0773,
      "total_statutory_charges": 671.47
    },
    {
      "trade_id": 112,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-03",
      "exit_date": "2026-07-08",
      "shares": 208,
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
      "gross_gain": 1214.64,
      "gross_loss": 0.0,
      "net_pnl": 537.6,
      "net_pnl_in_atr": 0.0476,
      "total_statutory_charges": 677.04
    },
    {
      "trade_id": 113,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-09",
      "exit_date": "2026-07-13",
      "shares": 69,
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
      "gross_gain": 8224.11,
      "gross_loss": 0.0,
      "net_pnl": 7547.85,
      "net_pnl_in_atr": 1.1666,
      "total_statutory_charges": 676.26
    },
    {
      "trade_id": 114,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-29",
      "exit_date": "2026-08-03",
      "shares": 200,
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
      "gross_gain": 8238.96,
      "gross_loss": 0.0,
      "net_pnl": 7378.28,
      "net_pnl_in_atr": 1.1434,
      "total_statutory_charges": 860.68
    },
    {
      "trade_id": 115,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-13",
      "exit_date": "2026-08-13",
      "shares": 1219,
      "buy_raw_price": 316.65,
      "buy_fill_price": 316.97,
      "low_t0": 311.5,
      "highest_high": 316.97,
      "sell_fill_price": 310.49,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.25236593059857654,
      "entry_oi_change_pct": 0.8632004038364463,
      "rs_sector_63d": 13.323652747689252,
      "atr14": 6.1678571428571445,
      "gross_gain": 0.0,
      "gross_loss": 7895.04,
      "net_pnl": -8745.58,
      "net_pnl_in_atr": -1.1632,
      "total_statutory_charges": 850.54
    },
    {
      "trade_id": 116,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-20",
      "exit_date": "2026-08-27",
      "shares": 127,
      "buy_raw_price": 3000.0,
      "buy_fill_price": 3003.0,
      "low_t0": 2967.3,
      "highest_high": 3169.0,
      "sell_fill_price": 3121.88,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.2574992475670568,
      "entry_oi_change_pct": -3.988546539764478,
      "rs_sector_63d": 8.270945965923836,
      "atr14": 61.957142857142834,
      "gross_gain": 15097.76,
      "gross_loss": 0.0,
      "net_pnl": 14234.51,
      "net_pnl_in_atr": 1.809,
      "total_statutory_charges": 863.25
    },
    {
      "trade_id": 117,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-28",
      "exit_date": "2026-08-31",
      "shares": 389,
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
      "gross_loss": 6506.8,
      "net_pnl": -7362.86,
      "net_pnl_in_atr": -1.2018,
      "total_statutory_charges": 856.06
    },
    {
      "trade_id": 118,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-02",
      "exit_date": "2026-09-02",
      "shares": 49,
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
      "gross_loss": 5992.21,
      "net_pnl": -6842.82,
      "net_pnl_in_atr": -1.2193,
      "total_statutory_charges": 850.61
    },
    {
      "trade_id": 119,
      "symbol": "PNB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-01",
      "exit_date": "2026-09-04",
      "shares": 3367,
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
      "gross_gain": 7324.94,
      "gross_loss": 0.0,
      "net_pnl": 6459.76,
      "net_pnl_in_atr": 0.8595,
      "total_statutory_charges": 865.18
    },
    {
      "trade_id": 120,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-03",
      "exit_date": "2026-09-09",
      "shares": 365,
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
      "gross_loss": 7401.14,
      "net_pnl": -8251.84,
      "net_pnl_in_atr": -1.1749,
      "total_statutory_charges": 850.7
    },
    {
      "trade_id": 121,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-09",
      "exit_date": "2026-09-11",
      "shares": 387,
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
      "gross_loss": 8337.53,
      "net_pnl": -9184.68,
      "net_pnl_in_atr": -1.1541,
      "total_statutory_charges": 847.15
    },
    {
      "trade_id": 122,
      "symbol": "TITAN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-10",
      "exit_date": "2026-09-15",
      "shares": 76,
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
      "gross_loss": 6121.08,
      "net_pnl": -6960.19,
      "net_pnl_in_atr": -1.2112,
      "total_statutory_charges": 839.11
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
      "equity": 499735.67
    },
    {
      "date": "2022-01-10",
      "equity": 502979.72
    },
    {
      "date": "2022-01-11",
      "equity": 502698.08
    },
    {
      "date": "2022-01-12",
      "equity": 502698.08
    },
    {
      "date": "2022-01-13",
      "equity": 502698.08
    },
    {
      "date": "2022-01-14",
      "equity": 502698.08
    },
    {
      "date": "2022-01-17",
      "equity": 502698.08
    },
    {
      "date": "2022-01-18",
      "equity": 502698.08
    },
    {
      "date": "2022-01-19",
      "equity": 502698.08
    },
    {
      "date": "2022-01-20",
      "equity": 502698.08
    },
    {
      "date": "2022-01-21",
      "equity": 502698.08
    },
    {
      "date": "2022-01-24",
      "equity": 502698.08
    },
    {
      "date": "2022-01-25",
      "equity": 502698.08
    },
    {
      "date": "2022-01-27",
      "equity": 502698.08
    },
    {
      "date": "2022-01-28",
      "equity": 502698.08
    },
    {
      "date": "2022-01-31",
      "equity": 502698.08
    },
    {
      "date": "2022-02-01",
      "equity": 502698.08
    },
    {
      "date": "2022-02-02",
      "equity": 502698.08
    },
    {
      "date": "2022-02-03",
      "equity": 502698.08
    },
    {
      "date": "2022-02-04",
      "equity": 502698.08
    },
    {
      "date": "2022-02-07",
      "equity": 502698.08
    },
    {
      "date": "2022-02-08",
      "equity": 502698.08
    },
    {
      "date": "2022-02-09",
      "equity": 502698.08
    },
    {
      "date": "2022-02-10",
      "equity": 502698.08
    },
    {
      "date": "2022-02-11",
      "equity": 502698.08
    },
    {
      "date": "2022-02-14",
      "equity": 502698.08
    },
    {
      "date": "2022-02-15",
      "equity": 502698.08
    },
    {
      "date": "2022-02-16",
      "equity": 502698.08
    },
    {
      "date": "2022-02-17",
      "equity": 502698.08
    },
    {
      "date": "2022-02-18",
      "equity": 502698.08
    },
    {
      "date": "2022-02-21",
      "equity": 502698.08
    },
    {
      "date": "2022-02-22",
      "equity": 502698.08
    },
    {
      "date": "2022-02-23",
      "equity": 502698.08
    },
    {
      "date": "2022-02-24",
      "equity": 502698.08
    },
    {
      "date": "2022-02-25",
      "equity": 502698.08
    },
    {
      "date": "2022-02-28",
      "equity": 502698.08
    },
    {
      "date": "2022-03-02",
      "equity": 502698.08
    },
    {
      "date": "2022-03-03",
      "equity": 502698.08
    },
    {
      "date": "2022-03-04",
      "equity": 502698.08
    },
    {
      "date": "2022-03-07",
      "equity": 502698.08
    },
    {
      "date": "2022-03-08",
      "equity": 502698.08
    },
    {
      "date": "2022-03-09",
      "equity": 502698.08
    },
    {
      "date": "2022-03-10",
      "equity": 502698.08
    },
    {
      "date": "2022-03-11",
      "equity": 502698.08
    },
    {
      "date": "2022-03-14",
      "equity": 502698.08
    },
    {
      "date": "2022-03-15",
      "equity": 502698.08
    },
    {
      "date": "2022-03-16",
      "equity": 502698.08
    },
    {
      "date": "2022-03-17",
      "equity": 502698.08
    },
    {
      "date": "2022-03-21",
      "equity": 502698.08
    },
    {
      "date": "2022-03-22",
      "equity": 502698.08
    },
    {
      "date": "2022-03-23",
      "equity": 502698.08
    },
    {
      "date": "2022-03-24",
      "equity": 502698.08
    },
    {
      "date": "2022-03-25",
      "equity": 502698.08
    },
    {
      "date": "2022-03-28",
      "equity": 502698.08
    },
    {
      "date": "2022-03-29",
      "equity": 502698.08
    },
    {
      "date": "2022-03-30",
      "equity": 502698.08
    },
    {
      "date": "2022-03-31",
      "equity": 502698.08
    },
    {
      "date": "2022-04-01",
      "equity": 502698.08
    },
    {
      "date": "2022-04-04",
      "equity": 505669.15
    },
    {
      "date": "2022-04-05",
      "equity": 505539.8
    },
    {
      "date": "2022-04-06",
      "equity": 504425.4
    },
    {
      "date": "2022-04-07",
      "equity": 503131.9
    },
    {
      "date": "2022-04-08",
      "equity": 504524.9
    },
    {
      "date": "2022-04-11",
      "equity": 503080.99
    },
    {
      "date": "2022-04-12",
      "equity": 503080.99
    },
    {
      "date": "2022-04-13",
      "equity": 503080.99
    },
    {
      "date": "2022-04-18",
      "equity": 503080.99
    },
    {
      "date": "2022-04-19",
      "equity": 503080.99
    },
    {
      "date": "2022-04-20",
      "equity": 503080.99
    },
    {
      "date": "2022-04-21",
      "equity": 503080.99
    },
    {
      "date": "2022-04-22",
      "equity": 503080.99
    },
    {
      "date": "2022-04-25",
      "equity": 503080.99
    },
    {
      "date": "2022-04-26",
      "equity": 503080.99
    },
    {
      "date": "2022-04-27",
      "equity": 503080.99
    },
    {
      "date": "2022-04-28",
      "equity": 503080.99
    },
    {
      "date": "2022-04-29",
      "equity": 503080.99
    },
    {
      "date": "2022-05-02",
      "equity": 503080.99
    },
    {
      "date": "2022-05-04",
      "equity": 503080.99
    },
    {
      "date": "2022-05-05",
      "equity": 503080.99
    },
    {
      "date": "2022-05-06",
      "equity": 503080.99
    },
    {
      "date": "2022-05-09",
      "equity": 503080.99
    },
    {
      "date": "2022-05-10",
      "equity": 503080.99
    },
    {
      "date": "2022-05-11",
      "equity": 503080.99
    },
    {
      "date": "2022-05-12",
      "equity": 503080.99
    },
    {
      "date": "2022-05-13",
      "equity": 503080.99
    },
    {
      "date": "2022-05-16",
      "equity": 503080.99
    },
    {
      "date": "2022-05-17",
      "equity": 503080.99
    },
    {
      "date": "2022-05-18",
      "equity": 503080.99
    },
    {
      "date": "2022-05-19",
      "equity": 503080.99
    },
    {
      "date": "2022-05-20",
      "equity": 503080.99
    },
    {
      "date": "2022-05-23",
      "equity": 503080.99
    },
    {
      "date": "2022-05-24",
      "equity": 503080.99
    },
    {
      "date": "2022-05-25",
      "equity": 503080.99
    },
    {
      "date": "2022-05-26",
      "equity": 503080.99
    },
    {
      "date": "2022-05-27",
      "equity": 503080.99
    },
    {
      "date": "2022-05-30",
      "equity": 503080.99
    },
    {
      "date": "2022-05-31",
      "equity": 503080.99
    },
    {
      "date": "2022-06-01",
      "equity": 503080.99
    },
    {
      "date": "2022-06-02",
      "equity": 503080.99
    },
    {
      "date": "2022-06-03",
      "equity": 503080.99
    },
    {
      "date": "2022-06-06",
      "equity": 503080.99
    },
    {
      "date": "2022-06-07",
      "equity": 503080.99
    },
    {
      "date": "2022-06-08",
      "equity": 503080.99
    },
    {
      "date": "2022-06-09",
      "equity": 503080.99
    },
    {
      "date": "2022-06-10",
      "equity": 503080.99
    },
    {
      "date": "2022-06-13",
      "equity": 503080.99
    },
    {
      "date": "2022-06-14",
      "equity": 503080.99
    },
    {
      "date": "2022-06-15",
      "equity": 503080.99
    },
    {
      "date": "2022-06-16",
      "equity": 503080.99
    },
    {
      "date": "2022-06-17",
      "equity": 503080.99
    },
    {
      "date": "2022-06-20",
      "equity": 503080.99
    },
    {
      "date": "2022-06-21",
      "equity": 503080.99
    },
    {
      "date": "2022-06-22",
      "equity": 503080.99
    },
    {
      "date": "2022-06-23",
      "equity": 503080.99
    },
    {
      "date": "2022-06-24",
      "equity": 503080.99
    },
    {
      "date": "2022-06-27",
      "equity": 503080.99
    },
    {
      "date": "2022-06-28",
      "equity": 503080.99
    },
    {
      "date": "2022-06-29",
      "equity": 503080.99
    },
    {
      "date": "2022-06-30",
      "equity": 503080.99
    },
    {
      "date": "2022-07-01",
      "equity": 503080.99
    },
    {
      "date": "2022-07-04",
      "equity": 503080.99
    },
    {
      "date": "2022-07-05",
      "equity": 503080.99
    },
    {
      "date": "2022-07-06",
      "equity": 503080.99
    },
    {
      "date": "2022-07-07",
      "equity": 503080.99
    },
    {
      "date": "2022-07-08",
      "equity": 503080.99
    },
    {
      "date": "2022-07-11",
      "equity": 503080.99
    },
    {
      "date": "2022-07-12",
      "equity": 503080.99
    },
    {
      "date": "2022-07-13",
      "equity": 503080.99
    },
    {
      "date": "2022-07-14",
      "equity": 503080.99
    },
    {
      "date": "2022-07-15",
      "equity": 503080.99
    },
    {
      "date": "2022-07-18",
      "equity": 503080.99
    },
    {
      "date": "2022-07-19",
      "equity": 503080.99
    },
    {
      "date": "2022-07-20",
      "equity": 503080.99
    },
    {
      "date": "2022-07-21",
      "equity": 503080.99
    },
    {
      "date": "2022-07-22",
      "equity": 503080.99
    },
    {
      "date": "2022-07-25",
      "equity": 503080.99
    },
    {
      "date": "2022-07-26",
      "equity": 503080.99
    },
    {
      "date": "2022-07-27",
      "equity": 503080.99
    },
    {
      "date": "2022-07-28",
      "equity": 503080.99
    },
    {
      "date": "2022-07-29",
      "equity": 503080.99
    },
    {
      "date": "2022-08-01",
      "equity": 503080.99
    },
    {
      "date": "2022-08-02",
      "equity": 503080.99
    },
    {
      "date": "2022-08-03",
      "equity": 503080.99
    },
    {
      "date": "2022-08-04",
      "equity": 503080.99
    },
    {
      "date": "2022-08-05",
      "equity": 503080.99
    },
    {
      "date": "2022-08-08",
      "equity": 503080.99
    },
    {
      "date": "2022-08-10",
      "equity": 503080.99
    },
    {
      "date": "2022-08-11",
      "equity": 503080.99
    },
    {
      "date": "2022-08-12",
      "equity": 503080.99
    },
    {
      "date": "2022-08-16",
      "equity": 503080.99
    },
    {
      "date": "2022-08-17",
      "equity": 503080.99
    },
    {
      "date": "2022-08-18",
      "equity": 503080.99
    },
    {
      "date": "2022-08-19",
      "equity": 503080.99
    },
    {
      "date": "2022-08-22",
      "equity": 503080.99
    },
    {
      "date": "2022-08-23",
      "equity": 503080.99
    },
    {
      "date": "2022-08-24",
      "equity": 503080.99
    },
    {
      "date": "2022-08-25",
      "equity": 503080.99
    },
    {
      "date": "2022-08-26",
      "equity": 503080.99
    },
    {
      "date": "2022-08-29",
      "equity": 503080.99
    },
    {
      "date": "2022-08-30",
      "equity": 504302.99
    },
    {
      "date": "2022-09-01",
      "equity": 500790.17
    },
    {
      "date": "2022-09-02",
      "equity": 500790.17
    },
    {
      "date": "2022-09-05",
      "equity": 500790.17
    },
    {
      "date": "2022-09-06",
      "equity": 501366.3
    },
    {
      "date": "2022-09-07",
      "equity": 501993.05
    },
    {
      "date": "2022-09-08",
      "equity": 502093.7
    },
    {
      "date": "2022-09-09",
      "equity": 500219.3
    },
    {
      "date": "2022-09-12",
      "equity": 500559.65
    },
    {
      "date": "2022-09-13",
      "equity": 502020.19
    },
    {
      "date": "2022-09-14",
      "equity": 502020.19
    },
    {
      "date": "2022-09-15",
      "equity": 502020.19
    },
    {
      "date": "2022-09-16",
      "equity": 502020.19
    },
    {
      "date": "2022-09-19",
      "equity": 502020.19
    },
    {
      "date": "2022-09-20",
      "equity": 502020.19
    },
    {
      "date": "2022-09-21",
      "equity": 502020.19
    },
    {
      "date": "2022-09-22",
      "equity": 502020.19
    },
    {
      "date": "2022-09-23",
      "equity": 502020.19
    },
    {
      "date": "2022-09-26",
      "equity": 502020.19
    },
    {
      "date": "2022-09-27",
      "equity": 502020.19
    },
    {
      "date": "2022-09-28",
      "equity": 502020.19
    },
    {
      "date": "2022-09-29",
      "equity": 502020.19
    },
    {
      "date": "2022-09-30",
      "equity": 502020.19
    },
    {
      "date": "2022-10-03",
      "equity": 502020.19
    },
    {
      "date": "2022-10-04",
      "equity": 502020.19
    },
    {
      "date": "2022-10-06",
      "equity": 502020.19
    },
    {
      "date": "2022-10-07",
      "equity": 502020.19
    },
    {
      "date": "2022-10-10",
      "equity": 502020.19
    },
    {
      "date": "2022-10-11",
      "equity": 502020.19
    },
    {
      "date": "2022-10-12",
      "equity": 502020.19
    },
    {
      "date": "2022-10-13",
      "equity": 502020.19
    },
    {
      "date": "2022-10-14",
      "equity": 502020.19
    },
    {
      "date": "2022-10-17",
      "equity": 502020.19
    },
    {
      "date": "2022-10-18",
      "equity": 502020.19
    },
    {
      "date": "2022-10-19",
      "equity": 502020.19
    },
    {
      "date": "2022-10-20",
      "equity": 502020.19
    },
    {
      "date": "2022-10-21",
      "equity": 502020.19
    },
    {
      "date": "2022-10-24",
      "equity": 502020.19
    },
    {
      "date": "2022-10-25",
      "equity": 502020.19
    },
    {
      "date": "2022-10-27",
      "equity": 502020.19
    },
    {
      "date": "2022-10-28",
      "equity": 502020.19
    },
    {
      "date": "2022-10-31",
      "equity": 502020.19
    },
    {
      "date": "2022-11-01",
      "equity": 502020.19
    },
    {
      "date": "2022-11-02",
      "equity": 502020.19
    },
    {
      "date": "2022-11-03",
      "equity": 502020.19
    },
    {
      "date": "2022-11-04",
      "equity": 502020.19
    },
    {
      "date": "2022-11-07",
      "equity": 502020.19
    },
    {
      "date": "2022-11-09",
      "equity": 502020.19
    },
    {
      "date": "2022-11-10",
      "equity": 502020.19
    },
    {
      "date": "2022-11-11",
      "equity": 502020.19
    },
    {
      "date": "2022-11-14",
      "equity": 502020.19
    },
    {
      "date": "2022-11-15",
      "equity": 502020.19
    },
    {
      "date": "2022-11-16",
      "equity": 502020.19
    },
    {
      "date": "2022-11-17",
      "equity": 502020.19
    },
    {
      "date": "2022-11-18",
      "equity": 502020.19
    },
    {
      "date": "2022-11-21",
      "equity": 502020.19
    },
    {
      "date": "2022-11-22",
      "equity": 502020.19
    },
    {
      "date": "2022-11-23",
      "equity": 502020.19
    },
    {
      "date": "2022-11-24",
      "equity": 502020.19
    },
    {
      "date": "2022-11-25",
      "equity": 502020.19
    },
    {
      "date": "2022-11-28",
      "equity": 502020.19
    },
    {
      "date": "2022-11-29",
      "equity": 502020.19
    },
    {
      "date": "2022-11-30",
      "equity": 502020.19
    },
    {
      "date": "2022-12-01",
      "equity": 502020.19
    },
    {
      "date": "2022-12-02",
      "equity": 502020.19
    },
    {
      "date": "2022-12-05",
      "equity": 502020.19
    },
    {
      "date": "2022-12-06",
      "equity": 502020.19
    },
    {
      "date": "2022-12-07",
      "equity": 502020.19
    },
    {
      "date": "2022-12-08",
      "equity": 502020.19
    },
    {
      "date": "2022-12-09",
      "equity": 502020.19
    },
    {
      "date": "2022-12-12",
      "equity": 502020.19
    },
    {
      "date": "2022-12-13",
      "equity": 502020.19
    },
    {
      "date": "2022-12-14",
      "equity": 502020.19
    },
    {
      "date": "2022-12-15",
      "equity": 502020.19
    },
    {
      "date": "2022-12-16",
      "equity": 502020.19
    },
    {
      "date": "2022-12-19",
      "equity": 502020.19
    },
    {
      "date": "2022-12-20",
      "equity": 502020.19
    },
    {
      "date": "2022-12-21",
      "equity": 502020.19
    },
    {
      "date": "2022-12-22",
      "equity": 502020.19
    },
    {
      "date": "2022-12-23",
      "equity": 502020.19
    },
    {
      "date": "2022-12-26",
      "equity": 502020.19
    },
    {
      "date": "2022-12-27",
      "equity": 502020.19
    },
    {
      "date": "2022-12-28",
      "equity": 502020.19
    },
    {
      "date": "2022-12-29",
      "equity": 502020.19
    },
    {
      "date": "2022-12-30",
      "equity": 502020.19
    },
    {
      "date": "2023-01-02",
      "equity": 502020.19
    },
    {
      "date": "2023-01-03",
      "equity": 502020.19
    },
    {
      "date": "2023-01-04",
      "equity": 502020.19
    },
    {
      "date": "2023-01-05",
      "equity": 502020.19
    },
    {
      "date": "2023-01-06",
      "equity": 502020.19
    },
    {
      "date": "2023-01-09",
      "equity": 502020.19
    },
    {
      "date": "2023-01-10",
      "equity": 502020.19
    },
    {
      "date": "2023-01-11",
      "equity": 502020.19
    },
    {
      "date": "2023-01-12",
      "equity": 502020.19
    },
    {
      "date": "2023-01-13",
      "equity": 502020.19
    },
    {
      "date": "2023-01-16",
      "equity": 502020.19
    },
    {
      "date": "2023-01-17",
      "equity": 502020.19
    },
    {
      "date": "2023-01-18",
      "equity": 502020.19
    },
    {
      "date": "2023-01-19",
      "equity": 502020.19
    },
    {
      "date": "2023-01-20",
      "equity": 502020.19
    },
    {
      "date": "2023-01-23",
      "equity": 502020.19
    },
    {
      "date": "2023-01-24",
      "equity": 502020.19
    },
    {
      "date": "2023-01-25",
      "equity": 502020.19
    },
    {
      "date": "2023-01-27",
      "equity": 502020.19
    },
    {
      "date": "2023-01-30",
      "equity": 502020.19
    },
    {
      "date": "2023-01-31",
      "equity": 502020.19
    },
    {
      "date": "2023-02-01",
      "equity": 502020.19
    },
    {
      "date": "2023-02-02",
      "equity": 502020.19
    },
    {
      "date": "2023-02-03",
      "equity": 502020.19
    },
    {
      "date": "2023-02-06",
      "equity": 502020.19
    },
    {
      "date": "2023-02-07",
      "equity": 502020.19
    },
    {
      "date": "2023-02-08",
      "equity": 502020.19
    },
    {
      "date": "2023-02-09",
      "equity": 502020.19
    },
    {
      "date": "2023-02-10",
      "equity": 502020.19
    },
    {
      "date": "2023-02-13",
      "equity": 502020.19
    },
    {
      "date": "2023-02-14",
      "equity": 502020.19
    },
    {
      "date": "2023-02-15",
      "equity": 502020.19
    },
    {
      "date": "2023-02-16",
      "equity": 502020.19
    },
    {
      "date": "2023-02-17",
      "equity": 502020.19
    },
    {
      "date": "2023-02-20",
      "equity": 502020.19
    },
    {
      "date": "2023-02-21",
      "equity": 502020.19
    },
    {
      "date": "2023-02-22",
      "equity": 502020.19
    },
    {
      "date": "2023-02-23",
      "equity": 502020.19
    },
    {
      "date": "2023-02-24",
      "equity": 502020.19
    },
    {
      "date": "2023-02-27",
      "equity": 502020.19
    },
    {
      "date": "2023-02-28",
      "equity": 502020.19
    },
    {
      "date": "2023-03-01",
      "equity": 502020.19
    },
    {
      "date": "2023-03-02",
      "equity": 502020.19
    },
    {
      "date": "2023-03-03",
      "equity": 502020.19
    },
    {
      "date": "2023-03-06",
      "equity": 502020.19
    },
    {
      "date": "2023-03-08",
      "equity": 502020.19
    },
    {
      "date": "2023-03-09",
      "equity": 502020.19
    },
    {
      "date": "2023-03-10",
      "equity": 502020.19
    },
    {
      "date": "2023-03-13",
      "equity": 502020.19
    },
    {
      "date": "2023-03-14",
      "equity": 502020.19
    },
    {
      "date": "2023-03-15",
      "equity": 502020.19
    },
    {
      "date": "2023-03-16",
      "equity": 502020.19
    },
    {
      "date": "2023-03-17",
      "equity": 502020.19
    },
    {
      "date": "2023-03-20",
      "equity": 502020.19
    },
    {
      "date": "2023-03-21",
      "equity": 502020.19
    },
    {
      "date": "2023-03-22",
      "equity": 502020.19
    },
    {
      "date": "2023-03-23",
      "equity": 502020.19
    },
    {
      "date": "2023-03-24",
      "equity": 502020.19
    },
    {
      "date": "2023-03-27",
      "equity": 502020.19
    },
    {
      "date": "2023-03-28",
      "equity": 502020.19
    },
    {
      "date": "2023-03-29",
      "equity": 502020.19
    },
    {
      "date": "2023-03-31",
      "equity": 502020.19
    },
    {
      "date": "2023-04-03",
      "equity": 502020.19
    },
    {
      "date": "2023-04-05",
      "equity": 502020.19
    },
    {
      "date": "2023-04-06",
      "equity": 502020.19
    },
    {
      "date": "2023-04-10",
      "equity": 502020.19
    },
    {
      "date": "2023-04-11",
      "equity": 502020.19
    },
    {
      "date": "2023-04-12",
      "equity": 502020.19
    },
    {
      "date": "2023-04-13",
      "equity": 502020.19
    },
    {
      "date": "2023-04-17",
      "equity": 502020.19
    },
    {
      "date": "2023-04-18",
      "equity": 502020.19
    },
    {
      "date": "2023-04-19",
      "equity": 502020.19
    },
    {
      "date": "2023-04-20",
      "equity": 502020.19
    },
    {
      "date": "2023-04-21",
      "equity": 502020.19
    },
    {
      "date": "2023-04-24",
      "equity": 502020.19
    },
    {
      "date": "2023-04-25",
      "equity": 502020.19
    },
    {
      "date": "2023-04-26",
      "equity": 502020.19
    },
    {
      "date": "2023-04-27",
      "equity": 502020.19
    },
    {
      "date": "2023-04-28",
      "equity": 502020.19
    },
    {
      "date": "2023-05-02",
      "equity": 502020.19
    },
    {
      "date": "2023-05-03",
      "equity": 502020.19
    },
    {
      "date": "2023-05-04",
      "equity": 502020.19
    },
    {
      "date": "2023-05-05",
      "equity": 502020.19
    },
    {
      "date": "2023-05-08",
      "equity": 502020.19
    },
    {
      "date": "2023-05-09",
      "equity": 502020.19
    },
    {
      "date": "2023-05-10",
      "equity": 502020.19
    },
    {
      "date": "2023-05-11",
      "equity": 499985.59
    },
    {
      "date": "2023-05-12",
      "equity": 497505.94
    },
    {
      "date": "2023-05-15",
      "equity": 507608.04
    },
    {
      "date": "2023-05-16",
      "equity": 511795.29
    },
    {
      "date": "2023-05-17",
      "equity": 509355.61
    },
    {
      "date": "2023-05-18",
      "equity": 509355.61
    },
    {
      "date": "2023-05-19",
      "equity": 509355.61
    },
    {
      "date": "2023-05-22",
      "equity": 509355.61
    },
    {
      "date": "2023-05-23",
      "equity": 509355.61
    },
    {
      "date": "2023-05-24",
      "equity": 509355.61
    },
    {
      "date": "2023-05-25",
      "equity": 509355.61
    },
    {
      "date": "2023-05-26",
      "equity": 513222.97
    },
    {
      "date": "2023-05-29",
      "equity": 514407.37
    },
    {
      "date": "2023-05-30",
      "equity": 513211.08
    },
    {
      "date": "2023-05-31",
      "equity": 513211.08
    },
    {
      "date": "2023-06-01",
      "equity": 513050.16
    },
    {
      "date": "2023-06-02",
      "equity": 512670.57
    },
    {
      "date": "2023-06-05",
      "equity": 513032.22
    },
    {
      "date": "2023-06-06",
      "equity": 514301.92
    },
    {
      "date": "2023-06-07",
      "equity": 520095.37
    },
    {
      "date": "2023-06-08",
      "equity": 527160.29
    },
    {
      "date": "2023-06-09",
      "equity": 527458.19
    },
    {
      "date": "2023-06-12",
      "equity": 527458.19
    },
    {
      "date": "2023-06-13",
      "equity": 527458.19
    },
    {
      "date": "2023-06-14",
      "equity": 527458.19
    },
    {
      "date": "2023-06-15",
      "equity": 523837.52
    },
    {
      "date": "2023-06-16",
      "equity": 523837.52
    },
    {
      "date": "2023-06-19",
      "equity": 523837.52
    },
    {
      "date": "2023-06-20",
      "equity": 523837.52
    },
    {
      "date": "2023-06-21",
      "equity": 522283.22
    },
    {
      "date": "2023-06-22",
      "equity": 521451.62
    },
    {
      "date": "2023-06-23",
      "equity": 520037.42
    },
    {
      "date": "2023-06-26",
      "equity": 520037.42
    },
    {
      "date": "2023-06-27",
      "equity": 520037.42
    },
    {
      "date": "2023-06-28",
      "equity": 520037.42
    },
    {
      "date": "2023-06-30",
      "equity": 520037.42
    },
    {
      "date": "2023-07-03",
      "equity": 520037.42
    },
    {
      "date": "2023-07-04",
      "equity": 520037.42
    },
    {
      "date": "2023-07-05",
      "equity": 520037.42
    },
    {
      "date": "2023-07-06",
      "equity": 520037.42
    },
    {
      "date": "2023-07-07",
      "equity": 518554.19
    },
    {
      "date": "2023-07-10",
      "equity": 518284.69
    },
    {
      "date": "2023-07-11",
      "equity": 525529.34
    },
    {
      "date": "2023-07-12",
      "equity": 523076.89
    },
    {
      "date": "2023-07-13",
      "equity": 518581.57
    },
    {
      "date": "2023-07-14",
      "equity": 520739.02
    },
    {
      "date": "2023-07-17",
      "equity": 518719.28
    },
    {
      "date": "2023-07-18",
      "equity": 519759.03
    },
    {
      "date": "2023-07-19",
      "equity": 524703.43
    },
    {
      "date": "2023-07-20",
      "equity": 525998.23
    },
    {
      "date": "2023-07-21",
      "equity": 525998.23
    },
    {
      "date": "2023-07-24",
      "equity": 525998.23
    },
    {
      "date": "2023-07-25",
      "equity": 525998.23
    },
    {
      "date": "2023-07-26",
      "equity": 523094.29
    },
    {
      "date": "2023-07-27",
      "equity": 521220.04
    },
    {
      "date": "2023-07-28",
      "equity": 519430.14
    },
    {
      "date": "2023-07-31",
      "equity": 524525.1
    },
    {
      "date": "2023-08-01",
      "equity": 525229.7
    },
    {
      "date": "2023-08-02",
      "equity": 524800.7
    },
    {
      "date": "2023-08-03",
      "equity": 523736.87
    },
    {
      "date": "2023-08-04",
      "equity": 523736.87
    },
    {
      "date": "2023-08-07",
      "equity": 523736.87
    },
    {
      "date": "2023-08-08",
      "equity": 523736.87
    },
    {
      "date": "2023-08-09",
      "equity": 523736.87
    },
    {
      "date": "2023-08-10",
      "equity": 523736.87
    },
    {
      "date": "2023-08-11",
      "equity": 523736.87
    },
    {
      "date": "2023-08-14",
      "equity": 523736.87
    },
    {
      "date": "2023-08-16",
      "equity": 523104.77
    },
    {
      "date": "2023-08-17",
      "equity": 526080.37
    },
    {
      "date": "2023-08-18",
      "equity": 540767.31
    },
    {
      "date": "2023-08-21",
      "equity": 540767.31
    },
    {
      "date": "2023-08-22",
      "equity": 540767.31
    },
    {
      "date": "2023-08-23",
      "equity": 540767.31
    },
    {
      "date": "2023-08-24",
      "equity": 540767.31
    },
    {
      "date": "2023-08-25",
      "equity": 540767.31
    },
    {
      "date": "2023-08-28",
      "equity": 540767.31
    },
    {
      "date": "2023-08-29",
      "equity": 540767.31
    },
    {
      "date": "2023-08-30",
      "equity": 540767.31
    },
    {
      "date": "2023-08-31",
      "equity": 540767.31
    },
    {
      "date": "2023-09-01",
      "equity": 539957.64
    },
    {
      "date": "2023-09-04",
      "equity": 537956.93
    },
    {
      "date": "2023-09-05",
      "equity": 543544.83
    },
    {
      "date": "2023-09-06",
      "equity": 546172.58
    },
    {
      "date": "2023-09-07",
      "equity": 545678.22
    },
    {
      "date": "2023-09-08",
      "equity": 549770.32
    },
    {
      "date": "2023-09-11",
      "equity": 564593.37
    },
    {
      "date": "2023-09-12",
      "equity": 564593.37
    },
    {
      "date": "2023-09-13",
      "equity": 564593.37
    },
    {
      "date": "2023-09-14",
      "equity": 568865.22
    },
    {
      "date": "2023-09-15",
      "equity": 568813.47
    },
    {
      "date": "2023-09-18",
      "equity": 567393.72
    },
    {
      "date": "2023-09-20",
      "equity": 574249.47
    },
    {
      "date": "2023-09-21",
      "equity": 571349.59
    },
    {
      "date": "2023-09-22",
      "equity": 571349.59
    },
    {
      "date": "2023-09-25",
      "equity": 571349.59
    },
    {
      "date": "2023-09-26",
      "equity": 571349.59
    },
    {
      "date": "2023-09-27",
      "equity": 573946.94
    },
    {
      "date": "2023-09-28",
      "equity": 571759.6
    },
    {
      "date": "2023-09-29",
      "equity": 571759.6
    },
    {
      "date": "2023-10-03",
      "equity": 571759.6
    },
    {
      "date": "2023-10-04",
      "equity": 571759.6
    },
    {
      "date": "2023-10-05",
      "equity": 567902.05
    },
    {
      "date": "2023-10-06",
      "equity": 567902.05
    },
    {
      "date": "2023-10-09",
      "equity": 567902.05
    },
    {
      "date": "2023-10-10",
      "equity": 567902.05
    },
    {
      "date": "2023-10-11",
      "equity": 567902.05
    },
    {
      "date": "2023-10-12",
      "equity": 567902.05
    },
    {
      "date": "2023-10-13",
      "equity": 567902.05
    },
    {
      "date": "2023-10-16",
      "equity": 567902.05
    },
    {
      "date": "2023-10-17",
      "equity": 567902.05
    },
    {
      "date": "2023-10-18",
      "equity": 567902.05
    },
    {
      "date": "2023-10-19",
      "equity": 570884.45
    },
    {
      "date": "2023-10-20",
      "equity": 572751.65
    },
    {
      "date": "2023-10-23",
      "equity": 568227.95
    },
    {
      "date": "2023-10-25",
      "equity": 568227.95
    },
    {
      "date": "2023-10-26",
      "equity": 568683.38
    },
    {
      "date": "2023-10-27",
      "equity": 581170.95
    },
    {
      "date": "2023-10-30",
      "equity": 575919.02
    },
    {
      "date": "2023-10-31",
      "equity": 577595.27
    },
    {
      "date": "2023-11-01",
      "equity": 575637.37
    },
    {
      "date": "2023-11-02",
      "equity": 575637.37
    },
    {
      "date": "2023-11-03",
      "equity": 575637.37
    },
    {
      "date": "2023-11-06",
      "equity": 575637.37
    },
    {
      "date": "2023-11-07",
      "equity": 575637.37
    },
    {
      "date": "2023-11-08",
      "equity": 575637.37
    },
    {
      "date": "2023-11-09",
      "equity": 575637.37
    },
    {
      "date": "2023-11-10",
      "equity": 575637.37
    },
    {
      "date": "2023-11-13",
      "equity": 575637.37
    },
    {
      "date": "2023-11-15",
      "equity": 575637.37
    },
    {
      "date": "2023-11-16",
      "equity": 575637.37
    },
    {
      "date": "2023-11-17",
      "equity": 575637.37
    },
    {
      "date": "2023-11-20",
      "equity": 575637.37
    },
    {
      "date": "2023-11-21",
      "equity": 575637.37
    },
    {
      "date": "2023-11-22",
      "equity": 575637.37
    },
    {
      "date": "2023-11-23",
      "equity": 575637.37
    },
    {
      "date": "2023-11-24",
      "equity": 575637.37
    },
    {
      "date": "2023-11-28",
      "equity": 575637.37
    },
    {
      "date": "2023-11-29",
      "equity": 575637.37
    },
    {
      "date": "2023-11-30",
      "equity": 575637.37
    },
    {
      "date": "2023-12-01",
      "equity": 575637.37
    },
    {
      "date": "2023-12-04",
      "equity": 575637.37
    },
    {
      "date": "2023-12-05",
      "equity": 575637.37
    },
    {
      "date": "2023-12-06",
      "equity": 575637.37
    },
    {
      "date": "2023-12-07",
      "equity": 575637.37
    },
    {
      "date": "2023-12-08",
      "equity": 575637.37
    },
    {
      "date": "2023-12-11",
      "equity": 575637.37
    },
    {
      "date": "2023-12-12",
      "equity": 575637.37
    },
    {
      "date": "2023-12-13",
      "equity": 575637.37
    },
    {
      "date": "2023-12-14",
      "equity": 588431.01
    },
    {
      "date": "2023-12-15",
      "equity": 586305.56
    },
    {
      "date": "2023-12-18",
      "equity": 586305.56
    },
    {
      "date": "2023-12-19",
      "equity": 586305.56
    },
    {
      "date": "2023-12-20",
      "equity": 586305.56
    },
    {
      "date": "2023-12-21",
      "equity": 586305.56
    },
    {
      "date": "2023-12-22",
      "equity": 588796.84
    },
    {
      "date": "2023-12-26",
      "equity": 590212.74
    },
    {
      "date": "2023-12-27",
      "equity": 594509.89
    },
    {
      "date": "2023-12-28",
      "equity": 599508.64
    },
    {
      "date": "2023-12-29",
      "equity": 597825.24
    },
    {
      "date": "2024-01-01",
      "equity": 596799.32
    },
    {
      "date": "2024-01-02",
      "equity": 596799.32
    },
    {
      "date": "2024-01-03",
      "equity": 596799.32
    },
    {
      "date": "2024-01-04",
      "equity": 596799.32
    },
    {
      "date": "2024-01-05",
      "equity": 595590.42
    },
    {
      "date": "2024-01-08",
      "equity": 592610.52
    },
    {
      "date": "2024-01-09",
      "equity": 593642.32
    },
    {
      "date": "2024-01-10",
      "equity": 592831.54
    },
    {
      "date": "2024-01-11",
      "equity": 593654.99
    },
    {
      "date": "2024-01-12",
      "equity": 599013.8
    },
    {
      "date": "2024-01-15",
      "equity": 599013.8
    },
    {
      "date": "2024-01-16",
      "equity": 599013.8
    },
    {
      "date": "2024-01-17",
      "equity": 599013.8
    },
    {
      "date": "2024-01-18",
      "equity": 599013.8
    },
    {
      "date": "2024-01-19",
      "equity": 607419.62
    },
    {
      "date": "2024-01-23",
      "equity": 602252.93
    },
    {
      "date": "2024-01-24",
      "equity": 599602.28
    },
    {
      "date": "2024-01-25",
      "equity": 592236.53
    },
    {
      "date": "2024-01-29",
      "equity": 595750.13
    },
    {
      "date": "2024-01-30",
      "equity": 592226.93
    },
    {
      "date": "2024-01-31",
      "equity": 597833.33
    },
    {
      "date": "2024-02-01",
      "equity": 599284.55
    },
    {
      "date": "2024-02-02",
      "equity": 600966.05
    },
    {
      "date": "2024-02-05",
      "equity": 598493.64
    },
    {
      "date": "2024-02-06",
      "equity": 598493.64
    },
    {
      "date": "2024-02-07",
      "equity": 597316.49
    },
    {
      "date": "2024-02-08",
      "equity": 606900.74
    },
    {
      "date": "2024-02-09",
      "equity": 605400.34
    },
    {
      "date": "2024-02-12",
      "equity": 605400.34
    },
    {
      "date": "2024-02-13",
      "equity": 605484.58
    },
    {
      "date": "2024-02-14",
      "equity": 612083.38
    },
    {
      "date": "2024-02-15",
      "equity": 611852.38
    },
    {
      "date": "2024-02-16",
      "equity": 613071.38
    },
    {
      "date": "2024-02-19",
      "equity": 611597.98
    },
    {
      "date": "2024-02-20",
      "equity": 610128.56
    },
    {
      "date": "2024-02-21",
      "equity": 609917.56
    },
    {
      "date": "2024-02-22",
      "equity": 607812.71
    },
    {
      "date": "2024-02-23",
      "equity": 607812.71
    },
    {
      "date": "2024-02-26",
      "equity": 606198.79
    },
    {
      "date": "2024-02-27",
      "equity": 609269.99
    },
    {
      "date": "2024-02-28",
      "equity": 609427.83
    },
    {
      "date": "2024-02-29",
      "equity": 607443.01
    },
    {
      "date": "2024-03-01",
      "equity": 607292.77
    },
    {
      "date": "2024-03-04",
      "equity": 606442.82
    },
    {
      "date": "2024-03-05",
      "equity": 612290.12
    },
    {
      "date": "2024-03-06",
      "equity": 616970.99
    },
    {
      "date": "2024-03-07",
      "equity": 618338.15
    },
    {
      "date": "2024-03-11",
      "equity": 630130.43
    },
    {
      "date": "2024-03-12",
      "equity": 629755.28
    },
    {
      "date": "2024-03-13",
      "equity": 629496.77
    },
    {
      "date": "2024-03-14",
      "equity": 633533.39
    },
    {
      "date": "2024-03-15",
      "equity": 631781.61
    },
    {
      "date": "2024-03-18",
      "equity": 640464.57
    },
    {
      "date": "2024-03-19",
      "equity": 631587.5
    },
    {
      "date": "2024-03-20",
      "equity": 635869.37
    },
    {
      "date": "2024-03-21",
      "equity": 637508.96
    },
    {
      "date": "2024-03-22",
      "equity": 638190.56
    },
    {
      "date": "2024-03-26",
      "equity": 636301.96
    },
    {
      "date": "2024-03-27",
      "equity": 634022.28
    },
    {
      "date": "2024-03-28",
      "equity": 634022.28
    },
    {
      "date": "2024-04-01",
      "equity": 634022.28
    },
    {
      "date": "2024-04-02",
      "equity": 634022.28
    },
    {
      "date": "2024-04-03",
      "equity": 634022.28
    },
    {
      "date": "2024-04-04",
      "equity": 636583.28
    },
    {
      "date": "2024-04-05",
      "equity": 634748.4
    },
    {
      "date": "2024-04-08",
      "equity": 637938.6
    },
    {
      "date": "2024-04-09",
      "equity": 633028.2
    },
    {
      "date": "2024-04-10",
      "equity": 637881.18
    },
    {
      "date": "2024-04-12",
      "equity": 638908.86
    },
    {
      "date": "2024-04-15",
      "equity": 638908.86
    },
    {
      "date": "2024-04-16",
      "equity": 638908.86
    },
    {
      "date": "2024-04-18",
      "equity": 638908.86
    },
    {
      "date": "2024-04-19",
      "equity": 638908.86
    },
    {
      "date": "2024-04-22",
      "equity": 646708.98
    },
    {
      "date": "2024-04-23",
      "equity": 643709.58
    },
    {
      "date": "2024-04-24",
      "equity": 642185.28
    },
    {
      "date": "2024-04-25",
      "equity": 652727.28
    },
    {
      "date": "2024-04-26",
      "equity": 655098.18
    },
    {
      "date": "2024-04-29",
      "equity": 656844.94
    },
    {
      "date": "2024-04-30",
      "equity": 656844.94
    },
    {
      "date": "2024-05-02",
      "equity": 656844.94
    },
    {
      "date": "2024-05-03",
      "equity": 656844.94
    },
    {
      "date": "2024-05-06",
      "equity": 656844.94
    },
    {
      "date": "2024-05-07",
      "equity": 656844.94
    },
    {
      "date": "2024-05-08",
      "equity": 659767.3
    },
    {
      "date": "2024-05-09",
      "equity": 658950.4
    },
    {
      "date": "2024-05-10",
      "equity": 662538.25
    },
    {
      "date": "2024-05-13",
      "equity": 662503.6
    },
    {
      "date": "2024-05-14",
      "equity": 670182.39
    },
    {
      "date": "2024-05-15",
      "equity": 670151.57
    },
    {
      "date": "2024-05-16",
      "equity": 682114.23
    },
    {
      "date": "2024-05-17",
      "equity": 703677.27
    },
    {
      "date": "2024-05-21",
      "equity": 700609.37
    },
    {
      "date": "2024-05-22",
      "equity": 701886.47
    },
    {
      "date": "2024-05-23",
      "equity": 715311.22
    },
    {
      "date": "2024-05-24",
      "equity": 716103.07
    },
    {
      "date": "2024-05-27",
      "equity": 710634.25
    },
    {
      "date": "2024-05-28",
      "equity": 704140.69
    },
    {
      "date": "2024-05-29",
      "equity": 706329.94
    },
    {
      "date": "2024-05-30",
      "equity": 702889.69
    },
    {
      "date": "2024-05-31",
      "equity": 695258.43
    },
    {
      "date": "2024-06-03",
      "equity": 695258.43
    },
    {
      "date": "2024-06-04",
      "equity": 695258.43
    },
    {
      "date": "2024-06-05",
      "equity": 720321.23
    },
    {
      "date": "2024-06-06",
      "equity": 732748.48
    },
    {
      "date": "2024-06-07",
      "equity": 749190.3
    },
    {
      "date": "2024-06-10",
      "equity": 746601.14
    },
    {
      "date": "2024-06-11",
      "equity": 756304.94
    },
    {
      "date": "2024-06-12",
      "equity": 760077.44
    },
    {
      "date": "2024-06-13",
      "equity": 778149.58
    },
    {
      "date": "2024-06-14",
      "equity": 778621.76
    },
    {
      "date": "2024-06-18",
      "equity": 778621.76
    },
    {
      "date": "2024-06-19",
      "equity": 778621.76
    },
    {
      "date": "2024-06-20",
      "equity": 778732.43
    },
    {
      "date": "2024-06-21",
      "equity": 778811.48
    },
    {
      "date": "2024-06-24",
      "equity": 780603.28
    },
    {
      "date": "2024-06-25",
      "equity": 782895.73
    },
    {
      "date": "2024-06-26",
      "equity": 789167.03
    },
    {
      "date": "2024-06-27",
      "equity": 793680.38
    },
    {
      "date": "2024-06-28",
      "equity": 798013.88
    },
    {
      "date": "2024-07-01",
      "equity": 801928.08
    },
    {
      "date": "2024-07-02",
      "equity": 794399.45
    },
    {
      "date": "2024-07-03",
      "equity": 794399.45
    },
    {
      "date": "2024-07-04",
      "equity": 794399.45
    },
    {
      "date": "2024-07-05",
      "equity": 794399.45
    },
    {
      "date": "2024-07-08",
      "equity": 794399.45
    },
    {
      "date": "2024-07-09",
      "equity": 794399.45
    },
    {
      "date": "2024-07-10",
      "equity": 793319.89
    },
    {
      "date": "2024-07-11",
      "equity": 792492.49
    },
    {
      "date": "2024-07-12",
      "equity": 792650.09
    },
    {
      "date": "2024-07-15",
      "equity": 792531.89
    },
    {
      "date": "2024-07-16",
      "equity": 792068.94
    },
    {
      "date": "2024-07-18",
      "equity": 790066.04
    },
    {
      "date": "2024-07-19",
      "equity": 781680.24
    },
    {
      "date": "2024-07-22",
      "equity": 781840.62
    },
    {
      "date": "2024-07-23",
      "equity": 758553.36
    },
    {
      "date": "2024-07-24",
      "equity": 764104.7
    },
    {
      "date": "2024-07-25",
      "equity": 767016.0
    },
    {
      "date": "2024-07-26",
      "equity": 785448.4
    },
    {
      "date": "2024-07-29",
      "equity": 791851.9
    },
    {
      "date": "2024-07-30",
      "equity": 793037.01
    },
    {
      "date": "2024-07-31",
      "equity": 791901.08
    },
    {
      "date": "2024-08-01",
      "equity": 791901.08
    },
    {
      "date": "2024-08-02",
      "equity": 790680.48
    },
    {
      "date": "2024-08-05",
      "equity": 786331.43
    },
    {
      "date": "2024-08-06",
      "equity": 778188.01
    },
    {
      "date": "2024-08-07",
      "equity": 795900.01
    },
    {
      "date": "2024-08-08",
      "equity": 799701.66
    },
    {
      "date": "2024-08-09",
      "equity": 820995.61
    },
    {
      "date": "2024-08-12",
      "equity": 823869.86
    },
    {
      "date": "2024-08-13",
      "equity": 823241.25
    },
    {
      "date": "2024-08-14",
      "equity": 825401.25
    },
    {
      "date": "2024-08-16",
      "equity": 826684.71
    },
    {
      "date": "2024-08-19",
      "equity": 826684.71
    },
    {
      "date": "2024-08-20",
      "equity": 826684.71
    },
    {
      "date": "2024-08-21",
      "equity": 826684.71
    },
    {
      "date": "2024-08-22",
      "equity": 828719.47
    },
    {
      "date": "2024-08-23",
      "equity": 832432.27
    },
    {
      "date": "2024-08-26",
      "equity": 833669.87
    },
    {
      "date": "2024-08-27",
      "equity": 835344.27
    },
    {
      "date": "2024-08-28",
      "equity": 841459.47
    },
    {
      "date": "2024-08-29",
      "equity": 839167.53
    },
    {
      "date": "2024-08-30",
      "equity": 839167.53
    },
    {
      "date": "2024-09-02",
      "equity": 839167.53
    },
    {
      "date": "2024-09-03",
      "equity": 839167.53
    },
    {
      "date": "2024-09-04",
      "equity": 839167.53
    },
    {
      "date": "2024-09-05",
      "equity": 846359.43
    },
    {
      "date": "2024-09-06",
      "equity": 843853.94
    },
    {
      "date": "2024-09-09",
      "equity": 846062.24
    },
    {
      "date": "2024-09-10",
      "equity": 847255.64
    },
    {
      "date": "2024-09-11",
      "equity": 851214.11
    },
    {
      "date": "2024-09-12",
      "equity": 861769.76
    },
    {
      "date": "2024-09-13",
      "equity": 862074.27
    },
    {
      "date": "2024-09-16",
      "equity": 860572.62
    },
    {
      "date": "2024-09-17",
      "equity": 859449.88
    },
    {
      "date": "2024-09-18",
      "equity": 859449.88
    },
    {
      "date": "2024-09-19",
      "equity": 859449.88
    },
    {
      "date": "2024-09-20",
      "equity": 859449.88
    },
    {
      "date": "2024-09-23",
      "equity": 852740.88
    },
    {
      "date": "2024-09-24",
      "equity": 863641.78
    },
    {
      "date": "2024-09-25",
      "equity": 857630.48
    },
    {
      "date": "2024-09-26",
      "equity": 858814.93
    },
    {
      "date": "2024-09-27",
      "equity": 864143.48
    },
    {
      "date": "2024-09-30",
      "equity": 861118.04
    },
    {
      "date": "2024-10-01",
      "equity": 861118.04
    },
    {
      "date": "2024-10-03",
      "equity": 861118.04
    },
    {
      "date": "2024-10-04",
      "equity": 860147.21
    },
    {
      "date": "2024-10-07",
      "equity": 856095.07
    },
    {
      "date": "2024-10-08",
      "equity": 862352.22
    },
    {
      "date": "2024-10-09",
      "equity": 863217.52
    },
    {
      "date": "2024-10-10",
      "equity": 861532.21
    },
    {
      "date": "2024-10-11",
      "equity": 862566.06
    },
    {
      "date": "2024-10-14",
      "equity": 862201.54
    },
    {
      "date": "2024-10-15",
      "equity": 862201.54
    },
    {
      "date": "2024-10-16",
      "equity": 862201.54
    },
    {
      "date": "2024-10-17",
      "equity": 862201.54
    },
    {
      "date": "2024-10-18",
      "equity": 862201.54
    },
    {
      "date": "2024-10-21",
      "equity": 862201.54
    },
    {
      "date": "2024-10-22",
      "equity": 862201.54
    },
    {
      "date": "2024-10-23",
      "equity": 862201.54
    },
    {
      "date": "2024-10-24",
      "equity": 862201.54
    },
    {
      "date": "2024-10-25",
      "equity": 863758.34
    },
    {
      "date": "2024-10-28",
      "equity": 872135.94
    },
    {
      "date": "2024-10-29",
      "equity": 878342.45
    },
    {
      "date": "2024-10-30",
      "equity": 879028.45
    },
    {
      "date": "2024-10-31",
      "equity": 875397.2
    },
    {
      "date": "2024-11-01",
      "equity": 876070.95
    },
    {
      "date": "2024-11-04",
      "equity": 871418.75
    },
    {
      "date": "2024-11-05",
      "equity": 871418.75
    },
    {
      "date": "2024-11-06",
      "equity": 871418.75
    },
    {
      "date": "2024-11-07",
      "equity": 871418.75
    },
    {
      "date": "2024-11-08",
      "equity": 871418.75
    },
    {
      "date": "2024-11-11",
      "equity": 871418.75
    },
    {
      "date": "2024-11-12",
      "equity": 871418.75
    },
    {
      "date": "2024-11-13",
      "equity": 871418.75
    },
    {
      "date": "2024-11-14",
      "equity": 871418.75
    },
    {
      "date": "2024-11-18",
      "equity": 871418.75
    },
    {
      "date": "2024-11-19",
      "equity": 871418.75
    },
    {
      "date": "2024-11-21",
      "equity": 871418.75
    },
    {
      "date": "2024-11-22",
      "equity": 871418.75
    },
    {
      "date": "2024-11-25",
      "equity": 871418.75
    },
    {
      "date": "2024-11-26",
      "equity": 871418.75
    },
    {
      "date": "2024-11-27",
      "equity": 871418.75
    },
    {
      "date": "2024-11-28",
      "equity": 871418.75
    },
    {
      "date": "2024-11-29",
      "equity": 871418.75
    },
    {
      "date": "2024-12-02",
      "equity": 871418.75
    },
    {
      "date": "2024-12-03",
      "equity": 871418.75
    },
    {
      "date": "2024-12-04",
      "equity": 871418.75
    },
    {
      "date": "2024-12-05",
      "equity": 871418.75
    },
    {
      "date": "2024-12-06",
      "equity": 871418.75
    },
    {
      "date": "2024-12-09",
      "equity": 871418.75
    },
    {
      "date": "2024-12-10",
      "equity": 871418.75
    },
    {
      "date": "2024-12-11",
      "equity": 871418.75
    },
    {
      "date": "2024-12-12",
      "equity": 871418.75
    },
    {
      "date": "2024-12-13",
      "equity": 871418.75
    },
    {
      "date": "2024-12-16",
      "equity": 871418.75
    },
    {
      "date": "2024-12-17",
      "equity": 871418.75
    },
    {
      "date": "2024-12-18",
      "equity": 871418.75
    },
    {
      "date": "2024-12-19",
      "equity": 871418.75
    },
    {
      "date": "2024-12-20",
      "equity": 865370.03
    },
    {
      "date": "2024-12-23",
      "equity": 865370.03
    },
    {
      "date": "2024-12-24",
      "equity": 865370.03
    },
    {
      "date": "2024-12-26",
      "equity": 865370.03
    },
    {
      "date": "2024-12-27",
      "equity": 865370.03
    },
    {
      "date": "2024-12-30",
      "equity": 865370.03
    },
    {
      "date": "2024-12-31",
      "equity": 865370.03
    },
    {
      "date": "2025-01-01",
      "equity": 865370.03
    },
    {
      "date": "2025-01-02",
      "equity": 865370.03
    },
    {
      "date": "2025-01-03",
      "equity": 865370.03
    },
    {
      "date": "2025-01-06",
      "equity": 865370.03
    },
    {
      "date": "2025-01-07",
      "equity": 865370.03
    },
    {
      "date": "2025-01-08",
      "equity": 858301.1
    },
    {
      "date": "2025-01-09",
      "equity": 858301.1
    },
    {
      "date": "2025-01-10",
      "equity": 858301.1
    },
    {
      "date": "2025-01-13",
      "equity": 858301.1
    },
    {
      "date": "2025-01-14",
      "equity": 858301.1
    },
    {
      "date": "2025-01-15",
      "equity": 858301.1
    },
    {
      "date": "2025-01-16",
      "equity": 858301.1
    },
    {
      "date": "2025-01-17",
      "equity": 858301.1
    },
    {
      "date": "2025-01-20",
      "equity": 858301.1
    },
    {
      "date": "2025-01-21",
      "equity": 858301.1
    },
    {
      "date": "2025-01-22",
      "equity": 858301.1
    },
    {
      "date": "2025-01-23",
      "equity": 858301.1
    },
    {
      "date": "2025-01-24",
      "equity": 858301.1
    },
    {
      "date": "2025-01-27",
      "equity": 858301.1
    },
    {
      "date": "2025-01-28",
      "equity": 858301.1
    },
    {
      "date": "2025-01-29",
      "equity": 858301.1
    },
    {
      "date": "2025-01-30",
      "equity": 858301.1
    },
    {
      "date": "2025-01-31",
      "equity": 858301.1
    },
    {
      "date": "2025-02-03",
      "equity": 858301.1
    },
    {
      "date": "2025-02-04",
      "equity": 858301.1
    },
    {
      "date": "2025-02-05",
      "equity": 858301.1
    },
    {
      "date": "2025-02-06",
      "equity": 858301.1
    },
    {
      "date": "2025-02-07",
      "equity": 858301.1
    },
    {
      "date": "2025-02-10",
      "equity": 858301.1
    },
    {
      "date": "2025-02-11",
      "equity": 858301.1
    },
    {
      "date": "2025-02-12",
      "equity": 858301.1
    },
    {
      "date": "2025-02-13",
      "equity": 858301.1
    },
    {
      "date": "2025-02-14",
      "equity": 858301.1
    },
    {
      "date": "2025-02-17",
      "equity": 858301.1
    },
    {
      "date": "2025-02-18",
      "equity": 858301.1
    },
    {
      "date": "2025-02-19",
      "equity": 858301.1
    },
    {
      "date": "2025-02-20",
      "equity": 858301.1
    },
    {
      "date": "2025-02-21",
      "equity": 858301.1
    },
    {
      "date": "2025-02-24",
      "equity": 858301.1
    },
    {
      "date": "2025-02-25",
      "equity": 858301.1
    },
    {
      "date": "2025-02-27",
      "equity": 858301.1
    },
    {
      "date": "2025-02-28",
      "equity": 858301.1
    },
    {
      "date": "2025-03-03",
      "equity": 858301.1
    },
    {
      "date": "2025-03-04",
      "equity": 858301.1
    },
    {
      "date": "2025-03-05",
      "equity": 858301.1
    },
    {
      "date": "2025-03-06",
      "equity": 858301.1
    },
    {
      "date": "2025-03-07",
      "equity": 858301.1
    },
    {
      "date": "2025-03-10",
      "equity": 858301.1
    },
    {
      "date": "2025-03-11",
      "equity": 858301.1
    },
    {
      "date": "2025-03-12",
      "equity": 858301.1
    },
    {
      "date": "2025-03-13",
      "equity": 858301.1
    },
    {
      "date": "2025-03-17",
      "equity": 858301.1
    },
    {
      "date": "2025-03-18",
      "equity": 858301.1
    },
    {
      "date": "2025-03-19",
      "equity": 858301.1
    },
    {
      "date": "2025-03-20",
      "equity": 858301.1
    },
    {
      "date": "2025-03-21",
      "equity": 858301.1
    },
    {
      "date": "2025-03-24",
      "equity": 858301.1
    },
    {
      "date": "2025-03-25",
      "equity": 858301.1
    },
    {
      "date": "2025-03-26",
      "equity": 858301.1
    },
    {
      "date": "2025-03-27",
      "equity": 858301.1
    },
    {
      "date": "2025-03-28",
      "equity": 858301.1
    },
    {
      "date": "2025-04-01",
      "equity": 858301.1
    },
    {
      "date": "2025-04-02",
      "equity": 858301.1
    },
    {
      "date": "2025-04-03",
      "equity": 858301.1
    },
    {
      "date": "2025-04-04",
      "equity": 858301.1
    },
    {
      "date": "2025-04-07",
      "equity": 858301.1
    },
    {
      "date": "2025-04-08",
      "equity": 858301.1
    },
    {
      "date": "2025-04-09",
      "equity": 858301.1
    },
    {
      "date": "2025-04-11",
      "equity": 858301.1
    },
    {
      "date": "2025-04-15",
      "equity": 858301.1
    },
    {
      "date": "2025-04-16",
      "equity": 858301.1
    },
    {
      "date": "2025-04-17",
      "equity": 858301.1
    },
    {
      "date": "2025-04-21",
      "equity": 858301.1
    },
    {
      "date": "2025-04-22",
      "equity": 858301.1
    },
    {
      "date": "2025-04-23",
      "equity": 858301.1
    },
    {
      "date": "2025-04-24",
      "equity": 858301.1
    },
    {
      "date": "2025-04-25",
      "equity": 858301.1
    },
    {
      "date": "2025-04-28",
      "equity": 858301.1
    },
    {
      "date": "2025-04-29",
      "equity": 858301.1
    },
    {
      "date": "2025-04-30",
      "equity": 858301.1
    },
    {
      "date": "2025-05-02",
      "equity": 858301.1
    },
    {
      "date": "2025-05-05",
      "equity": 859259.12
    },
    {
      "date": "2025-05-06",
      "equity": 856434.62
    },
    {
      "date": "2025-05-07",
      "equity": 860403.62
    },
    {
      "date": "2025-05-08",
      "equity": 857169.62
    },
    {
      "date": "2025-05-09",
      "equity": 852098.26
    },
    {
      "date": "2025-05-12",
      "equity": 852098.26
    },
    {
      "date": "2025-05-13",
      "equity": 852098.26
    },
    {
      "date": "2025-05-14",
      "equity": 852098.26
    },
    {
      "date": "2025-05-15",
      "equity": 852098.26
    },
    {
      "date": "2025-05-16",
      "equity": 852133.12
    },
    {
      "date": "2025-05-19",
      "equity": 858274.42
    },
    {
      "date": "2025-05-20",
      "equity": 849879.3
    },
    {
      "date": "2025-05-21",
      "equity": 847416.0
    },
    {
      "date": "2025-05-22",
      "equity": 837153.04
    },
    {
      "date": "2025-05-23",
      "equity": 836903.84
    },
    {
      "date": "2025-05-26",
      "equity": 834696.64
    },
    {
      "date": "2025-05-27",
      "equity": 837081.84
    },
    {
      "date": "2025-05-28",
      "equity": 842386.24
    },
    {
      "date": "2025-05-29",
      "equity": 839374.25
    },
    {
      "date": "2025-05-30",
      "equity": 841219.28
    },
    {
      "date": "2025-06-02",
      "equity": 838032.08
    },
    {
      "date": "2025-06-03",
      "equity": 833877.62
    },
    {
      "date": "2025-06-04",
      "equity": 841452.62
    },
    {
      "date": "2025-06-05",
      "equity": 847701.02
    },
    {
      "date": "2025-06-06",
      "equity": 855790.8
    },
    {
      "date": "2025-06-09",
      "equity": 861937.2
    },
    {
      "date": "2025-06-10",
      "equity": 865401.03
    },
    {
      "date": "2025-06-11",
      "equity": 865401.03
    },
    {
      "date": "2025-06-12",
      "equity": 867703.83
    },
    {
      "date": "2025-06-13",
      "equity": 867623.83
    },
    {
      "date": "2025-06-16",
      "equity": 872403.83
    },
    {
      "date": "2025-06-17",
      "equity": 870103.85
    },
    {
      "date": "2025-06-18",
      "equity": 870103.85
    },
    {
      "date": "2025-06-19",
      "equity": 870103.85
    },
    {
      "date": "2025-06-20",
      "equity": 870103.85
    },
    {
      "date": "2025-06-23",
      "equity": 870103.85
    },
    {
      "date": "2025-06-24",
      "equity": 870103.85
    },
    {
      "date": "2025-06-25",
      "equity": 870103.85
    },
    {
      "date": "2025-06-26",
      "equity": 870103.85
    },
    {
      "date": "2025-06-27",
      "equity": 870103.85
    },
    {
      "date": "2025-06-30",
      "equity": 870103.85
    },
    {
      "date": "2025-07-01",
      "equity": 870103.85
    },
    {
      "date": "2025-07-02",
      "equity": 870103.85
    },
    {
      "date": "2025-07-03",
      "equity": 870103.85
    },
    {
      "date": "2025-07-04",
      "equity": 870103.85
    },
    {
      "date": "2025-07-07",
      "equity": 870103.85
    },
    {
      "date": "2025-07-08",
      "equity": 870103.85
    },
    {
      "date": "2025-07-09",
      "equity": 870103.85
    },
    {
      "date": "2025-07-10",
      "equity": 870103.85
    },
    {
      "date": "2025-07-11",
      "equity": 870103.85
    },
    {
      "date": "2025-07-14",
      "equity": 870103.85
    },
    {
      "date": "2025-07-15",
      "equity": 870103.85
    },
    {
      "date": "2025-07-16",
      "equity": 870103.85
    },
    {
      "date": "2025-07-17",
      "equity": 870103.85
    },
    {
      "date": "2025-07-18",
      "equity": 870103.85
    },
    {
      "date": "2025-07-21",
      "equity": 870103.85
    },
    {
      "date": "2025-07-22",
      "equity": 870103.85
    },
    {
      "date": "2025-07-23",
      "equity": 870103.85
    },
    {
      "date": "2025-07-24",
      "equity": 870103.85
    },
    {
      "date": "2025-07-25",
      "equity": 870103.85
    },
    {
      "date": "2025-07-28",
      "equity": 870103.85
    },
    {
      "date": "2025-07-29",
      "equity": 870103.85
    },
    {
      "date": "2025-07-30",
      "equity": 870103.85
    },
    {
      "date": "2025-07-31",
      "equity": 870103.85
    },
    {
      "date": "2025-08-01",
      "equity": 870103.85
    },
    {
      "date": "2025-08-04",
      "equity": 870103.85
    },
    {
      "date": "2025-08-05",
      "equity": 870103.85
    },
    {
      "date": "2025-08-06",
      "equity": 870103.85
    },
    {
      "date": "2025-08-07",
      "equity": 870103.85
    },
    {
      "date": "2025-08-08",
      "equity": 870103.85
    },
    {
      "date": "2025-08-11",
      "equity": 870103.85
    },
    {
      "date": "2025-08-12",
      "equity": 870103.85
    },
    {
      "date": "2025-08-13",
      "equity": 870103.85
    },
    {
      "date": "2025-08-14",
      "equity": 870103.85
    },
    {
      "date": "2025-08-18",
      "equity": 870103.85
    },
    {
      "date": "2025-08-19",
      "equity": 870103.85
    },
    {
      "date": "2025-08-20",
      "equity": 870103.85
    },
    {
      "date": "2025-08-21",
      "equity": 870103.85
    },
    {
      "date": "2025-08-22",
      "equity": 870103.85
    },
    {
      "date": "2025-08-25",
      "equity": 870103.85
    },
    {
      "date": "2025-08-26",
      "equity": 870103.85
    },
    {
      "date": "2025-08-28",
      "equity": 870103.85
    },
    {
      "date": "2025-08-29",
      "equity": 870103.85
    },
    {
      "date": "2025-09-01",
      "equity": 870103.85
    },
    {
      "date": "2025-09-02",
      "equity": 870103.85
    },
    {
      "date": "2025-09-03",
      "equity": 870103.85
    },
    {
      "date": "2025-09-04",
      "equity": 870103.85
    },
    {
      "date": "2025-09-05",
      "equity": 870103.85
    },
    {
      "date": "2025-09-08",
      "equity": 870103.85
    },
    {
      "date": "2025-09-09",
      "equity": 870103.85
    },
    {
      "date": "2025-09-10",
      "equity": 870103.85
    },
    {
      "date": "2025-09-11",
      "equity": 870103.85
    },
    {
      "date": "2025-09-12",
      "equity": 870103.85
    },
    {
      "date": "2025-09-15",
      "equity": 870103.85
    },
    {
      "date": "2025-09-16",
      "equity": 870103.85
    },
    {
      "date": "2025-09-17",
      "equity": 870103.85
    },
    {
      "date": "2025-09-18",
      "equity": 870103.85
    },
    {
      "date": "2025-09-19",
      "equity": 870103.85
    },
    {
      "date": "2025-09-22",
      "equity": 870103.85
    },
    {
      "date": "2025-09-23",
      "equity": 870103.85
    },
    {
      "date": "2025-09-24",
      "equity": 870103.85
    },
    {
      "date": "2025-09-25",
      "equity": 870103.85
    },
    {
      "date": "2025-09-26",
      "equity": 870103.85
    },
    {
      "date": "2025-09-29",
      "equity": 870103.85
    },
    {
      "date": "2025-09-30",
      "equity": 870103.85
    },
    {
      "date": "2025-10-01",
      "equity": 870103.85
    },
    {
      "date": "2025-10-03",
      "equity": 870103.85
    },
    {
      "date": "2025-10-06",
      "equity": 870103.85
    },
    {
      "date": "2025-10-07",
      "equity": 870103.85
    },
    {
      "date": "2025-10-08",
      "equity": 870103.85
    },
    {
      "date": "2025-10-09",
      "equity": 870103.85
    },
    {
      "date": "2025-10-10",
      "equity": 870103.85
    },
    {
      "date": "2025-10-13",
      "equity": 870103.85
    },
    {
      "date": "2025-10-14",
      "equity": 870103.85
    },
    {
      "date": "2025-10-15",
      "equity": 870103.85
    },
    {
      "date": "2025-10-16",
      "equity": 870103.85
    },
    {
      "date": "2025-10-17",
      "equity": 870103.85
    },
    {
      "date": "2025-10-20",
      "equity": 876358.47
    },
    {
      "date": "2025-10-21",
      "equity": 870716.89
    },
    {
      "date": "2025-10-23",
      "equity": 870716.89
    },
    {
      "date": "2025-10-24",
      "equity": 870716.89
    },
    {
      "date": "2025-10-27",
      "equity": 870716.89
    },
    {
      "date": "2025-10-28",
      "equity": 870716.89
    },
    {
      "date": "2025-10-29",
      "equity": 870716.89
    },
    {
      "date": "2025-10-30",
      "equity": 870716.89
    },
    {
      "date": "2025-10-31",
      "equity": 870312.17
    },
    {
      "date": "2025-11-03",
      "equity": 903094.49
    },
    {
      "date": "2025-11-04",
      "equity": 908743.68
    },
    {
      "date": "2025-11-06",
      "equity": 908743.68
    },
    {
      "date": "2025-11-07",
      "equity": 909262.05
    },
    {
      "date": "2025-11-10",
      "equity": 906284.04
    },
    {
      "date": "2025-11-11",
      "equity": 910621.39
    },
    {
      "date": "2025-11-12",
      "equity": 911242.94
    },
    {
      "date": "2025-11-13",
      "equity": 918166.79
    },
    {
      "date": "2025-11-14",
      "equity": 906092.71
    },
    {
      "date": "2025-11-17",
      "equity": 906092.71
    },
    {
      "date": "2025-11-18",
      "equity": 904644.22
    },
    {
      "date": "2025-11-19",
      "equity": 908990.22
    },
    {
      "date": "2025-11-20",
      "equity": 921127.22
    },
    {
      "date": "2025-11-21",
      "equity": 921604.22
    },
    {
      "date": "2025-11-24",
      "equity": 927530.1
    },
    {
      "date": "2025-11-25",
      "equity": 927530.1
    },
    {
      "date": "2025-11-26",
      "equity": 927530.1
    },
    {
      "date": "2025-11-27",
      "equity": 927530.1
    },
    {
      "date": "2025-11-28",
      "equity": 927530.1
    },
    {
      "date": "2025-12-01",
      "equity": 927530.1
    },
    {
      "date": "2025-12-02",
      "equity": 927530.1
    },
    {
      "date": "2025-12-03",
      "equity": 926524.02
    },
    {
      "date": "2025-12-04",
      "equity": 924008.82
    },
    {
      "date": "2025-12-05",
      "equity": 937086.72
    },
    {
      "date": "2025-12-08",
      "equity": 930955.03
    },
    {
      "date": "2025-12-09",
      "equity": 928335.03
    },
    {
      "date": "2025-12-10",
      "equity": 927230.51
    },
    {
      "date": "2025-12-11",
      "equity": 927230.51
    },
    {
      "date": "2025-12-12",
      "equity": 927230.51
    },
    {
      "date": "2025-12-15",
      "equity": 929360.81
    },
    {
      "date": "2025-12-16",
      "equity": 928842.41
    },
    {
      "date": "2025-12-17",
      "equity": 925262.21
    },
    {
      "date": "2025-12-18",
      "equity": 926898.41
    },
    {
      "date": "2025-12-19",
      "equity": 925375.61
    },
    {
      "date": "2025-12-22",
      "equity": 928177.06
    },
    {
      "date": "2025-12-23",
      "equity": 928177.06
    },
    {
      "date": "2025-12-24",
      "equity": 928177.06
    },
    {
      "date": "2025-12-26",
      "equity": 928177.06
    },
    {
      "date": "2025-12-29",
      "equity": 928177.06
    },
    {
      "date": "2025-12-30",
      "equity": 928177.06
    },
    {
      "date": "2025-12-31",
      "equity": 928177.06
    },
    {
      "date": "2026-01-01",
      "equity": 928177.06
    },
    {
      "date": "2026-01-02",
      "equity": 928177.06
    },
    {
      "date": "2026-01-05",
      "equity": 928177.06
    },
    {
      "date": "2026-01-06",
      "equity": 928177.06
    },
    {
      "date": "2026-01-07",
      "equity": 934042.02
    },
    {
      "date": "2026-01-08",
      "equity": 933810.02
    },
    {
      "date": "2026-01-09",
      "equity": 937220.42
    },
    {
      "date": "2026-01-12",
      "equity": 935479.93
    },
    {
      "date": "2026-01-13",
      "equity": 934776.01
    },
    {
      "date": "2026-01-14",
      "equity": 942393.43
    },
    {
      "date": "2026-01-16",
      "equity": 950538.79
    },
    {
      "date": "2026-01-19",
      "equity": 949860.01
    },
    {
      "date": "2026-01-20",
      "equity": 949904.75
    },
    {
      "date": "2026-01-21",
      "equity": 949904.75
    },
    {
      "date": "2026-01-22",
      "equity": 949904.75
    },
    {
      "date": "2026-01-23",
      "equity": 949904.75
    },
    {
      "date": "2026-01-27",
      "equity": 949904.75
    },
    {
      "date": "2026-01-28",
      "equity": 949904.75
    },
    {
      "date": "2026-01-29",
      "equity": 949904.75
    },
    {
      "date": "2026-01-30",
      "equity": 949904.75
    },
    {
      "date": "2026-02-02",
      "equity": 949904.75
    },
    {
      "date": "2026-02-03",
      "equity": 949904.75
    },
    {
      "date": "2026-02-04",
      "equity": 949904.75
    },
    {
      "date": "2026-02-05",
      "equity": 949904.75
    },
    {
      "date": "2026-02-06",
      "equity": 949904.75
    },
    {
      "date": "2026-02-09",
      "equity": 949904.75
    },
    {
      "date": "2026-02-10",
      "equity": 949904.75
    },
    {
      "date": "2026-02-11",
      "equity": 949904.75
    },
    {
      "date": "2026-02-12",
      "equity": 949904.75
    },
    {
      "date": "2026-02-13",
      "equity": 949904.75
    },
    {
      "date": "2026-02-16",
      "equity": 949904.75
    },
    {
      "date": "2026-02-17",
      "equity": 949904.75
    },
    {
      "date": "2026-02-18",
      "equity": 949904.75
    },
    {
      "date": "2026-02-19",
      "equity": 949904.75
    },
    {
      "date": "2026-02-20",
      "equity": 949904.75
    },
    {
      "date": "2026-02-23",
      "equity": 949904.75
    },
    {
      "date": "2026-02-24",
      "equity": 949904.75
    },
    {
      "date": "2026-02-25",
      "equity": 949904.75
    },
    {
      "date": "2026-02-26",
      "equity": 949904.75
    },
    {
      "date": "2026-02-27",
      "equity": 949904.75
    },
    {
      "date": "2026-03-02",
      "equity": 949904.75
    },
    {
      "date": "2026-03-04",
      "equity": 949904.75
    },
    {
      "date": "2026-03-05",
      "equity": 949904.75
    },
    {
      "date": "2026-03-06",
      "equity": 949904.75
    },
    {
      "date": "2026-03-09",
      "equity": 949904.75
    },
    {
      "date": "2026-03-10",
      "equity": 949904.75
    },
    {
      "date": "2026-03-11",
      "equity": 949904.75
    },
    {
      "date": "2026-03-12",
      "equity": 949904.75
    },
    {
      "date": "2026-03-13",
      "equity": 949904.75
    },
    {
      "date": "2026-03-16",
      "equity": 949904.75
    },
    {
      "date": "2026-03-17",
      "equity": 949904.75
    },
    {
      "date": "2026-03-18",
      "equity": 949904.75
    },
    {
      "date": "2026-03-19",
      "equity": 949904.75
    },
    {
      "date": "2026-03-20",
      "equity": 949904.75
    },
    {
      "date": "2026-03-23",
      "equity": 949904.75
    },
    {
      "date": "2026-03-24",
      "equity": 949904.75
    },
    {
      "date": "2026-03-25",
      "equity": 949904.75
    },
    {
      "date": "2026-03-27",
      "equity": 949904.75
    },
    {
      "date": "2026-03-30",
      "equity": 949904.75
    },
    {
      "date": "2026-04-01",
      "equity": 949904.75
    },
    {
      "date": "2026-04-02",
      "equity": 949904.75
    },
    {
      "date": "2026-04-06",
      "equity": 949904.75
    },
    {
      "date": "2026-04-07",
      "equity": 949904.75
    },
    {
      "date": "2026-04-08",
      "equity": 949904.75
    },
    {
      "date": "2026-04-09",
      "equity": 949904.75
    },
    {
      "date": "2026-04-10",
      "equity": 949904.75
    },
    {
      "date": "2026-04-13",
      "equity": 949904.75
    },
    {
      "date": "2026-04-15",
      "equity": 949904.75
    },
    {
      "date": "2026-04-16",
      "equity": 949904.75
    },
    {
      "date": "2026-04-17",
      "equity": 949904.75
    },
    {
      "date": "2026-04-20",
      "equity": 949904.75
    },
    {
      "date": "2026-04-21",
      "equity": 949904.75
    },
    {
      "date": "2026-04-22",
      "equity": 949904.75
    },
    {
      "date": "2026-04-23",
      "equity": 949904.75
    },
    {
      "date": "2026-04-24",
      "equity": 949904.75
    },
    {
      "date": "2026-04-27",
      "equity": 949904.75
    },
    {
      "date": "2026-04-28",
      "equity": 949904.75
    },
    {
      "date": "2026-04-29",
      "equity": 949904.75
    },
    {
      "date": "2026-04-30",
      "equity": 949904.75
    },
    {
      "date": "2026-05-04",
      "equity": 949904.75
    },
    {
      "date": "2026-05-05",
      "equity": 949904.75
    },
    {
      "date": "2026-05-06",
      "equity": 949904.75
    },
    {
      "date": "2026-05-07",
      "equity": 949904.75
    },
    {
      "date": "2026-05-08",
      "equity": 949904.75
    },
    {
      "date": "2026-05-11",
      "equity": 949904.75
    },
    {
      "date": "2026-05-12",
      "equity": 949904.75
    },
    {
      "date": "2026-05-13",
      "equity": 949904.75
    },
    {
      "date": "2026-05-14",
      "equity": 949904.75
    },
    {
      "date": "2026-05-15",
      "equity": 949904.75
    },
    {
      "date": "2026-05-18",
      "equity": 949904.75
    },
    {
      "date": "2026-05-19",
      "equity": 949904.75
    },
    {
      "date": "2026-05-20",
      "equity": 949904.75
    },
    {
      "date": "2026-05-21",
      "equity": 949904.75
    },
    {
      "date": "2026-05-22",
      "equity": 949904.75
    },
    {
      "date": "2026-05-25",
      "equity": 949904.75
    },
    {
      "date": "2026-05-26",
      "equity": 949904.75
    },
    {
      "date": "2026-05-27",
      "equity": 946410.95
    },
    {
      "date": "2026-05-29",
      "equity": 943872.95
    },
    {
      "date": "2026-06-01",
      "equity": 936416.38
    },
    {
      "date": "2026-06-02",
      "equity": 936416.38
    },
    {
      "date": "2026-06-03",
      "equity": 936416.38
    },
    {
      "date": "2026-06-04",
      "equity": 936416.38
    },
    {
      "date": "2026-06-05",
      "equity": 936416.38
    },
    {
      "date": "2026-06-08",
      "equity": 936416.38
    },
    {
      "date": "2026-06-09",
      "equity": 936416.38
    },
    {
      "date": "2026-06-10",
      "equity": 936416.38
    },
    {
      "date": "2026-06-11",
      "equity": 936416.38
    },
    {
      "date": "2026-06-12",
      "equity": 936416.38
    },
    {
      "date": "2026-06-15",
      "equity": 936416.38
    },
    {
      "date": "2026-06-16",
      "equity": 936416.38
    },
    {
      "date": "2026-06-17",
      "equity": 936416.38
    },
    {
      "date": "2026-06-18",
      "equity": 936416.38
    },
    {
      "date": "2026-06-19",
      "equity": 936416.38
    },
    {
      "date": "2026-06-22",
      "equity": 936416.38
    },
    {
      "date": "2026-06-23",
      "equity": 936416.38
    },
    {
      "date": "2026-06-24",
      "equity": 936416.38
    },
    {
      "date": "2026-06-25",
      "equity": 936416.38
    },
    {
      "date": "2026-06-29",
      "equity": 936416.38
    },
    {
      "date": "2026-06-30",
      "equity": 936416.38
    },
    {
      "date": "2026-07-01",
      "equity": 936416.38
    },
    {
      "date": "2026-07-02",
      "equity": 936416.38
    },
    {
      "date": "2026-07-03",
      "equity": 936861.5
    },
    {
      "date": "2026-07-06",
      "equity": 940584.7
    },
    {
      "date": "2026-07-07",
      "equity": 947719.1
    },
    {
      "date": "2026-07-08",
      "equity": 936954.06
    },
    {
      "date": "2026-07-09",
      "equity": 938648.01
    },
    {
      "date": "2026-07-10",
      "equity": 947473.11
    },
    {
      "date": "2026-07-13",
      "equity": 944501.91
    },
    {
      "date": "2026-07-14",
      "equity": 944501.91
    },
    {
      "date": "2026-07-15",
      "equity": 944501.91
    },
    {
      "date": "2026-07-16",
      "equity": 944501.91
    },
    {
      "date": "2026-07-17",
      "equity": 944501.91
    },
    {
      "date": "2026-07-20",
      "equity": 944501.91
    },
    {
      "date": "2026-07-21",
      "equity": 944501.91
    },
    {
      "date": "2026-07-22",
      "equity": 944501.91
    },
    {
      "date": "2026-07-23",
      "equity": 944501.91
    },
    {
      "date": "2026-07-24",
      "equity": 944501.91
    },
    {
      "date": "2026-07-27",
      "equity": 944501.91
    },
    {
      "date": "2026-07-28",
      "equity": 944501.91
    },
    {
      "date": "2026-07-29",
      "equity": 951117.91
    },
    {
      "date": "2026-07-30",
      "equity": 952437.91
    },
    {
      "date": "2026-07-31",
      "equity": 955477.91
    },
    {
      "date": "2026-08-03",
      "equity": 951879.23
    },
    {
      "date": "2026-08-04",
      "equity": 951879.23
    },
    {
      "date": "2026-08-05",
      "equity": 951879.23
    },
    {
      "date": "2026-08-06",
      "equity": 951879.23
    },
    {
      "date": "2026-08-07",
      "equity": 951879.23
    },
    {
      "date": "2026-08-10",
      "equity": 951879.23
    },
    {
      "date": "2026-08-11",
      "equity": 951879.23
    },
    {
      "date": "2026-08-12",
      "equity": 951879.23
    },
    {
      "date": "2026-08-13",
      "equity": 943129.57
    },
    {
      "date": "2026-08-14",
      "equity": 943129.57
    },
    {
      "date": "2026-08-17",
      "equity": 943129.57
    },
    {
      "date": "2026-08-18",
      "equity": 943129.57
    },
    {
      "date": "2026-08-19",
      "equity": 943129.57
    },
    {
      "date": "2026-08-20",
      "equity": 942100.87
    },
    {
      "date": "2026-08-21",
      "equity": 942367.57
    },
    {
      "date": "2026-08-24",
      "equity": 942570.77
    },
    {
      "date": "2026-08-25",
      "equity": 956718.57
    },
    {
      "date": "2026-08-26",
      "equity": 956972.57
    },
    {
      "date": "2026-08-27",
      "equity": 957364.08
    },
    {
      "date": "2026-08-28",
      "equity": 955808.08
    },
    {
      "date": "2026-08-31",
      "equity": 950000.05
    },
    {
      "date": "2026-09-01",
      "equity": 952087.59
    },
    {
      "date": "2026-09-02",
      "equity": 951238.03
    },
    {
      "date": "2026-09-03",
      "equity": 945605.07
    },
    {
      "date": "2026-09-04",
      "equity": 950486.21
    },
    {
      "date": "2026-09-07",
      "equity": 950303.71
    },
    {
      "date": "2026-09-08",
      "equity": 948150.21
    },
    {
      "date": "2026-09-09",
      "equity": 944866.08
    },
    {
      "date": "2026-09-10",
      "equity": 941903.18
    },
    {
      "date": "2026-09-11",
      "equity": 932500.08
    },
    {
      "date": "2026-09-15",
      "equity": 925235.93
    },
    {
      "date": "2026-09-16",
      "equity": 925235.93
    },
    {
      "date": "2026-09-17",
      "equity": 925235.93
    },
    {
      "date": "2026-09-18",
      "equity": 925235.93
    },
    {
      "date": "2026-09-21",
      "equity": 925235.93
    },
    {
      "date": "2026-09-22",
      "equity": 925235.93
    },
    {
      "date": "2026-09-23",
      "equity": 925235.93
    },
    {
      "date": "2026-09-24",
      "equity": 925235.93
    },
    {
      "date": "2026-09-25",
      "equity": 925235.93
    },
    {
      "date": "2026-09-28",
      "equity": 925235.93
    },
    {
      "date": "2026-09-29",
      "equity": 925235.93
    },
    {
      "date": "2026-09-30",
      "equity": 925235.93
    },
    {
      "date": "2026-10-01",
      "equity": 925235.93
    },
    {
      "date": "2026-10-05",
      "equity": 925235.93
    },
    {
      "date": "2026-10-06",
      "equity": 925235.93
    },
    {
      "date": "2026-10-07",
      "equity": 925235.93
    },
    {
      "date": "2026-10-08",
      "equity": 925235.93
    },
    {
      "date": "2026-10-09",
      "equity": 925235.93
    }
  ]
};
window.__QTRADE_STATIC_DATA__ = {
  baseline: window.PRELOADED_EXPERIMENTS.baseline,
  scorecard: window.PRELOADED_EXPERIMENTS,
  trades: window.PRELOADED_TRADES,
  equity: window.PRELOADED_EQUITY
};
