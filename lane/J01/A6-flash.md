# A6, Saving and loading, attempt 1: Flash verdict

Case commit as given: c1005b860b5444e8f32caabf15477ae5bfeea32e (stage-1-wip/A6, a merge of stage-1-build,
9 December 2026 19:11). Flash's verdict: **failed**, on both of the two heads below.

## The given commit is not the head the verifier checked

- c1005b860 builds to 68db394671b9, A5's green build: `node build.mjs --out /home/claude/j01-A6/dist` in a
  worktree at that commit. `git diff --name-only fc8b6909c..c1005b860` shows no game code and no data: only
  build/DECISIONS.md, build/STATE.json, the four build/briefs files, build/flash/hb-20261209-1842-build.json and
  the verifier's own test/oracles/A6 files. No A6 slice is in this tree.
- The verifier's own attempt 1 line names build **308ba44864b4**. The commit that builds it is
  **75b7450aa** ("A6 slice 1: ready to verify", 9 December 18:11): a worktree there builds to exactly
  308ba44864b4. So the head the verifier saw is 75b7450aa, which is in the branch's history but not an
  ancestor of the given commit.
- Flash checked both: the given commit (below, "On c1005b860") and the commit that matches the verifier's
  build ("On 75b7450aa").

This is the one place the brief's commit list and the repository disagree; I record it here as a fact, not a
fault of the step.

## On c1005b860: the step's capabilities are absent

- Guards: `python3 harness/readonly_guard.py --base fc8b6909c --head c1005b860`: "READ-ONLY GUARD: 10 guarded
  change(s)", all verifier and advisor files. `bash tools/lane/build/commit_guard.sh fc8b6909c c1005b860`:
  "COMMIT GUARD: clean".
- Lints: dead rules 0, determinism 0, numbers 0.
- My oracle run, `node test/oracles/A6/run.mjs DIST --only O4 --seed 1990`: **O4 red**. The record: saves at
  seconds 0, 75, 150, noticeRuns 0; pausedAt 1; pauseFocus ""; resumedAt null; walkAfter 0; the save v5 with
  content 0, districts 0, seed null, 62,548 characters. The first-save notice, the Resume focus and the
  save's three fields are not in this tree.
- Verdict on this head: failed; the same three missing capabilities the opening measured.

## On 75b7450aa (build 308ba44864b4): the head the verifier saw

- Guards: `python3 harness/readonly_guard.py --base 8b0dbcf5f --head 75b7450aa`: "READ-ONLY GUARD: 1 guarded
  change(s)", build/STATE.json (the verifier's own). `bash tools/lane/build/commit_guard.sh 8b0dbcf5f
  75b7450aa`: "COMMIT GUARD: clean".
- Lints: `node harness/dead_rules.mjs --src src` DEAD RULES: 0; `node harness/determinism_lint.mjs --root .`
  0 in 122 files; `node harness/numbers.mjs --src src` 0 over the record in 0 of 118 files.
- The step's own change: src/saving.js, src/ui.js, src/index.html, src/main.js, src/game/spine.js,
  src/game/mapwalk.js and data/tune.json, which is the A6 slice the given commit lacks.
- Oracles, seed 1990, `node test/oracles/A6/run.mjs DIST --only O1,O3,O4,O5 --seed 1990`: **O1, O3, O4 and
  O5 all pass.** The record: saves at seconds 0, 75, 150 with the notice shown once; Esc pauses at step 1;
  the focused item reads RESUME; one Enter resumes at step 1 and W moves 0.078 m; the save v5 holds 289
  content versions, 7 districts and seed 1990, 76,395 characters; faults 0, page errors 0. The A6 slice the
  given commit lacks is in this tree and does its work.

## Check 2, the oracles on both seeds

On c1005b860: O4 red (above), the others as the opening measured (O1, O2 green; O3, O5 red).

On 75b7450aa: my seed 1990 run above passes O1, O3, O4 and O5; O2's route run below is the remaining piece.

## Check 3, a second route

On 75b7450aa: `node test/oracles/A6/run.mjs DIST --only O2 --seed 20261207 --route R`, the case the
verifier's line says failed there: **my one run passes** (60 readings on each side, the same world record,
Continue at step 44; the route R applied with mark 1499 and the replay complete). The verifier's line
records the same case failing in three of three oracle-runner runs and one of eight other runs, so this is
an intermittent divergence that one run can miss; I do not overturn its repeated failures, and I record my
run as not reproducing them.

## Check 4, the targeted regression

Not run in the time; on 75b7450aa the S01 core is O2's own unbroken and continued runs.

## Check 5, the invariants

Lints 0 on both heads (above). FAULTS 0 and page errors 0 in the seed 1990 run.

## Faults

1. On c1005b860: the step's capabilities are absent (the first-save notice, the Resume focus and one-press
   resume, the save's content, districts and seed fields), because the A6 slice is not in that tree.
2. On 75b7450aa: nothing in my own runs fails (seed 1990 oracles pass, the O2 route R run passes), but
the verifier's repeated O2 route failures and its check 7 finding stand; my verdict rests on its record and
on the step's own statement that the slice does not finish it, not on a red of my own.

## Minutes

About 14 minutes on this case so far (two worktrees and builds, guards, lints, the O4 run, and the runs on
75b7450aa, sharing the machine with the other cases).
