#!/usr/bin/env python3
"""Content and voice screen for stage 1's lines (job w1). Exit 1 on any hard fail.

Hard fails: content-words.json patterns (the game's gate), Tom/Tommy, Frankie, em or en dashes, asterisks,
words a child would be (the content rule), an American word list, a line over 20 words in own and street lines, 25 in fares, 45 in story lines (scene speech),
exact duplicates of any other line in the line data.
Also a hard fail: 'Nowak' or 'Frank' said in a stage 1 own, street or fare line (stage 1 is rungs stranger and owner; review must-fix 1).
"""
import json, os, re, glob, sys, collections

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.normpath(os.path.join(HERE, '..', '..', 'blueprint', 'data'))
cw = json.load(open(os.path.join(D, 'content-words.json')))
pats = [(p['id'], re.compile(p['pattern'], 0 if p.get('cased') else re.I)) for c in cw['categories'] for p in c.get('patterns', [])]
EXTRA = {
    'tom': r'\bTom(my)?\b', 'frankie': r'\bFrankie\b', 'dash': '[—–]', 'asterisk': r'\*',
    'children': r'\b(kids?|kiddies|child(ren)?|bairns?|babies|baby|toddlers?|grandkids?|grandchild(ren)?|school ?run|schoolboys?|schoolgirls?|nippers?|little 'r'uns?|teenagers?)\b',
    'american': r"\b(gotten|sidewalk|apartment|cops?|guys|candy|trash|mom|parking lot|trucks?|buddy|awesome|I guess|you guys|okay|gas station|downtown|elevator|faucet|vacation|fall\b(?= in| term)|diaper|cellphone|y'all|dude)\b",
    'gambling': r'\b(bet|bets|betting|bookies?|bookmakers?|odds|wager|raffle|pools coupon|casino|bingo|lottery|punter|flutter|stake)\b',
}
extra = {k: re.compile(v, re.I if k not in ('tom', 'frankie') else 0) for k, v in EXTRA.items()}

texts = collections.defaultdict(list)
l_cond = {}
new = []
for f in glob.glob(os.path.join(D, 'lines', '*.json')):
    for l in json.load(open(f))['lines']:
        if l['text'].startswith('TO WRITE'):
            continue
        texts[l['text'].strip().lower()].append(l['id'])
        if l.get('stage1'):
            l_cond[l['id']] = l.get('conditions', {})
            new.append((os.path.basename(f), l['id'], l['who'], l['situation'], l['text']))
for p in json.load(open(os.path.join(D, 'fares.json')))['fare_people']:
    for r in p['rides']:
        if 'line_slots' in r:
            for i, t in enumerate(r['lines']):
                new.append(('fares.json', f"{r['id']}#{i}", p['person'] if 'person' in p else p['id'], r['line_slots'][i], t))

fails, warns = [], []
for f, rid, who, sit, t in new:
    for pid, p in pats:
        if p.search(t):
            fails.append(f'{rid}: gate {pid}: {t}')
    for k, p in extra.items():
        if p.search(t):
            fails.append(f'{rid}: {k}: {t}')
    wx = (l_cond.get(rid) or {}).get('weather', [])
    if any(w not in ('rain', 'drizzle', 'dry_overcast') for w in wx):
        fails.append(f'{rid}: weather not in light-weather.json: {wx}')
    cap = 20 if (f.startswith('own-') or f == 'shared-street.json') else (25 if f == 'fares.json' else 45)
    if len(t.split()) > cap:
        fails.append(f'{rid}: {len(t.split())} words (cap {cap}): {t}')
    if f != 'fares.json' and len(texts[t.strip().lower()]) > 1:
        fails.append(f'{rid}: duplicate of {[x for x in texts[t.strip().lower()] if x != rid][:3]}: {t}')
    if (f.startswith('own-') or f in ('shared-street.json', 'fares.json')) and re.search(r'\b(Nowak|Frank)\b', t):
        fails.append(f'{rid}: names him in a stage 1 street or fare line (stage 1 is rungs stranger and owner): {t}')
print(f'stage 1 lines screened: {len(new)}; hard fails: {len(fails)}; warnings: {len(warns)}')
for x in fails:
    print('FAIL', x)
for x in warns:
    print('WARN', x)
sys.exit(1 if fails else 0)
