# Item 10, the measure: fresh review (step 7)

Verdict: FAIL, with three must-fixes. All three are small: a wrong step count in test 1, a wrong lenient owner column, and one playthrough whose steps 10 to 12 do not follow from the rules they cite. None of them changes the headline result. The pass line still holds on the mended rules, and the miss rate still misses its target.

Reviewer: Opus 5.5, a fresh session that had seen none of the author's work, 1 Dec 2026. I read MEASURE-2026-12.md, STATE.md, MENDS.md, step3/SIX-STYLES.md, step4/COMBINATION-TESTS.md, step5/PAPER-CHAOS.md (its summary and fail rows), step1/JUDGE-BRIEF.md, every step 1 and step 2 CSV, the brief Q10-the-measure.md, the twelve mends as written into the chapters (commit 27e2685b), and the blueprint at 8bd8bdc0 for the parts the traces and the sampled judgements cite. I read canon.md and RULINGS.md from wip read-only, and JAFAR-DECISIONS-28-29-NOV.md. I made no web reads.

## What I checked and found sound

- Counts recomputed from the CSVs by script. These all match the file: the 1,165 total; strict 513 well, 21 out, 598 partly, 22 missing, 11 contradictory; lenient 692 well, 37 out, 429 partly, 7 missing; 948 agreed and 217 split; the strict owners (247, 165, 100, 66, 48, 5); the 137 rows both judges call short and "rule now"; the moves from the old verdict; the split by source file; and every judge verdict copied into RECONCILED.csv. One row, K4-09 (out against well), is ordered with "out" as the worse verdict, which changes no count.
- Step 2 recomputed: judge a 32 well and 8 partly, judge b 29 well and 11 partly. Any shortfall: 13. Strict: 11. Lenient: 6. The ids are as listed, and 27.5% and 15% are right on the stated definitions.
- Step 5 summary: 105 distinct schemes, 6 fails on seams 10 to 12, 99 passed before mending. Fifteen MEASURE rows are in CHAOS-REGRESSION-2026-12.md.
- The six playthroughs' totals: 92 steps, 90 H and 2 G, per run as tabled. Test 2's re-trace: 20 H and 2 G of 22.
- The seams are real at 8bd8bdc0. Each trace calls something a seam, and the old text bears it out:
  - 3.2.8 rule 1 defines courting only between Frank and one woman.
  - G14 rule 5's suspicion is for keys only.
  - BLUEPRINT-12 decisions row 3 has no shape.
  - 2.5.4's street on edge needs three deeds on one street in two days, and 2.1.1's held cause covered only the missing and the dead.
  - CS-27's "cases that touch" covers only a death or a missing person.
  - 2.10.6's second "avenges if he holds a name", with no line for a second who was party to the fall.
  - 6.2 point 7 offers amounts "up to what he carries".
  - 3.1.7 rule 4 played a lapsed card's state only "where that person is gone".
  - RT2-04 reads "business" as the firm alone.
- Test 2 depends on Craig Fewson's greed. His data (people/craig_fewson.json) gives greed 0.7, so the branch where he offers terms is right under M6.
- His decision 30 is kept. The chair still passes to the named second, and M6 only says whom that second may hold as a name.
- Test 2 step 8 relies on 2.6.3's identification line. The line exists (album, parade, street identification).
- No special case in either test or in any run. M4, M5 and M12 are shaped by the robbery case, but each is written for every harm or case of its kind, and each names its law and rules.
- M7 and M10 are rightly carried as his: M7 touches the endings, and M10 adds a new kind of killing, which falls under violence and menace. Section 9 lists both, with his ruling of 30 Nov on 10b.
- The canon line on Danby is rightly sent to the PC builder (13b), not edited here.
- No em-dashes in MEASURE-2026-12.md, MENDS.md or the step files. British spelling. The content rule is kept in the traces: a date, never anything sexual; nothing of alcohol, gambling or children.
- The brief's steps 1 to 6 were each done and are honestly reported. This includes the imperfect blinding, the judges who did not read canon on wip, the paper-only limits, and the fact that the session had no Agent tool. The pass line is applied as the brief states it: tests and playthroughs, with the miss rate reported either way. Shortfalls come first.

## The 20 sampled judgements

I picked 20 across all eleven batches and step 2, and checked each strict verdict, owner and rule against the blueprint at 8bd8bdc0:

- Step 1: N-GTA03 and N-SPE32 (B01), N-ROL18 (B02), N-STR48 (B03), N-NOV14 and N-ACC16 (B04), N-EXP35 and W-Q058 (B05), W-Q170 (B06), K1-09 (B07), B5-A1-06 and B4-A2-06 (B08), B5-A3-04 (B09), WG-PT22 and WG-HB01 (B10), WG-PC08 and WG-CH24 (B11).
- Step 2: BQ02, BQ05 and BQ14.

All 20 strict verdicts stand against the blueprint. Some examples:
- N-SPE32 partly: no rule disciplines or moves an officer.
- N-ROL18 and K1-09 partly, data: the label table L01 to L21 has no row for refusing a bribe or for an insult.
- W-Q058 contradictory: 1.2.9's standard says a respray "clears the police's noted plate", against G13 rule 4's "never a tie already made". Judge b's well is too kind, and the strict count is right to take a.
- B5-A1-06 well: G13 rule 4 and B.1 say notes are never traced.
- BQ05 partly: no act or door state for nailing a door shut.

One owner is arguable: N-EXP35 (a loft of old dispatch books). The strict owner is "story lane", taken from judge a. Judge b's "loops" fits his ruling of 24 Nov better (content gaps go to the loops). See should-fix 2.

## Must-fix

1. Test 1's second-trace count is wrong.
   - Where: step4/COMBINATION-TESTS.md, the line under the second trace of test 1 ("16 H and 3 G of 19"), and MEASURE-2026-12.md section 1 ("the paid woman's lure is 16 H and 3 G of 19 steps").
   - Evidence: the 19 rows mark G only at steps 1 and 16. Every other row is H, which gives 17 H and 2 G.
   - Fix: write 17 H and 2 G in both places. If a third G was meant (step 5 or step 14, say), mark it in the table instead.

2. The lenient owner column in section 2.2 does not follow the stated method.
   - Where: MEASURE-2026-12.md section 2.2, the owner table's "Lenient" column (161, 125, 68, 53, 26, 3).
   - Evidence: section 2.1 says "the owner and rule come from the judge whose verdict was taken". The printed column instead counts RECONCILED.csv's owner field, which holds the strict judge's owner, over the 436 lenient shortfalls. Taking the owner from the judge whose lenient verdict was used (judge a's owner on agreeing rows, as RECONCILED does) gives: rule now 157, loops 124, data 70, story lane 55, measure 27, him 3.
   - Fix: print those numbers, or restate the method for the lenient column so the printed numbers follow from it.

3. The patient run's steps 10 to 12 do not follow from the rules they cite.
   - Where: step3/SIX-STYLES.md, run 6, steps 6 and 10 to 12.
   - Evidence, the Fridays:
     - Step 10 has the licence off a fortnight, back on Friday 30 November. C-340, as closed by item 7, makes a suspension last at most a fortnight, until the hearing.
     - Step 11 then has "three missed loan Fridays while the licence is off", the third miss being what lets the bank take its security (2.7.11: one letter, two letters, then the security taken).
     - A suspension of at most a fortnight ending on 30 Nov covers at most the Fridays of 16 and 23 November. The third miss needs a cause the trace does not give.
   - Evidence, the security:
     - 2.7.11 says the loan names its security when it is signed. Step 6 names none.
     - Step 12 says Frank "still holds the grocer's lease through the nominee". If the loan paid for that lease, the bank has just taken it.
   - Fix: replay steps 6 and 10 to 12.
     - Name the loan's security.
     - Give the third missed Friday its cause by a rule (for example, the book short after the suspension), or fewer missed Fridays and the bank's letters only.
     - Then check that seam 9 still arises. It should: the off-map Ironside share alone is a holding beside the firm.
     - Correct run 6's counts if the steps change.

## Should-fix

1. Rule counts in section 2.2 mix two ways of counting.
   - Where: MEASURE-2026-12.md section 2.2, the "rule now" by-rule list.
   - Evidence: G15 is given as 18, which counts the row "G15;R15". Read the same way, G13 is 16 (not 15), G04 is 7 (not 5) and G01 is 6 (not 5). Read as exact strings, G15 is 17.
   - Fix: choose one reading, recount, and state it.

2. The owner on agreeing rows is always judge a's, and this is not said.
   - Where: step1/RECONCILED.csv and MEASURE section 2.1.
   - Evidence: on 415 agreed shortfall rows the owner matches judge a every time. On 106 of them judge b gave a different owner. The owner tallies therefore carry judge a's lean (example N-EXP35).
   - Fix: state the convention in 2.1. Better, give item 10b the 106 rows as owner-disputed.

3. Section 2.3's account of the 22 missing rows is inexact.
   - Where: MEASURE-2026-12.md section 2.3, "Four are build-level" and N-ROL02 "is recorded as out".
   - Evidence: on the strict count N-ROL02 is missing (judge a missing, judge b out), owner "rule now", class build, and it is one of the 22. N-ACC41, N-ACC43 and N-ACC46 are class build too, though owned by the loops.
   - Fix: say five are owned "rule now" (N-ROL02 among them, out in judge b's reading only), and that three more are class build with owner loops.

4. Section 1 does not say that the patient run's pass rests on a mend still pending his word.
   - Where: MEASURE-2026-12.md section 1.
   - Evidence: run 6's step 13 is "H (pending his word)" on M7.
   - Fix: one clause. If he picks a fourth ending state, the seam is mended that way instead, and the run still has no break.

5. M3 adds a rule against forgiveness that no law carries.
   - Where: BLUEPRINT-02 2.5.2, M3's line: "B.3's heaviest trusted mark with everyone who holds it (law 3: never forgiven by a head)".
   - Evidence: law 3 (FOUNDATION A.1) says nothing of forgiveness. B.3 rule 5 forgives any mark once it is answered by amends and followed by two quiet weeks.
   - Fix: write it as a stated exception to B.3 rule 5, with its reason (decision 3's "heaviest deed"), or drop the clause.

6. M8 is not quite at parity with typed talk.
   - Where: BLUEPRINT-06 6.2, M8's line.
   - Evidence: the line says a pad promise "runs to any sum a typed promise could name", then caps it at five times last week's takings. RT-14 reads a typed promise at any amount. His ruling of 25 Nov (advisor 399) gives pad players typists' powers.
   - Fix: apply the same cap to typed promises, or say that above it G03 always disbelieves the promise, whichever way it was made.

7. M1's "any adult pair the rules let court" is not defined.
   - Where: BLUEPRINT-03 3.2.8, point 16.
   - Fix: say which pairs it means (point 2's unattached rule, a man and a woman), so the line cannot be read as widening his "women only" ruling of 25 Nov (advisor 383). That ruling and his decision 8 are read only for Frank.

8. M10's gas tap may not be plausible for 1990 Britain.
   - Where: BLUEPRINT-01 1.3.7, M10's line, and X-K03.
   - Evidence: by 1990 British mains gas was natural gas, not the poisonous town gas of earlier decades. A gas tap's real dangers were explosion and fire, or carbon monoxide from a faulty appliance. This comes from the reviewer's own knowledge and was not checked at source.
   - Fix: check at source, then word the gas row as fire, explosion or a fume from a faulty appliance. Canon's pillar asks what a person could plausibly do in Britain in 1990.

9. Test 1 step 14 cites the wrong decision for "shown only if Frank is there".
   - Where: step4/COMBINATION-TESTS.md, test 1 step 14.
   - Evidence: his decision 4 (BLUEPRINT-12 row 4) is about a false rumour that gets a man beaten. Here the beating comes from a held suspicion.
   - Fix: cite the general rule that carries off-screen harm, or say the decision is read by analogy.

10. The MENDS register names places the mends never reached.
    - Where: MENDS.md, rows M2, M3 and M11.
    - Evidence: no line was written into FOUNDATION B.4 or B.5. BLUEPRINT-12's decisions row 3 still points only at 3.5.5 and 2.11.2.
    - Fix: write the pointers, or correct the register. Also align MEASURE section 7's table with MENDS: M8 sits at 6.2 point 7, and M10 also has its pointer at G19.

11. Two runs leave a close or a branch open.
    - Brute run, step 13: it takes only the branch where the case collapses. The reason given ("for want of the bought constable's evidence") is unclear after step 8, where his bought constables drop him. Trace the trial branch to its close as well (his ruling of 25 Nov: a guilty verdict leaves a way back).
    - Schemer run: its close is never named (the summary says only "by the friendships"). Name it.

12. Test 1 traces only one of the two cases his question asks about.
    - Evidence: his question names a rival or a rival boss. The trace covers only the second, Craig.
    - Fix: one line on the boss variant (Danny's draws as data under M1; his routine always in company, so the lure meets G12 and fails more often).

13. The 18 missing rows owned by the loops are kept only in RECONCILED.csv.
    - Evidence: the brief's step 6 says "anything found missing is added to DESIGN-QUEUE.md as a row, never kept elsewhere".
    - Fix: add a pointer row, or a line under item 10b naming where the loops' share is kept.

14. A small slip in STATE.md.
    - Evidence: the sampling rule in STATE.md ("every 58th row from row 1") gives 21 rows, not 20.
    - Fix: none needed for this review. Noted only.

## Mends against canon, his rulings and his decisions

None of M1 to M12 contradicts canon.md or RULINGS.md on wip, or decisions 1 to 18:
- M1 keeps Frank's courting to women only, and keeps it to a date.
- M3 keeps decision 3 as he answered it (a killing at a peace talk is read as the worst killing).
- M6 keeps decision 30.
- M9 keeps "nothing ends a playthrough halfway".
- M11 keeps canon's one camcorder, the bank as the only CCTV, tape recycled weekly, and decision 25 (no hidden devices).
- M10 keeps canon's "no cruelty as spectacle" and is carried for his word.

Should-fixes 5 to 8 are matters of wording inside the blueprint and of period plausibility, not breaches.

## Re-check

Verdict: FAIL. Two must-fixes remain, both opened by the settlements themselves: (A) the brute run's close now gives a reason for the business failing that C-340 and RT2-04 deny; (B) X-K03 is marked pass on G18, which has no gas and no explosion. All three first must-fixes are settled.

Re-checker: Opus 5.5, a fresh session that had seen none of the work, 1 Dec 2026. I read this review, MEASURE-2026-12.md (sections 1, 2, 7, 8 and 10), STATE.md, MENDS.md, the changed step files, RECONCILED.csv and the 22 judges' CSVs, the diff from 49d36ca7 to ce9299d3, and the blueprint parts the replayed and new steps cite (2.7.9 to 2.7.11, RT2-18 with C-340, RT2-04, 3.1.4, 3.1.7 rule 20, LH-07, LH-09, G18, FOUNDATION B.3 to B.5, BLUEPRINT-06 6.2 and RT-14, BLUEPRINT-12 decisions row 3, the people and routines data). I read canon.md and RULINGS.md from wip read-only, and JAFAR-DECISIONS-28-29-NOV.md.

Recomputed from the files by script:
- Test 1's second trace: G at steps 1 and 16 only, 17 H and 2 G of 19. No "16 H and 3 G" is left anywhere.
- Lenient owners, each taken from the judge whose lenient verdict was used (judge a where they agree): rule now 157, loops 124, data 70, story lane 55, measure 27, him 3, total 436. This matches section 2.2.
- Owner disputes: 106 agreed shortfall rows where the judges name different owners. All 106 are marked in RECONCILED.csv with the right owner_a and owner_b, and no other row is marked.
- Missing rows (strict 22): 5 rule now (N-ROL02, N-BUS04, N-BUS14, N-STE45, N-STE52), 3 loops with class build (N-ACC41, 43, 46), 13 loops with class content, 1 story lane. That makes 16 missing rows owned by the loops, not 18.

Must-fixes still open:
- A. Brute run, step 16 (step3/SIX-STYLES.md). It now reads "the business fails (the licence off after the killing charge's search)" on both branches. C-340 (closed 1 Dec) says a suspension lasts at most two game weeks and is never a revocation, and that RT2-04's "the licence stands" means "not revoked". RT2-18 says the licence is never lost for good. Car two stays on the board by RT2-06. So on branch a (the collapse) nothing in the trace fails the business. With no friend holding, RT2-04 then gives the Kingdom's plainer turn, not Burn Both. Fix: give the business's fall a cause by rule (for example a morning fallen, traced), or name the Kingdom's plainer turn for that branch. Then correct the summary line ("brute (Burn Both, both remand branches)") and section 4 if they change.
- B. M10 as narrowed, and X-K03 (BLUEPRINT-01 1.3.7; step5/PAPER-CHAOS.md). The line says "an open gas tap is a fire and explosion risk by G18". G18's ignition kinds (a) to (d) need a flame put to a fuel and name no gas, and no part of the blueprint models an explosion. X-K03's own row in PAPER-CHAOS still says "G18 (fire) do not cover gas", while its after-mending row marks it pass. Its "the neighbours smell it where data gives gas a reach" has no rule or data behind it. So the scheme is marked H on a seam, and step 5's "105 of 105 after mending" does not hold. Fix: either write gas from an open tap into M10's pending text (gas as a fuel in G18's ignition, and what it does when lit and when unlit), or return X-K03 to an open seam for item 10b and make the count 104 of 105 in step 5, section 6 and the summary.

The first review's items:
- Must-fix 1: settled. 17 H and 2 G in COMBINATION-TESTS.md and in section 1.
- Must-fix 2: settled. The column matches my recount, and section 2.1 now states the method.
- Must-fix 3: settled. Walked again against 2.7.11, C-340 and RT2-04:
  - the loan names the fourth car as its security, as 2.7.11 allows, and the lease is bought with book money (2.7.9, 2.7.10);
  - 16, 23 and 30 November 1990 are Fridays;
  - the two misses bring the bank's letter and its solicitor's letter (late 1 and late 2);
  - the books open at five on Friday 30 November, so the third miss (7 December) does fall after the close;
  - one fallen morning fails the business while the licence stands and a car is on the board, and seam 9 still arises.
  - Nit: C-340 dates the fortnight from Friday 16 November, while the trace and section 10 start it on the 17th. Either is inside the fortnight.
  - "The book is short" is a state the trace asserts, and it is plausible with no fares (RT2-18: no bookings), so it is not a special case.
- Should-fix 1: partly settled. The reading is now stated ("first rule named"). On that reading W-Q058's "G13 rule 4" counts under G13, which makes G13 16, not 15. The "30 more" is right only if that row is merged in this way, so the list is not yet consistent with its own reading.
- Should-fix 2: settled. The convention is stated, and the 106 rows are marked and given to 10b.
- Should-fix 3: settled. The five, the three and N-ROL02's split all match the CSV.
- Should-fix 4: settled. Section 1 and run 6 both say it.
- Should-fix 5: settled. "Never forgiven" is gone, and the mark is forgiven only by B.3 rule 5 (amends, then two quiet weeks). This is within decision 3 ("the heaviest deed").
- Should-fix 6: settled. The same cap applies to typed and built promises, and anything above it is always disbelieved by G03. This is at parity, as advisor 399 asks ("free wording adds colour, never power").
- Should-fix 7: settled. The pairs are named (an unattached man and an unattached woman, both adults), which matches advisor 383's "unattached" and decision 8, and the line says it widens nothing for Frank. Craig and Danny have no spouse row in data, so test 1 and its boss variant still run under it.
- Should-fix 8: partly settled. The poison-gas claim is gone and the period fact is marked unverified. But no research-list row exists for it ("for the research list" points nowhere), and the narrowing opened must-fix B.
- Should-fix 9: settled. Step 14 says decision 4 is read by analogy and names G10 (3).
- Should-fix 10: settled. The new lines sit inside FOUNDATION B.4 and B.5, under 6.2 point 7 and in BLUEPRINT-12 decisions row 3, and they carry no new rule. MENDS and section 7 agree on M2, M3, M8, M10 and M11. Nits remain:
  - section 7 leaves out M5's pointer at G15;
  - MENDS names 3.1.4 for M7, but the chapter has no M7 line under 3.1.4 (only under RT2-04).
- Should-fix 11: partly settled.
  - Brute: both branches are traced, but step 16 is must-fix A. On branch b the dates put the trial at or before the books' opening (remand before 16 Nov, committal on the eighth remand day, trial a game week later), so "a guilty verdict later" may come before the close. Rule 20 still carries the choice either way.
  - Schemer: its close is named, the Kingdom's plainer turn, but the reason given does not meet RT2-04's test. The talker at the caff and Terry are not among the principals (3.2.1). RT2-04 needs three of the nine, and a paid rumour or a lean on a witness is not one of the rackets RT2-04 and decision 9 mean. The plainer turn still follows by rule, because Danny's name is given at five and the best turn needs "nobody given to Ellis". Cite that instead.
- Should-fix 12: settled. The boss variant reads M1, G12, 1.3.8 and 2.10.5 with no special case. Danny's company at night is read from his routine's "holding court" at the snooker hall, which is a fair reading.
- Should-fix 13: settled as a pointer (DESIGN-QUEUE 10b), but the number is wrong. There are 16 missing rows owned by the loops, not 18 (my review's slip, copied into MEASURE sections 2.3, 8 and 10 and the 10b row). Correct it to 16.
- Should-fix 14: recorded, no change needed.

The changed mends against canon, RULINGS and his decisions:
- M1, M3 and M8 contradict none of them (advisor 383 and 389, decision 3, advisor 399).
- M10 keeps canon's "no cruelty as spectacle" and stays pending his word under violence and menace.
- The written pointers add no rule.
- No em-dashes, italics or American spellings in the changed lines, and the content rule is kept.

## Third check

Verdict: PASS. Must-fixes A and B are settled, every residue is settled, and the pass line as reported is honest. Only nits remain, listed at the end; none changes a count or a result.

Checker: Opus 5.5, a fresh session that had seen none of the work, 1 Dec 2026. I read this review, MEASURE-2026-12.md (all of it, section 10's second settlement closely), STATE.md, MENDS.md, step3/SIX-STYLES.md, step4/COMBINATION-TESTS.md, step5/PAPER-CHAOS.md, RECONCILED.csv, DESIGN-QUEUE.md, reviews/CHAOS-REGRESSION-2026-12.md, the diff from 599c8e1b to 04ca6e31, and the blueprint parts the changed lines cite (RT2-04, RT-01, RT2-18, C-340 in BLUEPRINT-11, 1.3.7's M10 line, CS-22, G18, G19's pointer). I read canon.md and RULINGS.md from wip read-only. No web reads.

Recomputed from the files by script:
- Six playthroughs: 15, 17, 16, 16, 15 and 13 steps, 92 in all; G only at the talker's step 17 and the schemer's step 4; each seam row re-played to H. 90 H and 2 G, as reported.
- Combination tests: test 1's second trace 17 H and 2 G of 19, test 2's 20 H and 2 G of 22, no X (special case) mark in either trace.
- Step 5: 105 scheme rows plus 6 re-traced rows; 6 fails (seams 10, 11, 11, 11, 12, 12); pass after mending 15, 14, 15, 15, 15, 15, 15, which is 104.
- Regression table: exactly 14 MEASURE rows (C1 to C6, P7 to P9, X01 to X03, X05, X06); no X04 and no gas row.
- RECONCILED.csv: 22 strict missing (16 loops, 5 rule now, 1 story lane); 631 strict shortfalls, 247 rule now; by first rule named, G15 18, G10 17, G13 16 (with "G13 rule 4" merged), G01 5, G04 5, and the listed rules plus those below five sum to 247.

Points:
- A, brute step 16 and its close: settled. The step no longer fails the business. It reads the business as standing by RT2-04's three terms: the licence stands (C-340: a suspension at most a fortnight, never a revocation; RT2-18: never lost for good), car two on the board (RT2-06), and the books hold (RT-01 grades from the book against the wash limit; the trace pushes no wash, and Sheila never washes over the safe amount unasked, 2.7.3). No friend holds, so RT2-04 gives the Kingdom's plainer turn on both branches. No unsupported cause is left.
- A, summary: settled. SIX-STYLES' summary reads "brute (the Kingdom's plainer turn, both remand branches)", and the run's counts (16 steps, 16 H) stand.
- B, X-K03 reopened and routed: settled. PAPER-CHAOS marks it "open: seam 12b, item 10b", and DESIGN-QUEUE's 10b row names gas in a home (X-K03, seam 12b) with its research row.
- B, 104 of 105: settled. Step 5, MEASURE section 6, STATE.md and the step 5 summary table all read 104 after mending. No "105 of 105" remains for this measure anywhere in the repository.
- B, M10's text: settled. 1.3.7's line now covers only what is swallowed, and breathing harm only as G18's smoke where a fire burns (CS-22). It says gas in a home is not modelled here. It no longer claims anything G18 does not cover.
- Residue, the loops' missing rows: settled. 16 in sections 2.3, 8 and 10 and in the 10b row; no 18 is left, and the CSV gives 16.
- Residue, G13: settled. 16 on the stated reading, and the list is now consistent with that reading.
- Residue, the research row for the gas fact: settled. It sits in MEASURE section 8 and inside the 10b queue row (1990 mains gas, natural gas throughout, read at source), marked unverified. There is no separate research-list file, so the 10b row is its home.
- Residue, the schemer's close reason: settled. Step 15 now gives RT2-04's own term: Danny's name given to Ellis at five, and the best turn needs nobody given to Ellis.
- Residue, the brute trial timing: settled. Step 13 says the trial may fall at or before the books' opening, that rule 20 carries his choice either way, and that a guilty verdict leaves an appeal (his ruling of 25 Nov).
- Pass line: honest. Both combination tests pass with no special case on the mended rules, and the six playthroughs run without a break. Section 1 says the patient run rests on M7, which is pending his word. The miss rate is reported as missing its target.
- Canon and RULINGS on wip: no new contradiction. The brute's close is one of canon's three. Leaving gas in a home open as a seam for 10b keeps the real-world agency pillar's question open rather than answering it against the pillar. M10 still keeps "no cruelty as spectacle" and stays pending his word. The licence lines agree with RULINGS' "the bank takes parts, each recoverable, never the firm".
- Style: no em-dashes, italics or American spellings in the changed lines.

Nits (no fix needed for this item):
- MEASURE section 10 keeps should-fixes 8 and 11 in their first wording ("fire and explosion risk by G18"; "both remand branches to Burn Both"; "the talker and Terry hold one of his rackets"), corrected only by the closing line "Should-fixes 8 and 11 read as amended here". Editing those two lines in place would be cleaner.
- G19's pointer still says "harm by what is swallowed or breathed", and 1.3.7's M10 header still lists X-K03 among its seams. The body is clear, so nothing turns on it.
- "31 rules below five" is 30 if RECONCILED's two spellings "L5 (R18)" and "L5 (R18" are one rule.
- PAPER-CHAOS's closing prose says "Three seams" while its table says "4 seams" (counting 12b), and calls X-K03 "expected all H" though it has no regression row.
- M7's text in BLUEPRINT-03 and SIX-STYLES still says "RT2-04 and 3.1.4", while MENDS now names RT2-04 alone.
