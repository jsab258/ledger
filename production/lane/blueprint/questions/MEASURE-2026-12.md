# The measure, December 2026 (design queue item 10)

1 December 2026 (Swiss time), cloud job, Opus 5.5. Brief: production/lane/queue-briefs/Q10-the-measure.md with the night overrides. Working files: questions/measure-2026-12/ (STATE.md, HELPER-JOBS.md, MENDS.md, step1/ to step5/).

## Shortfalls first

- The miss rate misses its target. Of 40 new blind questions, 11 have a gap that changes how the game is built in the view of at least one judge (27.5%, strict), and 6 have a shortfall that both judges find with at least one calling it build-level (15%, lenient). The target is under 5%. The design therefore does not close on this measure (his ruling of 30 Nov 15:10: the measure decides when design closes). Recommended (carried, pending his word): a follow-up item 10b runs before item 14 (added to DESIGN-QUEUE.md).
- The old shortfall list is far from closed. 1,165 questions were judged partly, missing or contradictory before. Taking the stricter of the two judges, 534 are now closed (513 well, 21 out) and 631 are still short (598 partly, 22 missing, 11 contradictory). Taking the kinder judge, 729 are closed and 436 still short. Of the strict shortfalls, 247 are owned "rule now" (a rule or record gap before stage 1), 165 loops, 100 data, 66 story lane, 48 measure and 5 him. 137 of the 247 are short and "rule now" in both judges' view.
- Eleven questions show seven distinct contradictions between parts, or between data and a rule (section 2.3). None is mended in this job; all go to item 10b, the PC or him.
- The two judges disagreed on 217 of the 1,165 questions (19%). The strict and lenient counts carry that spread; nobody adjudicated question by question.
- The blinding was imperfect, as reported by the night job. Several step 1 judges shared a scratchpad, and two overwrote each other's helper scripts. B02's judge a edited B04 judge b's script by accident, but B04 judge b checked that its CSV had been written before that and was unchanged (117 rows). B05's judge b saw a few lines of another judge's rows from a different batch. Several judges did not read canon or RULINGS from wip and relied on the blueprint's quotes. The step 2 writer saw no file (the night job saved its text).
- Paper only. The six playthroughs, both combination tests and the chaos check are traces on paper by this session, never played. Live replies, talk's share for a pure talker, the hour budget and tension per style, and the share of each ending stay for the built game's bots.
- Two mends touch his areas and are applied as pending his word: M7 (holdings beside the firm at the close) and M10 (harm by poison).
- This session had no Agent tool. The night job ran all 25 helpers in two rounds; the fresh review is still to come.

## 1. Does the measure pass?

The brief's pass line: the two combination tests pass with no special case, and the six playthroughs run without a break. Both hold on the mended rules.

- His two combination tests (step 4, step4/COMBINATION-TESTS.md) each failed the first trace on three seams, with no special case. Six mends at the rule (M1 to M6) close them. On the re-trace, the paid woman's lure is 17 H and 2 G of 19 steps, and the lone street robber is 20 H and 2 G of 22, with no seam, nothing missing and no special case.
- The six playthroughs (step 3, step3/SIX-STYLES.md) went ferry to close: ghost, talker by pad alone, schemer, brute, clean firm and patient. They found three seams, mended as M7 (pending his word), M8 and M9. After that, 92 steps: 90 H and 2 G, no break left, and every style reaches a close.

So the measure passes its pass line. The patient run's pass rests on M7, which is pending his word; if he chooses a fourth ending state instead, the seam is mended that way and the run still has no break. The miss rate is reported either way, and it misses its target (section 3).

## 2. Step 1: the shortfall questions re-run

### 2.1 Method

The shortfall list is every question judged partly, missing or contradictory in QUESTIONS.csv (691), QUESTIONS-WHOLEGAME.csv (234), angles/NEW-KINDS-QUESTIONS.csv (49) and angles/HUNT-QUESTIONS.csv (191), 1,165 in all. They went into eleven batches by area. Each batch was answered by two fresh, independent Opus 5.5 judges against the blueprint at commit 8bd8bdc0, before any of this job's mends were written in. The judges saw only the questions, never the old verdicts (brief: step1/JUDGE-BRIEF.md).

Reconciliation was by rule, not by a third judgement. Where the judges agree, their verdict stands. Where they disagree, the strict count takes the worse verdict and the lenient count the better; the owner and rule come from the judge whose verdict was taken (for the lenient column, the judge whose lenient verdict was used). Where both judges agree on the verdict, the owner and rule are judge a's (a convention, stated after the fresh review); on 106 of the 415 agreed shortfalls judge b named a different owner, and RECONCILED.csv marks them (owner_dispute, with owner_a and owner_b) for item 10b to settle. Every row, with both verdicts, is in step1/RECONCILED.csv.

### 2.2 Counts

| | Questions | Closed (well or out) | Still partly | Still missing | Contradictory |
|---|---|---|---|---|---|
| Strict (worse judge) | 1,165 | 534 (513 well, 21 out) | 598 | 22 | 11 |
| Lenient (better judge) | 1,165 | 729 (692 well, 37 out) | 429 | 7 | 0 |

The judges agreed on 948 questions (81%) and disagreed on 217.

By source file (strict, closed / still short):
- First pass, 691: 280 closed, 411 short.
- Whole-game, 234: 108 closed, 126 short.
- Hunt, 191: 116 closed, 75 short.
- New kinds, 49: 30 closed, 19 short.

Moves from the old verdict (strict):
- Partly to well: 413.
- Missing to well: 94.
- Missing to partly: 168.
- Partly still partly: 427.
- Missing still missing: 16.
- Partly to missing: 6.
- 10 newly contradictory.

What owns each remaining shortfall (strict 631; lenient 436, the owner taken from the judge whose lenient verdict was used, recomputed after the fresh review):

| Owner | Strict | Lenient |
|---|---|---|
| rule now (a rule or record gap that shapes the build) | 247 | 157 |
| loops (content and depth after the stage builds) | 165 | 124 |
| data (a value or row for the data step) | 100 | 70 |
| story lane (a card, scene or line) | 66 | 55 |
| measure (only play or measuring can answer) | 48 | 27 |
| him | 5 | 3 |

The "rule now" shortfalls by the rule they sit under (strict; counted by the first rule named in the row's rule column, so a row "G15; R15" counts once, under G15): G15 18, G10 17, G13 16, G16 15, G08 14, G20 13, G11 13, G12 12, G14 12, G03 8, G05 8, G19 8, G26 8, G02 6, R23 6, G01 5, G04 5, R21 5, G27 5, and fewer than five under each of 30 more. The police case and officers (G15, G16), rivals and crew acting (G10), objects (G13), ties (G08), the firm and businesses (G20), and marks and sight (G11, G12) carry the most. Each row's short line, rule and owner is in step1/RECONCILED.csv. They go to item 10b to triage, starting with the 137 that both judges call short and "rule now".

### 2.3 Contradictions found: 11 questions, seven distinct contradictions, each with its owner

1. Taking vans, lorries and police cars. data/vehicles.json bars it; 1.2.10 and GV7 open it (N-GTA12, N-GTA24, N-GTA37, N-GTA41). Under the laws, data sits below rules (FOUNDATION A), so 1.2.10 wins and the data step corrects vehicles.json. Item 10b also writes how a moving vehicle is stopped and hijacked.
2. A threat to a constable. WI-P08 says any threat brings an arrest on the spot, or ends a bought officer's arrangement; G05 lets a hook bite by stake against nerve (W-Q034, W-Q064). Item 10b: rule now.
3. When Ellis can be bought. 2.6.8 says at any time from cash; the frame says only on the night between; carol_ellis.json still says she cannot be bought (W-Q070). For the story lane and the advisor, under his ruling of 24 Nov (bribable at about £800, then £100 a week). Item 10b.
4. A bought Ellis's case. In the blueprint it cools at half pace (2.6.5); the lane's CAST has her logging every envelope, with the notebook as the case (WG-SY11). Story lane and item 10b.
5. Respray and plates. 1.2.9's standard has a respray clearing a noted plate; G13 rule 4 says it never does (W-Q058). Item 10b: rule now.
6. Fare demand. G20 and 2.15.3 move fares by what the town says of the firm; 2.7.5 says demand moves by one price rule and nothing else (WG-LT16). Item 10b: rule now.
7. Danby. Canon still calls Philip Danby a love interest; his decision 9 and 3.2.8 make him a friend only (W-Q216). The canon line is the PC builder's to write from his stored answer. A queue row is added.

The 22 still missing are mostly content for the loops. They include:
- mourning dress;
- weddings;
- the town feeding a man sleeping rough;
- a dog of Frank's;
- standing places in a room;
- a cab's cleanliness;
- three accessibility settings: spoken room descriptions, audio description and speech rate;
- tides;
- televisions;
- hospital capacity;
- the opening table for hours two to five;
- quiet stretches;
- decision 35's short opening.

Five are owned "rule now", all for item 10b:
- the other firm's radio traffic (N-BUS04);
- a private second radio (N-BUS14);
- riding hidden in another's vehicle (N-STE45, N-STE52).

- colds and wet clothes (N-ROL02): missing in judge a's reading and out by OUT-06 (no survival meters) in judge b's; item 10b settles which, recommended out.

Three more (N-ACC41, N-ACC43, N-ACC46: spoken room descriptions, audio description, speech rate) are class build but owned by the loops. The 16 missing rows owned by the loops are kept in step1/RECONCILED.csv, and item 10b's queue row points to them, so nothing missing is kept off the queue.

## 3. Step 2: forty fresh blind questions

A fresh Sonnet 5.5 writer, who saw no project file and none of the earlier questions, wrote 40 questions across 16 kinds (step2/BLIND-QUESTIONS.csv). Two fresh Opus 5.5 judges answered each against the blueprint at commit 8bd8bdc0, before this job's mends. Judge a: 32 well, 8 partly. Judge b: 29 well, 11 partly. Neither found anything missing or contradictory.

| | Count | Rate |
|---|---|---|
| Any shortfall, either judge | 13 (BQ01, 04, 05, 09, 11, 13, 14, 20, 24, 26, 31, 37, 38) | 32.5% |
| Strict miss: a build-level shortfall (owner "rule now") in either judge's view | 11 (BQ01, 04, 05, 09, 11, 13, 14, 24, 26, 37, 38) | 27.5% |
| Lenient miss: both judges find it short, at least one calls it build-level | 6 (BQ01, 04, 05, 14, 24, 38) | 15% |
| Target | | under 5% |

The six lenient misses, each now an item 10b row:
- BQ05: no act or door state for barring a door from outside (planks, nails).
- BQ14: a bought officer's superior opening an inspection outside the squad's week has no trigger or steps.
- BQ38: two sends that need one car. R15's "one order when claims collide" is cited in the chapters but its text lives only in the angles file.
- BQ04: a deliberate car strike has no seriousness row and is not told apart from an accident, so the car risks being a safer weapon than fists.
- BQ24: an idle crewman's own acts over weeks without orders.
- BQ01: whether a driver who waits for a passenger shares his deed, and how a stranger's 2 a.m. fare arises.

One judge only:
- BQ09: drift in a retelling.
- BQ11: lines when two people with different readings of Frank share a talk.
- BQ13: bail and the cost of a guilty verdict on a lesser charge.
- BQ26: rivals acting on each other while Frank is idle.
- BQ37: which events break into a standing talk. Both judges note the stale 3.6.1 line, and RT2-20 against 3.6.8.

The judges' notes also flag two scope lines:
- "no fines as a system" (2.6.7) against fines at the magistrates (2.6.9);
- 3.6.1's stale checklist line.

Against the earlier passes: 10% (first pass, 25 Nov), then 12% strict and 4% lenient (whole game, 25 Nov), now 27.5% and 15%. The method is stricter this time, because any build-level partly counts, not only gaps the earlier passes had not listed, so the numbers do not compare directly. On either reading the target is not met.

## 4. Step 3: the six styles on paper

step3/SIX-STYLES.md. The six:
- the ghost (N06);
- the talker (N15), by pad alone;
- the schemer (N18);
- the brute;
- the clean firm;
- the patient long-game player.

Each was traced ferry to close through the cards and the rules, with every step marked. Result: 92 steps, 90 H and 2 G after mending.

The three seams, and their mends:
- M8: the pad could not promise a sum above the cash carried. The builder now offers a promise's sum as typed talk does, weighed by G03 (law 8's parity).
- M9: a card lapsing while Frank is held named his own body. It now plays the state without him and is said at the next visit.
- M7: the ending rule's "business" was silent on holdings beside the firm. It now reads as Mickey's firm, and the close names the other holdings (pending his word).

The ghost, schemer and clean firm met no seam.

## 5. Step 4: his two combination tests

step4/COMBINATION-TESTS.md. Both pass with no special case after six mends:
- M1: courting runs between any two the rules let court. Frank's own courting stays with women only.
- M2: a man harmed at a place he was brought to holds whoever brought him as a suspect.
- M3: his decision 3 given its shape. A meeting under a recorded word of safety, broken by harm, is the heaviest of its kind; a lure carries no word.
- M4: the town walks in company after three harms to people alone after dark in the district within two weeks.
- M5: cases touch by two shared marks or one named man, at any age. Three make a series that moves the night rounds.
- M6: a second who was party to his head's fall holds no name for it, and decides by greed or splits his men.

## 6. Step 5: the paper chaos check

step5/PAPER-CHAOS.md. Seven temperaments, 15 new schemes each, 105 in all, none repeating the 315 already in the regression table. 99 of 105 were handled before mending (94%, above stage 1's 85% pass mark, on paper); after mending, 104 of 105. X-K03 (a gas tap opened in a sleeping man's flat) stays open: no rule models gas in a home, and it is routed to item 10b (re-check must-fix B). The griefer, the hoarder and the patient player met no seam.

The three mends:
- M11: the town's camcorder and the bank's camera as holders (recorders) by the sight map. They name no one, their tapes are records, and the camcorder runs only in its holder's hands.
- M10: harm by what is swallowed (poison), a row on the body table (pending his word); breathing harm only as G18's smoke.
- M12: cases also touch by a common firm, car or place, so burglaries timed off the radio's bookings bring an officer to the counter.

## 7. What was mended and where

All twelve mends are written into the chapters as lines headed "Measure (item 10, 1 Dec 2026):". This was done after all 24 judges finished, so every judge read the same text. Pointers sit under G06, G10, G12, G14, G15, G19 and G27, and there is a changelog entry. Register: measure-2026-12/MENDS.md.

| Mend | Where |
|---|---|
| M1 | BLUEPRINT-03 3.2.8 |
| M2 | BLUEPRINT-02 2.3.1; pointer at FOUNDATION B.5 and G14 |
| M3 | BLUEPRINT-02 2.5.2; BLUEPRINT-03 3.5.5; BLUEPRINT-12 decisions row 3 points to it |
| M4 | BLUEPRINT-02 2.1.1's held-cause line |
| M5, M12 | BLUEPRINT-01 CS-27; pointers at RT-13 and G15 |
| M6 | BLUEPRINT-02 2.10.6 |
| M7 | BLUEPRINT-03 RT2-04 (pending his word) |
| M8 | BLUEPRINT-06 RT-14; pointer at 6.2 point 7 |
| M9 | BLUEPRINT-03 3.1.7 |
| M10 | BLUEPRINT-01 1.3.7 (pending his word); pointer at G19 |
| M11 | BLUEPRINT-02, new part 2.2.7; pointer at FOUNDATION B.4 and G12 |

Fourteen regression rows were added to reviews/CHAOS-REGRESSION-2026-12.md: MEASURE-C1 to C6, MEASURE-P7 to P9, MEASURE-X01 to X03, X05 and X06 (X04 withdrawn after the re-check; X-K03 open for item 10b).

## 8. Added to DESIGN-QUEUE.md

- 10b (cloud), the measure's follow-up. It:
  - settles the seven contradictions of 2.3;
  - closes the six lenient blind misses, the five one-judge ones and the five "rule now" missing rows;
  - triages the 247 "rule now" shortfalls of step 1, the 137 both judges agree on first, mending at the rule;
  - closes X-K03's seam (gas in a home: a tap left open, fumes from a faulty appliance), or rules it out in character, after its research row;
  - settles the 106 owner-disputed rows and the 16 missing rows owned by the loops (step1/RECONCILED.csv), routing the loops' share to the loops' list;
  - then runs 40 fresh blind questions again with two judges.

  Evidence: questions/MEASURE-FOLLOWUP-2026-12.md. Estimate 12 to 16 hours. Recommended to run before item 14, pending his word.
- Research list (for 10b, primary sources, from the PC if the cloud cannot reach them): was British mains gas in 1990 natural gas throughout, so that an open tap risked fire or explosion and fumes came only from faulty appliances? (Raised by the fresh review from its own knowledge; unverified.)
- 13b (PC): canon's Danby line made "friend" from his decision 9 and 3.2.8 (W-Q216).

## 9. His to decide (each carried with the recommended option, pending his word)

1. Should item 10b run before stage 1's prompt (item 14), since the miss rate is 27.5% strict and 15% lenient against under 5%? Recommended: yes. It is the rule his ruling of 30 Nov sets: the measure decides when design closes.
2. M7: when Mickey's firm falls but Frank holds other businesses, does the close stay one of canon's three, with the town naming what he still holds? Recommended: yes. The alternative, a fourth ending state, is his alone.
3. M10: can poison harm a man, by the body table (sick in hours, the Infirmary, recovery or death by its row, read by doctors and the post-mortem, never shown as a spectacle)? Recommended: yes, as canon's real-world agency asks. The alternative is that no substance harms anyone and the world says so in character. Gas in a home is not part of this question: it stays open for item 10b.

## 10. Review

Three rounds (measure-2026-12/REVIEW.md): the fresh review FAILED with 3 must-fixes and 14 should-fixes, all settled or recorded (below); the re-check FAILED with 2 new must-fixes opened by the settlement (the brute's close; X-K03 passed on G18 without gas), settled in the second settlement (below); the third check PASSED (commit 841b0fb0), its five wording nits fixed in place (should-fixes 8 and 11 edited; G19's pointer and 1.3.7's header on M10; 30 rules below five; PAPER-CHAOS's seam count and X-K03's row; M7's locator "RT2-04, read with 3.1.4").

A fresh Opus 5.5 reviewer, who had seen none of this work, checked the evidence, the two combination traces, the six playthroughs, 20 sampled judgements across all eleven batches and step 2, and the twelve mends as written (measure-2026-12/REVIEW.md). Verdict: FAIL, with three must-fixes and 14 should-fixes, none of which changes the result. All 20 sampled strict verdicts stood, and every count was recomputed and matched except the two corrected below.

Must-fixes, all settled:
1. Test 1's second trace is 17 H and 2 G of 19, not 16 H and 3 G. Corrected in step4/COMBINATION-TESTS.md and section 1.
2. The lenient owner column did not follow the stated method. It is recomputed by taking the owner from the judge whose lenient verdict was used: 157, 124, 70, 55, 27, 3 (section 2.2).
3. The patient run's steps 6 and 10 to 12 did not follow from the rules they cite. Replayed in step3/SIX-STYLES.md:
   - the bank loan buys a fourth car and names it as its security, while the grocer's lease is bought with book money through the nominee;
   - the licence is off from 17 to 30 November, within C-340's fortnight;
   - two loan Fridays are missed (23 and 30 November), bringing two letters; the third would fall after the books open;
   - a morning still falls on the held-back night money, so the business does not survive;
   - seam 9 still arises, since the nominee's lease and the off-map share are holdings beside the firm. The run's counts are unchanged (13 steps, 13 H).

Should-fixes settled:
- 1. The rule-count reading is stated: first rule named in the row.
- 2. The owner convention is stated (judge a's on agreeing rows). The 106 owner-disputed rows are marked in RECONCILED.csv (owner_dispute, owner_a, owner_b) and given to item 10b.
- 3. The account of the 22 missing rows is corrected: five owned "rule now" (N-ROL02 among them), three more class build with owner loops.
- 4. Section 1 now says the patient run's pass rests on M7, pending his word.
- 5. M3's "never forgiven by a head" is dropped. The mark is forgiven only as B.3 rule 5 forgives any mark, so no exception to B.3 is made.
- 6. M8 is put at parity: the same cap for typed and built promises, with any promise above it disbelieved by G03 whichever way it was made (his ruling of 25 Nov 22:21).
- 7. M1 now names its pairs (an unattached man and an unattached woman, both adults, by point 2's rule) and says it widens nothing he ruled for Frank.
- 8. M10 is narrowed (as amended after the re-check): what is swallowed only, breathing harm only as G18's smoke where a fire burns; gas in a home is left open for item 10b with a research row on 1990 mains gas (unverified), and X-K03 reopened.
- 9. Test 1 step 14 now says decision 4 is read by analogy, and names G10 (3) as the rule that carries it.
- 10. The pointers are written (FOUNDATION B.4 and B.5, BLUEPRINT-12's decisions row 3, BLUEPRINT-06 6.2 point 7), and MENDS.md and section 7 are aligned.
- 11. The brute run traces both remand branches (the collapse, and trial with rule 20 and an appeal after a guilty verdict) to the Kingdom's plainer turn (as amended after the re-check). The schemer's close is named: the Kingdom's plainer turn, since Danny's name is given to Ellis at five and the best turn needs nobody given to Ellis.
- 12. The boss variant of test 1 is added (Danny in company at night; the lure fails more often or becomes two against two; no rule changes).
- 13. The 16 missing rows owned by the loops are pointed to from item 10b's queue row.

Recorded, not changed:
- 14. STATE.md's sampling rule gives 21 rows, not 20. The reviewer drew its own 20, so nothing turns on it.
- The reviewer also noted K4-09 (out against well) ordered with "out" as the worse verdict. It changes no count and is left as is.

### Second settlement (after the re-check, REVIEW.md "Re-check", commit 599c8e1b)

The re-check found the first three must-fixes settled and opened two new ones from the settlements. Both are settled here by the smallest honest fix.
- A. The brute run's close. No rule fails the business on a suspension: C-340 caps it at a fortnight and calls it never a revocation, RT2-18 never loses the licence for good, and car two stays on the board (RT2-06). Step 16 now reads the Kingdom's plainer turn on both branches, since no friend holds. The step 3 summary is corrected. The run's counts are unchanged (16 steps, 16 H).
- B. M10 and X-K03. No gas model is invented. M10 is narrowed to what is swallowed, with breathing harm only as G18's smoke where a fire burns. X-K03 (a gas tap opened in a sleeping man's flat) is reopened as seam 12b and routed to item 10b, with a research-list row for the 1990 natural-gas fact (section 8). Step 5 now reads 99 of 105 before mending and 104 of 105 after. Regression row MEASURE-X04 is withdrawn, which leaves 14 measure rows.

Also settled:
- The loops' missing rows are 16, not 18, everywhere (sections 2.3, 8 and 10, and the 10b row).
- G13 counts 16 on the stated reading, with 30 rules below five (two spellings of one law 5 row merged).
- The schemer's close reason is now the rule's own: Danny's name is given to Ellis at five, and the best turn needs nobody given to Ellis.
- The brute's trial timing: on the dates the trial may fall at or before the books' opening; rule 20 carries his choice either way, and a guilty verdict leaves an appeal.
- Section 7 adds M5's pointer at G15, and MENDS no longer names 3.1.4 for M7.
- The re-check's nit on C-340's start date (16 or 17 November) changes nothing; both fall inside the fortnight.

Should-fixes 8 and 11 above are edited in place to match. The measure's pass line still holds: the brute's close changed, but no break was added. The miss rate is unchanged.
