# Build plan: the fresh reviewer's check

30 November 2026. A fresh reviewer who wrote none of it read BUILD-PLAN.md and STAGES.csv against the blueprint chapters, COMBAT-SYSTEM.md, SIGNATURE-MOMENTS.md, ONE-SHOT-PROMPT.md, NEW-STORIES.md, ONE-SHOT-LOG.md, DESIGN-QUEUE.md and the wip branch's RULINGS.md and canon.md. Twenty rows drawn with random.seed(30112026) over all 790; 14 of them are blueprint parts or rules, so no top-up was needed.

## The top

Agree on the stage: 16 of 20. The reuse line is wrong or names the wrong system in 11 of 20, so it cannot be trusted as filled.

Must fix before the stage 1 prompt is written:
1. Stage 1's story order breaks his ruling of 29 Nov 10:33. The plan (section 2) and NEW-STORIES (N06) put the debt book on Tuesday morning after the carry, but the stage 1 table still plays S03 (the debt book, from S02) before S04 (Ron's ask, from S03). Re-order to S01, S02, S04, N05, S05, S03, N01, N02, S06 and onward, rewrite the Start lines of S03 and S04, and say which stage 1 story now gives "a choice and a deed within 20 minutes" (S03's choice at 5:30 no longer can).
2. S13's third run starts from the end of S29's body branch, a stage 3 save, inside stage 2. Move that run (the sunk body) to stage 3 beside S29, and settle CS-16 (blueprint row says 3, combat row says 2) at 3.
3. Seven Proves entries of stage 1 and 2 stories point at parts the CSV places later, against the plan's own rule: N04 proves CS-33, 1.6.2 and WI-P05 (placed 2); N03 proves R04 (2); N05 proves WI-P03 (2); N06 and N15 prove G29 (3). Bring each to the earliest story's stage (light shape there).
4. Two signature moments cannot pass where they are placed. SM-01 (stage 1) needs a played counter lift and the coat slot shed (1.6.13, WI-P05 and GV-02, all placed 2); the CSV's "a counter lift can be set for the test" breaks "played, never set". SM-09 (stage 2) needs a save at rung 3, which first exists at S27 and S28 in stage 3. Either bring the lift and the coat slot into stage 1 light (recommended: WI-P12 already says no input is refused in the first hour, and stage 1's chaos players will try it) or move SM-01 to stage 2; move SM-09 to stage 3.
5. The finish lines are not yet fixed or automatic: the experience measures' thresholds come from queue item 5, not yet done; the blind questions and the fresh reviewer have no pass mark; "check and fix" has no limit before "stops and comes to you". Fix every threshold as a number when queue item 14 is written, and state the rule (for example two fix rounds or a set number of hours, then no-go).
6. No stage re-plays the earlier stages' stories. Stage 2 changes the code the stage 1 saves were made on (the log: "a save is the game's own and belongs to its build"), so stages 2 and 3 must re-run every earlier story twice in their finish line, and their hours must carry it.
7. The hours are below the only measured pace (section 2 below). Re-state them with 75 minutes a story as the floor, not the top.
8. The top says the rulings of 24 and 25 Nov are not written in RULINGS.md or canon.md on the PC's branch, and section 12 says canon on wip still says Tom. The wip branch (30 Nov 04:24) already has Frank Nowak in canon.md (with the 24 Nov rename) and in RULINGS.md, and advisors 383, 384 and 395. Only the lane branch still says Tom. Correct the claim and narrow queue item 13 to what is really missing (hospital days, the pad ruling, the 29 Nov rulings were not found on wip).

## 1. The twenty rows

| # | Row | CSV stage | Verdict | Why |
|---|---|---|---|---|
| 1 | INV-02 Firm's people (Pauline, Kevin, Terry) | 1 | Agree | First met in S01 ("Pauline at the radio has a fare and no car"), so the reason's S02 is one story late. Reuse (talk.js, lines) is half right; cast.js and the people data are the start. |
| 2 | CS-25 Fight difficulty, assists and accessibility | 1 | Agree | Subtitles with speaker names bite in S01, the first fight is S08 and the clumsy bot plays stage 1. The assists' own proof is S18 and auto-resolve needs combat_sim's port (stage 2 plumbing): say so. The combat-part row for CS-25 says stage 2: one of the two must go. Reuse right. |
| 3 | 2.17 Fronts and rackets held | 3 | Agree | S26 proves it; rung 3 needs a first front and round. Reuse wrong: names map.json and way_places; the start is the prototype's game/firm.js, oneshot-rise and the economy pass. |
| 4 | 6.2.1 People (the Ledger page) | 1 | Agree | S06 proves it. Reuse wrong: "new, none found", yet the prototype's ledger_screen.js already has People with "Said to his face. Sure." and "thinks so", passing in S06. |
| 5 | G21 Places beyond the map, by letters and addresses | 2 | Agree | First story need is S20's fare to the west road (4.1.4) and S23's letter. The reason's "S01 letter" is not in S01's lines. Reuse wrong: on-foot camera pieces; the start is the cab and soft edge plus the Ledger's letters. |
| 6 | 1.6.13 Lifting from a pocket | 2 | Disagree: 1 (light) | S14 is the first story, but SM-01 (stage 1 finish line) needs a counter lift, WI-P12 (stage 1) refuses no input in the first hour, and stage 1's chaos players will shoplift. Build the lift light in stage 1 or move SM-01. Reuse wrong: money.js; the CSV itself names oneshot-jobs crime_rules (lifts) for R10. |
| 7 | CS-29 Smaller fight rules | 1 | Agree | The cross and hook as the heavy blow, taunts and wrong places bite by S05 and S08; cameras, medics, hidden bodies and truces bite later (the reason says so). Reuse wrong: talk.js and the claim check; the start is combat_sim.py, fight.js and fightx. |
| 8 | TP-03.5 Data: scenes and happenings | 1 | Agree | S01's staged hour and S09's happenings. Reuse right; add data/happenings.json and note the scenes file is missing (DATA-AND-REUSE). |
| 9 | TP-R Ruling to revisit: late live reply | 2 | Agree | It follows TP-10.1. But it is settled: his ruling of 24 Nov (R10) is cited in BLUEPRINT-05 and -08. Mark it ruled, with no build of its own. |
| 10 | GV-02 Shedding what a witness holds, slot by slot | 2 | Disagree: 1 (coat slot and the Ledger guess) | 6.2.1 (stage 1) already shows Frank's guess slot by slot, which is GV-02's, and SM-01 (stage 1) is the grey coat giving only a doubt. The car, face and companion slots can wait for S17, S18 and S26. Reuse plausible. |
| 11 | data/routines.json | 1 | Agree | S06's chain and S09's day need the routines. |
| 12 | 4.5.2 Parked cars | 1 | Disagree: Unreal track, not a browser stage | The part is the studio's Blender hatchback under the P9 gate, status "outside", judged in Unreal. The browser's need is S02's parked car against the door (4.5.1, S02, not S01). Reuse wrong: the driving study's car is not the art pipeline. |
| 13 | RT-19 Content supply at night, Acts II and III | 3 | Agree | Its test is an Act II and an Act III night. The night supply itself is first needed in S09 and S41 (stage 1), carried by 7.12 and RT-18. Reuse wrong: map.json; the start is the 63 happenings, 32 side stories and the prototype's scenes and events. |
| 14 | 1.1.2 On-foot camera follow | 1 | Agree | S01 proves it. Reuse right. |
| 15 | S16 Fists, the ladder and the street as a weapon | 2 | Agree | Starts from S09 day and S12's night save, both earlier. Reuse thin: name combat_sim.py, fight.js and oneshot-foot. |
| 16 | 9.13.2 Data formats | 1 | Agree | Before S01. Reuse wrong: talk.js; the start is blueprint/data/schemas.json and tools/validate_data.py. |
| 17 | 3.1.4 The endings | 3 | Agree | S34 to S36. Reuse wrong: on-foot camera; the start is the prototype's game/endings.js and oneshot-spine. |
| 18 | GV1 Hearing a shout or scuffle and going to find it | 2 | Disagree: 1 (light) | S03 ("after the shove near people look, one gathers and drifts back") and S08 (people stop to watch at about 3 m; a man 30 m off says "a scuffle") are this rule in stage 1. Reuse plausible. |
| 19 | 7.6 Tension and retellable moments | 1 | Agree | S09 proves it. Reuse wrong: saving.js and SaveChaos; the start is the prototype's measures.js, the tense log and the hype acceptance tests. |
| 20 | 1.6.6 Getting ready | 1 | Agree | S04 proves it. Reuse wrong: money.js; the 20 Nov run built it in game/outfit.js (coat, envelope, drawer). |

Also found in the CSV, outside the sample: five ids carry two different stages (CS-12, CS-16, CS-25, CS-27, CS-28); SM-02's reason says "the first fight is S13" (it is S08); 1.6.15 hold-ups is placed 3 although its own reason says "allowed from hour one by ruling" and WI-P05 says a weapon hold-up of a person is open from the start (S30's "In Act I no hold-up starts" also contradicts that ruling and needs the story pass).

## 2. The hours

The plan's sums are right as arithmetic (15, 24 and 17 stories at 44 to 75 minutes; 26 to 40, 28 to 45, 22 to 35; 76 to 120 in all). The band is not honest:
- The log's real times: S01 51 min, S02 25, S03 43, S04 35, S05 57, S06 52 (14:27 to 18:50, 4 h 23 min, about 44 a story). On top: the 21 systems built that morning (about 3.5 h, the brief), the two fresh checks and their fixes, and the cab swap (18:50 to 21:40, about 2 h 50 min). TECH-PLAN's own sum is "about 75 minutes a story" counting the checks and the cab; the brief's is 6 stories in 7.5 hours. So 75 minutes is the measured all-in pace, and it bought stories the checks called mostly thin (check 1: 7 of 8 parts thin; check 2: S05 thin, S04 thin at the edges). 44 minutes is the bare pace on systems already built and should not be a bound.
- Stage 2 and 3 stories each carry a "Fails today because" depth item and need new systems (the combat port held to results.json, custody, holding, fire, crew, rivals); they will be slower than S01 to S06, which sat on round 6's prototype.
- Several stories run long on the game clock at 120 real seconds a game hour: S09 a whole day three times (about 48 real minutes each at real speed), S17 three days, S23 a week three ways, S29 two quiet game weeks (about 11 real hours at real speed), each twice. The harness may step faster than the wall clock, but nothing in the plan prices these runs.
- The finish-line runs are thin at 4 to 7 hours for stage 1: 105 invented chaos schemes traced to their laws plus the regression table, 40 fresh blind questions, three bots over three seeds, signature moments at ten seeds each, the style bots and a fresh reviewer. The paper chaos test alone was a whole helper job.
- No stage carries the re-run of earlier stories (must-fix 6), nor the S01 to S06 rework under the new timing, the rename and the 120 s clock.

What I would put instead (estimates, not measured): stories at 75 to 120 minutes in stage 1 and 90 to 150 in stages 2 and 3; stage 1's foundation 10 to 16 h; finish lines 8 to 14 h a stage plus the earlier stories' re-run. That gives roughly 41 to 64 h, 51 to 84 h and 40 to 65 h, about 130 to 210 h in all, against about 45 builder hours a week (TECH-PLAN). The top should say stage 1 alone is likely more than one week.

## 3. Is each stage playable in its order?

- Stage 1: not as written (must-fix 1). Every start does exist in order otherwise: N05 and S05 from S04 yes, N01, N02 and S06 from S05 home, N03 and S08 from S07 evening, N04 from S08 after, N06 from New game.
- Stage 2: playable once S13's body run moves (must-fix 2). The "Starts from" column is wrong for S12 and S14 to S21: each really starts from "S09 day" (and S14 and S16 also from S12's saves), not the story before. Copy the Start lines as written. N07 needs "the dock man from S17", a person in the world from S09 day, not S17's save: say so. S11's second start ("S08 after" with a named witness) and N10's need an S08 branch with a named witness; S08 should be made to leave it.
- Stage 3: playable. S25, N18 and S31 start from S23's saves; S28 from S03 and S27; S30 from S01 to S06 and S26; S35 from S23 "wind it down" with S22's honest branch; S36 from S24's manhunt; N17 from N13's walking-out save; N20 from S04 no. One label fault: the span says "week three to the close", but S25 and N16 start in week two.

## 4. Fixed and automatic finish lines, and the measures in every stage

- In every stage: the experience measures (section 6), chaos play with seven temperaments and the regression table, style bots (N06 and N02; N15; N18 and the six playthroughs) and blind questions (40 fresh plus the stage's shortfall questions). Present in all three.
- Not yet fixed: the ten experience measures have no thresholds until queue item 5; "the shortfall questions whose parts are stage 1" is not a list; the blind questions and the fresh reviewer's pass have no pass mark; "no lasting easy win" is a judgement. Section 1 says each finish line is "fixed now" and section 6 says the check is fixed only after item 5: one of them must change (recommended: frozen with numbers at queue item 14).
- Not automatic: "check and fix" between stages has no limit before "stops and comes to you", so a stage could loop. Fix lists carried into the next prompt are fine; writing each stage prompt just before its stage is a step, but a mechanical one if item 14's template is reused.
- Finish item 7 calls N02 "one whole run by pad alone". N02 is six acts from "S05 home", not a whole run; his ruling asks for one whole run per style by pad alone. Have N06 (the ghost) play by pad, or add a pad run from New game.

## 5. Claims in the top not supported by the files

- "2 of 12 new parts really working in play" is from DEPTH-CHECK-2026-11-20-1316 (real behaviour with a strong test: 2 of 12; real behaviour 5 of 12), run before the story-by-story run, so it is not the checks of S01 to S06. Those checks said: check 1, the hints real and seven thin; check 2, S06 and the count and the beat real, S05 thin.
- "The design queue has 14 items": DESIGN-QUEUE.md has 16 top rows (1 to 14 with 2b and 4b) plus 2b.1 to 2b.17. The hours (83 to 104) match the queue.
- The rulings not written on the PC's branch: partly wrong (must-fix 8).
- "21 of the 23 candidate rules": the CSV has 24 candidate-rule rows (21 in stage 1). "22 systems in src/game": the log says 21. Small, but every number in the top should come from the files.
- "Yours to decide: nothing today" holds: nothing found here needs him; all of the above is settled by his rulings or is the plan's own consistency.

## Settled (the build-plan job, 30 Nov)

All eight must-fixes taken into BUILD-PLAN.md and STAGES.csv the same day:
1. Stage 1 re-ordered: S01, S02, S04, N05, S05, S03, N01, N02, S06, S07, N03, S08, N04, S09, N06. The story pass (queue item 6) rewrites S03's and S04's Start lines and names the first-evening scene that carries "a choice and a deed within 20 minutes"; the finish line checks the bar.
2. S13's third run moves to stage 3 after S29; CS-16 set to stage 3.
3. CS-33, 1.6.2, WI-P05, R04, WI-P03 and G29 brought to stage 1, light.
4. The counter lift (1.6.13) and the coat slot (GV-02) built light in stage 1 so SM-01 is played; SM-09 moved to stage 3. Also GV1 to stage 1 light, 4.5.2 to the Unreal track, 1.6.15 to stage 1 light, TP-R marked ruled; the five ids with two stages given one.
5. Thresholds frozen as numbers when queue item 14 is written, before any building; blind questions pass at 90% answered well or partly with none contradicted; the reviewer passes with no open must-fix; at most two fix rounds, together no more than a quarter of the stage's hours, then no-go and to him.
6. Stages 2 and 3 re-run every earlier stage's stories twice in their finish line; the hours carry it.
7. Hours re-stated on 75 minutes a story as the floor: stage 1 41 to 64 h, stage 2 51 to 84 h, stage 3 40 to 65 h, about 130 to 210 h in all (the reviewer's figures).
8. The top corrected: Frank is already in canon and RULINGS on wip; queue item 13 narrowed to what is missing there.
Also: stage 2's start column copied from the stories' own Start lines; stage 3's span starts in week two; N06 is the whole pad run; the 11 wrong reuse lines in the sample corrected and the column marked as a first pointer that each stage prompt has the builder confirm; SM-02's "S13" corrected to S08; the top's counts taken from the files. The helpers' first readings of canon and RULINGS used a stale copy of the wip branch; the settlements in work/CONTRADICTIONS.md are unaffected (each rests on his rulings as quoted), and its note on the missing rulings is corrected at its top.
