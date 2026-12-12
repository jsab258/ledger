# J15: the checked plan mends written into a copy of the plan

Why: job J13 proposed 15 mends to the plans of C6, C7, B1, B2, B3 and B4 (git show origin/flash-lane/J13:lane/FIXES.md); an independent Claude check (git show origin/flash-lane/R11:lane/REVIEW.md, read it whole) kept 3, changed 7 and dropped 5. Your copy starts from stage-1-build. Write exactly what the check decided into your copy, so the advisor can take it into the build in one step.

1. Each mend the check keeps: apply J13's text as it stands.
2. Each mend the check changes: apply the check's version, not J13's; where the check names a fix without full text, write the smallest text that does what it says, and mark it in the report.
3. Each mend the check drops: change nothing.
4. Never touch a step outside the six, never soften a test, and never change design words the check says to keep.

Files: production/lane/build-plan/STAGE-1-PROMPT.md and the tests or data each mend names. Commit them on your branch; the lane pushes it.

Write lane/REPORT.md: a table (step, mend number, kept or changed, the file, one line on what changed) and the full diff summary (git diff --stat against origin/stage-1-build). Never push stage-1-build or any stage-1-* branch.

Done: all kept and changed mends written and lane/REPORT.md made; or after your second slice, saying what is left.
