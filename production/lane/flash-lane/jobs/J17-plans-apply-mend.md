# J17: J15's plan mends, cleaned to what was decided

Why: job J15 wrote the checked plan mends for C6 to B3 into a copy of the plan (your copy starts from its branch). A Claude check (git show origin/flash-lane/R13:lane/REVIEW.md, read it whole) found the decided mends written correctly, but also three things nobody decided and one number that contradicts itself. Clean them so the advisor can take the branch into the build in one step.

Tasks:
1. Delete test/oracles/C7/c7lib.mjs and test/oracles/C7/o2-night-picture.mjs, and any line in the plan or a test list that names them. C7's plan text from J15 stays: the oracle is written when C7 is built, not now.
2. B2 and B3 say "600 logic steps played as 10 real seconds" and B2 says the game runs at 120 steps a second. Read the game's real fixed step rate (data key tech.fixed_step_hz, read by src/game/time.js; find its value in data/) and make every such sentence agree: keep "10 real seconds" and set the step count to 10 times that rate. Do the same for any test or schema number that carries the 600.
3. The frames door in src/door.js and harness/door-contract.schema.json: make fps required (no default of 60: a missing fps is an error the door returns), keep bankReset on launch, keep the stop at untilSteps, and have the frames answer return the number of steps it reached. Confirm in src that BANK.spend exists and what it returns; if it does not exist, say so in the report and change nothing else in the door.
4. Check J15's edits to production/lane/blueprint/BLUEPRINT-05-looks-sound.md, BLUEPRINT-06-interface.md and build/DECISIONS.md against R11's decisions (git show origin/flash-lane/R11:lane/REVIEW.md). Each edit R11 decided stays; any edit R11 did not decide goes back to stage-1-build's text.
5. Run the game's quick tests that touch the door (npm test or the test the door's file names, from build/CODEBASE-MAP.md) and say the result.

Never touch a step outside C6, C7, B1, B2 and B3, never soften a test, never push.

Write lane/REPORT.md: one line per task (what changed, the file, the result), the step rate you found and where, and git diff --stat origin/stage-1-build...HEAD (three dots: your branch's own change; anything else on stage-1-build since your base is not yours and never yours to touch).

Done: tasks 1 to 5 done and lane/REPORT.md written.
