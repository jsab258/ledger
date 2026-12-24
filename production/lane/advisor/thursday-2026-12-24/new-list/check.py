#!/usr/bin/env python3
"""Checks the building list. Run: python3 check.py   (ends with PASS or FAIL)

 1. Every row of the staged table (806) stands in parts.csv exactly once, unchanged in name and stage.
 2. Every part with a heading of its own in the blueprint's chapters 1 to 10 has a row. A part the table gives
    two stages and the list builds once and early has a second row (id+2) for its later half.
 3. The map: each of its roads, plots, places to walk into and rooms stands in map.csv exactly once, with a row
    that pays for it in the step named there; counted things (lamps, bollards, posts) in the map's own number.
 4. His hands: each of the verb book's 73 acts belongs to a part and a step (hands.csv).
 5. The story: every card from S11 on that is not struck is staged in exactly one row, no struck one is.
    Each of the 54 authored jobs has a row that pays for it, and the ones round three struck say so.
 6. The order, both as agreed and as recommended: no step before a step or a part it needs ("!" = needs it whole,
    not only its light form), no light form after the whole, nobody can die before a death is answered,
    and Unreal does not start before the end of piece 5 (his word of 24 December: decided after he has played).
 7. The hours: each row's halves add up and fit its PC mark; a row counted elsewhere really is paid there,
    or says it exists and does; each step he plays has an hour for his notes; no step over 56 hours.
 8. LIST.md is what make_list.py writes from these files, when.csv what when.py reckons, and ONE-PAGE.md
    keeps his rules (250 words, no part numbers, no long dashes) and names no month that the calendar does not give.
What it cannot see: whether a size is right, whether a finish line is worth playing, whether a part's text was understood.
"""
import csv, re, os, sys, glob, json, subprocess, collections
HERE = os.path.dirname(os.path.abspath(__file__))
LANE = os.environ.get('LANE', '/home/claude/lane')
BP = LANE + '/production/lane/blueprint/'
bad = []
def fault(s): bad.append(s)
def load(n): return list(csv.DictReader(open(f'{HERE}/{n}', newline='')))
F = lambda x: float(x or 0)
table = list(csv.reader(open(LANE + '/production/lane/build-plan/STAGES.csv', newline='')))[1:]
parts, steps = load('parts.csv'), load('steps.csv')
S = {s['step']: s for s in steps}
if len(S) != len(steps): fault('a step stands twice')
of = collections.defaultdict(list)
for r in parts: of[r['id']].append(r)
live = [r for r in parts if r['piece'] != 'out']
rows = {r['row']: r for r in parts if r['row']}
STARTED = {'1.1', '1.2', '1.5', '1.6', '1.7'}  # running since the morning of 24 December
ORDERS = {n: {s['step']: int(s[n]) for s in steps} for n in ('place_in_agreed_order', 'place_in_recommended_order')}

# 1 the staged table
if len(table) != 806: fault(f'the staged table has {len(table)} rows, not 806')
seen = collections.Counter(r['row'] for r in parts if r['comes_from'] == 'the staged table')
for n, t in enumerate(table, 1):
    if seen[str(n)] != 1: fault(f'row {n} ({t[0]}) stands {seen[str(n)]} times')
for r in parts:
    if r['comes_from'] != 'the staged table':
        if r['row']: fault(f'{r["id"]}: has a table row but does not say it comes from there')
        if len(of[r['id']]) != 1: fault(f'{r["id"]}: a row of our own stands {len(of[r["id"]])} times')
        continue
    n = int(r['row'])
    if not 1 <= n <= len(table): fault(f'row {n} is not in the table'); continue
    if (r['id'], r['kind'], r['old_stage']) != tuple(table[n - 1][:3]): fault(f'row {n}: {r["id"]} is not {table[n-1][0]}')

# 2 the blueprint's headings and the later halves
for f in glob.glob(BP + 'BLUEPRINT-*.md'):
    if re.search(r'BLUEPRINT-(0[1-9]|10)-', f):
        for h in re.findall(r'^### (\S+) ', open(f).read(), re.M):
            if h not in of: fault(f'blueprint part {h} is in no row')
for r in live:
    if ',' in r['old_stage'] and r['kind'] == 'blueprint part' and r['piece'] == '1' and r['id'] + '+2' not in of: fault(f'{r["id"]}: stages {r["old_stage"]}, built once in {r["step"]}, its later half has no row')
for i in of:
    if i.endswith('+2') and i[:-2] not in of: fault(f'{i}: half of nothing')

# every row is placed and explained
OUT = '''OUT-01 OUT-02 OUT-03 OUT-04 OUT-05 OUT-06 OUT-07 OUT-08 OUT-09 OUT-10 OUT-11 OUT-12 OUT-13 9.14 D22 CS-OUT INV-31 TP-R C13 6.11.1 6.11.2 6.11.3 RT-09 10.6 GD-06'''.split()
for i in sorted({r['id'] for r in parts if r['piece'] == 'out'} - set(OUT)): fault(f'{i} is left out, and is not on the list of what may be (OUT in this file, each with canon or his word behind it)')
KINDS = {'a save opens in the next build': 'X2.3e', 'after a crash or a closed tab': 'X2.3f', 'speed and memory with the whole town': 'X4.9c', 'the same in week seven': 'X5.17b', 'the 126 small basics': 'X2.19b', 'teaching by play': '6.5',
         'pad, keyboard, settings': '6.6', 'faces that speak': '5.2.4', 'music and radio': 'X4.5c', 'sounds without a recording': 'INV-29', 'the dated days of the calendar': 'X5.18c', 'the night of the fireworks': 'X5.12b', 'answers by the thousand': 'X4.1b', 'real people play it': 'X1.4d'}
for k, i in KINDS.items():
    if not any(F(r['hours']) > 0 for r in of[i]): fault(f'{k}: no row pays for it ({i})')
BASIS = {'measured': 1.25, 'scaled from a measured thing': 1.5, 'guess': 2.25, 'counted in another row': 0, 'not sized': 0}
for r in parts:
    w = r['id'] + (f' (row {r["row"]})' if r['row'] else '')
    if r['piece'] == 'out':
        if not r['out_reason']: fault(w + ': out without a reason')
        if r['step'] or F(r['hours']): fault(w + ': out, yet it has a step or hours')
        continue
    if r['step'] not in S: fault(f'{w}: no step {r["step"]}'); continue
    if S[r['step']]['piece'] != r['piece']: fault(w + ': piece and step differ')
    if r['light_first_in_step'] and r['light_first_in_step'] not in S: fault(f'{w}: no step {r["light_first_in_step"]} for its light form')
    if r['basis'] not in BASIS: fault(w + ': no basis'); continue
    if len(r['basis_note']) < 2: fault(w + ': its hours are not explained')
    if r['exists_already'] not in ('the joined game', "the town's code", "the evening's rules", 'the Unreal game', 'on paper only', 'nothing'): fault(w + ': what exists?')
    h, a, b = F(r['hours']), F(r['hours_with_pc']), F(r['hours_without_pc'])
    if r['basis'] == 'not sized':
        if r['hours'] != '' or r['piece'] != '6': fault(w + ': only the Unreal piece may be without a size, and then without hours')
        continue
    if r['hours'] == '': fault(w + ': no hours')
    if (r['basis'] == 'counted in another row') != (h == 0): fault(w + ': counted elsewhere and yet sized, or sized at nothing')
    if r['basis'] in ('measured', 'scaled from a measured thing') and (not re.search(r'\d|\b(one|two|three|ten|eight)\b', r['basis_note']) or re.search('never|nothing like', r['basis_note'])): fault(w + ': called measured, and names no measurement')
    if min(h, a, b) < 0: fault(w + ': hours below nothing')
    m = re.match(r'(\d+) [\w ]+? at ([\d.]+|half an|a quarter) h(?:our)?( and)?', r['basis_note'])
    if m and not m[3] and 'less' not in r['basis_note']:
        x = int(m[1]) * {'half an': 0.5, 'a quarter': 0.25}.get(m[2], 0) or int(m[1]) * float(m[2] if m[2][0].isdigit() else 0)
        if abs(x - h) > 0.1: fault(f'{w}: {m[1]} at {m[2]} are {x:g} hours, not {h:g}')
    if abs(a + b - h) > 0.03: fault(f'{w}: {a} with the PC and {b} without are not {h}')
    if h and {'without the PC': a > 0, 'needs the PC': b > 0.01, 'both': a == 0 and b == 0}.get(r['pc'], True): fault(f'{w}: "{r["pc"]}" does not fit its halves')

# 3 the map
M, RO = json.load(open(BP + 'data/map.json')), json.load(open(BP + 'data/rooms.json'))
cover = load('map.csv')
want = {'road': {x['id'] for x in M['roads']}, 'plot': {x['id'] for x in M['plots']}, 'room': {x['id'] for x in RO['rooms']},
        'place to walk into': {x['id'] for x in M['plots'] if x.get('enterable')}}
got = collections.defaultdict(collections.Counter)
for c in cover:
    got[c['kind']][c['id']] += 1
    pay = [q for q in of.get(c['paid_in_row'], []) if q['step'] == c['step']]
    if not pay: fault(f'{c["kind"]} {c["id"]}: row {c["paid_in_row"]} is not in step {c["step"]}')
    elif not any(F(q['hours']) > 0 for q in pay): fault(f'{c["kind"]} {c["id"]}: row {c["paid_in_row"]} pays nothing')
    if c['kind'] == 'counted group' and int(c['count']) != len(M.get(c['id'], [])): fault(f'{c["name"]}: {c["count"]} in map.csv, {len(M.get(c["id"], []))} in the map')
for k, ids in want.items():
    for i in sorted(ids - set(got[k])): fault(f'{k} {i} of the map is in no step')
    for i in sorted(set(got[k]) - ids): fault(f'{k} {i} is not in the map')
    for i, n in got[k].items():
        if n != 1: fault(f'{k} {i} stands {n} times')
for n, i in (('4.3.3', 19), ('X2.16a', 28), ('X2.17a', 9), ('X5.4b', 5), ('4.3.5', 2)):
    m = sum(1 for c in cover if c['kind'] == 'room' and c['paid_in_row'] == n)
    if m != i or not of[n][0]['basis_note'].startswith(f'{m} room'): fault(f'{n}: map.csv gives it {m} rooms, its hours are for "{of[n][0]["basis_note"][:9]}"')

off = collections.Counter(c['paid_in_row'] for c in cover if c['kind'].startswith('scene room'))
if off != {'4.3.7': 4, '4.3.8': 1, 'X5.5d': 2, 'X5.9a': 2, 'X5.14b': 3}: fault(f'the twelve rooms off the walked map (police station four, ward, committee, council, bank, solicitor, court, visiting room, Custom House): {sum(off.values())} stand in map.csv')

# 4 his hands
verbs, hands = {v['id'] for v in json.load(open(BP + 'data/verbs.json'))['verbs']}, load('hands.csv')
for v in sorted(verbs ^ {h['verb'] for h in hands}): fault(f'act {v}: in only one of the two lists')
for h in hands:
    if not any(q['step'] == h['step'] for q in of.get(h['part'], [])): fault(f'act {h["verb"]}: part {h["part"]} is not in step {h["step"]}')

# 5 the story and its jobs
cards = {}
for m in re.finditer(r'^#+ (S\d+b?|F\d+) (.*)$', open(LANE + '/production/lane/story/paper/SPINE-CARDS.md').read(), re.M): cards[m[1]] = '(struck)' in m[2]
staged = collections.Counter()
for r in live:
    if r['what'].startswith('cards '): staged.update(re.findall(r'\b[SF]\d+b?\b', r['what']))
for c, struck in cards.items():
    late = c[0] == 'F' and c != 'F1' or c[0] == 'S' and int(re.search(r'\d+', c)[0]) >= 11
    if c in ('S59', 'S60', 'S61') or not late: continue
    if struck and staged[c]: fault(f'card {c} is struck and still staged')
    if not struck and staged[c] != 1: fault(f'card {c} is staged {staged[c]} times')
for s in steps:
    if re.search(r'five mornings\b(?! on time)|every morning is graded', ' '.join((s['name'], s['what_he_plays'], s['finish_line']))) and s['step'] == '5.16': fault('step 5.16 still tells the five mornings that round three struck')
jobs = {r['job']: r for r in load('jobs.csv')}
for j in sorted({os.path.basename(f)[:-5] for f in glob.glob(BP + 'data/jobs/*.json')} ^ set(jobs)): fault(f'job {j}: in only one of the two lists')
OLD = re.search(r'Stale stage 3 data after round 3.*', open(BP + 'BLUEPRINT-11-conflicts-and-gaps.md').read())[0]
for j, r in jobs.items():
    if not any(F(q['hours']) > 0 and q['step'] == r['step'] for q in of.get(r['paid_in_row'], [])): fault(f'job {j}: row {r["paid_in_row"]} pays nothing in step {r["step"]}')
    if (j + '.json' in OLD) == (r['state'] == 'as the story stands'): fault(f'job {j}: old or not? chapter 11 and jobs.csv differ')

# 6 the order
for name, at in ORDERS.items():
    if sorted(at.values()) != list(range(1, len(steps) + 1)): fault(name + ': places are not 1 to n'); continue
    def stands(need, by):
        whole = need.endswith('!'); q = of.get(need.rstrip('!'), [])
        return any(x['piece'] == 'out' or at[x['step']] <= by or (not whole and x['light_first_in_step'] and at[x['light_first_in_step']] <= by) for x in q if x['piece'] == 'out' or x['step'] in at)
    for s in steps:
        if not s['needs_steps'].strip() and s['step'] not in STARTED: fault(f'step {s["step"]} says that it needs nothing before it')
        for n in s['needs_steps'].split():
            if n not in at: fault(f'{s["step"]} needs {n}, which does not exist')
            elif at[n] >= at[s['step']]: fault(f'{name}: {s["step"]} needs {n}, which comes later')
        for n in s['needs_parts'].split():
            if not stands(n, at[s['step']]): fault(f'{name}: step {s["step"]} needs {n}, which does not stand yet')
    for r in live:
        if r['step'] not in at: continue
        if r['light_first_in_step'] in at and at[r['light_first_in_step']] >= at[r['step']]: fault(f'{name}: {r["id"]} is whole in {r["step"]} before its light form in {r["light_first_in_step"]}')
        for n in r['needs_parts'].split():
            if n.rstrip('!') not in of: fault(f'{r["id"]} needs {n}, which stands nowhere')
            elif not stands(n, at[r['step']]): fault(f'{name}: {r["id"]} in {r["step"]} needs {n}, which does not stand yet')
    for deadly in ('RT2-11', 'RT2-12', 'D06', 'D07', 'CS-16', '1.3.10', 'X5.12a', 'CS-22'):
        for answer in ('2.16', 'CS-27', '2.5.5'):
            if not all(stands(answer + '!', at[r['step']]) for r in of[deadly] if r['step'] in at): fault(f'{name}: {deadly} can kill before {answer} answers it')
    last = max(at[s['step']] for s in steps if s['piece'] == '5')
    if any(at[s['step']] < last for s in steps if s['piece'] == '6'): fault(name + ': an Unreal step stands before the end of piece 5, against his word of 24 December')

# 7 the hours
REF = re.compile(r'\b(X\d\.\d+[a-z]?|[A-Z]{1,4}2?-?[A-Z]?\d+(?:\.\d+)*|\d\.\d+(?:\.\d+)?|data/[\w./-]+\w/?|jobs\.csv)')
def paid(r, trail=()):
    """does a counted row end at a row with hours, or at something that says it exists and does?"""
    n = r['basis_note']
    if r['id'] in trail: return 'it goes in a circle'
    if n.startswith('made on') or n == "the evening's clock": return '' if r['exists_already'] in ('the joined game', "the evening's rules") else 'made, but nothing exists'
    if n == 'done': return '' if r['exists_already'] not in ('on paper only', 'nothing') else 'done, but nothing exists'
    if n == 'finished': return '' if r['kind'] == 'data file' and os.path.exists(BP + r['id'].split(',')[0].split(' ')[0]) else 'finished, but no such file'
    if n.startswith('paper, done'): return '' if r['kind'] in ('data file', 'inventory item') or r['id'].startswith('5.1') else 'paper only, and yet a thing to build'
    if n in ('part of every hour', "the step's own finish line", 'the data files', 'the rules that carry it'): return '' if r['kind'] in ('law',) or r['id'][:2] in ('9.', '8.', '7.') else 'too easy an excuse for this kind of row'
    if n.startswith('nothing to build'): return '' if r['id'] in ('D11',) else 'nothing to build, and yet in a step'
    hit, late = False, []
    for x in REF.findall(n) + ['row ' + x for x in re.findall(r'\brows? (\d+)', n)]:
        if x == 'jobs.csv': return ''
        q = [rows[x[4:]]] if x.startswith('row ') and x[4:] in rows else of.get(x, []) or of.get(x + '.1', [])
        q = [y for y in q if y is not r]
        if not q:
            if x not in ('TP-06', 'data/people'): return f'counted in {x}, which does not exist'
            continue
        for y in q:
            if y['piece'] == 'out': continue
            if F(y['hours']) > 0 or (y['basis'] == 'counted in another row' and not paid(y, trail + (r['id'],))):
                hit = True; late.append(y)
    if not hit: return f'counted where? "{n}"'
    for name, at in ORDERS.items():
        if all(at[y['step']] > at[r['step']] and not (y['light_first_in_step'] and at[y['light_first_in_step']] <= at[r['step']]) for y in late if y['step'] in at): return f'{name}: paid only later, in {late[0]["step"]}'
    return ''
for r in live:
    if r['basis'] == 'counted in another row':
        e = paid(r)
        if e: fault(f'{r["id"]} ({r["step"]}): {e}')
h = collections.defaultdict(collections.Counter)
for r in live:
    for k in (r['step'], 'piece ' + r['piece']):
        c = h[k]; c['rows'] += 1; c['hours'] += F(r['hours']); c['pc'] += F(r['hours_with_pc']); c['no'] += F(r['hours_without_pc']); c['high'] += F(r['hours']) * BASIS.get(r['basis'], 0)
        c[r['basis'][:1]] += F(r['hours'])
        if r['basis'] == 'not sized': c['open'] += 1
for s in steps:
    n = sum(1 for r in live if r['id'] == 'Y' + s['step'] and r['step'] == s['step'])
    if s['piece'] != '6' and n != 1: fault(f'step {s["step"]}: {n} rows for his notes and the joining')
    c = h[s['step']]
    if s['piece'] != '6' and not 8 <= c['hours'] <= 56: fault(f'step {s["step"]} has {c["hours"]:.0f} hours; a step has about 10 to 55')
    for k in ('name', 'what_he_plays', 'finish_line', 'what_it_asks_of_him'):
        if not s[k].strip(): fault(f'step {s["step"]}: no {k}')
    if s['what_it_asks_of_him'] == 'nothing' and s['step'] not in ('4.8', '6.2'): fault(f'step {s["step"]} gives him nothing')

if __name__ == '__main__':
    print('step   hours  with PC  without   high  rows  name')
    for s in steps:
        c = h[s['step']]
        print(f'{s["step"]:5} {c["hours"]:6.1f} {c["pc"]:8.1f} {c["no"]:8.1f} {c["high"]:6.0f} {c["rows"]:5}  {s["name"]}' if c['hours'] else f'{s["step"]:5}      ?                          {c["rows"]:5}  {s["name"]}')
    print()
    tot = collections.Counter()
    for p in '123456':
        c = h['piece ' + p]
        if p in '2345': tot.update(c)
        print(f'piece {p}: {c["hours"]:6.0f} h ({c["pc"]:.0f} with the PC, {c["no"]:.0f} without), high end {c["high"]:.0f}; {c["rows"]} rows, {c["open"]} of them not sized')
    print(f'pieces 2 to 5: {tot["hours"]:.0f} h ({tot["pc"]:.0f} with the PC); high end {tot["high"]:.0f}; measured {tot["m"]:.0f}, scaled from something measured {tot["s"]:.0f}, guessed {tot["g"]:.0f}')
    print(f'{len(parts)} rows, {len(parts) - len(live)} of them out; {len(cover)} lines of the map; {len(hands)} acts of his hands; {len(jobs)} jobs; {len(cards)} story cards')
    # 8 the papers
    for tool, name in (('when.py', 'when.csv'), ('make_list.py', 'LIST.md')):
        out = subprocess.run([sys.executable, f'{HERE}/{tool}', '--print'], capture_output=True, text=True)
        if out.returncode: fault(f'{tool} fails: {out.stderr.strip().splitlines()[-1] if out.stderr else "?"}')
        elif out.stdout != open(f'{HERE}/{name}').read(): fault(f'{name} is not what {tool} makes from these files')
    one = open(HERE + '/ONE-PAGE.md').read()
    words = len(re.findall(r"[^\s|*#\-]\S*", one))
    if words > 250: fault(f'ONE-PAGE.md has {words} words, not 250 at most')
    if '\u2014' in one or '\u2013' in one: fault('ONE-PAGE.md has a long dash')
    if re.search(r'\b\d\.\d{1,2}\b|\bX\d|\.csv|\.py|\bPC-|finish line|sandbox', one): fault('ONE-PAGE.md has a part number or jargon')
    MON = 'January February March April May June July August September October November December'.split()
    cal = {c['milestone']: c for c in load('when.csv')}
    month = lambda c, k: MON[int(cal[c][k][5:7]) - 1]
    LINES = {'The evening': ('the evening', 'the evening'), 'A lap': ('a lap of the whole loop',) * 2, 'Steal a car': ('a car he takes', 'a chase'), 'Shops': ('shops to walk into', 'the first fight'),
             'The town in rain': ('the whole Hook, in all weathers',) * 2, 'The first week': ('the first week',) * 2, 'A gun': ('a gun', 'the Landing'), 'The story': ('the story to its end',) * 2}
    told = {l.split('|')[1].strip(): l.split('|')[2] for l in one.splitlines() if l.startswith('| ') and 'You play' not in l}
    for k, (a, b) in LINES.items():
        q = [v for x, v in told.items() if x.startswith(k)]
        if len(q) != 1: fault(f'ONE-PAGE.md: {len(q)} lines for "{k}"'); continue
        m = re.findall('|'.join(MON), q[0])
        if not m or (m[0], m[-1]) != (month(a, 'middle'), month(b, 'bad')): fault(f'ONE-PAGE.md, "{k}": says {q[0].strip()}; the calendar says {month(a, "middle")} to {month(b, "bad")}')
    import datetime as D
    left = [round((D.date(2027, 12, 31) - D.date.fromisoformat(cal['piece 5 closed'][k])).days / 7) for k in ('middle', 'bad')]
    if f'{left[0]} weeks, or {"none one two three four five six seven eight nine ten".split()[max(left[1], 0)] if left[1] < 11 else left[1]}' not in one: fault(f'ONE-PAGE.md: the weeks left for Unreal are {left[0]} or {left[1]}')
    print()
    for b in dict.fromkeys(bad): print('FAULT', b)
    print('PASS' if not bad else f'FAIL: {len(set(bad))} faults')
    sys.exit(bool(bad))
