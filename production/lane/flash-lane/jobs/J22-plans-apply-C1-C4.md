# J22: the checked plan mends for C1 to C4 written into a copy of the plan

Why: job J20 pre-read the plans of C1, C1b, C2, C2b, C2c, C3 and C4 and proposed mends and questions (git show origin/flash-lane/J20:lane/FIXES.md, read it whole). Claude checks went over it (git show origin/flash-lane/J20-C1:lane/REVIEW.md, J20-C2 and J20-C3 the same way, the last the one that counts). The advisor has answered every question. Your copy starts from stage-1-build. Write it all in, exactly, so the advisor can take the branch into the build in one step.

The advisor's answers (14 Dec 2026): every question takes FIXES.md's recommended option, as FIXES.md writes it. Where a question names two options without marking one, take the first. 

Tasks:
1. Write every mend FIXES.md proposes for these steps, with the answers above in place of each question, into production/lane/build-plan/STAGE-1-PROMPT.md, COVERAGE-1.csv, BUILD-METHOD.md's step table where a share or hours move (keep the total of all shares unchanged), and the blueprint parts the mends name. Use FIXES.md's text word for word where it gives text; where a mend names a fix without full text, write the smallest text that does it and mark it in the report. Take the last check's NOTE fixes where they are one-line corrections of a figure or a quote.
2. Where a mend moves a share or hours between steps, change build/STATE.json's share and planned_hours for those steps to match the step table, and nothing else in STATE.json.
3. Check that every quoted old string you replaced was found exactly once, that the step table's shares still sum to the same total, and run tools/lane/build/cover_check.py and order_check.py if your copy has them.

Never touch a step outside C1, C1b, C2, C2b, C2c, C3 and C4 (a mend that moves a part to another step may touch that step's Builds and COVERAGE row only), never soften a test, never invent story content, lines, names, figures or sound ids, never push.

Write lane/REPORT.md: a table (step, FIXES.md item, the answer used, the file, one line on what changed), the checks' results, and git diff --stat origin/stage-1-build...HEAD (three dots: your own change).

Done: every mend and answer written, the checks passing, and lane/REPORT.md made.
