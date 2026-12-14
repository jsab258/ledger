# J27: the plans of C15 to C24, mended before they are built

Why: a step built from a faulty plan fails its checks and costs a try. The same pre-read and mend that J13 did for C6 to B4 (git show origin/flash-lane/J18:lane/FIXES.md, its method, and its three Claude checks git show origin/flash-lane/J18-C1:lane/REVIEW.md, J18-C2 and J18-C3, for the faults a check catches: figures quoted from the wrong row, numbers with no source, design choices written in as decided, counts that do not add up; R11's check of J13, git show origin/flash-lane/R11:lane/REVIEW.md, shows which kinds of mend a Claude check keeps and which it drops) now for these 10 steps: C15, C16, C17, C18, C19, C20, C21, C22, C23 and C24.

Your copy starts from stage-1-build. The plans are the step blocks in production/lane/build-plan/STAGE-1-PROMPT.md and their tests under test/oracles/<step>/ (build/CODEBASE-MAP.md says where things are). Job J08a's earlier pre-read is at git show origin/flash-lane/J08a:lane/PRECHECK.md. Do not edit the plan: propose.

For each step:
1. Read its block, its tests, and the blueprint sections and code it names.
2. List each problem: a check that cannot be measured as written, a number that contradicts another, a file or function named that does not exist (search for it), a dependency on a step not yet built, a test that would pass with the fault still there.
3. For each: the exact replacement text or test change, quoted against the words it replaces, with the file; and one line on why, citing canon, the blueprint or the code by file and line.

Keep only real problems: R11 dropped J13's mends that hardened what was already fine or added scope. No new features, no design decisions: where a mend needs one, write it as a question for the advisor instead.

Write lane/FIXES.md: a table of counts per step at the top, then per step a numbered list (problem; evidence; the mend as exact text; why). Never push.

Done: all 10 steps covered and lane/FIXES.md written.
