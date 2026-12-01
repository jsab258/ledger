# Item 10, the measure: state

AWAITING RE-CHECK (1 Dec 2026; second settlement done after the first re-check, MEASURE-2026-12.md section 10 "Second settlement"). The fresh review (REVIEW.md) failed on 3 must-fixes and 14 should-fixes; all three must-fixes and should-fixes 1 to 13 are settled and recorded in MEASURE-2026-12.md section 10 (14 recorded, no change). Not ticked; no end row yet. A fresh re-checker reads REVIEW.md, MEASURE-2026-12.md section 10, and the changed files (step4/COMBINATION-TESTS.md test 1; step3/SIX-STYLES.md runs 3, 4 and 6; step5/PAPER-CHAOS.md X-K03; step1/RECONCILED.csv owner columns; the measure lines for M1, M3, M8 and M10 in BLUEPRINT-03, -02, -06 and -01; the new pointers in FOUNDATION B.4, B.5, BLUEPRINT-06 6.2 point 7 and BLUEPRINT-12 decisions row 3) and checks each settlement against the review and the blueprint, writing REVIEW-RECHECK.md (PASS or FAIL).

Newest allowance reading: 37% at 01:08 (the whole account's).

## Done
- Start row 2026-12-01-0108-start-q10.
- Step 1: 1,165 shortfall questions re-run by 22 fresh Opus judges (two per batch, B01 to B11); reconciled by rule in step1/RECONCILED.csv (strict: 534 closed, 598 partly, 22 missing, 11 contradictory; lenient: 729 closed, 429 partly, 7 missing).
- Step 2: 40 blind questions (fresh Sonnet writer, no file seen), two fresh Opus judges; miss rate 27.5% strict, 15% lenient, target under 5% (not met).
- Step 3: six styles on paper (step3/SIX-STYLES.md), 92 steps, no break left after M7 to M9.
- Step 4: both combination tests pass with no special case after M1 to M6 (step4/COMBINATION-TESTS.md).
- Step 5: paper chaos, 105 fresh schemes, 99 handled before mending (94%), 104 after M10 to M12; X-K03 (gas in a home) open, routed to item 10b (step5/PAPER-CHAOS.md).
- Step 6: production/lane/blueprint/questions/MEASURE-2026-12.md written; mends M1 to M12 written into the chapters after all judges finished (MENDS.md; M7, M10 pending his word); 14 regression rows; DESIGN-QUEUE.md rows 10b (the follow-up) and 13b (Danby's canon line) and a note.

## The fresh review (step 7): what to give the reviewer (Opus 5.5, a new session that has seen none of this)

Files to review:
1. production/lane/blueprint/questions/MEASURE-2026-12.md (the evidence).
2. measure-2026-12/step4/COMBINATION-TESTS.md (both traces and mends M1 to M6).
3. measure-2026-12/step3/SIX-STYLES.md (the six playthroughs and M7 to M9).
4. A sample of 20 judgements from measure-2026-12/step1/RECONCILED.csv: take every 58th row from row 1 (20 rows), each with the question in step1/Bxx-questions.csv and both judges' rows in Bxx-judge-a.csv and Bxx-judge-b.csv.
5. The twelve "Measure (item 10, 1 Dec 2026):" lines in BLUEPRINT-01, -02, -03, -06 and -12 (grep for that heading), against MENDS.md.

Sources to check them against: the blueprint (BLUEPRINT.md, BLUEPRINT-01 to -12, foundation/FOUNDATION.md), the story lane (production/lane/story/paper/SPINE-CARDS.md and scenes), canon.md and RULINGS.md on wip read-only (git fetch --depth 1 origin wip; git show FETCH_HEAD:canon.md, FETCH_HEAD:RULINGS.md), production/lane/helper/JAFAR-DECISIONS-28-29-NOV.md, production/lane/build-plan/NEW-STORIES.md (N19, N20 as his tests' story form), and the brief production/lane/queue-briefs/Q10-the-measure.md (steps 1 to 7 and the pass line).

Questions to ask:
- Does each step of both combination traces cite a part that really says what the trace claims? Is any step a special case, or a seam marked H?
- Are M1 to M6 general rules within canon and his rulings (courting women only for Frank; a date, never anything sexual; violence by the fight rules; decision 3 kept as he answered it)? Does any mend contradict an existing part?
- In the six playthroughs: is any step marked H that the cited part does not cover? Is any break hidden? Is the talker run truly by pad alone? Do the styles reach the closes claimed by RT2-04?
- For the 20 sampled judgements: is the reconciled strict verdict right against the blueprint at commit 8bd8bdc0 (before the mends)? Are the owner and rule right?
- Are the counts and the miss rate in MEASURE-2026-12.md computed as stated (strict and lenient definitions) and honestly reported, shortfalls first? Is the pass line applied as the brief states?
- Are M7 and M10 rightly carried as his to decide? Is anything else his that is not marked?
- Plain words, British spelling, no em-dashes, no italics, content rules.

Reviewer writes: measure-2026-12/REVIEW.md (PASS or FAIL, must-fixes numbered, should-fixes), and nothing else.

## Next (when called back)
- Settle every must-fix; record in MEASURE-2026-12.md section 10.
- If it passes: tick item 10 in DESIGN-QUEUE.md (with 10b open), RECIPE.md lines, end row (Fired: nothing; next unticked: 10b, then 14).

## Files written
HELPER-JOBS.md; STATE.md; MENDS.md; step1/ (JUDGE-BRIEF.md, B01 to B11 questions, SHORTFALL-LIST.csv, RECONCILED.csv; judges' files by the night job); step2/ (BLIND-QUESTIONS.csv and judges' files by the night job); step3/SIX-STYLES.md; step4/COMBINATION-TESTS.md; step5/PAPER-CHAOS.md; ../MEASURE-2026-12.md.
