# J17 tasks (slice 1)

1. Delete `test/oracles/C7/c7lib.mjs` and `o2-night-picture.mjs`; remove every plan or test-list line that names them (C7 plan text stays). Check: `grep -rn c7lib` finds nothing outside lane records; files gone.
2. Fix the step count: read `tech.fixed_step_hz` (value found: 60). Keep "10 real seconds", keep 600 steps (10 x 60), change B2's "120 steps a second" to 60 in the plan and any test, schema or method number that disagrees. Check: every such sentence agrees; no 120 left for the game's logic step.
3. Door: make `fps` required for a frames call (missing fps is an error), keep `bankReset` on launch, keep the `untilSteps` stop, return the step count reached in the frames answer; update the schema. Check: `node --check`, schema validator, `BANK.spend` exists and returns steps.
4. Check J15's edits to BLUEPRINT-05, BLUEPRINT-06 and build/DECISIONS.md against R11's decisions; keep decided edits, restore undecided ones to stage-1-build's text. Check: diff against R11's wording.
5. Run the quick tests that touch the door (npm test, harness door check and its selftest). Check: results recorded.
6. Write `lane/REPORT.md` and `lane/HANDOFF.md`; commit each task's work. Check: `git diff --stat origin/stage-1-build` in the report; done line met.
