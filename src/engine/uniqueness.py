# src/engine/uniqueness.py
# Kailash Nadh Radical Simplicity & Dr. Marcos López de Prado Sample Uniqueness Engine
# Computes harmonic concurrency overlap weights to eliminate serial redundancy in concurrent trades

from collections import defaultdict
from datetime import date, timedelta
from typing import Dict, List
import polars as pl

# ponytail: ceiling is daily concurrency overlap weighting, upgrade path is decay-weighted returns attribution


def compute_sample_uniqueness(trades_df: pl.DataFrame) -> pl.DataFrame:
    """Computes the harmonic sample uniqueness (u_i) and normalized sample weights (w_i).
    
    In accordance with Dr. Marcos López de Prado (Advances in Financial Machine Learning, Ch. 4):
    - Concurrency c_t is the number of active trades spanning calendar date t.
    - Trade uniqueness u_i is the average inverse concurrency over its holding duration:
        u_i = (1 / tau_i) * sum_{t=t_{i,0}}^{t_{i,1}} (1 / c_t)
    - Normalized sample weight:
        w_i = (u_i / sum(u)) * N
    - Solitary non-overlapping trades receive u_i = 1.0.
    - Perfectly collinear concurrent trades receive u_i = 1 / K.
    """
    n_trades = len(trades_df)
    if n_trades == 0:
        return trades_df.with_columns([
            pl.lit(0.0).alias("uniqueness"),
            pl.lit(0.0).alias("sample_weight"),
        ])

    entries = trades_df["entry_date"].cast(pl.Date).to_list()
    exits = trades_df["exit_date"].cast(pl.Date).to_list()

    # 1. Compute daily concurrency count c_t across all trade intervals
    concurrency_map: Dict[date, int] = defaultdict(int)
    active_date_spans: List[List[date]] = []

    for i in range(n_trades):
        e = entries[i]
        x = exits[i]
        span_dates: List[date] = []
        cur = e
        while cur <= x:
            span_dates.append(cur)
            concurrency_map[cur] += 1
            cur += timedelta(days=1)
        active_date_spans.append(span_dates)

    # 2. Compute harmonic uniqueness u_i for each trade
    uniqueness_scores: List[float] = []
    for i in range(n_trades):
        span = active_date_spans[i]
        tau_i = len(span)
        if tau_i == 0:
            uniqueness_scores.append(1.0)
            continue

        harmonic_sum = sum(1.0 / concurrency_map[d] for d in span)
        u_i = harmonic_sum / tau_i
        uniqueness_scores.append(u_i)

    # 3. Compute normalized sample weights w_i = (u_i / sum(u)) * N
    total_u = sum(uniqueness_scores)
    if total_u > 0:
        sample_weights = [(u / total_u) * n_trades for u in uniqueness_scores]
    else:
        sample_weights = [1.0] * n_trades

    return trades_df.with_columns([
        pl.Series("uniqueness", uniqueness_scores, dtype=pl.Float64),
        pl.Series("sample_weight", sample_weights, dtype=pl.Float64),
    ])
