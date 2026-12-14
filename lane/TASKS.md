# J30 tasks (slice 1)

1. Write every mend and answer for C15 to C24 into STAGE-1-PROMPT.md (lines 470, 479, 487, 495, 511, 522-528, 530-536, 538-544), including the C22 item 1/3 MUST and the C22 item 2 sweep answer recorded in the C22 block. Done: every old string found once; new lines read back.
2. Write the C16 data mends into the blueprint copies: production/lane/blueprint/data/jobs/envelope_landing.json, the jobs_src.py generator line, production/lane/blueprint/data/ledger-texts.json and BLUEPRINT-03-story.md line 382. Done: JSON parses, Python compiles, old strings gone.
3. Write the C20 item 1 answer into build-plan/NEW-STORIES.md lines 41 and 124. Done: both replacements found once.
4. Write COVERAGE-1.csv changes: 50 core verb notes (answer C34), 3.4.2 moved to C22, new C21 row 3.6.6-suggested-lines, N05 branch 6 note. Done: CSV parses, 649 rows, 15 columns each.
5. Check shares in STAGE-1-PROMPT unchanged and sum 100; no share or hours move found, so STATE.json and BUILD-METHOD step table left unchanged. Done: 61 steps, shares 100.0; STATE untouched.
6. Run tools/lane/build/cover_check.py and order_check.py. Done: cover 0 failures, order 0 failures; both selftests hold (11/11, 3/3).
7. Verify every replaced old string was found exactly once (script asserts on every replacement; diff reviewed). Done.
8. Write lane/REPORT.md (table, checks, git diff --stat origin/stage-1-build...HEAD, notes on smallest text). Done.
9. Commit each piece on lane-J30 and write lane/HANDOFF.md with status done. Done.
