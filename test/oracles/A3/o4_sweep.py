#!/usr/bin/env python3
"""A3-O4: each sweep figure in one data home.
Source: A3 Finish "each sweep figure in one data home"; A3 Builds data-sweep/DATA-SWEEP.csv and
DATA-SWEEP-2026-11-25.md (row 9.6); BUILD-METHOD's A3 line "the data sweep's figures homed". Expected values from
production/lane/blueprint/data-sweep/DATA-SWEEP.csv itself: every row whose data_file names a home this step builds
(not "none", "economy (separate job)", "scenes/" or "paper-map.svg", which A3 does not build) has that home in the
game's data/, and a record in it whose src names the row's part_id (a token match: 1.1.1 never matches 1.1.10).
A row naming two homes ("rooms.json; places.json") needs each. schemas.json (row 9.13.2) is the records' format,
not a record, so its presence homes it."""
import csv, glob, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from a3lib import GAME_DATA, SWEEP, load, srcs, home_files, part_pattern, emit

NOT_A3 = {'none', 'economy (separate job)', 'scenes/', 'paper-map.svg'}
rows = [r for r in csv.DictReader(open(SWEEP, encoding='utf-8')) if r['data_file'].strip() not in NOT_A3]
cache = {}


def home_src(h):
    if h not in cache:
        txt = []
        for f in home_files(GAME_DATA, h):
            if f.endswith('.json'):
                try:
                    txt.extend(srcs(load(f)))
                except Exception:
                    pass
        cache[h] = (bool(home_files(GAME_DATA, h)), ' '.join(txt))
    return cache[h]


bad = []
for r in rows:
    for h in [x.strip() for x in r['data_file'].split(';')]:
        present, text = home_src(h)
        if not present:
            bad.append('%s: home %s absent' % (r['part_id'], h))
        elif h == 'schemas.json':
            continue
        elif not part_pattern(r['part_id']).search(text):
            bad.append('%s: no record in %s names it in src' % (r['part_id'], h))
emit('each sweep figure in its data home', not bad and bool(rows),
     '%d of %d sweep rows not homed' % (len({b.split(':')[0] for b in bad}), len(rows)), first=bad[:30])
