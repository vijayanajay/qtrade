# run.py
# Kailash Nadh Radical Simplicity: 1-Command Root Runner for Baseline 7.4 Daily Paper Trading & Conviction Cockpit
# Run simply with: python run.py

import sys
from pathlib import Path

# Ensure repo root is on sys.path
_REPO_ROOT = Path(__file__).resolve().parent
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

from src.execution.daily_scanner import main

if __name__ == "__main__":
    main()
