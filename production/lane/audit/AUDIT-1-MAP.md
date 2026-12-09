# AUDIT-1-MAP: the map of everything, from his goal down (audit part 1, job P)

Written 9 December 2026 (from 08:40 CET) by a fresh Claude Code session on his second account, on his work Mac (ACCT2-AUDIT-1, job P), on branch pc2/audit-1 from lane-2026-11 at 11df33849. Read beside it: stage-1-build at a7cfc5377 (build/STATE.json), pc2/stage2-readiness at f3948b1c9, pc2/gate2-sizing at 5ce96731d, pc2/efficiency at f90ed382c, pc-inbox at 6c467cdfe and pc-results at ebb310f14. Facts and evidence only, each with its file; no story decision; recommendations only as the kind of job that would close a gap. Sizes and dates marked ESTIMATE are this audit's own.

## Shortfalls first

1. Read whole: RULINGS.md, canon.md, BLUEPRINT.md, BUILD-PLAN.md, RUNWAY.md, STAGE2-READINESS-1.md, GATE2-SIZING-1.md, PREMORTEM-2026-12-07.md, the newest 80 lines of ADVISOR-COMMITMENTS.md, DECISIONS.md from 7 Dec 14:40 to the end. Read in part: BUILD-METHOD.md (sections 1, 4.7, 4.13, 7), BLUEPRINT-09 (9.4, 9.10, 9.14), BLUEPRINT-10 (every part's standard, source and status lines), GUARDS.md (the 7 Dec tables), EXPERIENCE-BOTS-v2-2026-12.md (sections 4 and 7), FINISH-1.md and STAGE-1-PROMPT.md (by search), STAGES.csv (tallied by script), STATE.json (steps, gates, sessions by script), PLAN.md (its first 40 lines), ONE-SHOT-PORTING.md (its head), UNREAL-NEEDS.md (its head). Not read: the blueprint chapters 01 to 08, 11 and 12 beyond the lines cited, the story lane, EFFICIENCY-1.md beyond what GATE2-SIZING-1 quotes, the private repository ledger-checks (not opened by this session).
2. The blueprint is about 2 MB; this map rests on its index (BLUEPRINT.md), the status file and the prior audits of stage 2, so nodes inside a chapter are named only where a record already names them. Part 2 reads the chapters for the areas it audits.
3. Every date for a future step is an ESTIMATE from FABLE-PLAN-1.md's rate (about 11 builder hours a week, 26 steps by 31 December, quoted in ADVISOR-COMMITMENTS.md, 8 Dec 09:40), since nothing else forecasts step dates.
4. This session runs on his second account. BUILD-METHOD section 1 point 6 plans each gate's hidden twins on that account; DECISIONS.md (7 Dec 15:15) records that account-2 chats remember LEDGER. This session has now read the build plan, which adds to that point (section 3 below).

## 1. The tree

Key for each line: READY (exists and passes its own check), IN HAND (being made now), OWED (named owner and date), OWED, NO DATE (named owner, no date), NOBODY'S (no owner on any list), then the file that shows it, then whether anything scheduled makes it ready in time.

### 1.1 The goal and its dates

- His goal: one full release by the end of 2027, not early access, not 2028; efficiency and method adjust first, scope last; detail planned stage by stage (RULINGS.md, release line, 28 Oct and 7 Dec; DECISIONS.md 7 Dec 16:20, his words "2029 is not happening and even 2028 is too late").
- His timeline of 7 Dec 16:16: the browser prototype by the end of December 2026, all of 2027 for Unreal (DECISIONS.md 7 Dec 16:16).
- The measured position: 4 of 60 stage 1 steps green, 5.9 of 100 shares, by 9 Dec 06:21 (STATE.json steps A1, A2, A3, A4a). Builder minutes on the four: 341, 94, 38.2 and 141, 614 in all, against planned hours whose midpoints add to about 243 minutes (STATE.json planned_hours), about 2.5 times the plan.
- The forecasts on record: stage 1 done about mid-February 2027 at planned hours, late April 2027 at A1's pace (FABLE-PLAN-1.md, line 233); stages 2 and 3 in the browser 19.0 to 41.6 weeks with the fix-round quarter in full, 11.4 to 30.9 weeks for only what is new (GATE2-SIZING-1.md, section 2, ESTIMATES); the monthly re-forecast of 7 Dec: browser prototype about September 2027 (May 2027 to February 2028), release about 2029 (ADVISOR-COMMITMENTS.md 7 Dec 14:05; PREMORTEM-2026-12-07.md way 1). The loops and the Unreal year have no size in any record (sections 1.6 and 1.7).
- Map, scope and content lines that bind every phase: canon.md; RULINGS.md; the blueprint's 526 parts (BLUEPRINT.md, chapter table).

### 1.2 Phase 0, the groundwork (done)

- Harness, tools, calibration set, dry run: READY (PHASE0-GO.md; DRY-RUN-1.md; ADVISOR-COMMITMENTS.md 7 Dec 19:15 and 20:05; STATE.json launch block). Launched 7 Dec 20:07.

### 1.3 Stage 1: the foundation, the first hour and the first evening (running)

Design
- Stage 1's design: READY, closed 1 Dec at the second sealed 40 (BLUEPRINT.md, "What still blocks stage 1"); STAGE-1-PROMPT.md, FINISH-1.md, COVERAGE-1.csv (641 lines), STAGES.csv (516 stage 1 rows).
- Story rounds 2 and 3 in stage 1: READY, adopted 7 Dec, brought up 7 Dec 22:21 (STATE.json amendments; DECISIONS.md 7 Dec 21:35).
- The look steps C5 to C7 moved before B1: READY (LOOK-FIRST-1; DECISIONS.md 7 Dec 21:35).
- The controls: READY, his yes of 7 Dec (DECISIONS.md 7 Dec 18:05).
- Feel rows (fist and gun timings) into tune.json: READY on lane (FEEL-ROWS-1.md); the simulator's jab and B8's Reads line landed on stage-1-build 9 Dec 08:15 with pc2/tools-b4 (ADVISOR-COMMITMENTS.md 9 Dec 08:15). RUNWAY.md's B4 row still reads "sim and Reads owed" (section 3).
- The Frank Stathers rename before stage 1's data freezes: OWED, NO DATE, no owner named (BLUEPRINT.md line 121; BLUEPRINT-11, run 10). Not on RUNWAY.md.
- The stage 3 halves of CS-36 to CS-46 and the parts CS-43, CS-44: no STAGES row (BLUEPRINT-09 9.14, gap of keeper run 10). Bears on stage 3, not stage 1.

Data
- Data waves 1 and 2 and stage 1's data: READY as far as A3's green (STATE.json A3 "The data spine").
- D25's watchman, grey van and Juris Kalnins's people file before C30 may choose D25: IN HAND as a draft (pc2/d25, ACCT2-NIGHT-3 job H); landing OWED by the advisor (RUNWAY.md, C30 row). C30 is step 51 of 60.

Lines and story
- Stage 1's lines: READY (BLUEPRINT.md, the story chapter: 1,698 lines, w1b).
- The radio's words: IN HAND (pc2/radio-writing, 217 items; pc2/radio-fold, BRIEF v2 with 223 radio items); not yet on pc-inbox, whose newest commit is the first brief of 8 Dec 07:55 (pc-inbox 6c467cdfe). The fold with a few real 1990 headlines OWED by the advisor before C2c (RUNWAY.md, C2c row).

Art
- The browser look (C5 to C7) and bodies, faces and clothes in the browser (C1b): steps in the plan (STATE.json). The browser has two base bodies, six hairstyles and 17 motions (ADVISOR-COMMITMENTS.md 7 Dec 21:30). READY as planned work.

Voices
- Ron's, Sheila's and Darren's prepared lines: IN HAND on his PC; pc-results' newest commit "PC media for brief 1: 5 made, 3 held" (ebb310f14, 8 Dec 09:16); the register says Sheila's lines 53 of 56 were pushed (ADVISOR-COMMITMENTS.md 8 Dec 13:30). Lines without audio show as subtitles (RULINGS.md 23 Sep and 7 Dec), so nothing in stage 1 waits on them.
- Ron's and Darren's acted reference (RULINGS 25 Sep): options written (pc2/ron-darren-voice); the PC render of eight lines OWED, NO DATE; his verdict after a listening page (RUNWAY.md, "any time" row). The PC is stopped (below).
- The radio station's presenter, newsreader and advert voices: new voices, cast only on his yes (BLUEPRINT.md Q8; BUILD-METHOD 4.13). His listening page OWED by the advisor, NO DATE (RUNWAY.md, C2c row). Until then those items play silence for their length (BUILD-METHOD 4.13).

Music
- The radio's 10 to 12 instrumentals: the tool chosen (Stable Audio Open 1.0), his two sign-ups done 8 Dec 13:36 (ADVISOR-COMMITMENTS.md 8 Dec 13:38); the PC run OWED, NO DATE; the PC is stopped. Until files arrive the station plays silence for the music (BUILD-METHOD section 7 point 7). Does not hold up C2c.

Tools and machinery
- The heartbeat in his DeepSeek environment: READY since 9 Dec 08:56 (ADVISOR-COMMITMENTS.md 9 Dec 08:56).
- The Flash builder: landed but inert until the flash block with his cap words is in STATE.json (ADVISOR-COMMITMENTS.md 9 Dec 08:15, 08:58); STATE.json at a7cfc5377 has no flash or ceiling key. OWED by the advisor, today.
- The per-week ceiling: landed 9 Dec 08:15 (ADVISOR-COMMITMENTS.md line 76); RUNWAY.md's "any week" row still says owed.
- The PC: stopped 8 Dec 09:41 after Sheila's lines (ADVISOR-COMMITMENTS.md 8 Dec 13:30); RULINGS 8 Dec: it runs only while stage 1 has work for it. Work for it exists (music, Ron's and Darren's renders, the experience bots below). The weekly order task is paused until "the PC has work again" (RUNWAY.md). The switch back: OWED, NO DATE.

His decisions
- The labs page after B9, about 20 minutes of his notes: OWED, him (RUNWAY.md, gate 1 row; BUILD-METHOD section 7 point 4).
- His scope choice at C4 and after gate 2 (A, B or C): scheduled by the build's rows (BUILD-METHOD 4.7; section 7 point 5).
- Station voices and Ron's and Darren's voice: above.

Money and allowance
- See section 3.1.

Checks and gates
- Gate 1 (after B9, step 21 of 60; about late December 2026, ESTIMATE): the hidden twins in ledger-checks, leak_scan.py skipping the private repository's own files: OWED, advisor then him, NO DATE (RUNWAY.md, gate 1 row). Who writes the twins is unsettled: BUILD-METHOD section 1 point 6 plans them on his second account; DECISIONS.md 7 Dec 15:15 and PREMORTEM-2026-12-07.md way 10 say account 2 is not blind; GUARDS.md D10 "To add: twins too", owner advisor, state partial, date gate 1.
- Gates 2 to 5 (after C16, C26, C34, D3): each needs its twins, asked "with every gate's verdict" (BUILD-METHOD 4.7 rows). No dates.
- The checkers' catch rate: about a third on fresh planted faults (BUILD-METHOD section 1 point 1); a planted-fault round with a floor before gate 1 "to add", state partial (GUARDS.md D7).
- The experience bots and their judge, needed for FINISH-1 item 5 (the experience measures EX-01 to EX-10, by the newcomer, clumsy and refuser bots, three seeds an arm): PC work (EXPERIENCE-BOTS-v2 section 7; FINISH-1.md line 8: "If they are not ready when D3 is green, item 5 cannot be judged and the verdict waits"). Building them: 14 to 22 hours (BUILD-PLAN.md section 2); stage 1's runs: 27 runs, about 40 to 50 hours of bot play, about 10 to 13 continuous hours at four browsers (EXPERIENCE-BOTS-v2 section 4). Owner on the guard list: builder, "this week", date 14 Dec, state none (GUARDS.md D8). NOT on RUNWAY.md; the PC is stopped. NOBODY'S in practice, and the same kind as the stage 2 miss.

### 1.4 Stage 1's review and fix round

- The finish line: FINISH-1.md items 1 to 9 (fixed). Items 5 (experience bots) and 7 (the ghost style bot N06 by pad) need the PC's bots (above).
- Fix rounds: at most two, together at most a quarter of the stage's hours; fixes found go into the next stage's prompt as a short list (BUILD-PLAN.md section 1). The quarter is in every forecast (BUILD-METHOD 4.7). Who writes the fix list and when: no record names an owner beyond "the next stage's prompt".
- The publish gate before a play build reaches him (never stuck, smooth input, no silent failure, camera out of walls): RULINGS.md, 25 to 27 Nov line. Where it runs in the stage 1 build was not checked in this run.
- A go or no-go is automatic; a no-go comes to him (BUILD-PLAN.md section 1).

### 1.5 Stage 2: a week that holds

- Its design complete before its prompt (RULINGS.md, 25 to 27 Nov line; BLUEPRINT-09 9.14: "the design is complete for a stage before it starts"): OWED, advisor then him, NO DATE (RUNWAY.md, "before stage 2's prompt" row, "missed until 8 Dec 22:45"). STAGE2-READINESS-1.md lists eleven gaps; none has a job scheduled in any record read.
- His two scope questions (what "design complete" means for stage 2; whether its prompt may be written before stage 1's go): not yet asked (RUNWAY.md, same row).
- Stories S10 to S24: the 20 Nov text, naming Tom 23 times, two lines against the story of record (STAGE2-READINESS-1 section 1).
- Spine cards and key scenes in stage 2's span: sixteen cards and four written scenes tied to no stage 2 story or step (STAGE2-READINESS-1 section 1).
- Lines: about 1,800 own lines over 51 people, the happenings' and jobs' words, side stories, courting lines, 12 story banks TO WRITE (STAGE2-READINESS-1 section 1; BLUEPRINT.md: 282 own lines for stages 2 and 3). RULINGS 30 Nov: each stage's lines written once its story settles, beside building.
- FINISH-2.md, COVERAGE-2.csv, the cut into steps and shares: not written (STAGE2-READINESS-1; GATE2-SIZING-1 shortfall 1).
- Mechanics still undesigned: the arrest interview's steps, the station's place and interior, working vehicles, buyback, masks, the remand hearing and more, about ten (STAGE2-READINESS-1 gap 6).
- Research figures: arm, leg and gun figures; the 1990 beat kit and impersonation charge; witness contamination; custody durations (STAGE2-READINESS-1 gap 9).
- Gate 2's decision (option A or B, after C16): OWED, advisor then him (RUNWAY.md); sized as facts (GATE2-SIZING-1).
- Experience bots for stage 2: 30 runs, about 110 to 160 hours of bot play, about 28 to 40 continuous hours (EXPERIENCE-BOTS-v2 section 4). NOBODY'S (as 1.3).
- Unreal needs of stage 2's rules: 11 rows, 3 expensive (G17, G18, R16) (STAGES.csv; GATE2-SIZING-1), carried to the Unreal year.

### 1.6 Stage 3: the rise and the end

- Its design complete before its prompt: NOBODY'S. No readiness audit of the STAGE2-READINESS-1 kind exists for stage 3; RUNWAY.md's stage 2 row says the full audit "adds every other phase's owed work here" (this file).
- Stories: S25 to S36, N16 to N20, S13's third run (BUILD-PLAN.md section 4); 125 rows of its own in STAGES.csv, 86 blueprint parts, 13 of his decisions (GATE2-SIZING-1 section 1).
- Design owed that a record names: the inspection week's cause "found by the story pass after research: the VAT threshold or the Inland Revenue" (BUILD-PLAN.md section 4), NOBODY'S, no date; stage 3's gun topics wait for stage 3 and Mickey's revolver then goes to him as one decision (ADVISOR-COMMITMENTS.md 7 Dec 17:20); C-566, stage 3's gun dial, open (STAGE2-READINESS-1); the stage 3 halves of CS-36 to CS-46 and CS-43, CS-44 without STAGES rows (BLUEPRINT-09 9.14); Garbutt's trade and three other outside-reading points P1, P2, P3, P6 open, built to recommendation (BLUEPRINT.md); the Kingdom's last input in BLUEPRINT-11's gaps (DECISIONS.md 7 Dec 21:35); one violence question on getting rid of a body to reach him "later" (BUILD-PLAN.md, the top).
- Experience bots for stage 3: 30 runs, about 270 to 380 hours of bot play, about 68 to 95 continuous hours (EXPERIENCE-BOTS-v2 section 4). NOBODY'S.
- His decisions placed in stage 3: 13 (GATE2-SIZING-1 section 1); Q21 (a bank robbery at release) open (BLUEPRINT.md).

### 1.7 The improvement rounds (the loops)

- The rule: few, large, measured (the biggest gaps' class, a budget, before-and-after scores, a feature census, a played evening); mostly story, talk, feel; a gain under the minimum ends that area's loops (RULINGS.md, 23 Nov, inside the 18-19 Nov line).
- What is routed to them: 265 content shortfalls (BLUEPRINT-12, "Content shortfalls for the loops", line 479); 25 routed questions (questions/measure-followup-2026-12/LOOPS-ROUTED.csv); 200 to 300 residents with about five own lines each "after the first loops" (RULINGS.md, story line); printed things' final look as 2D, the paper map first (RULINGS.md 24 Nov); speaking by microphone (RULINGS.md, Speech); the paper map's pencil (DECISIONS.md 7 Dec 18:35); the live-talk flow with the local helper "after stage 3" (DECISIONS.md 7 Dec 18:35); the story's overall mark judged in play (RULINGS.md 7 Dec).
- A plan, an order, a budget, a size or an owner for the loops: NOBODY'S. STAGES.csv has one row with stage "loops" (806 rows tallied). Same kind as the stage 2 miss.
- His friends playing the browser evening once it meets the measured bar (RULINGS.md 21 Nov): no slot, owner or date in BUILD-PLAN.md, BUILD-METHOD.md, FINISH-1.md, STAGE-1-PROMPT.md or RUNWAY.md (searched: "friends" appears only in BUILD-METHOD's B8c combat sense and BUILD-PLAN's growth line). Before outsiders play, RULINGS 24 Sep requires the AI notice before the first talk, a way to report any line, the content rule on live speech and Steam's AI disclosure. NOBODY'S.

### 1.8 Unreal

- When: his timeline gives Unreal all of 2027 (DECISIONS.md 7 Dec 16:16); RULINGS.md (20 and 30 Nov): Kiln, hair, crowd and Unreal wait for the prototype, until after stage 3 and the loops, motion too, no weekly Unreal test.
- The opening test: the motion route test, six two-body can-you moves, every route by one judge against Epic's sample and KCD2, then MetaHuman Animator's face (RULINGS.md 25 to 27 Nov). The six moves are not named (UNREAL-NEEDS.md, KIM: GAP-720); Kimodo is not on the licence allowlist (UNREAL-NEEDS.md). NOBODY'S.
- Faces: four frozen, eleven to cast in MetaHuman from approved sheets (RULINGS.md 30 Sep, 25 Sep; UNREAL-NEEDS.md, FACE). NOBODY'S, no date.
- Voices for the named cast: 20 to 30 named supporting people plus the core (RULINGS.md, story line); "voices for the cast out of reach under rulings" and "AAA dead ends unresearched" (PREMORTEM-2026-12-07.md ways 14 and 34); research jobs "to add", owner cloud and advisor, date 1 Feb, state none (GUARDS.md D14). Same kind as the stage 2 miss.
- Clothes: Kiln's tailor boss, the garment list M7, three proofs first (RULINGS.md 13 to 19 Nov); Marvelous lapsed 26 Nov (RULINGS.md); paused until after stage 3 (RULINGS.md 30 Nov). Four bodies, no crowd bodies (UNREAL-NEEDS.md, CLO). NOBODY'S while paused, no restart date.
- Hair: no hair skill until one character's hair passes the full gate (RULINGS.md 3 Nov). NOBODY'S, no date.
- The port: ONE-SHOT-PORTING.md exists (20 Nov: seven pure pieces with test cases under tools/lane/prototype/project/); BLUEPRINT-09 9.4 says "ONE-SHOT-PORTING.md (to be written)". Whether the stage 1 build's new code keeps its rules as portable pieces with cases was not checked. NOBODY'S as a plan.
- The twelve expensive needs (G11, G13, G15, G17, G18, G19, G23, R11, R16, F13, F17, varied townspeople) wait on the two-body test, clothing on more bodies, the eleven faces, crowd behaviours inside the 70-person budget and "a fire reference nobody has named" (BUILD-PLAN.md section 9). NOBODY'S.
- The 1 February check ("if cost per piece has not clearly fallen by 1 February, scope moves, never quality", RULINGS.md 5-6 Nov): nothing to judge while Kiln and Unreal wait; an owner "to add" (GUARDS.md rows 41 and D14, state none).
- A plan, size or cost for the Unreal year: NOBODY'S. No file on lane-2026-11 plans it (searched for Unreal, Kiln, motion and release files under production/lane).

### 1.9 Shipping and release

- Price, updates and demo: decided after the prototype, his (BLUEPRINT-10 10.12; RULINGS.md 24 Nov).
- Store, rating and disclosure: Steam's AI disclosure as drafted (24 Sep), PEGI 18 (BLUEPRINT-10 10.2). Ruled; the questionnaire is Unreal-era work.
- Legal and company admin, his name search before Coming Soon: his (BLUEPRINT-10 10.10).
- Live talk at release through his server: sold once, the key never shipped, each copy's allowance above a playthrough's measured cost, then a spending stop (RULINGS.md, live talk line). A playthrough's cost is unmeasured (PREMORTEM-2026-12-07.md way 32: "live talk cost per copy unchecked"). The relay on his Hetzner server (RULINGS.md 28 Sep). NOBODY'S as a plan.
- Player data and privacy: the AI notice and what is sent (BLUEPRINT-10 10.11, sourced).
- Release testing: the experience bots at ten seeds, about 900 to 1,260 hours of bot play (EXPERIENCE-BOTS-v2 section 4); SM-01 to SM-10 at 9 of 10 seeds (BLUEPRINT-10 10.5). NOBODY'S.
- Trailer, key art, capsule from packaged frames (BLUEPRINT-10 10.8). Unreal-era.
- The release plan document lives outside the repository (PREMORTEM-2026-12-07.md way 45; ADVISOR-COMMITMENTS.md 7 Dec 14:05, "release plan doc").

## 2. The gaps, ranked by when they would hold the work up and how big they are

SAME KIND marks work that must be ready ahead of a phase and is on no list (RUNWAY.md being the only forward list). Sizes: small, one session; medium, a few sessions; large, several jobs with reviews (ESTIMATES).

1. Gate 1's hidden twins and who writes them (needed at B9, about late December, ESTIMATE). On RUNWAY.md with no date; the planned writer (account 2) is not blind (DECISIONS.md 7 Dec 15:15; GUARDS.md D10). Kind: a decision of the advisor within BUILD-METHOD's options, then writing. Size: medium.
2. The PC has owed work and is stopped (now). Music, Ron's and Darren's renders, the experience bots; the switch back and the weekly order task wait on "when the PC has work again" (RUNWAY.md). Kind: tooling (the PC's brief), with his hands for the switch. Size: small to start.
3. SAME KIND. The experience bots and judge for stage 1's finish (needed when D3 goes green; the PC build is 14 to 22 hours plus 10 to 13 continuous hours of runs, BUILD-PLAN.md section 2, EXPERIENCE-BOTS-v2 section 4). On GUARDS.md (builder, 14 Dec, none), not on RUNWAY.md. Without them stage 1's verdict waits (FINISH-1.md line 8). Kind: tooling on the PC. Size: large.
4. The Frank Stathers rename before stage 1's data freezes (BLUEPRINT.md line 121). No owner, no date, not on RUNWAY.md. Kind: data. Size: small.
5. The radio's fold onto pc-inbox and the station voices' listening page (before C2c, step 26). On RUNWAY.md, no date; the voices are his yes. Kind: data, then a decision of his. Size: small.
6. Stage 2's design (needed before stage 2's prompt, at stage 1's end, about mid-February to late April 2027, FABLE-PLAN-1.md). On RUNWAY.md since 8 Dec 22:45, no date and no job; eleven gaps (STAGE2-READINESS-1 section 2), the largest being about 1,800 own lines and the stories' re-derivation. His two scope questions not yet asked. Kind: writing, data, research, two decisions of his. Size: large (several weeks of jobs, ESTIMATE).
7. SAME KIND. The friends' browser playtest and what must precede outsiders (RULINGS.md 21 Nov and 24 Sep): no slot, no owner. Needed when the browser evening meets the bar (after stage 1 at the earliest). Kind: writing (a plan and the notice), a decision of his (who and when). Size: medium.
8. SAME KIND. Stage 3's design readiness: no audit, the inspection week's cause unresearched, gun topics and C-566 open, STAGES rows missing (section 1.6). Needed before stage 3's prompt (after stage 2; 2027). Kind: writing (an audit like STAGE2-READINESS-1), research, decisions of his. Size: large.
9. SAME KIND. The Unreal year has no plan, size or cost; its opening test has unnamed moves and an unlicensed tool; faces, voices for 20 to 30 named people, clothes, hair, fire and crowd have no owner or date (section 1.8). Long-lead research (licences, voice routes, motion on his AMD card) can run during the browser stages; nothing schedules it. Kind: research, then writing (a plan with sizes), then decisions of his. Size: large; the biggest in this map.
10. SAME KIND. The loops have no plan, order, budget or size (section 1.7), with 265 shortfalls and the residents' lines routed to them. Kind: writing (a plan and a size). Size: medium.
11. SAME KIND. Release machinery: live talk's cost per copy unmeasured, the server unplanned, release testing's 900 to 1,260 bot hours unplaced, the release plan outside the repository (section 1.9). Kind: data (a measured talk cost from the build), writing. Size: medium.
12. The whole-path forecast: nothing adds stage 1's measured pace, stages 2 and 3, the loops and the Unreal year against the end of 2027 (section 3.1). Kind: data. Size: small to medium.

## 3. Cross-cutting

### 3.1 The allowance and money against the whole path

- His ruling of 8 Dec: total AI spend at Ultra's price or under; an outside model only to do the same for less or more for the same, never on top; Max plus DeepSeek the candidate after the mixed week's measured saving (RULINGS.md, Sources, licences and money). The mixed week on Ultra "about US$5 to 15 once" is the price of deciding (DECISIONS.md 8 Dec 20:40).
- The Flash cap is recorded as standing, US$15 a week, with no lapse date (ADVISOR-COMMITMENTS.md 9 Dec 08:58; his words "$15 per week for now", DECISIONS.md 8 Dec 22:16). If it runs past the first week on Ultra, it sits on top of Ultra's price, against the ruling, until he decides (his words say he will decide after the first week).
- The build's share: about 11 builder hours a week, the overall weekly meter spent in about two days of hourly firings (FABLE-PLAN-1.md lines 147 and 234). Measured: the overnight build-only stretch 22:14 to 06:14 on 8 to 9 Dec used 7 overall points and 11 Fable points over 4.4 session hours (ADVISOR-COMMITMENTS.md 9 Dec 07:45).
- Against the goal: stage 1 ends about mid-February to late April 2027 (FABLE-PLAN-1.md); adding stages 2 and 3 in full, 19.0 to 41.6 weeks (GATE2-SIZING-1), puts the browser's end between about July 2027 and February 2028 (ESTIMATE, simple addition), before any loop or Unreal work, against his timeline of Unreal through 2027 and release by its end. The 7 Dec re-forecast's "release about 2029" stands unanswered by a plan; he ruled the date and the levers (efficiency first, scope last; DECISIONS.md 7 Dec 16:20), and no record yet shows the levers closing the gap.
- His second account's use (this audit, the six night runs) is outside the build's forecast; "off-book work uncounted" (PREMORTEM-2026-12-07.md way 31). The register measures about 1 to 1.5 points of that account per bounded job (ADVISOR-COMMITMENTS.md 8 Dec 22:50).
- Other money: his key capped US$5 an evening for the friends' build (RULINGS.md 4 Oct); the paid talk router stays (RULINGS.md 1 Oct, 24 Sep); the Hetzner server for the relay (RULINGS.md 28 Sep); no paid voice service (RULINGS.md 29 Sep); purchases his alone (RULINGS.md 16 Sep). A US$190 credit lapses about 11 Dec, its job n07-3 due the same day, guard partial (GUARDS.md N21, D15). Live talk at release has no cost per copy (section 1.9).

### 3.2 His decisions owed and not yet asked

- What "design complete" means for stage 2, and whether stage 2's prompt may be written before stage 1's go (RUNWAY.md, stage 2 row: "brought with recommendations"; not yet brought).
- Casting the radio station's voices (BLUEPRINT.md Q8; RUNWAY.md C2c row): the listening page not yet made.
- Ron's and Darren's acted voice: waits on the PC's renders (RUNWAY.md).
- After the mixed week: Max plus DeepSeek, or Ultra alone (DECISIONS.md 8 Dec 20:40); the Flash cap after the first week (8 Dec 22:16).
- Asked earlier and still open, built to recommendation meanwhile: Q21 (a bank robbery at release), P1, P2, P3 and P6 (BLUEPRINT.md); a witnessed killing straight to a manhunt and what a bought Ellis does to her stages (STAGE2-READINESS-1 gap 10).
- To come by records, not yet asked: the violence question on getting rid of a body (BUILD-PLAN.md, the top); Mickey's revolver (ADVISOR-COMMITMENTS.md 7 Dec 17:20); gate 2's option (RUNWAY.md); price, updates and demo after the prototype (BLUEPRINT-10 10.12); the second CCTV site, "Jafar's to name" since September (canon.md, Era).
- Who and when his friends play the browser build (RULINGS.md 21 Nov): never asked in any record read.

### 3.3 Records that disagree with each other or with his rulings

1. Design ahead of each stage. BUILD-PLAN.md section 1 and 2 ("all three stages are designed before stage 1, by his order") and BLUEPRINT-09 9.14 ("the design is complete for a stage before it starts") against DECISIONS.md 7 Dec 16:20 ("design detail for later stages planned only when each stage comes") and BLUEPRINT-09 9.14's own later line ("stages 2 and 3 get no further design until each comes"). Read together they leave no time between "when each stage comes" and "complete before it starts"; this is how the stage 2 miss arose (RUNWAY.md, "missed until 8 Dec 22:45").
2. His timeline (prototype by the end of 2026; DECISIONS.md 7 Dec 16:16) against FABLE-PLAN-1.md (stage 1 alone mid-February to late April 2027) and the 7 Dec re-forecast.
3. RUNWAY.md's B4 row ("sim and Reads owed") and "any week" row (the per-week ceiling "owed") against ADVISOR-COMMITMENTS.md 9 Dec 08:15 (both landed on stage-1-build).
4. BLUEPRINT-09 9.4 ("ONE-SHOT-PORTING.md (to be written)") against the file on lane-2026-11 since 20 Nov.
5. BLUEPRINT.md line 121 ("GUN-CLOSE-1's fresh review is owed") against ADVISOR-COMMITMENTS.md 7 Dec 21:40 and DECISIONS.md 7 Dec 21:35 (STORY-ADOPT-1's fresh review took GUN-CLOSED-STAGE1).
6. STAGES.csv puts 8.12.1 and 8.12.2 (live voices) in stage 2; DECISIONS.md 7 Dec 18:35 puts the flow with the local helper "after stage 3".
7. RULINGS.md line 113 still says "three or more routes (talk or menace, stealth or cunning, force)"; BLUEPRINT.md line 24 says the story lane's ghost, talker and schemer replace it "until the builder replaces that line" on wip.
8. canon.md's brand bible still lists "the pirate radio station" as owed; the station was named Lodestar Radio, 102.6 FM by the advisor (DECISIONS.md 8 Dec 16:45); canon.md's Minted line does not carry it.
9. PLAN.md (adopted 5 Oct, last changed 18 Nov, phases 0 to 4 around Quay Street in Unreal) against the three-stage browser plan (25 Nov) that the work runs on; RULINGS.md still binds PLAN.md ("CHARTER.md and PLAN.md replace every list", 5 Oct; "no new system before its place in PLAN.md", 29 Sep; BLUEPRINT-09 9.10) and keys the friends' builds to its phases ("a friends' build at the end of every phase from phase 4 on", 28 Oct).
10. The Flash cap as a standing weekly sum (ADVISOR-COMMITMENTS.md 9 Dec 08:58) against the spend ruling's "never on top" with the mixed week "once" (RULINGS.md 8 Dec; DECISIONS.md 8 Dec 20:40). Open until his decision after the first week.
11. The second account as the twins' writer (BUILD-METHOD section 1 point 6, section 7 point 1) against DECISIONS.md 7 Dec 15:15 (account-2 chats remember LEDGER).

### 3.4 Documents over their caps

Counted on lane-2026-11 at 11df33849 the way tools/doc-caps.py counts (wc -w):
- RULINGS.md: 5,181 words against 4,900, raised only with his yes (RULINGS.md line 3; tools/doc-caps.py). PREMORTEM-2026-12-07.md had it at 4,899 on 7 Dec; the 7 and 8 Dec lines came after.
- RECIPE.md: 14,293 against 6,000.
- CATALOGUE.md: 1,590 against 1,500.
- At their caps: FINDINGS.md 2,000 of 2,000; PLAN.md 1,200 of 1,200; CLAUDE.md 1,622 of 1,625.
Whether main's and wip's copies differ was not checked.

## 4. For part 2: the areas that most need a deep audit

Ranked by how soon a fault there would hold the work up and how much it would cost. Each sized at about 1 to 1.5 points of this account (ESTIMATE, from ADVISOR-COMMITMENTS.md 8 Dec 22:50).

1. Stage 1's finish line and the PC's owed work. Read: FINISH-1.md whole; EXPERIENCE-BOTS-v2-2026-12.md whole; blueprint 7.18; BUILD-PLAN.md section 6; BUILD-METHOD 4.13 and section 1 points 11 and 12; STAGE-1-PROMPT.md D1 to D3; GUARDS.md D8; RUNWAY.md; pc-inbox and pc-results; the PC's task files named in the register (HOURLY-TASK.md, READINGS-TASK.md). Question: can every finish-line item be judged on the day D3 goes green, and for each that cannot, what must start when, on which machine, at what cost?
2. Gates and hidden checks. Read: production/lane/checkers/HIDDEN-CHECKS-SPEC.md; BUILD-METHOD 4.4, 4.5 and 6; STAGE-1-PROMPT.md's gate text; the calibration record in DECISIONS.md 7 Dec 20:05; CHECKERS-PROVEN (the catch-rate table); PREMORTEM-2026-12-07.md ways 7 and 10; GUARDS.md D7 and D10. Question: for gates 1 to 5, is the checking material (twins, drivers, leak scan, catch-rate floor) ready before each gate opens, written by whom, and blind?
3. The Unreal year's prerequisites. Read: build-plan/work/UNREAL-NEEDS.md whole; BLUEPRINT-05 parts 5.1 and 5.2; BLUEPRINT-09 9.1 to 9.4; ONE-SHOT-PORTING.md; RULINGS.md's faces, hair, clothes, Kiln and motion lines; the licence allowlist; PREMORTEM-2026-12-07.md ways 14, 21, 25 and 34; KILN-M5-THREE-GARMENTS-PLAN-2026-11-17.md. Question: what must be researched, licensed, decided or built during the browser stages for the Unreal year to start on time, and is that year sized anywhere?
4. The whole-path forecast and money. Read: EFFICIENCY-1.md, GATE2-SIZING-1.md, FABLE-PLAN-1.md, EFFICIENCY-PLAN-2026-12.md, B12-FORECASTING-METHOD-2026-11-17.md, tools/lane/forecast.py, STATE.json, BLUEPRINT-08 8.12 and BLUEPRINT-10, DECISIONS.md 7 and 8 Dec. Question: on measured figures, when does each phase end and what does the path cost, and where does it cross the end-2027 and Ultra-price rulings?
5. Stage 2's readiness turned into a schedule. Read: STAGE2-READINESS-1.md; NEW-STORIES.md; blueprint/data/lines/README.md; DATA-BUILD-STATUS.md; the writing lane's stage 1 records (WRITING-STAGE1-2026-12.md); story/paper/scenes/HEADERS.md. Question: which jobs close its eleven gaps, in what order, at what cost, and can they finish before stage 1's go at the pace stage 1 shows?
6. Stage 3 and the loops. Read: BUILD-PLAN.md section 4; NEW-STORIES.md N16 to N20; STAGES.csv's stage 3 rows; BLUEPRINT-12's content shortfalls; LOOPS-ROUTED.csv; the gun judge and GUN-CLOSED-STAGE1 files; BLUEPRINT-11's stage 3 gaps. Question: STAGE2-READINESS-1's five tests for stage 3, and what the loops need defined before stage 3 ends.
7. Records that bind the builder. Read: RULINGS.md, RULINGS-ENFORCED.md, PLAN.md, CHARTER.md, DESIGN-QUEUE.md, RUNWAY.md, BLUEPRINT-12's decisions table, DECISIONS.md for December, CLAUDE.md. Question: which files bind the builder today, where they contradict his rulings, and which are over cap.
