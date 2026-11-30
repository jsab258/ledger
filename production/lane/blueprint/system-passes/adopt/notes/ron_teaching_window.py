"""When does Ron Kirby's reading of Frank first hold trusted, so that he offers his first lesson (BLUEPRINT-07 7.7:
"He offers once when his reading first holds trusted and his routine puts them together")? Check of 30 Nov 2026
(queue item 4, chaos rerun hand-overs, M7; M5's H6), FOUNDATION B.3 as now written:
  rule 2: a mark weighs label / 2 x strength (first hand 1.0, told 0.8 a hop);
  rule 3: the heaviest positive mark plus a third of the rest; positive trusted marks from one label row within four
          game weeks count as one, the heaviest (window anchored at the first counted mark of that row);
  rule 6: a word counts at 0.5 only from two counted marks or one mark of label 2.
The story lane's window: lesson one (S12, game week 2) to the search (S36, the morning of Friday of game week 5,
day 32), where 3.1.2 reads the bond from the same trusted value. An offer before week 2 is too early (the first run's
finding: one bill paid in week 1 read as trusted); after the search is too late for the bond.
Deeds come from SPINE-CARDS (S05, S09, S10, S12, S25, S33) and 2.15.1 (wages paid on Fridays). Ron's routine puts
him with Frank every day (on the door and the rank), so the offer comes on the day trust first counts.
Usage: python3 -I ron_teaching_window.py   (deterministic; writes nothing)
"""
DAY = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
SEARCH = 32          # Friday of game week 5, morning (before that Friday's wages)
WINDOW = (7, SEARCH)  # Monday of game week 2 to the search


def when(d):
    return f'week {d // 7 + 1} {DAY[d % 7]} (day {d})'


def wages(days):     # Ron paid on the day each Friday evening: L08 a debt paid on the day, first hand
    return [(d, 'L08', 1, 1.0, 'wage paid Friday') for d in days]


COMMON = wages([4, 11, 18, 25, 32.5]) + [
    (4.4, 'L08', 1, 0.8, 'S09 rent paid on the day, told by Sheila (S10)'),
    (26, 'L08', 1, 1.0, 'S25 his cut paid in the car'),
]
PATHS = {
    'warm (takes the lessons)': COMMON + [
        (8, 'L07', 1, 1.0, 'S12 lesson one, fixed and kept'),
        (10, 'L07', 1, 1.0, 'lesson two kept'), (16, 'L07', 1, 1.0, 'lesson three kept'),
        (22, 'L07', 1, 1.0, 'lesson four kept')],
    'plain (refuses the lessons, keeps his terms with a debtor, which the rank tells Ron)': COMMON + [
        (11.5, 'L07', 1, 0.8, 'S05 terms kept with a debtor on the Friday, told to Ron')],
    'cold (refuses the lessons, keeps no word but wages)': COMMON,
}


def trusted(deeds, upto):
    held = sorted(x for x in deeds if x[0] <= upto)
    counted, last = [], {}
    for d, row, lab, conf, why in held:
        w = lab / 2 * conf
        if row in last and d - last[row][0] < 28:      # rule 3: inside the row's four-week window
            i = last[row][1]
            if w > counted[i][0]:
                counted[i] = (w, lab)
            continue
        last[row] = (d, len(counted))
        counted.append((w, lab))
    ws = sorted((c[0] for c in counted), reverse=True)
    v = min(1, (ws[0] + sum(ws[1:]) / 3) if ws else 0)
    return v, v >= 0.5 and (len(counted) >= 2 or any(c[1] >= 2 for c in counted))


for name, deeds in PATHS.items():
    first = None
    for d in sorted({x[0] for x in deeds}):
        v, ok = trusted(deeds, d)
        if ok:
            first = (d, v)
            break
    v0, ok0 = trusted(deeds, 4.4)
    print(f'{name}:')
    print(f'  end of week 1: trusted {v0:.2f}, counts {ok0} (the first run counted it at 0.5 from one mild mark)')
    if first:
        d = int(first[0])
        inside = WINDOW[0] <= first[0] <= WINDOW[1]
        print(f'  first holds trusted: {when(d)}{" evening, after the search" if first[0] > SEARCH else ""}, value {first[1]:.2f}; inside the window: {inside}')
    else:
        print('  never holds trusted by the end of week 5')
    vs, oks = trusted(deeds, SEARCH)
    print(f'  at the search: trusted {vs:.2f}, counts {oks}')
