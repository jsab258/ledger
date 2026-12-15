# Reuse sweep for steps C9 to C20 (job J32)

Read-only sweep of origin/stage-1-build (working copy at HEAD) and the earlier-work list. Every path below was checked in HEAD with git cat-file. No statement about a published page is made, because none was opened.

## Summary (most costly miss first)

1. C9, C10, C11, C13, C14, C15, C16, C17, C18, C19 and C20 (all story steps): the one-shot play-story drivers S02 to S06 exist at tools/lane/prototype/project/test/stories/ and no block names them; the story definitions live in production/lane/ONE-SHOT-PROMPT.md, and N01 and N05 in production/lane/build-plan/NEW-STORIES.md. Sure.
2. C20 (and C17): economy pass 4b changed the wash limit from 40% and 80% to 10% of drivers' fares and 25% of Frank's own, and set the debt book figures; the C20 block still quotes the old 40% and 80% and names none of ECONOMY-PASS-2026-12, economy_pass.py or money-figures.json. Sure.
3. C10, C13 and C16: the real town code already holds the ask and landing (Arrangement, TheLanding), the wait stop (Waiting), the police file and custody (PoliceFile, Custody) in C# Core and the C++ port, with golden rows in ue-probe/perception-golden; C10 also misses the live game systems src/game/outfit.js and src/game/crew.js. Sure.
4. C11, C16, C17, C18 and C20: the game already holds working systems for S03 to S06: src/game/outfit.js, src/game/carry.js, src/game/book.js, src/game/count.js, src/game/crime.js, src/game/law.js and src/game/crew.js, none named in the blocks' Reads lines. Sure.
5. C19 (and C12, C13, C14): the real gossip and police rules, the one-sim bridge differences and measurements, and the prototype's published gossip results exist outside the blocks; C19's game copy src/gossip.js is the weaker prototype rule set. Likely to sure.

---

## C9 The watch, the clocks and dusk

Finding C9-1 (sure)
- Must make: S02's watch and clocks, dusk falling at its data hour, and greeting lines that never name the wrong time of day; 6.1.5 Knowing the time, INV-29 sounds, 4.7 Day and night.
- Earlier work: tools/lane/prototype/project/test/stories/S02.mjs (225 lines) and production/lane/ONE-SHOT-PROMPT.md section S02 (lines 89 to 104).
- Holds: the S02 story checks the N watch shows the hour for 2 seconds, agrees with the office clock, and the Harbour Office clock agrees with the game clock; the story text holds S02's must-happen lines. The driver uses the old 45-second hour and the name Tom, so it is a path and a check list to re-walk, not a value set to keep.
- Named by the block? No. Reads line: "7.13 CLK-06 5.4.1."
- Add: name the S02 driver and story section as the walk to re-run under the 120-second clock.

Finding C9-2 (sure)
- Must make: dusk falls at its data hour; 5.4.1 day exposure and sky, 4.7 day and night.
- Earlier work: data/light-weather.json (sun_anchors, elevation_keys, hourly, days, lamp_rule, night, colour_grade) and src/render/look.js (sunAt, lookSwitch, whiteBalance; built at C5).
- Holds: per-hour light, sun and dusk for 15 Oct to 2 Dec 1990 with the lamp rule and night rows, and the live look module that turns them into sun and colour. C9's dusk hour comes from hourly and days here.
- Named by the block? No. Reads line: "7.13 CLK-06 5.4.1." (5.4.1 names it under Data, but the block does not).
- Add: name data/light-weather.json (hourly and days) as the home of the dusk hour and src/render/look.js as the code that reads it.

Finding C9-3 (sure)
- Must make: the watch key, the street clocks, the chapel bell and the time of day in greetings; 6.1.5, INV-29.
- Earlier work: src/game/ledgerx.js (parts 6.1.5 and 6.2.5; KeyN calls showWatch for 2 s, hourly plays the chapel bell), src/game/pieces/life.js (time() with chapelBellFromHour to chapelBellUntilHour at minute 0) and src/talk_lines.js (timely() rewrites Morning, Afternoon or Evening by the hour).
- Holds: a working watch display, bell condition and hourly sound call, and a greeting fixer that replaces a wrong time word with the right one by the hour. The timed greeting lines themselves are already conditioned in data: data/lines/shared-street.json and data/lines/shared-street-2.json carry conditions.time of morning, afternoon, evening or night.
- Named by the block? No. Reads line: "7.13 CLK-06 5.4.1."
- Add: extend src/game/ledgerx.js and the life piece time(), and draw timed greetings from the data lines' conditions.time, never a new greeting timer.

Finding C9-4 (likely, low)
- Must make: INV-29 sounds for the watch, clocks and the chapel bell.
- Earlier work: data/sounds.json (entries chapel_bell, office_clock, tone_office, tone_flat).
- Holds: sound records for the chapel bell tolling the hour by day, the office wall clock tick, and the office and flat clock tones; production/cloud-week/sound holds the sound generators and manifest the records point at.
- Named by the block? No. Reads line: "7.13 CLK-06 5.4.1."
- Add: say that sound records exist in data/sounds.json and that STAGES.csv's "none found" note of 30 Nov is out of date; check whether their files are owed from the PC.

Finding C9-5 (worth a look)
- Must make: the day and night model 4.7.
- Earlier work: src/seeing.js (nightF, smallHours, hourNoise) and src/game/rise.js (greetingOf picks greeting kind by regard, rung and coat by day).
- Holds: the prototype's dusk and night factor and the current greeting chooser by regard and standing. src/seeing.js is the weaker prototype rule compared with the Core sight rules; src/game/rise.js is the live greeting chooser.
- Named by the block? No.
- Add: one line to check both before writing a second time-of-day or greeting selector.

## C10 Ron's ask

Finding C10-1 (sure)
- Must make: S04's ask, Ron's ask reaching Frank on the first night; yes, no and away each leave a kept state; a decision is asked twice; the wait key passes time and stops at any card's window; L7, 2.9.1, 3.6.5, 7.11, 3.1.7, verb:wait, verb:order, 1.7.1, 1.7.4, 3.5.6, 3.5.7.
- Earlier work: tools/lane/prototype/project/test/stories/S04.mjs (10 KB) and production/lane/ONE-SHOT-PROMPT.md section S04 (lines 120 to 131).
- Holds: the S04 driver plays the ask in person after dark, checks the wait stops when Ron arrives, the game's own yes and no lines, the second ask on a no, staying away, the coat on the hook and the envelope under it, and the Open line. The story text gives the must-happen lines; the driver uses the old clock and name.
- Named by the block? No. Reads line: "3.6.6 3.6.7; data/jobs/envelope_landing.json."
- Add: name the S04 driver and story section as the path and checks to re-walk.

Finding C10-2 (sure)
- Must make: the wait key passes time and stops at any card's window; 7.11, 3.5.7.
- Earlier work: ledger/Assets/Scripts/Core/Waiting.cs, ue-probe/Source/LedgerProbe/Public/Waiting.h and the Wait and WaitHourByHour golden rows in ue-probe/perception-golden/.
- Holds: WaitNext reads the asks, Ada's tea, the police file, the gossip mill, the week's end and custody, and names where a wait must end and why: "ron", "landing", "tea", "constable", "ellis", "sheila", "sheila_answer" or "released". It is a transliteration of the C# with golden rows in the perception table.
- Named by the block? No. Reads line: "3.6.6 3.6.7; data/jobs/envelope_landing.json."
- Add: port or call the Core's WaitNext through the bridge so a wait stops at any card's window; name Waiting.h and its golden rows.

Finding C10-3 (sure)
- Must make: the ask schedule and its states: every other night from the first, no asked twice, away three times ends it, never a game over; 2.9.1, L7.
- Earlier work: ledger/Assets/Scripts/Core/Arrangement.cs, ledger/Assets/Scripts/Core/TheLanding.cs, ue-probe/Source/LedgerProbe/Public/Arrangement.h, tools/lane/one-sim/wasm/one_sim.cpp (os_answer_ask, os_asks_on, os_ask_delivered), tools/lane/one-sim/BRIDGE.md and the Ask, AskStory, AskRonRemembers, FixAsk rows in ue-probe/perception-golden/.
- Holds: Arrangement holds first day, every-2-night rule, patience, nights answered, ended why, the terms and HeardNo text; TheLanding gives the man's lines and hours; the bridge already exposes ask answers and ask timing to the page.
- Named by the block? No. Reads line: "3.6.6 3.6.7; data/jobs/envelope_landing.json." (data/jobs/envelope_landing.json is the job row; the rule engine is not named.)
- Add: name Arrangement.cs and Arrangement.h with the bridge calls as the ask's owner; extend, never write a second ask clock.

Finding C10-4 (sure)
- Must make: Ron's ask in person, yes, no asked twice, stay away, coat and Open rows; 2.9.1, 3.6.5.
- Earlier work: src/game/outfit.js (249 lines).
- Holds: the live game system outfit: ronComes walks Ron to the office, calls stopWaiting, ask() puts the decision through decision() so yes, no and keep are the game's lines and a no is asked twice; yes puts the envelope in hand and points to the coat hook; staying away leaves the envelope with Sheila; openRows2 writes the Open rows. It is the whole S04 behaviour already in the game.
- Named by the block? No. Reads line: "3.6.6 3.6.7; data/jobs/envelope_landing.json."
- Add: extend src/game/outfit.js and wire it to the real ask state; do not write a second first-ask scene.

Finding C10-5 (sure)
- Must make: orders in the field, a man at his side, and the job template and step states; 1.7.1, 1.7.4, 3.5.6, 3.5.7, GD-08.
- Earlier work: src/game/crew.js (orders in two inputs, man at his side, the eight sent verbs, the cut) with src/game/pieces/crew.js, and src/game/pieces/jobs.js with src/game/jobsx.js (job and step states, validate(), windows, directions).
- Holds: the crew system already implements parts 1.7.1, 1.7.2, 1.7.4 and 2.11.1 to 2.11.4 with its pure rule piece; the jobs piece holds the four job states and five step states, validation laws and window minimum, and jobsx drives jobs in play.
- Named by the block? No. Reads line: "3.6.6 3.6.7; data/jobs/envelope_landing.json."
- Add: name src/game/crew.js and src/game/pieces/jobs.js as the base for the simple versions of 1.7.1, 1.7.4, 3.5.6 and 3.5.7.

Finding C10-6 (likely)
- Must make: decision lines 3.6.5, including a decision asked twice.
- Earlier work: src/talk.js (decision() at line 1035; the "asks twice (3.6.5)" branch at line 983; Leave offered; only a plain yes is taken).
- Holds: the prototype talk's decision engine: yes, no and keep lines, plain yes only, and a second ask for what cannot be undone.
- Named by the block? No. Reads line: "3.6.6 3.6.7; data/jobs/envelope_landing.json."
- Add: name src/talk.js decision() and reuse it for card decisions; the new 3.6.5 work should be a wrapper, not a second decision box.

Finding C10-7 (worth a look)
- Must make: 3.1.7 story engine cards, chairs, lapses and signs; L7.
- Earlier work: src/game/pieces/story.js (pure story piece: act, beats, readings) and production/lane/blueprint/foundation/FOUNDATION.md law 7 and B.5 (one record of deeds).
- Holds: the story piece holds act and beat firing from state, fallbacks and readings; FOUNDATION law 7 and B.5 give the deed record the beats read.
- Named by the block? No.
- Add: one line naming the story piece and FOUNDATION law 7 before writing a new beat engine.

## C11 The coat and the drawer

Finding C11-1 (sure)
- Must make: the coat from its hook, two things under it, the rest in the locked drawer, carry and put verbs; 1.1.4, 1.6.6, 1.6.9, 1.6.10, CS-16, INV-27.
- Earlier work: src/game/outfit.js (coat hook prompt, envelope under the coat), src/game/crime.js (take/drop, underTheCoatAtMost two, locked drawer at lines 275 to 286, stored(), what a constable's search finds) and src/game/ledgerx.js (carriedWords()).
- Holds: a working coat, pocket and drawer system: the coat hook prompt, an envelope and a crowbar fit under it, the third thing is refused with a line ("Two things under the coat is all it hides"), the locked drawer in Mickey's stores and takes items, and the pocket list is exactly what a search finds. The S04 driver checks all of it.
- Named by the block? No. Reads line: "FOUNDATION B.1; 2.9.1 3.5.7; data/tune.json, data/places.json, data/map.json."
- Add: extend src/game/outfit.js and src/game/crime.js for the coat, the drawer and CS-16; do not build a second pocket or drawer store.

Finding C11-2 (sure)
- Must make: S04 whole (getting ready) and S02's fare with the coat read by day; CS-16 evidence on Frank; INV-27.
- Earlier work: tools/lane/prototype/project/test/stories/S04.mjs and S02.mjs, with production/lane/ONE-SHOT-PROMPT.md sections S04 and S02.
- Holds: the S04 driver tests the ask's yes branch, the coat on its hook, the envelope under the coat, the two-thing limit, the locked drawer with the cosh and crowbar, and Open in words; S02 tests the first fare that C11 also proves.
- Named by the block? No. Reads line: "FOUNDATION B.1; 2.9.1 3.5.7; data/tune.json, data/places.json, data/map.json."
- Add: name both drivers and story sections as the walks to re-run.

Finding C11-3 (likely)
- Must make: what is carried under the coat against what is left at home; the coat's concealment limit; 1.6.6, 1.6.10, CS-16, INV-27.
- Earlier work: ledger/Assets/Scripts/Core/Coat.cs (138 lines).
- Holds: the C# Core coat model: Store and Carry with a fit limit, carried weapons against the at-home list, Drop, and IsAChoice as the decision at the door. Its items are weapons only, so it is a model and method to check against, not a ready inventory.
- Named by the block? No. Reads line: "FOUNDATION B.1; 2.9.1 3.5.7; data/tune.json, data/places.json, data/map.json." (STAGES INV-27 names C# Core Coat, the block does not.)
- Add: name ledger/Assets/Scripts/Core/Coat.cs as the Core's coat limit and read it before setting concealment numbers.

## C12 One owner per fact

Finding C12-1 (sure)
- Must make: the bridge names the one owner of each fact; the double police owner gone; the goldens unchanged and the same week twice; 9.3, TP-02.3, TP-02.R, R15.
- Earlier work: production/lane/ONE-SHOT-SIM-DIFFERENCES.md (8.6 KB), tools/lane/one-sim/BRIDGE.md, tools/lane/one-sim/DIFFERENCES.md, tools/lane/one-sim/wasm/one-sim-bridge.mjs (identical copy at src/game/sim/one-sim-bridge.mjs), checks.mjs, breaker.mjs, selftest.mjs, test_one_sim.mjs, breaks.py, engines_agree.py and differences/measure.mjs.
- Holds: BRIDGE.md lists what the prototype calls, what the real town returns each hour and which facts stay the prototype's own; ONE-SHOT-SIM-DIFFERENCES.md has the before and after table and names the two rule sets that both decide who goes to the police; DIFFERENCES.md measures the prototype against the real rules; checks and breaker test refusals, saves and out-of-order calls. TECH-PLAN 2 already calls ONE-SHOT-SIM-DIFFERENCES.md the list of what the real town does not cover.
- Named by the block? No path named. Reads line: "TECH-PLAN 2; build/CODEBASE-MAP.md, src/game/sim/." (src/game/sim/ is named; the three documents and checks are not.)
- Add: name production/lane/ONE-SHOT-SIM-DIFFERENCES.md and tools/lane/one-sim/BRIDGE.md, DIFFERENCES.md and checks.mjs as the owner map and its checks; the double police owner is the first line of TECH-PLAN 2.

Finding C12-2 (likely)
- Must make: the goldens unchanged and the same week twice; TP-02.R, 9.3.
- Earlier work: tools/lane/simwasm/export_golden.py, harness.mjs and README.md; production/lane/blueprint/foundation/FOUNDATION.md B.0 and B.7; tools/lane/one-sim/reference/ (project files for CoreTests, PerceptionGolden and Soak; compare_sources.py).
- Holds: simwasm exports the town's golden rows (about 7 MB) and runs them in the browser harness; FOUNDATION B.0 sets one writer per field and one coordinate frame and says a field written by two systems is a fault the data checks catch, and B.7 sets determinism; the reference project files rebuild the real C# check programs outside ledger/.
- Named by the block? No. Reads line: "TECH-PLAN 2; build/CODEBASE-MAP.md, src/game/sim/." (Finish names test/oracles/A2/o3-town-goldens.mjs only.)
- Add: name FOUNDATION B.0 and B.7 as the one-writer and determinism rules, and tools/lane/simwasm and tools/lane/one-sim/reference as the golden runners.

## C13 The constable

Finding C13-1 (sure)
- Must make: the constable walks his beat by routine, challenges on what he saw and weighs the claim, searches Frank and finds the envelope, and a lead opens; 2.6.1, 2.6.2, FIT-G5, G03, G15, verb:manners.
- Earlier work: src/game/law.js (the live system: beatStep, chaseStep, custody, ellisEvent, BEAT_HEARD, BEAT_STOPS, BEAT_LETS_GO, watchedNear, patrolSees), src/game/pieces/law.js (mayArrest, custody, challenge, answerChallenge, stop, officeSearch, onEdge, afterDeed) and src/game/foot.js (manners(): nod, good day, hard look, oi, shove, ask the way).
- Holds: the live law system already runs a nightly beat with three challenge answers, pending custody, DS Ellis stages and signs, and the piece holds the pure rules; the foot system already offers the M street-manners menu with a shove limited to the allowed targets and an answer within a second. The old prototype also keeps a constable and custody in src/police.js.
- Named by the block? No. Reads line: "G12 2.2.3 R01; data/police.json."
- Add: extend src/game/law.js, src/game/pieces/law.js and src/game/foot.js manners(); do not write a second constable or manners menu.

Finding C13-2 (sure)
- Must make: the constable's challenge, the weighing of a claim, the search and taking in, with the town's real police rules; 2.6.1, 2.6.2, G03, G15, G16.
- Earlier work: ledger/Assets/Scripts/Core/PoliceFile.cs, ledger/Assets/Scripts/Core/Custody.cs, ue-probe/Source/LedgerProbe/Public/PoliceFile.h, ledger/Assets/Scripts/Core/Perception.cs, ledger/Assets/Scripts/Core/Sighting.cs, ue-probe/perception-golden/ (Perception.h and Sighting.h and the golden directory are already listed as TOWN-PERCEPTION for B6; these steps need the police files and more golden groups).
- Holds: PoliceFile grades offences and holds who told the police what; Custody gives custody end and hours; the C++ PoliceFile.h is a transliteration of both with golden rows CustodyTake, CustodyWords, PoliceFile, PoliceWouldReport, RecognitionPolice and TakenShows. The sight rules in Perception and Sighting are the chosen rule family behind 2.2.3 and the 10 m door rule.
- Named by the block? No. Reads line: "G12 2.2.3 R01; data/police.json."
- Add: name PoliceFile.h and Custody with the golden rows, and cite TOWN-PERCEPTION for the sight rule.

Finding C13-3 (sure)
- Must make: the beat constable's round, the 10 m door sight rule and the gap figures; FIT-G5, SM-08, 2.6.1.
- Earlier work: data/police.json beat_constable (walk_speed_mps 1.1, run_speed_mps 5.2, doors_tried, night and day hours, routes and sight checks) and production/lane/blueprint/hype/SIGNATURE-MOMENTS.md SM-08 (the beat, learned).
- Holds: data/police.json already carries the beat's speeds, doors tried, hours, route nodes and the chosen sight-rule figure; its src field points to 2.6.1, FIT-G5, DEFINITIONS G5 and G4. SM-08 states the acceptance test: same round every lap, Mickey's door tried each time, heard or seen at least 3 s before challenge, bin trick, timing within 10 s over three laps, and a stopwatch overlay for the viewer.
- Named by the block? The Reads line names data/police.json: "G12 2.2.3 R01; data/police.json." SM-08 is not named.
- Add: name SIGNATURE-MOMENTS.md SM-08 as the acceptance test and check door_in_sight_m is recorded in beat_constable.

Finding C13-4 (likely)
- Must make: N05 branch 1, stood and searched, Frank loses the envelope, and a lead opens.
- Earlier work: production/lane/build-plan/NEW-STORIES.md N05 (lines 115 to 130) and tools/lane/prototype/project/test/stories/S05.mjs, plus tools/lane/prototype/project/test/watch2.mjs.
- Holds: N05 gives the six failures, the must-happen lines and the design gaps; S05's "stood and searched" path checks the constable calls out, the three answers stand, run and word, the search keeps the envelope and the coat stays Frank's, and control returns within 2 real minutes. watch2.mjs is a browser driver for the constable's beat, challenge, search, chase and giving up.
- Named by the block? No. Reads line: "G12 2.2.3 R01; data/police.json."
- Add: name NEW-STORIES N05, S05.mjs and watch2.mjs as the path and checks to re-walk.

Finding C13-5 (worth a look)
- Must make: 2.6.1 and 2.6.2's 1990 wording and procedure for verb:manners, challenge, search and arrest.
- Earlier work: production/research/police-response-1990/ (ARREST-2026-09-29.md, WORDS-2026-09-29.md, CUSTODY-2026-09-29.md) and production/research/british-policing-1988-1992/ (SUMMARY.md, DELIVERY.md).
- Holds: sourced 1990 notes on PACE arrest powers, common assault summons, the caution, arrest words and custody; the policing summary covers the beat and procedure.
- Named by the block? No. The blueprint and data/police.json carry the chosen rules, so this is background and wording reference.
- Add: one line pointing to ARREST-2026-09-29.md and WORDS-2026-09-29.md for the challenge and caution wording.

## C14 Chase and search

Finding C14-1 (sure)
- Must make: Frank runs and is caught, the constable keeps to the street graph at his own pace and searches where he last saw Frank, and custody passes as skipped time under 2 real minutes; 1.5.1, 1.5.2, 1.5.4, RT2-22, FIT-F03, DP5-C01 to C03, D22, verb:flee, verb:chase, verb:yield.
- Earlier work: src/game/foot.js (startChase, chaseStep, startChaseLeg: E.chase bands, lost by 7 s unseen or 70 m, over within 90 s, caught as a hand on the collar), src/game/law.js (chaseStep, custody, carChase) and src/game/pieces/law.js, with root src/police.js's older chase and custody code.
- Holds: a working on-foot chase with runner speed, unseen timer, line of sight, caught as collared and a lost runner going home; the law system wraps it for the constable and holds custody; the pure piece holds the challenge, stop and custody rules.
- Named by the block? No. Reads line: "2.6.1 2.6.2; data/police.json, tune.json."
- Add: extend src/game/foot.js startChase and chaseStep and src/game/law.js; do not write a second chase or custody system.

Finding C14-2 (sure)
- Must make: the real police file, custody hours and the search rules; G15, G16, RT2-22, FIT-F03, DP5-C03.
- Earlier work: ledger/Assets/Scripts/Core/PoliceFile.cs, ledger/Assets/Scripts/Core/Custody.cs, ue-probe/Source/LedgerProbe/Public/PoliceFile.h, and the golden groups CustodyTake, CustodyWords, PoliceIsAsking, PoliceOnHisSide, PoliceShows, PoliceWouldReport, RecognitionPolice, TakenShows and SweepConstable in ue-probe/perception-golden/.
- Holds: the C# Core and C++ PoliceFile port hold the offence grading, report routes, inquiry ladder, custody end and hours, and who the police ask; the golden rows pin them. Damage, assault, wounding, robbery, killing, hit and run, officer struck and gun custody hours sit in data/police.json custody rows with srcs.
- Named by the block? No. Reads line: "2.6.1 2.6.2; data/police.json, tune.json."
- Add: name PoliceFile.h and Custody with the golden rows as the source of the custody and search rules; data/police.json is only their chosen values.

Finding C14-3 (sure)
- Must make: the constable's search after a lost chase; DP5-C03, FIT-F03.
- Earlier work: data/police.json chase and search_rules blocks, tools/lane/one-sim/BRIDGE.md and ue-probe/perception-golden/ Wait rows, plus tools/lane/prototype/project/test/watch2.mjs.
- Holds: data/police.json gives lost_if (7 s unseen, 70 m on foot, 200 m by car), search duration 30 to 120 real seconds from a seeded draw, radius 80 m, then a wait for the night; watch2.mjs checks challenge, chase, giving up when out of sight and the drop still working; BRIDGE.md explains the bridge and the town's held cells.
- Named by the block? data/police.json is named (Reads: "2.6.1 2.6.2; data/police.json, tune.json."); the bridge and tests are not.
- Add: name tools/lane/prototype/project/test/watch2.mjs and the bridge's custody and wait calls.

Finding C14-4 (likely)
- Must make: D22 set roof routes for chases and the map's walk and climb places; 1.5.2, 1.5.4.
- Earlier work: data/map.json roof_ways (roof_pearts, roof_garage_office, cab_iveson_crane), climb_places (climb_pearts_yard, drop_pearts_back_room, climb_garage_front, drop_garage_office, climb_iveson_crane) and roof_rule/climb_rule.
- Holds: three roof ways with outlines, heights, surfaces, ways off and openings, and five climb and drop places with points, heights and times. map.json's open_points note that Regent House and the bonded store have no rooms to land in, and that data/tools/build_map.py does not regenerate these rows, so a rebuild would drop them.
- Named by the block? No. Reads line: "2.6.1 2.6.2; data/police.json, tune.json."
- Add: name data/map.json roof_ways and climb_places as the routes already set for D22, and note the build_map rebuild warning.

Finding C14-5 (likely)
- Must make: N05 branch 2, caught running, and the failed chase's outcome and lead.
- Earlier work: production/lane/build-plan/NEW-STORIES.md N05 and tools/lane/prototype/project/test/stories/S05.mjs (running branch).
- Holds: N05 requires "caught running, the hours end with Ron saying who saw him go"; the S05 driver has a running branch where the constable calls, gives chase and ends immediately or after being lost.
- Named by the block? No. Reads line: "2.6.1 2.6.2; data/police.json, tune.json."
- Add: name NEW-STORIES N05 and S05.mjs as the checks to re-walk.

Finding C14-6 (worth a look, low)
- Must make: patrol car pursuit rules and traffic behaviour in a car chase; caught_by_car, patrol_car.
- Earlier work: tools/lane/traffic/traffic_model.py, cars.json, lanes.json, rates.json and goldens G1 to G8, with test_traffic_model.py.
- Holds: a traffic model with a follower, emergency stop, person in road, timetable and day log, with golden CSVs.
- Named by the block? No.
- Add: check whether the patrol car uses the traffic follower before making a new car-following rule.

## C15 Fail forward

Finding C15-1 (sure)
- Must make: N05 branches 1 and 2 whole: each failure costs something said in words, opens a person, a route or a lead within a game day and is written in Open; nothing ends; L6, WI-P03, 7.9, R09, R19, 7.18, verb:boot, 7.10.
- Earlier work: production/lane/build-plan/NEW-STORIES.md N05 (lines 115 to 130) and tools/lane/prototype/project/test/stories/S05.mjs.
- Holds: N05 lists the six failures, the cost and opening for each (envelope lost, caught running, fight lost, push refused, felt lift, missed meeting), the 2-real-minute return rule and the clumsy-bot three-open-threads bar; S05.mjs plays the stood-and-searched and caught-running branches with their ledger lines and Open states.
- Named by the block? No. Reads line: "7.11 6.2.1 R08."
- Add: name NEW-STORIES.md N05 and S05.mjs as the story definitions and drivers.

Finding C15-2 (likely)
- Must make: every failure opens a person, a route or a lead; R09, R19, L6; law 6.
- Earlier work: production/lane/helper/experience/FAIL-FORWARD-AUDIT-2026-11-29.md and production/lane/helper/check-3/CHECK3-EXPERIENCE-2026-11-29.md.
- Holds: the never-stuck audit lists findings B-01 onward, including call, come, lapse for cards; signs before costs; the rule that every failure opens something within a game day; and the finding that R19's table of what losing costs does not exist. The check-3 experience file is the companion audit. Both are helper files, the lowest authority in the order, so read with the plan and blueprint, taking only rules not contradicted there.
- Named by the block? No. Reads line: "7.11 6.2.1 R08." (NEW-STORIES N05 cites the audit's rules 1 and 8 as rests-on, the block does not.)
- Add: name FAIL-FORWARD-AUDIT-2026-11-29.md as the source of the failure cost and opening rules, and say plainly that R19's cost table is owed here.

Finding C15-3 (likely)
- Must make: 7.10 difficulty as assists.
- Earlier work: src/game/feel.js ASSISTS and assistOn (seeingOutline, slowerFights, drivingHelp, longerWalks, hintsAgain, soundShown; all off by default; each changes only its own thing) and src/game/feel.js soundShown.
- Holds: the live game system feel already holds the assist switches for A6, with the rule that an assist changes its own thing only, and hooks for their readings.
- Named by the block? No. Reads line: "7.11 6.2.1 R08."
- Add: extend src/game/feel.js ASSISTS for 7.10; do not invent a second settings map.

Finding C15-4 (likely)
- Must make: leads written in Open, including who pointed to them, and Open rows that lapse or close; R09, 7.9.
- Earlier work: src/ledger.js (openNow, strike, closeEntry, entry, note) and src/ledger_screen.js (People, Day book, Open, Money parts), with src/game/outfit.js openRows2.
- Holds: the prototype Ledger builds Open rows from story flags and systems (ask, job, tea, collection, rent), keeps Day book entries with strikes and closures, and renders the Open and Money pages in words. outfit.js shows the newer hook pattern openRows2 for a system's own Open rows.
- Named by the block? No. Reads line: "7.11 6.2.1 R08."
- Add: name src/ledger.js openNow and closeEntry and the openRows hook pattern as the place every failure's lead is written.

Finding C15-5 (worth a look)
- Must make: 7.18 experience measures and the open-thread bar (as many open threads as a careful run, never fewer than three).
- Earlier work: ledger/Assets/Scripts/Core/LooseEnds.cs (Thread, Kind, Tonight, OpenCount: law, crew, owed, promise, rumour, standing, and the evening with nothing open counted honestly).
- Holds: a C# Core rule that picks one open thread per evening in a fixed priority and counts open threads; it is not ported to C++ or the bridge, and its categories include the debt book, crew, promises and rumours.
- Named by the block? No.
- Add: read it for the open-thread vocabulary, and say if it is not reused.

## C16 The yard, the lanes and the landing

Finding C16-1 (sure)
- Must make: S05 whole by each way: the envelope to the ferry landing, three ways, the constable on the quay, the landing man and the bed; 3.5.1, 1.6.7, 4.3.4, CLK-04, INV-17, G14, G25, GV5, SM-08.
- Earlier work: src/game/carry.js (149 lines), src/game/outfit.js (landing words and ask state) and tools/lane/prototype/project/test/stories/S05.mjs with production/lane/ONE-SHOT-PROMPT.md section S05.
- Holds: carry.js holds landingOpen() from 22:00 to 01:00 or 2.5 game hours after taking the envelope, place() moves the landing man to the shelter, handOver() drops the envelope, writes the Ledger lines and calls happened('made'); lost() handles the police seizure and late landing; sleep() uses passTime. The S05 driver plays the four ways. IMPORTANT: the old code adds a first cut (£15) into the tin and the old S05 checks assert it; the C16 Finish and ECONOMY-PASS-2026-12 4b change this to the empty envelope coming back with nothing added to the tin, so carry.js must be changed, not copied as it stands.
- Named by the block? No. Reads line: "2.6.1 1.4.1 1.4.2 2.2.3; data/jobs/envelope_landing.json."
- Add: extend src/game/carry.js and outfit.js, re-walk S05.mjs, and apply 4b's empty-envelope rule to the old cut.

Finding C16-2 (sure)
- Must make: S05's dark way readable at night: the yard, the lane behind the warehouses and the landing, with the 5 m disc round Frank above 0.05; from C7 LOOK-FIRST-1.
- Earlier work: production/lane/build-plan/LOOK-FIRST-1.md (line 37 places the S05 dark way check at C16 and defines the 5 m disc round Frank above 0.05) and production/lane/blueprint/look/F01-fable-quay-street/ (the look's ground, shadow and post methods, already listed as F01-LOOK).
- Holds: LOOK-FIRST-1 states why the C16 check is tighter than C7's (the lanes are built by then) and records the night-look testing rule; F01's HANDOFF lists the night lamp light in air as left undone for C7.
- Named by the block? The block's Finish quotes the line, but Reads does not name LOOK-FIRST-1.md: "2.6.1 1.4.1 1.4.2 2.2.3; data/jobs/envelope_landing.json."
- Add: name LOOK-FIRST-1.md as the source of the dark-way night check and read it with C7's night result.

Finding C16-3 (sure)
- Must make: the constable's beat learned on the carry, SM-08 on at least 9 of 10 seeds; 2.6.1, FIT-G5, CLK-04, G14.
- Earlier work: production/lane/blueprint/hype/SIGNATURE-MOMENTS.md SM-08, data/police.json beat_constable, and tools/lane/prototype/project/test/watch2.mjs.
- Holds: SM-08 gives the acceptance (same lap about 7 real minutes, Mickey's door tried each lap, heard or seen at least 3 s before challenge, bin moves him and he rejoins, timing varies at most 10 s over three laps, stopwatch overlay); data/police.json holds the beat's speeds, doors and night hours; watch2.mjs drives the beat's states.
- Named by the block? data/police.json is not in Reads ("2.6.1 1.4.1 1.4.2 2.2.3; data/jobs/envelope_landing.json."); SM-08 and watch2.mjs are not named.
- Add: name data/police.json beat_constable, SIGNATURE-MOMENTS.md SM-08 and watch2.mjs.

Finding C16-4 (sure)
- Must make: the landing hand-over and the real ask and landing states; 2.9.1, S05, 3.5.1.
- Earlier work: ledger/Assets/Scripts/Core/Arrangement.cs, ledger/Assets/Scripts/Core/TheLanding.cs, ue-probe/Source/LedgerProbe/Public/Arrangement.h, ledger/Assets/Scripts/Core/Waiting.cs, ue-probe/Source/LedgerProbe/Public/Waiting.h, the Ask and Landing golden rows in ue-probe/perception-golden/, and tools/lane/one-sim/BRIDGE.md.
- Holds: the real town decides the ask nights, the landing's open hours, the man's fixed lines (chosen by the arrangement's state), when the next night is due and when the ask ends; BRIDGE.md shows the bridge's answerAsk and weekAsk calls and the hold on custody hours.
- Named by the block? No. Reads line: "2.6.1 1.4.1 1.4.2 2.2.3; data/jobs/envelope_landing.json."
- Add: name TheLanding.cs and Arrangement.h with the bridge ask calls as the landing's rule owner.

Finding C16-5 (likely)
- Must make: 1.1.8 vaulting only the low walls and fences in S05's yard and lanes, and 4.3.4 homes, 3.5.1 carries, GD-03, G25, GV5.
- Earlier work: src/game/foot.js vaultStep (uses VAULTS and E.vault), src/game/way.js (VAULTS), data/map.json vault_places (six rows including vault_mickeys_fence, vault_ginnel_backs, vault_ginnel_bins, vault_ginnel_fence) and data/jobs/envelope_landing.json (named).
- Holds: foot.js already vaults set places while running, with a takeoff distance, a noise pulse and a recorded vault; data/map.json holds six vault places with foot and to points and heights. map.json's open_points warn that data/tools/build_map.py does not make climb_places, roof_ways, floodlights or shelters and a rebuild would drop them.
- Named by the block? No. Reads line: "2.6.1 1.4.1 1.4.2 2.2.3; data/jobs/envelope_landing.json."
- Add: name src/game/foot.js vaultStep and data/map.json vault_places as the vault system, limited to what the data marks.

Finding C16-6 (worth a look)
- Must make: the yard, locks, routes and hiding places 4.3.4, G14, GV5, and the landing readable at night.
- Earlier work: production/lane/blueprint/foundation/FOUNDATION.md B.4 (one sight and sound map, openings and light rows) and production/lane/LIGHT-WEATHER-VALUES-2026-11-17.md.
- Holds: B.4 holds the opening states and light rules; the light-weather values file holds the 1990 lamp and night figures.
- Named by the block? No.
- Add: name B.4 for the door and light rows if the builder needs the opening state model.

## C17 The debt book

Finding C17-1 (sure)
- Must make: the debt book reads as written; each debt an obligation between named people, changed only by a stated act or a party's condition; S03's debt lines; L4, WI-P09, 2.8.1, 2.8.2, RT-07, 3.5.2, 4.3.5, INV-18, G04, R14, verb:knock.
- Earlier work: src/game/book.js (315 lines: Sheila's walk-round at four things, the debt book page with five names and £156, Open rows with landmarks, frontedUp hard look and shove paying what the purse holds, struck-through debts, crowd gather) and src/game/pieces/jobs.js / src/game/jobsx.js for 3.5.2 collections.
- Holds: book.js is the live S03 debt book system with the five debtors (Darren £22, Wayne £30, Lee £15, Julie £9, Dennis £80), the rent £18 on Friday, the ledger line and struck-through old sums. Its debts are old-style flags in G.debts, not yet rows of data/obligations.json.
- Named by the block? No. Reads line: "FOUNDATION B.8; R10; data/jobs/, ledger-texts.json, obligations.json."
- Add: extend src/game/book.js and move its debt rows onto data/obligations.json; do not write a second debt book.

Finding C17-2 (sure)
- Must make: S03 whole (the debt book and Darren's £22, three ways with Darren); G04, R14, 2.8.1, 2.8.2.
- Earlier work: tools/lane/prototype/project/test/stories/S03.mjs (16 KB) and production/lane/ONE-SHOT-PROMPT.md section S03 (lines 105 to 119).
- Holds: the S03 driver checks Sheila's four lines at the things themselves, the debt book page and its £156 and £18 rent, Open listing each debt with person and landmark, Money in words, the M manners menu, the hard look answered within a second, shove paying what the purse holds, the remainder on the book and the struck-through sum; the story text gives the must-happen lines.
- Named by the block? No. Reads line: "FOUNDATION B.8; R10; data/jobs/, ledger-texts.json, obligations.json."
- Add: name S03.mjs and the S03 story section as the walk and checks to re-run.

Finding C17-3 (likely)
- Must make: the debt book as obligations; the ledger of obligations, G04, R14, FOUNDATION B.8.
- Earlier work: data/obligations.json (version 2026-12-07, rows with obligation_id, kind, parties, terms, due, on_fall, record, state, late) and production/lane/blueprint/data/obligations.json.
- Holds: the obligations record format and one row (ob_ron_watch_pledge, a pawn pledge debt). Its owed_rows note says the B.8 starting rows are not yet moved here: Mickey's debt book's five debts (£156; rooms.json c_mickeys_sheila_desk, jobs debt_darren and its four fellows) and the rent (a lease of £18 each Friday through Agar & Co), and that jobs and timetables repeat amounts instead of naming obligation ids.
- Named by the block? Yes by file name ("obligations.json" in Reads); the five-debt owed note is worth reading before starting.
- Add: say that the five debts and rent rows are owed into obligations.json here, replacing the repeated amounts in jobs and timetables.

Finding C17-4 (likely)
- Must make: debts changed only by a stated act or a condition; pressing and collecting; R14, 2.8.2.
- Earlier work: ledger/Assets/Scripts/Core/Debts.cs (190 lines).
- Holds: the C# Core Debts model: Debtor with Id, Name, Amount, Note, LastPaid, Collected, Forgiven, LastAskedDay; Collect(g, wallet, mill, now, purses) decides paid, part paid, begged, refused or nothing by loyalty and what the purse holds, once a day, and records that pressing tells the street. It is C# reference only and not in the C++ port list.
- Named by the block? No. Reads line: "FOUNDATION B.8; R10; data/jobs/, ledger-texts.json, obligations.json."
- Add: name ledger/Assets/Scripts/Core/Debts.cs for the debtor collection method and its pressing cost.

Finding C17-5 (sure)
- Must make: the economy figures behind the debt book and the wash; 2.8.1, RT-07, R14.
- Earlier work: production/lane/blueprint/economy/ECONOMY-PASS-2026-12.md, production/lane/blueprint/economy/pass-2026-12/economy_pass.py, money-figures.json and figures-table.md.
- Holds: economy pass 4b (30 Nov 2026) fixes the inherited debt book at £156, five names, and notes Wayne Harrison's £30 is in goods so £126 can come as money; it also lowers the wash limit to £10 a day plus 10% of drivers' fares and 25% of Frank's own. economy_pass.py holds DEBT_BOOK 126 and the four style runs; money-figures.json and figures-table.md are the figures behind it.
- Named by the block? No. Reads line: "FOUNDATION B.8; R10; data/jobs/, ledger-texts.json, obligations.json." (the block names ECONOMY-DESIGN-2026-11-26.md and PRICES-WAGES-1990.md in Builds, not this newer pass).
- Add: name ECONOMY-PASS-2026-12.md and money-figures.json; 4b is newer than ECONOMY-DESIGN's £156 cash figure for Wayne.

Finding C17-6 (worth a look, low)
- Must make: a debt heard and a debt read in the book are separate Ledger entries, each with its source, 2.8.2 / 6.2.2.
- Earlier work: production/lane/JULIE-DEBT-LEDGER-RULE-2026-11-18.md.
- Holds: a lane check on the prototype's rule that a heard debt can be noted before the book is read, the gap it found, and a Fable paste line separating a heard claim from the book entry.
- Named by the block? No. The blueprint supersedes where it differs.
- Add: one line to read it before fixing the Open and Day book wording of a debt.

## C18 Fronting up

Finding C18-1 (sure)
- Must make: S03 whole on its three branches twice, the shove and street manners, people near looking and one gathering and drifting back, GV1, 2.5.3, 1.4.7, 1.6.4.
- Earlier work: src/game/book.js frontedUp (hard look then shove; pays what the purse holds; the rest stays on the book; the first shove without the look steps back) and afterDeed / gatherStep (DEEDS shove, strike, threat; watchers within sight and metres set mind.look; one nearest between the radii comes a few steps nearer, stands, then drifts back to routine), with src/game/foot.js manners() for the M menu.
- Holds: exact live code for fronting up and for "people near a deed look, one gathers and drifts back (2.5.3)" as the block's Finish describes; S03.mjs checks a watcher turns, one gathers and drifts back, and the paid part and remaining sum.
- Named by the block? No. Reads line: "FOUNDATION B.2; 2.8.1 2.8.2 3.5.2; data/ties.json."
- Add: extend src/game/book.js frontedUp/afterDeed/gatherStep and src/game/foot.js manners(); do not write a second shove reaction.

Finding C18-2 (sure)
- Must make: S03 whole on its three branches twice; S03's debt lines; G08, GV1, 2.5.3.
- Earlier work: tools/lane/prototype/project/test/stories/S03.mjs and production/lane/ONE-SHOT-PROMPT.md section S03, with production/lane/build-plan/NEW-STORIES.md N03 (Lee's £15 three ways, which also needs G08 and the crowd's reaction).
- Holds: S03.mjs plays three ways with Darren and checks the manners menu, the response within a second, the shove payment, watcher head turn, the gathering man and the Open lines; N03 gives the broader first-evening job three ways with force, talk and cunning and the marks left on the street.
- Named by the block? No. Reads line: "FOUNDATION B.2; 2.8.1 2.8.2 3.5.2; data/ties.json."
- Add: name S03.mjs, the S03 story section and NEW-STORIES N03 as walks and checks.

Finding C18-3 (likely)
- Must make: how people answer what they see or hear; a shout or scuffle drawing a nearby person to look (GV1); G08, 2.5.3.
- Earlier work: ledger/Assets/Scripts/Core/Reaction.cs (Reaction.Decide: Ignore, Notice, Investigate, Alarm, Flee, Deliver, FetchTheLaw, Intervene by severity, nerve, dutiful, willingness, body, already alarmed; Severity, LoudnessOf, Confront and Lawful) and ledger/Assets/Scripts/Core/Suspecting.cs (DeedAccount).
- Holds: the C# Core's reaction ladder, where Investigate walks toward a noise and shouts become new sound events, and the deed account each person holds. The C++ port has no Reaction.h in ue-probe/Source.
- Named by the block? No. Reads line: "FOUNDATION B.2; 2.8.1 2.8.2 3.5.2; data/ties.json."
- Add: name Reaction.cs for the crowd's answer to a deed and a shout, beside src/game/book.js's gather code.

Finding C18-4 (likely)
- Must make: Mickey's book debts and pressing people; 2.8.1, 2.8.2, 3.5.2.
- Earlier work: ledger/Assets/Scripts/Core/Debts.cs (debtor traits, collect outcomes, pressing tells the street, LastAskedDay once a day).
- Holds: as in C17; pressing a debtor lowers what the street holds of Frank and is decided by loyalty and purse, matching S03's fronting up and its cost.
- Named by the block? No. Reads line: "FOUNDATION B.2; 2.8.1 2.8.2 3.5.2; data/ties.json."
- Add: name Debts.cs; check the three debtor outcomes against its Paid, PaidPart, Begged, Refused lines.

Finding C18-5 (worth a look, low)
- Must make: ties as data and who gathers or steps in; G08.
- Earlier work: production/lane/blueprint/data/tools/wave2/build_ties.py and check_wave2.py, data/crowd.json (spawn and events by hour band), and data/ties.json (named in Reads, 147 ties including the five debtors' rows).
- Holds: build_ties.py computed the 147 ties from routines (same place within talk range for 30 game minutes or more, at most three meetings); check_wave2 validates cross-file data; crowd.json holds the crowd's hour bands and 20 events.
- Named by the block? data/ties.json is named; the generator and crowd data are not.
- Add: name build_ties.py if ties are regenerated and crowd.json if the gathering uses the crowd events.

## C19 It comes back

Finding C19-1 (sure)
- Must make: news travels only where routines cross; a told version is weaker than the seen one; each person reads Frank from the deeds he holds; what Frank did comes back to his face; 2.2.1, 2.3.1, 2.4.1, 2.4.3, 2.4.4, 5.2.6, 6.1.3, G01, G02, G07, G26, R02, R06.
- Earlier work: src/gossip.js (tell, gossipTick, decay, comeback, markSaid, knowScore, nameLevel, callName, townLevel, loudness), src/seeing.js (witness, sense, eye, nightF), src/ledger.js (ledgerSeen, ledgerTalking, strike, closeEntry) and src/events.js (remember, newMind, feel).
- Holds: the live game's prototype town rules: one telling per 4 game minutes by affinity and chance, certainty multiplied by 0.8 per hop, heat fading, a comeback() path, and per-person reading and naming ladder; the Ledger records only what Frank himself believes, from what he saw and heard. ONE-SHOT-SIM-DIFFERENCES.md and DIFFERENCES.md say plainly this copy is the weaker prototype rule set, replaced by the Core for nine people only, so it is a fallback and a comparison, not the owner.
- Named by the block? No. Reads line: "FOUNDATION B.3, B.5; G12; data/people/, routines.json, label-table.json."
- Add: name these game files and say the real Core Gossip rules are the owner for the nine people and the target for the rest; reuse what the real town does not yet cover.

Finding C19-2 (likely)
- Must make: the memory store with seven slots, transmission, telling strength, per-person reading; 2.2.1, 2.3.1, 2.4.1, 2.4.3, 2.4.4, D04, G01, G02, G26.
- Earlier work: ledger/Assets/Scripts/Core/Gossip.cs (1,325 lines), DeedTalk.cs (237), Suspecting.cs (236), MemoryStore.cs (301), MemoryRetrieval.cs (71), TownRounds.cs (162); ue-probe/Source/LedgerProbe/Public/Gossip.h (1,325), GossipFuzz.h (448), Suspecting.h (274), MemoryStore.h (604), Telling.h (200), TownRounds.h (217); and the golden groups WTellBegin, WTellRetell, WTellWilling, WTellMisattribute, WTellDelivery, WTellRandom, DeedTalkSighting, DeedTalkEvidence, DeedTalkKeepQuiet, DeedTalkOwnedUp, DeedTalkClaim, SightingOnlooker, SightingFiles, TownRoundsHour, OriginRung, HopsWrap, OneTelling, SurestTold and GossipFuzz in ue-probe/perception-golden/.
- Holds: the real town's gossip mill: a round every 6 game minutes, talk only between tied people put in the same place that hour, certainty less sure per telling with a floor, hot and fade rules, deed talk and claim weighing, and the C# memory store. The C++ port matches the C# through the golden rows.
- Named by the block? The block names FOUNDATION B.3, B.5 and data/label-table.json; it names none of the Core gossip files or the golden rows.
- Add: name Gossip.h and MemoryStore.h with the golden rows as the rule source and test, and the bridge's knows() call as the way to read who holds what.

Finding C19-3 (sure)
- Must make: SM-04, it comes back to his face, within one game day and in the first 30 real minutes; 2.4.4, 6.1.3.
- Earlier work: production/lane/blueprint/hype/SIGNATURE-MOMENTS.md SM-04 ("It comes back to his face": within one game day a person he met says a seen deed to his face; in the first 30 minutes Darren at about minute 13; relies on deeds record, gossip and tying, transmission, manner and lines) and tools/lane/prototype/project/test/stories/S06.mjs.
- Holds: SM-04 gives the acceptance test and the systems it needs; S06.mjs plays the Tuesday morning walk, checks Darren says it to his face within a game day by the branch that was played, the printed chain of who saw and who told, the bodies (looks held, two heads together, a turned back), and the Ledger People page.
- Named by the block? No. Reads line: "FOUNDATION B.3, B.5; G12; data/people/, routines.json, label-table.json."
- Add: name SM-04 and S06.mjs as the acceptance check and driver; its printed chain is the evidence for "news travels only where routines cross".

Finding C19-4 (sure)
- Must make: N05? no; S06's coming-back lines and the real-vs-prototype gossip differences; 2.3.1, 2.4.1, 2.4.4.
- Earlier work: production/lane/ONE-SHOT-SIM-DIFFERENCES.md, tools/lane/one-sim/DIFFERENCES.md section 3 and tools/lane/one-sim/differences/measure.mjs (M1 to M4), tools/lane/one-sim/BRIDGE.md (town.knows() returns who, story, saw or told, tellings, rung, names, certainty, words).
- Holds: the differences document and measurement compare the prototype's gossip, routine and certainty rules with the real Core side by side, including the table of how a story travels and measured reach; the bridge exposes the Ledger's facts as the town holds them.
- Named by the block? No. Reads line: "FOUNDATION B.3, B.5; G12; data/people/, routines.json, label-table.json."
- Add: name production/lane/ONE-SHOT-SIM-DIFFERENCES.md and tools/lane/one-sim/DIFFERENCES.md and measure.mjs as the measured comparison; do not rebuild numbers that are already measured.

Finding C19-5 (likely)
- Must make: who meets whom from routines, ties and talk; G08, 2.4.1, data/ties.json.
- Earlier work: production/lane/blueprint/data/tools/wave2/build_ties.py (builds data/ties.json from routines: same place, both there or within 20 m, 30 game minutes or more, at most three meetings; lists never_meet and dropped_never_meet), production/lane/blueprint/data/tools/wave2/check_wave2.py, and tools/lane/prototype/published/results/gossip_before.json, gossip_after.json, arrivals.json and nights.json.
- Holds: build_ties.py is the one generator of the ties rows C19 reads; the published results are measured prototype runs before and after the real town swap (sightings, heard-only, stories passed on, furthest tellings, pairs who met; nights and arrivals checks).
- Named by the block? data/ties.json and routines.json are not in C19's Reads (it names routines.json only; the ties file and its generator are not named). Reads line: "FOUNDATION B.3, B.5; G12; data/people/, routines.json, label-table.json."
- Add: name build_ties.py and tools/lane/prototype/published/results/ as the tie source and the measured baseline.

Finding C19-6 (likely)
- Must make: transmission and fading as designed; 2.4.1, R02, G01.
- Earlier work: production/research/rumour-propagation/SUMMARY.md and DELIVERY.md, game-design/rumour-reach-2026-09-23.md and game-design/rumour-reach-quay-2026-09-23.md.
- Holds: research comparing natural rumour studies with the gossip code, finding that decay on every telling and missing corroboration disagree with the informing rules, and that real rumours die of boredom rather than weakness; the rumour reach studies measure reach within 30 minutes of play and its friction with routines and certainty.
- Named by the block? No. Read as design evidence; the blueprint and FOUNDATION B.3 and B.5 remain the authority.
- Add: one line pointing to the research as the reason for the transmission and fade shape, and to the reach study for SM-04's 30-minute bar.

Finding C19-7 (worth a look, low)
- Must make: G02 overheard talk and talk of deeds (5.2.6 body language of knowing, 6.1.3 belief line).
- Earlier work: data/line-situations.json (124 situations, story_states and paths), data/lines/shared-street.json and data/lines/shared-street-2.json (situations talk_of_deeds, know.comment, know.confront, greeting by regard and time).
- Holds: the fixed line table has situations and conditions for talk of deeds and knowing, and shared street lines carry verbatim belief and knowing lines with rung and regard conditions.
- Named by the block? No. G12 is named, lines are not.
- Add: name the line situations talk_of_deeds and know.* as the text side of 6.1.3.

## C20 The count and the wash

Finding C20-1 (sure)
- Must make: N01's four branches and S06 whole twice; the count under one real minute; tin and book move by the sum Sheila spoke; Money page in three lines; SM-04 on 9 of 10 seeds; S06, N01, 2.7.3, RT-17, SM-04, verb:enter, 2.11.4, 6.2.7.
- Earlier work: src/game/count.js (80 lines), src/game/pieces/money.js (washCap, words, weekCosts), src/money.js (wash, washCap, flow), src/game/econ.js (washRoom, flows ledger), with src/game/outfit.js and src/game/carry.js.
- Holds: count.js is the live count with Sheila: once a day, dialog with tin, cap and options, the warning line "That's more than the book will stand, love. You sure?", put() moving the tin and book by the same sum with a flow, and the Ledger line; the money pieces hold washCap(£10 + share of fares + fronts) and money in words, and econ.js balances pocket and tin by flows. The old count uses the prototype's options and the old share in data; the 4b rule changes the share and the push/hold/absent branches.
- Named by the block? No. Reads line: "6.2.4 2.7.1 2.7.2 2.7.7 R10."
- Add: extend src/game/count.js, src/game/outfit.js and src/game/carry.js; never write a second count scene.

Finding C20-2 (sure)
- Must make: N01's four branches (taken, pushed, held back, never comes), the Money page in three lines, the second count standing arrangement; N01, S06, 2.7.3, RT-17, 2.11.4, 6.2.7.
- Earlier work: production/lane/build-plan/NEW-STORIES.md N01 (lines 30 to 55), production/lane/ONE-SHOT-PROMPT.md section S06 (lines 151 to ?) and tools/lane/prototype/project/test/stories/S06.mjs.
- Holds: N01 gives the four branches, the must-happen lines (under one real minute, Sheila speaks the safe sum, a push warns once, held back names what stays dirty, never comes washes the safe amount, Money page three lines, second count "Same as last time?" under 10 seconds) and the design gaps (what a push costs, safe sum when absent). S06.mjs plays the Tuesday count and checks the dialog, warning, sums, flows, Money words and once-a-day rule, using the old 80% figure and Tom.
- Named by the block? No. Reads line: "6.2.4 2.7.1 2.7.2 2.7.7 R10."
- Add: name NEW-STORIES N01, the S06 story section and S06.mjs as the walk and checks, and mark its old 80% check as changed by 4b.

Finding C20-3 (sure)
- Must make: 2.7.3 the wash, its limit, safe amount, heat, fronts and the pushed and absent branches; RT-17, R10.
- Earlier work: production/lane/blueprint/economy/ECONOMY-PASS-2026-12.md, production/lane/blueprint/economy/pass-2026-12/economy_pass.py, money-figures.json and figures-table.md, and the 2.7.3 blueprint part's economy pass 4b line.
- Holds: economy pass 4b (30 Nov 2026) lowers the limit to £10 a day plus 10% of the drivers' fares and 25% of Frank's own since the last count, plus each front's column times share (launderette 40%, caff and tea room 25%, chip shop 20%, fishmonger, ironmonger and pawn 10%, grocer and newsagent 8%); heat three quarters, Pauline half the limit, Customs over-limit row 15% plus the same again. It replaces the 40% and 80% of NUMBERS-RUN M4 in the block's Finish line. economy_pass.py models the count and the styles; money-figures.json holds the figures.
- Named by the block? No. The C20 block does not name ECONOMY-PASS-2026-12 at all, and its Finish quotes "£10 a day plus 40% of drivers' fares and 80% of Frank's own". (C16's Finish does cite ECONOMY-PASS-2026-12 4b for the empty envelope, so that change is named there.)
- Add: name ECONOMY-PASS-2026-12.md and money-figures.json in Reads, and correct the Finish line to 10% and 25% (the part 2.7.3 already carries the 4b line).

Finding C20-4 (sure)
- Must make: SM-04 on at least 9 of 10 seeds, with something coming back in the first 30 real minutes in every seed; S06 whole; N05 branch 4 (the wash pushed).
- Earlier work: production/lane/blueprint/hype/SIGNATURE-MOMENTS.md SM-04, production/lane/build-plan/NEW-STORIES.md N05 (branch 4, lines 115 to 130), tools/lane/one-sim/differences/measure.mjs (M3 story reach) and tools/lane/prototype/published/results/gossip_before.json and gossip_after.json.
- Holds: SM-04 gives the acceptance (Darren at about minute 13; within one game day; first 30 minutes of a new game); N05 branch 4 says a push refused or put through over the line opens a front named by Sheila; measure.mjs and the published results give the measured gossip reach before and after the real town swap.
- Named by the block? No. Reads line: "6.2.4 2.7.1 2.7.2 2.7.7 R10."
- Add: name SIGNATURE-MOMENTS.md SM-04, NEW-STORIES N05 and the published gossip results.

Finding C20-5 (likely)
- Must make: the Money page says it in three lines in words, and Open names sums; 6.2.4, RT-17, 2.7.7.
- Earlier work: src/ledger.js moneyNow() (pocket, tin, fares, washed, books off, owed, rent rows in words) and src/ledger_screen.js (Money part renders moneyNow rows), with src/game/ledgerx.js readingHTML and src/game/econ.js inWords().
- Holds: the live Ledger already renders Money and readings from flows in words; moneyNow lists each pot and what is owed as separate rows. The three-line Money page rule is newer (decision 5): clean in the book, dirty in the tin, what Sheila can put through this week, with pocket and debts following. econ.js inWords() already holds words for rent, pocket, tin and hide.
- Named by the block? No. Reads line: "6.2.4 2.7.1 2.7.2 2.7.7 R10." (6.2.4 is the Money page standard; the code is not named.)
- Add: extend src/ledger.js moneyNow and src/game/econ.js inWords so the three lines sit first; keep pocket and debts after them.

Finding C20-6 (likely)
- Must make: 2.11.4 crew pay and the cut (simple version), 2.11.4 built here; 6.2.7 arrangements; verb:enter.
- Earlier work: src/game/crew.js (the cut, pay from the tin, loyalty and short pay; parts 2.11.1 to 2.11.4) with src/game/pieces/crew.js, and src/player.js enterRoom / enterMapRoom for entering buildings.
- Holds: crew.js already holds the cut and pay logic at the full game level, which the stage 1 simple version can take; player.js holds the door and room-entry code that verb:enter reads.
- Named by the block? No. Reads line: "6.2.4 2.7.1 2.7.2 2.7.7 R10."
- Add: name src/game/crew.js for the simple cut and src/player.js enterRoom for verb:enter.

---

## Nothing found

None of the twelve steps had no findings. Within steps, the pieces with no separate earlier work found are: C9 INV-29 sound files (records exist in data/sounds.json, but the cloud-week sound files are not in git), C11 fire G18 (stage 2 or 3, nothing earlier), C12 R15 clash check (no existing clash checker over routines against job windows was found; data/tools/validate_data.py and check_wave2.py check schemas, places and line conditions, not R15 clashes), and C20 6.2.7 arrangements (no earlier arrangement code found beyond the count's own "same as last time" text in decision 5).

## Not checked or limited

- The oneshot-* branches named in earlier notes and STAGES.csv (oneshot-jobs, oneshot-spine, oneshot-law, oneshot-foot, oneshot-rise, oneshot-life, oneshot-cars) no longer exist on origin; their pieces cannot be reused. The story drivers and game systems that survived are in the repository paths above.
- Published pages could not be opened; nothing here rests on a page's contents.
- Large data files were read by structure and samples, not line by line: data/map.json, data/sounds.json, data/light-weather.json, data/police.json, data/line-situations.json, data/tune.json.
- The story drivers S02 to S06 and the prototype tests are old-built checks (45-second hour, the name Tom, old figures such as the £15 cut and 80% wash). They are evidence of paths and checks to re-walk under the 120-second clock and the amended rulings, not value sets to keep.
