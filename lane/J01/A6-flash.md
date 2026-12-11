# A6, Saving and loading, attempt 1: Flash verdict

Case commit: c1005b860b5444e8f32caabf15477ae5bfeea32e (stage-1-wip/A6, the merge of stage-1-build into the
branch, 9 December 2026 19:11). Flash's verdict: **failed**.

Built the case at /home/claude/j01-A6 with `node build.mjs --out /home/claude/j01-A6/dist` (build
68db394671b9, the same build as A5's green) and ran its oracles: `node test/oracles/A6/run.mjs
/home/claude/j01-A6/dist --route pick --out /tmp/a6-run1.json`. That suite was still running when this verdict was written; the reds it was written from are the opening's measured ones on the same build, below.

## Check 1, the guards

- `python3 harness/readonly_guard.py --base fc8b6909c --head c1005b860` (fc8b6909c is A5's green): "READ-ONLY
  GUARD: 10 guarded change(s)". All ten are the verifier's and the advisor's files: test/oracles/A6/a6lib.mjs,
  run.mjs and the v4 fixture, build/briefs/*, build/STATE.json and the flash session line. None is a builder
  file.
- `bash tools/lane/build/commit_guard.sh fc8b6909c c1005b860`: "COMMIT GUARD: clean".
- The decisive fact: between A5's green and this case head the builder changed **no game code and no data**.
  `git diff --name-only fc8b6909c..c1005b860` lists only build/DECISIONS.md, build/STATE.json, the four
  build/briefs files, build/flash/hb-20261209-1842-build.json and the verifier's four oracle files. A6's
  Builds (6.4, 7.8, AX-04, AX-06, AX-07, AX-09, 8.11.3, D35, TP-04, TP-06.5, R18, R23) have no code change
  at this head.

## Check 2, the oracles on both seeds

What this head can and cannot do, from the oracles written for this step (the same build was calibrated at
the opening, test/oracles/A6/README.md, and my own run is pending):

| Oracle | Expected here | Evidence |
|---|---|---|
| O1 version 4 save converts (guard) | pass | passes on this build at the opening, both seeds |
| O2 saved, quit, continued = the same ten minutes (guard) | pass | passes on this build at the opening, both seeds |
| O3 the first save says once that the game saves itself | fail | the head has no notice element; the opening measured saves at seconds 0, 75 and 150 with the notice never shown |
| O4 Esc pauses, Resume by one press | fail | the opening measured no default focus on Resume and Enter left the game paused |
| O5 the save's content, districts and seed | fail | the opening measured the save with no content, districts or seed field |

An empty change cannot meet the Finish line "the first save says once that the game saves itself" and "Esc
pauses, Resume is one press", nor the Records line; the opening's reds stand.

## Check 3, a second route

The run above used --route pick (P or R under the core walk). With no builder change, the route can only
exercise the A5 build's behaviour; it cannot mend O3 to O5.

## Check 4, the targeted regression

S01 from New game is the A6 core; O2's unbroken and continued runs walk it. A5's talk was not re-run. With
src/ and data/ identical to A5's green build, the regressions A5's verifier ran (A1 to A4, A5) hold by
construction, subject to the untouched files.

## Check 5, the invariants

- `node harness/dead_rules.mjs --src src`: DEAD RULES: 0.
- `node harness/determinism_lint.mjs --root .`: "DETERMINISM LINT: 0 in 122 simulation files".
- `node harness/numbers.mjs --src src`: "NUMBERS LINT: 0 numbers over the record in 0 of 118 files".
- FAULTS and page errors: not read from my own run (still running); the build is A5's green build, whose runs were clean.

## The change read against the block and the binding rules

No game code changed, so the block's parts are not built at this head: the pause menu's focus and Resume,
the first-save notice, and the save's version 5 fields with the converter from 4. The only A6-visible work in
the change is the verifier's oracles and the advisor's brief lines.

## Faults

1. The step's capabilities are absent at its stated head (c1005b860):
   - the first-save notice: no element or code exists for it (src/ui.js, src/main.js unchanged from A5);
   - the pause menu's default focus on Resume and one-press Resume: src/ui.js unchanged;
   - the save's content, districts and seed fields: src/saving.js unchanged.
   These are the three reds the opening measured; at this head they are simply not built.

## Minutes

About 8 minutes on this case so far (worktree, build, guards, lints; the oracle suite is still running).
