#!/usr/bin/env python3
"""Reckons when each step could stand. Run: python3 when.py   (writes when.csv; --print only shows it; --why shows what moves it)

Day by day, in the recommended order. A step starts when the steps it needs stand. What limits a day:
  the allowance    a session hour cost 0.35 of a hundredth of his week on 23 December (14 points in 8 hours, five runs), 0.2 in the night;
                   on 24 December, 08:14 to 08:40, eight sessions at once drew two points or more: 0.6, too short to lean on.
                   Until 4 January, 01:00 it counts half, afterwards double that. He wants everything stopped at 90 of 100 (24 Dec, 08:43).
                   So a week pays for 130 hours, 100 to 200, and for twice that until 4 January; if this morning's pace were the rule, 80.
  his PC           three windows, one graphics card. On 23 December four runs worked ten to eleven hours each in one day, the night run nine.
                   Speed is measured with one game window alone. So 20 to 36 working hours a day in all, at most 12 a day on one step.
  the cloud        up to five helpers, 25 to 60 working hours a day, at most two of them on one step.
  his eye or ear   steps marked "yes" in steps.csv hold up what follows until he has looked: half a day, a day, or two days.
The sizes: good = as listed, bad = with doubt (check.py), middle = halfway between.
It does not know: days without him, a full disk, a limit met early, new wishes, a step that fails for good.
"""
import csv, os, sys, datetime as D, collections
HERE = os.path.dirname(os.path.abspath(__file__))
load = lambda n: list(csv.DictReader(open(f'{HERE}/{n}', newline='')))
F = lambda x: float(x or 0)
UP = {'measured': 1.25, 'scaled from a measured thing': 1.5, 'guess': 2.25}
START, CHEAP, RESET = D.date(2026, 12, 24), D.date(2027, 1, 4), D.date(2026, 12, 28)
CASES = {'good':   dict(size=0.0, week=200, pc=36, cloud=60, look=0.5),
         'middle': dict(size=0.5, week=130, pc=30, cloud=40, look=1.0),
         'bad':    dict(size=1.0, week=100, pc=20, cloud=25, look=2.0)}
MILES = [('the evening', '1.3'), ('a lap of the whole loop', '2.1'), ('the first week as words', '4.1'), ('a car he takes', '3.2'), ('a chase', '3.3'), ('shops to walk into', '2.7'), ('arrested', '2.10'),
         ('the first fight', '3.6'), ('the whole Hook, in all weathers', '2.17'), ('a free day in it', '2.19'), ('Monday, off the ferry', '4.2'), ('the first week', '4.9'),
         ('a gun', '3.12'), ('the Landing', '5.12'), ('the story to its end', '5.17'), ('piece 5 closed', '5.21')]
steps = sorted((s for s in load('steps.csv') if s['piece'] != '6'), key=lambda s: int(s['place_in_recommended_order']))
size = collections.defaultdict(lambda: [0, 0, 0, 0])
for r in load('parts.csv'):
    if r['piece'] in ('out', '6'): continue
    a = size[r['step']]; u = UP.get(r['basis'], 0)
    a[0] += F(r['hours_with_pc']); a[1] += F(r['hours_without_pc']); a[2] += u * F(r['hours_with_pc']); a[3] += u * F(r['hours_without_pc'])
def run(size_, week, pc, cloud, look, cheap=None):
    cheap = cheap or 2 * week
    left = {s['step']: [size[s['step']][0] * (1 - size_) + size[s['step']][2] * size_, size[s['step']][1] * (1 - size_) + size[s['step']][3] * size_] for s in steps}
    done, free, limit, day = {}, {}, collections.Counter(), 0.0
    while len(done) < len(steps) and day < 2000:
        date = START + D.timedelta(days=int(day))
        purse = (cheap / 4 if date < RESET else cheap / 7) if date < CHEAP else week / 7
        p, c = pc, cloud
        for s in steps:
            k = s['step']
            if k in done or any(n not in free or free[n] > day for n in s['needs_steps'].split()): continue
            x = min(left[k][0], 12, p, purse); left[k][0] -= x; p -= x; purse -= x
            y = min(left[k][1], 24, c, purse); left[k][1] -= y; c -= y; purse -= y
            if left[k][0] < 0.01 and left[k][1] < 0.01: done[k] = day + 1; free[k] = day + 1 + (look if s['work_waits_for_him'] else 0)
        limit['the allowance' if purse < 1 else 'his PC' if p < 1 else 'the chain of steps and his looks'] += 1
        day += 1
    return done, limit
def date(x): return (START + D.timedelta(days=int(x + 0.999))).isoformat()
def table():
    runs = {n: run(c['size'], c['week'], c['pc'], c['cloud'], c['look']) for n, c in CASES.items()}
    out = ['milestone,step,good,middle,bad'] + [f'"{m}",{k},' + ','.join(date(runs[n][0][k]) for n in CASES) for m, k in MILES]
    return '\n'.join(out) + '\n', runs
if __name__ == '__main__':
    text, runs = table()
    if '--why' in sys.argv:
        for n, (d, l) in runs.items(): print(n, 'held up by', ', '.join(f'{k} {v} days' for k, v in l.most_common()))
        m = dict(CASES['middle']); base = run(m['size'], m['week'], m['pc'], m['cloud'], m['look'])[0]['5.17']
        print('the story to its end, middle:', date(base))
        for what, ch in (('sizes as listed', dict(size=0)), ('sizes with full doubt', dict(size=1)), ('200 hours a week', dict(week=200)), ('80 hours a week', dict(week=80)), ('three windows really full', dict(pc=36)), ('two windows', dict(pc=20)),
                         ('he looks the same day', dict(look=0)), ('he looks after three days', dict(look=3)), ('the cheap days until 4 January at half use', dict(cheap=130)), ('300 hours a week for good', dict(week=300))):
            x = dict(m); cheap = ch.pop('cheap', None); x.update(ch); d = run(x['size'], x['week'], x['pc'], x['cloud'], x['look'], cheap)[0]['5.17']
            print(f'  {what:45} {date(d)}  {d - base:+.0f} days')
    elif '--print' in sys.argv: sys.stdout.write(text)
    else: open(HERE + '/when.csv', 'w').write(text); print(text)
