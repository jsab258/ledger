#!/usr/bin/env python3
"""Merge stage 1's line drafts (job w1, 1 Dec 2026) into the blueprint's line data, in its schema.

Reads production/lane/writing/stage1/drafts/*.json and writes:
  lines/own-<id>.json   (own street lines, once a day; the TO WRITE marker kept for what later stages owe)
  lines/story.json      (story lines: scene variants, the count, leads, routes, help, key facts, Pauline on the air)
  lines/shared-street.json (each TO WRITE record replaced by its six lines)
  fares.json            (the 27 stage 1 rides' talk, in order in, ride, ride, pay, out, after)
  line-situations.json  (the new situations and the van_man kind)
Idempotent: records with "stage1": true are removed before re-adding, so it can run again after rewrites.
Keeps "when" (job w1b, 1 Dec 2026): a draft line's own "when" passes through; otherwise the "when" the merged record
already carried is kept, matched by its text, else by its id when its "for" is unchanged (lines/README.md).
Run from anywhere: python3 production/lane/writing/stage1/merge_stage1.py
"""
import json, os, re, glob, collections

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.normpath(os.path.join(HERE, '..', '..', 'blueprint', 'data'))
DR = os.path.join(HERE, 'drafts')
SRC = 'production/lane/writing/stage1/drafts/{} (job w1, 1 Dec 2026)'
TOK = re.compile(r'\{([a-z_]+)\}')
WHO_FIX = {'frank': 'frank_nowak'}


def load(p):
    return json.load(open(p))


def save(p, d):
    with open(p, 'w') as f:
        json.dump(d, f, indent=1, ensure_ascii=False)
        f.write('\n')


def cond(l):
    c = {}
    for k in ('standing', 'regard', 'time', 'weather'):
        if l.get(k):
            c[k] = l[k] if isinstance(l[k], list) else [l[k]]
    if l.get('deed'):
        c['deed'] = l['deed']
    return c


def _when_key(text):
    return re.sub(r'\s+', ' ', text.strip().lower())


# the "when" each merged stage 1 record carries now, so a re-merge keeps it (job w1b)
KEEP_TEXT, KEEP_ID = {}, {}
for _f in glob.glob(os.path.join(D, 'lines', '*.json')):
    for _x in load(_f)['lines']:
        if _x.get('stage1') and _x.get('when'):
            KEEP_TEXT[_when_key(_x['text'])] = _x['when']
            KEEP_ID[_x['id']] = (_x.get('for'), _x['when'])


def keep_when(r, l):
    if l.get('when'):
        r['when'] = l['when']
    elif _when_key(r['text']) in KEEP_TEXT:
        r['when'] = KEEP_TEXT[_when_key(r['text'])]
    elif r['id'] in KEEP_ID and KEEP_ID[r['id']][0] == r.get('for'):
        r['when'] = KEEP_ID[r['id']][1]
    return r


def record(l, rid, once, unit):
    r = {'id': rid, 'who': WHO_FIX.get(l['who'], l['who']), 'situation': l['situation'], 'text': l['text'].strip(),
         'once': once, 'words': len(l['text'].split()), 'tokens': sorted(set(TOK.findall(l['text']))),
         'src': SRC.format(unit), 'stage1': True}
    c = cond(l)
    if c:
        r['conditions'] = c
    if l.get('for'):
        r['for'] = l['for']
    if l.get('record'):
        r['fills'] = l['record']
    return keep_when(r, l)


def slug(s):
    return re.sub(r'[^a-z0-9]+', '_', s.lower()).strip('_')


counts = collections.Counter()
story_new = []

# 1. own lines
for f in sorted(glob.glob(os.path.join(DR, 'own-*.json'))):
    unit = os.path.basename(f)
    pid = unit[4:-5]
    dr = load(f)
    path = os.path.join(D, 'lines', f'own-{pid}.json')
    od = load(path)
    od['lines'] = [x for x in od['lines'] if not x.get('stage1')]
    n = collections.Counter()
    added = []
    for l in dr['lines']:
        if l['situation'].startswith('story.'):
            story_new.append((l, unit))
            continue
        n[l['situation']] += 1
        added.append(record(l, f"{pid}.s1.{slug(l['situation'])}.{n[l['situation']]:02d}", 'day', unit))
    od['lines'].extend(added)
    m = re.search(r'(\d+) needed', od.get('note', ''))
    need = int(m.group(1)) if m else 30
    own_n = sum(1 for x in added if x['situation'] != 'debt')
    written = sum(1 for x in od['lines'] if not x['text'].startswith('TO WRITE'))
    for x in od['lines']:
        if x['text'].startswith('TO WRITE'):
            left = max(0, need - own_n)
            x['text'] = (f"TO WRITE (story lane): {left} more own street lines for the rungs stage 1 does not reach "
                         f"(nowak, frank, portsman; greetings, gossip and deeds at those rungs), in the voice of the card "
                         f"(people/{pid}.json); stage 1's {own_n} are written (job w1, 1 Dec 2026)." if left else
                         "Written in full for its count; later stages add rung lines as the story lane writes them.")
            x['words'] = len(x['text'].split())
    od['note'] = re.sub(r'\d+ written\.?$', f'{written} written (stage 1 by job w1).', od.get('note', ''))
    if str(D) not in od.get('sources', []) and 'production/lane/writing/stage1/drafts/' not in ' '.join(od['sources']):
        od['sources'].append('production/lane/writing/stage1/drafts/ (job w1, 1 Dec 2026: stage 1 own lines)')
    save(path, od)
    counts['own:' + pid] = len(added)

# 2. story lines
for unit in ('story-stage1.json', 'routes-stage1.json'):
    p = os.path.join(DR, unit)
    if os.path.exists(p):
        for l in load(p)['lines']:
            story_new.append((l, unit))
sd = load(os.path.join(D, 'lines', 'story.json'))
sd['lines'] = [x for x in sd['lines'] if not x.get('stage1')]
n = collections.Counter()
ONCE = {'story.window_way': 'week', 'story.self_way': 'day', 'story.pauline_air': 'day', 'story.ada_window': 'day'}
for l, unit in story_new:
    w = WHO_FIX.get(l['who'], l['who']).replace('kind:', '')
    key = f"{l['situation']}.{w}"
    n[key] += 1
    rid = f"s1.{slug(l['situation'][6:])}.{slug(w)}.{n[key]:02d}"
    sd['lines'].append(record(l, rid, ONCE.get(l['situation'], 'game'), unit))
    counts['story:' + l['situation']] += 1
if 'production/lane/writing/stage1/drafts/' not in ' '.join(sd['sources']):
    sd['sources'].append('production/lane/writing/stage1/drafts/ (job w1, 1 Dec 2026: stage 1 story lines, scene variants, routes, help lines)')
save(os.path.join(D, 'lines', 'story.json'), sd)

# 3. street lines
ss = load(os.path.join(D, 'lines', 'shared-street.json'))
sp = os.path.join(DR, 'street-stage1.json')
if os.path.exists(sp):
    by = collections.defaultdict(list)
    for l in load(sp)['lines']:
        by[l['record']].append(l)
    out = []
    for x in ss['lines']:
        if x.get('stage1'):
            continue
        if x['id'] in by and x['text'].startswith('TO WRITE'):
            for i, l in enumerate(by[x['id']], 1):
                r = record(l, x['id'].replace('.to_write', f'.s1.{i:02d}'), 'week', 'street-stage1.json')
                r['dialect'] = 'plain'
                if 'when' in r:
                    r['when'] = r.pop('when')
                out.append(r)
                counts['street'] += 1
            x = dict(x, status='written by job w1, 1 Dec 2026: its six lines follow (ids .s1.01 to .s1.06)')
        out.append(x)
    ss['lines'] = out
    if 'production/lane/writing/stage1/drafts/' not in ' '.join(ss['sources']):
        ss['sources'].append('production/lane/writing/stage1/drafts/street-stage1.json (job w1, 1 Dec 2026: the 120 TO WRITE records, six lines each)')
    save(os.path.join(D, 'lines', 'shared-street.json'), ss)

# 4. fares
fp = os.path.join(DR, 'fares-stage1.json')
fa = load(os.path.join(D, 'fares.json'))
if os.path.exists(fp):
    rides = collections.defaultdict(list)
    for l in load(fp)['lines']:
        rides[re.match(r'[a-z_]+\.\d', l['for']).group(0)].append(l)
    for p in fa['fare_people']:
        for r in p['rides']:
            if r['id'] in rides:
                ls = rides[r['id']]
                r['lines'] = [l['text'].strip() for l in ls]
                r['line_slots'] = [l['situation'] for l in ls]
                r['lines_src'] = SRC.format('fares-stage1.json') + '; kept prototype words where marked'
                counts['fares'] += sum(1 for l in ls if 'kept from fares.json' not in l.get('for', ''))
                counts['fare_rides'] += 1
    fa['counts']['rides_with_words'] = sum(1 for p in fa['fare_people'] for r in p['rides'] if not any('TO WRITE' in t for t in r['lines']))
    save(os.path.join(D, 'fares.json'), fa)

# 5. situations
ls = load(os.path.join(D, 'line-situations.json'))
have = {s['situation'] for s in ls['situations']}
NEW = {'ask': "the person's own ask of Frank, from their card", 'refuse': 'the person turns Frank down',
       'gossip': 'the person passes on something they hold, at the strength they hold it', 'debt': "a debtor's own words about their debt (OL-31)"}
allc = collections.Counter()
for f in glob.glob(os.path.join(D, 'lines', '*.json')):
    for x in load(f)['lines']:
        allc[x['situation']] += 1
for s in ls['situations']:
    s['lines'] = allc.get(s['situation'], s['lines'])
for sit in sorted(set(allc) - have):
    ls['situations'].append({'situation': sit, 'lines': allc[sit],
                             'live_when': NEW.get(sit, 'authored story lines, stage 1 (job w1): see the line\'s "for"')})
save(os.path.join(D, 'line-situations.json'), ls)

for k, v in sorted(counts.items()):
    print(k, v)
print('TOTAL new', sum(v for k, v in counts.items() if k != 'fare_rides'))
