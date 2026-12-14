# J24: a save made inside Mickey's must not strand Sheila

Why: review 6 found that a save made while Frank is inside Mickey's office strands Sheila there for good: src/game/mapstand.js keeps each person's place in the town's own frame only in memory, while the save writes her as she stands in the map room, so after Save and quit and Continue on a fresh page, nobody puts her back. Make a person's town place survive a save and a reload, so that after Continue and leaving the office, Sheila is back where the town's systems expect her, exactly as if no save had been made.

The finding in full: git show origin/stage-1-build:build/REVIEWS/review-6.json (finding 1; its "seen" names the evidence). build/CODEBASE-MAP.md says where things are. Your copy starts from stage-1-build.

Rules: fix the cause, not the symptom; change only the files your task needs; add a test under test/builder/ that fails on stage-1-build and passes on your branch, and show both runs; run the oracles of the step the finding names (test/oracles/A5/run.mjs, as its README says) on your build and give the results; never soften or edit an oracle; never push.

Write lane/REPORT.md: the cause in two or three lines, the change by file, the test's before and after runs, the oracles' results, and git diff --stat origin/stage-1-build...HEAD (three dots).

Done: the fault gone at its cause, the new test failing before and passing after, the step's oracles still passing, and lane/REPORT.md written.
