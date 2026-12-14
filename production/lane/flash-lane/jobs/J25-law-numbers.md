# J25: the law's numbers named for what they tune, and identifiers kept in code

Why: review 6 found A3's lift of src/game/law.js's numbers into data/tune.json mechanical: 29 rows named by value or by their call (code.law.t, code.law.d_1p25, code.law.metres_99, ...) that say nothing of what they tune, and two identifiers turned into tunables (code.law.stage, code.law.owed) whose change in data would quietly rewire DS Ellis's steps. Give every tuning row a name that says what it tunes and a src line, and put identifiers (which stage, which owed step) back in code as named constants, beside their siblings. The game's behaviour must not change at all: same numbers, same results.

The finding in full: git show origin/stage-1-build:build/REVIEWS/review-6.json (finding 2; its "seen" names the evidence). build/CODEBASE-MAP.md says where things are. Your copy starts from stage-1-build.

Rules: fix the cause, not the symptom; change only the files your task needs; add a test under test/builder/ that fails on stage-1-build and passes on your branch, and show both runs; run the oracles of the step the finding names (test/oracles/A3/run.mjs, as its README says) on your build and give the results; never soften or edit an oracle; never push.

Write lane/REPORT.md: the cause in two or three lines, the change by file, the test's before and after runs, the oracles' results, and git diff --stat origin/stage-1-build...HEAD (three dots).

Done: the fault gone at its cause, the new test failing before and passing after, the step's oracles still passing, and lane/REPORT.md written.
