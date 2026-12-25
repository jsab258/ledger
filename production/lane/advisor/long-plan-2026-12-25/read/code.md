# LEDGER code facts (read 25 December 2026)

## 0. What was read, and how counts were made

Short names:
- **G** = `plan/code/game-now` (a link to `/mnt/user-data/uploads/ledger-work/evening/.claude/worktrees/night`)
- **S** = `plan/code/stage1`
- **T** = `plan/code/town-evening/evening-town`

Gaps in the copies:
- G lacks `evening/data/words/*.json` and `evening/rules/scenes.js`, which `talk.js` imports.
- T lacks `src/game/pieces/folk.js` and the other town branch changes it needs. S is the build from before the trial.

Read outside the three folders (read only):
- `/tmp/ledger-evening-dc27d9347/evening`: the older evening the trial ran on, with words and cases.
- `/home/claude/town-work/ledger`: town branch, with `folk.js` and tests.
- `/home/claude/ledger`: C# source of the compiled town. It may differ slightly from the built wasm in S.

Counting: `wc -l` for file sizes (lines are often very long). "Code lines" are non-blank, non-comment lines, counted by `plan/count.py`. A line counts as **named** if it matches a person's name or id, **thing** if it matches a tonight's place, object or time key (window, watch, ticket, glass, twenty, fare, `day.` keys), else **rest**. This is a text match, so it is a lower bound: a line inside Ada's own function without her name counts as rest. No browser was run and no trial check was run.

## A. game-now

### Build and frame

- Rules: `G/evening/rules` (24 files) with data in `G/evening/data`. The core is one function, `step(state, input, data) -> {state, out}` (`evening.js:64`; `begin` at :23). It copies the whole state on each call.
- `out` is a list of orders: say, talk, person, thing, sound, purse, skip, drive, clock, choices, end.
- `game/src/main.js`: `tick()` (about :240, fixed step 1/120 s) calls `step()` (about :71-90), which runs input, `night.step` (:73), room and things, player walk (`frank`), car, traffic, world, people, effects. `picture()` (about :186-200) draws.
- `game/src/night/rules.js` loads the evening rules unchanged. It replays 20 scripted inputs (`BEFORE`) to get from 17:00 to 19:00, then offers `begin`, `feed(input)`, `would` (dry run), `save`, `resume`.
- `night.js`: `step` (:263) runs tolls, voices, save, hints, `cast.step`, other pieces, the order queue (`run`, :164), then talk, or else crash, passing, `hands.step`. `feed` (:156) adds eyes measured from the 3D cast, calls the rules, queues the orders, syncs the cast. `clock` (:146) sends `{time}` only when no talk or queue is open.
- `cast.js` takes 10 bodies from the crowd by index (`BODY`, about :12) and reads `whereIs` to place them. It also sends inputs itself (looked, passes, hailed, reached, hands).
- `hands.js`: offers come from `R.choices.hands`; when an act lands it sends `{hands: kind, on}` (about :255-270).
- `game/src/evening/evening.js` holds clock and light; `things.js` (`Place`) holds broken glass, watch, alarm, lamps, doors. `night.setHour` stops its clock and drives it from the rules' minute.

### Where state lives

1. Rules state `S` (`evening.js` about :27-33): `v, seed, next, min, over, ending, frank, things, want, people, knows, holds, events, told, resolve, menace, officer, due, flows, owed, ledger, post, said, asked, put, heardof, did, moments, faults, talk, trip, count, danny, brenda, shown`.
2. `Rules` object: `S`, `choices`.
3. `Night`: queue, street, accumulator, place, how, hangs, told, met, minded, idle and more.
4. `Cast`: each body's cue, place, looking, calls, waits, greeted, down.
5. `Hands`: act, brick, flying, touched, fists.
6. `Talk` (open line, who, mode), `Book` (known, thought), and smaller night objects (knows, heard, around, nails, bike, blood, voices).
7. `main.js` `G`: player, car and dents, people, jobs, evening clock, `G.evening.place`, world glass, menu, sounds.
8. Browser storage: `night/save.js` keys `ledger.nights` and `ledger.night.<id>` (keeps 6), `lastnight.js`, the live-talk choice, settings.

A save (`save.js` about :24-40) is the rules' save string plus picture state (queue, place, hangs, talk, car, dents, broken, cast positions and so on).

### How rules and picture talk

- Direct calls, no event system. Picture calls `step` with one input object and reads the order list.
- The picture also reads the state directly: `whereIs`, `atWindow`, `S.holds` (`knows.js`, who looks at Frank), `S.due` (`cast.js` about :246, next door being told).
- `cast.act` picks the animation by matching the start of English phrases from the rules (`o.what.startsWith('walks past')`, `'goes in at'`; `cast.js` about :170-199).
- In my scan nothing outside the rules writes into `S`.
- Two street geometries: `evening/data/street.json` in metres, and `night/places.js` (`ZONES, STANDS, DOORS, POSTS, EYES`) in picture metres. The picture sends measured `eyes` to override.
- Frank's and other written lines also sit in picture code (`night.js` about :30-95: `NAMES, WHO, MIND, HORN, BACK, DAZZLED, LADEN, PASSING, FRONTROOM, UPSTAIRS`).

`G/ref/LIST_FOR_EVENING.md` against code: it says a car hit on a person not listed has no input. `evening.js` now has `runsDown` (:866). That note is out of date.

### General rule against this one evening

| Part | code lines | named | thing only | rest | share of characters on named or thing lines |
|---|---|---|---|---|---|
| rules | 4,901 | 799 | 305 | 3,797 | 35% |
| night/*.js | 1,408 | 166 | 102 | 1,140 | 36% |
| src/evening + main.js | 513 | 38 | 46 | 429 | 25% |

By file (rules; named+thing of code lines):
- Name nobody: `base, minds, senses, constable, witness, ear`; nearly none: `clock, travel, ledger, money, talk, hear, heard`. `suspect.js` (8 lines) names Frank and Darren.
- Mixed: `deeds` 41 of 274, `evening` 323 of 1,178, `stage` 73 of 394, `walks` 46 of 229, `gate` 23 of 175, `live` 15 of 189.
- Heavy: `scenes_firm` 120 of 426, `scenes_street` 207 of 585, `scenes_trade` 239 of 510.

The text count understates it. All three scene files are one object per person (Sheila, Ron, Ada, Peart, Jason, Haigh, Rita, Darren, Danny, Brenda). Also written per person or for this night:
- `stage.js` `whereIs` (:30-53) is an if-chain timetable of the 11 people; `awake` (:54) is by name; `atWindow` (:62) knows only Ada and Peart; `indoorsOf` (:84) lists Ada, Peart, Rita.
- `walks.js` `meansTo` (:27) and `setsOff` (:87) branch per witness.
- `evening.js`: `begin` writes opening memories by name; `opener` (:227) picks speakers by name; `WHAT` (:289-783) is about 60 named timed events of this night.
- `numbers.json` `day77` keys are this night's hours; `people.json` meetings (19) are fixed times between named pairs.

### What would be touched (line numbers are starting points)

**(a) A second shop window on the same street.** The rules hold one deed: `S.things.window` (plus how and when) as single values.
- `deeds.js`: `watched` (:52-70) looks only at `'ritas'`; `breaks` (:77-98) hard codes `at:'ritas'`, `on:'rita'`, `'ritaWindow'`.
- `evening.js`: :203, :251, :360, :481, :537-540, :624, :791-850 (`ritaFinds`, `crash` at :822 tests `c.at === 'ritas'`), :981.
- `scenes_trade.js` (Rita and what follows); `stage.js` `tokens` (:131-260).
- `evening/data/street.json` (place, window, views).
- Picture: `evening/things.js` (one `broken`, one `watch`), `evening/places.js`, `build.js`, `night/places.js`, `hands.js` `pane` (about :152-160) and `land` (:255-270), `night.js` `thing` (:236), `cast.js` literal positions near `-57.6` (about :63), `knows.js`, `save.js`.

**(b) A different theft in another street with three other people.**
- Data: `street.json`, `people.json`, `numbers.json` (people, day), `facts.json`, three words files.
- Rules: `stage.js` :30-99 and `tokens`; `walks.js` :27-135; three new scene objects and `scenes.js`; `talk.js`; `evening.js` `begin`, `opener`, `WHAT`; `money.js` source names.
- Picture: `night/rules.js` (`WHO`, about :4), `cast.js` (`BODY, DRESS, ROOM, DOOR, POST`), `night/places.js`, `night.js` text tables, and the street itself: the coordinates are one street (Quay Street), so new fronts go in `evening/places.js`, `build.js`, `things.js`.

**(c) One more person with a routine.** `numbers.json` people (regard, nerve and so on); `people.json` (entry and meetings); `data/words/<who>.json`; `night/rules.js` `WHO`; `stage.js` :30-83; a scene object in one of the `scenes_*.js` plus `scenes.js`; `walks.js` if a witness; `cast.js` `BODY` (:12), `DRESS` (:14); `night/places.js` `POSTS`; `night.js` `NAMES, WHO`.

**(d) One more thing the hands can do.** `evening.js` `offer` (:1028) and `hands` (:1032-1153); `deeds.js` for the effect; scene files for reactions; `data/words/frank.json` and `data/numbers.json` hands group; `night/hands.js` offers (:62), `LONG` (:31), `start` (:191), `go` (:241), `land` (:255-270); `night.js` `thing`/sound handling; `save.js` if it leaves a mark.

## B. stage1

### Build

- 51,186 lines of `.js`/`.mjs` in `src`.
- Loop: `main.js` `logic` (about :2200-2300) steps the player, then per world step: traffic, `simStep` (`clock.js` about :95-115: weather, people, perception, gossip every 4 game minutes, decay every 10), `storyStep` (`scenes.js`), `gameStep` (`main.js:2287`). Then fights, traffic, autosave.
- Systems plug in with `register({id, fresh, loaded, step, minute, hourly, daily, hotspots, carPrompts, beatFor, matters, key})` in `game/core.js`, talk by `on`/`emit` (35 events), and keep state in `G.x[id]`. Errors are caught and kept in `FAULTS`. `out.js` is the only way to the picture.
- State: the one object `G` (player, cast, minds, events, log, money, debts, story, `G.x`), plus the compiled town's memory inside the wasm.
- Rules to picture: shared object, hooks (`G.hooks`) and events. Much picture and written scene code calls the rules directly.

### General against specific

The `game/` systems are mostly written for this town's named places and people; the reusable parts are `core.js`, `pieces/*` (take arguments, `G` passed in) and `kinds.js` (333 lines, kinds of act). `scenes.js` (1,967 lines) is written scenes. I did not run the name count on S, so there is no line share to compare with A.

### What would be touched

- (a) Second window: breaking by hand is a general act. `game/tune/crime.js:56` already lists shop rows such as `ritawin` (thing, position, owner). Mostly one row plus its picture in `render/town.js` / `maptown.js`. `traces.js` and `walks.js` pick up the deed. But the compiled town follows one deed at a time (`game/town.js:204`, `if (town.deedHeld())`): further damage is talk only.
- (b) Another theft, three people: `cast.js` entries, numbers in `rules.js`, routines, a place in `tune/crime.js`, a job in `tune/jobsx.js`, lines. The compiled town knows only nine mapped people (`PROTOTYPE_TO_CAST`, `game/sim/one-sim-bridge.mjs:37`); new ones use page gossip only.
- (c) One more person: one `C({...})` block in `cast.js` (with look, schedule, card text), numbers in `rules.js`, routines. `hook-cast.txt` and the bridge map only if the compiled town should know them.
- (d) One more hand action: `kinds.js`, a hotspot in `game/crime.js` or `foot.js`, the piece, its `tune` file, drawing in `render`. `data/verbs.json` is read by `controls.js` for key bindings only.

### The 29 systems

All 29 are imported by `game/systems.js`, so all are live. A script of mine (`plan/dead.py`) found no event sent with no listener, none listened for and never sent, and no unused export in `game/` (leaving out `cast`, `kinds`, `tune`, `sim`). One piece function is never called: `breath` in `pieces/fights.js`.

All take numbers from `data/tune.json` (by `data.js` `num()`) and their `tune/<id>.js`; only extra data is listed. **Tests:** the given copy has none. The column names test files in `/home/claude/town-work/ledger/tools/lane/prototype/project/test` that refer to the system (text match, not run; `g/` = `game/`, `st/` = `stories/`).

| system | lines | does | reads besides tune | tests |
|---|---|---|---|---|
| town | 289 | runs the compiled town | `sim/hook-cast.txt`, wasm | g/town, g/crime, harness |
| feel | 96 | hints | controls | none found |
| hour1 | 279 | first hour staging | | st/S01, S02 |
| book | 315 | debt book | | st/S03 |
| outfit | 249 | old firm's first ask | | st/S04 |
| carry | 149 | envelope to the landing | | st/S05 |
| back | 241 | deed said back next day | pieces/eyes | st/S06 |
| count | 80 | daily count with Sheila | pieces/money | st/S06 |
| foot | 312 | hide, throw, tail, trespass | pieces/eyes, fight | g/foot, marks |
| fightx | 120 | quiet blow, search, sparring | pieces/fights, eyes | g/work |
| cars | 278 | car hits, repair, taking | pieces law, life, eyes | g/work |
| fares | 231 | fare stories | `data/fares.json`, pieces/jobs | g/work, rise |
| jobsx | 191 | job template | pieces/jobs (not `data/jobs`) | g/work |
| crime | 403 | break-in, fence, pockets, hold-up | pieces eyes, talk, life, rise | g/crime, work, reach, rise |
| life | 181 | calendar, paper, events, bodies | pieces life, eyes | g/work |
| shops | 71 | shop hotspots | pieces/life | g/work |
| way | 104 | directions, map | | g/foot |
| law | 546 | beat, custody, stages, bought men | pieces law, eyes | g/witness, rise, gate6, st/S05 |
| walks | 255 | witness walks to phone box | pieces eyes, law | g/witness, reach |
| traces | 102 | finding unseen deeds | pieces/eyes | g/town, reach |
| acts | 208 | three-act spine | pieces/story | g/rise |
| endings | 181 | endings | pieces story, talk | g/rise |
| ledgerx | 101 | watch, chapel bell, letters | pieces/story | g/foot, rise, crime |
| crew | 312 | hired crew | pieces/crew | g/side, rise |
| rivals | 266 | rival firm | pieces/rivals | g/rise |
| rise | 151 | rise in standing | pieces rise, talk | g/rise |
| firm | 145 | running the firm | pieces/rise | g/rise |
| dial | 106 | gun escalation | pieces/rise, eyes | g/rise |
| econ | 123 | money flows, rent, wages | pieces/money | g/foot, work, rise, st/S06 |

### News between people

Two routes. Yes, people must meet in both, in different senses.
1. **Page gossip** (`src/gossip.js`, `gossipTick` :72, run from `clock.js:110`): both named, awake, not at home, not police, same space within 4.8 m in the street or 8 m indoors (`rules.js` about :140), neither moving, then a random roll scaled by affinity. The story is picked by heat and severity; passers-by can catch it. The hearer gets a weaker copy, one hop further.
2. **Compiled town** (for pairs where both are among its mapped nine; `gossip.js:83` skips them): `game/town.js` ticks it (:127) and copies what it knows back into minds. It uses its **own** timetables (`hook-cast.txt`, 41 people, 24 areas, 30 places, 81 ties, talk range 6 m), rounds every 6 game minutes, and passes news only if both are out by timetable and together. It is given only Frank's area, not body positions. So the nine "meet" on paper, not where their drawn bodies stand.

### Save

- `saving.js` `serialize` (:63-113): JSON of a key list (:18-37: time, player, weather, cab, car, minds, events, transfers, ledger, log, money, debts, story, stats, measures, `x` and others) plus people, clock, content versions, seed, traffic, view, timers, fight.
- The compiled town saves as text inside `G.x.town.saved`, including one markdown memory per person.
- Browser storage key `ledger.save.v5` plus auto and slot copies.
- Budget 200,000 characters (`data/tune.json:171`); over budget only logs a fault. (`tech.save_version` there says 4 while the key says v5.)
- Size, **as reported by the trial and not re-measured**: 327,000 after eight weeks with the trial; 613,000 with the old town.

## C. The two rule sets

| topic | evening (game-now) | stage1 | same idea? | more general / more cases |
|---|---|---|---|---|
| seeing | ladder of rungs by distance and light (`senses.js`); picture eyes override | score of familiarity and clearness (`seeing.js`, `pieces/eyes.js`); compiled town has an older rung rule | related, not the same; town branch took the evening's ladder | stage1 works anywhere on the map; evening has data cases (senses 27, witness 38) |
| telling | 19 fixed meetings, no positions, deterministic; loses detail and fills guesses (`travel.js`) | nearness and random roll; compiled: timetable rounds with tie decay | different | stage1 is more general; evening cases travel 12 |
| memory | each holding has how (saw, heard, told, guess), by, sureness, hop, slots, a chain; no decay (`minds.js`) | minds with heat that decays; compiled memories as sentences | different shape | evening keeps fuller provenance |
| lying | deny, blame as events with slots; suspects; a witness can be marked lied | claim check in `pieces/talk.js` (50 lines) and `talk.js` | different | not compared case by case |
| police | one constable (Haigh): calls, visits, answers to him | beat, custody, stages, chases, bribed men (`law.js` 546, `police.js` 351) | same core | stage1 far broader; evening cases constable 25 |
| money | flows in pence with sources | `money.js`, `econ` flows; town branch added sources | close | evening cases money 7 |
| talk | menus and a typed-sentence reader (`hear.js`, `ear.js`), 2,901 written lines in the older copy | written scenes, small intent reader | different | evening: 1,885 sentence cases; trial found the town reader understood 176 |

Tests: the pinned evening has data cases (base 14, clock 12, constable 25, evenings 20, minds 6, money 7, senses 27, suspect 7, travel 12, typed 1,885, witness 38, words 23, plus 510 gate-planted) and about two dozen check programs. The trial's total, 2,076, leaves out gate-planted. stage1's tests live in the town branch (golden tables, stories, probes); I did not count their cases.

The evening the trial used (`dc27d9347`) is **older than game-now's**. Changed diff lines since: `evening.js` 346, `live.js` 257, `hear.js` 195, `scenes_street.js` 153, `scenes_trade.js` 111, `talk.js` 72, `stage.js` 49, `walks.js` 39, `scenes_firm.js` 34, `deeds.js` 27, `gate.js` 15, others 10 or less.

### What the trial did

- `T/adapter.mjs` (26 lines) uses the evening's **own** `begin`, `step`, `save`, `load`.
- `lib/on-town.mjs` (49) rewrites evening rule files in memory with Node hooks, cutting 25 named declarations: `roll, wobble`; `daylight, quietStreet`; `RUNGS, lightAt, caught, carries, hears, sureOf`; `named`; `passes, thinned`; `retold`; `wouldReport, yields, takesMoney, reached`; `cause, officer, comes`; `suspects`; `counted, sources`.
- `rules.mjs` (48) sends those to `folk.js` (261 lines, table `tune/folk.js` 137). Some stay the evening's (`far, clamp, minutesIn, secondsIn, reading, fits, clockWords, sumWords`). Typed talk uses the evening's `HEAR.read`.

**Shown by the code:** the evening's scenes, words and reader can run with those leaf rules coming from a town module. **Not shown:** that the town lives the evening. No town people walk it, and the timetables, meetings, scene events and speech stay the evening's. `folk.js` says in its header that it took these rules from the evening, so passing is partly by construction.

**Faked** (`lib/open.mjs`): `document`, `window`, `localStorage` stand-ins; the picture marker stubbed; the screen (choose, say) answered by the check; the `police.js` import rewritten; Frank's hands and drawing not run.

**Left out, as the report says:** the save is over budget; 88 of 216,000 town steps exceed 2 ms (was 42); the driving game still uses older eyes; the typed reader was not moved; never tried in a packaged game. All report numbers are its own claims. I did not run them. The 2,076 includes 1,885 sentences read by the evening's own reader; of the 171 small cases, 140 ran on town code and 31 on evening files.

Town branch now (not in the given copies): gossip is deterministic (no roll), uses ties and how much a person talks, a telephone route, and has 31 systems to stage1's 29. About 2,660 diff lines separate its `src` from S.

## D. Speed, people, limits

- game-now: fixed step 1/120 s. Rules run only on inputs and time feeds (feed interval 0.5 in `night`), not every frame. The order queue loop is capped at 80 items.
- My Node timing, on the **older** evening, 20 case evenings, 2,518 rule steps: mean 0.33 ms, 99th percentile 1.92 ms, worst 40.7 ms (likely first-run warm-up, not checked). Saved rules state 11,608 to 51,976 characters. Not browser figures.
- A code note says the typed-sentence reader takes about 4 ms (claim).
- game-now people: 11 with rules, 10 cast bodies; street crowd by hour 12, 10, 7, 4, 2, 0, 5, 9 (`cast.js` about :53).
- stage1: town step budget 2 ms (`tune.json` about :164); a comment at `game/town.js:37` says 2.6 ms was read before warm-up was added. Catch-up is capped (minutes over 180 skipped in core; compiled town 14 days). 28 named people; at most 16 walkers (`rules.js:637`). Fast forward runs more fixed steps per frame.

## E. Data against code

### game-now
Data: `numbers.json` (350 lines; groups clock, day, drive, walk, sight, light, sound, hands, sure, tell, report, yield, bribe, word, witness, constable, money, suspect, talk, people, windows, hash, live); `street.json` (14 places, 2 lamps, 3 windows); `people.json` (11 people, 19 meetings); `facts.json` (36 kinds); words (2,901 lines in the older copy; `reading.json` 237 KB, `ear.json` about 1.1 MB). A note claims 3,208 lines; unchecked, as the words are not in the copy.

Still code: timetables, windows and doors, witness behaviour, about 60 timed events, scene logic, opening memories, picture coordinates, body and dress picks, and some spoken lines in `night.js` and `hands.js`.

### stage1
Data folder: 119 people (`data/people`, `cast.json`), 118 routines, 147 ties, 77 places, 64 rooms, 54 job files, 32 side stories, 61 line files (about 11,382 multi-word strings), 73 verbs, 63 happenings.

**Most of this does not drive play.** `game/spine_files.js` bundles it as text, and `game/spine.js` (74 lines) exports only `spineFaults`, `fightKindOf` (used at `fight.js:67`) and `contentVersions` (used by saving). The people in play are the **28** `C({...})` entries in `src/cast.js`; `game/cast/*.js` adds none.

Data read directly by play code: `tune.json` (1,694 numbers, 907 keys used by `num()`), `fares, fight, labs, light-weather, letters-and-print, look, map, rooms, sounds, street-dress, timetables, ui-text, vehicles, verbs` and `lines/builder-owed.json`.

Still code: people, their schedules and card text (`cast.js`), many numbers (`rules.js`, 1,551 lines), routines (`routines.js`, 736), lines (`talk_lines.js`, 747), scenes (`scenes.js`), map (`map.js`).

Rough literal count (quoted strings with two or more spaces; bare numbers other than 0 and 1; comments removed):

| part | sentences | numbers |
|---|---|---|
| `game/` systems | 1,315 | 101 |
| `game/tune` | 729 | 997 |
| rest of `src/*.js` | 3,163 | 4,842 |
| `render` | 692 | 11,707 |

### town-evening
Data: `tune/folk.js` (137 lines) in the town branch plus `data/retold.json`; words and numbers of the evening stay the evening's. Code: `folk.js` and the adapter.

## F. Largest files and shared writes

**game-now** (only the copied code): `evening.js` 1255, `scenes_street.js` 623, `scenes_trade.js` 540, `scenes_firm.js` 452, `stage.js` 427, `night.js` 372, `layout.js` 362, `cast.js` 354, `hands.js` 306, `deeds.js` 298. By bytes: `cast.js` 86,764, `night.js` 86,578, `main.js` 79,139, `hands.js` 71,737, `mover.js` 66,574.

**stage1:** `main.js` 2399, `scenes.js` 1967, `fight.js` 1815, `player.js` 1620, `rules.js` 1551, `render/maptown.js` 1528, `render/town.js` 1202, `map.js` 1191, `talk.js` 1182, `render/tailor.js` 1151.

**town-evening:** `check/kinds.mjs` 617, `lib/open.mjs` 161, `adapter-before.mjs` 114, `GAP.md` 94, `check/long.mjs` 79, `check/meet.mjs` 75, `NOTES.md` 63, `REPORT.md` 52, `lib/on-town.mjs` 49, `rules.mjs` 48.

**Written by more than five files** (a regex scan for assignments and `push` on shared fields; an estimate):
- game-now: really the rules state `S`, written by nearly every rules file. `S.did` 7 files (deeds, evening, three scene files, talk, walks); `S.talk` 6 (deeds, three scene files, stage, talk). `G.evening` 5 and `G.S` 5 fall just short.
- stage1: `P.mind.*` 17 files, `G.hooks` 16, `G.tom` 14, `G.story` 13, `G.x` 11, `G.stats` 8, `G.car` 6.
- town-evening: none found among its own files.
