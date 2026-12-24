#!/usr/bin/env python3
"""Checks the building list. Run: python3 check.py   (ends with PASS or FAIL)

1. Every row of the staged table (build-plan/STAGES.csv, 806 rows) stands in parts.csv exactly once.
2. Every part that has its own heading in the blueprint's chapters 1 to 10 stands there too.
3. No step needs a step that comes later. No story is walked before the parts it proves stand
   (whole, or in their light form). No light form comes after the whole. In both orders:
   the one agreed as a sketch and the one proposed.
4. A row counted in another row names a row that exists, and each of the 54 authored jobs a row that pays for it.
5. Adds the hours by step and piece, and says how sure they are.
"""
import csv, re, os, sys, glob, subprocess, collections
HERE = os.path.dirname(os.path.abspath(__file__))
LANE = os.environ.get('LANE', '/home/claude/lane')
bad = []
def fault(s): bad.append(s)

# the staged table, from the working tree or, if it is gone, from git
p = LANE + '/production/lane/build-plan/STAGES.csv'
if os.path.exists(p):
    text = open(p, newline='').read()
else:
    c = subprocess.run(['git', '-C', LANE, 'log', '--all', '--format=%h', '-1', '--', 'production/lane/build-plan/STAGES.csv'], capture_output=True, text=True).stdout.split()[0]
    text = subprocess.run(['git', '-C', LANE, 'show', c + ':production/lane/build-plan/STAGES.csv'], capture_output=True, text=True).stdout
table = list(csv.reader(text.splitlines()))[1:]
parts = list(csv.DictReader(open(HERE + '/parts.csv', newline='')))
steps = list(csv.DictReader(open(HERE + '/steps.csv', newline='')))
S = {s['step']: s for s in steps}

# 1
seen = collections.Counter(r['row'] for r in parts if r['comes_from'] == 'the staged table')
for n, t in enumerate(table, 1):
    if seen[str(n)] != 1: fault(f'row {n} ({t[0]}) stands {seen[str(n)]} times')
for r in parts:
    if r['comes_from'] != 'the staged table': continue
    n = int(r['row'])
    if not 1 <= n <= len(table): fault(f'row {n} is not in the table'); continue
    if (r['id'], r['kind'], r['old_stage']) != tuple(table[n - 1][:3]): fault(f'row {n}: {r["id"]} is not {table[n-1][0]}')

# 2
ids = {r['id'] for r in parts}
heads = set()
for f in glob.glob(LANE + '/production/lane/blueprint/BLUEPRINT-*.md'):
    if not re.search(r'BLUEPRINT-(0[1-9]|10)-', f): continue
    heads |= {m for m in re.findall(r'^### (\S+) ', open(f).read(), re.M)}
for h in sorted(heads - ids): fault(f'blueprint part {h} is in no row')

# every row is placed, sized and explained
SIZED = {'measured', 'scaled from a measured thing', 'guess', 'counted in another row', 'not sized'}
for r in parts:
    who = r['id'] + (f' (row {r["row"]})' if r['row'] else '')
    if r['piece'] == 'out':
        if not r['out_reason']: fault(who + ': out without a reason')
        continue
    if r['step'] not in S: fault(who + f': no step {r["step"]}'); continue
    if S[r['step']]['piece'] != r['piece']: fault(who + ': piece and step differ')
    if r['basis'] not in SIZED: fault(who + ': no basis')
    if r['basis'] == 'not sized':
        if r['hours'] != '': fault(who + ': not sized, yet it has hours')
        if r['piece'] != '6': fault(who + ': only the Unreal piece may be without a size')
    elif r['hours'] == '': fault(who + ': no hours')
    if r['basis'] != 'counted in another row' and r['basis'] != 'not sized' and float(r['hours']) <= 0: fault(who + ': sized at nothing')
    if r['basis'] == 'counted in another row' and float(r['hours']) != 0: fault(who + ': counted twice')
    if r['exists_already'] not in ('the joined game', "the town's code", "the evening's rules", 'the Unreal game', 'on paper only', 'nothing'): fault(who + ': what exists?')
    if r['pc'] not in ('without the PC', 'needs the PC', 'both'): fault(who + ': PC?')

# 3
stepof = collections.defaultdict(list)
for r in parts: stepof[r['id']].append(r)
rows = {r['row']: r for r in parts if r['row']}
for name in ('place_in_agreed_order', 'place_in_proposed_order'):
    at = {s['step']: int(s[name]) for s in steps}
    if sorted(at.values()) != list(range(1, len(steps) + 1)): fault(name + ': places are not 1 to n')
    for s in steps:
        for n in s['needs_steps'].split():
            if n not in at: fault(f'{s["step"]} needs {n}, which does not exist')
            elif at[n] >= at[s['step']]: fault(f'{name}: {s["step"]} needs {n}, which comes later')
    for s in steps:
        for need in s['needs_parts'].split():
            q = stepof.get(need, [])
            if not any(at[x['step']] <= at[s['step']] or (x['light_first_in_step'] and at[x['light_first_in_step']] <= at[s['step']]) for x in q if x['step']):
                fault(f'{name}: step {s["step"]} needs {need}, which does not stand yet')
    for r in parts:
        if r['piece'] == 'out': continue
        if r['light_first_in_step'] and at[r['light_first_in_step']] >= at[r['step']]:
            fault(f'{name}: {r["id"]} is whole in {r["step"]} before its light form in {r["light_first_in_step"]}')
        for need in r['needs_parts'].split():
            if need not in stepof: fault(f'story {r["id"]} needs {need}, which stands nowhere'); continue
            ok = False
            for q in stepof[need]:
                if q['piece'] == 'out': ok = True; break
                if at[q['step']] <= at[r['step']] or (q['light_first_in_step'] and at[q['light_first_in_step']] <= at[r['step']]): ok = True; break
            if not ok: fault(f'{name}: story {r["id"]} in {r["step"]} needs {need}, which stands only in {stepof[need][0]["step"]}')

# 4
WORDS = re.compile(r'^(made on|the evening|the step|finished|paper|part of|done|nothing|the rule|the data|the days|the weeks|the story cards|the people|the rooms|the jobs|the card)')
for r in parts:
    if r['basis'] != 'counted in another row': continue
    n = r['basis_note']
    refs = re.findall(r'\b(X\d\.\d+[a-z]?|[A-Z]{1,4}2?-?[A-Z]?\d+(?:\.\d+)*|\d\.\d+(?:\.\d+)?|data/[\w./-]+\w/?)', n)
    m = re.findall(r'\brows? (\d+)', n)
    if not refs and not m and not WORDS.match(n): fault(f'{r["id"]}: counted where? "{n}"')
    for x in m:
        if x not in rows: fault(f'{r["id"]}: counted in row {x}, which does not exist')
    for x in refs:
        if x not in ids and x + '.1' not in ids and x not in S and x not in ('TP-06', 'data/people'): fault(f'{r["id"]}: counted in {x}, which does not exist')

# every authored job of the blueprint names the row that pays for it
jobs = {r['job']: r for r in csv.DictReader(open(HERE + '/jobs.csv', newline=''))}
files = {os.path.basename(f)[:-5] for f in glob.glob(LANE + '/production/lane/blueprint/data/jobs/*.json')}
for j in sorted(files ^ set(jobs)): fault(f'job {j}: in only one of the two lists')
for j, r in jobs.items():
    if not any(float(q['hours'] or 0) > 0 for q in stepof.get(r['paid_in_row'], [])): fault(f'job {j}: row {r["paid_in_row"]} pays nothing')
    elif r['step'] not in {q['step'] for q in stepof[r['paid_in_row']]}: fault(f'job {j}: its row is not in step {r["step"]}')

# 5
F = lambda x: float(x or 0)
h = collections.defaultdict(lambda: collections.Counter())
for r in parts:
    if r['piece'] == 'out': h['out']['rows'] += 1; continue
    for k in (r['step'], 'piece ' + r['piece']):
        h[k]['rows'] += 1; h[k]['hours'] += F(r['hours']); h[k]['pc'] += F(r['hours_with_pc']); h[k]['no'] += F(r['hours_without_pc'])
        h[k][{'measured': 'M', 'scaled from a measured thing': 'S', 'guess': 'G'}.get(r['basis'], 'x')] += F(r['hours'])
        if r['basis'] == 'not sized': h[k]['open'] += 1
# The finished steps of the old build took four times their planned hours. Half of that is already in the sizes.
def high(c): return c['M'] * 1.25 + c['S'] * 1.5 + c['G'] * 2.25
print('step   hours  with PC  without  measured scaled guessed   high  rows  name')
for s in steps:
    c = h[s['step']]
    size = f'{c["hours"]:6.1f}' if c['hours'] else '     ?'
    print(f'{s["step"]:5} {size} {c["pc"]:8.1f} {c["no"]:8.1f} {c["M"]:8.1f} {c["S"]:7.1f} {c["G"]:7.1f} {high(c):6.0f} {c["rows"]:5}  {s["name"]}')
    if c['hours'] and not 8 <= c['hours'] <= 45: fault(f'step {s["step"]} has {c["hours"]:.0f} hours; a step has about 10 to 40')
print()
tot = collections.Counter()
for p in '123456':
    c = h['piece ' + p]
    if p in '2345': tot.update(c)
    print(f'piece {p}: {c["hours"]:6.0f} h ({c["pc"]:.0f} with the PC, {c["no"]:.0f} without), measured {c["M"]:.0f}, scaled {c["S"]:.0f}, guessed {c["G"]:.0f}; high end {high(c):.0f}; {c["rows"]} rows, {c["open"]} of them not sized')
print(f'out: {h["out"]["rows"]} rows')
print(f'pieces 2 to 5: {tot["hours"]:.0f} h ({tot["pc"]:.0f} with the PC); high end {high(tot):.0f} h (measured things a quarter more, scaled ones half as much again, guesses two and a quarter times)')
print(f'{len(parts)} rows: {sum(1 for r in parts if r["comes_from"]=="the staged table")} of the table, {sum(1 for r in parts if r["comes_from"].startswith("the blueprint"))} the table never took in, {sum(1 for r in parts if r["comes_from"].startswith("not in"))} of work no part names')
ex = collections.Counter(r['exists_already'] for r in parts if r['comes_from'] != 'not in the table: work it takes to join, fill or stage' and r['piece'] != 'out')
print('what exists already (parts, furthest state): ' + ', '.join(f'{k} {v}' for k, v in ex.most_common()))
print()
for b in dict.fromkeys(bad): print('FAULT', b)
print('PASS' if not bad else f'FAIL: {len(set(bad))} faults')
sys.exit(bool(bad))
