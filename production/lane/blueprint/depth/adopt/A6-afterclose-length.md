# A6: after the close the rules run on (2b.9), story length (2b.15), and the keeper edits on RT2-21 and 7.16

Helper A6, 30 Nov 2026. Branch lane-2026-11, nothing committed.

## 1. Re-check

Opened at source:
- BLUEPRINT-07: 7.13, FIT-F15, CLK-01, CLK-06, CLK-07, 7.15, RT2-21, 7.16, 7.17. BLUEPRINT-02: 2.6.5, RT2-07 (the fail-safe is the only climb on time), RT2-05, WI-P02, 2.12.2, 2.17, RT2-09, the paragraph on the two rivals' weekly pressure after the sit-down. BLUEPRINT-03: 3.1.2, 3.2.7 (calls), 3.5.5, RT2-04, 3.7. BLUEPRINT-04: 4.3.3's pastimes line and the shop hours line (the chandler on the quay road). BLUEPRINT-12: G07, G11, G22, G26 to G31. BLUEPRINT.md's clock and story lines (about 20 hours; seven weeks of full clock about 39 hours). FOUNDATION A.1 (laws 1, 4, 5, 7). RULES-R01-R23 (R05, R14, R19). STAGES.csv rows 7.15, RT2-21, 7.16, CLK-06, 7.13, FIT-F15.
- RULINGS and canon fresh from wip (fetched 30 Nov, after the 14:41 write): 24 Nov (about 7 game weeks, empty hours skipped, real hours measured first, the main story about 20 hours; pastimes: boxing club, snooker hall with no money, quay fishing, allotment pigeon loft with no betting); 23 Sep floor (after the ending); canon's three rival organisations. Nothing on wip changes these items.
- JAFAR-DECISIONS 15 (the first hour's timing) and 16 (depth follows play).
- CONTRADICTIONS 4c (binding wording for RT2-21) and X-10 (no new town-wide events).
- CHECK2-DEPTH: the after-the-close merge (rules 1 to 5), the A G2 and B D7 verdict rows, the A G10 row. Run A G2 and G10 and run B D7 and D9 in full. CHECK2-DRAFTS EV6, EV7, NP02 and NF09.
- STEP1-CHECK2-REVIEW: must-fix 1 (rung freeze stays), should-fix 3 (strike D9's stake line), row 118 (no fourth power; business newcomers kept).
- STEP2-SOURCES Q5 (SI 1990/1359 confirmed, read 30 Nov) and Q6 A2 (Estates Gazette: from 3 December 1990, copies £6 each, at least 9 million unregistered; confirmed with correction) and B10 to B12 (run B D9's snooker, pigeon and sea-angling sources UNREACHED).
- CHECK3-MONEY: M-02 (T1 and T2 vacuous; T1s and T2s defined, pass on the re-run's figures, fail at ten times car takings), M-03 (T3 not computed by the model), M-07 (code resets Ellis at week 12: wrong), M-23 (street collection £150 and guard £160 priced in no file).
- Crew and rivals v2 R2.1 to R2.3; economy v2 E2.5 and E8.2 (closures and the newcomer rule run at all times).
- data/places.json: snooker hall, pigeon loft, allotments, chandlery entries and the chosen hours note.
- STORY-ENGINE-PASS D4 (adopts paper chaos F01 as widened); paper chaos G04, P14, F01; BLIND-CHAOS BP02, BP04, BF01.

Confirmed: every input as the task states it. SI 1990/1359 is confirmed at source by STEP2 (the land register opens to inspection on 3 December 1990, the day after CLK-06's calendar ends).

Changed from the accepted design, and why:
1. Merge rule 1's drop of the rung freeze is reversed (must-fix 1; CONTRADICTIONS 4c; STORY-ENGINE-PASS D4; 7.15 ruled "rivals stay where they were"). Kept from rule 1: Ellis's stage is no longer frozen; Act II's fail-safe does not run (it is RT2-07's only climb on time, so this follows from the freeze, no special case).
2. A reading I had to settle: the freeze means no rival climbs after the close (RT2-21's own words were "climb no more"). A firm beaten by Frank's deeds after the close still falls under crew v2 R2.2 (to noticed under its generic holder) because that is an existing rule reading a deed, and with no climbing it stays there. If he means the rungs never move at all, R2.2's fall would be held too; flagged below.
3. Run B D7's newcomer to an open patch (a named outsider) is dropped: canon has three rival organisations, so a vacant chair goes to the lieutenant, the beaten firm's generic holder, another of the three, or Frank. E2.5's business newcomers stay (not crime powers).
4. Run A G2's list of people with prices drops Ellis's retainer figure (the bought Ellis is 2.6.8 and CS-27's, must-fix 6, another item's) and the two unsourced prices the re-run used (M-23). No figure is set here; prices are queue 4b's.
5. Run A's three test figures are kept as first values, with CHECK3-MONEY's sharpened T1s and T2s as the forms to run (cited, not invented) and T3 computed from routes (M-03).
6. NF09 is replaced, not narrowed: her case runs by 2.6.5, CS-27 and EV7.2 after the close as before it; her stage never falls because the story ended (M-07).
7. 2b.15: run A G10 adopted as written, with the first hour's timing from his decision 15.
8. 7.16: run B D9 taken as content, its stake line struck (should-fix 3), its unverified season and catch-rate facts left out (STEP2 B11, B12 unreached: an unreached source is never evidence). Hours come from places.json's chosen hours, not D9's judgement. The rod is added to the chandlery's list in places.json (the only list of the chandler's that exists; 7.16 has none).

Dedupe: R05 (a record is a holder) carries the open register; R14 and R19 are cited, not absorbed. No candidate rule is absorbed whole.

## 2. Edits

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
- How it works: After the ending the clock runs on from the ending's day. Side stories stay open; fares, happenings, rent and the dial run as before; fronts and rounds keep paying if the business survived; rivals stay on their rungs and climb no more; Ellis's stage holds; no new main beats. In Burn Both Frank keeps car two and the office.
<<<NEW>>>
- How it works: After the ending the clock runs on. Rivals stay on their rungs and no new main beats fire, but the town keeps learning (G27): each rival keeps its weekly pressure, owners re-test the fold rule each fortnight (EC-04, 2.17, E8.2), and Ellis's case still moves on deeds told to her. Side stories stay open; fares, happenings, rent and the dial run as before; fronts and rounds keep paying if the business survived. In Burn Both Frank keeps car two and the office.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
- Status: decided. Coverage row: RT2-21. Conflicts settled: C-163, C-307.
<<<NEW>>>
- Status: decided. Coverage row: RT2-21. Conflicts settled: C-163, C-307.
- Depth audit (30 Nov, 2b.9): after the close the rules run on. Law 7 (the story reads the world), with laws 4, 5 and 1. Rules: G22, G27, G31; R05 (the register is a record); cites R14, R19. Carries CHECK2-DEPTH's after-the-close merge (run A G2 with run B D7) under CONTRADICTIONS 4c, part 1's EV6, and replaces NF09. Stage 3.
  1. Only the story stops: no new main beats (7.15), and Act II's fail-safe (3.1.2), the only climb on time (RT2-07), does not run, so no rival climbs after the close. Everything else runs by its own rule: weekly pressure, the fold rule's fortnightly re-test and E8.2's closures, E2.5's newcomer to an empty trade or premises (which runs at all times), G27's learners, and Ellis's case under 2.6.5 and CS-27 (a deed reported or told to her; seen spending past the books once three of his day world hold it, EV7.2). Her stage never falls because the story ended. A sit-down after the close is an ordinary sit-down with its three answers (3.5.5) and ends no act. No ending is undone: the close was read from the save (RT2-04) and stays told. This replaces part 1's NF09.
  2. A chair that falls vacant after the close is filled by the rules that fill it in the story: a fallen head by his lieutenant at the same rung (RT2-05, crew v2 R2.1); a beaten firm (crew v2 R2.2) falls to noticed under the role's generic holder (WI-P02) and, with no climbing after the close, stays there; its unheld posts and rackets go to the first side to put a man on them (crew v2 R2.3, RT2-09), another of the three rivals or Frank. Never an outsider who would be a fourth crime power (canon: three rival organisations). A newcomer by E2.5 is a business, not a crime power.
  3. Every holding brings its wants (run A G2.2 with EV6), each a person, place or thing in the world, never a menu: it pays by its own rule (EV6.1); it is a target for rival pressure, its man and any nominee are knowers, and it has its weekly line on Open (EV6.2); it brings matters (EV6.3). More fronts let more be washed and every paper buy needs clean money (EV3; the paper gate, 2b.3), so wealth makes its own uses; standing bought in the open (a better car, a good coat, a collection, flowers, a family's debt paid) is seen and told (EV7) and moves readings by deeds (G26). Each want's price comes from data (queue 4b); none is set here.
  4. From 3 December 1990 anyone may pay to search the land register (SI 1990/1359, https://www.legislation.gov.uk/uksi/1990/1359/made, read 30 Nov 2026; copies £6 each, Estates Gazette; depth/STEP2-SOURCES.md Q5 and A2). From the day after the calendar ends (CLK-06) the register is a record anyone with a reason may read for the fee, by his own rules and never as a town-wide event (X-10): a registered building in Frank's own name becomes learnable (Ellis on a case, the paper after a tip, a rival's office); one held by a nominee shows the nominee (2b.3). Some buildings are unregistered (at least 9 million properties were, Estates Gazette) and show nothing. Data: on each building plot, registered or not and the registered owner's name.
  5. Gap D4-15 (no sink for late money, nothing after the ending) is answered by 3 and 4 here and by 2b.3's purchases; its prices are queue 4b's figures.
  Tests (every figure a first value to run, none sourced): (a) the pass above, 14 game days after each of the five endings without a fault, now with every rival's ladder held (checked daily: no climb), its weekly pressure firing, owners' fortnightly re-test running, and in each run Ellis's case moving on a deed told to her. (b) Run A G2's three figures for the money re-run, in the forms CHECK3-MONEY M-02 and M-03 give: a want the player can see above a week's clean income in every week to 26, run as T1s (in every week 8 to 26 each style has an unbought want costing more than four weeks of its clean income whose deposit, a quarter for a loan want, it could reach in 26 weeks of clean income); no idle hoard over four weeks of income without an offer, run as T2s (for the richest style, idle money over four weeks of its income always has an offered want whose deposit lies between one week's income and the idle sum; a test of offers, not a cap; a hoarder who refuses by choice does not fail it); no route over twice the middle route an hour (7.17), computed from the run's routes, not a constant table. T1s and T2s pass on the re-run's figures and fail at ten times the car takings (M-02), so they can fail. The re-run never resets Ellis's stage (M-07) and prices no want that data does not price (M-23). (c) After each ending a chair is made vacant: it goes to the lieutenant, the generic holder, another rival or Frank, never a fourth power. The money runs go to week 26, well past the 14 days (paper chaos F01 as widened, P14).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G22, G31.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G22, G31.
- Depth audit (30 Nov, 2b.9): after the close the rules run on (RT2-21): rivals hold their rungs and no main beat fires, while weekly pressure, the fold rule, Ellis's case on told deeds, every holding's wants and, from 3 December 1990, the open land register run on. Law 7. Rules: G22, G27, G31. Stage 3.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
its replacement is not written (gap); a longer calendar is still never the fix.
<<<NEW>>>
its replacement is below (depth audit, 2b.15); a longer calendar is still never the fix.
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G28, G30.
<<<NEW>>>
- Rules (question passes, 25 Nov; BLUEPRINT-12): G28, G30.
- Depth audit (30 Nov, 2b.15): story length is a simple fact (run A G10; his decision 16). Law 7, with law 5. Rules: G28, G29. Stage 1 (the calendar), measured at stage 3. Nothing adjusts at run time: the calendar, the beats and the clock are the same for every player, and real hours vary only with how much he sleeps and waits. A shorter calendar for a fast player or extra beats for a slow one would be the story pushing the world. The first hour keeps the story lane's timing (his decision 15: Ron's ask about real minute 28 to 31, the landing after ten, the debt book on Tuesday morning), measured, never stretched or squeezed. The about 20 hours for the main story (his ruling of 24 Nov; BLUEPRINT.md) is the median of the measured playthroughs, reported with its range: three bot playthroughs for each pure style (G29). If the median misses, the fix is content density (7.12, 3.7) and what waiting offers, written before release, never the clock, the calendar or a beat. Test: a bot that sleeps at every chance and a bot that never skips both finish, and every ending each style allows stays reachable (G29).
<<<END>>>

<<<EDIT production/lane/blueprint/BLUEPRINT-07-shape.md>>>
<<<OLD>>>
The snooker hall, quay fishing and pigeon loft have no place, hours or design yet (gap).
<<<NEW>>>
The other three are placed by map.json (4.3.3): the snooker hall upstairs on the quay by the landing, three fishing spots along the quay and basin, and the pigeon loft at the back of the allotments on Chapel Lane; their hours are chosen in places.json (snooker hall Monday to Saturday 11:00 to 22:30; loft and allotments 07:00 to 19:00; fishing spots 05:00 to 23:00). None is a minigame (his decision 16): they are calls and a stance, content by run B D9 (depth audit 30 Nov; law 3; Rules: G07, G11; stage 3). Snooker is a call (3.2.7): Frank and a companion play while they talk, under 2 real minutes, no money and no stake, never a score owed or a bet spoken of; the men there can be recruited as the club's are (2.11.1) and watch like anyone. The loft is a call place: its keeper is there mornings feeding and cleaning; no racing and no betting. Fishing is a stance Frank enters and leaves at a spot, with a rod bought at the ship's chandler: at a spot after dark an angler is ordinary and read by place and role before the face (G11); now and then he lands a fish, a thing he can give (G07).
<<<END>>>

<<<EDIT production/lane/blueprint/data/places.json>>>
<<<OLD>>>
    "buy rope and lamps",
<<<NEW>>>
    "buy rope and lamps",
    "buy a fishing rod",
<<<END>>>

## 3. Changelog, status and chaos fixes

- 2026-11-30 depth audit 2b.9: RT2-21 takes CONTRADICTIONS 4c's wording (rivals hold their rungs, no new main beats; weekly pressure, the fold rule's re-tests and Ellis's case on told deeds run on); a depth line adds who fills a vacant chair (never a fourth power), every holding's wants, the open land register from 3 December 1990, and the tests (14 days after each ending with ladders held and Ellis running; T1s, T2s and the routes test to week 26); 7.15 points to it; NF09 replaced; D4-15 answered with 2b.3 (source: CONTRADICTIONS 4c; CHECK2-DEPTH after-the-close merge; STEP1-CHECK2-REVIEW must-fix 1; SI 1990/1359 via STEP2-SOURCES Q5; CHECK2-DRAFTS EV6; CHECK3-MONEY M-02, M-03, M-07, M-23; crew v2 R2).
- 2026-11-30 depth audit 2b.15: CLK-06's missing replacement written: nothing adjusts at run time, the about 20 hours is the measured median with its range, a miss is fixed by content density, never the clock; first hour on his decision 15's timing (source: run A G10; CHECK2-DEPTH; his decisions 15 and 16; RULINGS 24 Nov; BLUEPRINT.md).
- 2026-11-30 keeper (2b.15 job): 7.16's stale "no place, hours or design yet (gap)" replaced: placed by 4.3.3, hours from places.json, calls and a stance, no minigame, no stake or bet spoken of; the rod added to the chandlery's list in places.json (source: run B D9 with should-fix 3; 4.3.3; places.json).

Status changes: none. RT2-21 stays decided (its freeze is now the lane's settled wording); 7.15, CLK-06 and 7.16 stay ruled.

Paper chaos and blind chaos:
- F01 (as widened in PART-7 for P14): adopted. The town keeps learning after the close; the 14-day fault pass stays (4c) and the money tests run to week 26, which carries the "beyond 14 days" widening.
- Group 5 (the town never stops learning): adopted as far as it touches the close (learners and adaptation run after it); its other parts belong to other items.
- G04 and P14 are regression schemes for this edit: replayed on the new text, steps 3 and 6 (G04) and 2 and 5 (P14) read H.
- BF01: its newcomer line agrees (E2.5's newcomer takes a closed trade's place, a business, not a crime power); its pricing is 2b.3's, not adopted here.
- BP02 (newcomer as a front after the ending) still passes; BP04 (buying the other firm later) fails on price and E-2, which is 2b.3's and 4b's, not this item's.
- No other F or BF fix touches these items.

Not settled here:
- Whether "rivals stay on their rungs" also holds a beaten firm's fall under crew v2 R2.2. I read the freeze as "no climbing" (RT2-21's old words), so the fall applies and then holds. If he means no ladder moves at all, change rule 2's beaten-firm clause.
- Whether his decision 4 is meant to lift rival ladders after the end: the review says ask him only if so; nothing here asks.
- The places.json edit is a data file: it needs tools/validate_data.py run after it is applied.
