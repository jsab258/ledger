# RECIPE: the condensed recipe

The method that makes the game, in setting-free words. Its purpose: turn the experiment into a recipe for an AAA-level game made by AI alone, so that later a sentence such as "an open-world crime game in ancient Rome" and a few decisions yield a full game. Part A is how the work is run; Part B is how a thing is built, rewritten 24 Dec 2026 from the week of the long runs; Part C keeps the discipline notes of the Unreal phase (rewritten 9 Nov, unchanged). Raw lessons stand in NOTEBOOK.md; "Dec-7" is entry 7 of its part "Lessons 17 to 24 Dec 2026", which names the evidence file; REG is the register production/lane/advisor/ADVISOR-COMMITMENTS.md. Tags: [any game], [genre] (open-world social sim), [LEDGER]. Setting, period, places and people stay in data.

A longer playbook of 26 to 30 Nov, on how a whole game is researched, designed and staged, lies in RECIPE.md on branch wip (12,278 words). This file does not repeat it. Where the two differ on how to build, this one is newer; they are still to be merged.

**What the week of 17 to 24 Dec overturned**

| Rule until 17 Dec | Now | Where | Evidence |
|---|---|---|---|
| The hourly build in steps is the way to build | One long run for what must look or feel right; steps only where there is one right answer | B1 | Dec-1, Dec-2 |
| An AI player before the owner finds what he would find | It finds what the eye sees and misses what the hand feels; his recorded pad is the instrument for that | A1 | Dec-4, Dec-5 |
| Targets are never bent | A row gives way to a complaint shared by two players, or by a player and the owner | A11 | Dec-3 |
| A picture judge's verdict counts | Only a gap larger than the judges' own scatter counts, one cause at a time | A12 | Dec-7 |
| Unattended runs need an hourly start, a lease and a breaker | A folder, a small starter and a stop file | A7 | Dec-22, Dec-32 |
| Coverage is a table with no row empty | Coverage is proven by names, by a check that has caught planted faults | A14 | Dec-18, Dec-19 |

## Part A. Running the work

**A1. Play it like a player, early; put it into the owner's hands earlier.** [any game, changed 24 Dec] Fresh AI players every 60 to 90 minutes, each on a frozen copy, told what the game wants to be and never what was wrong or mended. With them 65 of 100 faults were cured in one run. They do not find what hands feel: four of the owner's eight faults were named by none of fourteen, and in a set exam two together found 2.5 of his ten. So: a steering program with a thumb's delay and wobble does the hands, the AI watches film at full speed; machine checks run every frame (under the ground, inside solids, stuck, dark, wrong button names); a player's silence proves nothing. The game records the owner's pad from the first build he touches, one button marks "this bothers me", and each recording becomes a permanent test. He plays ten minutes after about six hours of a run, not at its end (our conclusion, not tried yet). Failed: "would you play an hour?" asked of a test piece, which made the run build jobs and money round a car. Evidence: Dec-1, Dec-4, Dec-5, Dec-6.

**A2. One, then many.** [any game] Nothing is multiplied before one complete sample passes in the assembled game. Failed: seven shop windows built before the first passed; all seven failed beside the scanned display (4 Oct audit).

**A3. Cap the process.** [any game] Records, tools and rules grow to fill the time unless their share is measured every week and held to about 15%. Failed: from 20 Oct to 19 Nov, 827 of 1,069 commits went into process files; game code fell from 39% of commits in August to 10% in November (19 Nov audit, H17). Again in December: of 160 hours of the hourly build 79 went into checks and reviews (STATE.json, 220 sessions).

**A4. Fresh eyes on a schedule, without the maker's opinion.** [any game, changed 24 Dec] An outside audit by a reviewer who did not do the work, at least monthly and at every phase end: every large drift was found this way and none by the sessions doing the work (24 Sep: the core loop untested; 19 Nov: a red check ignored 544 times, 36.6 GB believed backed up that was not). For a decision: the facts and the owner's words go to a session that has not seen the advisor's view, a second one checks it, and only then is there a page. Failed: a checker who had the recommendation before it. Evidence: Dec-25.

**A5. One design, general laws.** [any game] Design the whole game before building it. Write general laws and let behaviour fall out of them; before a new rule is written, check whether the laws already produce it. A mechanic borrowed from another game names at least two games or a real-world practice it comes from, and what this game does differently. Failed: a design filled one gap at a time grew special cases, found by the owner's first idle question (17 Dec); 43 were made general in one pass (18 Dec). Evidence: REG 17 Dec 10:50, 18 Dec 10:20.

**A6. Pick the model by kind of work, by blind test.** [any game, changed 24 Dec] The newest strongest model at maximum effort for a long run that has to look and feel right; whether high effort would do is not measured for it. The cheap outside model (Flash) for plain logic and reading jobs: it failed every physics, car and camera step (0 of 6). Compare blind with the same inputs, effort, tools and checks. A cheap worker that can read the finished answer copies it, and one given tests may game them: judge behaviour. Readers or judges of the maker's own family count as one voice. Evidence: the 17 Dec table (NB "Lessons 10 to 17 Dec"), Dec-28, Dec-31.

**A7. Unattended runs start and stop by themselves.** [any game, changed 24 Dec] A job is a text file laid into a folder; a small script of the machine's own starts it as a session, keeps order, holds when the disk is short and writes a status file that can be read from afar. A file named STOP starts nothing new, and every job looks for it after each turn. Nothing on an unattended path may wait for a person. Any change gets one proven daytime run before night. Failed: about twelve hours in ten days lost to leases, holds, breakers and one approval nobody could give. Not yet proven: STOP in a real job, and what a stuck job does to the queue (the first real one got stuck). Evidence: Dec-22, Dec-32.

**A8. The owner's time is the scarcest thing.** [any game] Show the material first, ask once with options and a recommendation, give the full link in the same message, and never ask again for what he already gave or decided. Nothing he has to paste twice. An update counts only if it reaches him; a result counts only from a finished report or an own measurement, never from half-way notes (six had to be taken back in two days, Dec-26). A piece he cannot play is not delivered. Controls and prompts follow his device.

**A9. Two tries, then research.** [any game] Two tries per fault, then research the professional method end to end, then one more try; a third needs the owner's yes or the fault is set aside and named. On failure, question the method before the settings, and the order before the work: three lines of the briefs caused three of the week's worst faults (Dec-10).

**A10. No AI tells in anything a player or reader sees.** [any game] No dots between words, no em or en dashes, no stock AI words or phrasings, in the game's text, signs and print as in documents; the players' never-say lists enforce it on screen.

**A11. Targets from the real thing, fixed first, open to complaint.** [any game, new] Measure film of the best game of the kind (or the real thing) in an hour or two, a second helper blind; take its most as well as its usual. Write theirs, ours and why before building. Each row says how it is tried in play. Failed: 57 of 57 rows met and 30 of them contradicted by players or the owner; help built round a wrong row became two new faults; walking met the best game's speeds and still looked wrong. Evidence: Dec-3, Dec-12.

**A12. Blind marks against the best, with a fixed gap.** [any game, new] Unlabelled, same size and light, beside three leading games and the last own version. First see how far judges differ on one and the same picture; a step stays only if all put it ahead by more than that (four marks of a hundred here). One cause at a time. Two rounds without gain: change the method or take the next thing. A lane is marked on its own part alone. Evidence: Dec-7, Dec-8.

**A13. Our own past first.** [any game, new] One overview of everything tried, by area, with the date last looked; every brief opens with the lines from it. Search it by the tool's name before proposing a tool. Outside research brings only the difference since that date. A test of an outside tool has an hour after which the run goes on without it; a stronger game is taken apart for what each effect costs. Evidence: Dec-11, Dec-24, Dec-30.

**A14. Plans name their sources and are proven by names.** [any game, new] A plan's rows each point to where they come from; its check lists every place, person and act by name and has caught faults planted one at a time. Hours come from the last piece of the same kind or are called a guess: guesses were wrong by four times upwards and eight times downwards. Evidence: Dec-18, Dec-19, Dec-20.

**A15. Speed is measured alone.** [any game, new] No other window open, no limit from the screen, card and processor apart, three readings, everything in at once. Evidence: Dec-14.

## Part B. Building

### B1. Which way for which work

| The work | The way | Shown by |
|---|---|---|
| One thing that must look or feel right, can stand alone, has a real reference, and can be judged in ten minutes of play | One long run of 10 to 24 hours (B2) | The driving block: 21.4 h, the owner's best yet; the same yard in steps: 48.5 h, left after five minutes (Dec-1, Dec-2) |
| His notes on such a thing | The same session goes on for two or three hours; his recorded play is the test | Four faults of the car mended in about 2.5 h, though the same night brought a new one (Dec-4) |
| Rules, data, saving, words, sums: work with one right answer | A run without a picture, or steps with tests written first (B5) | One evening's rules and words: ten hours, 2,076 cases; such steps cost 1.4 times their plan, look and feel 5.3 times (Dec-2, Dec-27) |
| A question that decides something | The smallest test that settles it, several side by side | Do the sums cross: 42 minutes. Do the halves join: about two hours (Dec-15, Dec-16, Dec-25) |
| One more of a kind whose first has passed | A timed job of its own | First prices, from tests nobody has judged yet: a room 0.75 h, a street 0.95 h, a person 2.75 h (Dec-13) |
| A whole game | None of these alone. Pieces, each playable, joined as they come | One session for everything reached 6 of 41 stories in about 7.5 h (20 Nov); in the field one prompt gives one good small place (Dec-31) |

What is not shown: which ingredient of the first long run did it (model, length, one prompt, film to measure against, ready-made bodies and fresh players came together), and that a second one repeats it. One hint that it is not the model alone: on 14 Dec an older one made a street page in one go, in 88 minutes, that blind judges put at 7 to 8 of 10; the same street in steps, before its last rework, got 2 to 3 (R/0, part 2, area 1; the letters are explained in B7). The later runs of the week improved their parts, but people stayed behind the best games (60 of 100 against 73 to 83 at the last count), cloth and movement with them.

### B2. A one-shot in ten lines [any game]

1. Choose one small place that holds the whole feeling: one street, one yard, one room, one fight. Beside it nothing.
2. Name the best thing of its kind, a game on film or real people, and what a demanding player would hate.
3. Put in reach what is finished already: bodies whole from the engine they come from, recorded movement, scanned surfaces, real sounds. Making those is another run (Dec-9).
4. One page of brief, kept as a file, read again after every summary (B3). In it: the world's rules, what we know, the goal in one sentence, an end one can check. The first run was told none of the world's rules and broke about sixteen (Dec-17).
5. Measure one to two hours, a second helper blind. Fix the targets before building.
6. Get it moving in bare numbers, then to look at, then to the first fresh player: within three hours. The lead keeps what has to agree; helpers take whole parts with written briefs.
7. Every hour: freeze a copy, a fresh player, mend the worst first, one cause at a time.
8. After about six hours the owner plays ten minutes. His recording goes into the tests.
9. Two rounds without gain on one thing end the work on that thing.
10. The last tenth: numbers read from film of the last build by somebody who did not make it, speed measured alone, one page in plain words, a list of files for joining, the hours the next one of its kind would take.

### B3. The prompt's skeleton

Between angle brackets stands what each game fills in. Keep the whole under 4,000 characters. It is the first run's text with what went wrong mended (rows that give way, the pad's record, the gap, STOP); in this exact form nobody has run it yet.

```
/goal <What the player can do at the end, in one sentence>, as good as in <the best game of its kind>. Met only when <N> hours of work have passed (print clock and hours after every turn, waits not counted), every row of TARGETS.md is met or says why not, the last two fresh players share no complaint and PLAY starts it; or after <2N> hours. Nobody answers; you decide. If <folder>/STOP exists (look after every turn), save, note where things stand and end: the goal is then met.

Save this text as BRIEF.md, not as a file helpers load by themselves; read it again after every summary; keep NOTES.md.

WHAT IT IS. <The game, place and year in two lines.> <The world's rules: who lives, who is dead, what is never shown, which faces, names and signs are taken.>

WE KNOW. <What was tried, what failed, which file.> <The owner's words on the last version: examples, not the list.>

TAKE, change nothing there: <newest game, bodies, clips, sounds, tools>.

MEASURE, <2> hours at most: <film of the best game or of the real thing>; <what makes it feel right>, its most as well as its usual. A second helper measures blind; redo what differs by a tenth.

TARGETS.md before you build: theirs, ours, why, and how each row is tried in play. If two players, or one and the owner, complain against a row, it gives way: a helper who built nothing changes it and writes down why.

BUILD <the one small place>. Bare numbers first, then to look at, first player within three hours. Sums apart from the picture, every number in one file, fixed steps. Record the pad from the first build, twenty minutes back; one button marks "this bothers me".

PLAY AND MEND. Every <hour> a fresh helper, told only what the game wants to be, never what was wrong or mended, plays by pad through a driver that corrects twenty times a second like a thumb, full throws from side to side included, then watches film of his play at full speed beside <the best game>. Ask: ten minutes looking for faults; what, how bad, would you accept it in the best game on the market? Silence proves nothing. Worst first, one cause at a time. Freeze every build; go back when a later one is worse. After <6> hours leave PLAY ready for the owner and go on.

JUDGE looks unlabelled, same size and light, beside <three best games> and your last version, two helpers. A step stays only if both put it ahead by <4> of 100. Two steps without gain: another method or the next thing.

SPEED <60 pictures a second on the owner's screen> with everything in, measured alone.

HOUSE RULES. At most <3> helpers, one game window, <15> GB of disk and <5> GB of memory free, delete only what you made. Allowed: <packages, free sounds and surfaces, film to compare, deleted at the end>. Nothing paid, no accounts. Push nothing.

END: PLAY, TARGETS.md with numbers read from film of the last build, a one minute film, JOIN.md (every file changed, who wins where two meet), REPORT.md of one page: what is good, what gives it away, what the next of its kind costs.
```

### B4. Several at once, in ten lines [any game]

1. Split by files, not by topics: two runs may never own the same file. Write the split into both briefs.
2. All start from one frozen copy, which stays untouched: it is the parent for the merge.
3. Two queues: work that needs a game window, at most three at once on one computer, and work that needs none (rules, words, plans, code without a picture) elsewhere.
4. One run measures speed; while it does, no other window is open.
5. Every brief has a floor for disk and memory and says what the run may delete. The owner never makes room.
6. Every run is an own folder inside one common folder, with STATE.md: what can be played, what is rough, what comes next.
7. Finished parts go into a ready folder: only what the game needs, JOIN.md, one line in a common list. One session owns the game and takes from there. (Designed 24 Dec, not yet proven.)
8. Join early: merge three ways against the parent, one line says who wins; about three hours for three states with ten files changed on both sides. Then measure, then add.
9. A lane is judged with the newest state of the other parts in the picture, and marked on its own part alone.
10. Fill the second queue by the measured pace of the allowance, read hourly after a reset; a stop file before the line, because the meter lags.

Evidence: Dec-13, Dec-14, Dec-15, Dec-21, Dec-22, Dec-23.

### B5. The build in steps, for work with one right answer [any game]

**When.** Rules, data, saves, ports, talk behind a gate: things a test can prove. Not for anything judged by eye, ear or thumb.
**How.** The design cut into blocks, each with its requirements, reads and finish line; two checks fail the build (a step that needs a later one; a requirement without step or proof). Tests written from the block before building and seen to fail. A failed check writes a note, the next try starts from it; after two failures the stronger builder. The step's tests twice on two seeds, every earlier step again, a fresh read of the code, since tests alone can be gamed.
**Without a game window it can be one run.** Rules as plain files, cases another language can run, a text page to play it, ten kinds of player as programs, and two AI players who know nothing after the first third.
**Cost.** On the strong model 1.3 to 4.0 h a step for five such steps, half of it checking.
**Failed.** Look and feel done this way: the street 17.1 h in 22 sessions where one page made in 88 minutes was the target; the yard 48.5 h. Evidence: Dec-2, Dec-27; STATE.json.

### B6. From a sentence to a game, as far as we know it [any game]

Not run from end to end on any game; the order comes from what failed when it was different.
1. The owner's few decisions: kind of game, size, machine, what is never shown, two or three best games. The design phase is in the longer playbook (branch wip, chapters 0 to 1.5).
2. The look, picked from pictures in a morning, before anything is built (Dec-29).
3. One evening of the game as text, played by first-timers (Dec-27).
4. One long run for the thing hands do most, in one small place (B2). It becomes the body of the game.
5. The rules join that body before anything is added, then speed is measured. The two halves of this game stood apart for a month; the first question at the join was weight (Dec-15).
6. The owner plays that evening alone. His verdict decides what grows.
7. Then pieces, each playable: further one-shots for the next things hands do, timed jobs for more rooms, streets and people (B4), every named thing on a list proven by names (A14).
8. If another engine is to carry the finished game: sums, rules, words, shapes and movement cross, the picture is made again; so nothing on the picture is polished twice (Dec-16).

### B7. Efficiency

The principle, in the owner's words of 24 Dec: "we need to start working on improving efficiency, once the process is established and running smoothly. remember our principle". The principle: never forecast from the first pace; once the bottlenecks are solved, production speeds up massively, with less waste, never at the cost of quality, and nothing is built twice.

**The same kind of work, first time against latest time** (session hours, our records only)

| Kind | First | Latest | Latest by first | Is the bar the same? | Source |
|---|---|---|---|---|---|
| Shop front, in the engine | 10.5 (21 Oct) | 3.6 (24 Oct) | 0.34 | yes, one gate | SCOREBOARD-2026-11-08.md, part 1 (branch wip) |
| One man dressed, later a whole new person | 14.2, clothes only, unfinished (26 to 30 Oct) | 2.75 with face, jacket and walk (23 Dec); a constable about 3 (24 Dec) | 0.2 | no: another engine; the constable got 50 of 100, the owner has passed neither | SCOREBOARD; R/10-TESTS; A/thursday-2026-12-24/jobs/2-people.txt |
| Garment | 6.8, at least 9.8 with its bake (28 Oct) | 0.8, ten in eight hours (22 Dec) | 0.12 | no: another engine; he refused the first, called the last "not convincing" | SCOREBOARD; R/0 part 2, area 5 |
| Room to walk into | 23.8, gate rounds in it (6 to 8 Oct) | 0.75 (23 Dec) | 0.03 | lower: only the build's own tests | SCOREBOARD part 2; R/10-TESTS |
| Street | 21.5 in steps (9 to 15 Dec) | 0.95, one more from the same kit (23 Dec) | 0.04 | lower: straight, no traffic, judged by nobody | STATE.json A4a and C5b; R/10-TESTS |
| Driving that feels right | 48.5 in steps, refused (16 to 19 Dec) | 21.4 with the whole block, loved (21 Dec); 2.5 for four faults (22 Dec) | 0.44 | higher; but 21.4 is the clock with helpers beside it, 48.5 a sum of sessions | R/2-PARTS B6; R/5-WAYS |
| Sums carried into another engine | 0.25 to 1 a rule (Oct) | 0.7 for driving, crashes and camera together; 0.06 for a later change (22 Dec) | not like for like | same to the last digit | Part C, 10; R/T4 |

R/ is production/research/lane/reassessment-2026-12/, A/ is production/lane/advisor/. No fall is shown yet for joining (3 h, one measured case), for movement (nine hours in October, more than eighteen in December) and for checking (about half of all step hours). The low bars in the table are the warning: a room at 0.75 h is a saving only once it passes the gate the first one passed.

**The five largest wastes of the ten days from 14 Dec, and the cheapest cure**

| Waste | Size | Cure |
|---|---|---|
| Built and checked in steps, then replaced: the yard; the walking lab and the street by steps are not in the game he plays either | 48.5 h, 25.1 of them checks; 14.5 and 17.1 h more | B1 decides the way before a line is written; the owner's ten minutes at the first build that moves |
| Waiting for a free game window | One run's helpers: 4.5 h of work took 20 h on the clock | Three windows at most; work without a window in the second queue (B4) |
| Stops of our own machinery | About 12 h, one night 7 of them | Starter, folder, stop file (A7); no call that can wait for a person |
| Polishing after the marks stood still | About 9 h: the night street 6.3, the man 2.7 | Two rounds without gain, then another method or the next thing (A12) |
| Orders that were wrong or not needed | Up to 4 h of one run for one line; six briefs written and never run; one decision page made twice | Ten minutes of a fresh reader for each brief: does a line forbid what the goal needs, are the world's rules in, is this known already, does anything wait for it? |

Sources: STATE.json; R/10-TESTS; Dec-8, Dec-10, Dec-13, Dec-25, Dec-32; REG 21 Dec 23:03, 22 Dec 11:45, 23 Dec 07:43 and 21:25 (the briefs not run).

**How the table is kept.** Every finished piece writes its kind, its hours and whether it passed the same bar as the one before; a new first replaces nothing. One change of method at a time, kept if the next piece of the same kind is cheaper at the same bar.

## Part C. Discipline notes from the Unreal phase (rewritten 9 Nov 2026)

"NB" names a notebook entry by date and subject; the entry holds its evidence file.
## 0. In every chapter

- Reference first: how do the two reference games do it (studies, then files)? Copy the method; take numbers only once they fit. Else the plan says "none found".
- Research the method end to end before a first try; on failure, question the method.
- Name the visible fault in a measure that moves with it; the frame the eye objects to must read worst (NB 30 Oct, holds on the neck; replacement clip).
- Two tries per fault, not per method; then research and the owner's yes (NB 30 Oct, trousers over boots).
- After any setting, measure that its thing moved; read the result line the run just wrote (NB 5 Nov, pale sky; 26 Oct, second wear pass).
- A pass counts only in the packaged game, launched as a player launches it (NB 7 Nov, rehearsing a gate; 8 Nov, a pass must be the player's game).

## 1. Research, studies and targets

**Works.** Written questions first. Index archives before unpacking; extract metadata only, capped, one extractor at a time, outside the repository, kept until the fresh review has re-measured. Tag every number (measured, read, inferred, name only) and date it; each finding becomes a target with a check or a reason to ignore, and a tracked order line. Primary sources in full; unreached sources listed, never used. Give reviewers the project's own files: most faults were in claims about the project. Licence first when buying. Exact targets before building: parts in millimetres with material, colour, wear and source tag; photographs measured as the check measures renders (tight box on the object's face); every check row has a wrong copy that must fail it by name; placements tested against the place's own pieces, doors and walking strip.
**Day-one values** (from the studies, to test): stage what the player passes, simulate what the loop reads; kit streets (about 3 floor types, about 15 uses a mesh); variety from colourways (4 to 8) and decals; small lights shadowless, at most 8 casters a frame; costly effects on heroes; budgets first (about 3 ms animation, 3.5 ms people); something new every 3 min; failure as kept state; tuning as data.
**Cost.** A study 0.6 to 1.3 helper hours, its review 0.2 to 0.3; a target 1 to 2 h plus review and fix.
**Failed.** A 26 GB uncapped extract filled the disk; extracts deleted before review; a game key left on the system drive; wide photo boxes measured brick; a check comparing two constants never fails.
**Links.** NB "Step zero", "Universal AAA starting values"; 25 and 28 Oct studies; 13 Oct units 8, 9, 13; 8 Nov cost estimate.

## 2. Street surfaces and wear

**Works.** Confirm exposure from the run log, read a chart through the player's camera, validate the base-colour view, then set surfaces inside researched reflectance bands, one kind at a time. Wet ground: rough saturated stone plus water as a clear coat (lobe about 0.15) on its own material copy by a switch. Tiling scans: re-tone each unit of each copy, simulated in numpy first, mean held within 0.5%. Wear by studied counts (about one decal a wall, at most six in view, leaks two in five), measured on and off in buffers with anti-aliasing and streaming off. Stains placed from their sources and baked to the piece's unwrap; unique pieces get model-derived masks baked into their own textures; chips baked to UV on outer arrises only. Mark pictures fade at every edge; a decal tint is multiplied by the picture's grey.
**Tools, target, cost.** Chart and region readers, a repeatable photograph runner, Blender bakes, the wear generator. Chart grey 110 to 135; reference regions within 12 levels. 1.5 to 4 h a surface or piece.
**Failed.** One water film read as milky tile; world-aligned run maps read as grain; fixed-colour decals became cut-outs; decals print on loose objects and climb uprights; nothing a decal does reaches a clear coat; geometric chips read as confetti.
**Links.** [street-weathering](.claude/skills/street-weathering/SKILL.md); NB 21 to 22 Oct (lamp stains; front bake), 29 Oct (calibration; wet ground; smoke staining), 30 Oct (shop front weathering; chipped joinery), 3 Nov (tiling texture; litter), 5 Nov (ground wear), 7 Nov (worn paint as geometry).

## 3. Roofs and far scenery

**Works.** Read the target before choosing a detail; each part family its own material row. Scan flecks: measure tone and gloss together, compress only what is both pale and glossy. Separate roofs by a thin flashing just proud of the slope. Far trees: test gaps with haze off; leaf triangles 5 to 9 px round bough masses in three tiers; houses at range need gutters, sills and a damp plinth.
**Cost.** 10 to 40 min a fix, one small review.
**Failed.** Scans as photographed read as paint splashes; a shared dark row drew flashing as a bar; opaque leaves trade flecks for lumps (cards or impostors next).
**Links.** [slate-roofs](.claude/skills/slate-roofs/SKILL.md); NB 4 Nov (distant trees), 5 Nov (roof scan; breaks; far trees).

## 4. Shopfronts, windows, doors and props

**Works.** One command per family reading every number from the target. Lay out displays in numbers; run intersection, floating, real-size and printed-word rows before any long render; goods at 0.9 to 1.1 real size or left out and named. Fittings as parts at mount points; no two parts share a plane. Rooms behind glass as projected pictures by the engine's own function, highlights rolled off. Delivered pieces: fix faults in the source script, split glass so the game's glass works, join parts keeping slots, read each piece's own zones. Stateful parts (clocks, hour signs) driven by the game. Look by day and night in the game camera before reviewers.
**Tools, target, cost.** Blender as a module, CC0 models checked at full size, an OCR reader plus a person's contact sheet. A shop 2.5 to 4.5 h; a prop 1 to 2 h.
**Failed.** See-through cloth and lettering; lamp ends burning linings; shadowless lamps leaking through party walls; flat-shaded goods striping at night; extruded lettering at default resolution; broken glass as hidden meshes (set aside).
**Links.** [shopfront](.claude/skills/shopfront/SKILL.md), [asset-import](.claude/skills/asset-import/SKILL.md); NB 13 to 14 Oct units 7 to 9, 21 to 24 Oct delivered shops and kit lamp, 3 Nov (street props), 6 Nov (broken window).

## 5. Lighting, exposure and night

**Works.** Find the cause in code before tuning. A lit room's exposure from an unbound volume weighted by the camera's place in its box. Window lights from the designer's plan, swept against a bar (no channel over 1% clipped), after the light settles by frames drawn. Night: one soft desaturated high fill and tinted haze; measure near-black and clipped together. A pale sky: lower it as seen, raise its lighting share alike. Find a shadow's light by switching kinds off; raise a quality setting only inside the room needing it, found by halving level groups.
**Cost.** 0.3 to 2.5 h a fault.
**Failed.** A volume shaped at run time never entered; fixes for features switched off; saturated fills; wrong "before" pictures; a shadow no bounce reaches is set design, not a setting.
**Links.** NB 22 Oct (window night light), 26 Oct (room exposure; quality inside a room), 27 Oct (highlight burn), 4 Nov (night; baked reflection), 5 Nov (pale sky).

## 6. Garments

**Works.** Reference garment read from a shipped game; pattern at the wearer's measures; drape with straight elbows, bend back with the body's weights; bands built from the edge rings (cuff to wrist plus floor, welt 0.90, neckband 0.92); own retopology within budget; bake per piece; skin from a body with every part it touches. Hide skin with a hidden-face map painted from the garments on a copied item. Shoes before hems. The head mesh may reach the chest: clear on a 1 mm grid from the seen side, unsigned distance first. Options from the garment's record; the maps' UV layer first. Each version seen packaged at the closest distance the player meets it, beside the last good film; on failure, back to last good.
**Tools, target, cost.** Cloth tool by script bridge, Blender headless, per-pose check, packaged films at four angles. A chain about 3 h; a fix 0.2 to 1.5 h.
**Failed.** Bent-elbow drapes; simulator elastic cuffs (three tries); a skinned collar cannot follow trunk and neck; hems cut on bare feet; offline marks passed while the game drew holes; a second cloth solver judged by running the first one's exact job on the same body and the same check (about 0.6 h): call-compatible and repeatable, but the garment slid down the body in both tries, so the job layer is not the drape.
**Links.** [game-garment](.claude/skills/game-garment/SKILL.md); NB "Clothing: one game garment"; 26 to 30 Oct garment entries; 2 Nov (shoe; body importer; pose-driven fault); 7 to 9 Nov (head mesh; knitwear; stray part).

## 7. Faces and hair

**Works.** Faces from the character system's presets, landmark moves and measured colours, judged blind, then by the owner. Undressed bodies hidden in review pictures, rechecked on every later show. Hair chosen by a side-by-side in the shipped build: one level-bias switch, same camera, a patch's grey normalised by skin, a decision table written first.
**Cost.** 0.4 to 1.5 h a task.
**Failed.** One face's blend route (six blind reviews); strand sky light read blond at middle distance; cards blotched, the mesh level read as helmets; iris colours rendered green (test a grid). A pale strand crown set aside after a cause test: turning the suspected light off in the shipped build at the played level, measured by the same patch box re-checked against its old reading, left the patch pale, so the light was not the cause (0.3 h, four runs; note: one run's two pictures differed by up to 36 levels, so read several frames).
**Links.** NB "What came before" (People), 4 Nov (unfinished people), 6 Nov (recoloured garment), 7 Nov (hair sky light), 8 Nov (hair method), 9 Nov (crown cause test: production/research/hair/CROWN-STEP0-2026-11-09.md).

## 8. Motion

**Works.** Measure the source clip first (planted foot travel, pelvis height after batch retargets). A planted foot is found by its height, and worst steps are judged by eye on a fixed step (-benchmark -fps=60) with a still side camera. Stops chosen by foot, stance quarter and remaining distance, played whole. Seats as interaction spots: entries derived from clips, tested in the room for limb contact, kept by tool, chosen by heading. Walk-offs at the clip's whole-clip speed. Idle breaks additive on free limbs, every 6 to 14 s.
**Tools, target, cost.** Clip frame readers, per-frame logs on both skeletons, walk-in tests. Slide at or under 3 cm; 1 cm motion in any 4 s. 1 to 3.5 h a try.
**Failed.** Motion-matched vendor locomotion on another skeleton; feet pinned to a sliding source; in-place turns; speed read past a clip's end; neck holds the eye did not need.
**Links.** NB 22 to 26 Oct (walk, sit), 28 Oct (seat spots), 30 Oct (holds), 2 Nov (idle breaks; walk-offs), 5 Nov (frozen check), 8 Nov (side-on film).

## 9. Talk and speech

**Works.** Measure delay inside the packaged game on the real path under a spend cap; check a harness does what the product does. Alternate arms in one sitting, 40 lines or more an arm; judge the share under the bar and the tail. Cut inventions at the source: facts listed beside the rule, citations per sentence, markup stripped everywhere; a code rule before the model check; pre-filters judged on the whole chain. Escalate a failed draft to the better model. Caching saves cost, not time. Voices: corpus speakers by byte range, takes gated by accent windows, transcript and likeness, prepared lines remade, every shipped model registered.
**Tools, target, cost.** The speech bench through the game's engine, accent classifier, speech-to-text. Median first sound 2.0 s (reached 1.07). 0.3 to 2.5 h, under US$5 a try.
**Failed.** Four local checkers never cleared enough safely; first-word racing biased verdicts; partial-check benches; a cleanup deleted an unregistered voice.
**Links.** [speech-bench](.claude/skills/speech-bench/SKILL.md); NB 21 to 27 Oct voice and checker entries, 1 to 2 Nov (latency; lost voice; delay halved), 4 to 7 Nov (third try; cost lever; voice swap), 8 Nov (bulk batch).

## 10. Simulation and its port

**Works.** Each rule has its home in the reference simulation; the port answers golden rows through real code. Plant one-line breaks to find port-only rules, give each a home (test first), emit rows across every edge from real data, replant to prove rows fail. Pin text contracts byte for byte; give verdicts denominators. Wire a ported behaviour only when every reachable rung can show.
**Cost.** 0.25 to 1 h a rule; 0 mismatches.
**Failed.** Text rows compared numbers as text; standalone builds hid engine errors; mixed line endings; a check counted onlookers measured, not informed.
**Links.** NB 26 to 28 Oct port entries, 3 Nov (save refusal), 5 Nov (town deaf to its crime), 6 Nov (unwired port).

## 11. Performance and builds

**Works.** Measure the shipped build on a scripted walk with the real background load; report worst frame, count over 33.3 ms and peak memory. Trace each slow frame (the row above covers it); remove one load at a time; read per-process card memory. Lights cast near and from their own objects; reflections baked once, hash-stamped. Count a rare fault before claiming a fix. Content loaded by name needs always-cook and a staging entry; the game logs its path.
**Cost.** A headroom round 4 to 12.5 h.
**Failed.** Drifting conditions; a cache for two shader platforms stopped the cook; idle programs held card memory; the shipped copy lacked its scans for a month.
**Links.** NB 21 Oct (worst frame), 23 to 25 Oct (headroom; shared card), 27 Oct (editor-only feature; idle memory), 4 Nov (memory peak), 6 Nov (stutter; faster builds), 8 Nov (peak reading).

## 12. Testing and the packaged walk

**Works.** Every changed piece walked by the tester in that night's packaged build. The tester reads the game's movement line; stages reach their target time. Read every picture beyond the stages. The night report names the launch and stuck path legs. Asset checks sweep every shipping folder, rules fitted by kind, real faults frozen as a known list. Detectors run read-only on real files before a fix counts.
**Cost.** 0.1 to 0.6 h a fix.
**Failed.** Nights measured nothing (wrong picture type); a stale pace; empty paths counted as nights; a self-tested fix failed real files.
**Links.** [packaged-walk](.claude/skills/packaged-walk/SKILL.md); NB 27 Oct (tester steering), 5 Nov (late tester), 8 Nov (stuck path; launch line; asset checks).

## 13. Review gates

**Works.** One view per fresh reviewer beside its last good picture, briefed from the picture with what changed and known shortfalls named; new faults block. Reviewers recompute from raw files and get the requirement word for word, never the maker's verdict. Every view, day and night, both slants, reviewed once; any fix re-shoots every view it reaches. Photograph at the shipped level through the player's camera. Rehearse an exit days early.
**Cost.** Minutes a reviewer, two at a time; 20 of 20 planted faults caught beside the last good.
**Failed.** Bundles of ninety pictures hid a black block; changed-views-only reviews missed faults for rounds; wrong baselines.
**Links.** [gate](.claude/skills/gate/SKILL.md); NB 22 Oct (phase exit), 24 Oct (seventh shop), 26 Oct (picture level), 7 Nov (rehearsal).

## 14. Session running and records

**Works.** Order items in a ledger with statuses, checked on push. One permanent owner page from one data file, taps read before asking. Cap what is read most; move, never drop. An hourly gate takes over after a stop; stop work ends 10 minutes before a start. Price cache writes by cause from logs. Compare models blind on recent items. Distil skills by writer and reviewer, the writer resumed to fix. Helper-written content gets a fresh reviewer for what each person could know. Desktop tools by script APIs; one permitted menu item by accessibility invoke, logged.
**Cost.** 0.2 to 1 h a tool.
**Failed.** Chained scheduled runs; a gate counting its own runs; word caps hiding entry counts; rulings cited from memory.
**Links.** [his-page](.claude/skills/his-page/SKILL.md); NB 25 Oct (order ledger), 30 Oct (accessibility invoke), 2 Nov (standing page), 4 to 9 Nov (lean start; take-over; caps; cache money; skills distilled; blind comparison; GUI tool unattended).
