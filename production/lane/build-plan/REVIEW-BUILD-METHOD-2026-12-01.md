# Review of BUILD-METHOD.md (design queue item 13d)

**Verdict: FAIL, 10 must-fixes.**

Fresh review, 1 December 2026, by Claude Opus 5.5. Read in full: BUILD-METHOD.md; DESIGN-QUEUE.md (run rules, rows 13c, 13d, 14 and the notes); BUILD-PLAN.md sections 1 and 2; REVIEW.md; STAGES.csv (all 790 rows, counted by script); NEW-STORIES.md (top, N01 to N06); ONE-SHOT-LOG.md; ONE-SHOT-CHECK-1 and 2; DEPTH-CHECK-2026-11-20-1316.md; ONE-SHOT-PORTING.md; CHECKERS-PROVEN.md; HIDDEN-CHECKS-SPEC.md; TECH-PLAN.md sections 2 to 9; EXPERIENCE-BOTS-v2 sections 2 and 7; VERB-BOOK.md (frame, pad, stage 1 core); ONE-SHOT-PROMPT.md S01 to S05; RECIPE-2026-11-26.md sections 1.6, 1.7, 1.9; RECIPE.md headings and the lessons of the week of 30 November. Not re-read: the seventeen web sources in BUILD-METHOD section 2 (I checked only that section 2 is consistent with itself and with the project files), FOUNDATION.md, OWED-DATA.md and RANKING.md (not in the zip).

The method is well grounded and most of its claims check out. It fails because several guards would not stop the faults they are listed against, the step list builds on systems that later steps make, the coverage table cannot see stage 1 work designed after 30 November, and unattended running (approvals, gates, restarts, allowance) is not settled.

---

## What checks out

- Counts against STAGES.csv: 790 rows; stage 1 is 459 rows placed "1" plus the five guards S37 to S41 placed "1,2,3", so 464. Eight CS ids appear twice (CS-08, CS-12, CS-17, CS-25, CS-29, CS-30, CS-31, CS-33). 131 stage 1 rows name S01 first. 20 stage 1 stories (S01 to S09, N01 to N06, S37 to S41). 22 candidate rules, 35 data-file rows, 8 laws, 3 signature moments (SM-01, SM-04, SM-08). Exactly seven rows name only later stories, and they are the seven the method lists.
- Shares in section 5 sum to 100 (A 22, B 12, C 56, D 10). All five feel labs are present (B1 to B5). All 15 stage 1 stories are covered by C1 to C12. Gates fall after B5, C4 (S05), C9 (S08) and C12 (N06), as 4.5 says.
- Section 3: all sixteen failures are real and correctly sourced, with the small exceptions in nits 4 and 5. Confirmed at: ONE-SHOT-LOG line 17 and checkpoints 1, 4, 15:18, 15:43, 17:18, 19:20, 21:40; CHECK-1 code parts 2, 3, 5 and faults 1 to 4; CHECK-2 sections A (S05), B (back.js, law.js) and C fault 1; DEPTH-CHECK totals ("2 of 12", "quick count called 10 of these 12"); TECH-PLAN 2 (491 cases, 217 dead rules, two police owners) and 7; REVIEW section 2 (44 and 75 minutes a story).
- The test door (screen, mix, perf from TECH-PLAN 8; places, road, control from EXPERIENCE-BOTS-v2 section 2), the hidden-check options (HIDDEN-CHECKS-SPEC "Where the checks live" 1 and 2), the fix-round limits (BUILD-PLAN section 1), the 20-of-18 guard (TECH-PLAN 7) and the bots as PC work (EXPERIENCE-BOTS-v2 section 7) are all cited correctly.

---

## Must-fixes

### M1. The guard for F16 repeats the cause of F16, and there is no fallback when no reading exists

Deciding files: BUILD-METHOD 3 (F16: "the reading came only from another session's rows"), 4.6 ("the newest main-session row on his page"), 6 (F16 row); RECIPE-2026-11-26 1.9 item 5; ONE-SHOT-LOG checkpoint 1 ("no newer reading").

The guard reads the allowance from the same place that went stale on 20 November. A Fable builder subagent may never see a reading at all. With no rule for a stale or missing reading, the build can run on blind, past 85% and into the share kept for him and other work on the account (DESIGN-QUEUE run rules: "keeping about 10% for him").

Change in 4.6, "Pause": add "A reading older than 60 minutes, or dated before the last reset, is stale. On a stale reading the conductor projects the allowance as the last reading plus elapsed hours times the measured rate (points per hour between the last two readings, or 11 an hour if there is only one, RECIPE.md lessons of 30 November) and pauses when the projection reaches 85%. With no reading at all since the reset, the conductor does not start a new step." In phase 0, add: "Name the reading's source and prove that the conductor can read it from a scheduled session." Change the F16 row in section 6 to match.

### M2. Unattended running is not settled: approvals, restarts after a crash, publishing

Deciding files: RECIPE.md "Lessons from directing the work, week of 30 November 2026" (a scheduled task asked for approval every hour; "Never start a job at night: its first approval sits unanswered"); RECIPE-2026-11-26 1.9 items 7 and 8 and "Failed" (a scheduled run may not start another; timers in an idle cloud container do not fire); BUILD-METHOD 4.5 (an hourly scheduled checker task), 4.6 (only a Monday 13:00 resume task), 4.7 (rows to his page), 5 (publishing the labs page and the build).

As written, the method relies on the exact pattern that stalled earlier work: an hourly scheduled task (which asked for approval every hour), work that starts at night when a gate is reached, and publishing and page writes from sessions nobody is watching. A crash on a Tuesday leaves the build stopped until the next Monday's reset, up to six days lost.

Change: add a phase 0 item "Unattended dry run", done in daytime before the build: create every scheduled task the build uses with its approval setting confirmed as automatic; fire each once; confirm that the conductor's resume, a push, publishing the labs page and writing a row to his page all finish with no approval asked. Any step that still asks is removed from the method or moved to a daytime job. In 4.6, replace "the advisor sets a scheduled task at the weekly reset" with "a cheap recurring gate (RECIPE-2026-11-26 1.9 item 7) checks hourly that the conductor's stop stamp is less than 30 minutes old, and restarts it through the resume section if not and if the allowance is under the line; the Monday 13:00 reset is one case of this". Delete the separate hourly scheduled checker task in 4.5 (see M3).

### M3. Whether the build waits for a gate is undefined, and a gate run is a second cloud job

Deciding files: BUILD-METHOD 4.5 ("Failures are mended before the next story step"; "a scheduled checker task looks for it hourly"); DESIGN-QUEUE run rules ("one cloud job at a time, never two"); HIDDEN-CHECKS-SPEC run step 3 (one browser at a time, every check four times).

If the build waits, it can sit for hours, or overnight, until a checker session notices the gate, runs twins four times per check one browser at a time, and returns. If it does not wait, two cloud jobs run at once, against the queue's rule and doubling the burn (RECIPE.md lessons: about 11 points an hour for two heavy jobs).

Change in 4.5: "At a gate the conductor pushes the pinned commit, writes the gate to STATE.json, and pauses the build (no builder runs). The conductor's last act before it stops fires the checkers' job (one cloud job at a time). The checkers' job writes the redacted record to build/GATES/gate-N.json on the build branch and, as its last act, fires the build's resume. A gate run that has not reported in 8 hours is skipped: the build resumes, the gate is marked 'not run', and it is re-run at the next gate together with the next one's twins." Then state the gate's cost in the shares, or say it is outside the builder's 100.

### M4. No bound on retries: a step that will not go green, or a finding that will not mend, stalls the build

Deciding files: BUILD-METHOD 4.1 ("no step starts before the one before it is committed and passing"), 4.5 ("Thin or fake is mended before the next story step"), 4.9 ("never stop for a question"), 4.10 (two-tries rule for fix rounds only); RECIPE section 0's tries rule as cited in 4.10.

With "never ask anyone" and no cap, a step the builder cannot pass, or a checker finding it cannot mend, leads either to an endless loop that burns allowance or to a halted build. (F13's "typed talk off the point" is a likely example; see S9.)

Change: add to 4.5: "Each step and each mid-build finding gets two builder attempts. After the second failed attempt the conductor records it in DECISIONS.md as set aside, with what fails. If no later step depends on it, the build moves on and the item goes into the hand-off. If later steps depend on it, the conductor writes a 'blocked' row to his page, pauses, and stops." Add the same cap to the two-hourly checker's findings.

### M5. The position-jump guard covers only people on screen, so it misses most of F5's cases

Deciding files: BUILD-METHOD 4.5 ("no person on screen jumped over 3 m in a tick"), 6 (F5 row); TECH-PLAN 2 (the guard "for a person on screen"; "People move only by walking along the street graph or by entering through a door"); CHECK-1 code parts 1 and 3 (Walsh moved across the map, Ron placed on the mat "when due"); CHECK-2 section B (courier "placed by assignment out of sight") and section C fault 1 (the constable 98 m away 8 seconds later).

Most of the staging found on 20 November happened out of sight. An on-screen guard would have passed it.

Change in 4.5 and the A1 row: "The position-jump guard covers every person, on screen or not: any change of place that is neither a walk along the street graph nor an entry through a door or a spawn point listed in data is a fault." Prove the guard against the four 20 November cases (Walsh, Ron, the courier, the constable) rebuilt as planted faults (see S8).

### M6. The step list builds on systems that later steps make

Deciding files: BUILD-METHOD 4.1 ("Nothing is built on a system a later step makes") and the section 5 table (C5 builds "the Ledger's pages"; C7 builds "the act menu, suggested lines for every act, the claim check, R20"); ONE-SHOT-PROMPT S01 step 4 (Tab for suggested lines, a typed line, a pad-only talk), S02 Must happen (the fare "shown in the Money page"), S04 (unanswered ask "written in the Ledger"), S05 ("Every step of the carry ... has its own Ledger line"; claim to the constable); VERB-BOOK "The stage 1 core" table (talk acts in S01, S04, S05; claim in S05); NEW-STORIES N02 ("binds from the first talk").

C1 to C4 need the Ledger's pages and the suggested-line act menu, but C5 and C7 build them. Either the early steps fail their tests or the builder builds those systems early and in a hurry, which is how F2 happened.

Change in the section 5 table: move "the Ledger's four pages (Open, People, Day book, Money) at the whole game's shape" and "the act menu, suggested lines for the acts S01 meets, R20, the pad route into talk" into C1. Add "the claim check" to C4 (S05's claim to the constable). C5 then reads "debts, the debt book, fronting up, street manners", and C7 reads "suggested lines for every remaining act, sums and third persons on the pad; proves N02". Re-weight the shares (C1 likely 9 to 10%, so split it under S1). Item 14 should then run one ordering check by script: for every step, every part id its proof story needs is built at that step or earlier.

### M7. The coverage table cannot see stage 1 work designed after STAGES.csv (30 November)

Deciding files: BUILD-METHOD 4.3 (one line for each of the 464 rows; orphans named in the hand-off); STAGES.csv (no lab rows; CS-23 stage 3, RT-10 stage 3; no verb rows); DESIGN-QUEUE 13c (the labs become a blueprint part in BLUEPRINT-06 or 08; look rules into BLUEPRINT-05) and 14 (gun range "built from the blueprint's gun rules (CS-23, RT-10, CS-31)"; fight ring "a knife"); VERB-BOOK (written 1 December; "The build reads data/verbs.json"; 50 core verbs; knives listed under "Left for later stages ... carried weapons (stage 2)"); BUILD-PLAN header (30 November).

The labs, which DESIGN-QUEUE 14 requires, are not a row, so cover_check cannot catch a missing lab or drill. The range builds two stage 3 rows and the ring builds a stage 2 verb, so the reverse trace will name that code as orphans. data/verbs.json and the 50 core verbs, the 13c look rules and any measure mends placed in stage 1 are also missing.

Change in 4.3: "COVERAGE-1.csv also carries, kind 'added after STAGES', a line for each part or data file that stage 1 builds and that STAGES.csv lacks: the feel labs part from 13c and each lab's drills; CS-23, RT-10 and the knife rows, marked 'lab only, town in stage N'; data/verbs.json and each of the 50 stage 1 core verbs; the 13c look rules; each measure mend (M1 to M12, 10b) the blueprint places in stage 1; OWED-DATA's stage 1 items." Add to cover_check.py: "fails if a blueprint part id, a verb id or a data file that the chapters place in stage 1 is absent from COVERAGE-1.csv", found by comparing the chapters and data/verbs.json with the table, not with STAGES.csv. Phase 0 must state that 13c is ticked (item 14 needs every item above it ticked), since the labs' part ids come from it.

### M8. Section 6 of the skeleton pastes design into the prompt, against items 13c and 14

Deciding files: DESIGN-QUEUE 14 ("the prompt never pastes the blueprint: it carries only the goal, the binding rules (canon, the content rule, the eight laws), the steps in order and each step's finish test, and for each step the blueprint part ids and data files"); DESIGN-QUEUE 13c ("the prompt then cites only the blueprint"); BUILD-METHOD 5 (heading 6, "Feel labs and the pad", 350 words of drills, data-row sources and a button map).

The lab drills and the pad's button layout are design. Once 13c lands they live in the blueprint and VERB-BOOK ("The pad, first values"), so copying them into the prompt creates the second, drifting copy that F12 names.

Change: replace heading 6 with "Feel labs and the pad: the labs part id from 13c and VERB-BOOK 'The pad, first values', read by part.py at steps B1 to B5 and C7; the prompt states only the binding rulings that are not in the blueprint, by id with one line each." Cut the B1 to B5 "Builds" cells to part ids. Also state at the top of section 5 that headings 0, 3, 4 and 7 to 10 are procedure, not design, so the reviewer can check item 14's "only" clause against the design content alone.

### M9. No regression replay between steps, although saves belong to their build

Deciding files: BUILD-PLAN 1 ("each stage changes the code the old saves were made on (a save belongs to its build)"); ONE-SHOT-LOG "In hand" note ("after any change to the game's code the chain is replayed from S01"); CHECKERS-PROVEN "False alarms" ("any code change can move a branch either way"); BUILD-METHOD 4.1 (each story "starts from a save an earlier one leaves"), 4.5 (a step runs only its own tests), 4.10 (full replay only in fix rounds), D2.

A step's story starts from a save made on an older build. A later step can quietly break an earlier story, and nobody sees it until D2. On 20 November the chain had to be replayed after every change.

Change in 4.5, step done: "the whole chain of stories done so far is replayed once from New game on the stepped clock, re-making every hand-over save on this build; any earlier story that now fails is mended before the step is done (M4's cap applies)." Price the replay: add a line to 4.7 and raise the C shares, or schedule the full chain at every gate plus each step's direct predecessors. Add TECH-PLAN 4's save-converter test (every story save loads after a version change) to A4's finish test.

### M10. Item 13d asks for primary sources read in full; 14 of the 17 were not, and section 7 says nothing is open

Deciding files: DESIGN-QUEUE 13d ("research first from a written list of questions, primary sources read in full"); BUILD-METHOD 1 item 7, 2.2 (14 sources "reader"), 2.4, 7 ("None now"); RECIPE.md lessons, outside readings entry ("a page-text read returned it whole").

The method is open about the gap, but it does not meet the requirement and does not route it to anyone. The findings that shape the method most (step size R4: S13, S14; fresh context per step R2: S1, S2, S12; gaming guards R5: S15) rest on condensed text.

Change: read S1, S2, S12, S13, S14 and S15 in full through a browser page-text read (or through the PC session) and correct 2.3 where the wording or figures differ, marking each as "whole". For any source that still cannot be read whole, add one line to section 7 asking him to accept the reader's condensation for that source. Confirm the unverified METR 80%-horizon line or delete it.

---

## Should-fixes

S1. **Steps over four hours.** At the top of the 46 to 72 hour band, A4, C1 and C4 (7% each) come to 5.0 hours, and C9 and C11 (6%) to 4.3, against 4.1's "never planned above four". Split C1 by its parts (world and crowd; talk and Ledger after M6), C4 into N05 and S05, A4 into deeds and things, and ties and reading.

S2. **Browsers.** 4.8 allows two at once, from TECH-PLAN 7. Later evidence says one: CHECKERS-PROVEN "False alarms" (two at once crashed pages twice) and HIDDEN-CHECKS-SPEC run step 3 ("one browser at a time"). For any run that decides pass or fail, use one browser, and do not let the two-hourly helper play while the conductor tests.

S3. **Frozen tests.** The hashes sit in STATE.json, which the builder's subagent can write. Check tests against the pushed "tests red" commit with git instead (`git diff <red> -- test/` must show only additions, or changes named by a decision line), forbid force-pushing, and have the conductor run the check.

S4. **The second route.** 4.5 lets the builder choose it, which keeps F3's cause ("The builder ... played one route each"). The conductor should pick it by seed from a fixed menu: another hour, night, pad instead of keys, Save and Continue mid-way, a reload before the consequence.

S5. **Hidden-check repository.** Under option 2 there are no hidden checks mid-build, so the four gates have nothing hidden to run. Either make creating the repository a phase 0 blocker with a named owner (the advisor), or say that under option 2 a fresh checker writes each gate's twins at the gate from the prose alone and keeps them in its own session until the stage's end.

S6. **Invariants undefined.** "The flows ledger balances" is not defined anywhere in the files read. Define it: total money across all holders is unchanged except by recorded flows, each with a source deed. Add an invariant for the other half of F8: every Ledger line traces to a deed record that Frank saw, heard or was told (TECH-PLAN 3, "The Ledger keeps only what Tom saw, heard or was told"), which catches stale seeded lines like Lee's and Dennis's. Write the test-door lint as an allow-list (launch, press, tick, save, restore, screen, mix, perf, places, road, control), not a block-list, since today's hook also offers goTo, person, read, job, fare and others (TECH-PLAN 8).

S7. **Guards run late.** The content, 1990-word, children, drink and gambling, no-marker and Frank-never-dies scans run only at D1 and at gates. They are cheap and should run at every step as invariants. Add a check that no gun exists in the town outside the range in stage 1 (DESIGN-QUEUE 14, "guns in the town itself stay stage 3").

S8. **Prove the new checks.** RECIPE-2026-11-26 1.7 item 4: each new check is proved on a control built to fail and one built to pass. Add to phase 0: cover_check.py, the leak scan, the test lint, the frozen-test check, the position-jump guard (M5) and each invariant, each caught on one planted fault and passing on a clean build.

S9. **Talk with no live voice.** Live voices run only on his PC (TECH-PLAN 10), and F13's "typed talk answers off the point" comes from the cloud's written-lines-only path. N02 step 7 (typed acts, same end state as the pad run) and R20 need a cloud path that reads a typed line into one act with no model call. Say what that path is, or that N02 step 7 is judged on his PC, so the builder does not try to reach a model API from the cloud at night.

S10. **Cost prior.** RECIPE.md's lessons of 30 November give readings of about 11 points an hour for two heavy jobs, one at maximum effort, and 17 an hour once. If a point is a percentage point of the weekly allowance (as the 85% line implies), one maximum-effort builder buys very roughly 8 to 15 builder hours a week. Stage 1's 46 to 72 builder hours would then take several weeks, before checker and helper costs, against TECH-PLAN 7's assumed 45 builder hours a week. Put this prior in 4.7 and in his two-hour question, and say what happens if he does not answer (the build goes on, which is option A).

S11. **CHECKERS-PROVEN's "must carry" list.** Its "In plain words" section lists what the prompt must carry: every menu and box worked by keys alone, sounds recorded only when they really play, the drawn head's turn, a warning that hidden twins replay by another route, after Save and Continue and at night, and the AI players' faults in today's build. Add these to skeleton headings 2 and 7. Add its second condition to 4.5: before each gate, list what already fails on the pinned commit from two runs.

S12. **Wrong attribution in section 1 item 1.** "Hidden checks caught about a third ... (4 of 14 certain)" should read "all the checkers together caught 4 of 14 fresh faults for certain (29%), 6 with two probable; play stories alone caught 3 of 14 (CHECKERS-PROVEN, catch-rate table)".

S13. **Lab drills.** The B3 row omits "careful or wild opponents" (DESIGN-QUEUE 14). B1 should name "pace, turns, tight rooms". Both belong in the labs part (M8), but the coverage table should carry each drill (M7).

S14. **Owed data timing.** DESIGN-QUEUE 14 asks for OWED-DATA's stage 1 items to be filled "before the prompt is written". Phase 0 says "before the build". Put the owed data first in phase 0 with "before item 14 writes the prompt".

S15. **Finish pictures.** The DESIGN-QUEUE notes (week inputs, item 3, 30 November) add three finish views for stage 1: a grey day, a bright spell after rain, a night. Add them to D2 and to FINISH-1.md.

S16. **Two conductors at once.** A scheduled resume can start while the old session is still alive. Use RECIPE-2026-11-26 1.9 item 7's stop stamp: the resume exits if a conductor stamped activity in the last 30 minutes.

S17. **The A1 trial is too narrow.** It should also prove that the conductor gets the result after its own turn ends while the builder works (RECIPE-2026-11-26 1.9 item 8: timers in an idle cloud container do not fire), and that a container restart mid-step resumes from PROGRESS.md with no lost commits.

S18. **Door contract incomplete.** A2 omits EXPERIENCE-BOTS-v2 section 2 item 5, the screen log at four frames a second, which the PC's judge scores from. Add it to A2's builds and its contract tests.

S19. **Five "data file" rows are documents.** Of the 35, data-sweep/DATA-SWEEP-2026-11-25.md, data-sweep/DATA-SWEEP.csv, economy/ECONOMY-DESIGN-2026-11-26.md, economy/PRICES-WAGES-1990.md, ai-brain/BRAIN-SWITCH.md and combat/COMBAT-SYSTEM.md are design or research documents, not files the game loads. "Data checks" cannot prove them. Home each where its content is used (for example combat at B3 and C9, economy at C5 and C6) with a play proof.

S20. **Story order.** 4.1 says "stories in BUILD-PLAN section 2's order", but C6 and C7 put N02 after S06, and BUILD-PLAN has N02 before S06. Both start from "S05 home", so this is harmless, but say so or follow the order.

S21. **"Twice and off the path" cannot apply to every item.** Finish-line items 3 (9 of 10 seeds), 6 (85% handled) and 8 (90% answered) are counts. Say in 4.5 that the rule applies to story checks and twins, and that the numbered items apply as written in FINISH-1.md.

---

## Nits

1. 4.3: "if any step's shares do not sum to 100" should be "if the steps' shares do not sum to 100".
2. 4.3's draft split (334 by story, 20 stories, 71 by kind, 22 candidate, 17 by hand) cannot be reproduced exactly from STAGES.csv. My count gives 336, 20, 73, 22 and 13, depending on how rows that name both a story and a 9.x or OUT id are classed. The total of 464 holds either way. Name the draft file's path and its rules.
3. DESIGN-QUEUE 13d names "RECIPE chapter 0b" as an input. Neither RECIPE.md nor RECIPE-2026-11-26.md in the zip has a 0b. Say which section was read in its place.
4. F6's evidence for S05's changed check is ONE-SHOT-LOG 21:40 ("Story changes ... S05's cab drives home by the long way"), not 15:18 or 15:43.
5. BUILD-PLAN 2 says 21 of 24 candidate rules touch stage 1; STAGES.csv gives 22 (R16 is absent). The method follows STAGES.csv; say so.
6. TECH-PLAN 2 and 9 still say 60 seconds a game hour and "Tom". List these as known stale lines in heading 3, so the builder does not spend decision lines on them.
7. The weekly line is 85% here and about 90% in the DESIGN-QUEUE run rules. Say that 85% is deliberately lower to allow for the readings' lag.
8. Name the build branch. "Never to wip or main" leaves it open.
9. Phase A's 22% (about 10 to 16 hours) is below BUILD-PLAN 2's plumbing plus foundation (4 + 10 to 16 hours). If the light rules move into the C steps, say so.
10. 4.6 lists "test hashes" in STATE.json. After S3 these become the "tests red" commit ids.
