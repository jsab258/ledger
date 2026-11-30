# Week inputs folded in (design queue item 3), 30 November 2026

Evidence file for DESIGN-QUEUE item 3. Brief: production/lane/queue-briefs/Q03-week-inputs.md, with three inputs the advisor added after it was written: his look ruling of 30 Nov 13:53 (advisor 410), his ruling of 30 Nov 15:10 (advisor 411), and 2b's routed points (left alone: 2.7.12 stays pending; the off-map holdings question, the ghost, talker and schemer wording and RT-16's DECISIONS entry are for the advisor and the builder). The queue row's own input (Quay Street's lamp columns) is done too.

Authority read: canon.md and RULINGS.md on wip at 6280faea (read only). RULINGS on wip already carries every input this item folds: hospital days never money and the 22:21 pad ruling (advisor 399), the fog strike, microphone speech later, the 30 Nov look line, "no freeze date". JAFAR-DECISIONS-28-29-NOV.md for his decisions 1 to 18; production/lane/build-plan/work/CONTRADICTIONS.md for every settlement.

Commits on lane-2026-11: 91c6cf1f (step 1), e95b8cc0 (step 2 and the look), 6418564f (steps 3 and 4), a5090456 (Quay Street's lamps), 260ac0f5 (step 5), 902ca041 (step 6), then this file and the review fixes.

## 1. What changed, and where

Step 1, hospital (his pick of 25 Nov 20:19; CONTRADICTIONS 5)
- BLUEPRINT-01 1.3.9 How it works: "in hospital, where he wakes to days lost, never money, and a witness is planted", the retired doctor's £20 stitches kept as a choice he pays for; Source line now cites the pick; a new line: a stay is a wait (CHECK3-EXPERIENCE X-34) that stops for a card or appointment in its window, Frank may leave hurt, game days pass only while nothing calls.
- combat/COMBAT-SYSTEM.md CS-15: the bill struck to the same wording, X-34 added, Source gains the pick.
- BLUEPRINT-07 7.11: the stay is a wait under this part.
- BLUEPRINT.md R14 answered; BLUEPRINT-11 C-352 closed (won by his pick).

Step 2, fog (his pick of 25 Nov 20:19; CONTRADICTIONS 6) and the look (his ruling of 30 Nov 13:53)
- combat CS-12: the fog clause struck; "Rain halves noise reach." stays.
- BLUEPRINT-02 2.2.3: the KCD2 fog lead struck (night minus 0.7 kept). BLUEPRINT-11's 4.1.1 fog gap answered. BLUEPRINT.md R21 answered (three weathers). combat/CENSUS.md M358 and PRIOR-RESEARCH-INDEX's recognition question noted. light-weather.json's render haze (fog_density) kept, as CONTRADICTIONS 6 says.
- The look: 5 Oct's "never sunshine" replaced in 2.1.4, 4.8, 5.3.3 and 5.4.1: grey the base, with a fourth state, a bright spell after rain, on the same wetness value (2.1.4 carries the rule: by day only, only when rain or drizzle gives way to dry overcast, chance 0.12 of such changes, 10 to 30 game minutes, at most one a day, low autumn sun at the real elevation held fixed for the spell (7 Oct's no moving sun stands), glare and drying on wet streets and brick, crowd back to the dry profile, sight cut only toward the sun; all values chosen, unmeasured). 5.4.1 keeps the one-stop-darker exposure on grey days and records the PC session's FPS-page note and stage 1's three finish views. 5.4.2: warmer, more colourful nights within the 1 Oct pools of lamp light.
- data/light-weather.json: weather.never_sunshine false with a sunshine_rule, a new weather.bright_spell object (chosen values), the fixed key light's note; data/schemas.json regenerated.
- For item 14: DESIGN-QUEUE.md notes and Q14-stage1-prompt.md carry stage 1's three finish views (a grey day, a bright spell after rain, a night). Advisor 411 (no design freeze date; allowance readings are the whole account's) recorded in DESIGN-QUEUE.md's notes.

Step 3, pad (his ruling of 25 Nov 22:21, RULINGS on wip advisor 399)
- Confirmed, unchanged: the ruling under law 8 with the act menu in 3.6.6 and 6.7 (2b.8).
- BLUEPRINT-06 6.2: the claim builder for pad players (CONTRADICTIONS X-7, BF13), the same one builder as the act menu.
- BLUEPRINT-09 9.5: the style bots play one whole run per style by pad alone as a stage test, offline as well as online; stage by stage.
- BUILD-PLAN.md: sections 2 (N06, N02) and 3 (N15) already had it; section 4 gains "by pad alone" for N18 and the six style playthroughs.
- Timers: "a free-text box on a pad, and any open standing talk, freezes every timer" written into 3.6.8 (the talk part where the pad's on-screen keyboard lives; the brief's "3.6.7" is the AI notice part, so the line went to the talk part it meant), 6.7 and 7.11. Moving talk (RT2-20) keeps its clock and offers suggested lines only; the typing box does not open while the car moves, and to type the player stops the car (CHECK3-EXPERIENCE X-35's fix, needed so the freeze never leaves a moving car unsteered).

Step 4, speech (his pick of 25 Nov 20:19)
- 3.6.8 and 5.6: speaking into a microphone comes later, with the voices in the loops. The hunt's rule 13 is FOUNDATION's new kind C13, already marked deferred to the loops by Part B (RANKING.md, FOUNDATION.md, STAGES.csv "loops"); confirmed, nothing to change.

Queue row input, Quay Street's lamps (his ruling of 24 Nov, advisor 371)
- data/tools/build_map.py: two concrete columns about 34 m apart (street x 7 east, 41 west); lamp_qs_3 and lamp_qs_4 retired; map.json and map-topdown.svg regenerated; check_map.py's test now checks the ruling (187 passed, 0 failed); light-weather.json's positions and spacing notes; BLUEPRINT-11 C-391 and foundation/SUMMARY.md brought into line.

Step 5, GTA VI's nine: section 2 below.

Step 6, CONTRADICTIONS settlements (all on lane-2026-11)
- 1a: ONE-SHOT-PROMPT.md marked historical (read Tom as Frank; section 4's stamps replaced); data/ledger-texts.json placeholder reads Frank.
- 1b: Frank Stathers restored, the data's Vic undone (cast_src.py, build_cast.py; regenerated people/stathers.json, cast.json, routines.json, lines/own-stathers.json; DATA-BUILD-STATUS.md).
- 2a: CS-16's car sentence struck in BLUEPRINT-01 and the combat file.
- 2b: 1.6.7 and 2.5.5 on one sunk-body rule.
- 2c: 2.7.2 How it works and Standard.
- 2d: the one friendship rule for canon's four friends in 3.2.5, RT2-04 and 3.1.4; RT2-04's "Otherwise Burn Both" mended; C-346 closed.
- 2e: decision 21 points to 2.15.3 and EC-04; 2.15.3's owner reacts by temper.
- X-1: 4.3.2's loose floorboard. X-4: 2.6.9's Customs charges follow the court rule; C-335 closed. X-7: step 3. X-11: the Ledger as an object in 6.2. E-3: RT2-18 never revokes for good.
- Recorded only (no blueprint line to change): X-2 (2b.3 and RT-01 already carry it), X-3 (item 4b's economy work), X-5 (decision 6 stands), X-6, X-8, X-9 (drafts already agree), X-10, CR-1, CR-12.
- 4a: 2.1.6, timetables.json (both evening events to Saturday 10 November, ids kept), jobs_src.py (the_landing.json regenerated). 4b: decision 29's pointer. 4c: done by 2b.9.
- 5 and 6: steps 1 and 2.
- 7, blueprint lines 1 to 9 and 11 to 16: BLUEPRINT.md (the story line, the spine line, Q12); BLUEPRINT-03 (week 5, week 4's Landing, Act III, the Story needs line, 3.1.1); BLUEPRINT-02 (struck Ron, 2.9.1's source); BLUEPRINT-11 C-348; BLUEPRINT-04 4.2.1; BLUEPRINT-07 7.1 (How it works, the chapter-top line, Standard, Source); jobs/night_between.json via jobs_src.py; data/wave2/REVIEW-jobs.md noted. Line 10 (SPINE-CARDS S24, S46) is the story lane's (item 6); line 17 is the ONE-SHOT-PROMPT note.

Checks run: tools/validate_data.py 338 passed, 0 failed; check_map.py 187 passed, 0 failed; wave2/check_wave2.py no fails; build_people, build_cast, build_lines, build_ties and build_stories rebuilt with no fails.

Files changed (lane-2026-11): blueprint BLUEPRINT.md, BLUEPRINT-01, 02, 03, 04, 05, 06, 07, 09, 11, 12, BLUEPRINT-CHANGELOG.md, PRIOR-RESEARCH-INDEX.md, combat/COMBAT-SYSTEM.md, combat/CENSUS.md, foundation/SUMMARY.md, week-inputs/STATE.md, this file; data light-weather.json, schemas.json, map.json, map-topdown.svg, ledger-texts.json, DATA-BUILD-STATUS.md, cast.json, people/stathers.json, routines.json, lines/own-stathers.json, jobs/night_between.json, jobs/the_landing.json, timetables.json, wave2/REVIEW-jobs.md, tools/build_map.py, tools/check_map.py, tools/wave2/cast_src.py, build_cast.py, jobs_src.py; production/lane ONE-SHOT-PROMPT.md, DESIGN-QUEUE.md, queue-briefs/Q14-stage1-prompt.md, build-plan/BUILD-PLAN.md.

## 2. GTA VI's nine, placed

Each is a candidate for its owning pass, written as a line in the part named, judged by his decision 16 (depth follows play: modelled in full only where it changes the player's choices or what happens next; the rest a simple fact). Stages from STAGES.csv (Part A); Unreal cost bands from build-plan/work/UNREAL-NEEDS.md. The nine come from the brief (the GTA VI check's own files are the advisor's); no outside research was needed to place them, so none was done, and nothing of GTA VI's story is written anywhere.

| # | Candidate | Written in | Owning pass | Law and rules | Depth (decision 16) | Stage | Unreal |
|---|---|---|---|---|---|---|---|
| GV1 | Hearing a shout or scuffle and going to find it | 2.2.4 | item 4, the reaction chain | law 1; G12, G02; 2.5.3 | full: decides who sees and who arrives, gives the player a lead | 1 light (S03, S08 onlookers), 2 full | medium |
| GV2 | Townspeople differing in height, build and age | 5.1.5 | item 4, people | law 3 with law 1; G09, G11, G19 | simple fact, read where it changes play (descriptions, recognition, the body table) | 1 (data and browser proportions) | expensive |
| GV3 | A small bump between cars becoming a roadside row | 1.2.4 | item 4, people with justice | law 3; G10, G07, G19; 2.5.3, 2.6.7 | full as people acting by temper; the dent stays 1.2.4's stage; no shove | 2 | medium (expensive with a shove) |
| GV4 | A weather or shipping forecast to plan a job around | 2.1.4 | item 4, the docks, with the weather | law 5 with law 1; G12, G23; R17 | simple fact drawn from the seeded weather; changes when a job is done | 2 | cheap |
| GV5 | Cramped lanes | 4.1.5 | item 4, justice (chases, escape), with the map data | law 2 with law 1; G14, G12; 1.1.6, 1.2.6 | simple map fact (width) the existing rules read | 1 (map data) | medium |
| GV6 | Forcing a safe fast and loud, or opening it slowly | G14 | item 4, things (justice for the noise) | law 2; G14, G13, G12; 2.2.4 | full: time against noise against who is needed; would amend 1.6.2's safe line if adopted | 2 | medium |
| GV7 | A haul limited by what a boot or van holds | GV-01 | item 4, things with the docks | law 2; G13, G14; R11 | full where it changes which vehicle and how many trips; the cab's one box kept (1.6.9, decision 6) | 2 | medium |
| GV8 | Cars with alarms or steering locks harder to take | 1.2.10 | item 4, things (justice for the report) | law 2; G14, G12; 2.2.4 | simple car fact the existing rules read; which cars and the 1990 share unverified | 2 | cheap |
| GV9 | One of the crew driving the getaway | 1.2.8 | item 4, crew and rivals | law 3; G10, G04, G07; CS-21 | full: the driver's nerve, skill and knowledge change what happens next | 3 | medium |

## 3. Notes for the advisor

- The item was about its estimate (3 to 4 hours); the queue row's lamp input and the look ruling added a little.
- Two chosen value sets need measuring on stage 1's build: the bright spell's figures (light-weather.json weather.bright_spell) and the lane widths in GV5.
- X-35's fix (no typing box in a moving car) was adopted only because the timer freeze needs it; item 5 (the experience pass) owns the rest of CHECK3-EXPERIENCE.

## 4. Fresh review

Reviewer: a fresh Opus 5.5 session that had not seen the drafts, checking the diff at the source against canon and RULINGS on wip, JAFAR-DECISIONS, CONTRADICTIONS.md, CHECK3-EXPERIENCE, STAGES.csv and UNREAL-NEEDS.md. Full text: production/lane/blueprint/reviews/WEEK-INPUTS-FOLD-REVIEW-2026-11-30.md.

- First pass: fail, 8 must-fixes (6.2's claim-builder line split; 2.6.9's court rule and the C-335 notes; three friendship gap lines; old first-hour timings in 7.1, 4.3.2, 5.8.2 and CLK-01; RT2-06 and the licence letters still revoking for good; the display day left in timetables.json's day entries, places.json and crowd.json; a second tin in rooms.json; FOUNDATION's lamp table and a light-weather note). All settled in f7e12c5c, with the should-fixes taken where they fit (R6 answered, GV4's office, GV7's van, typing on foot, 9.5's sources, night_between's bond).
- Re-check: 2 still open (night_between.json's no-bond case offered ways to rescue Ron; C-346's last sentence). Both settled: Ron's statement now depends on the bond and the no-bond case has its own outcome (the line falls on Frank, no stand-in, no choice at nine); C-346 reads as closed history.
- Second re-check: pass. Checks: validate_data.py 338 passed, 0 failed; check_map.py 187 passed, 0 failed; check_wave2.py no fails.

Left open, by design: coverage.json and PARTS-TREE.json still say "never sunshine" (historical records of earlier passes, not the blueprint); the extension letter's fine has no amount (item 4b's figures); the GTA VI candidates' ids GV1 to GV9 are not the existing parts GV-01 to GV-06 (read the hyphen).
