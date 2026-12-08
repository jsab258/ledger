#!/usr/bin/env python3
"""CS-03's test, the part a script can run: the simulator's wind-ups match the sheet.

The sheet is data/tune.json. fight.jab_lands_s and fight.heavy_lands_s give each
blow a value and a band (band_min to band_max). The simulator's wind-up for the
same blow (TUNE["act"][...]["wu"] in combat_sim.py) must sit inside that band.
Fist blows only: the weapon wind-ups add to these and the sheet has no rows for them.

    python3 check_windups.py      # prints one line a blow; exit 1 on any miss
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import combat_sim  # noqa: E402  (TUNE is a plain dict at the top; importing runs nothing)

PAIRS = {"jab": "fight.jab_lands_s", "heavy": "fight.heavy_lands_s"}


def main():
    with open(os.path.join(HERE, "..", "..", "data", "tune.json"), encoding="utf-8") as f:
        rows = {r["key"]: r for r in json.load(f)["numbers"] if isinstance(r, dict) and "key" in r}
    bad = 0
    for act, key in PAIRS.items():
        row = rows.get(key)
        if row is None or row.get("band_min") is None or row.get("band_max") is None:
            print(f"MISS {act}: {key} has no band in tune.json")
            bad += 1
            continue
        wu = combat_sim.TUNE["act"][act]["wu"]
        ok = row["band_min"] <= wu <= row["band_max"]
        print(f"{'ok  ' if ok else 'MISS'} {act}: simulator {wu} s, sheet {row['value']} s, band {row['band_min']} to {row['band_max']}")
        bad += 0 if ok else 1
    print("WIND-UPS MATCH THE SHEET" if not bad else f"{bad} WIND-UP(S) OUTSIDE THE SHEET")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
