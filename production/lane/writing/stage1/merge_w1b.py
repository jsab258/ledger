#!/usr/bin/env python3
"""Merge job w1b's drafts (drafts-w1b/) into the blueprint data. Idempotent: run twice, same files.

- ledger-texts-stage1.json and letters-stage1.json: field changes applied where the field still holds "old"
  (or is missing for a new field or record); a field already holding "new" is left.
- frank-decisions-stage1.json: Frank's decision and act lines into lines/frank.json (ids frank.s1.*).
- said-to-face-stage1.json: the said-to-face bank into lines/story.json (ids s1.stf.*).
- line-situations.json: the new situations, story states and paths.
"""
import json, os, re, collections

HERE = os.path.dirname(os.path.abspath(__file__))
DR = os.path.join(HERE, 'drafts-w1b')
D = os.path.normpath(os.path.join(HERE, '..', '..', 'blueprint', 'data'))
SRC = 'production/lane/writing/stage1/drafts-w1b/{} (job w1b, 1 Dec 2026)'
RENAME = {'would_not_answer': 'landing_name_refused'}  # the same path named by two writers

def load(p):
    return json.load(open(p))

def save(p, d):
    with open(p, 'w') as f:
        json.dump(d, f, indent=1, ensure_ascii=False)
        f.write('\n')

def rename_ids(o):
    if isinstance(o, dict):
        return {k: (([RENAME.get(x, x) for x in v] if k in ('path', 'story') and isinstance(v, list) else rename_ids(v))) for k, v in o.items()}
    if isinstance(o, list):
        return [rename_ids(x) for x in o]
    return o

SEG = re.compile(r'([A-Za-z_]+)(?:\[id=([^\]]+)\])?(?:\[(\d+)\])?')

def apply(doc, where, old, new):
    parts = where.split('.')
    cur = doc
    for i, p in enumerate(parts):
        m = SEG.fullmatch(p)
        key, rid, idx = m.group(1), m.group(2), m.group(3)
        last = i == len(parts) - 1
        if rid is not None:
            lst = cur[key]
            hit = [x for x in lst if x.get('id') == rid]
            if not hit:
                if last and old in (None, ''):
                    lst.append(new); return 'added'
                raise KeyError(where)
            if last:
                j = lst.index(hit[0])
                if hit[0] == new: return 'same'
                if old not in (None, '') and hit[0] != old: return 'CONFLICT'
                lst[j] = new; return 'changed'
            cur = hit[0]
        elif idx is not None:
            if last:
                if cur[key][int(idx)] == new: return 'same'
                if cur[key][int(idx)] != old: return 'CONFLICT'
                cur[key][int(idx)] = new; return 'changed'
            cur = cur[key][int(idx)]
        else:
            if last:
                if cur.get(key) == new: return 'same'
                if key in cur and old not in (None, '') and cur[key] != old: return 'CONFLICT'
                cur[key] = new; return 'changed'
            cur = cur[key]

report = collections.Counter()
for draft, target in (('ledger-texts-stage1.json', 'ledger-texts.json'), ('letters-stage1.json', 'letters-and-print.json')):
    doc = load(os.path.join(D, target))
    for c in load(os.path.join(DR, draft))['changes']:
        r = apply(doc, c['where'], c.get('old'), rename_ids(c['new']))
        report[(target, r)] += 1
        if r == 'CONFLICT':
            print('CONFLICT', target, c['where'])
    save(os.path.join(D, target), doc)

def words(t):
    return len(t.split())

# Frank's lines
fj = load(os.path.join(D, 'lines', 'frank.json'))
have = {l['id'] for l in fj['lines']}
dec = load(os.path.join(DR, 'frank-decisions-stage1.json'))
n = collections.Counter()
for l in dec['lines']:
    sit = l['situation']
    key = sit.replace('decision.s1.', '').replace('act.', 'act_')
    n[(key, l['stance'])] += 1
    rid = f"frank.s1.{key}.{l['stance']}.{n[(key, l['stance'])]:02d}".lower()
    if rid in have:
        continue
    rec = {'id': rid, 'who': 'frank_nowak', 'situation': sit, 'text': l['text'], 'once': 'never', 'stance': l['stance'],
           'not_twice_in_one_talk': True, 'words': words(l['text']), 'tokens': l.get('tokens', []),
           'src': SRC.format('frank-decisions-stage1.json'), 'stage1': True, 'for': l.get('for', '')}
    for k in ('marked', 'answer'):
        if k in l: rec[k] = l[k]
    if l.get('when'): rec['when'] = rename_ids(l['when'])
    fj['lines'].append(rec)
fj['decisions_stage1'] = dec['decisions']
fj['decisions_stage1_note'] = 'Stage 1 decisions (job w1b, 1 Dec 2026): each has its lines under situation decision.s1.<id> with stance yes, no, keep, twice (field answer) and outcome stances; act.<act> are the act menu templates reachable by pad (3.6.6), tokens filled in play. The prototype decision.* lines above stay until the builder retires them.'
save(os.path.join(D, 'lines', 'frank.json'), fj)

# said to face
sj = load(os.path.join(D, 'lines', 'story.json'))
have = {l['id'] for l in sj['lines']}
stf = load(os.path.join(DR, 'said-to-face-stage1.json'))
n = collections.Counter()
for l in stf['lines']:
    n[(l['deed'], l['who'])] += 1
    rid = f"s1.stf.{l['deed']}.{l['who']}.{n[(l['deed'], l['who'])]:02d}"
    if rid in have:
        continue
    cond = {'deed': l['deed']}
    for k in ('regard', 'time'):
        if l.get(k): cond[k] = l[k]
    rec = {'id': rid, 'who': l['who'], 'situation': 'story.said_to_face', 'text': l['text'], 'once': 'week', 'words': words(l['text']),
           'tokens': [], 'src': SRC.format('said-to-face-stage1.json'), 'stage1': True, 'conditions': cond,
           'witness_kind': l['witness_kind'], 'held': l['held'], 'for': l.get('for', '')}
    if l.get('when'): rec['when'] = rename_ids(l['when'])
    sj['lines'].append(rec)
for l in sj['lines']:
    if l['id'] == 'story.said_to_face.to_write':
        l['status'] = 'stage 1 written (job w1b, 1 Dec 2026): ids s1.stf.*, 27 deed kinds by five witness kinds; later stages owed'
    if l['id'] == 'story.decisions.to_write':
        l['status'] = "stage 1 written (job w1b, 1 Dec 2026): Frank's lines in lines/frank.json, situations decision.s1.* and act.*; later stages owed"
sj['deed_kinds_stage1'] = stf['deed_kinds']
save(os.path.join(D, 'lines', 'story.json'), sj)

# situations, states, paths
ls = load(os.path.join(D, 'line-situations.json'))
cnt = collections.Counter()
for f in ('frank.json', 'story.json'):
    for l in load(os.path.join(D, 'lines', f))['lines']:
        cnt[l['situation']] += 1
sits = {s['situation']: s for s in ls['situations']}
for s, c in cnt.items():
    if s.startswith(('decision.s1.', 'act.')) or s == 'story.said_to_face':
        live = 'the talk screen, a decision (3.6.5), stage 1' if s.startswith('decision') else ('the talk screen, the act menu (3.6.6)' if s.startswith('act.') else 'within a game day of a deed of weight the speaker holds (STORY-FRAME 7)')
        if s in sits:
            sits[s]['lines'] = c
        else:
            ls['situations'].append({'situation': s, 'lines': c, 'live_when': live})
NEW = {
 'story': {
  'tin_night_money': ('the tin holds money that no fare explains', 'the carry paid, or money put in the tin (N01, S06)'),
  'lee_hook_held': ('Frank holds, from Darren or the caff, that Lee carries word to Stathers', 'a told holding (N03, card)'),
  'iveson_fire_iron_held': ('Frank holds that Iveson bought iron out of the burned warehouse', 'a told holding (debt_iveson)'),
  'victim_in_infirmary': ('the person Frank\'s car knocked down was taken to the Infirmary, where Father Walsh sees them on his sick calls', 'the car rule (canon; S20) when Frank stops to help or an ambulance comes'),
 },
 'path': {
  'ask_refused': ('Frank told Ron no and held to it when asked twice; Ron walked the answer down alone', 'scene 02, the ask on the rank'),
  'ask_waiting': ('the ask was heard and not answered that night', 'scene 02, the ask left standing'),
  'landing_name_refused': ('at the landing Frank would not answer to "Mickey\'s" and was sent away', 'scene 03'),
  'line_fare': ('the line in the book was written as a fare', 'scene 04'),
  'line_truth': ('the line in the book was written as the truth', 'scene 04'),
  'line_blank': ('the line in the book was left blank', 'scene 04'),
  'carry_in_cab': ('Frank took the envelope down in car two with no fare booked (exclusive of carry_fare_cover)', 'scene 03, the cab route'),
  'carry_fare_cover': ('Frank took the envelope down on a booked fare for the last boat (exclusive of carry_in_cab)', 'scene 03, the cab route'),
  'carry_dark_way': ('Frank took the yards\' lane, the dark way, with the envelope', 'S05 branch 2'),
  'carry_in_coat': ('he carried it in Ron\'s dark coat, so a distant watcher holds a shape, not a face', 'S04, the coat'),
  'carry_ran': ('he ran when PC Haigh called out on the carry', 'S05 branch 4'),
  'ran_lost': ('on that run he got clear', 'S05 branch 4'),
  'ran_caught': ('on that run Haigh collared and searched him', 'S05 branch 4'),
  'envelope_opened': ('he looked inside the envelope before the landing', 'scene 03'),
  'envelope_empty': ('he brought the envelope down with nothing in it', 'scene 03'),
  'van_followed': ('he followed the van from the landing', 'scene 03'),
  'fight_lee': ('the fight was with Lee Drewery over his fifteen pounds', 'S08'),
  'search_took': ('he took something off the man he searched', 'N04'),
  'search_left': ('he went through the pockets and took nothing', 'N04'),
  'on_darren': ('the debtor the deed was done to was Darren Milner', 'S03'),
  'on_lee': ('the debtor given terms was Lee Drewery', 'N03'),
  'goods_wayne': ('the goods taken were Wayne\'s fourteen-inch portable for his thirty pounds', 'debt book, Tuesday'),
  'goods_dennis': ('the goods taken were Dennis Iveson\'s battery for car two', 'debt book, Tuesday'),
  'free_fare_walsh': ('the fare he would not charge was Father Walsh\'s ride home from the Infirmary', 'fares'),
  'claim_paid': ('he told Sheila a debtor had paid when he had not', 'N04, the claim to Sheila'),
  'bluff_ron': ('he told Lee that Ron was round the corner when Ron was at the rank', 'N03'),
 }}
for kind, lst in (('story', 'story_states'), ('path', 'paths')):
    known = {x['id'] for x in ls[lst]}
    for i, (means, setby) in NEW[kind].items():
        if i not in known:
            ls[lst].append({'id': i, 'means': means, 'set_by': setby + ' (job w1b)'})
save(os.path.join(D, 'line-situations.json'), ls)
print(dict(report))
print('frank.json lines', len(fj['lines']), 'story.json lines', len(sj['lines']))
