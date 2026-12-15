# Reuse sweep: coming steps C21 to D3

Read-only sweep of the repository at HEAD (the same commit as origin/stage-1-build), run on 14 December 2026 for job J33. Searched: the game (src/, data/, test/), tools/ and tools/lane/ (prototype, gates, checkers, build tools, playtester), production/lane/ (blueprint, story, writing, design-proof, recipe, playtests, parts-tree, build-plan), production/research/, production/cloud-week/, production/assets/, research/, game-design/, content/, ledger-v2/, ledger/Assets/Scripts/ and ue-probe/ (the C# town code and its C++ port with goldens), and the harness files through git show. Earlier-work entries already in EARLIER-WORK.json are not repeated except where a later step needs them. Pages could not be opened; other branches were not opened beyond the working HEAD.

## Summary (most costly miss first)

1. D1: the five guards' scans already exist as frozen invariants in harness/monitors/monitors.mjs with harness/scans.json and harness/base-list.json, and D1's block names none of them; content-gate.py, machine_checks.py and machine_plus.py hold the earlier word lists and built-prose scans. Sure.
2. C25 and C26 (fight and witness): the combat simulator's results.json (fight endings, bystander and police rates, hospital days) is not named by C25, and the town code's identification ladder and sighting rules in Perception.cs, Sighting.cs, Perception.h and Sighting.h with the golden rows are not named by C26. Likely.
3. C22 (typed acts): the 300-line labelled RT-14 typed-talk set is named by C3 but not by C22, which proves R20's typed path for N02. Likely.
4. C23, C24, C30, C32, C34 (the evening jobs): the C# town code's Phones.cs and Hooks.cs, the prototype's debts piece, the prototype tests for work, crime and hold-ups, Frank's ten written lines for D03 in data/lines/frank.json, and the SM-01 signature-moment spec are all unnamed by their steps. Likely.
5. D2 and D3 (bars and hand-off): the prototype playtester's newcomer log (new things per half hour, longest gap, activity time) serves D2 and S41; C5 and C6 capture and rubric helpers serve the three finish pictures; codebase_map.py and cover_check.py feed the reverse trace. Likely.

---

## C21 Every act on suggested lines

Finding C21-1 (worth a look)
- Must make: every remaining stage 1 act reachable from suggested lines wherever it fits, with no outcome needing a typed line.
- Earlier work: ledger/Assets/Scripts/Core/Suggest.cs.
- Holds: the C# town code's rules for suggested lines: three jobs in fixed order (follow-up, personal, leave), at most 60 letters, written fallback lines for greet, leave and personal, never a line already said or shown, never a line that decides a deal (decisions come written from game state), never a name Tom has not heard, and the model sees only Tom's Ledger and the talk so far, never the other person's card.
- Named by the block? No. Reads line: "RT-14 3.6.6; data/lines/frank.json."
- What the block should add: point C21 at Suggest.cs's rules for the mixed suggested lines; the browser engine is already in src/talk.js and Frank's written lines are in data/lines/frank.json.

## C22 Every act by pad and typed

Finding C22-1 (likely)
- Must make: N02 whole, its seven acts once by pad alone and then by keyboard, with the typed path reading every act as at most one act (R20).
- Earlier work: production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl, with production/lane/design-proof/typed-talk/README.md and production/lane/design-proof/typed-talk/agreement-2026-11-21.json.
- Holds: 300 typed lines labelled by act (question, agree, refuse, offer, threat, promise, claim, insult, small talk, leave), with amount, thing, when and lie where they belong and 66 hard lines; README states the RT-14 bar (95 per cent of lines, 90 per cent of hard lines, every amount exact) and two blind labellers agreed 98.3 per cent.
- Named by the block? No for C22. Reads line: "R20 3.6.8; data/verbs.json, data/fares.json." The C3 block does name it: "Reads: 6.7 3.6.1; FOUNDATION B.5; data/line-situations.json, lines/frank.json; production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl."
- What the block should add: name the RT14 set as C22's check corpus for the typed path, reuse C3's ten-act reader and do not write a second one.

Finding C22-2 (worth a look)
- Must make: a typed line read as at most one act, answered in character, by the game's own rules.
- Earlier work: ledger/Assets/Scripts/Core/IntentRouter.cs.
- Holds: the C# town code's typed-input router: classifies player text against the verbs available in that exact moment, returns Mechanical, Novel or Narrative, never adjudicates, and rejects any verb not in the closed set offered by live game state.
- Named by the block? No. Reads line: "R20 3.6.8; data/verbs.json, data/fares.json."
- What the block should add: read its closed-set guard as the method for R20's "at most one act"; the browser reader is C3's.

## C23 The day shift

Finding C23-1 (likely)
- Must make: S07 whole, including fares with wrinkles, the runner, the horn, and ringing the office from the phone box answered by whoever is there by schedule (RT2-19, INV-25).
- Earlier work: ledger/Assets/Scripts/Core/Phones.cs.
- Holds: a Phone belongs to a place with Regulars, Public and OpenFrom/OpenTo hours; PhoneBook.Ring(placeId, wantedId, whoIsNear) lets whoever of the regulars is near answer, returns Answered, SomebodyElse or NoAnswer, places the voice by familiarity, LeaveMessage adds a hop of talk with confidence 0.55, and FidelityOnTheLine is 0.45.
- Named by the block? No. Reads line: "3.4.1 1.2.7 1.5.2; data/fares.json."
- What the block should add: name Phones.cs's rule (a phone is a place, a regular near it answers, hours decide if it rings at all) as the source for RT2-19 and INV-25.

Finding C23-2 (likely)
- Must make: the horn heard inside its reach only, fare wrinkles and the day-shift checks.
- Earlier work: tools/lane/prototype/project/test/game/work.mjs.
- Holds: in-game driver checks for the horn (A32: turns heads inside its reach and nobody outside it), fares (three an evening, no two alike, all seven wrinkles), shops, jobs and the town's days, written against the old prototype page.
- Named by the block? No. Reads line: "3.4.1 1.2.7 1.5.2; data/fares.json."
- What the block should add: name work.mjs as the earlier check list for the horn and fare wrinkles, ported to the door.

## C24 Lee's £15 three ways

Finding C24-1 (likely)
- Must make: N03's talk and cunning routes on Lee's £15, with G05 hooks from held facts and R04.
- Earlier work: tools/lane/prototype/project/src/game/pieces/debts.js and tools/lane/prototype/project/test/cases/debts.json.
- Holds: a pure rule piece for the debt book: book(), collect(debt, how) for ask, squeeze, forgive, goods and words, answer(id, approach) for the five debtors including Lee (ask refuses; crew beside him pays; otherwise he stands and it is a fight), regardAfter and totalOwed, with its case file.
- Named by the block? No. Reads line: "G25 G02 R09 2.8.1 3.5.6; data/jobs/debt_lee.json."
- What the block should add: name the debts piece and its cases as the base for the book's collect and Lee's answers, checking them against the newer G05 and R04 rules.

Finding C24-2 (likely)
- Must make: a hook from a held fact (G05) and the debt book's paid, part and forgiven rows.
- Earlier work: ledger/Assets/Scripts/Core/Hooks.cs and ledger/Assets/Scripts/Core/Debts.cs.
- Holds: Hooks.cs has Secret and SecretsBook (shameful weak hook one-shot, criminal strong hook standing coercion; Learn, SpendWeak, UsableHook, TellableBy); Debts.cs has Debtor and DebtBook (Collect gives Paid, PaidPart, Begged, Refused or Nothing; Forgive; LastAskedDay; Outstanding).
- Named by the block? No. Reads line: "G25 G02 R09 2.8.1 3.5.6; data/jobs/debt_lee.json."
- What the block should add: point to Hooks.cs for the hook state and Debts.cs for the book's rows as the earlier town-code model.

## C25 The first fight in the town

Finding C25-1 (likely)
- Must make: S08's fight lines and N05 branch 3: bystanders look, gather and may step in; the fight lost costs hospital days, never money; control back within 60 real seconds of a beating.
- Earlier work: production/lane/blueprint/combat/SIM/combat_sim.py, production/lane/blueprint/combat/SIM/results.json and production/lane/blueprint/combat/SIM/results-print.txt.
- Holds: a seeded combat simulator whose results.json gives every scenario's win, loss, durations, bystander and police ending rates (in public one-on-one fist fights about 19 per cent ended by a bystander and 3.5 per cent by the police), and consequences including charges, street reading, reports and hospital days; 1.3.9's Test cites results.json.
- Named by the block? No. Reads line: "1.3.1 to 1.3.4 1.3.8 FIT-P18; data/tune.json." (B4 reads "blueprint/combat/SIM".)
- What the block should add: name SIM/results.json as the source of the fight-ending odds, hospital days and consequence figures C25 must reproduce.

Finding C25-2 (likely)
- Must make: breaking a thing by hand (1.6.14) and the fight's hands checks.
- Earlier work: tools/lane/prototype/project/test/game/crime.mjs.
- Holds: in-game driver checks for damage by hand (a window put in at night by hand; the broken window stays until mended, 2.19; owner knows by morning) and for pockets, searches, lifts, the fence and force.
- Named by the block? No. Reads line: "1.3.1 to 1.3.4 1.3.8 FIT-P18; data/tune.json."
- What the block should add: name test/game/crime.mjs as the earlier damage-by-hand check to port to the door; the game's src/game/crime.js already holds the code it tests.

## C26 The named witness

Finding C26-1 (likely)
- Must make: S08 whole with one branch leaving a named witness, N03's force route then N03 whole, recognition by relationship and never by distance and light alone (2.2.2, 2.2.1, CS-17, GV-06, R03, R07, RT2-10).
- Earlier work: ledger/Assets/Scripts/Core/Perception.cs, ledger/Assets/Scripts/Core/Sighting.cs, ue-probe/Source/LedgerProbe/Public/Perception.h, ue-probe/Source/LedgerProbe/Public/Sighting.h, ue-probe/Source/LedgerProbe/Private/Perception.cpp and ue-probe/perception-golden/ (five parts, over 100,000 golden rows). EARLIER-WORK's TOWN-PERCEPTION names Perception.h and perception-golden for B6; this further step also needs them.
- Holds: Perception.cs gives the identification ladder constants and IdRung (silhouette 35 m, mark 18 m, face 8 m, recognition 25 m when familiarity is at least 0.35, light and motion factors) with golden rows; Sighting.cs gives night 19:00 to 07:00, LightOnHim, what a witness files (Nothing, NoiseOnly, StoryAboutHim) and who shouts.
- Named by the block? No. Reads line: "2.2.1 G12 2.5.3."
- What the block should add: name SIGHTING-ID (Perception.cs, Sighting.cs, Sighting.h and perception-golden) as the source of the identification ladder and witness rules, and keep the port matched to the golden rows.

## C27 Searching a downed man

Finding C27-1 (likely)
- Must make: N04: search a downed man within the search's scope, find held facts and his role kit, and make the robbery a deed watchers read (CS-33, 1.6.2, WI-P05, R05, R11, verb:search).
- Earlier work: tools/lane/prototype/project/test/game/crime.mjs (with the game's src/game/crime.js searchStart/search it exercises).
- Holds: in-game driver checks for the pockets (two things under the coat and no more; a search finds exactly what he carries) and for search times (a drawer 2 s by table and 4 s in the dark, a desk 4 s with torch; tin and receipt facts; balances), the same search press-and-time pattern C27 needs for a downed person.
- Named by the block? No. Reads line: "G13 R10 CS-17; data/role-kits.json (owed by the people pass)."
- What the block should add: name test/game/crime.mjs's pocket and search-timing cases as the pattern to extend to CS-33's four-second search of a downed man and his role kit.

## C28 The town by hour and weather

Finding C28-1 (likely)
- Must make: S09's evening lines: people counted in one screen() frame at Quay Street's parade front, sampled each game hour, inside the hour band's frame_min to frame_max when dry and inside half of it in rain (2.1.2 to 2.1.4, 3.2.3, 3.6.4, GD-02, CLK-05, D11, INV-03, INV-10, INV-11).
- Earlier work: tools/lane/checkers/machine_plus.py and tools/lane/gate/machine_checks.py.
- Holds: machine_plus.py has "the street is peopled" (every game hour of a day, the crowd on the street against the game's own table, at least a quarter and thinning in rain, at least one after dark) and "nobody under 18"; machine_checks.py holds prose_strings and content_scan; both run against the old prototype page.
- Named by the block? No. Reads line: "2.1.1 2.1.5 FIT-G9; data/routines.json, crowd.json."
- What the block should add: name machine_plus.py's hourly crowd check as the earlier method, extended to the parade-front screen() count and rain half-band.

Finding C28-2 (likely)
- Must make: the calendar and market-day effect on who is out, and crowd lines by situation.
- Earlier work: tools/lane/prototype/project/test/game/work.mjs.
- Holds: an in-game check that market day empties the Hook (Thursday noon has fewer walkers than Wednesday at noon), using the prototype's calendar and crowd functions; also its paper-spreads-a-line check.
- Named by the block? No. Reads line: "2.1.1 2.1.5 FIT-G9; data/routines.json, crowd.json."
- What the block should add: name work.mjs's calendar crowd check as the earlier case to port for CLK-05 and 3.2.3.

## C29 Happenings

Finding C29-1 (likely)
- Must make: happenings fire by their repeat rules; on a season evening bangers are heard by mix() from out of sight with nobody shown (3.7, FIT-G6, 7.6, 7.12, FIT-F32, D17, D18, INV-16, SND-BANGERS).
- Earlier work: tools/lane/prototype/project/test/game/work.mjs (with the game's src/game/life.js placeHappenings/happening it drives).
- Holds: an in-game check that a street happening is placed by its named states and never a roll, and that its choice with the hands is taken and remembered with returns queued; the game's src/game/life.js already carries the prototype's eight happening kinds to extend with data/happenings.json's 63.
- Named by the block? No. Reads line: "2.1.2 7.2; data/happenings.json, sounds.json."
- What the block should add: name work.mjs's happening case as the earlier driver pattern, and say C29 extends src/game/life.js's placeHappenings rather than writing a second director.

## C30 A side story

Finding C30-1 (likely)
- Must make: one ruled side story plays and ends in a change to what someone knows or says: D03 with its four endings, the yard as a job with a wage among them, each reachable on all three arms (3.3, GD-05, INV-15).
- Earlier work: data/lines/frank.json (situations decision.s1.night_lodger and its decisions_stage1 entry).
- Holds: 10 written Frank lines for D03 covering out, stay, wage and lock plus yes, no and keep, and the night_lodger decision record with the four outcomes (out, stay, wage including Sheila's yard-man line, lock).
- Named by the block? No. Reads line: "3.5.7 G22; data/side-stories/." (Finishes name D03's endings but not this data file.)
- What the block should add: name data/lines/frank.json's decision.s1.night_lodger lines so all four endings have Frank's written lines and the pad can reach them.

Finding C30-2 (worth a look)
- Must make: D03's steps, conditions, carriers and fallback.
- Earlier work: production/lane/story/paper/SIDE-CARDS.md (D03 The night lodger, rebuilt 7 December 2026) and production/lane/build-plan/FINISH-1.md section 10 item 1.
- Holds: the card gives D03's offer condition, wait, steps, four endings with lines, the turn, carriers and fallback (a crewman sleeping rough if Darren is gone) and what the town remembers; FINISH-1 section 10 fixes the four endings and says D25 is not chosen until its data exists and D01 never in week one.
- Named by the block? No. Reads line: "3.5.7 G22; data/side-stories/."
- What the block should add: point C30 at the D03 card for its fallback and what the town remembers; the data file is the home of the rest.

## C31 Minding

Finding C31-1 (likely)
- Must make: the minding job plays by its data and its failure opens something (1.6.5, 3.5.4, data/jobs/mind_julie.json).
- Earlier work: tools/lane/prototype/project/test/game/work.mjs (with the game's src/game/jobsx.js minding step it drives).
- Holds: an in-game check of minding: the job starts, standing at the door for the set minutes turns it done and records a "minded" stood-with event; the game's src/game/jobsx.js already has the minding step and wages.
- Named by the block? No. Reads line: "3.5.7; data/jobs/mind_julie.json."
- What the block should add: name work.mjs's minding case as the earlier check to port, and note C31 extends src/game/jobsx.js's minding rather than making a new one.

## C32 Hold-ups, light

Finding C32-1 (likely)
- Must make: S09 whole three ways; a weapon drawn at a counter is answered by the rules with no input refused and no gun; hold-ups are general from the first hour with no rung, dial or place gate (1.6.15, WI-P12, 7.2).
- Earlier work: tools/lane/prototype/project/test/game/rise.mjs (hold-up lines 49 to 55) and tools/lane/prototype/project/src/game/crime.js (holdup, holdupHotspot, holdupMay through the rise piece), plus tools/lane/prototype/project/src/game/pieces/rise.js holdupMay and holdup.
- Holds: the old test asserts a hold-up is witnessed, reported, a robbery on file, raises Ellis a stage, never a game over and never the same place twice; the old code gates it behind the rise rung, a weapon out and a weekly count, which the 25 November ruling in 1.6.15 replaces with a general action from the first hour.
- Named by the block? No. Reads line: "CS-10 1.3.1."
- What the block should add: name rise.mjs's post-hold-up assertions to reuse, and state plainly that the old holdupMay gate in src/game/crime.js must be removed, not copied.

## C33 The quiet routes

Finding C33-1 (likely)
- Must make: every step of the span has a quiet route the ghost finds by pad: no blow, no threat, never seen (1.6.1, G27, G29, verb:lock, verb:force, 3.5.8).
- Earlier work: tools/lane/prototype/project/test/game/crime.mjs (with the game's src/game/crime.js wayIn/key/force code).
- Holds: in-game checks that a locked site offers its lock and the loud way, that a break-in site is entered by key, back way or force, and that force is loud, marks the door for a day and is damage the town follows.
- Named by the block? No. Reads line: "G25 G26 7.17 1.4.1; data/jobs/."
- What the block should add: name test/game/crime.mjs's lock, back-way and force checks as the earlier cases to port to the door for 1.6.1 and G27.

## C34 The counter lift and the coat slot

Finding C34-1 (likely)
- Must make: N06 whole by pad on three seeds, SM-01 played on at least 9 of 10 seeds, and N05 whole again (N05, N06, 1.6.13, GV-02, G28, SM-01).
- Earlier work: production/lane/blueprint/hype/SIGNATURE-MOMENTS.md (SM-01 The coat).
- Holds: the SM-01 set-up (Frank lifts from the grocer's counter while the grocer watches from 3 m in light 0.7 or more; next day in the brown coat she serves in silence or refuses; in the grey coat she hesitates with a doubt line and no accusation), the lines naming the coat and the Ledger belief line "The grocer knows the coat, he thinks."
- Named by the block? No. Reads line: "1.6.9 G13; data/role-kits.json (owed by the people pass)." The block Builds and proves SM-01 by id only; SIGNATURE-MOMENTS.md is not a blueprint chapter and part.py does not return it.
- What the block should add: name SIGNATURE-MOMENTS.md SM-01, with its two-coat set-up and the belief line, or SM-01's oracle cannot be met from the block.

Finding C34-2 (likely)
- Must make: the counter lift (1.6.13), the coat mark and slot (GV-02), and a new coat being a new mark.
- Earlier work: tools/lane/prototype/project/test/game/crime.mjs (lifts, hot mark, fence, lines 26 to 31) and tools/lane/prototype/project/test/game/work.mjs (shops test: a new coat is a new mark, lines 42 to 44).
- Holds: crime.mjs checks lifts and the hot mark and that a haggle never takes more than three offers; work.mjs checks a shop sells only its list by its hours and that every purchase balances and makes a new coat a new mark; the game's src/events.js already keeps mind.knowsCoat for the coat mark.
- Named by the block? No. Reads line: "1.6.9 G13; data/role-kits.json (owed by the people pass)."
- What the block should add: name test/game/crime.mjs and work.mjs's shop checks as the earlier lift and coat-mark cases, extending src/events.js knowsCoat and src/seeing.js coat_day.

## D1 The guards over every story

Finding D1-1 (sure)
- Must make: the five guards hold over every story, twice: S37 Frank never dies or game over; S38 no meter, minimap or marker; S39 no child drawn or spoken of; S40 no alcohol or gambling shown or spoken of; S41 never five real minutes with nothing new (finish S37 to S41, OUT-01 to OUT-13, CS-OUT).
- Earlier work: harness/monitors/monitors.mjs, harness/scans.json, harness/base-list.json and harness/README.md (in HEAD, read through git show).
- Holds: frozen monitors run the cheap scans every tick (content from scans.json made from content-words.json, marker scan on screen words, Frank never dies, a gun held in the town outside the range), and base-list.json records what already fails on the base build with the step until which it is logged and fails nothing; README says these scans are invariants from A1.
- Named by the block? No. Reads line: "7.9 6.1.1 7.12; data/content-words.json."
- What the block should add: name harness/monitors/monitors.mjs, harness/scans.json and harness/base-list.json; D1's oracles should call these frozen guard checks and not write a second set of scans.

Finding D1-2 (likely)
- Must make: the content-rule scan over every line shown or spoken (alcohol, gambling, children, slurs, and the rest of the content rule).
- Earlier work: tools/content-gate.py and tools/canon-gate.py.
- Holds: content-gate.py has the full rule corpus for alcohol, gambling, children, slurs, drugs, prostitution and torture with --selftest, --report, --enforceable and --emit-core (generates ledger C# ContentWords from the same list); canon-gate.py catches modernity, real brands and era words with an explicit "what it cannot check" statement.
- Named by the block? No. Reads line: "7.9 6.1.1 7.12; data/content-words.json."
- What the block should add: name content-gate.py's word lists and selftest as the home of the content scans, and keep data/content-words.json as the frozen copy the harness reads.

Finding D1-3 (likely)
- Must make: S39 no child anywhere and the content scan over the built page's own prose.
- Earlier work: tools/lane/checkers/machine_plus.py and tools/lane/gate/machine_checks.py.
- Holds: machine_plus.py scans the built script's prose (built_prose, js_strings) for content words and checks every person's age is 18 or over (AGES_JS), and also checks the street is peopled every hour; machine_checks.py holds content_scan, prose_strings, FAIL_WORDS and WARN_WORDS lists; written for the old prototype page.
- Named by the block? No. Reads line: "7.9 6.1.1 7.12; data/content-words.json."
- What the block should add: name machine_plus.py's built-prose scan and under-18 check as the earlier method and word lists for S39 and S40.

Finding D1-4 (likely)
- Must make: S41 never five real minutes with nothing new outside a skip or a wait the player chose.
- Earlier work: tools/lane/prototype/playtester/playtest.py (with README.md).
- Holds: the scripted newcomer logs something new (a place, a person, a kind of action, a scene) as it arrives, counts new things per half hour and the longest stretch with nothing new, and books play time by activity; its definition of a "new thing" is the earlier measure for S41.
- Named by the block? No. Reads line: "7.9 6.1.1 7.12; data/content-words.json."
- What the block should add: name playtest.py's novelty log as the definition and measurement method for S41.

## D2 The first-hour bars

Finding D2-1 (likely)
- Must make: a first-hour run on the stepped clock logs the seven bars of FINISH-1 item 4 at their thresholds (control within 1.5 real minutes, a verb with the hands within 3, a choice and a deed within 20, never 60 real seconds without a choice or control, something new every 3 real minutes, 13 distinct activities by real minute 30, a deed said to his face by real minute 30), plus CLK-01's clock lint.
- Earlier work: tools/lane/prototype/playtester/playtest.py and tools/lane/prototype/playtester/README.md.
- Holds: the scripted newcomer's first 60 minutes: play time booked by activity (walking, driving, talking, job actions, fighting, waiting), "something new" arrival log with per-30-minute counts and longest gap with nothing new, waiting share and tense-moment stats, all written for the old prototype page.
- Named by the block? No. Reads line: "7.1 G28; FINISH-1.md item 4."
- What the block should add: name playtest.py's activity and novelty accounting as the earlier method to port to the door for the "something new" and "distinct activities" bars.

Finding D2-2 (worth a look)
- Must make: the first hour staged against the landing's window and the town's opening beats.
- Earlier work: production/cloud-week/first-30-minutes/DRAFT.md and production/cloud-week/first-30-minutes/check_draft.py.
- Holds: two minute-by-minute first 30-minute routes A and B with tags (I, C, S, W), empty-minute flags, clock arithmetic, people and routine checks, and a checker that also runs tools/content-gate.py and tools/canon-gate.py; built before the 120-second hour and still says Tom and two game hours a real minute.
- Named by the block? No. Reads line: "7.1 G28; FINISH-1.md item 4."
- What the block should add: point to check_draft.py's route/empty-minute check pattern; state its clock and name are stale and its numbers must not be used.

Finding D2-3 (worth a look)
- Must make: the first hour's outcomes and when a deed comes back to his face.
- Earlier work: game-design/first-hour-2026-09-29.md and game-design/first-hour-on-paper-2026-09-29.md.
- Holds: the old first-hour design and an eight-row paper play of the town pieces (envelope, Ada's tea, what comes back to his face, the arrangement and Ellis), showing the deed said to his face by minute 13; Tom-era, at two game minutes a real second.
- Named by the block? No. Reads line: "7.1 G28; FINISH-1.md item 4."
- What the block should add: mark both as old evidence only (old clock and lead name) and do not take their timings.

## D3 Replay and hand-off

Finding D3-1 (likely)
- Must make: the three finish pictures in build/FINISH/ (a grey day, a bright spell after rain, a night), taken from the fixed street camera FINISH-1 section 4 sets.
- Earlier work: test/builder/c5_close_views.mjs, test/oracles/C5/c5lib.mjs, test/oracles/C6/c6lib.mjs, test/oracles/C5/o6-grey-day-rubric.mjs and test/oracles/C6/o6-bright-spell-rubric.mjs.
- Holds: standAt and openInPlay put play at a fixed stand; shot() and c6lib's fresh picture retry screenshots until a non-blank one is kept; c6lib's view() projects a chosen camera through the harness's fixed view (eye, look, fov); the C5 and C6 rubric oracles screen keyframes and call harness keyframe_rubric.py for the judged half, with grey-day and bright-spell standards beside the Hook sheet.
- Named by the block? No. Reads line: "FINISH-1.md; COVERAGE-1.csv."
- What the block should add: name these capture and rubric helpers as the base for the three finish pictures (and for C7's night row), not a fresh screenshot script.

Finding D3-2 (likely)
- Must make: the reverse trace: rows with no code home (gaps), and code, tests and records with no row (orphans).
- Earlier work: tools/lane/build/codebase_map.py, build/CODEBASE-MAP.md and tools/lane/build/cover_check.py.
- Holds: codebase_map.py reads src/ and writes every file's exports, emits and hears and the system owning each fact into CODEBASE-MAP.md (150 lines cap, --check for stale); cover_check.py validates COVERAGE-1.csv against the prompt, blueprint chapters, data and whitelist, and COVERAGE-1.csv already has a code_home column filled during the build.
- Named by the block? No. Reads line: "FINISH-1.md; COVERAGE-1.csv."
- What the block should add: say the reverse trace is built by joining COVERAGE-1.csv's code_home with CODEBASE-MAP.md's files and exports, not by a new source inventory.

Finding D3-3 (worth a look)
- Must make: the report in plain words and the page published.
- Earlier work: tools/ingame_page.py, tools/approval_page.py, tools/lane/prototype/build.py and tools/lane/prototype/pin_build.py with tools/lane/prototype/PUBLISHED.json.
- Holds: the page tools write an index.html and a files.json map (published path to repo file) for one Artifact publish of a page with its pictures beside it; build.py builds outside the repository and checks the result byte for byte against PUBLISHED.json, and pin_build.py moves the pin and records checksums.
- Named by the block? No. Reads line: "FINISH-1.md; COVERAGE-1.csv."
- What the block should add: point to the files.json page-publishing pattern and the build-outside-repo with pinned checksums method if D3 publishes the build page.

Finding D3-4 (worth a look)
- Must make: 9.7.2 Recipe and handover, and the report's method summary.
- Earlier work: production/lane/recipe/RECIPE-2026-11-26.md, production/lane/recipe/README.md and production/lane/recipe/REVIEW-RECIPE-2026-11-26.md.
- Holds: the last full setting-free recipe distillation (about 12,300 words, chapters for any game and a genre pack), its README and fresh review with fixes, plus extracts in production/lane/recipe/work/.
- Named by the block? No. Reads line: "FINISH-1.md; COVERAGE-1.csv."
- What the block should add: point the hand-over's recipe and report at this distillation and root RECIPE.md so the method text is carried forward, not rewritten.

---

## Nothing found

None: all 17 steps had at least one finding. C21 has a single worth-a-look note (Suggest.cs); C30 has one likely and one worth-a-look note. No earlier code or data was found for D2's clock lint (CLK-01) beyond the blueprint data itself, and no earlier side-story engine code was found for C30 beyond the data, Frank's lines and the card.
