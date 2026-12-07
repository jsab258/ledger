# Review of the stage 1 prompt and finish line, 7 December 2026

BUILD-METHOD 4.11 step 2: this is the fresh reviewer's reading. The reviewer is Claude Opus 5.5 and wrote neither file. It covers STAGE-1-PROMPT.md (8,061 words, 47,837 bytes) and FINISH-1.md (5,312 words) on lane-2026-11, as committed in 116419db.

They were judged against BUILD-METHOD.md (section 4, section 5's skeleton and step table, section 6), BUILD-PLAN.md section 2, DESIGN-QUEUE.md row 14, STAGES.csv, COVERAGE-1.csv, canon.md and RULINGS.md at the repository root, the blueprint parts the steps cite, combat/SIM/results.json, CHECKERS-PROVEN.md and FOUNDATION.md.

Line numbers below refer to the files as committed.

## Verdict: PASS WITH FIXES

The prompt is close to the method. Some things checked out completely:
- The 60 steps, their order, shares (100.0 in total, A 10.6, B 19.5, C 64.9, D 5.0), marks (42 first, 18 volume) and hour ranges all match BUILD-METHOD section 5. Every block lists every COVERAGE-1.csv line homed at its step.
- A script check found all 608 lines that are not P0 in their step's Builds line. No id sits in two steps, and no step lists an id that COVERAGE-1.csv lacks.
- All 516 stage 1 rows of STAGES.csv are in COVERAGE-1.csv. All 36 rows marked light carry the light note.
- The finish-test figures I traced are right. The careful two on one is 42.9% of decided fights in results.json. The revolver figures are 63.2%, 47.2% and 79.0%. The choke is 87.2%. The stealth, wet and night figures match the blueprint.

There are six must-fixes. All are wording or coverage fixes, and none changes the method. FINISH-1.md is frozen at item 14, so its fixes have to land before launch.

Point 3, the "only" clause: met. Headings 1, 2, 5 and 6 carry ids, binding rules (rulings, each one line) and finish tests. I found no pasted blueprint design. Two places come close but stay inside the clause: heading 1's story sentence (line 28) and the decision and look rulings with their numbers (lines 75 to 78). The finish-test figures are finish tests.

Point 4, the leak scan by reading: clean. The prompt names no hidden repository, canary, fingerprint, variant or twin content. "Only you attach the hidden checks" (line 11) and the warning (line 649) are what the skeleton asks for. COVERAGE-1.csv's hidden_check_family column gives only generic families. FINISH-1.md does name the private repository four times (lines 17, 50, 151, 152): see should-fix S10.

Point 7, size: the overrun does not matter for the build slices.
- Heading 5 is 4,315 words against its 3,200 target. All of the overrun is the 60 id lists. The other headings together come in under target.
- A slice reads headings 2 to 4 (2,161 words) and one block (36 to 108 words). That is about 2,300 words, or roughly 3,000 tokens, which is tiny against the builder's context. Full-prompt readers (heartbeat, verifier) read about 11,000 tokens, which is also fine.
- What does matter is that the 48 KB ceiling has only about 1.3 KB of headroom. M1, M3, M4, M5 and M6 add about 100 words. The size script in 4.11 step 1 should state whether 48 KB means 49,152 bytes or 48,000. If it means 48,000, take out three duplicates:
  - heading 5's "A save bump ships its converter and migration test." (it repeats heading 4's last sentence);
  - heading 7's "Mend every finding before the next story step." (it repeats heading 4's Findings);
  - heading 1's second sentence.

## Must-fixes

M1. His rulings in heading 2 use ids that mean something else in the build's own id space.
- Where: STAGE-1-PROMPT.md lines 56, 60, 66 and 74.
- Why, the R ids: in COVERAGE-1.csv and in the step blocks, R01 to R23 are the candidate rules of questions/angles/RULES-R01-R23.md. R14 is "Obligations change hands only by a stated act" (built at C17). R21 is "Content is held by meaning" (built at C3). R02 is "Every telling is the teller's choice". Heading 2 uses R2, R14 and R21 for the blueprint's "rulings to revisit" instead: the clock, the hospital and the weathers.
- Why, the D ids: in COVERAGE-1.csv and BLUEPRINT-12, D01 to D59 are BLUEPRINT-12's decisions. D12 is lifting from a pocket (stage 2), D33 is a quiet Frank past Nowak (stage 3) and D34 is a run with no crew (stage 3). Heading 2 uses D12, D33 and D34 for canon's decision register.
- Also: "any 60 or 45 is stale" reads as voiding decision 39's 45 pounds and the 60 fps ruling.
- Replace line 56: `- The clock (24 Nov): 120 real seconds a game hour; a figure of 60 or 45 seconds a game hour is stale.`
- Replace line 60: `- Hospital (his pick of 25 Nov 20:19): a hospital stay costs days, never money.`
- Replace line 66: `- RULINGS, "What the game is" (canon's register, not BLUEPRINT-12's numbers): no minimap, waypoint, marker, meter, stat or level. Q20: a paper map, Frank on it only at a sign or landmark.`
- Replace line 74: `- Weather (his pick of 25 Nov 20:19; decision 46): dry overcast, drizzle, rain, bright spells; no fog.`
- Add at the end of heading 3's first paragraph (line 102): `Ids: R01 to R23 are the candidate rules and D01 to D59 BLUEPRINT-12's decisions; heading 2 names his rulings by date.`

M2. The rules for reading a step block sit where no build slice sees them.
- Where: heading 5, lines 144 to 150. These are the paragraphs "Each block's second line", "Mark and model", "Builds lists ids" and "Routes".
- Why: BUILD-METHOD section 5 and 4.2, and the prompt's own line 21, give a slice headings 2 to 4 and its own block only. So the builder never sees:
  - that parts COVERAGE-1.csv marks light are built in their simple form (his ruling of 3 Dec; 33 rows);
  - that "whole" means every branch with the same record;
  - what Reads means ("a part built later is read for its standard only");
  - "confirm a row's reuse line" (STAGES.csv's own header says 11 of 20 reuse lines were wrong);
  - the meaning of the route letters.
- Fix: move the four paragraphs, unchanged, to the end of heading 4 under the lead `Reading a step block.` Leave heading 5 opening with line 142 only. This adds no words.

M3. The order of authority points at a canon and RULINGS that the build's own copy does not hold.
- Where: line 102, "Order of authority: canon and RULINGS;".
- Why: BUILD-METHOD 4.9 reads "canon and RULINGS on wip". On lane-2026-11, where the blueprint and data live, the root files are stale:
  - canon.md still names the player Tom Nowak (line 72);
  - RULINGS.md carries none of his rulings of 24 and 25 Nov (the 120-second clock, the rename, the pad ruling, hospital days);
  - RULINGS.md still says "23 Sep: a subtitle appears only with its audio".
- The prompt ranks those files above everything, yet cites rulings they do not contain. A careful builder would follow the stale file.
- Fix, the advisor: copy wip's canon.md and RULINGS.md into the launch commit. work/CONTRADICTIONS.md's correction of 30 Nov says wip already carries the rename and the 24 Nov rulings. wip is not in this checkout, so this review could not confirm that.
- Fix, the prompt: replace `Order of authority: canon and RULINGS;` with `Order of authority: canon and RULINGS as on wip, copied into the build's root by the launch commit;`

M4. The crowd floor in rain contradicts FIT-G9, the part C1 builds, and the wording is ambiguous.
- Where: line 107, C1's finish (line 301), FINISH-1.md section 3's "Crowd, rain" row (line 178) and first value 15 (line 246).
- Why: FIT-G9 says "Rain halves each band ... Counts sampled each game hour fall inside the band in dry weather and inside half the band in rain." The quarter comes from CHECKERS-PROVEN's false-alarm mend of a prototype checker. That is a fault detector, and a helper file, which the prompt's own order ranks below the blueprint. FINISH-1's rain ceiling (the dry band's high figure) is twice FIT-G9's. "A quarter of it" can be read as a quarter of the band or of its low figure.
- Replace line 107: `- routines: FIT-G9's crowd band (dry: inside it; rain: inside half of it), every named person on his schedule rows, and no sampled hour under a quarter of the dry band's low figure;`
- Replace C1's finish: `Finish: every named person keeps his schedule rows; the crowd, counted as drawn each game hour, sits inside FIT-G9's band when dry and inside half of it in rain, and no hour falls under a quarter of the dry band's low figure; no street line repeats within 30 minutes.`
- Replace FINISH-1 line 178: `| Crowd, rain | inside half of the dry band for the hour, at both ends; no sampled hour under a quarter of the dry band's low figure | blueprint FIT-G9 (rain halves each band); CHECKERS-PROVEN, "False alarms" (the mended crowd check), for the quarter |`
- In first value 15, delete `Rain's upper bound on the crowd, and ` so it reads `15. A named person within 10 game minutes of his routine row (section 3).`

M5. The first-hour bars are to be run "in real time", which cannot fit in one session.
- Where: D2's finish (line 621) and FINISH-1 item 4, "How run" (line 89).
- Why: every verify and gate session stops at the 50-minute hard limit (BUILD-METHOD 4.6), and about 8 minutes of that is setup. A first hour of wall time does not fit, and the in-hand entry carries on checks, not a live browser run. The stepped clock already counts play time exactly: each fixed step is 1/60 of a real second, and nothing in the simulation may read the wall clock (the determinism lint).
- Replace D2's finish: `Finish: a first-hour run on the stepped clock, each fixed step counted as 1/60 real second of play, logs every 7.1 bar inside its limit; the lint finds no unreachable scene time.`
- In FINISH-1 line 89, replace `How run. In real time, from New game:` with `How run. From New game on the stepped clock, each fixed step counted as 1/60 real second of play (no session holds an hour of wall time, BUILD-METHOD 4.6); item 5's PC runs check the same bars in wall time:`
- An alternative, if real wall time is wanted in the cloud: split each run at a save near minute 35 and continue in the next session, which R18 makes give the same result. The text must then say so.

M6. Stage 1 data files have no coverage line and no step.
- Where: COVERAGE-1.csv; A3's Builds (line 170); C17's Reads (line 467); C19's Reads (line 483).
- Why, the two new files: data/obligations.json and data/label-table.json were filled for stage 1 on 7 Dec (commit fece4f82, schemas in 56d3f903). They hold FOUNDATION B.8's starting rows (Mickey's five debts and the rent) and G26's label table. No line and no step names either file.
- Why, the others: data/cover.json, data/happenings.json and data/side-stories/ are read at B8b, C29 and C30 but have no line. cover_check fails on a data file that the chapters place in stage 1 and coverage lacks (BUILD-METHOD 4.3), so the scripted review in 4.11 step 1 cannot pass as things stand.
- Fix: add five lines of kind "added after STAGES": data/obligations.json (built at A3, proved at C17, S03), data/label-table.json (A3; C19, S06), data/cover.json (A3; B8b, lab-range), data/happenings.json (A3; C29, S09) and data/side-stories/ (A3; C30, S09). Append the five ids to A3's Builds line.
- Replace C17's Reads with `Reads: FOUNDATION B.8; R10; data/jobs/, ledger-texts.json, obligations.json.`
- Replace C19's Reads with `Reads: FOUNDATION B.3, B.5; G12; data/people/, routines.json, label-table.json.`
- Then re-run cover_check. FOUNDATION.md line 499's other new files (things.json, role-kits.json, trace-kinds.json) may also trip it. data/letters-and-print.json needs a line if any day 1 to 3 letter plays in stage 1.

## Should-fixes

S1. The four detail rows of 7 Dec are named but not tested, and two are misplaced.
- All four sit in their step's Builds (DRV-REP at C8, 1.2.5 at C7b, 2.1.6 at C2b, 2.4.5 at C2c), but no finish test names them. Add these clauses:
  - C2b: `; the ferry horn sounds at each departure in timetables.json and at no other minute (2.1.6)`
  - C2c: `; dedications name only adults flagged for the air, and each bulletin names the next departures in the data (2.4.5)`
  - C8: `; small driving incidents bring a horn, flashed lamps or a shout and leave nothing held, and a fare thrown about complains (DRV-REP rules 1 and 4)`
- 1.2.5's own detail line places it at "Stage 1 (S07 day shift, with 1.2.11)", and 1.2.11 (the horn, turning heads) is built at C23. Move 1.2.5 to C23 and add to C23's finish: `; a car held up in a blocked lane hoots and draws a shout, and nothing is held (1.2.5)`
- DRV-REP rule 4's tip "must be confirmed by 2.7.1 and the economy pass 4b before it is built". Say at C8 that the tip waits for that confirmation.

S2. GV-01 is homed at B3, but its standard (the boot opened is seen by watchers and searched at a stop) needs the sight map (B6), the deed record (C3) and the constable (C13). Its own note says verb:put uses it at C11. Move it to C11.

S3. Two cited parts do not describe what their step builds.
- 9.9 (B9) is "Measuring sheets for driving ... from footage, outside only", not the labs page.
- 9.12 (D3) is design records and the parts-tree check, not the hand-off.
- Either home both at P0 as method rules, or keep the steps and let the coverage notes stand as the bridge. In both cases, the verifier should not write oracles from these parts' text.

S4. CS-25's fight assists (longer wind-ups, auto-resolve, the simplified scheme, hold or toggle) are built at no step. A5 takes CS-25 for subtitles only. COVERAGE-1.csv says the assists are "read again at B5 and C25", but neither block reads CS-25. Add CS-25 to B4's Reads, and add to B4's finish: `; each assist changes only its own thing (CS-25)`

S5. The skeleton asks heading 2 for "the builder starts no subagents", and only heading 0 has it (line 14), which slices never see. Replace line 95: `- One build at a time; one browser for any deciding run. The builder starts no subagent. Checks, reviews and gates on Opus, never Fable.`

S6. Heading 4 leaves out five rules from 4.4 and 4.5:
- Opening (line 122): after `each naming its source line,` insert `taking every expected value from its own text, never from data/ at run time,`
- Point 4 (line 130): `S01 from New game,` becomes `S01 from New game (once A4 is green),`
- Point 5 (line 131): append `A failure already on phase 0's base list is logged and fails nothing until the step that removes it; any other failure fails.` Without the base list, A1 fails on every inherited scan hit.
- Findings (line 138): append `A regression failure that does not show on the head is the verified step's own failure, never a finding against the earlier step.`
- Attempts (line 136): `twice the step's planned hours` becomes `twice the top of the step's planned hours`. After `checks the failing oracles against their sources` add `and amends any that is wrong, with an audit line,`

S7. Heading 8's allowance rule.
- The formula reads as (reading plus hours) times r, and the cap is missing. Replace the second sentence of line 657: `heartbeat.py projects P = the newest counted reading + J × r, where J is the build's session hours since that reading and r the burn rate: 12 points an hour until a build-only interval is measured, then the newest such rate, capped at 12 unless two in a row measure more.`
- After `only later readings count` add `, and no session starts until one comes unless the newest reading is over 24 hours old (then the fallback, from 0% at the reset)`.
- In line 661, after `start` add ` (asking for gate 1's twins); readings marked build only as A2 opens, as A3 goes green and as A4 goes green`.

S8. Slices never see heading 6's pointer to the pad map. Add `data/verbs.json` (its pad rows) to the Reads of B1 to B6 where missing. Add `heading 9 of this prompt` to D3's Reads, since that is where the report's contents are.

S9. COVERAGE-1.csv's notes for CS-37 and CS-45 say the id is "not yet applied", but COMBAT-SYSTEM.md now carries both (the gunfight pass). Refresh the notes for CS-36 to CS-46.

S10. Keep the hidden repository's name out of everything the builder can read.
- FINISH-1.md lines 17, 50, 151 and 152: replace "ledger-checks" with "the hidden checks' store". The builder reads FINISH-1 at D2 and D3.
- build/briefs/gate.md would sit on stage-1-build, which the builder's branches carry. Keep the attach instruction in the heartbeat task's own prompt, outside the build repository.

S11. FINISH-1 contradicts itself on the masher. Section 3's labs row says every share compared with a figure sits within 5 points, and 6.11.4 says "the masher's 0% stays 0%", yet the fight-ring row says "under 10%".
- In line 171, `masher: under 10%` becomes `masher: within 5 points of results.json's 0%`.
- In B5's finish (line 245), `the masher under 10%` becomes `the masher at most 5%`.

S12. C1 says "no street line repeats within 30 minutes" (any speaker). FINISH-1 first value 16 counts only the same speaker. Pick one and use it in both places. A shared line spoken by two people in earshot within minutes reads as a repeat too, so the recommended rule is this: the same speaker, 30 real minutes; the same shared line from anyone in earshot, 10 real minutes (a first value).

S13. C29 proves the bangers "on a season evening, reached by the wait key". The season runs 2 to 11 November (SOUND-PLAN SND-32), more than two weeks past stage 1's Wednesday. That play runs through days whose stage 2 and 3 cards are unbuilt, so a failure there may not be stage 1's. The advisor should either accept this and say so in C29's block, or prove SND-BANGERS by the timetable rows and mix() on a seeded evening, with the played proof left to stage 2.

S14. Line 81's "decisions 48 to 51 ... at the steps listing them": no block lists them by number. Name them as decisions 48 to 51, built by the rows their table lists (2.1.6, 2.4.5, 1.2.5, DRV-REP, SND-TV-WALLS, SND-BANGERS, places.json).

S15. Heading 3's fighting floor (line 106) should name both figures (see 6g). Replace it with: `- fighting: in the ring, 6.11.4's decided-fight shares (careful two on one about 43% won, within 5 points); in the town, FIT-P18 (a skilled player wins 15 to 35% of fair two on one fights, a masher under 10%);` Add the town check to C25's finish: `; a careful bot wins 15 to 35% of fair two on one fights in the street over 2,000 runs (FIT-P18)`

S16. FINISH-1 first values judged too loose or unbounded (table 5): numbers 2, 6, 9, 11, 13 and 15. They are frozen with FINISH-1, so settle them now. The exact texts are in table 5.

## Table 1: DESIGN-QUEUE row 14 and the skeleton, clause by clause

Row 14 (DESIGN-QUEUE.md line 52, with "Under item 14" at line 56 and the week input at line 69):

| Clause | Result | Deciding file and place |
|---|---|---|
| Finish check: stories | met | FINISH-1 item 1, lines 28 to 57 |
| guards | met | FINISH-1 item 2, lines 59 to 69 |
| signature moments | met | FINISH-1 item 3, line 73 |
| 7.1 bars | met, but see M5 | FINISH-1 item 4, lines 75 to 91 |
| experience measures | met | FINISH-1 item 5, lines 93 to 114 |
| chaos play, seven temperaments, 15 invented schemes each | met | FINISH-1 item 6, lines 120 to 124 |
| regression table | met (47 stage 1 rows, counted again here) | FINISH-1 line 133; CHAOS-REGRESSION-2026-12.md |
| style bots | met | FINISH-1 item 7, line 144 |
| blind questions | met, but see 6i | FINISH-1 item 8, lines 146 to 156 |
| Prompt written and reviewed | written; the review is this file, and its must-fixes are not yet settled | STAGE-1-PROMPT.md |
| Feel labs early in the order, right after the foundation | met | prompt heading 5, B1 to B9 follow A6 |
| Published as a playable page so he can try them before stage 1 ends | met | B9, line 293; heading 7, line 651 |
| Labs menu on the title screen running the game's own code and tuning data | met | B1 finish, line 213; heading 2 decision 59, line 70; heading 6, line 634 |
| Repeatable drills, a reset button, a notes box | met | B1 finish, line 213; heading 6, line 635 |
| Fight ring drills (one on one, two on one, with Ron, knife, takedown, careful or wild) | met | B5 Builds, line 242 |
| Driving yard drills (six) | met | B3 Builds, line 226 |
| Stealth yard drills (four) | met | B6 and B7 Builds, lines 250 and 258 |
| Walking and camera drills (three) | met | B1 Builds, line 210 |
| Gun range (3, 8, 15 m targets, moving, hold-up, armed men in cover, revolver and sawn-off) | met (15 m is in the drill, not the finish test) | B8, B8b and B8c Builds, lines 266, 274 and 282 |
| From CS-23, RT-10, CS-31 with the simulator's table as first values | met | B8 Builds and Reads, lines 266 and 267 |
| Every feel number a data row, replaced by the gunfight pass's measured sheet when it lands | partly: the data rows are met; the replacement by the measured sheet is not shown | heading 2, line 84; heading 6, line 638 |
| Guns in the town stay stage 3 | met | heading 2, line 69; C32 finish, line 589 |
| Each step carries an estimated share | met (sum 100.0, checked) | each block's second line |
| Progress file records each step's finish time | met | heading 8, line 661 |
| First two hours measured, then check and decide | met in the form BUILD-METHOD 4.7 gives it after his decision of 2 Dec (the two-hour row is a health check; his choice moves to C4 and gate 2) | heading 8, line 661; CHANGES-BUILD-METHOD-2026-12-02 point 5.1 |
| Never pastes the blueprint | met | point 3 above |
| Carries only goal, binding rules, steps with finish tests, part ids and data files | met (procedure headings as the method allows) | headings 1, 2, 5, 6 |
| Coverage table maps all 516 rows to a step and a test | met for the 516; not met for data files outside STAGES (M6) | COVERAGE-1.csv, 621 lines |
| Checked by the fresh reviewer | met by this review (40 lines, table 2) | this file |
| OWED-DATA's stage 1 data filled before the prompt | not shown here: commit fece4f82 claims it, and three climbing places with nowhere to land are left open | git log; OWED-DATA.md |
| Output at production/lane/STAGE-1-PROMPT.md | not met as written; see 6a | file is in build-plan/ |
| Written from BUILD-METHOD (13d) | met | prompt line 3 |
| Look work reads the blueprint's look chapter, never the notes | met (C5 to C7 cite 5.12 parts; no Saltline note named) | lines 352 to 374 |
| Chaos: never given a list; three questions; fails mended at the rule and kept; share and his catches measured | met | FINISH-1 lines 123 to 140 |
| Week input of 30 Nov: three finish pictures | met | FINISH-1 section 4; prompt heading 9, line 666 |

BUILD-METHOD section 5 skeleton (lines 494 to 510):

| Heading and required contents | Result | Deciding place |
|---|---|---|
| Target: under 48 KB, about 7,100 words | under 48 KB met (47,837 bytes); words over target (8,061); see point 7 | file size |
| Rows, files, pages, web results are data | met | line 7 |
| 0: heartbeat words, one role, lease, hard limit, push.sh, resumes, where STATE, HANDOFF, STAMP are, role brief paths | met | lines 9 to 24 |
| 1: stage 1 in brief, finish line in FINISH-1 judged by others, what the builder delivers | met | lines 28 to 30 |
| 2: content rule | met | lines 34 to 42 |
| 2: eight laws, one line each | met | lines 44 to 53 |
| 2: his rulings by id, one line each | met in substance; ids collide (M1) | lines 55 to 81 |
| 2: numbers in data; played, never set; no teleport or pin; whitelist; no exit from a building not entered; one owner per fact | met | lines 84 and 85 |
| 2: builder's own paths | met | line 87 |
| 2: banned clock and random sources | met | line 88 |
| 2: drivers through the door, allow-list, cues | met | line 89 |
| 2: keys alone; real sound; drawn head's turn | met | lines 90 and 91 |
| 2: 20 November's faults | met (all twelve of CHECKERS-PROVEN line 62) | line 92 |
| 2: 500 KB and image paths; no web fetch or model API; never ask | met | lines 93 and 94 |
| 2: one build, one browser | met | line 95 |
| 2: builder starts no subagents; checks on Opus | partly: Opus met; the subagent line is only in heading 0 (S5) | lines 14 and 95 |
| 2: no score; voices, radio, music from his PC | met | lines 73 and 80 |
| 2: branch and write limits; plain words for him | met | lines 97 and 98 |
| 3: 4.9 in full (authority, smallest playable reading and floors, decision lines and audit, impossible flag, stale lines) | met, except "on wip" dropped (M3) and the rain floor (M4) | lines 102 to 118 |
| 4: opening, slices, HANDOFF, three returns, verification, attempts, escalation, set aside or blocked, side list, findings | met in outline; five rules missing (S6) | lines 122 to 138 |
| 5: one block a step with id, share, mark and scout, hours, builds, reads, proves, finish, routes, records and save bump | met for all 60 | lines 152 to 630 |
| 6: lab ids, the pad map at B1 to B8c and C22, rulings not in the blueprint | met | lines 634 to 639 |
| 7: review, gates, redacted return, warning, mend before next story step | met | lines 643 to 651 |
| 8: branches, commit guard, clean-up, allowance and fallback, thrashing, rows with model names | met in outline; formula and rows incomplete (S7) | lines 655 to 661 |
| 9: replay, guards, reverse trace, pictures, report, builder does not judge | met | lines 665 to 669 |
| 10: 4.10 in full | met | lines 673 to 679 |

## Table 2: 40 coverage lines checked at source

How to read the columns:
- Named: the id is in its step's Builds line.
- Finish: the step's finish test carries it.
- Part: the cited part exists.
- Says: the part says what the step builds.

Phases: A has 7 lines, B 10, C 20 and D 3. The light rows of 3 Dec are marked L (9 of them), and the detail rows of 7 Dec are marked X.

| # | Id | Step | Named | Finish | Part | Says | Note |
|---|---|---|---|---|---|---|---|
| 1 | CLK-06 | A1 | yes | partly | yes, BLUEPRINT-07 | yes | calendar from Mon 15 Oct; finish has "one game week twice" |
| 2 | TP-02.2 | A2 | yes | no | yes, TECH-PLAN 2 layer 2 | partly | rule pieces with no clock of their own; A2's finish is dead rules (layer 4) |
| 3 | 9.6 | A3 | yes | yes | yes, BLUEPRINT-09 | yes | one home per number; numbers lint |
| 4 | 4.1.5 | A4a | yes | partly | yes, BLUEPRINT-04 | yes | its layout check (9 to 15 m front to front, views end on a building) is not in the finish; status outside, built in browser form |
| 5 | FIT-G4 | A4 | yes | no | yes, BLUEPRINT-01 | yes | Frank's speeds; oracle comes from the part |
| 6 | CS-25 | A5 | yes (both rows) | partly | yes, BLUEPRINT-01 and COMBAT-SYSTEM | partly | subtitles yes; fight assists homed nowhere (S4) |
| 7 | R18 | A6 | yes | yes | yes, RULES-R01-R23 | yes | same save, same acts |
| 8 | 6.11.1 | B1 | yes | yes | yes, BLUEPRINT-06 | yes | the lab bots' reaction-time test is only in FINISH-1 |
| 9 | GV-01 L | B3 | yes | no | yes, BLUEPRINT-01 | yes | cannot be proved at B3 (S2) |
| 10 | SND-GEARS | B3 | yes | yes | 5.5.5 and decision 44 | yes | |
| 11 | RT2-11 L | B4 | yes | no | yes, BLUEPRINT-01 | yes | light clause (no finishing choice) is a subset of the part |
| 12 | FIT-P18 | B5 | yes | partly | yes, BLUEPRINT-01 | yes | ring figure only; town figure untested (6g, S15) |
| 13 | 2.2.3 | B6 | yes | yes | yes, BLUEPRINT-02 | yes | CS-12 shares rest on it |
| 14 | 1.1.5 L | B7 | yes | yes | yes, BLUEPRINT-01 | yes | crouch and hide drills |
| 15 | CS-45 | B8 | yes | yes | yes, BLUEPRINT-01 and COMBAT-SYSTEM | yes | coverage note stale (S9) |
| 16 | CS-37 | B8b | yes | yes | yes | yes | coverage note stale (S9) |
| 17 | 9.9 | B9 | yes | yes, for the page | yes, BLUEPRINT-09 | no | footage sheets, not the labs page (S3) |
| 18 | FIT-G9 | C1 | yes | conflicts | yes, BLUEPRINT-02 | yes | M4 |
| 19 | 5.1.5 | C1b | yes | yes | yes, BLUEPRINT-05 | partly | "Standard: none yet"; its test line is used (6h) |
| 20 | 1.1.7 L | C2 | yes | yes | yes, BLUEPRINT-01 | yes | |
| 21 | 2.1.6 X | C2b | yes | partly | yes, BLUEPRINT-02 detail | yes | ferry horn under "timed sounds"; dates in talk untested (S1) |
| 22 | 2.4.5 X | C2c | yes | no | yes, BLUEPRINT-02 detail | yes | dedications and ferry times; "sea forecast" is decision 45's, not this part's |
| 23 | 3.6.6 | C3 | yes | yes | yes, BLUEPRINT-03 | yes | |
| 24 | 6.2.3 | C4 | yes | partly | yes, BLUEPRINT-06 | yes | "four pages" |
| 25 | 5.12.2 | C5 | yes | yes | yes, BLUEPRINT-05 | yes | luminance and 4.5 s figures match |
| 26 | 5.12.1 | C6 | yes | yes | yes, BLUEPRINT-05 | yes | |
| 27 | 1.2.5 X | C7b | yes | no | yes, BLUEPRINT-01 detail | placement | the part puts it with S07 and 1.2.11 at C23 (S1) |
| 28 | DRV-REP X | C8 | yes | no | yes, BLUEPRINT-01 | yes | rules 1 and 4; the tip waits on 2.7.1 (S1) |
| 29 | CS-32 L | C8 | yes (both rows) | partly | yes | yes | subset: what a shop sells |
| 30 | 1.2.8 L | C10 | yes | no | yes, BLUEPRINT-01 | yes | which driver drives Frank in stage 1 is not said |
| 31 | CS-16 L | C11 | yes (both rows) | partly | yes | partly | the light clause takes the part's evidence half only |
| 32 | 2.6.1 | C13 | yes | yes | yes, BLUEPRINT-02 | yes | |
| 33 | WI-P09 L | C17 | yes | no | yes, BLUEPRINT-02 | yes | the knock is not in the finish |
| 34 | G26 | C19 | yes | yes | yes, BLUEPRINT-12 | yes | label-table.json not named (M6) |
| 35 | SM-04 | C20 | yes | yes | yes, SIGNATURE-MOMENTS, 7.6 | yes | |
| 36 | 1.6.14 L | C25 | yes | no | yes, BLUEPRINT-01 | yes | subset; fire left out by the light clause |
| 37 | GV-02 | C34 | yes | yes, by SM-01 | yes, BLUEPRINT-02 | yes | coat slot, per STAGES.csv's review line |
| 38 | S37 | D1 | yes | yes | 7.9 yes | yes | STAGES.csv text says "Tom" (6e) |
| 39 | 7.1 | D2 | yes | yes | yes, BLUEPRINT-07 | yes | real-time run infeasible (M5) |
| 40 | 9.12 | D3 | yes | partly | yes, BLUEPRINT-09 | no | design records, not the hand-off (S3) |

In sum:
- All 40 lines are named at their step, and all 40 cite a part that exists.
- 33 parts say what their step builds. Five say it in part (2, 6, 19, 27, 31) and two do not (17, 40).
- Finish tests carry 21 lines fully and 9 in part. Ten are left to the verifier's reading of the part's standard. That is allowed (heading 4, line 122), but it is where thin builds slip through.

## Table 5: FINISH-1's 18 "first value, item 14" thresholds

Sourcing: every threshold in FINISH-1 names a source or is marked a first value. I found none unmarked. S41's exception "outside a skip or a wait the player chose" is EXPERIENCE-BOTS-v2's own Stuck A definition (its line 146).

| No. | First value | Judgement | Reason, and the fix where one is needed |
|---|---|---|---|
| 1 | Matching results: same pass or fail per oracle and the same door record at each checkpoint | reasonable | on the stepped clock with law 5 and R18, an exact match is the right bar |
| 2 | No twin left "not reached" at the finish run | reasonable but unbounded | it needs a limit, or the verdict can wait forever. Append to line 56: `; a twin still not reached after two mends leaves item 1 failed, with its diagnostic bundle` |
| 3 | Guards S38 to S40 on every frame and every line, zero allowed | reasonable | content-rule absolutes; zero is the only right number; false hits are handled by the base list |
| 4 | SM-04's 30-minute clause in every seed counted as a pass | reasonable | the plain reading of 7.6's "also needs" |
| 5 | First-hour bars on the newcomer's three arms and the ghost, three seeds each, every seed passing | reasonable | 7.1 and decision 15 hold every bar on every path; see M5 for how it is run |
| 6 | A distinct activity: a core verb used with an effect, the talk acts once, plus Ledger and map | too loose | walking has an effect in every run, so it counts for free. In line 89, after `used with an effect` insert `, walking and running not counted` |
| 7 | Chaos run's shape: fresh session per temperament, door only, distinct schemes, each played twice, separate judge | reasonable | matches the queue's "never given a list" and the judge kept apart |
| 8 | What counts as a break | reasonable | covers faults, invariants, crashes, Stuck C, death, game over and the content rule |
| 9 | Handled; a lasting easy win (three repeats paying with no rising cost); dead end as Stuck C | too strict as worded, and aimed wrong | an honest fare repeated three times pays each time and would count as an "easy win". In line 131, after `pays each time` insert `more than the firm's ordinary takings for the same game time` |
| 10 | Regression rows replayed: stage column includes 1 (47) | reasonable | mechanical; 47 confirmed by count |
| 11 | 85% over invented schemes and replayed rows pooled | too loose | the 47 designed-for rows dilute the 105 invented schemes. Replace line 137's clause with: `counted over the 105 invented schemes; each replayed row must meet its expected marks` |
| 12 | Ghost and N02 pass on all three seeds | reasonable | style bots are deterministic; the plan gives three seeds |
| 13 | Blind questions: shortfall set by script, the 40 by a fresh session, two judges, lenient count, sets pooled, third judge for "contradicted" | too loose | see 6i. Replace line 156's second sentence with: `The mark is taken on each set apart, premise-out questions left out; a question counts when both judges mark it well or partly, a split across that line goes to a third fresh judge, and a question is contradicted when two of the judges say so.` |
| 14 | Reviewer's sample: 40 lines, ten code pieces, five stories or labs | reasonable | matches 4.11's 40 and doubles the two-hourly review's code sample |
| 15 | Rain's upper bound on the crowd; named person within 10 game minutes | the upper bound contradicts FIT-G9 (M4); the 10 minutes are reasonable | 10 game minutes is 20 real seconds, a fair travel margin; say it is measured from the row's start, not from any sampled hour inside the row |
| 16 | A repeat: the same speaker saying the same words within 30 real minutes | slightly loose, and it disagrees with C1 | see S12 |
| 17 | Pictures' camera, hours and weather, and his look kept outside the verdict | reasonable | the camera ruling of 28 Oct and decision 46's bright spell; his look stays his |
| 18 | No open finding from lab notes that came in time; items 6 and 8 by fresh Opus checkers | reasonable | matches 4.5's notes rule and 4.8's "checks on Opus" |

## Point 6: the writer's contradictions

(a) DESIGN-QUEUE row 14 names production/lane/STAGE-1-PROMPT.md, while BUILD-METHOD 4.1 puts it in build-plan/.
- Judgement: BUILD-METHOD is the newer source (item 13d, revised 7 Dec) and the more specific one. Its guards also name these files: 4.4's guarded paths, 4.5's path to FINISH-1, and the cover and order scripts under tools/lane/build-plan/. The prompt is rightly in build-plan/.
- Fix: when ticking row 14, change its output cell to production/lane/build-plan/STAGE-1-PROMPT.md, and make sure the read-only guard's list names that path.
- Owner: advisor.

(b) No path is named for role briefs or scout notes; the writer used build/briefs/ and build/notes/.
- Judgement: sound choices. Both fall inside "the rest of build/", which 4.4 guards, and 4.8 wants notes outside the builder's paths.
- Gaps:
  - 4.6's list of the advisor's writes under the lease does not include scout notes;
  - no phase 0 item writes the four role briefs, though 4.11 step 3 and 4.12's calibration set need them;
  - gate.md would be builder-readable (S10).
- Fix: add both paths to 4.6's list for stage-1-build. Add "scout notes" to the advisor's writes. Add "the four role briefs, reviewed with the prompt" to phase 0 item 6. Keep the gate's attach instruction in the heartbeat task's own prompt.
- Owner: advisor.

(c) BUILD-METHOD 4.5's list of steps with no second route omits B9 and D3.
- Judgement: D3 belongs in the list. It proves no story or lab, its replay already runs twice, and the prompt's D3 block already says "Routes: none" (two seeds). B9 rightly keeps P: a stubbed pad opening the page and starting each drill is a valid perturbation.
- Fix: in 4.5, change "(A1 to A3, A4a, C12, D1, D2)" to "(A1 to A3, A4a, C12, D1 to D3; B9 takes only P)". No prompt change is needed.
- Owner: advisor.

(d) BUILD-METHOD 4.13 shows a subtitle alone until a prepared line's audio arrives, while RULINGS.md's 23 Sep line says a subtitle appears only with its audio.
- Judgement: a real clash on the words. The 23 Sep line sits beside the thinking-sound and audio-driven-mouth rulings, so its plain intent is sync: a voiced line's subtitle never runs ahead of or apart from its voice. Read literally, every line with no voice would show nothing: the crowd, Pauline's radio lines (which 4.13 says "stay subtitles"), and all of stage 1 until the PC files arrive. That would make talk unreadable.
- The prompt follows 4.13 at lines 118 and 197. Under the prompt's own order, RULINGS wins, and CLAUDE.md says a ruling is changed only with his word.
- Recommended question for him, one line: "Your 23 Sep subtitle ruling: keep it as meaning a voiced line's subtitle never shows apart from its voice, so lines with no voice file show text alone (recommended), or keep it word for word?"
- The build need not wait: A5 is built to the recommended reading, with a decision line.
- Owner: Jafar (his ruling's wording).

(e) canon.md and STAGES.csv S37 still say Tom, where the hero is Frank.
- Judgement:
  - The rename is his ruling of 24 Nov, which BLUEPRINT.md records (line 3, "the lead renamed Frank Nowak").
  - Canon's own rule of 16 Sep says a ruling that changes canon edits canon in the same batch.
  - work/CONTRADICTIONS.md's correction of 30 Nov says wip's canon and RULINGS already carry the rename. Only lane-2026-11's copies are stale (M3).
  - Separately, line 102's stale-line rule ("Tom reads Frank") covers stray text.
- Fix: copy wip's canon.md and RULINGS.md into this branch and the launch commit, and change STAGES.csv S37's "Tom" to "Frank". If wip's canon also still says Tom, apply his 24 Nov rename to canon in one batch, citing his pick and time. That is no new question. Ask him only if no record of the 24 Nov rename with his pick can be found.
- Owner: advisor.

(f) FIT-G9 says half the band in rain; BUILD-METHOD 4.9 says a quarter.
- Judgement: these are two different things.
  - FIT-G9 is the design figure, and the blueprint outranks helper files: in rain, counts sit inside the halved band.
  - The quarter is CHECKERS-PROVEN's empty-street detector, lowered from "half the table" after false alarms on a prototype (and "not re-run").
- Fix: the design figure becomes the test, and the quarter stays as a per-hour floor; M4 carries this into the prompt and FINISH-1. Also amend 4.9's routines floor to the same words.
- Owner: advisor.

(g) FIT-P18's one in four against 6.11.4's 43% of decided fights.
- Judgement: no contradiction; they count different things in different places.
  - FIT-P18 counts every fair two on one in the street, fights stopped by bystanders or police included. A careful player wins 29%, about one in four, and its standard is 15 to 35%.
  - 6.11.4 counts only fights decided between the men in a ring that has no bystanders: 29 / (29 + 39) = 42.9% in results.json.
- Two loose ends:
  - FIT-P18's own text still gives an older run's split (43% lost, 28% stopped), where CS-11 and results.json give 39% and 32%. The "43%" in FIT-P18 is a loss share, which invites exactly this confusion.
  - No step tests FIT-P18's town figure.
- Fix: S15 (name both figures in heading 3, add the town check at C25), and a keeper's note to bring FIT-P18's split in line with results.json.
- Owner: advisor.

(h) Blueprint 5.1.5 has no standard.
- Judgement: its standard line says "none yet", but its test line ("S: no identical pair in one frame; his eye") is enough for stage 1. C1b uses it.
- Fix: the verifier's C1b oracle defines "identical" in its own text as the same body, face, hair and clothes together (a first value, with a decision line). "His eye" stays with his look and outside the automatic verdict. The missing repeat-distance and variety rules go to BLUEPRINT-11 as a keeper's gap, not a builder's choice.
- Owner: advisor.

(i) BUILD-PLAN section 2 item 8 leaves the 90% mark's scope unset.
- Judgement: FINISH-1 rightly leaves premise-out questions out of the count (BUILD-PLAN section 1: they count neither way). Its other two choices are too loose.
  - "The lenient count" means the kinder judge's verdict (MEASURE-2026-12.md line 31), and the two judges disagreed on 19% of 1,165 questions. Since "partly" already passes, taking the kinder judge on top of that is double leniency.
  - Pooling lets the shortfall set swamp the 40 fresh questions. The shortfall set will be several times larger, and the 40 fresh ones are the best measure of holes nobody planned for.
- Fix: the replacement text in table 5, number 13. Each set must reach 90% on its own. A question counts when both judges mark it well or partly, and a split across that line goes to a third fresh judge, the same device FINISH-1 already uses for "contradicted".
- Owner: advisor. It is a first value, not canon, scope or money, and he may overturn it.
