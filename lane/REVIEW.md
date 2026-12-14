1. MUST, lane/FIXES.md, C22 item 1 (the replacement Finish for STAGE-1-PROMPT.md line 527) against C22 item 3.
   - The mend says "N02 whole: its six steps and seven acts once by pad alone". It is counted as an answered problem.
   - Item 3 says N02 step 5 (the parcel under the coat and the lie to the constable) cannot be played at C22, because 3.4.2 and the parcel wrinkle are built at C23.
   - So the mend as written asks C22 for a check that item 3 says it cannot meet. An oracle written from it fails whichever way the advisor answers item 3.
   - Fix: in the replacement Finish, say that step 5 and its lie are proved at C22 only if item 3 is answered by moving 3.4.2 to C22. Otherwise step 5 is proved after C23, and the Finish covers steps 1 to 4 and 6.
   - Alternatively, move this mend under the item 3 question and count C22 as having no answered problem. The table (16 = 9 + 7) then needs adjusting.

2. NOTE, lane/FIXES.md, C22 item 3 (the recommendation).
   - It recommends moving 3.4.2 to C22 "because C22 is 0.9 to 1.4 hours".
   - C15 item 1 uses the same size of step as a reason against moving work in ("would move C19 and C32 work into a 0.9 to 1.4 hour step").
   - Fix: drop the size argument from C22. Give a different reason for the recommendation, or recommend the swap of C22 and C23.

3. NOTE, lane/FIXES.md, C16 mend 1.
   - It quotes only the id, verb and how of the `cut` step and replaces those three strings. The evidence puts the step across lines 66 to 88.
   - Fix: state that the rest of the step (its other fields and any note naming the cut or the tin) was read and needs no change. Otherwise list the extra lines to replace.

4. NOTE, lane/FIXES.md, C21 Problem. "C21 is the only step in COVERAGE-1.csv with no row at all" is not backed by the grep shown, which tests C21 only.
   - Fix: cut the "only step" claim, or show the check over all steps.

5. NOTE, HANDOFF.md. It says the addressed check is EARLIER-CHECK-1.md, but the points it fixes (C22, C23 item 2, "six" to "seven", the step id `cut`, the C18 clause) are those of EARLIER-CHECK-2.md.
   - It also says all three of FIXES.md, TASKS.md and HANDOFF.md are in HEAD's `--stat`. DIFF.md shows only lane/FIXES.md.
   - Fix: name the right check file, and drop the three-file commit claim or show the stat.

Earlier MUSTs: the C22 verb-sweep MUST is fixed, because the sweep is now an advisor question with C34 recommended and the Finish mend is narrowed to N02's talk acts. The C23 phone MUST is fixed, because the box is named as phone_landing with its places.json lines and the office-phone option is gone.

VERDICT: PARTLY: one MUST, a C22 mend that item 3 says cannot be met at C22, needs a one-clause fix round before the advisor takes the file.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
