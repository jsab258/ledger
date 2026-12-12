# J13: the next steps' plans, mended before they are built

Why: job J08a read the plans of steps C6, C7 and B1 to B9 and found problems before any of them is built (git show origin/flash-lane/J08a:lane/PRECHECK.md and lane/PRECHECK.csv). A step built from a faulty plan fails its checks and costs a try. Mend the plans now, for the next six steps in order: C6, C7, B1, B2, B3 and B4.

Your copy starts from stage-1-build. The plans are the step blocks in production/lane/build-plan/STAGE-1-PROMPT.md and their tests under test/oracles/<step>/ (read build/CODEBASE-MAP.md for where things are). Do not edit them: propose.

For each problem J08a found on these six steps, and any more you find on reading them yourself:
1. Check it still stands on the current stage-1-build (some may be fixed since 11 Dec).
2. Write the exact replacement text or the exact test change that mends it, quoted against the words it replaces, with the file and the step.
3. Say in one line why it is right, citing canon, the blueprint or the code.

Write lane/FIXES.md: per step, a numbered list (problem; still stands yes or no; the mend as exact text; why), and at the top a table of counts per step. Never touch stage-1-build or any stage-1-* branch.

Done: all six steps covered and lane/FIXES.md written; or after your second slice, saying what is left.
