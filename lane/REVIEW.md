1. NOTE. `harness/tests/door_tick_test.mjs`, the stand-in `bank: (dt) => Math.round(dt * 60)`. This is not an accumulator, so at 144 fps it returns 0 steps every frame, and the one case the plan cares most about (1,440 frames reaching 600 steps) is never run. The 30 and 60 fps cases pass, but the 144 fps path and the carry of fractional steps are untested. Fix: give the stand-in a remainder (`acc += dt * 60; n = Math.floor(acc); acc -= n`) and add a 144 fps call that stops at `untilSteps: 60` with a frame count near 144.

2. NOTE. `src/door.js` frames branch with `harness/door-contract.schema.json` `tickFramesAnswer.frames` (minimum 1). If `untilSteps` is already reached when the call starts, the loop (not shown in the hunk) may run 0 frames and answer `frames: 0`, which the schema refuses. Fix: test that case, and either allow `frames` minimum 0 or return an error for it.

3. NOTE. `src/door.js`, the `tick` branch test `Number.isInteger(a.frames) && a.frames >= 1`. A call `{steps: 10, frames: 5, fps: 60}` silently takes the frames branch and ignores `steps`. Only the schema forbids the mix, and nothing validates calls against the schema at run time. The `build/DECISIONS.md` note says "a call is one branch or the other". Fix: have the door refuse a frames call that carries `steps` (and a steps call that carries `fps` or `untilSteps`), or word the note as the schema's rule only.

4. NOTE. `lane/REPORT.md`. The brief asked for one line per task, and the report runs to about 150 lines, with the fix-round history repeated in three places. This is not blocking. Fix: next time keep one line per task, with the history in `HANDOFF.md`.

5. NOTE. `production/lane/build-plan/STAGE-1-PROMPT.md` B2 Finish and the `BUILD-METHOD.md` B2 row. The "cab's own physics at 120 substeps a second inside it" wording rests on `src/qr/cab.js` alone, not on a plan source. The hand-off already puts this question to the advisor, and no change is needed before intake. The advisor should answer it when the build takes the work in.

VERDICT: PASS. No MUST finding: the build can take the work in, with notes 1 to 3 left for the B2 door check.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
