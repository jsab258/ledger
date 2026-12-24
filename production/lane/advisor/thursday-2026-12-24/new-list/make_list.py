#!/usr/bin/env python3
"""Writes LIST.md from parts.csv, steps.csv, jobs.csv, map.csv, hands.csv and when.csv, so that no number in it can grow old.
Run: python3 make_list.py   (--print only shows it)"""
import csv, os, sys, re, collections, datetime as D
HERE = os.path.dirname(os.path.abspath(__file__))
load = lambda n: list(csv.DictReader(open(f'{HERE}/{n}', newline='')))
F = lambda x: float(x or 0)
UP = {'measured': 1.25, 'scaled from a measured thing': 1.5, 'guess': 2.25}
P, S, W = load('parts.csv'), load('steps.csv'), {w['step']: w for w in load('when.csv')}
by = collections.defaultdict(list)
for r in P: by[r['step']].append(r)
def tot(rows): return (sum(F(r['hours']) for r in rows), sum(F(r['hours_with_pc']) for r in rows), sum(F(r['hours']) * UP.get(r['basis'], 0) for r in rows))
def nice(d): x = D.date.fromisoformat(d); return f'{x.day} {x:%B}'
piece = {p: tot([r for r in P if r['piece'] == p]) for p in '123456'}
mid = [sum(piece[p][i] for p in '2345') for i in range(3)]
allh = [mid[i] + piece['1'][i] for i in range(3)]
row = lambda *ids: sum(F(r['hours']) for r in P if r['id'] in ids)
hook = row('X2.1a', 'X2.1c', 'X2.1d', '4.1.2', '4.1.1', '5.3.1', '4.2.2', '4.2.3', 'X2.4b', '4.5.1', '4.3.3', 'X2.16a', '4.3.5', 'X2.17a')
notes = sum(F(r['hours']) for r in P if r['id'][0] == 'Y'); notes25 = sum(F(r['hours']) for r in P if r['id'][0] == 'Y' and r['piece'] in '2345'); trials = sum(F(r['hours']) for r in P if r['id'][0] == 'Z')
guess = sum(F(r['hours']) for r in P if r['basis'] == 'guess' and r['piece'] in '2345' and r['piece']) / mid[0]
him = sum(int(s['his_minutes']) for s in S if s['piece'] != '6') / 60
gates = sum(1 for s in S if s['work_waits_for_him'] and s['piece'] != '6'); long = sum(int(s['his_minutes']) for s in S if s['step'] in ('4.9', '5.21')) / 60
order = [s['step'] for s in sorted(S, key=lambda s: int(s['place_in_recommended_order']))]
drawn = sum(F(r['hours_with_pc']) for r in P if r['piece'] in '12345' and r['piece'] and re.match(r'(5\.(1|3|4|12)\.|5\.9$|4\.(4|7|8|9|1\.1|1\.2|2\.)|X2\.(1c|4b|16a|17a|5a|20a)|4\.3\.|INV-0[1-9]|X1\.(2a|5a|6a|7a)|X2\.15b|X4\.4a|X5\.4a)', r['id']))
endy = lambda c: (D.date(2027, 12, 31) - D.date.fromisoformat(W['5.21'][c])).days / 7
NAMES = {'1': 'The one evening (running)', '2': 'The real town under it, and the whole Hook', '3': 'What he does with his hands', '4': 'The whole first week', '5': 'The story to its end', '6': 'Unreal'}
GOAL = {
'1': '''Goal: he does something, somebody saw it, and the town makes something of it that he did not order. Agreed on 23 and 24 December (EVENING-1.md). Stands: the joined game of the last night (car, crash, traffic, one block by night, Rita's window, Mickey's office, Frank, Sheila, Ron, Darren, Constable Haigh) and the evening's rules and 2,479 lines without a picture.
Three lines run beside it by his own words of 24 December and hold nothing up: Frank close to (1.5), Kiln (1.6), more people, movement and sound (1.7). The first list did not have them.
Not to be sized: whether he accepts faces and voices at the first showing.''',
'2': f'''Goal: the evening's simple rules are replaced by the town's own, and the whole map can be walked and driven: 15 roads and lanes, 187 plots, 31 places to walk into, 64 rooms. `map.csv` names each of them with its step. Stands: the town's code (57 people with days, sight, memory, gossip; money, police, shops, saving; seen by him once, on 18 November), all of the map as data, 119 people with cards, looks and tempers, about 6,000 written lines.
He was told 60 to 100 hours for the Hook on top of the rules. Roads, houses, traffic, loading and 58 rooms come to about {hook:.0f} hours here. A helper in the cloud has been making the streets and houses by code from map.json since this morning, 08:29, with twelve hours at most; if its road pleases him, a good part of this falls away.''',
'3': '''Goal: steal a car and be hunted, fight, go unseen, break in, and at last hold a gun. Stands: the driving, the crashes, people who leap clear, a box that is carried and stowed; in the town's code rules for all of it, with first blows and a chase that lasted one second; on paper the whole fight design with 44,000 fights run by a program. The rules of a police chase run in the cloud since this morning. `hands.csv` names all 73 acts of the verb book with their steps.''',
'4': '''Goal: Monday 15 October, off the ferry, to Sheila's question on Sunday. Four to six hours of play. Stands: the evening (Wednesday five o'clock to Thursday a quarter past five), five written scenes, eleven story cards, the first six stories played as tests on 20 November on an older map, 1,698 lines for the first evenings.''',
'5': '''Goal: weeks two to seven, three rivals, a crew, a firm, one night that costs something, and three ends, as story rounds two and three have it (adopted 7 December). Stands: 59 living story cards, thirty scenes written, 54 jobs and 32 side stories as skeletons, and thin code for crew, firm, rivals, dial and endings that nobody but its maker has played.''',
'6': '''Goal: the same game in Unreal, on sale by the end of 2027 (his ruling of 7 December). When it starts he decides after he has played the evening (24 December); until then it stands here, at the end. Only the first look has a size, and that is a guess: 21 hours. What is known: the sums of car, walls and camera crossed in 0.7 hours, outside Unreal, and gave the same drives; by size about half of the driving game's code should cross like that, a quarter must be made again (surfaces, light, wet ground, glass, smoke), the rest partly.'''}
out = []; w = out.append
w(f'''# The building list: one game that grows in pieces

24 December 2026, second version. The first was written this morning without reading the blueprint's chapters whole. This one was held against all twelve chapters, canon, RULINGS, the map's data and our own records of hours; CHANGES.md says what changed and why. Nothing here is agreed by Jafar beyond the sketch of six pieces.

- `parts.csv` holds every part with its step, what stands already and its size; `steps.csv` the steps, what each asks of him and both orders; `map.csv` every road, plot, place and room; `hands.csv` his 73 acts; `jobs.csv` which row pays for each of the 54 authored jobs.
- `CHANGES-BY-ROW.csv` holds every fault found in the first version, row by row, with its reason.
- `when.py` reckons the calendar, `make_list.py` writes this page, `check.py` proves that nothing is missing, twice, unpaid or before what it needs.

## The sums

| Piece | Steps | Hours as listed | With doubt | Of these with his PC |
|---|---|---|---|---|''')
for p in '12345': w(f'| {p} {NAMES[p]} | {sum(1 for s in S if s["piece"] == p)} | {piece[p][0]:.0f} | {piece[p][2]:.0f} | {piece[p][1]:.0f} |')
w(f'| 6 Unreal | {sum(1 for s in S if s["piece"] == "6")} | first look 21, rest not sized | ? | all |')
w(f'| **Pieces 2 to 5** | {sum(1 for s in S if s["piece"] in "2345")} | **{mid[0]:.0f}** | **{mid[2]:.0f}** | {mid[1]:.0f} |')
w(f'''
The first version said 1,779 hours for pieces 2 to 5, with doubt 3,493. The difference: {notes25:.0f} hours for mending what he names and for joining what ran side by side (it had none), about 60 for rooms, streets and people at the price our own tests expect for the tenth and not for the first, about 30 for rules that are far longer than their hour, about {round((mid[0] - 1779 - notes25 - 60 - 28 + 10) / 5) * 5:.0f} for work no row had or a row had at nothing; some 10 fall away because work of this morning pays them.

**How the hours are counted.** Hours of a session, checks included.
- **Scaled from something measured:** a room 1 h (the first took 0.75 h, with nobody to serve in it; the same report expects 1 h for a tenth), a street 1.25 h (0.95 h for a dead end without a car; 1 to 1.5 h expected), a person 2.5 h down to 1.5 h (2.75 h the first, about 3 h the constable; 1 to 1.5 h expected, clothes another hour), a rule or part 1 h (160 hours of the old build held 165 rows) or more where its text is long (7,000 letters an hour in the old build's rule steps), a new movement 1.9 h, 250 written lines an hour.
- **Guess:** {guess * 100:.0f} hours in a hundred. That is the honest state of it: nobody has made these things here before.
- **With doubt:** scaled things half as much again, guesses two and a quarter times. The reason is our own record: 18 steps of the old build were planned at about one hour each and took 84 hours in building alone, four times the plan, and as much again in checking.
- **Trials and his notes:** {trials:.0f} hours of fresh players and mending, {notes:.0f} hours for what he names. In the old build half of all hours went into checking.

## When

| What he plays | Step | If every size holds | In the middle | With doubt |
|---|---|---|---|---|''')
for x in load('when.csv'): w(f'| {x["milestone"][0].upper() + x["milestone"][1:]} | {x["step"]} | {nice(x["good"])} | {nice(x["middle"])} | {nice(x["bad"])} |')
w(f'''
All in 2027. **Tell him the span from the middle to doubt**; the first column has never happened to us.

**What limits it is his weekly allowance, not the PC and not the number of windows.** On 23 December five runs cost about 14 hundredths of a week in eight hours: 0.35 for each session hour, at half price. From 4 January, 01:00, it costs double, and he wants everything stopped at 90 (24 December, 08:43). So one week pays for about 130 session hours, somewhere between 100 and 200: less than one session running round the clock. Three windows and five helpers round the clock would be about 1,300. This morning's reading was worse still, two points in 26 minutes with eight sessions; if that held, a week would pay for 80. Until 4 January the same week pays for about 260 hours, from today's reset to Monday and then once more: some 500 hours at half price, a fifth of pieces 1 to 5 as listed. After that the windows matter little; the order matters, since every hour goes to one thing and not to another. (One account is reckoned here.)
**His PC** gives about 30 working hours a day in three windows (23 December: four runs of ten to eleven hours; the night one of nine). One graphics card: speed may be measured only with one game window open, and looks are judged in it, so no two steps that change the same street run together. A new job waits below 15 GB free on C:.
**His eye and ear** hold work up in {gates} places (steps.csv, column work_waits_for_him): voices twice, the first finished road, the first five people, the first rooms, the first fight, the first week, the story. Everywhere else the work goes on and his notes are mended behind it. All his looks together are about {him:.0f} hours, {long:.0f} of them the whole first week and the whole story.

What moves the end of the story most, reckoned from the middle (`python3 when.py --why`): whether the sizes hold (about nine weeks earlier or nine later), what a week pays for (eight and a half earlier at 200 hours, seventeen later at 80). Two windows instead of three: about a week. That he looks after three days and not at once: a day or two. Leaving the cheap days until 4 January half used: about a week.

**The end of 2027.** When piece 5 is closed, Unreal has {endy("good"):.0f} weeks left if every size holds, {endy("middle"):.0f} in the middle, {max(endy("bad"), 0):.0f} with doubt. Nobody has sized Unreal; the only figure on record is an old guess of 11,152 hours. On what we know the date does not hold with everything drawn to the end here first. That is his to weigh, not ours to hide.

## The order

As he saw it: evening, real town, his hands, the first week, the story, Unreal. The recommended order keeps this and mixes the second and the third, so that he gets something for his hands every week. The first version proposed five changes. Held against the chapters:

1. **A car he can take, and a chase, early: right, with two mends.** The first players asked for it, he loves it most in what stands, and canon puts the hands first. But pulling a driver out needs two bodies that touch (3.1), and a chase needs other cars and all the roads (2.4), or it is a race on an empty ring. So 2.4, 3.1, 3.2, 3.3 in a row. Being caught is the evening's night at the station until 2.10 stands.
2. **Words first: right for the first week, half right for the seven.** The week in words (4.1) comes once the town's own rules carry the evening (2.2), or it is written twice. The seven weeks (5.1) wait for witnesses and arrest (2.9, 2.10): without them the case against him cannot run. His ruling of 7 December wants detail step by step.
3. **Guns, the held man, fire and the tunic after the first week: right** by the blueprint (guns rare and late, all four in its later stages), and nothing in week one needs them. It moves the guns behind the week, where his sketch had them before it: tell him.
4. **The docks only in week three: wrong.** Chapter 12 lets cold kill, in the cold store (3.8); Alison's fare goes to the burnt warehouse on Thursday (4.4); the honest morning is at the dock gate (4.5). He asked on 23 December for the whole Hook, and the helper is building all of it now. The docks stay in piece 2.
5. **A look at Unreal before the week is staged: against his word of 24 December.** What is lost by waiting, and nothing more: nobody knows our pace there until he says so, while about {drawn:.0f} hours at his PC go into streets, weather, rooms and people that are drawn again there; and if the pace is bad, we learn it in {nice(W["5.21"]["middle"]).split()[1]} instead of January.

When he plays each step he should have something that is new to him. Three steps have not: the night on the town's rules (2.2, played together with the lap of 2.1), who still knows on Sunday (2.3, a page) and every way through the week (4.8, nothing for him).

The recommended order, whole: {", ".join(order)}.

## Running since this morning

His PC: the night at the window (30 h at most), seven people (24), voices (16), Kiln (40), the street (24), Frank (24); three at once. The cloud: the evening's words, the town carrying the evening's rules (2.2), the whole Hook as streets and houses by code (2.1, 2.4, 2.13, 2.15, 2.17), the police chase on the real car sums (3.3). Whoever closes one of these changes its row here the same day.

## What is his to decide

1. **Scope.** On 14 December he took the whole story in the browser first. On this reckoning that leaves Unreal {max(endy("bad"), 0):.0f} to {endy("middle"):.0f} weeks of 2027. Recommended: keep it whole until the first week stands and he has played it; that day decide with real hours whether weeks two to seven get their picture here or only there.
2. **Money.** Nothing now. If he wants outside voices or a month of Marvelous after hearing and seeing ours, that is asked then, with the two side by side.
3. **Story.** A shorter way to kill (poison, asked in the fight design), and robbing the bank (Q21): recommended no to both for this version. A score under the great scenes: nothing is built until he says so.
4. **Small and his:** the view from the driver's seat, which he praised and canon forbids. Recommended: keep it in the car only.

## What nobody can size

- **Two bodies touching** (3.1): tried twice, failed twice. Searches, arrests, holds, takedowns, disarming and pulling a driver out hang on it. After two failed goes the piece goes on at arm's length, and he is told.
- **Faces that speak in the browser** (2.18): never tried here.
- **A town that loads as he drives** (2.1): never tried by us; the whole of piece 2 hangs on it, so it comes first.
- **A police car that hunts** (3.3) and **fire** (3.11): nothing like them was ever built.
- **Rain** (2.14): the only try took 4.2 hours and failed.
- **How often he will say "not yet"** about faces, hair, clothes and voices. Frank took a day and a night to go from 39 to 60 marks of 100.
- **All of Unreal.**

## What was decided on the way

- **"Then guns" could not be kept whole in piece 3.** The gun in his hand can stand there (3.12). A shot in the street comes with the Landing (5.12), as the blueprint has it.
- **Nobody dies before a death is answered.** Fatal falls, drowning, the blow on a downed man, bodies, revenge and the inquiry stand together in 3.8; before it a blow ends at hurt (chapter 7.1).
- **The police station gets four rooms** (2.10), by his rulings of 25 November and 18 December. Eight more rooms the story plays in lie off the walked map: the ward, the licensing committee, the council counter, the bank manager, the solicitor, the magistrates, the visiting room, the Custom House. The first version had only the ward.
- **The last week is told as story round three has it**: no five mornings, no grading; five job files and two letters still tell the old one and are rewritten in 5.1.
- **"Strangers" and "fresh players" in the finish lines are AI players** who know nothing. Real people come once before Unreal, by his ruling of 21 November: his friends play the evening (1.4).
- **Kiln runs.** He lifted its pause this morning; its rows in piece 6 are only its Unreal end.
- **19 fight parts stand twice in the table.** Both rows are kept; the second counts nothing.
- **Left out, with the reason:**''')
why = collections.OrderedDict()
for r in P:
    if r['piece'] == 'out': why.setdefault(r['out_reason'], []).append(r['id'])
for k, v in why.items(): w(f'  - {", ".join(v)}: {k}.')
KIND = (('parts', lambda r: r['kind'] == 'blueprint part'), ('rules', lambda r: r['kind'] in ('general rule', 'candidate rule', 'law')), ('fight parts', lambda r: r['kind'] == 'combat part'), ('stories', lambda r: r['kind'] in ('play story', 'new play story')),
        ('moments', lambda r: r['kind'] == 'signature moment'), ('his decisions', lambda r: r['kind'] == 'his decision'), ('data', lambda r: r['kind'] == 'data file'), ('technical', lambda r: r['kind'] in ('tech plan item', 'GTA VI candidate')), ('counted things', lambda r: r['kind'] == 'inventory item'))
for p in '123456':
    w(f'\n# Piece {p}. {NAMES[p]}\n\n{GOAL[p]}')
    for s in (s for s in S if s['piece'] == p):
        rows = by[s['step']]; h, a, d = tot(rows)
        w(f'\n### {s["step"]} {s["name"]} ({f"{h:.0f} h, with doubt {d:.0f}; {a:.0f} with his PC" if h else "not sized"})')
        w(f'- He plays: {s["what_he_plays"]}'); w(f'- Finish line: {s["finish_line"]}')
        if s['why_first']: w(f'- Why it stands here: {s["why_first"]}')
        w(f'- It asks of him: {s["what_it_asks_of_him"]}' + (f', about {int(s["his_minutes"]) / 60:.0f} hours' if int(s['his_minutes']) >= 120 else f', about {s["his_minutes"]} minutes' if int(s['his_minutes']) else '') + ('. The next steps wait for it.' if s['work_waits_for_him'] else '.'))
        big = sorted((r for r in rows if F(r['hours']) >= 2 and r['id'][0] not in 'YZ'), key=lambda r: -F(r['hours']))[:6]
        if big: w('- The big things: ' + '; '.join(f'{r["what"][:1].upper() + r["what"][1:]} ({r["id"]}, {F(r["hours"]):g} h{", guess" if r["basis"] == "guess" else ""})' for r in big) + '.')
        lists = [f'{n} {", ".join(dict.fromkeys(r["id"] for r in rows if t(r)))}' for n, t in KIND if any(t(r) for r in rows)]
        if lists: w('- From the blueprint: ' + '; '.join(lists) + '.')
        ex = collections.Counter(r['exists_already'] for r in rows if not r['id'].startswith(('X', 'Y', 'Z')))
        if ex: w('- Stands already: ' + ', '.join(f'{n} {"nowhere" if k == "nothing" else ("in " if k != "on paper only" else "") + k}' for k, n in ex.most_common()) + '.')
        w(f'- Beside it, without his PC: {s["beside_it_without_the_pc"]}')
        if s['needs_steps']: w('- After: ' + ', '.join(s['needs_steps'].split()) + '.')
w('''
# How this list was checked

- All twelve chapters of the blueprint were read whole, canon, RULINGS and the index too, and held against the first version row by row. The faults found and mended are in CHANGES.md.
- `check.py` passes for the agreed order and the recommended one. Faults put in on purpose, and whether it saw them, are listed at the end of CHANGES.md. It cannot see whether a size is right or a finish line worth playing.
- Read whole as well: the sound plan, the technical plan, the verb book and the dates in the timetables. What stands already was looked up in the old build's own files and in the reports of the joined game; `CHANGES-BY-ROW.csv` lists every row that changed.
- Not read whole: the blueprint's change log, the 806 rows of the staged table beyond what the first version took from them, the files on his PC.''')
text = '\n'.join(out) + '\n'
if '--print' in sys.argv: sys.stdout.write(text)
else: open(HERE + '/LIST.md', 'w').write(text); print(len(text), 'letters written')
