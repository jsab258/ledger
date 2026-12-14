# J17: J15's plan mends, cleaned to what was decided

Made 14 December 2026 by the Flash lane (job J17, slice 1 of at most 2), from R13's `lane/REVIEW.md` and R11's
`lane/REVIEW.md`.

## Tasks

1. Deleted `test/oracles/C7/c7lib.mjs` and `test/oracles/C7/o2-night-picture.mjs` (both J15's, neither decided by
   R11's C7-3). No line in the plan or in a test list named them: a search of `production/`, `harness/`, `test/`,
   `build/`, `src/` and `data/` found only the files themselves and J15's lane records. C7's plan text in
   `production/lane/build-plan/STAGE-1-PROMPT.md` is untouched. Result: the two files are gone from the branch.
2. Step rate found at 60: `data/tune.json` line 1463, key `tech.fixed_step_hz`, value 60 (src 8.11.2), read by
   `src/game/time.js` as `STEP_SECONDS = 1 / num('tech.fixed_step_hz')`. At 60 a second, 10 real seconds is 600
   steps, so every 600 stays. B2's sentence "at 120 steps a second" was the only disagreeing number; it now says
   "at 60 steps a second" in `STAGE-1-PROMPT.md` (B2 Finish) and in the B2 row of
   `production/lane/build-plan/BUILD-METHOD.md`. The other 600s already agree at 60: B2 and B3's 600 logic steps
   in 10 real seconds, the C7 perf window's 600 ticks, `data/tune.json`'s `tech.perf_window_ticks` 600, and
   `harness/door-contract.schema.json`'s perf `ticks` minimum 600. Nothing else carrying a 600 disagreed. `src/qr/cab.js`'s 120 is the cab physics' own substep, not the game's logic step, and the 3 December method review quotes the old B2 row as its dated anchor; both stay as they are.
3. Door and schema in `src/door.js` and `harness/door-contract.schema.json`. `fps` is now required for a frames
   call: a missing or other fps returns `{ok:false, error:"a frames call needs fps of 30, 60 or 144"}` and the
   default of 60 is gone. The schema's `tickArgs` oneOf now requires `frames` with `fps`. `bankReset` on launch
   stays, and the stop at `untilSteps` stays. The frames answer now returns the frames it ran and the step
   counter since launch it reached (for example `{ok:true, frames:600, steps:600}`); the schema's `tickAnswer`
   splits into `tickStepsAnswer` (steps only, at least 1) and `tickFramesAnswer` (frames and steps, steps at
   least 0). The verifier's audit line in `build/DECISIONS.md` was amended to match. `BANK.spend` exists:
   `createBank` in `src/game/step.js` (line 94), and `spend(frameSeconds)` returns the whole steps owed, an
   integer, capped at 5 a frame. Result: all checks below pass.
4. Checked J15's three file edits against R11. The `BLUEPRINT-05-looks-sound.md` 5.4.2 addition (a fresh
   reviewer's yes at the yard and the ferry landing) is R11's C7-1 decision: kept. The
   `BLUEPRINT-06-interface.md` Notes mark, record shape, `ledger.notes.<drill>` key, original "as saves are"
   sentence and browser-storage-only stage 1 test are R11's B1-2 decision: kept. One phrase J15 added was not
   decided, the account database's "notes collection"; the note now says "in the account database with the same
   fields". The `build/DECISIONS.md` audit line is R11's B2-1 decision: kept, with the task 3 wording amended.
   No other J15 edit was found in those files. Result: every remaining edit is one R11 decided.
5. Quick tests touching the door: `npm test` cannot run in this sparse worktree. `tools/numbers.mjs` and the
   top-level `test/*.mjs` files it chains are absent, and `/home/claude/ready-start` holds only art,
   node_modules and wasm. `build/CODEBASE-MAP.md` names no test for `src/door.js`. `node
   test/builder/a1_fixed_step.mjs` stops before any door code on Node 22.23.5, which rejects the `type: "text"`
   import attribute in `data/ui-text.json` (an environment limit, not this change). What ran and passed:
   - `python3 harness/door_check.py --selftest`: clean log passes, all 8 planted faults caught.
   - `node harness/tests/door_record_test.mjs <dir>`: recorder wrote both logs.
   - `python3 harness/door_check.py <dir>/clean.jsonl`: 6 lines pass the contract.
   - A stub-page door test on the real `createBank`: a frames call with no fps is refused; 60 fps to 600 steps
     gives `{frames:600, steps:600}`; 144 fps to 1,200 gives `{frames:1440, steps:1200}`.
   - The schema accepts steps, frames with fps, and a frames answer with steps reached; it rejects frames
     without fps, a frames answer without the count, and both keys.

## Diff against origin/stage-1-build

```
 build/DECISIONS.md                                     |  1 +
 build/briefs/verify.md                                 |  2 +-
 data/sounds.json                                       |  1 +
 harness/door-contract.schema.json                      | 32 +++++++++-
 lane/HANDOFF.md                                        |  9 +++
 lane/REPORT.md                                         | 71 ++++++++++++++++++++++
 lane/TASKS.md                                          |  8 +++
 production/lane/blueprint/BLUEPRINT-05-looks-sound.md  |  2 +-
 production/lane/blueprint/BLUEPRINT-06-interface.md    |  4 +-
 production/lane/build-plan/BUILD-METHOD.md             |  2 +-
 production/lane/build-plan/COVERAGE-1.csv               |  2 +-
 production/lane/build-plan/STAGE-1-PROMPT.md           | 11 ++--
 src/door.js                                            | 30 +++++++++-
 src/main.js                                            |  2 +
 14 files changed, 163 insertions(+), 14 deletions(-)
```

The J15 work below this slice accounts for `build/briefs/verify.md`, `data/sounds.json`, `COVERAGE-1.csv`,
`src/main.js` and most of the two blueprints; J17 changed `STAGE-1-PROMPT.md` (B2), `BUILD-METHOD.md` (B2 row),
`src/door.js`, the schema, `build/DECISIONS.md` and one phrase in `BLUEPRINT-06-interface.md`. The C7 files J17
deleted do not appear because they were never on `origin/stage-1-build`.
