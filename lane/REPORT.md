# J17: J15's plan mends, cleaned to what was decided

Made 14 December 2026 by the Flash lane (job J17, slice 3 of at most 2: fix round 2 of the Claude check in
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
   landing), so it stays. `BLUEPRINT-06-interface.md`: J15 made two hunks (commit `33049922a`). Hunk 2 is
   R11's B1-2 (the Standard test read back from browser storage only) and stays. Hunk 1 is the Notes line, to
   which J15 added the clause "and in the account database's notes collection, with the same fields" after
   the browser storage key. That clause is J15's own, not R11's, so task 4 sends it back to stage-1-build's
   text: slice 1 shortened it to "and in the account database with the same fields", and slice 2 removed it
   entirely. The Notes bullet now reads (current line):

   `- Notes: each drill has a notes box where he types what he felt, marked data-door="notes". A note is one record, {drill, build, date, feelRows, text}, kept under browser storage key ledger.notes.<drill>. Notes are kept in browser storage and the account database, as saves are (8.11.3), and are read at the next fix round (chosen 13c).`

   R11's B1-2 words, quoted whole from `git show origin/flash-lane/R11:lane/REVIEW.md`:

   > 2. **Change.** A record shape, key and box mark are needed. But the mend changes "kept in browser storage and the account database, as saves are" to "when the account database exists", which quietly softens the design. Keep the original sentence, and make the stage 1 test browser storage only. Check that a data-door mark is allowed under the frozen door, and that the reload keeps storage. Otherwise keep the record `{drill, build, date, feelRows, text}`, the key `ledger.notes.<drill>` and the test text.

   R11 did not decide the notes-collection clause, so it is not put back; the bullet carries R11's record, key,
   mark, "Keep the original sentence" (the original sentence is unchanged from stage-1-build) and browser
   storage only test, nothing more. `build/DECISIONS.md`: the J15 audit line is R11's B2-1 and is restored as
   J15 wrote it; the new line for the door change is labelled a Flash-lane (J17) note, not a verifier heartbeat.

5. **Quick tests touching the door.** `npm test` cannot run in this sparse worktree: `tools/` and the top-level
   `test/*.mjs` files are absent (`package.json` chains `tools/numbers.mjs` first), and `build/CODEBASE-MAP.md`
   names no test for `src/door.js`. What ran and passed this round:
   - `node harness/tests/door_tick_test.mjs`: 13 of 13 checks (new, committed), including the no-fps refusal and
     the 120 fps refusal.
   - `python3 harness/door_check.py --selftest`: clean log passes and all 10 planted faults caught.
   - `node harness/tests/door_record_test.mjs <dir>`: recorder wrote both logs.
   - `python3 harness/door_check.py <dir>/clean.jsonl`: 6 lines pass the contract.
   - `node --check harness/tests/door_tick_test.mjs`: clean.

   Plainly: the real bank and the real browser path are untested here. `door_tick_test.mjs` runs on a
   stand-in page with a stand-in bank `bank: (dt) => Math.round(dt * 60)` that has no 5-step cap, not the real
   `src/game/step.js` bank, and no browser ran; the game itself was not built or played.

## The Claude check's points (fix round 1)

1. **MUST, stray hand-off.** `lane/BASE-HANDOFF.md` is deleted; J15's record stays on the J15 branch. Only the
   lane records (`CRITIQUE.md`, `HANDOFF.md`, `REPORT.md`, `TASKS.md`) name it now, all as removed. It no longer
   appears in the diff.
2. **MUST, BLUEPRINT-06 wording.** Corrected in fix round 2 (see task 4 above): what was removed was J15's
   own clause "and in the account database's notes collection, with the same fields" from J15's hunk 1, first
   shortened in slice 1 and then removed entirely in slice 2. R11's B1-2 words are quoted beside the new
   bullet in task 4; R11 did not decide that clause, so it is not restored. The BLUEPRINT-05 check is stated
   in task 4 above: a whole-file diff of J15's branch against stage-1-build, exactly one hunk, R11's C7-1.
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
   back; in fix round 2 a frames call at 120 fps is also checked and must be refused with nothing banked. The
   test also checks dt = 1/fps banked, the launch counter in the answer, the `untilSteps` stop on that counter
   (with the last frame cut to the counter), the launch reset, and that the steps branch is unchanged.
   `door_check.py --selftest` gains a planted frames call with no fps. The earlier mention of a stub-page test
   was a throwaway run; this replaces it.
6. **NOTE, DECISIONS.** The verifier's `hb-20261212-2020-verify` line is restored byte for byte (a diff against
   J15's branch shows one added line and no changed line). The new line for the door change is a Flash-lane
   (J17) note, 14 Dec 2026 (relabelled in fix round 2 so it no longer claims a verifier heartbeat id or time);
   it records the fps requirement, the sealed schema branches and the answer's launch counter, and says the
   J15 audit line above stands as J15 wrote it.
7. **NOTE, the cab's rate.** The B2 Finish and the BUILD-METHOD B2 row now read "the game's 60 logic steps a
   second (the cab's own physics at 120 substeps a second inside it)" and "stepped at the game's 60 logic steps
   a second, with the cab's own physics at 120 substeps a second inside it". This keeps the game's true step
   rate while no longer hiding the cab's 120. Question for the advisor: if the row should name only the game's
   rate, the parenthetical can go; the 120 is true of `src/qr/cab.js` alone.

## The Claude check's points (fix round 2)

1. **MUST, report wording on BLUEPRINT-06.** Task 4 and point 2 now state what was actually removed and from
   where: J15's clause "and in the account database's notes collection, with the same fields" in J15's hunk 1,
   not a slice-1 phrase; slice 1 shortened it, slice 2 removed it. R11's B1-2 words are quoted beside the new
   Notes bullet so the match shows. R11 did not decide the notes-collection clause, so the bullet's text is
   unchanged and the clause stays out.
2. **NOTE, fps 120 test.** `harness/tests/door_tick_test.mjs` now calls `door.tick({ frames: 5, fps: 120 })`
   and requires `ok === false` with nothing banked; it fails if the door accepts 120 fps or brings back a
   default. The test runs 13 of 13 checks.
3. **NOTE, untested paths.** Task 5 above says plainly that the real bank and the real browser path are
   untested here; the test uses a stand-in bank with no cap and no browser ran.
4. **NOTE, DECISIONS line.** The new `build/DECISIONS.md` line is relabelled "Flash-lane note (J17), 14 Dec
   2026" and no longer uses a verifier heartbeat id; it says it is not a verifier audit.

## Step rate

60 steps a second: `data/tune.json` line 1463, key `tech.fixed_step_hz`, value 60, src 8.11.2; read by
`src/game/time.js` as `STEP_SECONDS = 1 / num('tech.fixed_step_hz')`. Ten real seconds is 600 steps.

## Diff against origin/stage-1-build

```
 build/DECISIONS.md                                 |   2 +
 build/briefs/verify.md                             |   2 +-
 data/sounds.json                                   |   1 +
 harness/door-contract.schema.json                  |  32 +++++-
 harness/door_check.py                              |   2 +
 harness/tests/door_tick_test.mjs                   |  76 ++++++++++++++
 lane/CRITIQUE.md                                   |  18 ++++
 lane/HANDOFF.md                                    |   9 ++
 lane/REPORT.md                                     | 150 +++++++++++++++++++++
 lane/STATE.json                                    |  42 ++++++++
 lane/TASKS.md                                      |   7 ++
 .../lane/blueprint/BLUEPRINT-05-looks-sound.md     |   2 +-
 .../lane/blueprint/BLUEPRINT-06-interface.md       |   4 +-
 production/lane/build-plan/BUILD-METHOD.md         |   2 +-
 production/lane/build-plan/COVERAGE-1.csv           |   2 +-
 production/lane/build-plan/STAGE-1-PROMPT.md       |  11 +-
 src/door.js                                        |  30 +++++-
 src/main.js                                        |   2 +
 18 files changed, 380 insertions(+), 14 deletions(-)
```

The J15 work below this slice accounts for `build/briefs/verify.md`, `data/sounds.json`, `COVERAGE-1.csv`,
`src/main.js`, `src/door.js`'s frames call and most of the two blueprints and the plan. J17 changed
`STAGE-1-PROMPT.md` (B2), `BUILD-METHOD.md` (B2 row), `src/door.js` (the fps requirement and the answer),
the schema, `harness/door_check.py` and the new test, `build/DECISIONS.md` (J15's line restored, a new
Flash-lane note), and BLUEPRINT-06's Notes bullet (J15's undecided notes-collection clause removed). The two
deleted C7 files do not appear because they were never on `origin/stage-1-build`.
