1. **MUST: C21 row (COVERAGE-1.csv, row `3.6.6-suggested-lines`) is ordered before the story it proves.** It has built_in_step C21 and proved_by N02, with driver test/drivers/N02/ and first_needed_by N02. N02 is built at C22 (COVERAGE-1.csv row N02; STAGE-1-PROMPT.md C22 block). A C21 check cannot run a story that is not built until C22. The advisor's recommended option cannot be met in this order, and the worker should have said so instead of writing it in. Fix: either set the row's built_in_step to C22 and fold it into C22, or move C21 after C22 and renumber the order. Ask the advisor which, then write it.

2. **MUST: C18 Finish (STAGE-1-PROMPT.md line 495) moves step-in and pull-apart to C25, but C25 does not carry it.** The C25 block and the G08 coverage row are unchanged. The proof has no home. The brief allows a move into a later step's Builds line and COVERAGE row, so the fix is: add "G08 step-in and pull-apart (2.5.3; G08 follow-up line 97)" to C25's Builds line, and change the G08 row's proof note to name C25 for that part. If the advisor does not want that, delete the move from the C18 Finish.

3. **MUST: the C22 "Sweep" line (C22 block, after the Finish) and the 50 core-verb coverage notes say the full core-verb pad sweep is proved at C34.** C34's Finish (line 623) and its Builds are unchanged, so no step proves the sweep. The brief bars editing C34's Finish but allows a Builds or COVERAGE edit in the destination step. Fix: add the sweep to C34's Builds line and to a coverage row for it, and state the Finish append as the advisor's ruling. Until then C22 must not say C34 proves it.

4. **NOTE: the C16 job file in the root (data/jobs/envelope_landing.json, the path FIXES.md names) is unchanged.** It still pays 2000 pence and still has the `cut` step. Only the blueprint copy (production/lane/blueprint/data/jobs/envelope_landing.json) and its generator line are changed. The worker discloses this. Fix: the advisor confirms which copy the build reads; if it is the root, the root file needs the same edit, which needs a ruling because the brief's paths may exclude it.

5. **NOTE: the C20 story amendment is incomplete.** The advisor's answer was to amend the stories. ONE-SHOT-PROMPT.md S06 line 162 ("Asked for more, she says the books would be off before she does it") and data/lines/story.json line 1936 ("the wash pushed twice and not put through") still contradict the amended rule in NEW-STORIES.md lines 41 and 124. Fix: list both for the story lane, or write the decided rule into them if the brief's paths allow.

6. **NOTE: C15 proof text still leaves a choice.** STAGE-1-PROMPT.md line 470 reads "at C32 ... or at C34", and the N05 row says the same. The advisor's recommended option was the choice, so the plan is still undecided. Fix: pick one step with the advisor and remove the "or".

7. **NOTE: the 3.4.2 coverage row (COVERAGE-1.csv row 3.4.2) is half-moved.** built_in_step is now C22, but oracle_folder is still test/oracles/C23/ and check_id is still C23:S07:3.4.2, with proved_by S07. N02's step 5 at C22 is not recorded as proved anywhere. Fix: note in the row that step 5 is proved by N02 at C22 and that the check stays with S07 at C23, or make the fields agree.

8. **NOTE: the 3.4.2 move changes work between steps without a share move.** C22 gains a whole part and C23 loses it, but BUILD-METHOD.md's step table and STATE.json are unchanged, and the REPORT says no share or hours move. Fix: the advisor confirms that C22's 0.9 to 1.4 h still covers the part; if not, the brief's share rule applies and the table must change.

9. **NOTE: C23 Finish (STAGE-1-PROMPT.md line 535) still holds an open condition.** It reads "if the advisor confirms the box is in the light form". An oracle cannot measure that. Fix: once the advisor rules, delete the conditional and state the ruling.

10. **NOTE: the check results in REPORT.md and HANDOFF.md cannot be seen in the diff.** cover_check (649 lines, 0 failures), order_check, the selftests and the parses are asserted, with no output in the lane. Fix: paste the tool output into REPORT.md, or the advisor reruns the tools before taking the branch.

11. **NOTE: lane/TASKS.md and lane/HANDOFF.md are committed to the branch.** They are the worker's working files and are outside the deliverable. Fix: drop them from the commit, keeping HANDOFF.md only if the advisor wants it.

No EARLIER-CHECK file was supplied, so no earlier MUST is marked fixed or open. Rule checks on the changed text (third person, 1990 Britain, no em dashes, no children, no alcohol or gambling) turned up nothing.

VERDICT: PARTLY (MUST findings a fix round can mend). The C15, C16 (blueprint copy), C17, C19 and C20 mends can go in now, but the build should not take the C18, C21 and C22 moves until findings 1 to 3 are fixed.

(Reviewed by claude-haiku-5-5 through the Claude API.)
