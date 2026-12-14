# J17: J15's plan mends, cleaned to what was decided

Made 14 December 2026 by the Flash lane (job J17, slice 2 of at most 2: fix round 1 of the Claude check in
`lane/CRITIQUE.md`), from R13's and R11's `lane/REVIEW.md`.

## The brief's tasks

1. **C7's unrun oracle removed.** `test/oracles/C7/c7lib.mjs` and `test/oracles/C7/o2-night-picture.mjs` are
   deleted, and no line in the plan or a test list named them (a search of `production/`, `harness/`, `test/`,
   `build/`, `src/` and `data/` found only the files and J15's lane records). C7's plan text is untouched; the
   oracle is owed when C7 is built. Result: neither file is on the branch.

2. **The step rate is the game's 60 a second.** Found at `data/tune.json` line 1463, key `tech.fixed_step_hz`,
   value 60 (src 8.11.2); `src/game/time.js` reads it as `STEP_SECONDS = 1 / num('tech.fixed_step_hz')`. Ten
   real seconds is therefore 600 steps, and every 600 stays: B2 and B3's "600 logic steps played as 10 real
   seconds", the C7 perf window's 600 ticks, `data/tune.json`'s `tech.perf_window_ticks` 600, and the schema's
   perf `ticks` minimum 600. B2's "at 120 steps a second" was the one disagreeing number; both places (the B2
   Finish and the BUILD-METHOD B2 row) now say the game's 60 logic steps a second, with the cab's own physics
   at 120 substeps a second inside it (see the advisor question at the end). `src/qr/cab.js` keeps its own
   120 (`STEP = 1 / 120`), which is the cab's substep, not the game's logic step.

3. **The frames call.** In `src/door.js` and `harness/door-contract.schema.json`: `fps` is required for a
   frames call, and a missing or other fps returns `{ok:false, error:"a frames call needs fps of 30, 60 or 144"}`;
   the default of 60 is gone. `bankReset` still runs on launch, the stop at `untilSteps` stays, and the frames
   answer returns the frames run and the step counter since launch reached (for example
   `{ok:true, frames:600, steps:600}`). `BANK.spend` exists: `createBank` in `src/game/step.js` (line 94) and
   its `spend(frameSeconds)` returns the whole steps owed, an integer, capped at 5 a frame.

4. **J15's blueprint and DECISIONS edits checked against R11.** `BLUEPRINT-05-looks-sound.md`: checked by
   `git diff origin/stage-1-build origin/flash-lane/J15 -- production/lane/blueprint/BLUEPRINT-05-looks-sound.md`,
   which shows exactly one hunk (the 5.4.2 readable line, 1 insertion, 1 deletion); it is R11's C7-1 keep (a
   fresh reviewer's yes at A4a's own stands, named in the plan as Mickey's yard and the quay at the ferry
   landing), so it stays. `BLUEPRINT-06-interface.md`: J15's two hunks are R11's B1-2 (the Notes record shape,
   key, box mark and the original "browser storage and the account database, as saves are" sentence; the
   Standard test read back from browser storage only), so they stay; J17's own earlier phrase "in the account
   database with the same fields" was not R11's and is now gone entirely. `build/DECISIONS.md`: the J15 audit
   line is R11's B2-1 and is restored as J15 wrote it, with a new audit line for the door change beside it.

5. **Quick tests touching the door.** `npm test` cannot run in this sparse worktree: `tools/` and the top-level
   `test/*.mjs` files are absent (`package.json` chains `tools/numbers.mjs` first), and `build/CODEBASE-MAP.md`
   names no test for `src/door.js`. What ran and passed this round:
   - `node harness/tests/door_tick_test.mjs`: 11 of 11 checks (new, committed).
   - `python3 harness/door_check.py --selftest`: clean log passes and all 10 planted faults caught.
   - `node harness/tests/door_record_test.mjs <dir>`: recorder wrote both logs.
   - `python3 harness/door_check.py <dir>/clean.jsonl`: 6 lines pass the contract.
   - `node --check harness/tests/door_tick_test.mjs`: clean.

## The Claude check's points (fix round 1)

1. **MUST, stray hand-off.** `lane/BASE-HANDOFF.md` is deleted; J15's record stays on the J15 branch. Only the
   lane records (`CRITIQUE.md`, `HANDOFF.md`, `REPORT.md`, `TASKS.md`) name it now, all as removed. It no longer
   appears in the diff.
2. **MUST, BLUEPRINT-06 wording.** The Notes bullet now reads R11's words: the record
   `{drill, build, date, feelRows, text}`, the key `ledger.notes.<drill>`, the `data-door="notes"` mark, then
   the original sentence "Notes are kept in browser storage and the account database, as saves are (8.11.3)".
   No clause of J17's or J15's remains. The BLUEPRINT-05 check is stated in task 4 above: a whole-file diff of
   J15's branch against stage-1-build, exactly one hunk, R11's C7-1.
3. **NOTE, `stepsRun`.** Confirmed in `src/door.js`: declared at line 29 as "the step counter since launch",
   set to 0 on launch (line 39), raised once per step (lines 72 and 82), compared with `untilSteps` at lines 67
   and 69, and returned as the frames answer's `steps` (line 77). It is the launch counter, not a per-call
   count; the new test shows a stop at 20 after a prior 10 steps answering 20, never 10. No code change.
4. **NOTE, schema `oneOf`.** `tickArgs`' steps branch now carries `"not": {"anyOf": [frames, fps, untilSteps
   required]}`, and the frames branch carries `"not": {"required": ["steps"]}`. A `{steps, frames}` call with no
   fps now matches neither branch, so the schema rejects it as well as the door. A planted fault in
   `door_check.py --selftest` covers a steps call carrying `untilSteps`.
5. **NOTE, no test for the new behaviour.** `harness/tests/door_tick_test.mjs` is new and committed. It runs
   `makeDoor` on a stand-in page: a frames call with no fps is refused, so it fails if the default of 60 comes
   back; it also checks dt = 1/fps banked, the launch counter in the answer, the `untilSteps` stop on that
   counter (with the last frame cut to the counter), the launch reset, and that the steps branch is unchanged.
   `door_check.py --selftest` gains a planted frames call with no fps. The earlier mention of a stub-page test
   was a throwaway run; this replaces it.
6. **NOTE, DECISIONS.** The verifier's `hb-20261212-2020-verify` line is restored byte for byte (a diff against
   J15's branch shows one added line and no changed line). A new audit line, `hb-20261214-1140-verify`, records
   the fps requirement, the sealed schema branches and the answer's launch counter, and says the verifier's
   line above stands as written.
7. **NOTE, the cab's rate.** The B2 Finish and the BUILD-METHOD B2 row now read "the game's 60 logic steps a
   second (the cab's own physics at 120 substeps a second inside it)" and "stepped at the game's 60 logic steps
   a second, with the cab's own physics at 120 substeps a second inside it". This keeps the game's true step
   rate while no longer hiding the cab's 120. Question for the advisor: if the row should name only the game's
   rate, the parenthetical can go; the 120 is true of `src/qr/cab.js` alone.

## Step rate

60 steps a second: `data/tune.json` line 1463, key `tech.fixed_step_hz`, value 60, src 8.11.2; read by
`src/game/time.js` as `STEP_SECONDS = 1 / num('tech.fixed_step_hz')`. Ten real seconds is 600 steps.

## Diff against origin/stage-1-build

```
 build/DECISIONS.md                                 |  2 +
 build/briefs/verify.md                             |  2 +-
 data/sounds.json                                   |  1 +
 harness/door-contract.schema.json                  | 32 +++++++++-
 harness/door_check.py                              |  2 +
 harness/tests/door_tick_test.mjs                   | 70 +++++++++++++++++++++
 lane/CRITIQUE.md                                   | 22 +++++++
 lane/HANDOFF.md                                    |  9 +++
 lane/REPORT.md                                     | 116 +++++++++++++++++++++
 lane/STATE.json                                    | 26 +++++++
 lane/TASKS.md                                      | 11 +++
 .../lane/blueprint/BLUEPRINT-05-looks-sound.md     |  2 +-
 .../lane/blueprint/BLUEPRINT-06-interface.md       |  4 +-
 production/lane/build-plan/BUILD-METHOD.md         |  2 +-
 production/lane/build-plan/COVERAGE-1.csv           |  2 +-
 production/lane/build-plan/STAGE-1-PROMPT.md       | 11 ++--
 src/door.js                                        | 30 ++++++++-
 src/main.js                                        |  2 +
 18 files changed, 331 insertions(+), 14 deletions(-)
```

The J15 work below this slice accounts for `build/briefs/verify.md`, `data/sounds.json`, `COVERAGE-1.csv`,
`src/main.js`, `src/door.js`'s frames call and most of the two blueprints and the plan. J17 changed
`STAGE-1-PROMPT.md` (B2), `BUILD-METHOD.md` (B2 row), `src/door.js` (the fps requirement and the answer),
the schema, `harness/door_check.py` and the new test, `build/DECISIONS.md`, and one phrase in
`BLUEPRINT-06-interface.md` (now removed). The two deleted C7 files do not appear because they were never on
`origin/stage-1-build`.
