"""Re-run of 30 Nov 2026 (queue item 4, chaos rerun hand-overs, M7; M5's H6): FOUNDATION B.3 rules 3 and 6 as now
written. Rule 3: positive trusted or generous marks one holder holds from the same label row within four game weeks
count as one, the heaviest (the window anchored at the first counted mark of that row). Rule 6: a word counts at 0.5
only when reached from at least two counted positive marks on that word, or from one mark of label 2; one mild
deed (label 1) alone never makes a word. Everything else as the first run below.

One seeded week of Frank's deeds along Quay Street, read per person by FOUNDATION B.3 with the label table
of adopt/02-people.md (section 3, label-table rows). Note for queue item 4 (people), 30 Nov 2026.

Usage: python3 -I reading_week.py <path to production/lane/blueprint>   (prints the result; writes nothing)
Deterministic: no random numbers; who is where comes from each person's routine (temper_sim.where/present);
talk passes hour by hour along ties.json by the temper model's passing test (temper_sim.New.passes).
First hand 1.0, told 0.8 a hop, floor 0.2 (B.3 rule 2); cruel x (1 + feeling to the victim) held 0.5 to 1.5;
a word is the heaviest positive mark plus a third of the other positives, less the same over the negatives,
held 0 to 1 (rule 3); a word counts at 0.5 (rule 6). No fading inside one week (fading needs two quiet weeks).
"""
import sys, os, collections, importlib.util

BP = sys.argv[1]
spec = importlib.util.spec_from_file_location('temper_sim', os.path.join(BP, 'temper', 'temper_sim.py'))
ts = importlib.util.module_from_spec(spec); spec.loader.exec_module(ts)
P, TIES, where, present, DAYS = ts.P, ts.TIES, ts.where, ts.present, ts.DAYS
NEW = ts.New()
WORDS = ['feared', 'trusted', 'quiet', 'cruel', 'generous']

LABELS = {   # each row sums the label rows that apply (02-people.md label table), clipped to -2..+2
    'threat_open':        dict(feared=1, quiet=-1),                 # L04 a threat in words; L14 a public scene
    'gift_unasked':       dict(generous=2),                         # L15 money or goods given with nothing asked
    'blow_restrained':    dict(feared=2, quiet=-1),                 # L01 force used; L14 a public scene
    'debt_paid_on_day':   dict(trusted=1),                          # L08 a debt paid on the day
    'refused_fight':      dict(feared=-1),                          # L05 refusing a fight in front of watchers
    'harm_beyond_need':   dict(feared=2, cruel=2, quiet=-1),        # L01, L03 a downed man struck again, L14
    'threat_not_kept':    dict(feared=-1),                          # L06 the due passes, nothing done
}
ROWS = {   # the label rows behind each kind's trusted or generous label (for rule 3's plateau)
    'gift_unasked': {'generous': 'L15'}, 'debt_paid_on_day': {'trusted': 'L08'},
}
PLATEAU = {'trusted', 'generous'}
# (day, hour, place, kind, victim): one seeded week along Quay Street
DEEDS = [
    ('mon', 11.0, 'ritas', 'threat_open', 'wayne_harrison'),
    ('mon', 16.5, 'newsagent', 'gift_unasked', 'ada_vane'),          # pays the widow's coal at Peart's counter
    ('wed', 12.0, 'rank_mickeys', 'blow_restrained', 'lee_drewery'),
    ('thu', 9.5, 'newsagent', 'debt_paid_on_day', 'peart'),
    ('fri', 16.0, 'mickeys', 'refused_fight', 'jason_pinder'),
    ('fri', 18.0, 'ritas', 'threat_not_kept', 'wayne_harrison'),     # Friday comes, Frank does nothing
    ('sat', 11.0, 'ritas', 'harm_beyond_need', 'jason_pinder'),
]
QS = {'mickeys', 'laveracks', 'ritas', 'launderette', 'grocer', 'chandlery', 'adas', 'newsagent', 'ironmonger',
      'tea_room', 'rank_mickeys', 'empty_unit'}
street = sorted(p for p in P if p != 'frank_nowak' and (P[p]['home'].startswith('d_qs') or
                {e[1] for e in P[p]['sched']} & QS))

hold = collections.defaultdict(dict)   # person -> deed index -> confidence held


def spread(i, day0, hour0):
    d0 = DAYS.index(day0)
    for d in range(d0, 7):
        for h in range(24):
            if d == d0 and h <= hour0:
                continue
            at = collections.defaultdict(list)
            for pid in P:
                if pid != 'frank_nowak':
                    at[where(pid, DAYS[d], h + 0.5)].append(pid)
            for place, here in sorted(at.items(), key=lambda kv: str(kv[0])):
                if len(here) < 2 or place in ('edge_north', 'edge_west', None):
                    continue
                for a in sorted(x for x in here if i in hold[x]):
                    for b in sorted(here):
                        if b == a:
                            continue
                        tie = TIES.get((a, b), 0.0); stranger = tie == 0.0
                        if stranger:
                            tie = 0.15
                        if NEW.passes(a, hold[a][i], tie, stranger):
                            c = max(0.2, round(hold[a][i] * 0.8, 3))
                            if c > hold[b].get(i, 0):
                                hold[b][i] = c


for i, (day, hour, place, kind, victim) in enumerate(DEEDS):
    for w in present(place, day, hour):
        hold[w][i] = 1.0
    spread(i, day, hour)


def reading(pid):
    """Returns (values, counted words). Marks are (weight, label, row) per word."""
    marks = collections.defaultdict(list)
    for i, conf in hold[pid].items():
        kind, victim = DEEDS[i][3], DEEDS[i][4]
        for word, lab in LABELS[kind].items():
            m = lab / 2 * conf
            if word == 'cruel':
                feel = TIES.get((pid, victim), 0.0) if pid != victim else 1.0
                m *= min(1.5, max(0.5, 1 + feel))
            row = ROWS.get(kind, {}).get(word, kind + ':' + word)
            marks[word].append((m, lab, row))
    out, counted = {}, set()
    for w in WORDS:
        pos = [x for x in marks[w] if x[0] > 0]
        if w in PLATEAU:   # rule 3: one row within four game weeks counts once, the heaviest (all inside one week here)
            best = {}
            for x in pos:
                if x[2] not in best or x[0] > best[x[2]][0]:
                    best[x[2]] = x
            pos = list(best.values())
        posw = sorted((x[0] for x in pos), reverse=True)
        neg = sorted((-x[0] for x in marks[w] if x[0] < 0), reverse=True)
        v = (posw[0] + sum(posw[1:]) / 3 if posw else 0) - (neg[0] + sum(neg[1:]) / 3 if neg else 0)
        out[w] = round(min(1, max(0, v)), 2)
        if out[w] >= 0.5 and (len(pos) >= 2 or any(x[1] >= 2 for x in pos)):   # rule 6
            counted.add(w)
    return out, counted


full = {p: reading(p) for p in street}
rows = {p: full[p][0] for p in street}
holders = [p for p in street if hold[p]]
exact = collections.Counter(tuple(rows[p][w] for w in WORDS) for p in holders)
opens = collections.Counter(tuple(w for w in WORDS if w in full[p][1]) for p in holders)
old = collections.Counter(tuple(w for w in WORDS if rows[p][w] >= 0.5) for p in holders)
print(f'{len(street)} people along Quay Street; {len(holders)} hold at least one of the week\'s deeds.')
print(f'distinct readings (five values): {len(exact)}; distinct sets of counted words (rules 3 and 6): {len(opens)} (by the 0.5 line alone, as the first run counted: {len(old)})')
lost = collections.Counter(w for p in holders for w in WORDS if rows[p][w] >= 0.5 and w not in full[p][1])
print('words at 0.5 or more that rule 6 no longer counts (holders):', dict(lost) or 'none')
for k, n in opens.most_common():
    print(f'  {n:3d} read Frank as: {", ".join(k) if k else "nothing yet (no word counts)"}')
print('side by side (feared trusted quiet cruel generous; deeds held as index:confidence; words that count):')
for p in ['ada_vane', 'peart', 'rita_welburn', 'wayne_harrison', 'lee_drewery', 'ron_kirby', 'sheila_dunn',
          'darren_milner', 'brenda_laverack', 'kevin_needham', 'mandy_calvert', 'tadeusz_wrona']:
    if p in rows:
        r = rows[p]
        print(f'  {p:18s} ' + ' '.join(f'{r[w]:.2f}' for w in WORDS) + '   ' +
              ' '.join(f'{i}:{c}' for i, c in sorted(hold[p].items())) +
              '   counts: ' + (', '.join(w for w in WORDS if w in full[p][1]) or 'none'))
