# J26: the cab office's radio sets must look like radios, never dice

Why: review 6 found that the two radio sets on the desk behind Mickey's counter read as a pair of large dice: src/render/maptown.js draws a near-cube with a dark face and four cream circles on every face. The canon bars gambling shown. Model a 1990 taxi firm's base radio: a wider-than-tall metal cabinet with a speaker grille, a channel dial and a few knobs or switches, a meter or lit strip, and a desk microphone on a short coiled lead, in the period's greys and black; nothing round and pip-like in a square. Take before and after pictures of the office counter (the review's frames name the views) as JPEG under 500 KB into lane/frames/.

The finding in full: git show origin/stage-1-build:build/REVIEWS/review-6.json (finding 3; its "seen" names the evidence). build/CODEBASE-MAP.md says where things are. Your copy starts from stage-1-build.

Rules: fix the cause, not the symptom; change only the files your task needs; add a test under test/builder/ that fails on stage-1-build and passes on your branch, and show both runs; run the oracles of the step the finding names (test/oracles/A4a/run.mjs, as its README says) on your build and give the results; never soften or edit an oracle; never push.

Write lane/REPORT.md: the cause in two or three lines, the change by file, the test's before and after runs, the oracles' results, and git diff --stat origin/stage-1-build...HEAD (three dots).

Done: the fault gone at its cause, the new test failing before and passing after, the step's oracles still passing, and lane/REPORT.md written.
