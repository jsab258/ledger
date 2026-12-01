# Item 10c: independent review

## Verdict: FAIL (three narrow must-fix items; the work is otherwise sound)

The book is faithful in the main, the numbers reproduce, the six gap rules hold and shortfalls come first. Three points must be mended.

## Must-fix

1. **build-plan/BUILD-PLAN.md section 1 against the pass itself.** Section 1 makes a premise needing an act the book lacks "premise out", counted neither way; the pass keeps its 71 "candidate" questions in the count (recount.py drops only the 13 "out"). Re-count with candidates dropped too (my run: strict missing 31 of 1,447, 2.1%; lenient 5 of 1,431, 0.3%; conclusions unchanged), or reword section 1 to separate candidate from out.
2. **A stage 1 act is missing: writing the line in the fare book.** BLUEPRINT-03's card "The line in the book (Tuesday)" has the schemer write a false fare and the talker the truth; SIX-STYLES run 3 step 1 plays it. write is stage 2; use only "works" the fare book; VERB-CANDIDATES rank 16 ("the books are Sheila's in stage 1") contradicts the card. Put the fare-book line in stage 1 core, or name the core row that makes it.
3. **VERB-BOOK.md, knock (C03).** Item 10b designed who answers a knock (BLUEPRINT-02 WI-P09 follow-up), at Stage 2. The row cites G14 and 2.2.6 instead and is stage 1 core, so stage 1's knock has no stage 1 answer. Cite that follow-up, bring it to stage 1, and match the row's "On screen" to it (speaks through the door first).

## Should-fix

- **Lift row omits planting.** 1.6.13 designs planting by the same press (his decision 12); the row omits it and VERB-CANDIDATES rank 23 lists it as a candidate.
- **Forge a paper (rank 17) runs against the design.** G13 and G21 say a passing hand "comes only through a forger"; B3-A3-10 and N-DET19 hold through an ask to a forger.
- **Prop up a person (rank 20, stage 3).** CS-16's 10b follow-up (4) designs the propped body and the fare's reaction at stage 2; name the act as designed.
- **Pad clashes.** crouch reads "right shoulder click (B by default)" though RB is guard; coat's Y held is also grab.
- **Evidence file, shortfalls.** "three designed acts missed" understates: planting, the knock's answer, the propped body and the forger route too.

## Checks in short

- A. 40 drawn (seed 20261201) held only 4 non-holds, so 4 more were drawn from non-holds. Agree 41 of 44 (93%); random 40 alone 38 (95%).
- B. walk, vault, wait, horn, chase, help up, coat, lift, give-thing, knock at source: eight faithful; lift and knock as above. give-thing is rightly a candidate, grounded in G07.
- C. Enough, but for the fare-book line (must-fix 2).
- D. All six close their class without contradiction; unverified points marked.
- E. recount.py reproduces RECOUNT.txt. Blind 40: strict 3 (BQ05, BQ18, BQ29) 7.5%, lenient 1 (BQ05) 2.5%, no premise out; tallies match.
- F. Yes, but for the missed-acts count.

## Sample

| Id | Verdict | View | Reason |
|---|---|---|---|
| N-ACC10 | holds | agree | in the book |
| N-GTA17 | cand. worn thing | agree | a mask is not in coat's garments |
| N-ACC24 | holds | agree | in the book |
| N-EXP32 | holds | agree | in the book |
| N-BUS23 | holds | agree | in the book |
| N-BRE13 | cand. prop | disagree | CS-16 10b (4) designs the propped body |
| B3-A3-10 | cand. forge | disagree | forgery through a maker, G13, G21 |
| B4-A5-07 | holds | agree | in the book |
| N-EXP20 | holds | agree | in the book |
| N-ACC07 | holds | agree | in the book |
| N-ROL34 | cand. face | agree | barber exists; growing does not |
| B1-A6-08 | holds | agree | in the book |
| T-FN16 | holds | agree | in the book |
| N-BRE35 | holds | agree | in the book |
| WG-HB17 | holds | agree | in the book |
| WG-PT11 | holds | agree | in the book |
| B5-A1-09 | holds | agree | in the book |
| N-NOV47 | holds | agree | in the book |
| blind10b2-BQ17 | holds | agree | in the book |
| N-BRE11 | holds | agree | in the book |
| W-Q163 | holds | agree | in the book |
| WG-GH05 | holds | agree | in the book |
| W-Q200 | holds | agree | in the book |
| WG-PC11 | holds | agree | in the book |
| N-ROL50 | holds | agree | in the book |
| WG-CO15 | holds | agree | in the book |
| W-Q192 | holds | agree | in the book |
| WG-ST19 | holds | agree | in the book |
| N-GTA25 | holds | agree | in the book |
| N-STE05 | holds | agree | in the book |
| W-Q016 | holds | agree | in the book |
| WG-GH20 | holds | agree | in the book |
| WG-CH04 | holds | agree | in the book |
| WG-CH17 | holds | agree | in the book |
| B5-A5-05 | holds | agree | in the book |
| W-Q106 | holds | agree | in the book |
| N-SCH32 | holds | agree | in the book |
| W-Q187 | holds | agree | in the book |
| T-CC01 | holds | agree | in the book |
| B1-A2-05 | holds | agree | in the book |
| N-GTA43 | cand. march | agree | hold's escort is to a place, not a shield |
| N-ROL10 | cand. wash | agree | dispose washes blood only |
| N-DET19 | cand. forge | disagree | papers bought from a forger, then send |
| N-STE19 | out | agree | 1.1.8: no free climbing |

## Re-check (commit 1be0a021)

Final verdict: FAIL, one remaining must-fix, a one-line edit.

- Must-fix 1, done. BUILD-PLAN section 1 now separates candidate (counted) from out (ruled out or too far from the game). recount.py gives a third reading without candidates and reproduces RECOUNT.txt exactly; the evidence file's 1,456 and 1,440 match it (1,512 less 56 and 72).
- Must-fix 2, done. A new stage 1 core row, enter (a line in the fare book or debt book: true, false or blank; a planted entry when false), in VERB-BOOK.md and verbs.json (65 rows, 50 core). It is in the core list, N01 and the schemer's style. B2-A1-09 is now holds by it.
- Must-fix 3, half done. The knock row now cites WI-P09's knock follow-up and says it comes into stage 1. But the follow-up itself, in BLUEPRINT-02 WI-P09, still ends "Stage 2 (S12, S22)", so the part disagrees with the book. **Remaining must-fix:** change that stage to stage 1 (S03's doors, then S12 and S22), so the part and the book agree.
- Should-fixes, done. The lift row now covers planting. Forge a paper, prop up a person, plant on a person and keep books are settled holds in reconcile.py, each with its reason at source (1,550 holds, 62 candidate, 13 out). crouch is on B and coat on A held at the peg, so neither clashes with guard or grab. The evidence file's list of missed acts is complete.
- New nit: the enter row and the core list cite "S18", which means SYSTEMS-THE-STORY-NEEDS S18, not story S18. Write it out in full.
- Second re-check: the BLUEPRINT-02 WI-P09 knock follow-up now reads Stage 1 (S03's doors and stage 1's door lines), then S12 and S22, which agrees with the book. Final verdict: PASS, no must-fix left. One nit remains: VERB-BOOK.md's Counts paragraph still has a bare "the line in the book, S18".
