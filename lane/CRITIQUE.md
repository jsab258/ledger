# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST. STAGE-1-PROMPT.md C15 `Proves` line (about line 470) and the COVERAGE-1.csv N05 row. Branch 6 is written as proved "at C32 or at C34". The brief says that where a question names two options without marking one, the first is taken, which is C32. An either/or leaves the proof step undecided, so no oracle can be placed. Fix: write "branch 6 is proved at C32" in both places, and add the branch 6 note to the S09 row's notes in COVERAGE-1.csv. That row is the C32 coverage row, which the brief allows touching.

2. MUST. STAGE-1-PROMPT.md C22 "Sweep" line. It reads "the full core-verb pad sweep is proved at C34; every core verb once by pad alone, sums and third persons included (the full sweep...)". After the semicolon, a C22 builder can read this as a second C22 requirement. That brings back the fault the C22 mend removed, since seven core verbs do not exist until after C22. Fix: reword to "the full core-verb pad sweep is not proved here; it is proved at C34".

3. NOTE. COVERAGE-1.csv, the 50 core-verb rows and the C22 block. All of them now say the sweep is "proved at C34", but C34's Finish does not carry it. The worker disclosed this in REPORT.md, and the brief bars touching C34's Finish, so it is not a worker fault. The advisor must append the sentence from FIXES C22 item 2 to C34's Finish (line 623) when taking the branch in. Until then the sweep has no proving step.

4. NOTE. COVERAGE-1.csv, 3.4.2 row. `built_in_step` is now C22, but `oracle_folder` is still test/oracles/C23/ and `check_id` still C23:S07:3.4.2. Elsewhere the oracle folder and check id carry the built step (for example verb:vault, built C16, has C16:S05:verb:vault). Fix: if the 3.4.2 check is to run at C22, set both to C22. If it is meant to run at C23 with S07, say so in the row's notes.

5. NOTE. The `hidden_check_family` column on the 50 verb rows still reads "N02 by pad". That repeats the claim the notes now deny. Fix: cut "; N02 by pad" from that column, or leave it and have the advisor accept it.

6. NOTE. STAGE-1-PROMPT.md C23 Finish carries "if the advisor confirms the box is in the light form". The advisor has answered, so a live condition in the Finish leaves the check open. Fix: state the call as a plain check, or ask the advisor whether the box is confirmed and write it in.

7. NOTE. COVERAGE-1.csv N05 note and the C15 `Proves` line disagree. The note puts branch 1 at C13 and branch 2 at C14. C15 now says "branches 1 and 2 whole", and nothing is left at C15 in the note. Fix: make the note say C15 re-runs branches 1 and 2 whole, or reword C15's `Proves`.

8. NOTE. The root data/jobs/envelope_landing.json and root data/ledger-texts.json are untouched, as the brief limits the paths. C16 `Reads` still names the root job file, which still pays 2000 pence and has the `cut` step. The advisor must copy the blueprint versions to the root before C16 opens.

9. NOTE. The new "Sweep" line in C22 and "Before C24 opens" line in C24 are not part of the step blocks' usual line set (`Builds`, `Reads`, `Proves`, `Finish`, `Routes`). The checkers pass, so this is only a point to confirm that the build reads those lines.

VERDICT: PARTLY. The branch needs a short fix round for findings 1 and 2; after that the build can take it in, with the advisor adding the C34 sweep line (finding 3) and syncing the root data files (finding 8).

(Reviewed by claude-sonnet-5-5 through the Claude API.)

