# Claude's check 2 of your done hand-off (fix round 2 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST, HANDOFF.md "Checks ran", against lane/FIXES.md, closing NOTE under C13. The hand-off says grep found no "under either clock" in lane/FIXES.md. The phrase is in the diff, in the NOTE that begins "FIT-G5 says the beat cycle is 'about 7 real minutes under either clock'". Either correct the hand-off to say the phrase is kept inside that NOTE, or reword the NOTE so the claim holds.

2. MUST, lane/FIXES.md, C14 item 1, mend text. The mend swaps "Frank runs and is caught … control back within 2 real minutes" for "time in custody passes as skipped time". The item's own evidence (RT2-22) says a caught man with nothing found is not arrested, only named and warned. In that case there is no custody, so the new Finish measures nothing. It also rewrites the plan's outcome, which is a design call. Fix: scope the text to "where the catch ends in custody", or turn the item into a question to the advisor ("what is the control-back measure when the catch ends without arrest?") and drop the replacement text.

3. MUST, lane/FIXES.md, C13 item 1, Recommended option. The reason given is wrong: "the figure at which the beat's own 4-minute check passes". At 6 m the gap is 122 s, which already passes a 240 s check. The 10 m rule is needed only for the 120 s gap (the 2-minute gap with the second constable, FIT-G5). The Problem line "fails 120 s by 2 s" also leaves it unclear which of the two checks fails. Fix: reword the Recommended reason and the Problem to say the 120 s second-constable check is the one that needs 10 m. The oracle then reads 240 s for the single-constable case and 120 s with the second.

4. NOTE, lane/FIXES.md, C8 item 1 Evidence. "94p at night after the quarter" is unsourced. The pay rule says "a quarter more after 22:00", which most naturally applies to the whole fare and gives about 109p. Either cite how the quarter is applied or drop the night figure; the conclusion that the tariff cannot reach £2.50 is unaffected.

5. NOTE, lane/FIXES.md, C9 item 2 mend text. "28 rounded" reads as if 29.3 rounds to 28. Use "the earlier rounded figure was 28" or drop the clause.

6. NOTE, lane/FIXES.md, C12 item 1 mend. The mend ends with ";" where the original Finish ended with ".". It also adds A2's O3 test to the builder's Reads, though the item's own evidence says O3 needs files outside the builder's sparse copy. Say that the verifier runs it in its scratch tree, and keep only "src/game/sim/" in the builder's Reads.

7. NOTE, HANDOFF.md. "Commits made on the worktree branch lane-J21" cannot be seen in DIFF.md. The verifier should not take it on trust.

VERDICT: PARTLY. The earlier MUST points are all mended and the counts add up (17 problems, 4 mends, 13 questions). One false hand-off claim, one mend that cannot be measured and one wrong rationale need a short fix round before the build takes the file in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

