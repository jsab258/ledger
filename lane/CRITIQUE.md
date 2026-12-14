# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST. `lane/BASE-HANDOFF.md` (new file, 9 lines). The brief did not ask for it, and REPORT.md's diff stat does not list it. It is J15's hand-off text copied in, and it now says things this job made false: that `test/oracles/C7/c7lib.mjs` and `o2-night-picture.mjs` are "new" parts of the change, and that "the brief's done line is met" for J15's slice. Fix: delete the file. J15's own record stays on the J15 branch.

2. MUST. `production/lane/blueprint/BLUEPRINT-06-interface.md`, Notes bullet. Task 4 says an edit R11 did not decide goes back to stage-1-build's text. The worker instead wrote a new phrase, "in the account database with the same fields", without showing that it is R11's wording or stage-1-build's. REPORT.md also says "no other J15 edit was found" in the two blueprints, and the diff cannot show that for BLUEPRINT-05. Fix: compare the sentence with R11's B1-2 text (`git show origin/flash-lane/R11:lane/REVIEW.md`). Use R11's words exactly, or stage-1-build's text if R11 gave none. Then state in the report how the BLUEPRINT-05 check was done.

3. NOTE. `src/door.js`, `return { ok: true, frames: ran, steps: stepsRun }`. The hunk does not show `stepsRun`'s declaration. The schema says this field is "the step counter since launch it reached". Confirm `stepsRun` is that counter, the same one `untilSteps` is compared against, and not a count for this call only.

4. NOTE. `harness/door-contract.schema.json`, `tickArgs.oneOf`. A call `{steps, frames}` with no `fps` still validates, because it matches only the `steps` branch. The door then takes the frames branch and returns its fps error. REPORT.md says "both keys" are rejected, which holds only when `fps` is present. Fix: forbid `frames`, `fps` and `untilSteps` in the `steps` branch with `"not": {"anyOf": [...]}`, or word the claim narrowly.

5. NOTE. The new behaviours (a missing fps is refused; the answer carries `steps`) have no test in the diff. The "stub-page door test" REPORT.md cites is not committed, and `door_check.py --selftest` shows no planted fault for a frames call without fps. Add a planted fault or a small test that fails when the default of 60 comes back. Until then, say plainly that the stub test was a throwaway run.

6. NOTE. `build/DECISIONS.md`. The verifier's audit line `hb-20261212-2020-verify` was rewritten in place, so it now speaks for the verifier about a rule the verifier never wrote. Prefer leaving that line and adding a new audit line for the fps and answer change. If it stays, say in the report that the verifier line was amended and why.

7. NOTE. `STAGE-1-PROMPT.md` B2 Finish and the `BUILD-METHOD.md` B2 row now read "the driving study's car is the cab, at 60 steps a second". REPORT.md says the cab physics runs its own 120-a-second substep (`src/qr/cab.js`). The old "120" may have meant that substep, so the sentence now misstates the cab. The brief asked for this change, but put the question to the advisor: either word it as the game's 60-step rate with the cab's substep inside it, or leave the cab rate out.

VERDICT: PARTLY: the step-rate and door changes look right, but the stray `lane/BASE-HANDOFF.md` must come out and the BLUEPRINT-06 phrase must be shown to match R11 before the build takes the work in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

