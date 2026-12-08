#!/usr/bin/env python3
"""A3-O3: the 14 fares and the written strings carried over.
Source: A3 Finish "the 14 fares and the written strings carried over"; TP-09 and BLUEPRINT-09 9.13 ("the 650 to 800
written strings and 14 fares moved into data with their src"); TECH-PLAN 5 point 5 ("Move lines, places and fares
... with src fields"). Expected values from their own text only:
 a. the 14 fares: fixtures/fares-at-opening.json, frozen from the game's FARES table (src/game/tune/fares.js) at the
    opening commit, names the 14; the blueprint's data/fares.json carries each as the ride whose src names
    "fares.js <id>" (priest is brendan_walsh.1, and so on), and that ride gives every expected value. The game's
    data/fares.json must hold a ride with the same id, src, from, to, wrinkle, when and lines; and no game code file
    under src/ may still hold a text the ride and the old table share (moved, not copied: one home).
 b. the written strings: every string value of the blueprint's data/ui-text.json and data/ledger-texts.json (the
    files' metadata and open-point keys aside) that is written text (two words or more) present verbatim among the string values of the game's data file of the same name."""
import glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from a3lib import GAME_DATA, GAME_SRC, BLUE, REPO, HERE, load, strings, records, emit

fx = load(os.path.join(HERE, 'fixtures', 'fares-at-opening.json'))['fares']
import re
blue_rides = [r for p in load(os.path.join(BLUE, 'fares.json'))['fare_people'] for r in p['rides']]
gp = os.path.join(GAME_DATA, 'fares.json')
game_rides = {}
if os.path.isfile(gp):
    try:
        for p in load(gp).get('fare_people', []):
            for r in p.get('rides', []):
                game_rides[r.get('id')] = r
    except Exception:
        pass
code = ''
for f in glob.glob(os.path.join(GAME_SRC, '**', '*.js'), recursive=True):
    with open(f, encoding='utf-8') as fh:
        code += fh.read()

FIELDS = ('src', 'from', 'to', 'wrinkle', 'when', 'lines')
fare_bad = []
for fare in fx:
    pat = re.compile(r'fares\.js ' + re.escape(fare['id']) + r'\b')
    want = [r for r in blue_rides if pat.search(r.get('src', ''))]
    if len(want) != 1:
        fare_bad.append('%s: the blueprint names %d rides for it (oracle source broken)' % (fare['id'], len(want)))
        continue
    w = want[0]
    g = game_rides.get(w['id'])
    if not g:
        fare_bad.append('%s: no ride %s in data/fares.json' % (fare['id'], w['id']))
    else:
        diff = [k for k in FIELDS if g.get(k) != w.get(k)]
        if diff:
            fare_bad.append('%s: ride %s differs in %s' % (fare['id'], w['id'], ', '.join(diff)))
    shared = [t for t in fare['texts'] if t in w.get('lines', [])]
    still = [t for t in shared if t in code or json.dumps(t)[1:-1] in code]
    if still:
        fare_bad.append('%s: %d of its texts still in game code' % (fare['id'], len(still)))

str_bad = {}
total = 0
for name in ('ui-text.json', 'ledger-texts.json'):
    want = [s for s in strings(load(os.path.join(BLUE, name))) if len(s.strip().split()) >= 2]
    total += len(set(want))
    p = os.path.join(GAME_DATA, name)
    have = set(strings(load(p))) if os.path.isfile(p) else set()
    lack = sorted(set(want) - have)
    if lack:
        str_bad[name] = {'absent': len(lack), 'of': len(set(want)), 'first': lack[0][:120]}

ok = not fare_bad and not str_bad
emit('the 14 fares and the written strings carried over into data', ok,
     'fares not carried %d of %d; written strings absent %s of %d' % (len({b.split(':')[0] for b in fare_bad}), len(fx),
                                                                      sum(v['absent'] for v in str_bad.values()), total),
     fares=fare_bad[:30], strings=str_bad)
