// Auto-generated Static Contract for Zero-Server Local File Preview
// Generated for Baseline 7.4 Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine
window.PRELOADED_EXPERIMENTS = {
  "baseline": {
    "calmar_ratio": 1.94,
    "max_drawdown_pct": 9.08,
    "max_drawdown_rupees": 92655.15,
    "net_expectancy_atr": 0.1825,
    "cagr_pct": 17.58,
    "profit_factor": 2.25,
    "historical_positive_frequency": 62.23,
    "average_duration_days": 3.6,
    "annualized_sharpe": 1.49,
    "deflated_sharpe_ratio": 0.9291,
    "num_trials": 45,
    "sample_trade_count": 233,
    "oos_profitable_years": 5
  },
  "walk_forward_baseline": {
    "calmar_ratio": 2.18,
    "max_drawdown_pct": 6.43,
    "max_drawdown_rupees": 46750.86,
    "net_expectancy_atr": 0.1228,
    "cagr_pct": 14.05,
    "profit_factor": 1.97,
    "historical_positive_frequency": 55.74,
    "average_duration_days": 3.5,
    "annualized_sharpe": 1.26,
    "deflated_sharpe_ratio": 0.0915,
    "num_trials": 45,
    "sample_trade_count": 122,
    "oos_profitable_years": 2
  },
  "alpha_decay": {
    "early_expectancy_atr": 0.1771,
    "recent_expectancy_atr": 0.0752,
    "delta_expectancy_atr": -0.1018,
    "decay_ratio": 0.42,
    "early_profit_factor": 2.26,
    "recent_profit_factor": 1.77,
    "early_trade_count": 57,
    "recent_trade_count": 65,
    "annual_breakdown": {
      "2024": {
        "sample_trade_count": 46,
        "net_expectancy_atr": 0.3101,
        "profit_factor": 2.9,
        "historical_positive_frequency": 63.04,
        "net_pnl_rupees": 159180.66
      },
      "2025": {
        "sample_trade_count": 37,
        "net_expectancy_atr": 0.1841,
        "profit_factor": 1.94,
        "historical_positive_frequency": 59.46,
        "net_pnl_rupees": 69405.97
      },
      "2026": {
        "sample_trade_count": 30,
        "net_expectancy_atr": -0.0876,
        "profit_factor": 1.45,
        "historical_positive_frequency": 46.67,
        "net_pnl_rupees": 22143.18
      }
    },
    "is_decay_acceptable": false,
    "decay_status": "DECAY_DETECTED",
    "decay_reason": "Decay Ratio 0.42 < 0.60 (Severe Alpha Decay)"
  },
  "timestamp": "now",
  "architecture": "Baseline 7.4: Top 65 Liquid F&O Dual-Velocity Capital Recycling & Regime-Adaptive Conformal Hurdle Engine"
};
window.PRELOADED_TRADES = {
  "total_count": 233,
  "total_trades": 233,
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
      "symbol": "LT",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2022-01-27",
      "exit_date": "2022-01-27",
      "shares": 22,
      "buy_raw_price": 1914.55,
      "buy_fill_price": 1916.46,
      "low_t0": 1850.1,
      "highest_high": 1922.0,
      "sell_fill_price": 1875.27,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.015581987222760023,
      "entry_oi_change_pct": -55.623550631280594,
      "rs_sector_63d": 4.0700777299296895,
      "atr14": 49.142857142857146,
      "gross_gain": 0.0,
      "gross_loss": 906.28,
      "net_pnl": -999.04,
      "net_pnl_in_atr": -0.9241,
      "total_statutory_charges": 92.76
    },
    {
      "trade_id": 2,
      "symbol": "ADANIPOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-01-27",
      "exit_date": "2022-02-03",
      "shares": 15083,
      "buy_raw_price": 20.6,
      "buy_fill_price": 20.62,
      "low_t0": 19.6,
      "highest_high": 22.11,
      "sell_fill_price": 21.5,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": -26.20187416567478,
      "atr14": 1.3742857142857146,
      "gross_gain": 13263.99,
      "gross_loss": 0.0,
      "net_pnl": 12559.01,
      "net_pnl_in_atr": 0.6059,
      "total_statutory_charges": 704.98
    },
    {
      "trade_id": 3,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-01-27",
      "exit_date": "2022-02-03",
      "shares": 61,
      "buy_raw_price": 2460.0,
      "buy_fill_price": 2462.46,
      "low_t0": 2390.0,
      "highest_high": 2584.95,
      "sell_fill_price": 2492.36,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2544734822473498,
      "entry_oi_change_pct": -48.635409377186846,
      "rs_sector_63d": 10.129172046692402,
      "atr14": 103.91071428571422,
      "gross_gain": 1823.9,
      "gross_loss": 0.0,
      "net_pnl": 1488.18,
      "net_pnl_in_atr": 0.2348,
      "total_statutory_charges": 335.72
    },
    {
      "trade_id": 4,
      "symbol": "NATIONALUM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-03-21",
      "exit_date": "2022-03-28",
      "shares": 1926,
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
      "rs_sector_63d": 8.494072960711229,
      "atr14": 6.164285714285717,
      "gross_gain": 6665.89,
      "gross_loss": 0.0,
      "net_pnl": 6149.1,
      "net_pnl_in_atr": 0.5179,
      "total_statutory_charges": 516.79
    },
    {
      "trade_id": 5,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-04",
      "exit_date": "2022-04-11",
      "shares": 579,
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
      "rs_sector_63d": 12.609258501754768,
      "atr14": 19.796428571428546,
      "gross_gain": 1851.64,
      "gross_loss": 0.0,
      "net_pnl": 1112.94,
      "net_pnl_in_atr": 0.0971,
      "total_statutory_charges": 738.7
    },
    {
      "trade_id": 6,
      "symbol": "TATASTEEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-22",
      "exit_date": "2022-04-25",
      "shares": 2218,
      "buy_raw_price": 130.16,
      "buy_fill_price": 130.29,
      "low_t0": 128.585,
      "highest_high": 131.155,
      "sell_fill_price": 124.88,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": true,
      "is_ratcheted": false,
      "entry_basis_pct": 0.21502899051403512,
      "entry_oi_change_pct": -3.412539364443172,
      "rs_sector_63d": -0.08829002655056417,
      "atr14": 3.776428571428575,
      "gross_gain": 0.0,
      "gross_loss": 11999.73,
      "net_pnl": -12629.56,
      "net_pnl_in_atr": -1.5078,
      "total_statutory_charges": 629.83
    },
    {
      "trade_id": 7,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-27",
      "exit_date": "2022-05-02",
      "shares": 207,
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
      "gross_gain": 2187.98,
      "gross_loss": 0.0,
      "net_pnl": 1766.61,
      "net_pnl_in_atr": 0.4171,
      "total_statutory_charges": 421.37
    },
    {
      "trade_id": 8,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-04-27",
      "exit_date": "2022-05-04",
      "shares": 1967,
      "buy_raw_price": 164.72000000000003,
      "buy_fill_price": 164.88,
      "low_t0": 160.84000000000003,
      "highest_high": 167.88,
      "sell_fill_price": 159.47,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.024295432458545364,
      "entry_oi_change_pct": -28.880512627214472,
      "rs_sector_63d": 25.09702977647571,
      "atr14": 5.254285714285715,
      "gross_gain": 0.0,
      "gross_loss": 10650.75,
      "net_pnl": -11360.53,
      "net_pnl_in_atr": -1.0992,
      "total_statutory_charges": 709.78
    },
    {
      "trade_id": 9,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-05-04",
      "exit_date": "2022-05-04",
      "shares": 2387,
      "buy_raw_price": 79.66666666666666,
      "buy_fill_price": 79.75,
      "low_t0": 77.89999999999999,
      "highest_high": 79.94999999999999,
      "sell_fill_price": 76.91,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2519420533245645,
      "entry_oi_change_pct": 0.8654702812778414,
      "rs_sector_63d": 11.17992162454145,
      "atr14": 2.7678571428571423,
      "gross_gain": 0.0,
      "gross_loss": 6770.33,
      "net_pnl": -7186.37,
      "net_pnl_in_atr": -1.0877,
      "total_statutory_charges": 416.04
    },
    {
      "trade_id": 10,
      "symbol": "TATAMOTORS",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-08-24",
      "exit_date": "2022-09-01",
      "shares": 950,
      "buy_raw_price": 306.0,
      "buy_fill_price": 306.31,
      "low_t0": 298.4,
      "highest_high": 316.26666666666665,
      "sell_fill_price": 310.96,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.11944836572879135,
      "entry_oi_change_pct": -35.892795255882014,
      "rs_sector_63d": -7.770483426126701,
      "atr14": 8.592857142857135,
      "gross_gain": 4421.3,
      "gross_loss": 0.0,
      "net_pnl": 3770.0,
      "net_pnl_in_atr": 0.4618,
      "total_statutory_charges": 651.3
    },
    {
      "trade_id": 11,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-08-30",
      "exit_date": "2022-09-01",
      "shares": 292,
      "buy_raw_price": 700.0,
      "buy_fill_price": 700.7,
      "low_t0": 686.1350000000001,
      "highest_high": 733.5,
      "sell_fill_price": 722.14,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.48102120082925365,
      "entry_oi_change_pct": 0.58876441246218,
      "rs_sector_63d": 4.441873859435358,
      "atr14": 18.22964285714285,
      "gross_gain": 6260.48,
      "gross_loss": 0.0,
      "net_pnl": 5799.26,
      "net_pnl_in_atr": 1.0895,
      "total_statutory_charges": 461.22
    },
    {
      "trade_id": 12,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-06",
      "exit_date": "2022-09-13",
      "shares": 248,
      "buy_raw_price": 1286.5,
      "buy_fill_price": 1287.79,
      "low_t0": 1265.5,
      "highest_high": 1314.85,
      "sell_fill_price": 1308.57,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.568137598256228,
      "entry_oi_change_pct": -3.4811918565457733,
      "rs_sector_63d": -6.788907596439715,
      "atr14": 24.991071428571445,
      "gross_gain": 5154.31,
      "gross_loss": 0.0,
      "net_pnl": 4439.18,
      "net_pnl_in_atr": 0.7163,
      "total_statutory_charges": 715.13
    },
    {
      "trade_id": 13,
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
      "trade_id": 14,
      "symbol": "ADANIGREEN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-09-16",
      "exit_date": "2022-09-21",
      "shares": 138,
      "buy_raw_price": 2333.0,
      "buy_fill_price": 2335.33,
      "low_t0": 2289.55,
      "highest_high": 2437.0,
      "sell_fill_price": 2344.66,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 15.7097558427173,
      "atr14": 80.41071428571422,
      "gross_gain": 1287.13,
      "gross_loss": 0.0,
      "net_pnl": 569.55,
      "net_pnl_in_atr": 0.0513,
      "total_statutory_charges": 717.58
    },
    {
      "trade_id": 15,
      "symbol": "TRENT",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2022-09-27",
      "exit_date": "2022-09-28",
      "shares": 64,
      "buy_raw_price": 1419.4,
      "buy_fill_price": 1420.82,
      "low_t0": 1353.0,
      "highest_high": 1443.4,
      "sell_fill_price": 1379.6,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.03903616168065326,
      "entry_oi_change_pct": -14.64214168639592,
      "rs_sector_63d": 25.54860537497544,
      "atr14": 49.79642857142859,
      "gross_gain": 0.0,
      "gross_loss": 2638.04,
      "net_pnl": -2837.4,
      "net_pnl_in_atr": -0.8903,
      "total_statutory_charges": 199.36
    },
    {
      "trade_id": 16,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-10-11",
      "exit_date": "2022-10-14",
      "shares": 307,
      "buy_raw_price": 730.7,
      "buy_fill_price": 731.43,
      "low_t0": 722.1,
      "highest_high": 735.25,
      "sell_fill_price": 726.52,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.30438478624468474,
      "entry_oi_change_pct": 1.238435413982902,
      "rs_sector_63d": 16.67743250194934,
      "atr14": 22.50142857142855,
      "gross_gain": 0.0,
      "gross_loss": 1507.58,
      "net_pnl": -2005.06,
      "net_pnl_in_atr": -0.2903,
      "total_statutory_charges": 497.48
    },
    {
      "trade_id": 17,
      "symbol": "VBL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2022-10-13",
      "exit_date": "2022-10-14",
      "shares": 292,
      "buy_raw_price": 217.67,
      "buy_fill_price": 217.89,
      "low_t0": 205.11,
      "highest_high": 219.79000000000002,
      "sell_fill_price": 209.61,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 11.296622325825213,
      "atr14": 10.087142857142865,
      "gross_gain": 0.0,
      "gross_loss": 2417.08,
      "net_pnl": -2555.97,
      "net_pnl_in_atr": -0.8678,
      "total_statutory_charges": 138.89
    },
    {
      "trade_id": 18,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-10-13",
      "exit_date": "2022-10-19",
      "shares": 150,
      "buy_raw_price": 862.35,
      "buy_fill_price": 863.21,
      "low_t0": 861.5,
      "highest_high": 900.7,
      "sell_fill_price": 889.49,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2533540623017675,
      "entry_oi_change_pct": -2.0620536727602885,
      "rs_sector_63d": -1.1901870709524456,
      "atr14": 20.649999999999995,
      "gross_gain": 3941.65,
      "gross_loss": 0.0,
      "net_pnl": 3649.8,
      "net_pnl_in_atr": 1.1783,
      "total_statutory_charges": 291.85
    },
    {
      "trade_id": 19,
      "symbol": "BAJAJFINSV",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-10-31",
      "exit_date": "2022-11-04",
      "shares": 192,
      "buy_raw_price": 1665.0,
      "buy_fill_price": 1666.66,
      "low_t0": 1635.0,
      "highest_high": 1805.0,
      "sell_fill_price": 1788.73,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.3749848796417121,
      "entry_oi_change_pct": -2.2598437260609776,
      "rs_sector_63d": 22.568835432357737,
      "atr14": 41.28571428571427,
      "gross_gain": 23436.48,
      "gross_loss": 0.0,
      "net_pnl": 22701.02,
      "net_pnl_in_atr": 2.8638,
      "total_statutory_charges": 735.46
    },
    {
      "trade_id": 20,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-11-02",
      "exit_date": "2022-11-10",
      "shares": 2928,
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
      "gross_gain": 4732.38,
      "gross_loss": 0.0,
      "net_pnl": 4312.21,
      "net_pnl_in_atr": 0.6619,
      "total_statutory_charges": 420.17
    },
    {
      "trade_id": 21,
      "symbol": "AXISBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-11-14",
      "exit_date": "2022-11-21",
      "shares": 448,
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
      "rs_sector_63d": -4.332392052155164,
      "atr14": 23.55000000000001,
      "gross_gain": 7987.62,
      "gross_loss": 0.0,
      "net_pnl": 7131.69,
      "net_pnl_in_atr": 0.676,
      "total_statutory_charges": 855.93
    },
    {
      "trade_id": 22,
      "symbol": "ONGC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-11-22",
      "exit_date": "2022-11-25",
      "shares": 2764,
      "buy_raw_price": 134.95,
      "buy_fill_price": 135.08,
      "low_t0": 134.4,
      "highest_high": 141.3,
      "sell_fill_price": 138.42,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.36913990402089975,
      "entry_oi_change_pct": -20.382281003714102,
      "rs_sector_63d": 2.7609753674134634,
      "atr14": 2.885714285714286,
      "gross_gain": 9218.08,
      "gross_loss": 0.0,
      "net_pnl": 8378.71,
      "net_pnl_in_atr": 1.0505,
      "total_statutory_charges": 839.37
    },
    {
      "trade_id": 23,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-11-23",
      "exit_date": "2022-11-28",
      "shares": 89,
      "buy_raw_price": 1872.5,
      "buy_fill_price": 1874.37,
      "low_t0": 1812.95,
      "highest_high": 2040.925,
      "sell_fill_price": 2031.61,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.255919829745828,
      "entry_oi_change_pct": -33.2735104091888,
      "rs_sector_63d": -0.1764961968074299,
      "atr14": 53.09285714285714,
      "gross_gain": 13994.14,
      "gross_loss": 0.0,
      "net_pnl": 13608.9,
      "net_pnl_in_atr": 2.88,
      "total_statutory_charges": 385.24
    },
    {
      "trade_id": 24,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-12-01",
      "exit_date": "2022-12-02",
      "shares": 13,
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
      "rs_sector_63d": 1.4891117331811072,
      "atr14": 139.7035714285716,
      "gross_gain": 0.0,
      "gross_loss": 2819.56,
      "net_pnl": -3077.47,
      "net_pnl_in_atr": -1.6945,
      "total_statutory_charges": 257.91
    },
    {
      "trade_id": 25,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-11-30",
      "exit_date": "2022-12-06",
      "shares": 3693,
      "buy_raw_price": 120.4,
      "buy_fill_price": 120.52,
      "low_t0": 118.0,
      "highest_high": 128.88,
      "sell_fill_price": 127.1,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5631936392201216,
      "entry_oi_change_pct": -6.289480911837407,
      "rs_sector_63d": 11.848246764732217,
      "atr14": 3.299999999999999,
      "gross_gain": 24298.46,
      "gross_loss": 0.0,
      "net_pnl": 23284.12,
      "net_pnl_in_atr": 1.9106,
      "total_statutory_charges": 1014.34
    },
    {
      "trade_id": 26,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-12-13",
      "exit_date": "2022-12-15",
      "shares": 584,
      "buy_raw_price": 788.0,
      "buy_fill_price": 788.79,
      "low_t0": 758.46,
      "highest_high": 811.97,
      "sell_fill_price": 791.94,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.40575999999949,
      "entry_oi_change_pct": -0.4172099087353325,
      "rs_sector_63d": 5.417174779053803,
      "atr14": 21.504285714285704,
      "gross_gain": 1840.77,
      "gross_loss": 0.0,
      "net_pnl": 815.08,
      "net_pnl_in_atr": 0.0649,
      "total_statutory_charges": 1025.69
    },
    {
      "trade_id": 27,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-12-13",
      "exit_date": "2022-12-20",
      "shares": 986,
      "buy_raw_price": 124.10000000000001,
      "buy_fill_price": 124.22,
      "low_t0": 119.82000000000001,
      "highest_high": 127.2,
      "sell_fill_price": 124.72,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5665263839384294,
      "entry_oi_change_pct": -3.2091142322911685,
      "rs_sector_63d": 11.328582221447977,
      "atr14": 3.1971428571428584,
      "gross_gain": 488.96,
      "gross_loss": 0.0,
      "net_pnl": 216.23,
      "net_pnl_in_atr": 0.0686,
      "total_statutory_charges": 272.73
    },
    {
      "trade_id": 28,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-12-20",
      "exit_date": "2022-12-22",
      "shares": 4295,
      "buy_raw_price": 63.400000000000006,
      "buy_fill_price": 63.46,
      "low_t0": 62.03,
      "highest_high": 65.88,
      "sell_fill_price": 63.46,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.45604654819221824,
      "entry_oi_change_pct": -3.991413819110054,
      "rs_sector_63d": 14.817509169244214,
      "atr14": 1.9150000000000018,
      "gross_gain": 0.0,
      "gross_loss": 14.6,
      "net_pnl": -620.38,
      "net_pnl_in_atr": -0.0754,
      "total_statutory_charges": 605.78
    },
    {
      "trade_id": 29,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2022-12-20",
      "exit_date": "2022-12-22",
      "shares": 67,
      "buy_raw_price": 1958.0,
      "buy_fill_price": 1959.96,
      "low_t0": 1935.525,
      "highest_high": 1990.65,
      "sell_fill_price": 1946.75,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.35593926312981156,
      "entry_oi_change_pct": 2.9580152671755724,
      "rs_sector_63d": 15.120822214227433,
      "atr14": 71.29642857142849,
      "gross_gain": 0.0,
      "gross_loss": 884.94,
      "net_pnl": -1175.87,
      "net_pnl_in_atr": -0.2462,
      "total_statutory_charges": 290.93
    },
    {
      "trade_id": 30,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-12-23",
      "exit_date": "2022-12-23",
      "shares": 442,
      "buy_raw_price": 764.2,
      "buy_fill_price": 764.96,
      "low_t0": 763.3000000000001,
      "highest_high": 767.99,
      "sell_fill_price": 740.95,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.030883261272366423,
      "entry_oi_change_pct": -6.318143695834498,
      "rs_sector_63d": 7.327998291770104,
      "atr14": 23.272142857142853,
      "gross_gain": 0.0,
      "gross_loss": 10614.28,
      "net_pnl": -11354.73,
      "net_pnl_in_atr": -1.1039,
      "total_statutory_charges": 740.45
    },
    {
      "trade_id": 31,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2022-12-26",
      "exit_date": "2022-12-27",
      "shares": 128,
      "buy_raw_price": 799.75,
      "buy_fill_price": 800.55,
      "low_t0": 792.725,
      "highest_high": 819.5,
      "sell_fill_price": 812.73,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.20342377867467415,
      "entry_oi_change_pct": -20.036905701486234,
      "rs_sector_63d": -0.9635010380932245,
      "atr14": 11.916071428571415,
      "gross_gain": 1559.07,
      "gross_loss": 0.0,
      "net_pnl": 1329.72,
      "net_pnl_in_atr": 0.8718,
      "total_statutory_charges": 229.35
    },
    {
      "trade_id": 32,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2022-12-27",
      "exit_date": "2023-01-03",
      "shares": 3036,
      "buy_raw_price": 61.73,
      "buy_fill_price": 61.79,
      "low_t0": 57.58,
      "highest_high": 68.34,
      "sell_fill_price": 67.29,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.14773473407504753,
      "entry_oi_change_pct": -19.230769230769234,
      "rs_sector_63d": 16.460827500926566,
      "atr14": 2.465714285714288,
      "gross_gain": 16692.75,
      "gross_loss": 0.0,
      "net_pnl": 16258.52,
      "net_pnl_in_atr": 2.1719,
      "total_statutory_charges": 434.23
    },
    {
      "trade_id": 33,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-01-06",
      "exit_date": "2023-01-11",
      "shares": 1414,
      "buy_raw_price": 262.99,
      "buy_fill_price": 263.25,
      "low_t0": 254.20000000000002,
      "highest_high": 264.91,
      "sell_fill_price": 250.59,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 10.39664457194458,
      "atr14": 12.40785714285715,
      "gross_gain": 0.0,
      "gross_loss": 17905.47,
      "net_pnl": -18714.21,
      "net_pnl_in_atr": -1.0667,
      "total_statutory_charges": 808.74
    },
    {
      "trade_id": 34,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-01-06",
      "exit_date": "2023-01-13",
      "shares": 110,
      "buy_raw_price": 1962.5,
      "buy_fill_price": 1964.46,
      "low_t0": 1941.0,
      "highest_high": 2042.25,
      "sell_fill_price": 2000.95,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.08525366145384734,
      "entry_oi_change_pct": -6.637168141592921,
      "rs_sector_63d": 6.620095047091198,
      "atr14": 53.82857142857139,
      "gross_gain": 4013.63,
      "gross_loss": 0.0,
      "net_pnl": 3529.21,
      "net_pnl_in_atr": 0.596,
      "total_statutory_charges": 484.42
    },
    {
      "trade_id": 35,
      "symbol": "AXISBANK",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2023-01-13",
      "exit_date": "2023-01-16",
      "shares": 109,
      "buy_raw_price": 935.5,
      "buy_fill_price": 936.44,
      "low_t0": 924.0,
      "highest_high": 941.75,
      "sell_fill_price": 919.91,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2084335417666572,
      "entry_oi_change_pct": 2.3713919925512106,
      "rs_sector_63d": -3.8428229686011584,
      "atr14": 19.507142857142874,
      "gross_gain": 0.0,
      "gross_loss": 1801.28,
      "net_pnl": -2026.26,
      "net_pnl_in_atr": -0.953,
      "total_statutory_charges": 224.98
    },
    {
      "trade_id": 36,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-01-12",
      "exit_date": "2023-01-19",
      "shares": 3385,
      "buy_raw_price": 63.800000000000004,
      "buy_fill_price": 63.86,
      "low_t0": 62.45,
      "highest_high": 65.60000000000001,
      "sell_fill_price": 63.97,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.518867924520141,
      "entry_oi_change_pct": -0.020062863639403464,
      "rs_sector_63d": 21.17263104561179,
      "atr14": 2.450714285714287,
      "gross_gain": 359.49,
      "gross_loss": 0.0,
      "net_pnl": -121.33,
      "net_pnl_in_atr": -0.0146,
      "total_statutory_charges": 480.82
    },
    {
      "trade_id": 37,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-01-20",
      "exit_date": "2023-01-25",
      "shares": 5628,
      "buy_raw_price": 64.16000000000001,
      "buy_fill_price": 64.22,
      "low_t0": 62.879999999999995,
      "highest_high": 65.60000000000001,
      "sell_fill_price": 62.38,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.031235358425243893,
      "entry_oi_change_pct": -3.8242311770943798,
      "rs_sector_63d": 10.405380278066751,
      "atr14": 1.7728571428571431,
      "gross_gain": 0.0,
      "gross_loss": 10378.93,
      "net_pnl": -11171.49,
      "net_pnl_in_atr": -1.1197,
      "total_statutory_charges": 792.56
    },
    {
      "trade_id": 38,
      "symbol": "NATIONALUM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-01-30",
      "exit_date": "2023-02-01",
      "shares": 2058,
      "buy_raw_price": 82.75,
      "buy_fill_price": 82.83,
      "low_t0": 81.05,
      "highest_high": 84.65,
      "sell_fill_price": 80.54,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.48602673146433223,
      "entry_oi_change_pct": -5.546425636811833,
      "rs_sector_63d": 1.7913838454961173,
      "atr14": 2.2107142857142867,
      "gross_gain": 0.0,
      "gross_loss": 4718.48,
      "net_pnl": -5092.46,
      "net_pnl_in_atr": -1.1193,
      "total_statutory_charges": 373.98
    },
    {
      "trade_id": 39,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-01-30",
      "exit_date": "2023-02-02",
      "shares": 442,
      "buy_raw_price": 797.5,
      "buy_fill_price": 798.3,
      "low_t0": 794.975,
      "highest_high": 832.5,
      "sell_fill_price": 803.25,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6838717663068621,
      "entry_oi_change_pct": 12.184185655780741,
      "rs_sector_63d": 10.067054118377998,
      "atr14": 16.323214285714283,
      "gross_gain": 2189.01,
      "gross_loss": 0.0,
      "net_pnl": 1402.56,
      "net_pnl_in_atr": 0.1944,
      "total_statutory_charges": 786.45
    },
    {
      "trade_id": 40,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-02-16",
      "exit_date": "2023-02-21",
      "shares": 407,
      "buy_raw_price": 830.98,
      "buy_fill_price": 831.81,
      "low_t0": 813.0,
      "highest_high": 876.6,
      "sell_fill_price": 858.42,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2697448359656675,
      "entry_oi_change_pct": -6.190865553089592,
      "rs_sector_63d": -0.36886059558680717,
      "atr14": 27.372857142857125,
      "gross_gain": 10829.87,
      "gross_loss": 0.0,
      "net_pnl": 10066.25,
      "net_pnl_in_atr": 0.9036,
      "total_statutory_charges": 763.62
    },
    {
      "trade_id": 41,
      "symbol": "BANKBARODA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 2494,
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
      "rs_sector_63d": 9.177761405946523,
      "atr14": 4.360714285714287,
      "gross_gain": 16337.2,
      "gross_loss": 0.0,
      "net_pnl": 15324.9,
      "net_pnl_in_atr": 1.4091,
      "total_statutory_charges": 1012.3
    },
    {
      "trade_id": 42,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-11",
      "exit_date": "2023-05-17",
      "shares": 1964,
      "buy_raw_price": 60.400000000000006,
      "buy_fill_price": 60.46,
      "low_t0": 58.6,
      "highest_high": 62.19,
      "sell_fill_price": 60.7,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.5485372340334324,
      "entry_oi_change_pct": -7.6006124234470684,
      "rs_sector_63d": -1.1544121960484333,
      "atr14": 1.6071428571428563,
      "gross_gain": 470.57,
      "gross_loss": 0.0,
      "net_pnl": 206.17,
      "net_pnl_in_atr": 0.0653,
      "total_statutory_charges": 264.4
    },
    {
      "trade_id": 43,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-23",
      "exit_date": "2023-05-24",
      "shares": 461,
      "buy_raw_price": 264.79,
      "buy_fill_price": 265.05,
      "low_t0": 261.2,
      "highest_high": 278.0,
      "sell_fill_price": 272.27,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2160236489039009,
      "entry_oi_change_pct": -26.796731699182924,
      "rs_sector_63d": -4.373837460158606,
      "atr14": 6.101428571428574,
      "gross_gain": 3326.21,
      "gross_loss": 0.0,
      "net_pnl": 3051.19,
      "net_pnl_in_atr": 1.0848,
      "total_statutory_charges": 275.02
    },
    {
      "trade_id": 44,
      "symbol": "ITC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-22",
      "exit_date": "2023-05-29",
      "shares": 1089,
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
      "rs_sector_63d": -0.5265164786058811,
      "atr14": 7.657142857142844,
      "gross_gain": 24533.05,
      "gross_loss": 0.0,
      "net_pnl": 23485.39,
      "net_pnl_in_atr": 2.8165,
      "total_statutory_charges": 1047.66
    },
    {
      "trade_id": 45,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-05-26",
      "exit_date": "2023-05-30",
      "shares": 101,
      "buy_raw_price": 1229.0,
      "buy_fill_price": 1230.23,
      "low_t0": 1208.025,
      "highest_high": 1268.85,
      "sell_fill_price": 1255.93,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0717227812044741,
      "entry_oi_change_pct": -92.67166499039956,
      "rs_sector_63d": -6.481946572867977,
      "atr14": 15.610714285714282,
      "gross_gain": 2595.8,
      "gross_loss": 0.0,
      "net_pnl": 2316.96,
      "net_pnl_in_atr": 1.4695,
      "total_statutory_charges": 278.84
    },
    {
      "trade_id": 46,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-02",
      "exit_date": "2023-06-07",
      "shares": 727,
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
      "rs_sector_63d": -36.88596666732924,
      "atr14": 2.9392857142857167,
      "gross_gain": 795.41,
      "gross_loss": 0.0,
      "net_pnl": 510.09,
      "net_pnl_in_atr": 0.2387,
      "total_statutory_charges": 285.32
    },
    {
      "trade_id": 47,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-01",
      "exit_date": "2023-06-08",
      "shares": 2071,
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
      "rs_sector_63d": -24.522756328130896,
      "atr14": 4.70357142857143,
      "gross_gain": 17038.22,
      "gross_loss": 0.0,
      "net_pnl": 15947.3,
      "net_pnl_in_atr": 1.6371,
      "total_statutory_charges": 1090.92
    },
    {
      "trade_id": 48,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-13",
      "exit_date": "2023-06-16",
      "shares": 1544,
      "buy_raw_price": 320.96000000000004,
      "buy_fill_price": 321.28,
      "low_t0": 310.01,
      "highest_high": 344.8,
      "sell_fill_price": 333.93,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 6.2422212865854885,
      "atr14": 11.732142857142858,
      "gross_gain": 19530.12,
      "gross_loss": 0.0,
      "net_pnl": 18407.41,
      "net_pnl_in_atr": 1.0162,
      "total_statutory_charges": 1122.71
    },
    {
      "trade_id": 49,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-19",
      "exit_date": "2023-06-19",
      "shares": 142,
      "buy_raw_price": 3567.8,
      "buy_fill_price": 3571.37,
      "low_t0": 3490.0,
      "highest_high": 3571.37,
      "sell_fill_price": 3500.48,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.36875865381887135,
      "entry_oi_change_pct": 0.5374809741248097,
      "rs_sector_63d": -4.5030282631022125,
      "atr14": 67.38214285714291,
      "gross_gain": 0.0,
      "gross_loss": 10066.07,
      "net_pnl": -11182.71,
      "net_pnl_in_atr": -1.1687,
      "total_statutory_charges": 1116.64
    },
    {
      "trade_id": 50,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-19",
      "exit_date": "2023-06-20",
      "shares": 242,
      "buy_raw_price": 571.25,
      "buy_fill_price": 571.82,
      "low_t0": 567.05,
      "highest_high": 572.75,
      "sell_fill_price": 564.06,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.41137855579797095,
      "entry_oi_change_pct": -2.75044483032135,
      "rs_sector_63d": -3.1299110751064063,
      "atr14": 7.199999999999989,
      "gross_gain": 0.0,
      "gross_loss": 1878.22,
      "net_pnl": -2183.81,
      "net_pnl_in_atr": -1.2533,
      "total_statutory_charges": 305.59
    },
    {
      "trade_id": 51,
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
      "rs_sector_63d": -9.269523325446464,
      "atr14": 142.3821428571425,
      "gross_gain": 0.0,
      "gross_loss": 7891.1,
      "net_pnl": -8982.14,
      "net_pnl_in_atr": -1.2132,
      "total_statutory_charges": 1091.04
    },
    {
      "trade_id": 52,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-21",
      "exit_date": "2023-06-26",
      "shares": 422,
      "buy_raw_price": 326.0,
      "buy_fill_price": 326.33,
      "low_t0": 321.36,
      "highest_high": 329.6,
      "sell_fill_price": 319.36,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 7.18394317510241,
      "atr14": 39.457142857142856,
      "gross_gain": 0.0,
      "gross_loss": 2939.65,
      "net_pnl": -3242.65,
      "net_pnl_in_atr": -0.1947,
      "total_statutory_charges": 303.0
    },
    {
      "trade_id": 53,
      "symbol": "ADANIGREEN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-27",
      "exit_date": "2023-06-28",
      "shares": 133,
      "buy_raw_price": 970.95,
      "buy_fill_price": 971.92,
      "low_t0": 925.0,
      "highest_high": 977.85,
      "sell_fill_price": 946.23,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": -6.898179034391056,
      "atr14": 24.7392857142857,
      "gross_gain": 0.0,
      "gross_loss": 3416.9,
      "net_pnl": -3700.65,
      "net_pnl_in_atr": -1.1247,
      "total_statutory_charges": 283.75
    },
    {
      "trade_id": 54,
      "symbol": "ADANIPOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-06-27",
      "exit_date": "2023-07-05",
      "shares": 9607,
      "buy_raw_price": 51.0,
      "buy_fill_price": 51.05,
      "low_t0": 46.2,
      "highest_high": 51.77000000000001,
      "sell_fill_price": 49.08,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 12.403741124157623,
      "atr14": 2.0914285714285694,
      "gross_gain": 0.0,
      "gross_loss": 18935.4,
      "net_pnl": -20005.78,
      "net_pnl_in_atr": -0.9957,
      "total_statutory_charges": 1070.38
    },
    {
      "trade_id": 55,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-07",
      "exit_date": "2023-07-14",
      "shares": 110,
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
      "gross_gain": 4527.6,
      "gross_loss": 0.0,
      "net_pnl": 3477.98,
      "net_pnl_in_atr": 0.217,
      "total_statutory_charges": 1049.62
    },
    {
      "trade_id": 56,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-13",
      "exit_date": "2023-07-20",
      "shares": 74,
      "buy_raw_price": 1690.95,
      "buy_fill_price": 1692.64,
      "low_t0": 1667.95,
      "highest_high": 1725.0,
      "sell_fill_price": 1713.04,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.34361207381714615,
      "entry_oi_change_pct": -0.5527856058963798,
      "rs_sector_63d": -9.500689826302466,
      "atr14": 39.732142857142854,
      "gross_gain": 1509.53,
      "gross_loss": 0.0,
      "net_pnl": 1229.59,
      "net_pnl_in_atr": 0.4182,
      "total_statutory_charges": 279.94
    },
    {
      "trade_id": 57,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-07-17",
      "exit_date": "2023-07-20",
      "shares": 1284,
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
      "rs_sector_63d": -2.7188467323008396,
      "atr14": 3.9142857142857133,
      "gross_gain": 4971.07,
      "gross_loss": 0.0,
      "net_pnl": 4427.61,
      "net_pnl_in_atr": 0.881,
      "total_statutory_charges": 543.46
    },
    {
      "trade_id": 58,
      "symbol": "DIXON",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2023-07-31",
      "exit_date": "2023-08-02",
      "shares": 33,
      "buy_raw_price": 4020.0,
      "buy_fill_price": 4024.02,
      "low_t0": 4000.05,
      "highest_high": 4230.0,
      "sell_fill_price": 4223.8,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6730485283982967,
      "entry_oi_change_pct": 5.926946933149552,
      "rs_sector_63d": 5.8852071396885535,
      "atr14": 116.57857142857142,
      "gross_gain": 6592.74,
      "gross_loss": 0.0,
      "net_pnl": 6290.79,
      "net_pnl_in_atr": 1.6352,
      "total_statutory_charges": 301.95
    },
    {
      "trade_id": 59,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-01",
      "exit_date": "2023-08-02",
      "shares": 1270,
      "buy_raw_price": 188.75,
      "buy_fill_price": 188.94,
      "low_t0": 185.825,
      "highest_high": 189.9,
      "sell_fill_price": 184.4,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.02649006622503124,
      "entry_oi_change_pct": 1.516350210970464,
      "rs_sector_63d": 1.0752075870764024,
      "atr14": 4.351785714285713,
      "gross_gain": 0.0,
      "gross_loss": 5764.21,
      "net_pnl": -6291.51,
      "net_pnl_in_atr": -1.1384,
      "total_statutory_charges": 527.3
    },
    {
      "trade_id": 60,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-04",
      "exit_date": "2023-08-09",
      "shares": 252,
      "buy_raw_price": 1892.5,
      "buy_fill_price": 1894.39,
      "low_t0": 1850.775,
      "highest_high": 1919.575,
      "sell_fill_price": 1910.21,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.545592120109618,
      "entry_oi_change_pct": 0.5164572573807138,
      "rs_sector_63d": 4.606357328017431,
      "atr14": 39.023214285714275,
      "gross_gain": 3986.01,
      "gross_loss": 0.0,
      "net_pnl": 2920.9,
      "net_pnl_in_atr": 0.297,
      "total_statutory_charges": 1065.11
    },
    {
      "trade_id": 61,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-16",
      "exit_date": "2023-08-16",
      "shares": 352,
      "buy_raw_price": 362.76,
      "buy_fill_price": 363.12,
      "low_t0": 354.91,
      "highest_high": 363.33000000000004,
      "sell_fill_price": 353.48,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.20401974028782466,
      "entry_oi_change_pct": 1.5774596516823198,
      "rs_sector_63d": 5.082528723334317,
      "atr14": 9.282857142857145,
      "gross_gain": 0.0,
      "gross_loss": 3394.25,
      "net_pnl": -3674.79,
      "net_pnl_in_atr": -1.1246,
      "total_statutory_charges": 280.54
    },
    {
      "trade_id": 62,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-17",
      "exit_date": "2023-08-18",
      "shares": 343,
      "buy_raw_price": 362.39000000000004,
      "buy_fill_price": 362.75,
      "low_t0": 352.02,
      "highest_high": 374.0,
      "sell_fill_price": 364.2,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.38418708240427435,
      "entry_oi_change_pct": 3.824057450628366,
      "rs_sector_63d": 1.7558094719269803,
      "atr14": 9.70928571428572,
      "gross_gain": 496.53,
      "gross_loss": 0.0,
      "net_pnl": 219.49,
      "net_pnl_in_atr": 0.0659,
      "total_statutory_charges": 277.04
    },
    {
      "trade_id": 63,
      "symbol": "TATAMOTORS",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-16",
      "exit_date": "2023-08-23",
      "shares": 1187,
      "buy_raw_price": 404.4666666666667,
      "buy_fill_price": 404.87,
      "low_t0": 396.3333333333333,
      "highest_high": 417.66666666666663,
      "sell_fill_price": 408.86,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.1481847369717315,
      "entry_oi_change_pct": -1.58601324968192,
      "rs_sector_63d": 8.617918933029841,
      "atr14": 10.785714285714285,
      "gross_gain": 4734.78,
      "gross_loss": 0.0,
      "net_pnl": 3661.79,
      "net_pnl_in_atr": 0.286,
      "total_statutory_charges": 1072.99
    },
    {
      "trade_id": 64,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-08-22",
      "exit_date": "2023-08-24",
      "shares": 65,
      "buy_raw_price": 1913.9,
      "buy_fill_price": 1915.81,
      "low_t0": 1890.425,
      "highest_high": 2067.5,
      "sell_fill_price": 2000.52,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.06150463902007875,
      "entry_oi_change_pct": -1.24256444150694,
      "rs_sector_63d": 0.7464877330529234,
      "atr14": 44.851785714285676,
      "gross_gain": 5505.9,
      "gross_loss": 0.0,
      "net_pnl": 5223.44,
      "net_pnl_in_atr": 1.7917,
      "total_statutory_charges": 282.46
    },
    {
      "trade_id": 65,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-05",
      "exit_date": "2023-09-12",
      "shares": 195,
      "buy_raw_price": 2482.0,
      "buy_fill_price": 2484.48,
      "low_t0": 2450.05,
      "highest_high": 2630.25,
      "sell_fill_price": 2579.59,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6638063628265787,
      "entry_oi_change_pct": -2.144548113076173,
      "rs_sector_63d": -8.079419316664415,
      "atr14": 96.16785714285707,
      "gross_gain": 18546.06,
      "gross_loss": 0.0,
      "net_pnl": 17450.12,
      "net_pnl_in_atr": 0.9305,
      "total_statutory_charges": 1095.94
    },
    {
      "trade_id": 66,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-14",
      "exit_date": "2023-09-21",
      "shares": 78,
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
      "gross_gain": 12603.4,
      "gross_loss": 0.0,
      "net_pnl": 11710.94,
      "net_pnl_in_atr": 1.2479,
      "total_statutory_charges": 892.46
    },
    {
      "trade_id": 67,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-09-27",
      "exit_date": "2023-09-28",
      "shares": 360,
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
      "gross_gain": 1624.99,
      "gross_loss": 0.0,
      "net_pnl": 721.41,
      "net_pnl_in_atr": 0.1371,
      "total_statutory_charges": 903.58
    },
    {
      "trade_id": 68,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-05",
      "exit_date": "2023-10-09",
      "shares": 69,
      "buy_raw_price": 2864.5,
      "buy_fill_price": 2867.36,
      "low_t0": 2815.0,
      "highest_high": 2899.5,
      "sell_fill_price": 2794.51,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4409194311962188,
      "entry_oi_change_pct": 11.79935737236701,
      "rs_sector_63d": 9.575250579928458,
      "atr14": 70.0535714285714,
      "gross_gain": 0.0,
      "gross_loss": 5026.96,
      "net_pnl": -5461.46,
      "net_pnl_in_atr": -1.1299,
      "total_statutory_charges": 434.5
    },
    {
      "trade_id": 69,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-05",
      "exit_date": "2023-10-12",
      "shares": 1101,
      "buy_raw_price": 369.38000000000005,
      "buy_fill_price": 369.75,
      "low_t0": 363.6,
      "highest_high": 380.40000000000003,
      "sell_fill_price": 368.63,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 14.18554480066732,
      "atr14": 9.320000000000006,
      "gross_gain": 0.0,
      "gross_loss": 1232.44,
      "net_pnl": -2135.9,
      "net_pnl_in_atr": -0.2082,
      "total_statutory_charges": 903.46
    },
    {
      "trade_id": 70,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-16",
      "exit_date": "2023-10-19",
      "shares": 5493,
      "buy_raw_price": 73.2,
      "buy_fill_price": 73.27,
      "low_t0": 71.96000000000001,
      "highest_high": 75.67999999999999,
      "sell_fill_price": 73.57,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.04092211158040092,
      "entry_oi_change_pct": -3.325275315605694,
      "rs_sector_63d": 9.485805827842002,
      "atr14": 1.928571428571428,
      "gross_gain": 1630.32,
      "gross_loss": 0.0,
      "net_pnl": 734.11,
      "net_pnl_in_atr": 0.0693,
      "total_statutory_charges": 896.21
    },
    {
      "trade_id": 71,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-16",
      "exit_date": "2023-10-19",
      "shares": 545,
      "buy_raw_price": 376.19000000000005,
      "buy_fill_price": 376.57,
      "low_t0": 374.08000000000004,
      "highest_high": 378.58000000000004,
      "sell_fill_price": 365.39,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.17810149126722613,
      "entry_oi_change_pct": 0.2442092799526382,
      "rs_sector_63d": -14.035421605149802,
      "atr14": 10.810000000000002,
      "gross_gain": 0.0,
      "gross_loss": 6091.02,
      "net_pnl": -6540.81,
      "net_pnl_in_atr": -1.1102,
      "total_statutory_charges": 449.79
    },
    {
      "trade_id": 72,
      "symbol": "VBL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2023-10-25",
      "exit_date": "2023-10-25",
      "shares": 307,
      "buy_raw_price": 368.40000000000003,
      "buy_fill_price": 368.77,
      "low_t0": 366.40000000000003,
      "highest_high": 368.8,
      "sell_fill_price": 362.65,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 15.459925758605475,
      "atr14": 7.200000000000003,
      "gross_gain": 0.0,
      "gross_loss": 1878.35,
      "net_pnl": -2128.01,
      "net_pnl_in_atr": -0.9627,
      "total_statutory_charges": 249.66
    },
    {
      "trade_id": 73,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-23",
      "exit_date": "2023-10-26",
      "shares": 510,
      "buy_raw_price": 780.0,
      "buy_fill_price": 780.78,
      "low_t0": 772.25,
      "highest_high": 788.49,
      "sell_fill_price": 761.75,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": false,
      "entry_basis_pct": 0.17183236369231297,
      "entry_oi_change_pct": -9.779432827270124,
      "rs_sector_63d": -16.207329302673358,
      "atr14": 16.047500000000007,
      "gross_gain": 0.0,
      "gross_loss": 9705.3,
      "net_pnl": -10580.22,
      "net_pnl_in_atr": -1.2928,
      "total_statutory_charges": 874.92
    },
    {
      "trade_id": 74,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-26",
      "exit_date": "2023-10-30",
      "shares": 944,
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
      "rs_sector_63d": 12.865105151708034,
      "atr14": 4.689285714285715,
      "gross_gain": 4520.96,
      "gross_loss": 0.0,
      "net_pnl": 4031.47,
      "net_pnl_in_atr": 0.9107,
      "total_statutory_charges": 489.49
    },
    {
      "trade_id": 75,
      "symbol": "RECLTD",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-10-27",
      "exit_date": "2023-10-30",
      "shares": 1021,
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
      "rs_sector_63d": 45.57872701318106,
      "atr14": 9.657142857142848,
      "gross_gain": 1095.53,
      "gross_loss": 0.0,
      "net_pnl": 487.94,
      "net_pnl_in_atr": 0.0495,
      "total_statutory_charges": 607.59
    },
    {
      "trade_id": 76,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2023-10-27",
      "exit_date": "2023-10-31",
      "shares": 1035,
      "buy_raw_price": 107.35,
      "buy_fill_price": 107.46,
      "low_t0": 101.25,
      "highest_high": 109.25,
      "sell_fill_price": 104.16,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 4.9900674015705775,
      "atr14": 3.9892857142857148,
      "gross_gain": 0.0,
      "gross_loss": 3412.76,
      "net_pnl": -3656.4,
      "net_pnl_in_atr": -0.8856,
      "total_statutory_charges": 243.64
    },
    {
      "trade_id": 77,
      "symbol": "VBL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2023-11-02",
      "exit_date": "2023-11-06",
      "shares": 300,
      "buy_raw_price": 370.0,
      "buy_fill_price": 370.37,
      "low_t0": 364.48,
      "highest_high": 386.28000000000003,
      "sell_fill_price": 377.88,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 13.279527869194661,
      "atr14": 10.33857142857144,
      "gross_gain": 2253.0,
      "gross_loss": 0.0,
      "net_pnl": 2003.72,
      "net_pnl_in_atr": 0.646,
      "total_statutory_charges": 249.28
    },
    {
      "trade_id": 78,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2023-11-29",
      "exit_date": "2023-12-04",
      "shares": 1195,
      "buy_raw_price": 393.14000000000004,
      "buy_fill_price": 393.53,
      "low_t0": 386.91,
      "highest_high": 421.6,
      "sell_fill_price": 418.36,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.1678791270281043,
      "entry_oi_change_pct": -50.43597738202188,
      "rs_sector_63d": -7.395737867363255,
      "atr14": 8.417142857142865,
      "gross_gain": 29668.1,
      "gross_loss": 0.0,
      "net_pnl": 28592.2,
      "net_pnl_in_atr": 2.8426,
      "total_statutory_charges": 1075.9
    },
    {
      "trade_id": 79,
      "symbol": "AXISBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-04",
      "exit_date": "2024-01-08",
      "shares": 199,
      "buy_raw_price": 1103.0,
      "buy_fill_price": 1104.1,
      "low_t0": 1081.3,
      "highest_high": 1146.0,
      "sell_fill_price": 1129.5,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6235208447108959,
      "entry_oi_change_pct": -0.05515719801434087,
      "rs_sector_63d": -4.796282385537829,
      "atr14": 18.532142857142812,
      "gross_gain": 5054.0,
      "gross_loss": 0.0,
      "net_pnl": 4560.45,
      "net_pnl_in_atr": 1.2366,
      "total_statutory_charges": 493.55
    },
    {
      "trade_id": 80,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-04",
      "exit_date": "2024-01-11",
      "shares": 415,
      "buy_raw_price": 986.4,
      "buy_fill_price": 987.39,
      "low_t0": 975.1,
      "highest_high": 998.5,
      "sell_fill_price": 990.16,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5995630303332244,
      "entry_oi_change_pct": 0.6708530920743846,
      "rs_sector_63d": -7.389695874337322,
      "atr14": 16.42142857142856,
      "gross_gain": 1151.04,
      "gross_loss": 0.0,
      "net_pnl": 239.18,
      "net_pnl_in_atr": 0.0351,
      "total_statutory_charges": 911.86
    },
    {
      "trade_id": 81,
      "symbol": "M&M",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-10",
      "exit_date": "2024-01-12",
      "shares": 148,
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
      "rs_sector_63d": -14.772867469527643,
      "atr14": 38.692857142857164,
      "gross_gain": 0.0,
      "gross_loss": 5965.14,
      "net_pnl": -6500.58,
      "net_pnl_in_atr": -1.1352,
      "total_statutory_charges": 535.44
    },
    {
      "trade_id": 82,
      "symbol": "VBL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-01-18",
      "exit_date": "2024-01-18",
      "shares": 234,
      "buy_raw_price": 497.6,
      "buy_fill_price": 498.1,
      "low_t0": 492.03999999999996,
      "highest_high": 499.82,
      "sell_fill_price": 488.23,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 22.174099648718318,
      "atr14": 11.732857142857146,
      "gross_gain": 0.0,
      "gross_loss": 2309.02,
      "net_pnl": -2565.65,
      "net_pnl_in_atr": -0.9345,
      "total_statutory_charges": 256.63
    },
    {
      "trade_id": 83,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-23",
      "shares": 1028,
      "buy_raw_price": 495.56000000000006,
      "buy_fill_price": 496.06,
      "low_t0": 478.56000000000006,
      "highest_high": 512.96,
      "sell_fill_price": 498.04,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 20.72712620872594,
      "atr14": 12.73142857142857,
      "gross_gain": 2040.0,
      "gross_loss": 0.0,
      "net_pnl": 904.56,
      "net_pnl_in_atr": 0.0691,
      "total_statutory_charges": 1135.44
    },
    {
      "trade_id": 84,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-19",
      "exit_date": "2024-01-24",
      "shares": 574,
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
      "gross_gain": 387.45,
      "gross_loss": 0.0,
      "net_pnl": 86.97,
      "net_pnl_in_atr": 0.0308,
      "total_statutory_charges": 300.48
    },
    {
      "trade_id": 85,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-25",
      "exit_date": "2024-01-31",
      "shares": 660,
      "buy_raw_price": 618.5,
      "buy_fill_price": 619.12,
      "low_t0": 603.1,
      "highest_high": 643.2,
      "sell_fill_price": 621.6,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.22642730066275701,
      "entry_oi_change_pct": -45.09322468362969,
      "rs_sector_63d": -1.3772227598011728,
      "atr14": 14.260714285714275,
      "gross_gain": 1637.79,
      "gross_loss": 0.0,
      "net_pnl": 727.96,
      "net_pnl_in_atr": 0.0773,
      "total_statutory_charges": 909.83
    },
    {
      "trade_id": 86,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-01-29",
      "exit_date": "2024-02-05",
      "shares": 474,
      "buy_raw_price": 500.0,
      "buy_fill_price": 500.5,
      "low_t0": 488.40000000000003,
      "highest_high": 528.0,
      "sell_fill_price": 513.96,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 23.408334252055383,
      "atr14": 13.818571428571426,
      "gross_gain": 6380.04,
      "gross_loss": 0.0,
      "net_pnl": 5846.18,
      "net_pnl_in_atr": 0.8925,
      "total_statutory_charges": 533.86
    },
    {
      "trade_id": 87,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-01",
      "exit_date": "2024-02-05",
      "shares": 75,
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
      "gross_gain": 926.33,
      "gross_loss": 0.0,
      "net_pnl": 409.97,
      "net_pnl_in_atr": 0.0607,
      "total_statutory_charges": 516.36
    },
    {
      "trade_id": 88,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-07",
      "exit_date": "2024-02-09",
      "shares": 124,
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
      "gross_gain": 14007.67,
      "gross_loss": 0.0,
      "net_pnl": 13175.25,
      "net_pnl_in_atr": 1.1048,
      "total_statutory_charges": 832.42
    },
    {
      "trade_id": 89,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-15",
      "exit_date": "2024-02-22",
      "shares": 42,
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
      "gross_gain": 1652.45,
      "gross_loss": 0.0,
      "net_pnl": 731.71,
      "net_pnl_in_atr": 0.0721,
      "total_statutory_charges": 920.74
    },
    {
      "trade_id": 90,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-16",
      "exit_date": "2024-02-23",
      "shares": 330,
      "buy_raw_price": 652.55,
      "buy_fill_price": 653.2,
      "low_t0": 645.775,
      "highest_high": 671.275,
      "sell_fill_price": 660.46,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4306532856532106,
      "entry_oi_change_pct": 0.2462422408043913,
      "rs_sector_63d": -13.4093316786391,
      "atr14": 14.628571428571442,
      "gross_gain": 2394.96,
      "gross_loss": 0.0,
      "net_pnl": 1913.41,
      "net_pnl_in_atr": 0.3964,
      "total_statutory_charges": 481.55
    },
    {
      "trade_id": 91,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-02-23",
      "exit_date": "2024-02-27",
      "shares": 185,
      "buy_raw_price": 1127.0,
      "buy_fill_price": 1128.13,
      "low_t0": 1097.65,
      "highest_high": 1131.85,
      "sell_fill_price": 1100.72,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.07925674783138553,
      "entry_oi_change_pct": -0.5191224777099953,
      "rs_sector_63d": -1.3122134453449732,
      "atr14": 26.307142857142885,
      "gross_gain": 0.0,
      "gross_loss": 5070.29,
      "net_pnl": -5528.88,
      "net_pnl_in_atr": -1.136,
      "total_statutory_charges": 458.59
    },
    {
      "trade_id": 92,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-01",
      "exit_date": "2024-03-07",
      "shares": 1372,
      "buy_raw_price": 305.5,
      "buy_fill_price": 305.81,
      "low_t0": 297.225,
      "highest_high": 326.5,
      "sell_fill_price": 318.18,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.04968121222142496,
      "entry_oi_change_pct": -45.92520404434158,
      "rs_sector_63d": 8.886916718595007,
      "atr14": 13.144642857142859,
      "gross_gain": 16977.81,
      "gross_loss": 0.0,
      "net_pnl": 16027.75,
      "net_pnl_in_atr": 0.8887,
      "total_statutory_charges": 950.06
    },
    {
      "trade_id": 93,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-11",
      "exit_date": "2024-03-11",
      "shares": 66,
      "buy_raw_price": 4219.975,
      "buy_fill_price": 4224.19,
      "low_t0": 4152.5,
      "highest_high": 4224.19,
      "sell_fill_price": 4114.87,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.01433332138888238,
      "entry_oi_change_pct": -0.7484087570819054,
      "rs_sector_63d": 15.443098006063948,
      "atr14": 105.19821428571426,
      "gross_gain": 0.0,
      "gross_loss": 7215.45,
      "net_pnl": -7827.59,
      "net_pnl_in_atr": -1.1274,
      "total_statutory_charges": 612.14
    },
    {
      "trade_id": 94,
      "symbol": "HCLTECH",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-06",
      "exit_date": "2024-03-13",
      "shares": 150,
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
      "rs_sector_63d": 4.7107731191964355,
      "atr14": 33.02142857142859,
      "gross_gain": 3374.55,
      "gross_loss": 0.0,
      "net_pnl": 2832.78,
      "net_pnl_in_atr": 0.5719,
      "total_statutory_charges": 541.77
    },
    {
      "trade_id": 95,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-12",
      "exit_date": "2024-03-13",
      "shares": 912,
      "buy_raw_price": 313.5,
      "buy_fill_price": 313.81,
      "low_t0": 306.025,
      "highest_high": 317.675,
      "sell_fill_price": 302.06,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.23148148148074968,
      "entry_oi_change_pct": -2.058407307345941,
      "rs_sector_63d": 2.4418241109064134,
      "atr14": 11.451785714285714,
      "gross_gain": 0.0,
      "gross_loss": 10719.19,
      "net_pnl": -11344.14,
      "net_pnl_in_atr": -1.0862,
      "total_statutory_charges": 624.95
    },
    {
      "trade_id": 96,
      "symbol": "VBL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-03-13",
      "exit_date": "2024-03-13",
      "shares": 213,
      "buy_raw_price": 567.5600000000001,
      "buy_fill_price": 568.13,
      "low_t0": 559.6,
      "highest_high": 568.4,
      "sell_fill_price": 548.91,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 27.441482654768507,
      "atr14": 23.33285714285714,
      "gross_gain": 0.0,
      "gross_loss": 4093.34,
      "net_pnl": -4358.05,
      "net_pnl_in_atr": -0.8769,
      "total_statutory_charges": 264.71
    },
    {
      "trade_id": 97,
      "symbol": "CANBK",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-03-15",
      "exit_date": "2024-03-15",
      "shares": 500,
      "buy_raw_price": 109.4,
      "buy_fill_price": 109.51,
      "low_t0": 105.82000000000001,
      "highest_high": 110.80000000000001,
      "sell_fill_price": 106.07,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5667276051136537,
      "entry_oi_change_pct": -0.04776689754000478,
      "rs_sector_63d": 13.677462018489658,
      "atr14": 4.169285714285712,
      "gross_gain": 0.0,
      "gross_loss": 1719.7,
      "net_pnl": -1839.61,
      "net_pnl_in_atr": -0.8825,
      "total_statutory_charges": 119.91
    },
    {
      "trade_id": 98,
      "symbol": "VBL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-03-14",
      "exit_date": "2024-03-18",
      "shares": 213,
      "buy_raw_price": 555.54,
      "buy_fill_price": 556.1,
      "low_t0": 546.8000000000001,
      "highest_high": 579.14,
      "sell_fill_price": 574.01,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 22.240790734315247,
      "atr14": 23.889999999999997,
      "gross_gain": 3815.78,
      "gross_loss": 0.0,
      "net_pnl": 3548.58,
      "net_pnl_in_atr": 0.6974,
      "total_statutory_charges": 267.2
    },
    {
      "trade_id": 99,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-15",
      "exit_date": "2024-03-18",
      "shares": 336,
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
      "rs_sector_63d": 11.639196821101349,
      "atr14": 17.103571428571424,
      "gross_gain": 0.0,
      "gross_loss": 5990.63,
      "net_pnl": -6537.0,
      "net_pnl_in_atr": -1.1375,
      "total_statutory_charges": 546.37
    },
    {
      "trade_id": 100,
      "symbol": "CANBK",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-03-18",
      "exit_date": "2024-03-20",
      "shares": 480,
      "buy_raw_price": 110.0,
      "buy_fill_price": 110.11,
      "low_t0": 105.95,
      "highest_high": 111.2,
      "sell_fill_price": 110.1,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.3733041973925865,
      "entry_oi_change_pct": 4.402628434886499,
      "rs_sector_63d": 14.340284863663072,
      "atr14": 4.220714285714283,
      "gross_gain": 0.0,
      "gross_loss": 4.8,
      "net_pnl": -122.26,
      "net_pnl_in_atr": -0.0603,
      "total_statutory_charges": 117.46
    },
    {
      "trade_id": 101,
      "symbol": "HINDCOPPER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-15",
      "exit_date": "2024-03-22",
      "shares": 903,
      "buy_raw_price": 262.0,
      "buy_fill_price": 262.26,
      "low_t0": 237.1,
      "highest_high": 275.6,
      "sell_fill_price": 268.58,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.1903311762459447,
      "entry_oi_change_pct": -7.01053396294951,
      "rs_sector_63d": 24.730323874949416,
      "atr14": 14.335714285714278,
      "gross_gain": 5705.15,
      "gross_loss": 0.0,
      "net_pnl": 5172.91,
      "net_pnl_in_atr": 0.3996,
      "total_statutory_charges": 532.24
    },
    {
      "trade_id": 102,
      "symbol": "VBL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-03-21",
      "exit_date": "2024-03-22",
      "shares": 201,
      "buy_raw_price": 569.9399999999999,
      "buy_fill_price": 570.51,
      "low_t0": 556.22,
      "highest_high": 570.51,
      "sell_fill_price": 553.13,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 22.304542168393315,
      "atr14": 21.03285714285714,
      "gross_gain": 0.0,
      "gross_loss": 3493.37,
      "net_pnl": -3744.61,
      "net_pnl_in_atr": -0.8858,
      "total_statutory_charges": 251.24
    },
    {
      "trade_id": 103,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-03-19",
      "exit_date": "2024-03-27",
      "shares": 413,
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
      "rs_sector_63d": 9.890004345730048,
      "atr14": 17.83214285714285,
      "gross_gain": 1205.96,
      "gross_loss": 0.0,
      "net_pnl": 534.0,
      "net_pnl_in_atr": 0.0725,
      "total_statutory_charges": 671.96
    },
    {
      "trade_id": 104,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-05",
      "exit_date": "2024-04-10",
      "shares": 47,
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
      "rs_sector_63d": -9.089697261891207,
      "atr14": 133.72499999999997,
      "gross_gain": 841.75,
      "gross_loss": 0.0,
      "net_pnl": 372.4,
      "net_pnl_in_atr": 0.0593,
      "total_statutory_charges": 469.35
    },
    {
      "trade_id": 105,
      "symbol": "TRENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-04",
      "exit_date": "2024-04-12",
      "shares": 104,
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
      "gross_gain": 9968.4,
      "gross_loss": 0.0,
      "net_pnl": 9044.18,
      "net_pnl_in_atr": 0.7621,
      "total_statutory_charges": 924.22
    },
    {
      "trade_id": 106,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-04-22",
      "exit_date": "2024-04-29",
      "shares": 3591,
      "buy_raw_price": 117.00999999999999,
      "buy_fill_price": 117.13,
      "low_t0": 112.54000000000002,
      "highest_high": 124.95,
      "sell_fill_price": 123.33,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.11231101511781627,
      "entry_oi_change_pct": -9.914484233030466,
      "rs_sector_63d": 18.034956791968014,
      "atr14": 2.8685714285714314,
      "gross_gain": 22274.94,
      "gross_loss": 0.0,
      "net_pnl": 21317.09,
      "net_pnl_in_atr": 2.0694,
      "total_statutory_charges": 957.85
    },
    {
      "trade_id": 107,
      "symbol": "ADANIPOWER",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-04-30",
      "exit_date": "2024-05-03",
      "shares": 1285,
      "buy_raw_price": 120.0,
      "buy_fill_price": 120.12,
      "low_t0": 118.31,
      "highest_high": 124.92000000000002,
      "sell_fill_price": 120.6,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 42.38927654843158,
      "atr14": 3.9150000000000027,
      "gross_gain": 616.8,
      "gross_loss": 0.0,
      "net_pnl": 273.11,
      "net_pnl_in_atr": 0.0543,
      "total_statutory_charges": 343.69
    },
    {
      "trade_id": 108,
      "symbol": "ADANIPOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-07",
      "exit_date": "2024-05-10",
      "shares": 4595,
      "buy_raw_price": 118.00999999999999,
      "buy_fill_price": 118.13,
      "low_t0": 115.60000000000001,
      "highest_high": 126.2,
      "sell_fill_price": 122.27,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 52.853734381556826,
      "atr14": 4.022857142857144,
      "gross_gain": 19032.44,
      "gross_loss": 0.0,
      "net_pnl": 17806.38,
      "net_pnl_in_atr": 0.9633,
      "total_statutory_charges": 1226.06
    },
    {
      "trade_id": 109,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-08",
      "exit_date": "2024-05-15",
      "shares": 11,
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
      "rs_sector_63d": 5.322294997680114,
      "atr14": 310.5607142857143,
      "gross_gain": 3851.52,
      "gross_loss": 0.0,
      "net_pnl": 3544.27,
      "net_pnl_in_atr": 1.0375,
      "total_statutory_charges": 307.25
    },
    {
      "trade_id": 110,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-14",
      "exit_date": "2024-05-17",
      "shares": 1432,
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
      "gross_gain": 27643.69,
      "gross_loss": 0.0,
      "net_pnl": 26895.87,
      "net_pnl_in_atr": 2.8832,
      "total_statutory_charges": 747.82
    },
    {
      "trade_id": 111,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-05-15",
      "exit_date": "2024-05-17",
      "shares": 682,
      "buy_raw_price": 188.8,
      "buy_fill_price": 188.99,
      "low_t0": 182.1,
      "highest_high": 196.0,
      "sell_fill_price": 194.66,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 3.7729652728498877,
      "atr14": 8.978571428571428,
      "gross_gain": 3867.76,
      "gross_loss": 0.0,
      "net_pnl": 3577.3,
      "net_pnl_in_atr": 0.5842,
      "total_statutory_charges": 290.46
    },
    {
      "trade_id": 112,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-16",
      "exit_date": "2024-05-17",
      "shares": 31,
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
      "gross_gain": 21420.85,
      "gross_loss": 0.0,
      "net_pnl": 20844.52,
      "net_pnl_in_atr": 2.8828,
      "total_statutory_charges": 576.33
    },
    {
      "trade_id": 113,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-23",
      "exit_date": "2024-05-27",
      "shares": 251,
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
      "rs_sector_63d": 6.203291695648701,
      "atr14": 20.203571428571472,
      "gross_gain": 1120.58,
      "gross_loss": 0.0,
      "net_pnl": 496.51,
      "net_pnl_in_atr": 0.0979,
      "total_statutory_charges": 624.07
    },
    {
      "trade_id": 114,
      "symbol": "MARUTI",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-21",
      "exit_date": "2024-05-28",
      "shares": 33,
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
      "rs_sector_63d": -1.155968958013478,
      "atr14": 300.47857142857146,
      "gross_gain": 6369.99,
      "gross_loss": 0.0,
      "net_pnl": 5438.37,
      "net_pnl_in_atr": 0.5485,
      "total_statutory_charges": 931.62
    },
    {
      "trade_id": 115,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-05-31",
      "exit_date": "2024-06-04",
      "shares": 432,
      "buy_raw_price": 1118.0,
      "buy_fill_price": 1119.12,
      "low_t0": 1096.9,
      "highest_high": 1173.0,
      "sell_fill_price": 1156.74,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.03591631498603793,
      "entry_oi_change_pct": -88.621503000627,
      "rs_sector_63d": 3.2928859155476315,
      "atr14": 20.200000000000028,
      "gross_gain": 16252.7,
      "gross_loss": 0.0,
      "net_pnl": 15161.4,
      "net_pnl_in_atr": 1.7374,
      "total_statutory_charges": 1091.3
    },
    {
      "trade_id": 116,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-05",
      "shares": 156,
      "buy_raw_price": 627.0,
      "buy_fill_price": 627.63,
      "low_t0": 594.25,
      "highest_high": 700.65,
      "sell_fill_price": 674.31,
      "outcome_label": 1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.03851783375697016,
      "entry_oi_change_pct": -8.362678352505412,
      "rs_sector_63d": 7.000273234917891,
      "atr14": 27.057142857142853,
      "gross_gain": 7282.55,
      "gross_loss": 0.0,
      "net_pnl": 7057.41,
      "net_pnl_in_atr": 1.672,
      "total_statutory_charges": 225.14
    },
    {
      "trade_id": 117,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-07",
      "shares": 21,
      "buy_raw_price": 4539.1,
      "buy_fill_price": 4543.64,
      "low_t0": 4253.85,
      "highest_high": 4769.0,
      "sell_fill_price": 4757.24,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.29252124393819506,
      "entry_oi_change_pct": -1.8218414533443434,
      "rs_sector_63d": 0.12293238075560353,
      "atr14": 132.8107142857143,
      "gross_gain": 4485.62,
      "gross_loss": 0.0,
      "net_pnl": 4268.91,
      "net_pnl_in_atr": 1.5306,
      "total_statutory_charges": 216.71
    },
    {
      "trade_id": 118,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-05",
      "exit_date": "2024-06-10",
      "shares": 2055,
      "buy_raw_price": 167.60000000000002,
      "buy_fill_price": 167.77,
      "low_t0": 146.52,
      "highest_high": 185.18,
      "sell_fill_price": 179.85,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.17949024769547473,
      "entry_oi_change_pct": -3.1318841733683676,
      "rs_sector_63d": 37.98465994416821,
      "atr14": 10.294285714285712,
      "gross_gain": 24829.33,
      "gross_loss": 0.0,
      "net_pnl": 24037.39,
      "net_pnl_in_atr": 1.1363,
      "total_statutory_charges": 791.94
    },
    {
      "trade_id": 119,
      "symbol": "HAL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-06-06",
      "exit_date": "2024-06-10",
      "shares": 19,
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
      "gross_gain": 6715.36,
      "gross_loss": 0.0,
      "net_pnl": 6520.3,
      "net_pnl_in_atr": 0.9469,
      "total_statutory_charges": 195.06
    },
    {
      "trade_id": 120,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-06",
      "exit_date": "2024-06-13",
      "shares": 738,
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
      "gross_gain": 24599.75,
      "gross_loss": 0.0,
      "net_pnl": 24135.88,
      "net_pnl_in_atr": 1.5051,
      "total_statutory_charges": 463.87
    },
    {
      "trade_id": 121,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-20",
      "exit_date": "2024-06-27",
      "shares": 1115,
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
      "gross_gain": 31994.09,
      "gross_loss": 0.0,
      "net_pnl": 31128.1,
      "net_pnl_in_atr": 1.4705,
      "total_statutory_charges": 865.99
    },
    {
      "trade_id": 122,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-06-27",
      "exit_date": "2024-07-02",
      "shares": 1572,
      "buy_raw_price": 176.8,
      "buy_fill_price": 176.98,
      "low_t0": 170.42000000000002,
      "highest_high": 189.24,
      "sell_fill_price": 184.29,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.22619316896500524,
      "entry_oi_change_pct": -49.911646586345384,
      "rs_sector_63d": 33.561404434547626,
      "atr14": 6.145714285714285,
      "gross_gain": 11496.35,
      "gross_loss": 0.0,
      "net_pnl": 10866.13,
      "net_pnl_in_atr": 1.1247,
      "total_statutory_charges": 630.22
    },
    {
      "trade_id": 123,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-01",
      "exit_date": "2024-07-02",
      "shares": 39,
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
      "gross_loss": 8312.07,
      "net_pnl": -8889.11,
      "net_pnl_in_atr": -1.1033,
      "total_statutory_charges": 577.04
    },
    {
      "trade_id": 124,
      "symbol": "ADANIPOWER",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-07-02",
      "exit_date": "2024-07-04",
      "shares": 782,
      "buy_raw_price": 143.4,
      "buy_fill_price": 143.54,
      "low_t0": 142.53,
      "highest_high": 146.6,
      "sell_fill_price": 142.31,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 21.634681935910102,
      "atr14": 3.426428571428572,
      "gross_gain": 0.0,
      "gross_loss": 964.52,
      "net_pnl": -1212.99,
      "net_pnl_in_atr": -0.4527,
      "total_statutory_charges": 248.47
    },
    {
      "trade_id": 125,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-11",
      "exit_date": "2024-07-11",
      "shares": 1007,
      "buy_raw_price": 182.8,
      "buy_fill_price": 182.98,
      "low_t0": 178.06,
      "highest_high": 183.20000000000002,
      "sell_fill_price": 177.05,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.1313772717312762,
      "entry_oi_change_pct": -0.5250461189158507,
      "rs_sector_63d": 28.722232870965996,
      "atr14": 5.748571428571431,
      "gross_gain": 0.0,
      "gross_loss": 5974.33,
      "net_pnl": -6377.65,
      "net_pnl_in_atr": -1.1017,
      "total_statutory_charges": 403.32
    },
    {
      "trade_id": 126,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-11",
      "exit_date": "2024-07-16",
      "shares": 1255,
      "buy_raw_price": 552.42,
      "buy_fill_price": 552.97,
      "low_t0": 541.0,
      "highest_high": 580.0,
      "sell_fill_price": 569.4,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.06878824083112624,
      "entry_oi_change_pct": 8.38184444347179,
      "rs_sector_63d": -4.055038345402528,
      "atr14": 15.660714285714281,
      "gross_gain": 20616.61,
      "gross_loss": 0.0,
      "net_pnl": 19052.91,
      "net_pnl_in_atr": 0.9694,
      "total_statutory_charges": 1563.7
    },
    {
      "trade_id": 127,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-15",
      "exit_date": "2024-07-18",
      "shares": 983,
      "buy_raw_price": 180.84000000000003,
      "buy_fill_price": 181.02,
      "low_t0": 178.04000000000002,
      "highest_high": 187.02,
      "sell_fill_price": 181.75,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.06671114076013868,
      "entry_oi_change_pct": 2.3712819094695727,
      "rs_sector_63d": 24.467516297814733,
      "atr14": 5.77,
      "gross_gain": 716.76,
      "gross_loss": 0.0,
      "net_pnl": 320.55,
      "net_pnl_in_atr": 0.0565,
      "total_statutory_charges": 396.21
    },
    {
      "trade_id": 128,
      "symbol": "HEROMOTOCO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-07-19",
      "exit_date": "2024-07-19",
      "shares": 33,
      "buy_raw_price": 5519.95,
      "buy_fill_price": 5525.47,
      "low_t0": 5417.1,
      "highest_high": 5527.75,
      "sell_fill_price": 5418.41,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.32714187052445803,
      "entry_oi_change_pct": 1.5665796344647518,
      "rs_sector_63d": 10.362110763419423,
      "atr14": 127.04642857142842,
      "gross_gain": 0.0,
      "gross_loss": 3532.98,
      "net_pnl": -3934.57,
      "net_pnl_in_atr": -0.9385,
      "total_statutory_charges": 401.59
    },
    {
      "trade_id": 129,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-19",
      "exit_date": "2024-07-23",
      "shares": 871,
      "buy_raw_price": 808.0,
      "buy_fill_price": 808.81,
      "low_t0": 799.575,
      "highest_high": 825.5,
      "sell_fill_price": 812.04,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.3436958137226332,
      "entry_oi_change_pct": -0.2903165066159982,
      "rs_sector_63d": 2.8478600374443843,
      "atr14": 16.233928571428578,
      "gross_gain": 2815.07,
      "gross_loss": 0.0,
      "net_pnl": 1246.5,
      "net_pnl_in_atr": 0.0882,
      "total_statutory_charges": 1568.57
    },
    {
      "trade_id": 130,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-23",
      "exit_date": "2024-07-23",
      "shares": 36,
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
      "gross_loss": 6804.54,
      "net_pnl": -7201.54,
      "net_pnl_in_atr": -1.0863,
      "total_statutory_charges": 397.0
    },
    {
      "trade_id": 131,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-29",
      "shares": 2081,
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
      "rs_sector_63d": 10.767168767874038,
      "atr14": 7.964285714285702,
      "gross_gain": 17124.76,
      "gross_loss": 0.0,
      "net_pnl": 15575.1,
      "net_pnl_in_atr": 0.9397,
      "total_statutory_charges": 1549.66
    },
    {
      "trade_id": 132,
      "symbol": "BEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-07-24",
      "exit_date": "2024-07-30",
      "shares": 634,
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
      "gross_gain": 10281.9,
      "gross_loss": 0.0,
      "net_pnl": 9844.58,
      "net_pnl_in_atr": 1.2397,
      "total_statutory_charges": 437.32
    },
    {
      "trade_id": 133,
      "symbol": "TECHM",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-08",
      "shares": 82,
      "buy_raw_price": 732.75,
      "buy_fill_price": 733.48,
      "low_t0": 713.375,
      "highest_high": 757.625,
      "sell_fill_price": 734.26,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.28839221340984506,
      "entry_oi_change_pct": -0.6822887257669866,
      "rs_sector_63d": -3.0361596738253915,
      "atr14": 23.71428571428573,
      "gross_gain": 63.73,
      "gross_loss": 0.0,
      "net_pnl": -69.99,
      "net_pnl_in_atr": -0.036,
      "total_statutory_charges": 133.72
    },
    {
      "trade_id": 134,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-13",
      "shares": 483,
      "buy_raw_price": 1185.2700000000002,
      "buy_fill_price": 1186.46,
      "low_t0": 1149.8,
      "highest_high": 1219.8,
      "sell_fill_price": 1168.38,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.37645941614843775,
      "entry_oi_change_pct": 1.8163555704360927,
      "rs_sector_63d": 12.05346743509282,
      "atr14": 39.97214285714281,
      "gross_gain": 0.0,
      "gross_loss": 8730.36,
      "net_pnl": -9994.92,
      "net_pnl_in_atr": -0.5177,
      "total_statutory_charges": 1264.56
    },
    {
      "trade_id": 135,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-06",
      "exit_date": "2024-08-13",
      "shares": 155,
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
      "rs_sector_63d": 4.193312841405312,
      "atr14": 43.4321428571429,
      "gross_gain": 5221.92,
      "gross_loss": 0.0,
      "net_pnl": 4609.54,
      "net_pnl_in_atr": 0.6847,
      "total_statutory_charges": 612.38
    },
    {
      "trade_id": 136,
      "symbol": "ADANIPORTS",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-08-13",
      "exit_date": "2024-08-14",
      "shares": 40,
      "buy_raw_price": 1505.85,
      "buy_fill_price": 1507.36,
      "low_t0": 1457.35,
      "highest_high": 1517.45,
      "sell_fill_price": 1468.77,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.32303183695195675,
      "entry_oi_change_pct": 3.135711380933016,
      "rs_sector_63d": 3.657811382674563,
      "atr14": 46.396428571428615,
      "gross_gain": 0.0,
      "gross_loss": 1543.43,
      "net_pnl": -1675.84,
      "net_pnl_in_atr": -0.903,
      "total_statutory_charges": 132.41
    },
    {
      "trade_id": 137,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-08-22",
      "exit_date": "2024-08-29",
      "shares": 362,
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
      "gross_gain": 26040.94,
      "gross_loss": 0.0,
      "net_pnl": 24827.15,
      "net_pnl_in_atr": 2.1655,
      "total_statutory_charges": 1213.79
    },
    {
      "trade_id": 138,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-05",
      "exit_date": "2024-09-06",
      "shares": 2355,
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
      "gross_gain": 15194.34,
      "gross_loss": 0.0,
      "net_pnl": 13879.05,
      "net_pnl_in_atr": 0.6746,
      "total_statutory_charges": 1315.29
    },
    {
      "trade_id": 139,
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
      "trade_id": 140,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-11",
      "exit_date": "2024-09-17",
      "shares": 603,
      "buy_raw_price": 806.0,
      "buy_fill_price": 806.81,
      "low_t0": 789.25,
      "highest_high": 836.0,
      "sell_fill_price": 823.68,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.161751897473975,
      "entry_oi_change_pct": -0.21871094447420103,
      "rs_sector_63d": -4.5750722827511865,
      "atr14": 17.22857142857144,
      "gross_gain": 10175.02,
      "gross_loss": 0.0,
      "net_pnl": 9083.25,
      "net_pnl_in_atr": 0.8743,
      "total_statutory_charges": 1091.77
    },
    {
      "trade_id": 141,
      "symbol": "INFY",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-23",
      "shares": 89,
      "buy_raw_price": 1909.0,
      "buy_fill_price": 1910.91,
      "low_t0": 1867.4,
      "highest_high": 1918.9,
      "sell_fill_price": 1880.21,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.14954742227461176,
      "entry_oi_change_pct": -8.62338356530499,
      "rs_sector_63d": 3.068687496737965,
      "atr14": 36.02857142857142,
      "gross_gain": 0.0,
      "gross_loss": 2732.21,
      "net_pnl": -3107.35,
      "net_pnl_in_atr": -0.9691,
      "total_statutory_charges": 375.14
    },
    {
      "trade_id": 142,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-09-23",
      "exit_date": "2024-09-30",
      "shares": 742,
      "buy_raw_price": 812.475,
      "buy_fill_price": 813.29,
      "low_t0": 791.2,
      "highest_high": 832.4,
      "sell_fill_price": 802.2,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.11097068524384177,
      "entry_oi_change_pct": -0.02308615753993905,
      "rs_sector_63d": -5.393445379058406,
      "atr14": 19.00714285714286,
      "gross_gain": 0.0,
      "gross_loss": 8226.91,
      "net_pnl": -9559.54,
      "net_pnl_in_atr": -0.6778,
      "total_statutory_charges": 1332.63
    },
    {
      "trade_id": 143,
      "symbol": "ITC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-04",
      "exit_date": "2024-10-04",
      "shares": 1167,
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
      "rs_sector_63d": 11.035920548715545,
      "atr14": 7.310714285714283,
      "gross_gain": 0.0,
      "gross_loss": 9114.27,
      "net_pnl": -10428.88,
      "net_pnl_in_atr": -1.2224,
      "total_statutory_charges": 1314.61
    },
    {
      "trade_id": 144,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-10-09",
      "exit_date": "2024-10-10",
      "shares": 249,
      "buy_raw_price": 670.9000000000001,
      "buy_fill_price": 671.57,
      "low_t0": 655.6,
      "highest_high": 696.0,
      "sell_fill_price": 674.26,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.45505061123889523,
      "entry_oi_change_pct": 1.8753167764825138,
      "rs_sector_63d": 7.425499561901118,
      "atr14": 20.592142857142857,
      "gross_gain": 669.59,
      "gross_loss": 0.0,
      "net_pnl": 297.26,
      "net_pnl_in_atr": 0.058,
      "total_statutory_charges": 372.33
    },
    {
      "trade_id": 145,
      "symbol": "WIPRO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-09",
      "exit_date": "2024-10-15",
      "shares": 2142,
      "buy_raw_price": 264.9,
      "buy_fill_price": 265.16,
      "low_t0": 260.15,
      "highest_high": 276.425,
      "sell_fill_price": 272.26,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.6167568080439634,
      "entry_oi_change_pct": -1.566709201758117,
      "rs_sector_63d": -15.439182580801633,
      "atr14": 6.79285714285714,
      "gross_gain": 15197.7,
      "gross_loss": 0.0,
      "net_pnl": 13919.64,
      "net_pnl_in_atr": 0.9567,
      "total_statutory_charges": 1278.06
    },
    {
      "trade_id": 146,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-10-21",
      "exit_date": "2024-10-22",
      "shares": 253,
      "buy_raw_price": 671.39,
      "buy_fill_price": 672.06,
      "low_t0": 629.1500000000001,
      "highest_high": 678.2,
      "sell_fill_price": 653.69,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5052845589217022,
      "entry_oi_change_pct": 1.1956466199989781,
      "rs_sector_63d": 7.757835860455108,
      "atr14": 22.139285714285716,
      "gross_gain": 0.0,
      "gross_loss": 4647.96,
      "net_pnl": -5021.03,
      "net_pnl_in_atr": -0.8964,
      "total_statutory_charges": 373.07
    },
    {
      "trade_id": 147,
      "symbol": "ZOMATO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-22",
      "exit_date": "2024-10-22",
      "shares": 1136,
      "buy_raw_price": 267.0,
      "buy_fill_price": 267.27,
      "low_t0": 254.5,
      "highest_high": 270.9,
      "sell_fill_price": 256.81,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": -13.062584618923498,
      "atr14": 10.20714285714284,
      "gross_gain": 0.0,
      "gross_loss": 11879.15,
      "net_pnl": -12541.61,
      "net_pnl_in_atr": -1.0816,
      "total_statutory_charges": 662.46
    },
    {
      "trade_id": 148,
      "symbol": "ICICIBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-25",
      "exit_date": "2024-10-29",
      "shares": 470,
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
      "rs_sector_63d": 7.999191849971072,
      "atr14": 25.410714285714302,
      "gross_gain": 35208.99,
      "gross_loss": 0.0,
      "net_pnl": 33868.38,
      "net_pnl_in_atr": 2.8358,
      "total_statutory_charges": 1340.61
    },
    {
      "trade_id": 149,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-25",
      "exit_date": "2024-10-29",
      "shares": 158,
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
      "gross_gain": 6029.79,
      "gross_loss": 0.0,
      "net_pnl": 5370.88,
      "net_pnl_in_atr": 0.9835,
      "total_statutory_charges": 658.91
    },
    {
      "trade_id": 150,
      "symbol": "BHARTIARTL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-10-30",
      "exit_date": "2024-11-04",
      "shares": 367,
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
      "gross_loss": 13203.85,
      "net_pnl": -14519.2,
      "net_pnl_in_atr": -1.1505,
      "total_statutory_charges": 1315.35
    },
    {
      "trade_id": 151,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-11-05",
      "exit_date": "2024-11-07",
      "shares": 648,
      "buy_raw_price": 819.15,
      "buy_fill_price": 819.97,
      "low_t0": 804.025,
      "highest_high": 857.75,
      "sell_fill_price": 823.25,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2807617187496517,
      "entry_oi_change_pct": -2.790356665372838,
      "rs_sector_63d": 1.2217661113316698,
      "atr14": 21.95714285714288,
      "gross_gain": 2125.99,
      "gross_loss": 0.0,
      "net_pnl": 942.92,
      "net_pnl_in_atr": 0.0663,
      "total_statutory_charges": 1183.07
    },
    {
      "trade_id": 152,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-11-19",
      "exit_date": "2024-11-26",
      "shares": 703,
      "buy_raw_price": 857.0,
      "buy_fill_price": 857.86,
      "low_t0": 847.5,
      "highest_high": 905.0,
      "sell_fill_price": 892.24,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.0058647586651687155,
      "entry_oi_change_pct": -2.2219826036949177,
      "rs_sector_63d": 9.588301053987223,
      "atr14": 17.29107142857143,
      "gross_gain": 24171.25,
      "gross_loss": 0.0,
      "net_pnl": 22805.9,
      "net_pnl_in_atr": 1.8762,
      "total_statutory_charges": 1365.35
    },
    {
      "trade_id": 153,
      "symbol": "WIPRO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-11-19",
      "exit_date": "2024-11-26",
      "shares": 1041,
      "buy_raw_price": 278.0,
      "buy_fill_price": 278.28,
      "low_t0": 270.15,
      "highest_high": 295.175,
      "sell_fill_price": 289.88,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.027132133489994506,
      "entry_oi_change_pct": -3.1611271676300583,
      "rs_sector_63d": -1.4115270444806622,
      "atr14": 7.214285714285722,
      "gross_gain": 12077.68,
      "gross_loss": 0.0,
      "net_pnl": 11421.35,
      "net_pnl_in_atr": 1.5208,
      "total_statutory_charges": 656.33
    },
    {
      "trade_id": 154,
      "symbol": "TECHM",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2024-12-20",
      "exit_date": "2024-12-20",
      "shares": 200,
      "buy_raw_price": 885.0,
      "buy_fill_price": 885.88,
      "low_t0": 867.5,
      "highest_high": 885.88,
      "sell_fill_price": 872.05,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2736056089146812,
      "entry_oi_change_pct": -4.025436438898554,
      "rs_sector_63d": -5.92036238483983,
      "atr14": 16.201785714285734,
      "gross_gain": 0.0,
      "gross_loss": 2767.0,
      "net_pnl": -3157.9,
      "net_pnl_in_atr": -0.9746,
      "total_statutory_charges": 390.9
    },
    {
      "trade_id": 155,
      "symbol": "INFY",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2024-12-31",
      "exit_date": "2024-12-31",
      "shares": 328,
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
      "rs_sector_63d": -12.680973107998934,
      "atr14": 39.32500000000003,
      "gross_gain": 0.0,
      "gross_loss": 13507.79,
      "net_pnl": -14874.58,
      "net_pnl_in_atr": -1.1532,
      "total_statutory_charges": 1366.79
    },
    {
      "trade_id": 156,
      "symbol": "TECHM",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2025-01-03",
      "exit_date": "2025-01-06",
      "shares": 203,
      "buy_raw_price": 856.1,
      "buy_fill_price": 856.96,
      "low_t0": 848.0,
      "highest_high": 864.925,
      "sell_fill_price": 839.58,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5240452821442122,
      "entry_oi_change_pct": 0.6054210175516552,
      "rs_sector_63d": -5.225187111010716,
      "atr14": 20.68035714285714,
      "gross_gain": 0.0,
      "gross_loss": 3527.35,
      "net_pnl": -3910.31,
      "net_pnl_in_atr": -0.9314,
      "total_statutory_charges": 382.96
    },
    {
      "trade_id": 157,
      "symbol": "ULTRACEMCO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2025-01-08",
      "exit_date": "2025-01-08",
      "shares": 14,
      "buy_raw_price": 11618.55,
      "buy_fill_price": 11630.17,
      "low_t0": 11485.15,
      "highest_high": 11630.17,
      "sell_fill_price": 11412.67,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.22550146102567423,
      "entry_oi_change_pct": 0.09036020864993634,
      "rs_sector_63d": 8.794854522697932,
      "atr14": 257.59999999999997,
      "gross_gain": 0.0,
      "gross_loss": 3044.98,
      "net_pnl": -3403.68,
      "net_pnl_in_atr": -0.9438,
      "total_statutory_charges": 358.7
    },
    {
      "trade_id": 158,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-05",
      "exit_date": "2025-05-09",
      "shares": 430,
      "buy_raw_price": 887.75,
      "buy_fill_price": 888.64,
      "low_t0": 856.6,
      "highest_high": 907.45,
      "sell_fill_price": 861.05,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.34414668547211585,
      "entry_oi_change_pct": 1.2250345583678917,
      "rs_sector_63d": 11.855342262987502,
      "atr14": 26.729285714285716,
      "gross_gain": 0.0,
      "gross_loss": 11862.73,
      "net_pnl": -12699.68,
      "net_pnl_in_atr": -1.1049,
      "total_statutory_charges": 836.95
    },
    {
      "trade_id": 159,
      "symbol": "KOTAKBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-08",
      "exit_date": "2025-05-13",
      "shares": 737,
      "buy_raw_price": 419.8,
      "buy_fill_price": 420.22,
      "low_t0": 410.90000000000003,
      "highest_high": 432.72,
      "sell_fill_price": 421.9,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2339013795402356,
      "entry_oi_change_pct": -2.3243145088069728,
      "rs_sector_63d": 3.8384033759729057,
      "atr14": 11.670000000000009,
      "gross_gain": 1238.31,
      "gross_loss": 0.0,
      "net_pnl": 548.73,
      "net_pnl_in_atr": 0.0638,
      "total_statutory_charges": 689.58
    },
    {
      "trade_id": 160,
      "symbol": "HINDUNILVR",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-16",
      "exit_date": "2025-05-20",
      "shares": 168,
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
      "gross_gain": 1585.92,
      "gross_loss": 0.0,
      "net_pnl": 702.23,
      "net_pnl_in_atr": 0.1095,
      "total_statutory_charges": 883.69
    },
    {
      "trade_id": 161,
      "symbol": "INDUSTOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-22",
      "exit_date": "2025-05-27",
      "shares": 994,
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
      "gross_loss": 2898.5,
      "net_pnl": -3749.08,
      "net_pnl_in_atr": -0.3085,
      "total_statutory_charges": 850.58
    },
    {
      "trade_id": 162,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-23",
      "exit_date": "2025-05-30",
      "shares": 316,
      "buy_raw_price": 960.05,
      "buy_fill_price": 961.01,
      "low_t0": 952.6,
      "highest_high": 974.95,
      "sell_fill_price": 971.48,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2760560445853656,
      "entry_oi_change_pct": -2.851043992443016,
      "rs_sector_63d": 4.761261858701996,
      "atr14": 15.789285714285711,
      "gross_gain": 3308.5,
      "gross_loss": 0.0,
      "net_pnl": 2630.15,
      "net_pnl_in_atr": 0.5271,
      "total_statutory_charges": 678.35
    },
    {
      "trade_id": 163,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-05-30",
      "exit_date": "2025-06-06",
      "shares": 289,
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
      "gross_gain": 6543.54,
      "gross_loss": 0.0,
      "net_pnl": 5625.08,
      "net_pnl_in_atr": 0.7672,
      "total_statutory_charges": 918.46
    },
    {
      "trade_id": 164,
      "symbol": "TECHM",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2025-06-05",
      "exit_date": "2025-06-09",
      "shares": 206,
      "buy_raw_price": 780.0,
      "buy_fill_price": 780.78,
      "low_t0": 772.0,
      "highest_high": 795.75,
      "sell_fill_price": 788.76,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5588745423003063,
      "entry_oi_change_pct": 0.16961683990779802,
      "rs_sector_63d": 1.034503791646992,
      "atr14": 15.789285714285743,
      "gross_gain": 1643.88,
      "gross_loss": 0.0,
      "net_pnl": 1284.71,
      "net_pnl_in_atr": 0.395,
      "total_statutory_charges": 359.17
    },
    {
      "trade_id": 165,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-03",
      "exit_date": "2025-06-10",
      "shares": 2170,
      "buy_raw_price": 174.4,
      "buy_fill_price": 174.57,
      "low_t0": 170.36,
      "highest_high": 187.08,
      "sell_fill_price": 185.78,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.16188714153467984,
      "entry_oi_change_pct": 0.10564375734670496,
      "rs_sector_63d": -5.670651329916856,
      "atr14": 3.79714285714286,
      "gross_gain": 24316.15,
      "gross_loss": 0.0,
      "net_pnl": 23449.04,
      "net_pnl_in_atr": 2.8458,
      "total_statutory_charges": 867.11
    },
    {
      "trade_id": 166,
      "symbol": "APOLLOHOSP",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-12",
      "exit_date": "2025-06-17",
      "shares": 111,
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
      "gross_gain": 14777.21,
      "gross_loss": 0.0,
      "net_pnl": 13050.12,
      "net_pnl_in_atr": 0.9988,
      "total_statutory_charges": 1727.09
    },
    {
      "trade_id": 167,
      "symbol": "PAYTM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-13",
      "exit_date": "2025-06-20",
      "shares": 242,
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
      "rs_sector_63d": 20.50451754090171,
      "atr14": 31.68214285714287,
      "gross_gain": 547.6,
      "gross_loss": 0.0,
      "net_pnl": 80.17,
      "net_pnl_in_atr": 0.0105,
      "total_statutory_charges": 467.43
    },
    {
      "trade_id": 168,
      "symbol": "ONGC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-06-27",
      "exit_date": "2025-07-02",
      "shares": 2449,
      "buy_raw_price": 245.01,
      "buy_fill_price": 245.26,
      "low_t0": 241.54,
      "highest_high": 246.22,
      "sell_fill_price": 240.83,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.11441180075955422,
      "entry_oi_change_pct": -29.855150214592275,
      "rs_sector_63d": -7.098651429028929,
      "atr14": 5.490714285714282,
      "gross_gain": 0.0,
      "gross_loss": 10836.85,
      "net_pnl": -12160.49,
      "net_pnl_in_atr": -0.9043,
      "total_statutory_charges": 1323.64
    },
    {
      "trade_id": 169,
      "symbol": "KOTAKBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-07",
      "exit_date": "2025-07-08",
      "shares": 1820,
      "buy_raw_price": 426.0,
      "buy_fill_price": 426.43,
      "low_t0": 422.20000000000005,
      "highest_high": 448.3,
      "sell_fill_price": 447.33,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.46013710207422714,
      "entry_oi_change_pct": 1.0043041606886656,
      "rs_sector_63d": -11.869785406062471,
      "atr14": 7.114285714285714,
      "gross_gain": 38045.28,
      "gross_loss": 0.0,
      "net_pnl": 36281.02,
      "net_pnl_in_atr": 2.8021,
      "total_statutory_charges": 1764.26
    },
    {
      "trade_id": 170,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-09",
      "exit_date": "2025-07-10",
      "shares": 983,
      "buy_raw_price": 817.4,
      "buy_fill_price": 818.22,
      "low_t0": 809.5,
      "highest_high": 818.22,
      "sell_fill_price": 800.86,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5075210957557664,
      "entry_oi_change_pct": -0.451185562062014,
      "rs_sector_63d": 3.446741804774838,
      "atr14": 16.55714285714286,
      "gross_gain": 0.0,
      "gross_loss": 17062.32,
      "net_pnl": -18832.17,
      "net_pnl_in_atr": -1.1571,
      "total_statutory_charges": 1769.85
    },
    {
      "trade_id": 171,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-14",
      "exit_date": "2025-07-16",
      "shares": 423,
      "buy_raw_price": 1863.0,
      "buy_fill_price": 1864.86,
      "low_t0": 1846.2,
      "highest_high": 1915.0,
      "sell_fill_price": 1872.31,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.39618802869665537,
      "entry_oi_change_pct": 7.632369508073602,
      "rs_sector_63d": 27.343455789125787,
      "atr14": 44.250000000000014,
      "gross_gain": 3150.08,
      "gross_loss": 0.0,
      "net_pnl": 1393.66,
      "net_pnl_in_atr": 0.0745,
      "total_statutory_charges": 1756.42
    },
    {
      "trade_id": 172,
      "symbol": "ZEEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-14",
      "exit_date": "2025-07-16",
      "shares": 1535,
      "buy_raw_price": 136.91,
      "buy_fill_price": 137.05,
      "low_t0": 133.1,
      "highest_high": 146.99,
      "sell_fill_price": 143.11,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 0.0,
      "atr14": 5.213571428571429,
      "gross_gain": 9306.84,
      "gross_loss": 0.0,
      "net_pnl": 8829.66,
      "net_pnl_in_atr": 1.1033,
      "total_statutory_charges": 477.18
    },
    {
      "trade_id": 173,
      "symbol": "RELIANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-17",
      "exit_date": "2025-07-21",
      "shares": 536,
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
      "gross_loss": 13586.21,
      "net_pnl": -15345.74,
      "net_pnl_in_atr": -1.2773,
      "total_statutory_charges": 1759.53
    },
    {
      "trade_id": 174,
      "symbol": "KOTAKBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-22",
      "exit_date": "2025-07-25",
      "shares": 1749,
      "buy_raw_price": 434.40000000000003,
      "buy_fill_price": 434.83,
      "low_t0": 426.03999999999996,
      "highest_high": 435.96000000000004,
      "sell_fill_price": 426.46,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.07389617587275263,
      "entry_oi_change_pct": -2.3848829668062024,
      "rs_sector_63d": -6.472755815689582,
      "atr14": 7.947142857142847,
      "gross_gain": 0.0,
      "gross_loss": 14646.83,
      "net_pnl": -16321.88,
      "net_pnl_in_atr": -1.1743,
      "total_statutory_charges": 1675.05
    },
    {
      "trade_id": 175,
      "symbol": "ADANIGREEN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-29",
      "exit_date": "2025-07-31",
      "shares": 740,
      "buy_raw_price": 1007.0,
      "buy_fill_price": 1008.01,
      "low_t0": 979.0,
      "highest_high": 1024.5,
      "sell_fill_price": 980.83,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.06972806056373625,
      "entry_oi_change_pct": -25.33194271731718,
      "rs_sector_63d": 8.043322888673561,
      "atr14": 26.19999999999997,
      "gross_gain": 0.0,
      "gross_loss": 20110.98,
      "net_pnl": -21747.92,
      "net_pnl_in_atr": -1.1217,
      "total_statutory_charges": 1636.94
    },
    {
      "trade_id": 176,
      "symbol": "TATAPOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-07-29",
      "exit_date": "2025-08-01",
      "shares": 583,
      "buy_raw_price": 397.0,
      "buy_fill_price": 397.4,
      "low_t0": 393.5,
      "highest_high": 403.75,
      "sell_fill_price": 389.41,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2505010020033805,
      "entry_oi_change_pct": -32.02721020131533,
      "rs_sector_63d": 0.694901865756077,
      "atr14": 7.603571428571423,
      "gross_gain": 0.0,
      "gross_loss": 4656.42,
      "net_pnl": -5166.49,
      "net_pnl_in_atr": -1.1655,
      "total_statutory_charges": 510.07
    },
    {
      "trade_id": 177,
      "symbol": "ADANIPOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-08-05",
      "exit_date": "2025-08-06",
      "shares": 4657,
      "buy_raw_price": 116.80000000000001,
      "buy_fill_price": 116.92,
      "low_t0": 112.83,
      "highest_high": 116.92,
      "sell_fill_price": 113.62,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 7.80504013708976,
      "atr14": 3.190000000000003,
      "gross_gain": 0.0,
      "gross_loss": 15353.2,
      "net_pnl": -16547.37,
      "net_pnl_in_atr": -1.1139,
      "total_statutory_charges": 1194.17
    },
    {
      "trade_id": 178,
      "symbol": "TATASTEEL",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2025-08-05",
      "exit_date": "2025-08-07",
      "shares": 1071,
      "buy_raw_price": 159.56,
      "buy_fill_price": 159.72,
      "low_t0": 153.5,
      "highest_high": 160.14,
      "sell_fill_price": 156.85,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2632238656288263,
      "entry_oi_change_pct": -3.096042396256237,
      "rs_sector_63d": -1.5041384165258478,
      "atr14": 3.3921428571428516,
      "gross_gain": 0.0,
      "gross_loss": 3073.3,
      "net_pnl": -3450.29,
      "net_pnl_in_atr": -0.9497,
      "total_statutory_charges": 376.99
    },
    {
      "trade_id": 179,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-08-06",
      "exit_date": "2025-08-08",
      "shares": 238,
      "buy_raw_price": 985.55,
      "buy_fill_price": 986.54,
      "low_t0": 982.75,
      "highest_high": 1000.8,
      "sell_fill_price": 990.48,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.36913430420675564,
      "entry_oi_change_pct": -0.7168725636703024,
      "rs_sector_63d": -0.7220509283115955,
      "atr14": 13.167857142857144,
      "gross_gain": 938.78,
      "gross_loss": 0.0,
      "net_pnl": 415.99,
      "net_pnl_in_atr": 0.1327,
      "total_statutory_charges": 522.79
    },
    {
      "trade_id": 180,
      "symbol": "ADANIPOWER",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-08-08",
      "exit_date": "2025-08-18",
      "shares": 2581,
      "buy_raw_price": 116.4,
      "buy_fill_price": 116.52,
      "low_t0": 110.45,
      "highest_high": 120.30000000000001,
      "sell_fill_price": 119.63,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0,
      "entry_oi_change_pct": 0.0,
      "rs_sector_63d": 7.722813807697334,
      "atr14": 3.4900000000000055,
      "gross_gain": 8036.2,
      "gross_loss": 0.0,
      "net_pnl": 7359.52,
      "net_pnl_in_atr": 0.817,
      "total_statutory_charges": 676.68
    },
    {
      "trade_id": 181,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-08-13",
      "exit_date": "2025-08-19",
      "shares": 41,
      "buy_raw_price": 6827.0,
      "buy_fill_price": 6833.83,
      "low_t0": 6620.0,
      "highest_high": 7185.0,
      "sell_fill_price": 7086.91,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.11023737782022339,
      "entry_oi_change_pct": -2.293577981651376,
      "rs_sector_63d": 11.004335485574593,
      "atr14": 169.03571428571428,
      "gross_gain": 10376.4,
      "gross_loss": 0.0,
      "net_pnl": 9742.95,
      "net_pnl_in_atr": 1.4058,
      "total_statutory_charges": 633.45
    },
    {
      "trade_id": 182,
      "symbol": "VBL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-08-19",
      "exit_date": "2025-08-21",
      "shares": 708,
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
      "gross_gain": 11186.12,
      "gross_loss": 0.0,
      "net_pnl": 10386.36,
      "net_pnl_in_atr": 1.0014,
      "total_statutory_charges": 799.76
    },
    {
      "trade_id": 183,
      "symbol": "COALINDIA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-09-30",
      "exit_date": "2025-10-03",
      "shares": 1841,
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
      "gross_loss": 3644.63,
      "net_pnl": -5236.92,
      "net_pnl_in_atr": -0.594,
      "total_statutory_charges": 1592.29
    },
    {
      "trade_id": 184,
      "symbol": "POLYCAB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-20",
      "exit_date": "2025-10-21",
      "shares": 99,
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
      "gross_gain": 2980.89,
      "gross_loss": 0.0,
      "net_pnl": 1319.38,
      "net_pnl_in_atr": 0.0845,
      "total_statutory_charges": 1661.51
    },
    {
      "trade_id": 185,
      "symbol": "IDEA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-10-31",
      "exit_date": "2025-11-04",
      "shares": 86373,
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
      "gross_gain": 83027.77,
      "gross_loss": 0.0,
      "net_pnl": 81264.25,
      "net_pnl_in_atr": 1.8474,
      "total_statutory_charges": 1763.52
    },
    {
      "trade_id": 186,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-10",
      "exit_date": "2025-11-13",
      "shares": 124,
      "buy_raw_price": 1740.4,
      "buy_fill_price": 1742.14,
      "low_t0": 1715.0,
      "highest_high": 1832.0,
      "sell_fill_price": 1809.37,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.46546373979975025,
      "entry_oi_change_pct": -0.2623763803592538,
      "rs_sector_63d": 1.4453659053116186,
      "atr14": 41.63571428571428,
      "gross_gain": 8336.47,
      "gross_loss": 0.0,
      "net_pnl": 7847.73,
      "net_pnl_in_atr": 1.52,
      "total_statutory_charges": 488.74
    },
    {
      "trade_id": 187,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-07",
      "exit_date": "2025-11-14",
      "shares": 1037,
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
      "rs_sector_63d": -3.35744178546091,
      "atr14": 20.55000000000001,
      "gross_gain": 14063.28,
      "gross_loss": 0.0,
      "net_pnl": 12229.65,
      "net_pnl_in_atr": 0.5739,
      "total_statutory_charges": 1833.63
    },
    {
      "trade_id": 188,
      "symbol": "HDFCBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-17",
      "exit_date": "2025-11-21",
      "shares": 841,
      "buy_raw_price": 991.25,
      "buy_fill_price": 992.24,
      "low_t0": 976.05,
      "highest_high": 1011.6,
      "sell_fill_price": 996.2,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.14147130153582888,
      "entry_oi_change_pct": 0.5515285219035614,
      "rs_sector_63d": -11.904226151477737,
      "atr14": 13.421428571428562,
      "gross_gain": 3329.31,
      "gross_loss": 0.0,
      "net_pnl": 1471.28,
      "net_pnl_in_atr": 0.1303,
      "total_statutory_charges": 1858.03
    },
    {
      "trade_id": 189,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-18",
      "exit_date": "2025-11-24",
      "shares": 32,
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
      "gross_gain": 13443.68,
      "gross_loss": 0.0,
      "net_pnl": 12943.18,
      "net_pnl_in_atr": 2.8391,
      "total_statutory_charges": 500.5
    },
    {
      "trade_id": 190,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-11-26",
      "exit_date": "2025-12-02",
      "shares": 4161,
      "buy_raw_price": 203.16,
      "buy_fill_price": 203.36,
      "low_t0": 198.24,
      "highest_high": 215.96,
      "sell_fill_price": 212.13,
      "outcome_label": 1,
      "holding_days": 5,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": -0.07926285544397303,
      "entry_oi_change_pct": -66.57519209659715,
      "rs_sector_63d": -4.41668512705926,
      "atr14": 4.718571428571426,
      "gross_gain": 36478.82,
      "gross_loss": 0.0,
      "net_pnl": 34560.39,
      "net_pnl_in_atr": 1.7602,
      "total_statutory_charges": 1918.43
    },
    {
      "trade_id": 191,
      "symbol": "SBIN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-05",
      "exit_date": "2025-12-08",
      "shares": 243,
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
      "rs_sector_63d": 1.7757943295137437,
      "atr14": 13.860714285714298,
      "gross_gain": 3791.08,
      "gross_loss": 0.0,
      "net_pnl": 3274.21,
      "net_pnl_in_atr": 0.9721,
      "total_statutory_charges": 516.87
    },
    {
      "trade_id": 192,
      "symbol": "BPCL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-03",
      "exit_date": "2025-12-10",
      "shares": 2431,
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
      "gross_loss": 11107.24,
      "net_pnl": -13037.27,
      "net_pnl_in_atr": -0.6749,
      "total_statutory_charges": 1930.03
    },
    {
      "trade_id": 193,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-10",
      "exit_date": "2025-12-15",
      "shares": 1128,
      "buy_raw_price": 207.70000000000002,
      "buy_fill_price": 207.91,
      "low_t0": 200.94000000000003,
      "highest_high": 220.72,
      "sell_fill_price": 215.9,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2615518744538296,
      "entry_oi_change_pct": -1.5784460470812354,
      "rs_sector_63d": 2.7936166744740554,
      "atr14": 5.004285714285715,
      "gross_gain": 9015.31,
      "gross_loss": 0.0,
      "net_pnl": 8484.75,
      "net_pnl_in_atr": 1.5031,
      "total_statutory_charges": 530.56
    },
    {
      "trade_id": 194,
      "symbol": "SUNPHARMA",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-11",
      "exit_date": "2025-12-15",
      "shares": 261,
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
      "gross_loss": 667.64,
      "net_pnl": -1699.33,
      "net_pnl_in_atr": -0.2594,
      "total_statutory_charges": 1031.69
    },
    {
      "trade_id": 195,
      "symbol": "PERSISTENT",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2025-12-12",
      "exit_date": "2025-12-16",
      "shares": 39,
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
      "rs_sector_63d": 8.217536642585525,
      "atr14": 149.32142857142858,
      "gross_gain": 409.5,
      "gross_loss": 0.0,
      "net_pnl": -132.32,
      "net_pnl_in_atr": -0.0227,
      "total_statutory_charges": 541.82
    },
    {
      "trade_id": 196,
      "symbol": "BHEL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-22",
      "exit_date": "2025-12-26",
      "shares": 2742,
      "buy_raw_price": 276.0,
      "buy_fill_price": 276.28,
      "low_t0": 272.5,
      "highest_high": 285.6,
      "sell_fill_price": 277.38,
      "outcome_label": 1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.2538531278322575,
      "entry_oi_change_pct": -3.5523586779047704,
      "rs_sector_63d": 16.902010190371243,
      "atr14": 7.467857142857143,
      "gross_gain": 3027.17,
      "gross_loss": 0.0,
      "net_pnl": 1340.42,
      "net_pnl_in_atr": 0.0655,
      "total_statutory_charges": 1686.75
    },
    {
      "trade_id": 197,
      "symbol": "KOTAKBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2025-12-31",
      "exit_date": "2026-01-01",
      "shares": 2018,
      "buy_raw_price": 431.6,
      "buy_fill_price": 432.03,
      "low_t0": 427.78000000000003,
      "highest_high": 444.18000000000006,
      "sell_fill_price": 437.74,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": -0.018581316486212997,
      "entry_oi_change_pct": -73.56329963949953,
      "rs_sector_63d": -4.645808192388102,
      "atr14": 5.798571428571431,
      "gross_gain": 11519.55,
      "gross_loss": 0.0,
      "net_pnl": 9569.98,
      "net_pnl_in_atr": 0.8178,
      "total_statutory_charges": 1949.57
    },
    {
      "trade_id": 198,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-01-13",
      "exit_date": "2026-01-14",
      "shares": 294,
      "buy_raw_price": 791.0,
      "buy_fill_price": 791.79,
      "low_t0": 781.4,
      "highest_high": 811.45,
      "sell_fill_price": 794.95,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.28371477208210866,
      "entry_oi_change_pct": -0.5266274033218037,
      "rs_sector_63d": 0.9787803439222493,
      "atr14": 14.039285714285727,
      "gross_gain": 928.75,
      "gross_loss": 0.0,
      "net_pnl": 410.42,
      "net_pnl_in_atr": 0.0994,
      "total_statutory_charges": 518.33
    },
    {
      "trade_id": 199,
      "symbol": "CANBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-01-13",
      "exit_date": "2026-01-20",
      "shares": 5821,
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
      "rs_sector_63d": 9.434626091359956,
      "atr14": 3.4364285714285643,
      "gross_gain": 35385.92,
      "gross_loss": 0.0,
      "net_pnl": 33393.96,
      "net_pnl_in_atr": 1.6694,
      "total_statutory_charges": 1991.96
    },
    {
      "trade_id": 200,
      "symbol": "TITAN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-01-27",
      "exit_date": "2026-01-29",
      "shares": 178,
      "buy_raw_price": 4021.8,
      "buy_fill_price": 4025.82,
      "low_t0": 3980.0,
      "highest_high": 4040.0,
      "sell_fill_price": 3936.29,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": -0.0770799144661493,
      "entry_oi_change_pct": -73.80049921419986,
      "rs_sector_63d": 19.152803643852096,
      "atr14": 85.58571428571415,
      "gross_gain": 0.0,
      "gross_loss": 15936.66,
      "net_pnl": -17512.75,
      "net_pnl_in_atr": -1.1496,
      "total_statutory_charges": 1576.09
    },
    {
      "trade_id": 201,
      "symbol": "TITAN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-02-02",
      "exit_date": "2026-02-02",
      "shares": 155,
      "buy_raw_price": 4000.0,
      "buy_fill_price": 4004.0,
      "low_t0": 3909.8,
      "highest_high": 4004.0,
      "sell_fill_price": 3914.59,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.2237642681147949,
      "entry_oi_change_pct": -1.3702982039986444,
      "rs_sector_63d": 18.07212902993622,
      "atr14": 85.49285714285699,
      "gross_gain": 0.0,
      "gross_loss": 13858.55,
      "net_pnl": -15223.48,
      "net_pnl_in_atr": -1.1488,
      "total_statutory_charges": 1364.93
    },
    {
      "trade_id": 202,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-02-05",
      "exit_date": "2026-02-12",
      "shares": 863,
      "buy_raw_price": 815.05,
      "buy_fill_price": 815.87,
      "low_t0": 799.0,
      "highest_high": 829.55,
      "sell_fill_price": 787.74,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.1762596486960777,
      "entry_oi_change_pct": -0.08301051466519092,
      "rs_sector_63d": 14.221684606607708,
      "atr14": 27.339285714285705,
      "gross_gain": 0.0,
      "gross_loss": 24271.92,
      "net_pnl": -25811.57,
      "net_pnl_in_atr": -1.094,
      "total_statutory_charges": 1539.65
    },
    {
      "trade_id": 203,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-02-09",
      "exit_date": "2026-02-16",
      "shares": 1500,
      "buy_raw_price": 272.8,
      "buy_fill_price": 273.07,
      "low_t0": 256.1,
      "highest_high": 283.6,
      "sell_fill_price": 271.65,
      "outcome_label": -1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.0521570672824174,
      "entry_oi_change_pct": -0.5674635099413861,
      "rs_sector_63d": -2.725030024021052,
      "atr14": 13.368571428571432,
      "gross_gain": 0.0,
      "gross_loss": 2134.2,
      "net_pnl": -3042.33,
      "net_pnl_in_atr": -0.1517,
      "total_statutory_charges": 908.13
    },
    {
      "trade_id": 204,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-02-18",
      "exit_date": "2026-02-25",
      "shares": 2558,
      "buy_raw_price": 268.0,
      "buy_fill_price": 268.27,
      "low_t0": 264.12,
      "highest_high": 292.94,
      "sell_fill_price": 290.83,
      "outcome_label": 1,
      "holding_days": 6,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.08231068542320687,
      "entry_oi_change_pct": -2.8386935770658517,
      "rs_sector_63d": 1.6127325644965183,
      "atr14": 12.58428571428572,
      "gross_gain": 57713.6,
      "gross_loss": 0.0,
      "net_pnl": 56128.69,
      "net_pnl_in_atr": 1.7436,
      "total_statutory_charges": 1584.91
    },
    {
      "trade_id": 205,
      "symbol": "SHRIRAMFIN",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-03-04",
      "exit_date": "2026-03-04",
      "shares": 196,
      "buy_raw_price": 1042.3,
      "buy_fill_price": 1043.34,
      "low_t0": 1038.0,
      "highest_high": 1043.34,
      "sell_fill_price": 1020.63,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4560570071254531,
      "entry_oi_change_pct": -0.3299035666497485,
      "rs_sector_63d": 24.12668919313844,
      "atr14": 27.114285714285725,
      "gross_gain": 0.0,
      "gross_loss": 4451.61,
      "net_pnl": -4901.46,
      "net_pnl_in_atr": -0.9223,
      "total_statutory_charges": 449.85
    },
    {
      "trade_id": 206,
      "symbol": "AXISBANK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-03-05",
      "exit_date": "2026-03-06",
      "shares": 529,
      "buy_raw_price": 1354.9,
      "buy_fill_price": 1356.25,
      "low_t0": 1327.0,
      "highest_high": 1356.25,
      "sell_fill_price": 1329.36,
      "outcome_label": -1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.18500703026701326,
      "entry_oi_change_pct": 2.2005671564836295,
      "rs_sector_63d": 4.738706146521139,
      "atr14": 25.557142857142885,
      "gross_gain": 0.0,
      "gross_loss": 14227.4,
      "net_pnl": -15807.17,
      "net_pnl_in_atr": -1.1692,
      "total_statutory_charges": 1579.77
    },
    {
      "trade_id": 207,
      "symbol": "POWERGRID",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-03-05",
      "exit_date": "2026-03-09",
      "shares": 1432,
      "buy_raw_price": 292.0,
      "buy_fill_price": 292.29,
      "low_t0": 288.9,
      "highest_high": 302.75,
      "sell_fill_price": 285.21,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.39390306559208604,
      "entry_oi_change_pct": -1.3774803876326718,
      "rs_sector_63d": 9.993690198814603,
      "atr14": 7.075000000000005,
      "gross_gain": 0.0,
      "gross_loss": 10141.42,
      "net_pnl": -11061.14,
      "net_pnl_in_atr": -1.0918,
      "total_statutory_charges": 919.72
    },
    {
      "trade_id": 208,
      "symbol": "BAJAJ-AUTO",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-03-11",
      "exit_date": "2026-03-11",
      "shares": 63,
      "buy_raw_price": 9575.0,
      "buy_fill_price": 9584.57,
      "low_t0": 9349.0,
      "highest_high": 9666.0,
      "sell_fill_price": 9320.28,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.11966701352756298,
      "entry_oi_change_pct": -1.265164234871237,
      "rs_sector_63d": 10.745582717494978,
      "atr14": 254.96428571428572,
      "gross_gain": 0.0,
      "gross_loss": 16650.58,
      "net_pnl": -17975.3,
      "net_pnl_in_atr": -1.1191,
      "total_statutory_charges": 1324.72
    },
    {
      "trade_id": 209,
      "symbol": "VEDL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-04-27",
      "exit_date": "2026-04-30",
      "shares": 1666,
      "buy_raw_price": 289.7,
      "buy_fill_price": 289.99,
      "low_t0": 283.04,
      "highest_high": 312.0,
      "sell_fill_price": 289.21,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": true,
      "is_ratcheted": true,
      "entry_basis_pct": 0.07628823080629986,
      "entry_oi_change_pct": -21.71069458146078,
      "rs_sector_63d": -4.255368760593207,
      "atr14": 9.028571428571436,
      "gross_gain": 0.0,
      "gross_loss": 1298.98,
      "net_pnl": -2371.35,
      "net_pnl_in_atr": -0.1577,
      "total_statutory_charges": 1072.37
    },
    {
      "trade_id": 210,
      "symbol": "TITAN",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-08",
      "exit_date": "2026-05-08",
      "shares": 138,
      "buy_raw_price": 4314.0,
      "buy_fill_price": 4318.31,
      "low_t0": 4261.0,
      "highest_high": 4605.0,
      "sell_fill_price": 4219.92,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.24143934997091632,
      "entry_oi_change_pct": -0.8071950534007869,
      "rs_sector_63d": -5.843636556947223,
      "atr14": 94.16428571428585,
      "gross_gain": 0.0,
      "gross_loss": 13578.37,
      "net_pnl": -14888.72,
      "net_pnl_in_atr": -1.1458,
      "total_statutory_charges": 1310.35
    },
    {
      "trade_id": 211,
      "symbol": "ADANIPOWER",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-05-14",
      "exit_date": "2026-05-15",
      "shares": 892,
      "buy_raw_price": 216.4,
      "buy_fill_price": 216.62,
      "low_t0": 208.9,
      "highest_high": 229.0,
      "sell_fill_price": 217.48,
      "outcome_label": 1,
      "holding_days": 2,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.481600972551169,
      "entry_oi_change_pct": 8.136803532838485,
      "rs_sector_63d": 18.927304301514866,
      "atr14": 8.781428571428567,
      "gross_gain": 770.33,
      "gross_loss": 0.0,
      "net_pnl": 340.11,
      "net_pnl_in_atr": 0.0434,
      "total_statutory_charges": 430.22
    },
    {
      "trade_id": 212,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-14",
      "exit_date": "2026-05-18",
      "shares": 1724,
      "buy_raw_price": 393.7,
      "buy_fill_price": 394.09,
      "low_t0": 385.8,
      "highest_high": 398.55,
      "sell_fill_price": 384.79,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.44820079395454426,
      "entry_oi_change_pct": 0.5292586111229672,
      "rs_sector_63d": -14.05743897348762,
      "atr14": 8.917857142857153,
      "gross_gain": 0.0,
      "gross_loss": 16039.58,
      "net_pnl": -17532.93,
      "net_pnl_in_atr": -1.1404,
      "total_statutory_charges": 1493.35
    },
    {
      "trade_id": 213,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-20",
      "exit_date": "2026-05-27",
      "shares": 155,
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
      "gross_gain": 16164.95,
      "gross_loss": 0.0,
      "net_pnl": 14665.46,
      "net_pnl_in_atr": 0.6177,
      "total_statutory_charges": 1499.49
    },
    {
      "trade_id": 214,
      "symbol": "NTPC",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-05-26",
      "exit_date": "2026-05-29",
      "shares": 825,
      "buy_raw_price": 390.75,
      "buy_fill_price": 391.14,
      "low_t0": 386.45,
      "highest_high": 403.1,
      "sell_fill_price": 392.71,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.05127547750274987,
      "entry_oi_change_pct": -57.8607206333818,
      "rs_sector_63d": -16.888308981569136,
      "atr14": 8.471428571428586,
      "gross_gain": 1294.63,
      "gross_loss": 0.0,
      "net_pnl": 576.12,
      "net_pnl_in_atr": 0.0824,
      "total_statutory_charges": 718.51
    },
    {
      "trade_id": 215,
      "symbol": "APOLLOHOSP",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-06-03",
      "exit_date": "2026-06-09",
      "shares": 83,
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
      "gross_gain": 22586.83,
      "gross_loss": 0.0,
      "net_pnl": 21066.03,
      "net_pnl_in_atr": 1.3815,
      "total_statutory_charges": 1520.8
    },
    {
      "trade_id": 216,
      "symbol": "HINDALCO",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-06-10",
      "exit_date": "2026-06-10",
      "shares": 184,
      "buy_raw_price": 1066.9,
      "buy_fill_price": 1067.97,
      "low_t0": 1053.8,
      "highest_high": 1067.97,
      "sell_fill_price": 1039.68,
      "outcome_label": -1,
      "holding_days": 1,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.5572582892165345,
      "entry_oi_change_pct": 2.4098028963102736,
      "rs_sector_63d": 9.032875936331507,
      "atr14": 34.05714285714287,
      "gross_gain": 0.0,
      "gross_loss": 5204.79,
      "net_pnl": -5636.13,
      "net_pnl_in_atr": -0.8994,
      "total_statutory_charges": 431.34
    },
    {
      "trade_id": 217,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-03",
      "exit_date": "2026-07-08",
      "shares": 470,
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
      "rs_sector_63d": 31.687127549242263,
      "atr14": 54.250000000000036,
      "gross_gain": 2744.61,
      "gross_loss": 0.0,
      "net_pnl": 1214.78,
      "net_pnl_in_atr": 0.0476,
      "total_statutory_charges": 1529.83
    },
    {
      "trade_id": 218,
      "symbol": "HAL",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-09",
      "exit_date": "2026-07-13",
      "shares": 151,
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
      "gross_gain": 17997.69,
      "gross_loss": 0.0,
      "net_pnl": 16517.76,
      "net_pnl_in_atr": 1.1666,
      "total_statutory_charges": 1479.93
    },
    {
      "trade_id": 219,
      "symbol": "COFORGE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-07-27",
      "exit_date": "2026-07-28",
      "shares": 520,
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
      "rs_sector_63d": 22.472687811863157,
      "atr14": 50.27857142857145,
      "gross_gain": 77581.14,
      "gross_loss": 0.0,
      "net_pnl": 75770.71,
      "net_pnl_in_atr": 2.8981,
      "total_statutory_charges": 1810.43
    },
    {
      "trade_id": 220,
      "symbol": "ADANIENT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-13",
      "exit_date": "2026-08-18",
      "shares": 312,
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
      "gross_gain": 3729.59,
      "gross_loss": 0.0,
      "net_pnl": 1653.01,
      "net_pnl_in_atr": 0.0897,
      "total_statutory_charges": 2076.58
    },
    {
      "trade_id": 221,
      "symbol": "DIXON",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-14",
      "exit_date": "2026-08-19",
      "shares": 17,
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
      "gross_gain": 952.53,
      "gross_loss": 0.0,
      "net_pnl": 421.73,
      "net_pnl_in_atr": 0.0657,
      "total_statutory_charges": 530.8
    },
    {
      "trade_id": 222,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-19",
      "exit_date": "2026-08-24",
      "shares": 673,
      "buy_raw_price": 800.75,
      "buy_fill_price": 801.55,
      "low_t0": 789.95,
      "highest_high": 805.35,
      "sell_fill_price": 791.21,
      "outcome_label": -1,
      "holding_days": 4,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.4271356783914203,
      "entry_oi_change_pct": 1.641212673808981,
      "rs_sector_63d": 3.6665234004783827,
      "atr14": 17.72142857142857,
      "gross_gain": 0.0,
      "gross_loss": 6959.32,
      "net_pnl": -8151.0,
      "net_pnl_in_atr": -0.6834,
      "total_statutory_charges": 1191.68
    },
    {
      "trade_id": 223,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-08-28",
      "exit_date": "2026-08-31",
      "shares": 930,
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
      "gross_loss": 15556.11,
      "net_pnl": -17602.73,
      "net_pnl_in_atr": -1.2018,
      "total_statutory_charges": 2046.62
    },
    {
      "trade_id": 224,
      "symbol": "EICHERMOT",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-02",
      "exit_date": "2026-09-02",
      "shares": 37,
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
      "gross_loss": 4524.73,
      "net_pnl": -5167.03,
      "net_pnl_in_atr": -1.2193,
      "total_statutory_charges": 642.3
    },
    {
      "trade_id": 225,
      "symbol": "PNB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-01",
      "exit_date": "2026-09-04",
      "shares": 7511,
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
      "gross_gain": 16340.26,
      "gross_loss": 0.0,
      "net_pnl": 14410.25,
      "net_pnl_in_atr": 0.8595,
      "total_statutory_charges": 1930.01
    },
    {
      "trade_id": 226,
      "symbol": "BAJFINANCE",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-03",
      "exit_date": "2026-09-09",
      "shares": 275,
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
      "gross_loss": 5576.2,
      "net_pnl": -6217.15,
      "net_pnl_in_atr": -1.1749,
      "total_statutory_charges": 640.95
    },
    {
      "trade_id": 227,
      "symbol": "PNB",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-09-09",
      "exit_date": "2026-09-11",
      "shares": 3788,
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
      "gross_gain": 1760.47,
      "gross_loss": 0.0,
      "net_pnl": 787.42,
      "net_pnl_in_atr": 0.1007,
      "total_statutory_charges": 973.05
    },
    {
      "trade_id": 228,
      "symbol": "INDUSINDBK",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-09-09",
      "exit_date": "2026-09-11",
      "shares": 263,
      "buy_raw_price": 994.0,
      "buy_fill_price": 994.99,
      "low_t0": 988.3,
      "highest_high": 1010.0,
      "sell_fill_price": 977.56,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.6514984464261285,
      "entry_oi_change_pct": -0.3936375321336761,
      "rs_sector_63d": 11.98796084511082,
      "atr14": 20.564285714285727,
      "gross_gain": 0.0,
      "gross_loss": 4585.14,
      "net_pnl": -5161.97,
      "net_pnl_in_atr": -0.9544,
      "total_statutory_charges": 576.83
    },
    {
      "trade_id": 229,
      "symbol": "COFORGE",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-09-10",
      "exit_date": "2026-09-15",
      "shares": 142,
      "buy_raw_price": 1842.0,
      "buy_fill_price": 1843.84,
      "low_t0": 1780.7,
      "highest_high": 1893.6,
      "sell_fill_price": 1797.51,
      "outcome_label": -1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.44986449864474015,
      "entry_oi_change_pct": 8.59795728876509,
      "rs_sector_63d": 25.563831096290603,
      "atr14": 55.66428571428575,
      "gross_gain": 0.0,
      "gross_loss": 6579.14,
      "net_pnl": -7154.22,
      "net_pnl_in_atr": -0.9051,
      "total_statutory_charges": 575.08
    },
    {
      "trade_id": 230,
      "symbol": "COFORGE",
      "sleeve": "sleeve_b_tactical",
      "entry_date": "2026-09-17",
      "exit_date": "2026-09-21",
      "shares": 146,
      "buy_raw_price": 1766.8,
      "buy_fill_price": 1768.57,
      "low_t0": 1717.0,
      "highest_high": 1841.0,
      "sell_fill_price": 1812.19,
      "outcome_label": 1,
      "holding_days": 3,
      "is_gap_stop": false,
      "is_ratcheted": true,
      "entry_basis_pct": 0.15848757570602645,
      "entry_oi_change_pct": 5.304466393960557,
      "rs_sector_63d": 17.281532541007824,
      "atr14": 65.90714285714287,
      "gross_gain": 6368.99,
      "gross_loss": 0.0,
      "net_pnl": 5788.53,
      "net_pnl_in_atr": 0.6016,
      "total_statutory_charges": 580.46
    },
    {
      "trade_id": 231,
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
      "trade_id": 232,
      "symbol": "TECHM",
      "sleeve": "sleeve_a_swing",
      "entry_date": "2026-11-13",
      "exit_date": "2026-11-19",
      "shares": 776,
      "buy_raw_price": 886.0,
      "buy_fill_price": 886.89,
      "low_t0": 880.5,
      "highest_high": 896.4,
      "sell_fill_price": 862.23,
      "outcome_label": -1,
      "holding_days": 5,
      "is_gap_stop": false,
      "is_ratcheted": false,
      "entry_basis_pct": 0.32130777903008,
      "entry_oi_change_pct": 0.9231783712495879,
      "rs_sector_63d": 3.305257456625232,
      "atr14": 23.796428571428578,
      "gross_gain": 0.0,
      "gross_loss": 19133.06,
      "net_pnl": -20642.77,
      "net_pnl_in_atr": -1.1179,
      "total_statutory_charges": 1509.71
    }
  ]
};
window.PRELOADED_EQUITY = {
  "point_count": 1270,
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
      "equity": 513590.29
    },
    {
      "date": "2022-01-28",
      "equity": 515416.95
    },
    {
      "date": "2022-01-31",
      "equity": 517526.1
    },
    {
      "date": "2022-02-01",
      "equity": 523750.65
    },
    {
      "date": "2022-02-02",
      "equity": 522396.96
    },
    {
      "date": "2022-02-03",
      "equity": 518332.21
    },
    {
      "date": "2022-02-04",
      "equity": 518332.21
    },
    {
      "date": "2022-02-07",
      "equity": 518332.21
    },
    {
      "date": "2022-02-08",
      "equity": 518332.21
    },
    {
      "date": "2022-02-09",
      "equity": 518332.21
    },
    {
      "date": "2022-02-10",
      "equity": 518332.21
    },
    {
      "date": "2022-02-11",
      "equity": 518332.21
    },
    {
      "date": "2022-02-14",
      "equity": 518332.21
    },
    {
      "date": "2022-02-15",
      "equity": 518332.21
    },
    {
      "date": "2022-02-16",
      "equity": 518332.21
    },
    {
      "date": "2022-02-17",
      "equity": 518332.21
    },
    {
      "date": "2022-02-18",
      "equity": 518332.21
    },
    {
      "date": "2022-02-21",
      "equity": 518332.21
    },
    {
      "date": "2022-02-22",
      "equity": 518332.21
    },
    {
      "date": "2022-02-23",
      "equity": 518332.21
    },
    {
      "date": "2022-02-24",
      "equity": 518332.21
    },
    {
      "date": "2022-02-25",
      "equity": 518332.21
    },
    {
      "date": "2022-02-28",
      "equity": 518332.21
    },
    {
      "date": "2022-03-02",
      "equity": 518332.21
    },
    {
      "date": "2022-03-03",
      "equity": 518332.21
    },
    {
      "date": "2022-03-04",
      "equity": 518332.21
    },
    {
      "date": "2022-03-07",
      "equity": 518332.21
    },
    {
      "date": "2022-03-08",
      "equity": 518332.21
    },
    {
      "date": "2022-03-09",
      "equity": 518332.21
    },
    {
      "date": "2022-03-10",
      "equity": 518332.21
    },
    {
      "date": "2022-03-11",
      "equity": 518332.21
    },
    {
      "date": "2022-03-14",
      "equity": 518332.21
    },
    {
      "date": "2022-03-15",
      "equity": 518332.21
    },
    {
      "date": "2022-03-16",
      "equity": 518332.21
    },
    {
      "date": "2022-03-17",
      "equity": 518332.21
    },
    {
      "date": "2022-03-21",
      "equity": 525419.89
    },
    {
      "date": "2022-03-22",
      "equity": 524264.29
    },
    {
      "date": "2022-03-23",
      "equity": 526093.99
    },
    {
      "date": "2022-03-24",
      "equity": 527923.69
    },
    {
      "date": "2022-03-25",
      "equity": 523301.29
    },
    {
      "date": "2022-03-28",
      "equity": 524479.38
    },
    {
      "date": "2022-03-29",
      "equity": 524479.38
    },
    {
      "date": "2022-03-30",
      "equity": 524479.38
    },
    {
      "date": "2022-03-31",
      "equity": 524479.38
    },
    {
      "date": "2022-04-01",
      "equity": 524479.38
    },
    {
      "date": "2022-04-04",
      "equity": 533123.85
    },
    {
      "date": "2022-04-05",
      "equity": 532747.5
    },
    {
      "date": "2022-04-06",
      "equity": 529505.1
    },
    {
      "date": "2022-04-07",
      "equity": 525741.6
    },
    {
      "date": "2022-04-08",
      "equity": 529794.6
    },
    {
      "date": "2022-04-11",
      "equity": 525593.48
    },
    {
      "date": "2022-04-12",
      "equity": 525593.48
    },
    {
      "date": "2022-04-13",
      "equity": 525593.48
    },
    {
      "date": "2022-04-18",
      "equity": 525593.48
    },
    {
      "date": "2022-04-19",
      "equity": 525593.48
    },
    {
      "date": "2022-04-20",
      "equity": 525593.48
    },
    {
      "date": "2022-04-21",
      "equity": 525593.48
    },
    {
      "date": "2022-04-22",
      "equity": 519970.85
    },
    {
      "date": "2022-04-25",
      "equity": 512964.27
    },
    {
      "date": "2022-04-26",
      "equity": 512964.27
    },
    {
      "date": "2022-04-27",
      "equity": 512312.31
    },
    {
      "date": "2022-04-28",
      "equity": 514609.81
    },
    {
      "date": "2022-04-29",
      "equity": 513596.92
    },
    {
      "date": "2022-05-02",
      "equity": 511308.31
    },
    {
      "date": "2022-05-04",
      "equity": 496184.52
    },
    {
      "date": "2022-05-05",
      "equity": 496184.52
    },
    {
      "date": "2022-05-06",
      "equity": 496184.52
    },
    {
      "date": "2022-05-09",
      "equity": 496184.52
    },
    {
      "date": "2022-05-10",
      "equity": 496184.52
    },
    {
      "date": "2022-05-11",
      "equity": 496184.52
    },
    {
      "date": "2022-05-12",
      "equity": 496184.52
    },
    {
      "date": "2022-05-13",
      "equity": 496184.52
    },
    {
      "date": "2022-05-16",
      "equity": 496184.52
    },
    {
      "date": "2022-05-17",
      "equity": 496184.52
    },
    {
      "date": "2022-05-18",
      "equity": 496184.52
    },
    {
      "date": "2022-05-19",
      "equity": 496184.52
    },
    {
      "date": "2022-05-20",
      "equity": 496184.52
    },
    {
      "date": "2022-05-23",
      "equity": 496184.52
    },
    {
      "date": "2022-05-24",
      "equity": 496184.52
    },
    {
      "date": "2022-05-25",
      "equity": 496184.52
    },
    {
      "date": "2022-05-26",
      "equity": 496184.52
    },
    {
      "date": "2022-05-27",
      "equity": 496184.52
    },
    {
      "date": "2022-05-30",
      "equity": 496184.52
    },
    {
      "date": "2022-05-31",
      "equity": 496184.52
    },
    {
      "date": "2022-06-01",
      "equity": 496184.52
    },
    {
      "date": "2022-06-02",
      "equity": 496184.52
    },
    {
      "date": "2022-06-03",
      "equity": 496184.52
    },
    {
      "date": "2022-06-06",
      "equity": 496184.52
    },
    {
      "date": "2022-06-07",
      "equity": 496184.52
    },
    {
      "date": "2022-06-08",
      "equity": 496184.52
    },
    {
      "date": "2022-06-09",
      "equity": 496184.52
    },
    {
      "date": "2022-06-10",
      "equity": 496184.52
    },
    {
      "date": "2022-06-13",
      "equity": 496184.52
    },
    {
      "date": "2022-06-14",
      "equity": 496184.52
    },
    {
      "date": "2022-06-15",
      "equity": 496184.52
    },
    {
      "date": "2022-06-16",
      "equity": 496184.52
    },
    {
      "date": "2022-06-17",
      "equity": 496184.52
    },
    {
      "date": "2022-06-20",
      "equity": 496184.52
    },
    {
      "date": "2022-06-21",
      "equity": 496184.52
    },
    {
      "date": "2022-06-22",
      "equity": 496184.52
    },
    {
      "date": "2022-06-23",
      "equity": 496184.52
    },
    {
      "date": "2022-06-24",
      "equity": 496184.52
    },
    {
      "date": "2022-06-27",
      "equity": 496184.52
    },
    {
      "date": "2022-06-28",
      "equity": 496184.52
    },
    {
      "date": "2022-06-29",
      "equity": 496184.52
    },
    {
      "date": "2022-06-30",
      "equity": 496184.52
    },
    {
      "date": "2022-07-01",
      "equity": 496184.52
    },
    {
      "date": "2022-07-04",
      "equity": 496184.52
    },
    {
      "date": "2022-07-05",
      "equity": 496184.52
    },
    {
      "date": "2022-07-06",
      "equity": 496184.52
    },
    {
      "date": "2022-07-07",
      "equity": 496184.52
    },
    {
      "date": "2022-07-08",
      "equity": 496184.52
    },
    {
      "date": "2022-07-11",
      "equity": 496184.52
    },
    {
      "date": "2022-07-12",
      "equity": 496184.52
    },
    {
      "date": "2022-07-13",
      "equity": 496184.52
    },
    {
      "date": "2022-07-14",
      "equity": 496184.52
    },
    {
      "date": "2022-07-15",
      "equity": 496184.52
    },
    {
      "date": "2022-07-18",
      "equity": 496184.52
    },
    {
      "date": "2022-07-19",
      "equity": 496184.52
    },
    {
      "date": "2022-07-20",
      "equity": 496184.52
    },
    {
      "date": "2022-07-21",
      "equity": 496184.52
    },
    {
      "date": "2022-07-22",
      "equity": 496184.52
    },
    {
      "date": "2022-07-25",
      "equity": 496184.52
    },
    {
      "date": "2022-07-26",
      "equity": 496184.52
    },
    {
      "date": "2022-07-27",
      "equity": 496184.52
    },
    {
      "date": "2022-07-28",
      "equity": 496184.52
    },
    {
      "date": "2022-07-29",
      "equity": 496184.52
    },
    {
      "date": "2022-08-01",
      "equity": 496184.52
    },
    {
      "date": "2022-08-02",
      "equity": 496184.52
    },
    {
      "date": "2022-08-03",
      "equity": 496184.52
    },
    {
      "date": "2022-08-04",
      "equity": 496184.52
    },
    {
      "date": "2022-08-05",
      "equity": 496184.52
    },
    {
      "date": "2022-08-08",
      "equity": 496184.52
    },
    {
      "date": "2022-08-10",
      "equity": 496184.52
    },
    {
      "date": "2022-08-11",
      "equity": 496184.52
    },
    {
      "date": "2022-08-12",
      "equity": 496184.52
    },
    {
      "date": "2022-08-16",
      "equity": 496184.52
    },
    {
      "date": "2022-08-17",
      "equity": 496184.52
    },
    {
      "date": "2022-08-18",
      "equity": 496184.52
    },
    {
      "date": "2022-08-19",
      "equity": 496184.52
    },
    {
      "date": "2022-08-22",
      "equity": 496184.52
    },
    {
      "date": "2022-08-23",
      "equity": 496184.52
    },
    {
      "date": "2022-08-24",
      "equity": 498550.02
    },
    {
      "date": "2022-08-25",
      "equity": 496016.69
    },
    {
      "date": "2022-08-26",
      "equity": 499721.69
    },
    {
      "date": "2022-08-29",
      "equity": 492311.69
    },
    {
      "date": "2022-08-30",
      "equity": 512291.45
    },
    {
      "date": "2022-09-01",
      "equity": 505749.98
    },
    {
      "date": "2022-09-02",
      "equity": 505749.98
    },
    {
      "date": "2022-09-05",
      "equity": 505749.98
    },
    {
      "date": "2022-09-06",
      "equity": 508360.02
    },
    {
      "date": "2022-09-07",
      "equity": 507663.62
    },
    {
      "date": "2022-09-08",
      "equity": 508224.02
    },
    {
      "date": "2022-09-09",
      "equity": 505384.82
    },
    {
      "date": "2022-09-12",
      "equity": 508499.02
    },
    {
      "date": "2022-09-13",
      "equity": 510069.76
    },
    {
      "date": "2022-09-14",
      "equity": 510069.76
    },
    {
      "date": "2022-09-15",
      "equity": 510069.76
    },
    {
      "date": "2022-09-16",
      "equity": 507485.02
    },
    {
      "date": "2022-09-19",
      "equity": 511590.52
    },
    {
      "date": "2022-09-20",
      "equity": 518987.32
    },
    {
      "date": "2022-09-21",
      "equity": 510639.72
    },
    {
      "date": "2022-09-22",
      "equity": 510639.72
    },
    {
      "date": "2022-09-23",
      "equity": 510639.72
    },
    {
      "date": "2022-09-26",
      "equity": 510639.72
    },
    {
      "date": "2022-09-27",
      "equity": 509054.44
    },
    {
      "date": "2022-09-28",
      "equity": 507802.28
    },
    {
      "date": "2022-09-29",
      "equity": 507802.28
    },
    {
      "date": "2022-09-30",
      "equity": 507802.28
    },
    {
      "date": "2022-10-03",
      "equity": 507802.28
    },
    {
      "date": "2022-10-04",
      "equity": 507802.28
    },
    {
      "date": "2022-10-06",
      "equity": 507802.28
    },
    {
      "date": "2022-10-07",
      "equity": 507802.28
    },
    {
      "date": "2022-10-10",
      "equity": 507802.28
    },
    {
      "date": "2022-10-11",
      "equity": 504379.23
    },
    {
      "date": "2022-10-12",
      "equity": 505097.61
    },
    {
      "date": "2022-10-13",
      "equity": 500103.07
    },
    {
      "date": "2022-10-14",
      "equity": 504296.78
    },
    {
      "date": "2022-10-17",
      "equity": 506539.28
    },
    {
      "date": "2022-10-18",
      "equity": 508294.28
    },
    {
      "date": "2022-10-19",
      "equity": 506890.93
    },
    {
      "date": "2022-10-20",
      "equity": 506890.93
    },
    {
      "date": "2022-10-21",
      "equity": 506890.93
    },
    {
      "date": "2022-10-24",
      "equity": 506890.93
    },
    {
      "date": "2022-10-25",
      "equity": 506890.93
    },
    {
      "date": "2022-10-27",
      "equity": 506890.93
    },
    {
      "date": "2022-10-28",
      "equity": 506890.93
    },
    {
      "date": "2022-10-31",
      "equity": 510892.21
    },
    {
      "date": "2022-11-01",
      "equity": 515029.81
    },
    {
      "date": "2022-11-02",
      "equity": 512917.33
    },
    {
      "date": "2022-11-03",
      "equity": 513090.13
    },
    {
      "date": "2022-11-04",
      "equity": 527221.23
    },
    {
      "date": "2022-11-07",
      "equity": 533370.03
    },
    {
      "date": "2022-11-09",
      "equity": 533955.63
    },
    {
      "date": "2022-11-10",
      "equity": 533916.1
    },
    {
      "date": "2022-11-11",
      "equity": 533916.1
    },
    {
      "date": "2022-11-14",
      "equity": 533759.3
    },
    {
      "date": "2022-11-15",
      "equity": 537186.5
    },
    {
      "date": "2022-11-16",
      "equity": 535730.5
    },
    {
      "date": "2022-11-17",
      "equity": 536984.9
    },
    {
      "date": "2022-11-18",
      "equity": 537432.9
    },
    {
      "date": "2022-11-21",
      "equity": 541048.01
    },
    {
      "date": "2022-11-22",
      "equity": 541379.69
    },
    {
      "date": "2022-11-23",
      "equity": 544345.88
    },
    {
      "date": "2022-11-24",
      "equity": 559337.11
    },
    {
      "date": "2022-11-25",
      "equity": 559322.07
    },
    {
      "date": "2022-11-28",
      "equity": 563049.52
    },
    {
      "date": "2022-11-29",
      "equity": 563049.52
    },
    {
      "date": "2022-11-30",
      "equity": 567554.98
    },
    {
      "date": "2022-12-01",
      "equity": 575361.5
    },
    {
      "date": "2022-12-02",
      "equity": 578510.9
    },
    {
      "date": "2022-12-05",
      "equity": 586487.78
    },
    {
      "date": "2022-12-06",
      "equity": 583257.64
    },
    {
      "date": "2022-12-07",
      "equity": 583257.64
    },
    {
      "date": "2022-12-08",
      "equity": 583257.64
    },
    {
      "date": "2022-12-09",
      "equity": 583257.64
    },
    {
      "date": "2022-12-12",
      "equity": 583257.64
    },
    {
      "date": "2022-12-13",
      "equity": 581322.2
    },
    {
      "date": "2022-12-14",
      "equity": 590256.52
    },
    {
      "date": "2022-12-15",
      "equity": 584229.31
    },
    {
      "date": "2022-12-16",
      "equity": 582986.95
    },
    {
      "date": "2022-12-19",
      "equity": 585570.27
    },
    {
      "date": "2022-12-20",
      "equity": 588199.35
    },
    {
      "date": "2022-12-21",
      "equity": 581603.35
    },
    {
      "date": "2022-12-22",
      "equity": 582510.04
    },
    {
      "date": "2022-12-23",
      "equity": 571157.17
    },
    {
      "date": "2022-12-26",
      "equity": 572971.57
    },
    {
      "date": "2022-12-27",
      "equity": 571333.18
    },
    {
      "date": "2022-12-28",
      "equity": 576828.34
    },
    {
      "date": "2022-12-29",
      "equity": 579894.7
    },
    {
      "date": "2022-12-30",
      "equity": 587272.18
    },
    {
      "date": "2023-01-02",
      "equity": 589002.7
    },
    {
      "date": "2023-01-03",
      "equity": 588750.63
    },
    {
      "date": "2023-01-04",
      "equity": 588750.63
    },
    {
      "date": "2023-01-05",
      "equity": 588750.63
    },
    {
      "date": "2023-01-06",
      "equity": 580173.55
    },
    {
      "date": "2023-01-09",
      "equity": 590255.78
    },
    {
      "date": "2023-01-10",
      "equity": 582443.47
    },
    {
      "date": "2023-01-11",
      "equity": 569904.8
    },
    {
      "date": "2023-01-12",
      "equity": 571295.5
    },
    {
      "date": "2023-01-13",
      "equity": 576908.62
    },
    {
      "date": "2023-01-16",
      "equity": 574082.13
    },
    {
      "date": "2023-01-17",
      "equity": 571746.48
    },
    {
      "date": "2023-01-18",
      "equity": 570257.08
    },
    {
      "date": "2023-01-19",
      "equity": 571434.91
    },
    {
      "date": "2023-01-20",
      "equity": 569014.87
    },
    {
      "date": "2023-01-23",
      "equity": 573629.83
    },
    {
      "date": "2023-01-24",
      "equity": 570365.59
    },
    {
      "date": "2023-01-25",
      "equity": 560286.83
    },
    {
      "date": "2023-01-27",
      "equity": 560286.83
    },
    {
      "date": "2023-01-30",
      "equity": 564103.64
    },
    {
      "date": "2023-01-31",
      "equity": 562881.89
    },
    {
      "date": "2023-02-01",
      "equity": 562039.98
    },
    {
      "date": "2023-02-02",
      "equity": 556601.48
    },
    {
      "date": "2023-02-03",
      "equity": 556601.48
    },
    {
      "date": "2023-02-06",
      "equity": 556601.48
    },
    {
      "date": "2023-02-07",
      "equity": 556601.48
    },
    {
      "date": "2023-02-08",
      "equity": 556601.48
    },
    {
      "date": "2023-02-09",
      "equity": 556601.48
    },
    {
      "date": "2023-02-10",
      "equity": 556601.48
    },
    {
      "date": "2023-02-13",
      "equity": 556601.48
    },
    {
      "date": "2023-02-14",
      "equity": 556601.48
    },
    {
      "date": "2023-02-15",
      "equity": 556601.48
    },
    {
      "date": "2023-02-16",
      "equity": 562319.83
    },
    {
      "date": "2023-02-17",
      "equity": 560268.55
    },
    {
      "date": "2023-02-20",
      "equity": 570960.44
    },
    {
      "date": "2023-02-21",
      "equity": 566668.13
    },
    {
      "date": "2023-02-22",
      "equity": 566668.13
    },
    {
      "date": "2023-02-23",
      "equity": 566668.13
    },
    {
      "date": "2023-02-24",
      "equity": 566668.13
    },
    {
      "date": "2023-02-27",
      "equity": 566668.13
    },
    {
      "date": "2023-02-28",
      "equity": 566668.13
    },
    {
      "date": "2023-03-01",
      "equity": 566668.13
    },
    {
      "date": "2023-03-02",
      "equity": 566668.13
    },
    {
      "date": "2023-03-03",
      "equity": 566668.13
    },
    {
      "date": "2023-03-06",
      "equity": 566668.13
    },
    {
      "date": "2023-03-08",
      "equity": 566668.13
    },
    {
      "date": "2023-03-09",
      "equity": 566668.13
    },
    {
      "date": "2023-03-10",
      "equity": 566668.13
    },
    {
      "date": "2023-03-13",
      "equity": 566668.13
    },
    {
      "date": "2023-03-14",
      "equity": 566668.13
    },
    {
      "date": "2023-03-15",
      "equity": 566668.13
    },
    {
      "date": "2023-03-16",
      "equity": 566668.13
    },
    {
      "date": "2023-03-17",
      "equity": 566668.13
    },
    {
      "date": "2023-03-20",
      "equity": 566668.13
    },
    {
      "date": "2023-03-21",
      "equity": 566668.13
    },
    {
      "date": "2023-03-22",
      "equity": 566668.13
    },
    {
      "date": "2023-03-23",
      "equity": 566668.13
    },
    {
      "date": "2023-03-24",
      "equity": 566668.13
    },
    {
      "date": "2023-03-27",
      "equity": 566668.13
    },
    {
      "date": "2023-03-28",
      "equity": 566668.13
    },
    {
      "date": "2023-03-29",
      "equity": 566668.13
    },
    {
      "date": "2023-03-31",
      "equity": 566668.13
    },
    {
      "date": "2023-04-03",
      "equity": 566668.13
    },
    {
      "date": "2023-04-05",
      "equity": 566668.13
    },
    {
      "date": "2023-04-06",
      "equity": 566668.13
    },
    {
      "date": "2023-04-10",
      "equity": 566668.13
    },
    {
      "date": "2023-04-11",
      "equity": 566668.13
    },
    {
      "date": "2023-04-12",
      "equity": 566668.13
    },
    {
      "date": "2023-04-13",
      "equity": 566668.13
    },
    {
      "date": "2023-04-17",
      "equity": 566668.13
    },
    {
      "date": "2023-04-18",
      "equity": 566668.13
    },
    {
      "date": "2023-04-19",
      "equity": 566668.13
    },
    {
      "date": "2023-04-20",
      "equity": 566668.13
    },
    {
      "date": "2023-04-21",
      "equity": 566668.13
    },
    {
      "date": "2023-04-24",
      "equity": 566668.13
    },
    {
      "date": "2023-04-25",
      "equity": 566668.13
    },
    {
      "date": "2023-04-26",
      "equity": 566668.13
    },
    {
      "date": "2023-04-27",
      "equity": 566668.13
    },
    {
      "date": "2023-04-28",
      "equity": 566668.13
    },
    {
      "date": "2023-05-02",
      "equity": 566668.13
    },
    {
      "date": "2023-05-03",
      "equity": 566668.13
    },
    {
      "date": "2023-05-04",
      "equity": 566668.13
    },
    {
      "date": "2023-05-05",
      "equity": 566668.13
    },
    {
      "date": "2023-05-08",
      "equity": 566668.13
    },
    {
      "date": "2023-05-09",
      "equity": 566668.13
    },
    {
      "date": "2023-05-10",
      "equity": 566668.13
    },
    {
      "date": "2023-05-11",
      "equity": 563503.25
    },
    {
      "date": "2023-05-12",
      "equity": 562516.27
    },
    {
      "date": "2023-05-15",
      "equity": 577749.59
    },
    {
      "date": "2023-05-16",
      "equity": 585046.09
    },
    {
      "date": "2023-05-17",
      "equity": 582198.49
    },
    {
      "date": "2023-05-18",
      "equity": 582198.49
    },
    {
      "date": "2023-05-19",
      "equity": 582198.49
    },
    {
      "date": "2023-05-22",
      "equity": 584790.31
    },
    {
      "date": "2023-05-23",
      "equity": 593090.12
    },
    {
      "date": "2023-05-24",
      "equity": 597372.46
    },
    {
      "date": "2023-05-25",
      "equity": 605703.31
    },
    {
      "date": "2023-05-26",
      "equity": 610696.38
    },
    {
      "date": "2023-05-29",
      "equity": 611776.47
    },
    {
      "date": "2023-05-30",
      "equity": 611056.26
    },
    {
      "date": "2023-05-31",
      "equity": 611056.26
    },
    {
      "date": "2023-06-01",
      "equity": 610683.48
    },
    {
      "date": "2023-06-02",
      "equity": 612884.77
    },
    {
      "date": "2023-06-05",
      "equity": 614628.62
    },
    {
      "date": "2023-06-06",
      "equity": 614952.42
    },
    {
      "date": "2023-06-07",
      "equity": 624030.79
    },
    {
      "date": "2023-06-08",
      "equity": 627516.78
    },
    {
      "date": "2023-06-09",
      "equity": 627516.78
    },
    {
      "date": "2023-06-12",
      "equity": 627516.78
    },
    {
      "date": "2023-06-13",
      "equity": 630172.46
    },
    {
      "date": "2023-06-14",
      "equity": 630172.46
    },
    {
      "date": "2023-06-15",
      "equity": 642339.18
    },
    {
      "date": "2023-06-16",
      "equity": 645925.67
    },
    {
      "date": "2023-06-19",
      "equity": 634023.91
    },
    {
      "date": "2023-06-20",
      "equity": 632559.14
    },
    {
      "date": "2023-06-21",
      "equity": 629539.44
    },
    {
      "date": "2023-06-22",
      "equity": 624847.72
    },
    {
      "date": "2023-06-23",
      "equity": 615183.52
    },
    {
      "date": "2023-06-26",
      "equity": 620332.76
    },
    {
      "date": "2023-06-27",
      "equity": 614556.54
    },
    {
      "date": "2023-06-28",
      "equity": 615479.4
    },
    {
      "date": "2023-06-30",
      "equity": 606256.68
    },
    {
      "date": "2023-07-03",
      "equity": 603566.72
    },
    {
      "date": "2023-07-04",
      "equity": 600972.83
    },
    {
      "date": "2023-07-05",
      "equity": 596636.07
    },
    {
      "date": "2023-07-06",
      "equity": 596636.07
    },
    {
      "date": "2023-07-07",
      "equity": 593306.37
    },
    {
      "date": "2023-07-10",
      "equity": 592701.37
    },
    {
      "date": "2023-07-11",
      "equity": 608964.87
    },
    {
      "date": "2023-07-12",
      "equity": 603459.37
    },
    {
      "date": "2023-07-13",
      "equity": 597236.51
    },
    {
      "date": "2023-07-14",
      "equity": 599744.79
    },
    {
      "date": "2023-07-17",
      "equity": 597489.13
    },
    {
      "date": "2023-07-18",
      "equity": 598284.53
    },
    {
      "date": "2023-07-19",
      "equity": 606896.43
    },
    {
      "date": "2023-07-20",
      "equity": 605769.33
    },
    {
      "date": "2023-07-21",
      "equity": 605769.33
    },
    {
      "date": "2023-07-24",
      "equity": 605769.33
    },
    {
      "date": "2023-07-25",
      "equity": 605769.33
    },
    {
      "date": "2023-07-26",
      "equity": 605769.33
    },
    {
      "date": "2023-07-27",
      "equity": 605769.33
    },
    {
      "date": "2023-07-28",
      "equity": 605769.33
    },
    {
      "date": "2023-07-31",
      "equity": 609002.67
    },
    {
      "date": "2023-08-01",
      "equity": 609208.52
    },
    {
      "date": "2023-08-02",
      "equity": 605767.02
    },
    {
      "date": "2023-08-03",
      "equity": 605767.02
    },
    {
      "date": "2023-08-04",
      "equity": 600880.74
    },
    {
      "date": "2023-08-07",
      "equity": 601139.04
    },
    {
      "date": "2023-08-08",
      "equity": 604125.24
    },
    {
      "date": "2023-08-09",
      "equity": 608688.55
    },
    {
      "date": "2023-08-10",
      "equity": 608688.55
    },
    {
      "date": "2023-08-11",
      "equity": 608688.55
    },
    {
      "date": "2023-08-14",
      "equity": 608688.55
    },
    {
      "date": "2023-08-16",
      "equity": 614071.54
    },
    {
      "date": "2023-08-17",
      "equity": 612217.46
    },
    {
      "date": "2023-08-18",
      "equity": 611957.42
    },
    {
      "date": "2023-08-21",
      "equity": 615676.68
    },
    {
      "date": "2023-08-22",
      "equity": 617383.76
    },
    {
      "date": "2023-08-23",
      "equity": 615381.28
    },
    {
      "date": "2023-08-24",
      "equity": 614121.87
    },
    {
      "date": "2023-08-25",
      "equity": 614121.87
    },
    {
      "date": "2023-08-28",
      "equity": 614121.87
    },
    {
      "date": "2023-08-29",
      "equity": 614121.87
    },
    {
      "date": "2023-08-30",
      "equity": 614121.87
    },
    {
      "date": "2023-08-31",
      "equity": 614121.87
    },
    {
      "date": "2023-09-01",
      "equity": 614121.87
    },
    {
      "date": "2023-09-04",
      "equity": 614121.87
    },
    {
      "date": "2023-09-05",
      "equity": 615988.02
    },
    {
      "date": "2023-09-06",
      "equity": 616465.77
    },
    {
      "date": "2023-09-07",
      "equity": 619000.77
    },
    {
      "date": "2023-09-08",
      "equity": 620911.77
    },
    {
      "date": "2023-09-11",
      "equity": 639563.52
    },
    {
      "date": "2023-09-12",
      "equity": 631572.38
    },
    {
      "date": "2023-09-13",
      "equity": 631572.38
    },
    {
      "date": "2023-09-14",
      "equity": 638976.92
    },
    {
      "date": "2023-09-15",
      "equity": 638887.22
    },
    {
      "date": "2023-09-18",
      "equity": 636426.32
    },
    {
      "date": "2023-09-20",
      "equity": 648309.62
    },
    {
      "date": "2023-09-21",
      "equity": 643283.16
    },
    {
      "date": "2023-09-22",
      "equity": 643283.16
    },
    {
      "date": "2023-09-25",
      "equity": 643283.16
    },
    {
      "date": "2023-09-26",
      "equity": 643283.16
    },
    {
      "date": "2023-09-27",
      "equity": 647844.36
    },
    {
      "date": "2023-09-28",
      "equity": 644003.18
    },
    {
      "date": "2023-09-29",
      "equity": 644003.18
    },
    {
      "date": "2023-10-03",
      "equity": 644003.18
    },
    {
      "date": "2023-10-04",
      "equity": 644003.18
    },
    {
      "date": "2023-10-05",
      "equity": 642720.61
    },
    {
      "date": "2023-10-06",
      "equity": 645641.14
    },
    {
      "date": "2023-10-09",
      "equity": 640556.86
    },
    {
      "date": "2023-10-10",
      "equity": 640116.46
    },
    {
      "date": "2023-10-11",
      "equity": 635580.34
    },
    {
      "date": "2023-10-12",
      "equity": 636405.45
    },
    {
      "date": "2023-10-13",
      "equity": 636405.45
    },
    {
      "date": "2023-10-16",
      "equity": 640230.75
    },
    {
      "date": "2023-10-17",
      "equity": 649320.17
    },
    {
      "date": "2023-10-18",
      "equity": 640632.9
    },
    {
      "date": "2023-10-19",
      "equity": 630614.25
    },
    {
      "date": "2023-10-20",
      "equity": 630614.25
    },
    {
      "date": "2023-10-23",
      "equity": 630160.35
    },
    {
      "date": "2023-10-25",
      "equity": 622704.9
    },
    {
      "date": "2023-10-26",
      "equity": 618443.61
    },
    {
      "date": "2023-10-27",
      "equity": 627144.44
    },
    {
      "date": "2023-10-30",
      "equity": 622671.08
    },
    {
      "date": "2023-10-31",
      "equity": 618763.54
    },
    {
      "date": "2023-11-01",
      "equity": 618763.54
    },
    {
      "date": "2023-11-02",
      "equity": 618790.54
    },
    {
      "date": "2023-11-03",
      "equity": 621874.54
    },
    {
      "date": "2023-11-06",
      "equity": 620767.26
    },
    {
      "date": "2023-11-07",
      "equity": 620767.26
    },
    {
      "date": "2023-11-08",
      "equity": 620767.26
    },
    {
      "date": "2023-11-09",
      "equity": 620767.26
    },
    {
      "date": "2023-11-10",
      "equity": 620767.26
    },
    {
      "date": "2023-11-13",
      "equity": 620767.26
    },
    {
      "date": "2023-11-15",
      "equity": 620767.26
    },
    {
      "date": "2023-11-16",
      "equity": 620767.26
    },
    {
      "date": "2023-11-17",
      "equity": 620767.26
    },
    {
      "date": "2023-11-20",
      "equity": 620767.26
    },
    {
      "date": "2023-11-21",
      "equity": 620767.26
    },
    {
      "date": "2023-11-22",
      "equity": 620767.26
    },
    {
      "date": "2023-11-23",
      "equity": 620767.26
    },
    {
      "date": "2023-11-24",
      "equity": 620767.26
    },
    {
      "date": "2023-11-28",
      "equity": 620767.26
    },
    {
      "date": "2023-11-29",
      "equity": 622368.56
    },
    {
      "date": "2023-11-30",
      "equity": 630219.71
    },
    {
      "date": "2023-12-01",
      "equity": 629275.66
    },
    {
      "date": "2023-12-04",
      "equity": 649363.21
    },
    {
      "date": "2023-12-05",
      "equity": 649363.21
    },
    {
      "date": "2023-12-06",
      "equity": 649363.21
    },
    {
      "date": "2023-12-07",
      "equity": 649363.21
    },
    {
      "date": "2023-12-08",
      "equity": 649363.21
    },
    {
      "date": "2023-12-11",
      "equity": 649363.21
    },
    {
      "date": "2023-12-12",
      "equity": 649363.21
    },
    {
      "date": "2023-12-13",
      "equity": 649363.21
    },
    {
      "date": "2023-12-14",
      "equity": 649363.21
    },
    {
      "date": "2023-12-15",
      "equity": 649363.21
    },
    {
      "date": "2023-12-18",
      "equity": 649363.21
    },
    {
      "date": "2023-12-19",
      "equity": 649363.21
    },
    {
      "date": "2023-12-20",
      "equity": 649363.21
    },
    {
      "date": "2023-12-21",
      "equity": 649363.21
    },
    {
      "date": "2023-12-22",
      "equity": 649363.21
    },
    {
      "date": "2023-12-26",
      "equity": 649363.21
    },
    {
      "date": "2023-12-27",
      "equity": 649363.21
    },
    {
      "date": "2023-12-28",
      "equity": 649363.21
    },
    {
      "date": "2023-12-29",
      "equity": 649363.21
    },
    {
      "date": "2024-01-01",
      "equity": 649363.21
    },
    {
      "date": "2024-01-02",
      "equity": 649363.21
    },
    {
      "date": "2024-01-03",
      "equity": 649363.21
    },
    {
      "date": "2024-01-04",
      "equity": 653104.31
    },
    {
      "date": "2024-01-05",
      "equity": 658519.01
    },
    {
      "date": "2024-01-08",
      "equity": 651687.41
    },
    {
      "date": "2024-01-09",
      "equity": 650753.66
    },
    {
      "date": "2024-01-10",
      "equity": 654224.84
    },
    {
      "date": "2024-01-11",
      "equity": 651499.43
    },
    {
      "date": "2024-01-12",
      "equity": 647662.11
    },
    {
      "date": "2024-01-15",
      "equity": 647662.11
    },
    {
      "date": "2024-01-16",
      "equity": 647662.11
    },
    {
      "date": "2024-01-17",
      "equity": 647662.11
    },
    {
      "date": "2024-01-18",
      "equity": 645095.9
    },
    {
      "date": "2024-01-19",
      "equity": 656378.12
    },
    {
      "date": "2024-01-23",
      "equity": 647557.18
    },
    {
      "date": "2024-01-24",
      "equity": 646085.74
    },
    {
      "date": "2024-01-25",
      "equity": 641881.54
    },
    {
      "date": "2024-01-29",
      "equity": 652083.22
    },
    {
      "date": "2024-01-30",
      "equity": 651112.06
    },
    {
      "date": "2024-01-31",
      "equity": 652339.55
    },
    {
      "date": "2024-02-01",
      "equity": 653920.16
    },
    {
      "date": "2024-02-02",
      "equity": 655900.91
    },
    {
      "date": "2024-02-05",
      "equity": 653068.78
    },
    {
      "date": "2024-02-06",
      "equity": 653068.78
    },
    {
      "date": "2024-02-07",
      "equity": 650823.14
    },
    {
      "date": "2024-02-08",
      "equity": 669106.94
    },
    {
      "date": "2024-02-09",
      "equity": 666244.64
    },
    {
      "date": "2024-02-12",
      "equity": 666244.64
    },
    {
      "date": "2024-02-13",
      "equity": 666244.64
    },
    {
      "date": "2024-02-14",
      "equity": 666244.64
    },
    {
      "date": "2024-02-15",
      "equity": 664924.16
    },
    {
      "date": "2024-02-16",
      "equity": 668568.71
    },
    {
      "date": "2024-02-19",
      "equity": 669209.96
    },
    {
      "date": "2024-02-20",
      "equity": 674174.21
    },
    {
      "date": "2024-02-21",
      "equity": 669779.36
    },
    {
      "date": "2024-02-22",
      "equity": 670556.68
    },
    {
      "date": "2024-02-23",
      "equity": 668450.13
    },
    {
      "date": "2024-02-26",
      "equity": 665545.63
    },
    {
      "date": "2024-02-27",
      "equity": 663360.99
    },
    {
      "date": "2024-02-28",
      "equity": 663360.99
    },
    {
      "date": "2024-02-29",
      "equity": 663360.99
    },
    {
      "date": "2024-03-01",
      "equity": 671373.47
    },
    {
      "date": "2024-03-04",
      "equity": 683138.37
    },
    {
      "date": "2024-03-05",
      "equity": 686328.27
    },
    {
      "date": "2024-03-06",
      "equity": 686136.27
    },
    {
      "date": "2024-03-07",
      "equity": 682838.57
    },
    {
      "date": "2024-03-11",
      "equity": 675161.31
    },
    {
      "date": "2024-03-12",
      "equity": 673714.29
    },
    {
      "date": "2024-03-13",
      "equity": 658689.02
    },
    {
      "date": "2024-03-14",
      "equity": 661027.76
    },
    {
      "date": "2024-03-15",
      "equity": 665903.08
    },
    {
      "date": "2024-03-18",
      "equity": 660411.46
    },
    {
      "date": "2024-03-19",
      "equity": 649246.87
    },
    {
      "date": "2024-03-20",
      "equity": 650273.91
    },
    {
      "date": "2024-03-21",
      "equity": 667308.65
    },
    {
      "date": "2024-03-22",
      "equity": 661762.94
    },
    {
      "date": "2024-03-26",
      "equity": 659016.49
    },
    {
      "date": "2024-03-27",
      "equity": 655701.33
    },
    {
      "date": "2024-03-28",
      "equity": 655701.33
    },
    {
      "date": "2024-04-01",
      "equity": 655701.33
    },
    {
      "date": "2024-04-02",
      "equity": 655701.33
    },
    {
      "date": "2024-04-03",
      "equity": 655701.33
    },
    {
      "date": "2024-04-04",
      "equity": 660823.33
    },
    {
      "date": "2024-04-05",
      "equity": 655357.17
    },
    {
      "date": "2024-04-08",
      "equity": 658578.57
    },
    {
      "date": "2024-04-09",
      "equity": 652060.77
    },
    {
      "date": "2024-04-10",
      "equity": 663062.55
    },
    {
      "date": "2024-04-12",
      "equity": 665117.93
    },
    {
      "date": "2024-04-15",
      "equity": 665117.93
    },
    {
      "date": "2024-04-16",
      "equity": 665117.93
    },
    {
      "date": "2024-04-18",
      "equity": 665117.93
    },
    {
      "date": "2024-04-19",
      "equity": 665117.93
    },
    {
      "date": "2024-04-22",
      "equity": 675280.46
    },
    {
      "date": "2024-04-23",
      "equity": 676573.22
    },
    {
      "date": "2024-04-24",
      "equity": 673233.59
    },
    {
      "date": "2024-04-25",
      "equity": 687525.77
    },
    {
      "date": "2024-04-26",
      "equity": 688064.42
    },
    {
      "date": "2024-04-29",
      "equity": 686424.28
    },
    {
      "date": "2024-04-30",
      "equity": 689469.73
    },
    {
      "date": "2024-05-02",
      "equity": 688351.78
    },
    {
      "date": "2024-05-03",
      "equity": 686697.39
    },
    {
      "date": "2024-05-06",
      "equity": 686697.39
    },
    {
      "date": "2024-05-07",
      "equity": 677415.49
    },
    {
      "date": "2024-05-08",
      "equity": 679038.15
    },
    {
      "date": "2024-05-09",
      "equity": 708156.1
    },
    {
      "date": "2024-05-10",
      "equity": 707476.84
    },
    {
      "date": "2024-05-13",
      "equity": 707458.69
    },
    {
      "date": "2024-05-14",
      "equity": 716119.58
    },
    {
      "date": "2024-05-15",
      "equity": 719929.58
    },
    {
      "date": "2024-05-16",
      "equity": 736065.0
    },
    {
      "date": "2024-05-17",
      "equity": 759349.85
    },
    {
      "date": "2024-05-21",
      "equity": 754748.0
    },
    {
      "date": "2024-05-22",
      "equity": 756663.65
    },
    {
      "date": "2024-05-23",
      "equity": 774456.13
    },
    {
      "date": "2024-05-24",
      "equity": 775979.23
    },
    {
      "date": "2024-05-27",
      "equity": 769525.79
    },
    {
      "date": "2024-05-28",
      "equity": 765283.61
    },
    {
      "date": "2024-05-29",
      "equity": 765283.61
    },
    {
      "date": "2024-05-30",
      "equity": 765283.61
    },
    {
      "date": "2024-05-31",
      "equity": 766117.37
    },
    {
      "date": "2024-06-03",
      "equity": 782943.77
    },
    {
      "date": "2024-06-04",
      "equity": 780444.15
    },
    {
      "date": "2024-06-05",
      "equity": 805731.7
    },
    {
      "date": "2024-06-06",
      "equity": 824989.14
    },
    {
      "date": "2024-06-07",
      "equity": 842936.57
    },
    {
      "date": "2024-06-10",
      "equity": 834226.68
    },
    {
      "date": "2024-06-11",
      "equity": 836293.08
    },
    {
      "date": "2024-06-12",
      "equity": 839466.48
    },
    {
      "date": "2024-06-13",
      "equity": 846456.41
    },
    {
      "date": "2024-06-14",
      "equity": 846456.41
    },
    {
      "date": "2024-06-18",
      "equity": 846456.41
    },
    {
      "date": "2024-06-19",
      "equity": 846456.41
    },
    {
      "date": "2024-06-20",
      "equity": 846690.56
    },
    {
      "date": "2024-06-21",
      "equity": 846857.81
    },
    {
      "date": "2024-06-24",
      "equity": 850648.81
    },
    {
      "date": "2024-06-25",
      "equity": 855499.06
    },
    {
      "date": "2024-06-26",
      "equity": 868767.56
    },
    {
      "date": "2024-06-27",
      "equity": 878114.25
    },
    {
      "date": "2024-06-28",
      "equity": 884842.41
    },
    {
      "date": "2024-07-01",
      "equity": 890948.01
    },
    {
      "date": "2024-07-02",
      "equity": 878441.32
    },
    {
      "date": "2024-07-03",
      "equity": 879168.58
    },
    {
      "date": "2024-07-04",
      "equity": 878341.43
    },
    {
      "date": "2024-07-05",
      "equity": 878341.43
    },
    {
      "date": "2024-07-08",
      "equity": 878341.43
    },
    {
      "date": "2024-07-09",
      "equity": 878341.43
    },
    {
      "date": "2024-07-10",
      "equity": 878341.43
    },
    {
      "date": "2024-07-11",
      "equity": 865478.25
    },
    {
      "date": "2024-07-12",
      "equity": 879383.65
    },
    {
      "date": "2024-07-15",
      "equity": 904159.63
    },
    {
      "date": "2024-07-16",
      "equity": 892182.49
    },
    {
      "date": "2024-07-18",
      "equity": 891343.93
    },
    {
      "date": "2024-07-19",
      "equity": 882915.0
    },
    {
      "date": "2024-07-22",
      "equity": 898266.38
    },
    {
      "date": "2024-07-23",
      "equity": 881452.76
    },
    {
      "date": "2024-07-24",
      "equity": 892060.48
    },
    {
      "date": "2024-07-25",
      "equity": 897702.68
    },
    {
      "date": "2024-07-26",
      "equity": 912944.73
    },
    {
      "date": "2024-07-29",
      "equity": 908790.43
    },
    {
      "date": "2024-07-30",
      "equity": 906875.89
    },
    {
      "date": "2024-07-31",
      "equity": 906875.89
    },
    {
      "date": "2024-08-01",
      "equity": 906875.89
    },
    {
      "date": "2024-08-02",
      "equity": 906875.89
    },
    {
      "date": "2024-08-05",
      "equity": 906875.89
    },
    {
      "date": "2024-08-06",
      "equity": 902360.05
    },
    {
      "date": "2024-08-07",
      "equity": 919905.17
    },
    {
      "date": "2024-08-08",
      "equity": 895467.06
    },
    {
      "date": "2024-08-09",
      "equity": 902961.84
    },
    {
      "date": "2024-08-12",
      "equity": 906720.68
    },
    {
      "date": "2024-08-13",
      "equity": 900462.1
    },
    {
      "date": "2024-08-14",
      "equity": 899742.49
    },
    {
      "date": "2024-08-16",
      "equity": 899742.49
    },
    {
      "date": "2024-08-19",
      "equity": 899742.49
    },
    {
      "date": "2024-08-20",
      "equity": 899742.49
    },
    {
      "date": "2024-08-21",
      "equity": 899742.49
    },
    {
      "date": "2024-08-22",
      "equity": 903789.65
    },
    {
      "date": "2024-08-23",
      "equity": 911174.45
    },
    {
      "date": "2024-08-26",
      "equity": 913636.05
    },
    {
      "date": "2024-08-27",
      "equity": 916966.45
    },
    {
      "date": "2024-08-28",
      "equity": 929129.65
    },
    {
      "date": "2024-08-29",
      "equity": 924570.98
    },
    {
      "date": "2024-08-30",
      "equity": 924570.98
    },
    {
      "date": "2024-09-02",
      "equity": 924570.98
    },
    {
      "date": "2024-09-03",
      "equity": 924570.98
    },
    {
      "date": "2024-09-04",
      "equity": 924570.98
    },
    {
      "date": "2024-09-05",
      "equity": 939996.23
    },
    {
      "date": "2024-09-06",
      "equity": 936662.99
    },
    {
      "date": "2024-09-09",
      "equity": 938871.29
    },
    {
      "date": "2024-09-10",
      "equity": 940064.69
    },
    {
      "date": "2024-09-11",
      "equity": 943045.76
    },
    {
      "date": "2024-09-12",
      "equity": 957198.94
    },
    {
      "date": "2024-09-13",
      "equity": 958636.25
    },
    {
      "date": "2024-09-16",
      "equity": 956510.67
    },
    {
      "date": "2024-09-17",
      "equity": 954924.44
    },
    {
      "date": "2024-09-18",
      "equity": 954924.44
    },
    {
      "date": "2024-09-19",
      "equity": 954924.44
    },
    {
      "date": "2024-09-20",
      "equity": 954924.44
    },
    {
      "date": "2024-09-23",
      "equity": 944608.47
    },
    {
      "date": "2024-09-24",
      "equity": 955719.92
    },
    {
      "date": "2024-09-25",
      "equity": 942976.07
    },
    {
      "date": "2024-09-26",
      "equity": 944534.27
    },
    {
      "date": "2024-09-27",
      "equity": 945387.57
    },
    {
      "date": "2024-09-30",
      "equity": 942255.59
    },
    {
      "date": "2024-10-01",
      "equity": 942255.59
    },
    {
      "date": "2024-10-03",
      "equity": 942255.59
    },
    {
      "date": "2024-10-04",
      "equity": 931826.71
    },
    {
      "date": "2024-10-07",
      "equity": 931826.71
    },
    {
      "date": "2024-10-08",
      "equity": 931826.71
    },
    {
      "date": "2024-10-09",
      "equity": 934214.62
    },
    {
      "date": "2024-10-10",
      "equity": 926426.47
    },
    {
      "date": "2024-10-11",
      "equity": 929960.77
    },
    {
      "date": "2024-10-14",
      "equity": 952719.52
    },
    {
      "date": "2024-10-15",
      "equity": 946054.33
    },
    {
      "date": "2024-10-16",
      "equity": 946054.33
    },
    {
      "date": "2024-10-17",
      "equity": 946054.33
    },
    {
      "date": "2024-10-18",
      "equity": 946054.33
    },
    {
      "date": "2024-10-21",
      "equity": 943676.13
    },
    {
      "date": "2024-10-22",
      "equity": 928488.63
    },
    {
      "date": "2024-10-23",
      "equity": 928488.63
    },
    {
      "date": "2024-10-24",
      "equity": 928488.63
    },
    {
      "date": "2024-10-25",
      "equity": 932030.05
    },
    {
      "date": "2024-10-28",
      "equity": 956323.05
    },
    {
      "date": "2024-10-29",
      "equity": 967726.09
    },
    {
      "date": "2024-10-30",
      "equity": 969164.73
    },
    {
      "date": "2024-10-31",
      "equity": 961549.48
    },
    {
      "date": "2024-11-01",
      "equity": 962962.43
    },
    {
      "date": "2024-11-04",
      "equity": 953206.08
    },
    {
      "date": "2024-11-05",
      "equity": 950844.12
    },
    {
      "date": "2024-11-06",
      "equity": 970575.72
    },
    {
      "date": "2024-11-07",
      "equity": 954148.45
    },
    {
      "date": "2024-11-08",
      "equity": 954148.45
    },
    {
      "date": "2024-11-11",
      "equity": 954148.45
    },
    {
      "date": "2024-11-12",
      "equity": 954148.45
    },
    {
      "date": "2024-11-13",
      "equity": 954148.45
    },
    {
      "date": "2024-11-14",
      "equity": 954148.45
    },
    {
      "date": "2024-11-18",
      "equity": 954148.45
    },
    {
      "date": "2024-11-19",
      "equity": 966305.26
    },
    {
      "date": "2024-11-21",
      "equity": 963411.76
    },
    {
      "date": "2024-11-22",
      "equity": 972505.61
    },
    {
      "date": "2024-11-25",
      "equity": 992187.01
    },
    {
      "date": "2024-11-26",
      "equity": 988371.51
    },
    {
      "date": "2024-11-27",
      "equity": 988371.51
    },
    {
      "date": "2024-11-28",
      "equity": 988371.51
    },
    {
      "date": "2024-11-29",
      "equity": 988371.51
    },
    {
      "date": "2024-12-02",
      "equity": 988371.51
    },
    {
      "date": "2024-12-03",
      "equity": 988371.51
    },
    {
      "date": "2024-12-04",
      "equity": 988371.51
    },
    {
      "date": "2024-12-05",
      "equity": 988371.51
    },
    {
      "date": "2024-12-06",
      "equity": 988371.51
    },
    {
      "date": "2024-12-09",
      "equity": 988371.51
    },
    {
      "date": "2024-12-10",
      "equity": 988371.51
    },
    {
      "date": "2024-12-11",
      "equity": 988371.51
    },
    {
      "date": "2024-12-12",
      "equity": 988371.51
    },
    {
      "date": "2024-12-13",
      "equity": 988371.51
    },
    {
      "date": "2024-12-16",
      "equity": 988371.51
    },
    {
      "date": "2024-12-17",
      "equity": 988371.51
    },
    {
      "date": "2024-12-18",
      "equity": 988371.51
    },
    {
      "date": "2024-12-19",
      "equity": 988371.51
    },
    {
      "date": "2024-12-20",
      "equity": 985214.61
    },
    {
      "date": "2024-12-23",
      "equity": 985214.61
    },
    {
      "date": "2024-12-24",
      "equity": 985214.61
    },
    {
      "date": "2024-12-26",
      "equity": 985214.61
    },
    {
      "date": "2024-12-27",
      "equity": 985214.61
    },
    {
      "date": "2024-12-30",
      "equity": 985214.61
    },
    {
      "date": "2024-12-31",
      "equity": 970340.78
    },
    {
      "date": "2025-01-01",
      "equity": 970340.78
    },
    {
      "date": "2025-01-02",
      "equity": 970340.78
    },
    {
      "date": "2025-01-03",
      "equity": 967857.07
    },
    {
      "date": "2025-01-06",
      "equity": 966429.68
    },
    {
      "date": "2025-01-07",
      "equity": 966429.68
    },
    {
      "date": "2025-01-08",
      "equity": 963025.98
    },
    {
      "date": "2025-01-09",
      "equity": 963025.98
    },
    {
      "date": "2025-01-10",
      "equity": 963025.98
    },
    {
      "date": "2025-01-13",
      "equity": 963025.98
    },
    {
      "date": "2025-01-14",
      "equity": 963025.98
    },
    {
      "date": "2025-01-15",
      "equity": 963025.98
    },
    {
      "date": "2025-01-16",
      "equity": 963025.98
    },
    {
      "date": "2025-01-17",
      "equity": 963025.98
    },
    {
      "date": "2025-01-20",
      "equity": 963025.98
    },
    {
      "date": "2025-01-21",
      "equity": 963025.98
    },
    {
      "date": "2025-01-22",
      "equity": 963025.98
    },
    {
      "date": "2025-01-23",
      "equity": 963025.98
    },
    {
      "date": "2025-01-24",
      "equity": 963025.98
    },
    {
      "date": "2025-01-27",
      "equity": 963025.98
    },
    {
      "date": "2025-01-28",
      "equity": 963025.98
    },
    {
      "date": "2025-01-29",
      "equity": 963025.98
    },
    {
      "date": "2025-01-30",
      "equity": 963025.98
    },
    {
      "date": "2025-01-31",
      "equity": 963025.98
    },
    {
      "date": "2025-02-03",
      "equity": 963025.98
    },
    {
      "date": "2025-02-04",
      "equity": 963025.98
    },
    {
      "date": "2025-02-05",
      "equity": 963025.98
    },
    {
      "date": "2025-02-06",
      "equity": 963025.98
    },
    {
      "date": "2025-02-07",
      "equity": 963025.98
    },
    {
      "date": "2025-02-10",
      "equity": 963025.98
    },
    {
      "date": "2025-02-11",
      "equity": 963025.98
    },
    {
      "date": "2025-02-12",
      "equity": 963025.98
    },
    {
      "date": "2025-02-13",
      "equity": 963025.98
    },
    {
      "date": "2025-02-14",
      "equity": 963025.98
    },
    {
      "date": "2025-02-17",
      "equity": 963025.98
    },
    {
      "date": "2025-02-18",
      "equity": 963025.98
    },
    {
      "date": "2025-02-19",
      "equity": 963025.98
    },
    {
      "date": "2025-02-20",
      "equity": 963025.98
    },
    {
      "date": "2025-02-21",
      "equity": 963025.98
    },
    {
      "date": "2025-02-24",
      "equity": 963025.98
    },
    {
      "date": "2025-02-25",
      "equity": 963025.98
    },
    {
      "date": "2025-02-27",
      "equity": 963025.98
    },
    {
      "date": "2025-02-28",
      "equity": 963025.98
    },
    {
      "date": "2025-03-03",
      "equity": 963025.98
    },
    {
      "date": "2025-03-04",
      "equity": 963025.98
    },
    {
      "date": "2025-03-05",
      "equity": 963025.98
    },
    {
      "date": "2025-03-06",
      "equity": 963025.98
    },
    {
      "date": "2025-03-07",
      "equity": 963025.98
    },
    {
      "date": "2025-03-10",
      "equity": 963025.98
    },
    {
      "date": "2025-03-11",
      "equity": 963025.98
    },
    {
      "date": "2025-03-12",
      "equity": 963025.98
    },
    {
      "date": "2025-03-13",
      "equity": 963025.98
    },
    {
      "date": "2025-03-17",
      "equity": 963025.98
    },
    {
      "date": "2025-03-18",
      "equity": 963025.98
    },
    {
      "date": "2025-03-19",
      "equity": 963025.98
    },
    {
      "date": "2025-03-20",
      "equity": 963025.98
    },
    {
      "date": "2025-03-21",
      "equity": 963025.98
    },
    {
      "date": "2025-03-24",
      "equity": 963025.98
    },
    {
      "date": "2025-03-25",
      "equity": 963025.98
    },
    {
      "date": "2025-03-26",
      "equity": 963025.98
    },
    {
      "date": "2025-03-27",
      "equity": 963025.98
    },
    {
      "date": "2025-03-28",
      "equity": 963025.98
    },
    {
      "date": "2025-04-01",
      "equity": 963025.98
    },
    {
      "date": "2025-04-02",
      "equity": 963025.98
    },
    {
      "date": "2025-04-03",
      "equity": 963025.98
    },
    {
      "date": "2025-04-04",
      "equity": 963025.98
    },
    {
      "date": "2025-04-07",
      "equity": 963025.98
    },
    {
      "date": "2025-04-08",
      "equity": 963025.98
    },
    {
      "date": "2025-04-09",
      "equity": 963025.98
    },
    {
      "date": "2025-04-11",
      "equity": 963025.98
    },
    {
      "date": "2025-04-15",
      "equity": 963025.98
    },
    {
      "date": "2025-04-16",
      "equity": 963025.98
    },
    {
      "date": "2025-04-17",
      "equity": 963025.98
    },
    {
      "date": "2025-04-21",
      "equity": 963025.98
    },
    {
      "date": "2025-04-22",
      "equity": 963025.98
    },
    {
      "date": "2025-04-23",
      "equity": 963025.98
    },
    {
      "date": "2025-04-24",
      "equity": 963025.98
    },
    {
      "date": "2025-04-25",
      "equity": 963025.98
    },
    {
      "date": "2025-04-28",
      "equity": 963025.98
    },
    {
      "date": "2025-04-29",
      "equity": 963025.98
    },
    {
      "date": "2025-04-30",
      "equity": 963025.98
    },
    {
      "date": "2025-05-02",
      "equity": 963025.98
    },
    {
      "date": "2025-05-05",
      "equity": 964986.78
    },
    {
      "date": "2025-05-06",
      "equity": 959203.28
    },
    {
      "date": "2025-05-07",
      "equity": 967330.28
    },
    {
      "date": "2025-05-08",
      "equity": 962403.38
    },
    {
      "date": "2025-05-09",
      "equity": 950620.13
    },
    {
      "date": "2025-05-12",
      "equity": 956796.19
    },
    {
      "date": "2025-05-13",
      "equity": 950873.91
    },
    {
      "date": "2025-05-14",
      "equity": 950873.91
    },
    {
      "date": "2025-05-15",
      "equity": 950873.91
    },
    {
      "date": "2025-05-16",
      "equity": 954072.63
    },
    {
      "date": "2025-05-19",
      "equity": 954291.03
    },
    {
      "date": "2025-05-20",
      "equity": 951576.14
    },
    {
      "date": "2025-05-21",
      "equity": 951576.14
    },
    {
      "date": "2025-05-22",
      "equity": 949150.78
    },
    {
      "date": "2025-05-23",
      "equity": 950632.52
    },
    {
      "date": "2025-05-26",
      "equity": 948593.92
    },
    {
      "date": "2025-05-27",
      "equity": 948499.32
    },
    {
      "date": "2025-05-28",
      "equity": 948056.92
    },
    {
      "date": "2025-05-29",
      "equity": 948688.92
    },
    {
      "date": "2025-05-30",
      "equity": 950880.97
    },
    {
      "date": "2025-06-02",
      "equity": 948800.17
    },
    {
      "date": "2025-06-03",
      "equity": 944325.47
    },
    {
      "date": "2025-06-04",
      "equity": 952001.27
    },
    {
      "date": "2025-06-05",
      "equity": 959587.49
    },
    {
      "date": "2025-06-06",
      "equity": 967150.87
    },
    {
      "date": "2025-06-09",
      "equity": 976002.76
    },
    {
      "date": "2025-06-10",
      "equity": 980821.05
    },
    {
      "date": "2025-06-11",
      "equity": 980821.05
    },
    {
      "date": "2025-06-12",
      "equity": 987211.32
    },
    {
      "date": "2025-06-13",
      "equity": 990420.88
    },
    {
      "date": "2025-06-16",
      "equity": 1002499.58
    },
    {
      "date": "2025-06-17",
      "equity": 993164.75
    },
    {
      "date": "2025-06-18",
      "equity": 999541.45
    },
    {
      "date": "2025-06-19",
      "equity": 993902.85
    },
    {
      "date": "2025-06-20",
      "equity": 993950.88
    },
    {
      "date": "2025-06-23",
      "equity": 993950.88
    },
    {
      "date": "2025-06-24",
      "equity": 993950.88
    },
    {
      "date": "2025-06-25",
      "equity": 993950.88
    },
    {
      "date": "2025-06-26",
      "equity": 993950.88
    },
    {
      "date": "2025-06-27",
      "equity": 987999.81
    },
    {
      "date": "2025-06-30",
      "equity": 991379.43
    },
    {
      "date": "2025-07-01",
      "equity": 989322.27
    },
    {
      "date": "2025-07-02",
      "equity": 981778.17
    },
    {
      "date": "2025-07-03",
      "equity": 981778.17
    },
    {
      "date": "2025-07-04",
      "equity": 981778.17
    },
    {
      "date": "2025-07-07",
      "equity": 988202.77
    },
    {
      "date": "2025-07-08",
      "equity": 1018051.91
    },
    {
      "date": "2025-07-09",
      "equity": 1007415.85
    },
    {
      "date": "2025-07-10",
      "equity": 999217.18
    },
    {
      "date": "2025-07-11",
      "equity": 999217.18
    },
    {
      "date": "2025-07-14",
      "equity": 1012578.25
    },
    {
      "date": "2025-07-15",
      "equity": 1020972.05
    },
    {
      "date": "2025-07-16",
      "equity": 1009437.03
    },
    {
      "date": "2025-07-17",
      "equity": 1002742.39
    },
    {
      "date": "2025-07-18",
      "equity": 1002527.99
    },
    {
      "date": "2025-07-21",
      "equity": 994089.9
    },
    {
      "date": "2025-07-22",
      "equity": 989210.19
    },
    {
      "date": "2025-07-23",
      "equity": 992778.15
    },
    {
      "date": "2025-07-24",
      "equity": 982878.81
    },
    {
      "date": "2025-07-25",
      "equity": 977775.72
    },
    {
      "date": "2025-07-28",
      "equity": 977775.72
    },
    {
      "date": "2025-07-29",
      "equity": 984820.67
    },
    {
      "date": "2025-07-30",
      "equity": 981329.17
    },
    {
      "date": "2025-07-31",
      "equity": 956229.63
    },
    {
      "date": "2025-08-01",
      "equity": 950857.34
    },
    {
      "date": "2025-08-04",
      "equity": 950857.34
    },
    {
      "date": "2025-08-05",
      "equity": 946000.1
    },
    {
      "date": "2025-08-06",
      "equity": 934613.99
    },
    {
      "date": "2025-08-07",
      "equity": 933500.39
    },
    {
      "date": "2025-08-08",
      "equity": 928316.9
    },
    {
      "date": "2025-08-11",
      "equity": 937092.3
    },
    {
      "date": "2025-08-12",
      "equity": 935853.42
    },
    {
      "date": "2025-08-13",
      "equity": 938226.81
    },
    {
      "date": "2025-08-14",
      "equity": 937590.7
    },
    {
      "date": "2025-08-18",
      "equity": 948989.44
    },
    {
      "date": "2025-08-19",
      "equity": 951538.3
    },
    {
      "date": "2025-08-20",
      "equity": 960211.3
    },
    {
      "date": "2025-08-21",
      "equity": 958738.94
    },
    {
      "date": "2025-08-22",
      "equity": 958738.94
    },
    {
      "date": "2025-08-25",
      "equity": 958738.94
    },
    {
      "date": "2025-08-26",
      "equity": 958738.94
    },
    {
      "date": "2025-08-28",
      "equity": 958738.94
    },
    {
      "date": "2025-08-29",
      "equity": 958738.94
    },
    {
      "date": "2025-09-01",
      "equity": 958738.94
    },
    {
      "date": "2025-09-02",
      "equity": 958738.94
    },
    {
      "date": "2025-09-03",
      "equity": 958738.94
    },
    {
      "date": "2025-09-04",
      "equity": 958738.94
    },
    {
      "date": "2025-09-05",
      "equity": 958738.94
    },
    {
      "date": "2025-09-08",
      "equity": 958738.94
    },
    {
      "date": "2025-09-09",
      "equity": 958738.94
    },
    {
      "date": "2025-09-10",
      "equity": 958738.94
    },
    {
      "date": "2025-09-11",
      "equity": 958738.94
    },
    {
      "date": "2025-09-12",
      "equity": 958738.94
    },
    {
      "date": "2025-09-15",
      "equity": 958738.94
    },
    {
      "date": "2025-09-16",
      "equity": 958738.94
    },
    {
      "date": "2025-09-17",
      "equity": 958738.94
    },
    {
      "date": "2025-09-18",
      "equity": 958738.94
    },
    {
      "date": "2025-09-19",
      "equity": 958738.94
    },
    {
      "date": "2025-09-22",
      "equity": 958738.94
    },
    {
      "date": "2025-09-23",
      "equity": 958738.94
    },
    {
      "date": "2025-09-24",
      "equity": 958738.94
    },
    {
      "date": "2025-09-25",
      "equity": 958738.94
    },
    {
      "date": "2025-09-26",
      "equity": 958738.94
    },
    {
      "date": "2025-09-29",
      "equity": 958738.94
    },
    {
      "date": "2025-09-30",
      "equity": 958481.2
    },
    {
      "date": "2025-10-01",
      "equity": 955811.75
    },
    {
      "date": "2025-10-03",
      "equity": 953501.47
    },
    {
      "date": "2025-10-06",
      "equity": 953501.47
    },
    {
      "date": "2025-10-07",
      "equity": 953501.47
    },
    {
      "date": "2025-10-08",
      "equity": 953501.47
    },
    {
      "date": "2025-10-09",
      "equity": 953501.47
    },
    {
      "date": "2025-10-10",
      "equity": 953501.47
    },
    {
      "date": "2025-10-13",
      "equity": 953501.47
    },
    {
      "date": "2025-10-14",
      "equity": 953501.47
    },
    {
      "date": "2025-10-15",
      "equity": 953501.47
    },
    {
      "date": "2025-10-16",
      "equity": 953501.47
    },
    {
      "date": "2025-10-17",
      "equity": 953501.47
    },
    {
      "date": "2025-10-20",
      "equity": 966962.5
    },
    {
      "date": "2025-10-21",
      "equity": 954820.85
    },
    {
      "date": "2025-10-23",
      "equity": 954820.85
    },
    {
      "date": "2025-10-24",
      "equity": 954820.85
    },
    {
      "date": "2025-10-27",
      "equity": 954820.85
    },
    {
      "date": "2025-10-28",
      "equity": 954820.85
    },
    {
      "date": "2025-10-29",
      "equity": 954820.85
    },
    {
      "date": "2025-10-30",
      "equity": 954820.85
    },
    {
      "date": "2025-10-31",
      "equity": 953957.12
    },
    {
      "date": "2025-11-03",
      "equity": 1023919.25
    },
    {
      "date": "2025-11-04",
      "equity": 1035975.41
    },
    {
      "date": "2025-11-06",
      "equity": 1035975.41
    },
    {
      "date": "2025-11-07",
      "equity": 1037126.48
    },
    {
      "date": "2025-11-10",
      "equity": 1033651.12
    },
    {
      "date": "2025-11-11",
      "equity": 1047415.47
    },
    {
      "date": "2025-11-12",
      "equity": 1051883.92
    },
    {
      "date": "2025-11-13",
      "equity": 1067321.61
    },
    {
      "date": "2025-11-14",
      "equity": 1056051.28
    },
    {
      "date": "2025-11-17",
      "equity": 1059675.99
    },
    {
      "date": "2025-11-18",
      "equity": 1055353.33
    },
    {
      "date": "2025-11-19",
      "equity": 1059785.48
    },
    {
      "date": "2025-11-20",
      "equity": 1079097.73
    },
    {
      "date": "2025-11-21",
      "equity": 1066889.05
    },
    {
      "date": "2025-11-24",
      "equity": 1070466.95
    },
    {
      "date": "2025-11-25",
      "equity": 1070466.95
    },
    {
      "date": "2025-11-26",
      "equity": 1083615.71
    },
    {
      "date": "2025-11-27",
      "equity": 1088276.03
    },
    {
      "date": "2025-11-28",
      "equity": 1099760.39
    },
    {
      "date": "2025-12-01",
      "equity": 1111910.51
    },
    {
      "date": "2025-12-02",
      "equity": 1105040.49
    },
    {
      "date": "2025-12-03",
      "equity": 1102706.73
    },
    {
      "date": "2025-12-04",
      "equity": 1096872.33
    },
    {
      "date": "2025-12-05",
      "equity": 1112598.73
    },
    {
      "date": "2025-12-08",
      "equity": 1103914.31
    },
    {
      "date": "2025-12-09",
      "equity": 1097836.81
    },
    {
      "date": "2025-12-10",
      "equity": 1097271.28
    },
    {
      "date": "2025-12-11",
      "equity": 1106616.22
    },
    {
      "date": "2025-12-12",
      "equity": 1113125.62
    },
    {
      "date": "2025-12-15",
      "equity": 1104056.17
    },
    {
      "date": "2025-12-16",
      "equity": 1101924.71
    },
    {
      "date": "2025-12-17",
      "equity": 1101924.71
    },
    {
      "date": "2025-12-18",
      "equity": 1101924.71
    },
    {
      "date": "2025-12-19",
      "equity": 1101924.71
    },
    {
      "date": "2025-12-22",
      "equity": 1117197.65
    },
    {
      "date": "2025-12-23",
      "equity": 1117334.75
    },
    {
      "date": "2025-12-24",
      "equity": 1107189.35
    },
    {
      "date": "2025-12-26",
      "equity": 1103254.16
    },
    {
      "date": "2025-12-29",
      "equity": 1103254.16
    },
    {
      "date": "2025-12-30",
      "equity": 1103254.16
    },
    {
      "date": "2025-12-31",
      "equity": 1119781.58
    },
    {
      "date": "2026-01-01",
      "equity": 1112827.37
    },
    {
      "date": "2026-01-02",
      "equity": 1112827.37
    },
    {
      "date": "2026-01-05",
      "equity": 1112827.37
    },
    {
      "date": "2026-01-06",
      "equity": 1112827.37
    },
    {
      "date": "2026-01-07",
      "equity": 1112827.37
    },
    {
      "date": "2026-01-08",
      "equity": 1112827.37
    },
    {
      "date": "2026-01-09",
      "equity": 1112827.37
    },
    {
      "date": "2026-01-12",
      "equity": 1112827.37
    },
    {
      "date": "2026-01-13",
      "equity": 1115786.83
    },
    {
      "date": "2026-01-14",
      "equity": 1129245.83
    },
    {
      "date": "2026-01-16",
      "equity": 1148105.87
    },
    {
      "date": "2026-01-19",
      "equity": 1146534.2
    },
    {
      "date": "2026-01-20",
      "equity": 1146637.8
    },
    {
      "date": "2026-01-21",
      "equity": 1146637.8
    },
    {
      "date": "2026-01-22",
      "equity": 1146637.8
    },
    {
      "date": "2026-01-23",
      "equity": 1146637.8
    },
    {
      "date": "2026-01-27",
      "equity": 1141507.84
    },
    {
      "date": "2026-01-28",
      "equity": 1137627.44
    },
    {
      "date": "2026-01-29",
      "equity": 1129125.37
    },
    {
      "date": "2026-01-30",
      "equity": 1129125.37
    },
    {
      "date": "2026-02-02",
      "equity": 1113901.89
    },
    {
      "date": "2026-02-03",
      "equity": 1113901.89
    },
    {
      "date": "2026-02-04",
      "equity": 1113901.89
    },
    {
      "date": "2026-02-05",
      "equity": 1120141.38
    },
    {
      "date": "2026-02-06",
      "equity": 1108792.93
    },
    {
      "date": "2026-02-09",
      "equity": 1107814.63
    },
    {
      "date": "2026-02-10",
      "equity": 1123935.98
    },
    {
      "date": "2026-02-11",
      "equity": 1126134.68
    },
    {
      "date": "2026-02-12",
      "equity": 1100131.05
    },
    {
      "date": "2026-02-13",
      "equity": 1082671.05
    },
    {
      "date": "2026-02-16",
      "equity": 1085047.92
    },
    {
      "date": "2026-02-17",
      "equity": 1085047.92
    },
    {
      "date": "2026-02-18",
      "equity": 1092542.86
    },
    {
      "date": "2026-02-19",
      "equity": 1090649.94
    },
    {
      "date": "2026-02-20",
      "equity": 1097096.1
    },
    {
      "date": "2026-02-23",
      "equity": 1095868.26
    },
    {
      "date": "2026-02-24",
      "equity": 1110039.58
    },
    {
      "date": "2026-02-25",
      "equity": 1141171.49
    },
    {
      "date": "2026-02-26",
      "equity": 1141171.49
    },
    {
      "date": "2026-02-27",
      "equity": 1141171.49
    },
    {
      "date": "2026-03-02",
      "equity": 1141171.49
    },
    {
      "date": "2026-03-04",
      "equity": 1136270.48
    },
    {
      "date": "2026-03-05",
      "equity": 1142741.25
    },
    {
      "date": "2026-03-06",
      "equity": 1130289.42
    },
    {
      "date": "2026-03-09",
      "equity": 1109407.62
    },
    {
      "date": "2026-03-10",
      "equity": 1109407.62
    },
    {
      "date": "2026-03-11",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-12",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-13",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-16",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-17",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-18",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-19",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-20",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-23",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-24",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-25",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-27",
      "equity": 1091432.63
    },
    {
      "date": "2026-03-30",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-01",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-02",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-06",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-07",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-08",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-09",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-10",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-13",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-15",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-16",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-17",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-20",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-21",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-22",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-23",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-24",
      "equity": 1091432.63
    },
    {
      "date": "2026-04-27",
      "equity": 1103111.29
    },
    {
      "date": "2026-04-28",
      "equity": 1100978.81
    },
    {
      "date": "2026-04-29",
      "equity": 1123836.33
    },
    {
      "date": "2026-04-30",
      "equity": 1089060.78
    },
    {
      "date": "2026-05-04",
      "equity": 1089060.78
    },
    {
      "date": "2026-05-05",
      "equity": 1089060.78
    },
    {
      "date": "2026-05-06",
      "equity": 1089060.78
    },
    {
      "date": "2026-05-07",
      "equity": 1089060.78
    },
    {
      "date": "2026-05-08",
      "equity": 1074172.61
    },
    {
      "date": "2026-05-11",
      "equity": 1074172.61
    },
    {
      "date": "2026-05-12",
      "equity": 1074172.61
    },
    {
      "date": "2026-05-13",
      "equity": 1074172.61
    },
    {
      "date": "2026-05-14",
      "equity": 1085002.69
    },
    {
      "date": "2026-05-15",
      "equity": 1076509.35
    },
    {
      "date": "2026-05-18",
      "equity": 1056982.96
    },
    {
      "date": "2026-05-19",
      "equity": 1056982.96
    },
    {
      "date": "2026-05-20",
      "equity": 1060423.96
    },
    {
      "date": "2026-05-21",
      "equity": 1067228.46
    },
    {
      "date": "2026-05-22",
      "equity": 1066918.46
    },
    {
      "date": "2026-05-25",
      "equity": 1075830.96
    },
    {
      "date": "2026-05-26",
      "equity": 1074921.96
    },
    {
      "date": "2026-05-27",
      "equity": 1077431.67
    },
    {
      "date": "2026-05-29",
      "equity": 1072225.16
    },
    {
      "date": "2026-06-01",
      "equity": 1072225.16
    },
    {
      "date": "2026-06-02",
      "equity": 1072225.16
    },
    {
      "date": "2026-06-03",
      "equity": 1086575.03
    },
    {
      "date": "2026-06-04",
      "equity": 1083130.53
    },
    {
      "date": "2026-06-05",
      "equity": 1087737.03
    },
    {
      "date": "2026-06-08",
      "equity": 1092219.03
    },
    {
      "date": "2026-06-09",
      "equity": 1093291.15
    },
    {
      "date": "2026-06-10",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-11",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-12",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-15",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-16",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-17",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-18",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-19",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-22",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-23",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-24",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-25",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-29",
      "equity": 1087654.45
    },
    {
      "date": "2026-06-30",
      "equity": 1087654.45
    },
    {
      "date": "2026-07-01",
      "equity": 1087654.45
    },
    {
      "date": "2026-07-02",
      "equity": 1087654.45
    },
    {
      "date": "2026-07-03",
      "equity": 1088660.25
    },
    {
      "date": "2026-07-06",
      "equity": 1097073.25
    },
    {
      "date": "2026-07-07",
      "equity": 1113194.25
    },
    {
      "date": "2026-07-08",
      "equity": 1088869.42
    },
    {
      "date": "2026-07-09",
      "equity": 1092576.47
    },
    {
      "date": "2026-07-10",
      "equity": 1111889.37
    },
    {
      "date": "2026-07-13",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-14",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-15",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-16",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-17",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-20",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-21",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-22",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-23",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-24",
      "equity": 1105387.18
    },
    {
      "date": "2026-07-27",
      "equity": 1121715.18
    },
    {
      "date": "2026-07-28",
      "equity": 1181155.55
    },
    {
      "date": "2026-07-29",
      "equity": 1181155.55
    },
    {
      "date": "2026-07-30",
      "equity": 1181155.55
    },
    {
      "date": "2026-07-31",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-03",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-04",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-05",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-06",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-07",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-10",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-11",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-12",
      "equity": 1181155.55
    },
    {
      "date": "2026-08-13",
      "equity": 1173577.07
    },
    {
      "date": "2026-08-14",
      "equity": 1197298.3
    },
    {
      "date": "2026-08-17",
      "equity": 1186839.7
    },
    {
      "date": "2026-08-18",
      "equity": 1184966.2
    },
    {
      "date": "2026-08-19",
      "equity": 1178753.63
    },
    {
      "date": "2026-08-20",
      "equity": 1179527.58
    },
    {
      "date": "2026-08-21",
      "equity": 1176801.93
    },
    {
      "date": "2026-08-24",
      "equity": 1175078.58
    },
    {
      "date": "2026-08-25",
      "equity": 1175078.58
    },
    {
      "date": "2026-08-26",
      "equity": 1175078.58
    },
    {
      "date": "2026-08-27",
      "equity": 1175078.58
    },
    {
      "date": "2026-08-28",
      "equity": 1171358.58
    },
    {
      "date": "2026-08-31",
      "equity": 1157473.06
    },
    {
      "date": "2026-09-01",
      "equity": 1162129.88
    },
    {
      "date": "2026-09-02",
      "equity": 1170332.43
    },
    {
      "date": "2026-09-03",
      "equity": 1162705.95
    },
    {
      "date": "2026-09-04",
      "equity": 1167393.5
    },
    {
      "date": "2026-09-07",
      "equity": 1167256.0
    },
    {
      "date": "2026-09-08",
      "equity": 1165633.5
    },
    {
      "date": "2026-09-09",
      "equity": 1163810.8
    },
    {
      "date": "2026-09-10",
      "equity": 1164168.74
    },
    {
      "date": "2026-09-11",
      "equity": 1156518.28
    },
    {
      "date": "2026-09-15",
      "equity": 1148986.62
    },
    {
      "date": "2026-09-16",
      "equity": 1148986.62
    },
    {
      "date": "2026-09-17",
      "equity": 1150802.86
    },
    {
      "date": "2026-09-18",
      "equity": 1155918.86
    },
    {
      "date": "2026-09-21",
      "equity": 1151328.83
    },
    {
      "date": "2026-09-22",
      "equity": 1151328.83
    },
    {
      "date": "2026-09-23",
      "equity": 1151328.83
    },
    {
      "date": "2026-09-24",
      "equity": 1151328.83
    },
    {
      "date": "2026-09-25",
      "equity": 1151328.83
    },
    {
      "date": "2026-09-28",
      "equity": 1151328.83
    },
    {
      "date": "2026-09-29",
      "equity": 1151328.83
    },
    {
      "date": "2026-09-30",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-01",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-05",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-06",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-07",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-08",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-09",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-12",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-13",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-14",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-15",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-16",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-19",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-21",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-22",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-23",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-26",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-27",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-28",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-29",
      "equity": 1151328.83
    },
    {
      "date": "2026-10-30",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-02",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-03",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-04",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-05",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-06",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-09",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-11",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-12",
      "equity": 1151328.83
    },
    {
      "date": "2026-11-13",
      "equity": 1147534.19
    },
    {
      "date": "2026-11-16",
      "equity": 1152345.39
    },
    {
      "date": "2026-11-17",
      "equity": 1146758.19
    },
    {
      "date": "2026-11-18",
      "equity": 1142102.19
    },
    {
      "date": "2026-11-19",
      "equity": 1130682.96
    },
    {
      "date": "2026-11-20",
      "equity": 1130682.96
    },
    {
      "date": "2026-11-23",
      "equity": 1130682.96
    },
    {
      "date": "2026-11-25",
      "equity": 1130682.96
    },
    {
      "date": "2026-11-26",
      "equity": 1130682.96
    },
    {
      "date": "2026-11-27",
      "equity": 1130682.96
    },
    {
      "date": "2026-11-30",
      "equity": 1130682.96
    },
    {
      "date": "2026-12-01",
      "equity": 1130682.96
    },
    {
      "date": "2026-12-02",
      "equity": 1143338.62
    },
    {
      "date": "2026-12-03",
      "equity": 1150176.42
    }
  ]
};
window.__QTRADE_STATIC_DATA__ = {
  baseline: window.PRELOADED_EXPERIMENTS.baseline,
  scorecard: window.PRELOADED_EXPERIMENTS,
  trades: window.PRELOADED_TRADES,
  equity: window.PRELOADED_EQUITY
};
