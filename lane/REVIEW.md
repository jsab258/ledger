# R13: check that the plan mends were written as decided

**Scope of what I could see.** DIFF-1 covers only `build-plan`, `test`, `data`, `src` and `harness`. REPORT.md's own diff summary also lists `build/DECISIONS.md`, `BLUEPRINT-05-looks-sound.md`, `BLUEPRINT-06-interface.md`, `lane/HANDOFF.md` and `lane/REPORT.md`. None of those are in the diff I was given, so edits that rest on them are marked "not seen". I also did not have J13's FIXES.md, so for the "kept" mends I can check only against R11's wording.

## 1. The mends my check kept or changed

| Mend | Decided | Written as decided? | Notes |
|---|---|---|---|
| C6-4 | change | **Yes** | The two added lines match R11's "better text" word for word, including "C6-O2". They sit after the Reads line. |
| C6-5 | keep | **Yes** | The 5.3.4 line sits in the C6 block. The COVERAGE-1 row for 5.3.4 now carries a matching note: the glass wet row (0, 1, 0, 0) only, the rest Unreal. Status stays `todo`. J13's exact text was not available to compare. |
| C7-1 | keep | **Yes for the Finish clause; the blueprint edit is not seen** | The Finish names A4a's own stands at 22:00 on a seeded night and a fresh reviewer's yes beside the night photograph. The 5.4.2 Standard-line edit in BLUEPRINT-05 is not in the diff. |
| C7-3 | change | **Yes in the plan; the oracle goes beyond the decision (section 2)** | The share comes from `screen().nearBlackShare` at black_level 24. The disc and the 9 by 9 lamp ratio come from the keyframe screenshot at 320 by 180, decoded to linear luminance. Both are taken at the `quay_street_from_quay` stand at 22:00 on both seeds, with Frank in frame. The oracle states the luminance space. |
| C7-4 | change | **Yes** | The benchmark clause is R11's, with 8.11.1's 1,000 and 1.5 million written as hard "at most" caps. The resolution-log clause and both shadow tests are kept. Each names a read: the game's own log, the keyframe screenshots, `LEDGER.benchmark`. The hook names are loose ("the game's own log") but present. |
| B1-1 | change | **Yes** | `"mix_id_pattern": "step.{surface}.{gait}"` is a structured field in `footsteps.rules`, with no prose string. The Finish says footsteps are named `step.<surface id>.<gait id>` and heard by `mix()`, each from its `sounds.json` row. |
| B1-2 | change | **Not seen** | Everything is in BLUEPRINT-06, which is not in the diff. I cannot confirm the kept original sentence, the `data-door="notes"` mark, the key, the record shape, or the "browser storage only" test. |
| B1-3 | change | **Yes** | The B1 block gains one line: the menu, the notes box and the labs page are 6.11.1's part, built here. B9 is untouched and no publish decision is made. |
| B2-1 | change | **Yes in substance; one problem carried over (section 2); audit line not seen** | The schema keeps `oneOf` and adds `frames`, `fps` and `untilSteps`. The door calls the game's own bank (`BANK.spend` through `x.bank`) with dt = 1/fps, and stops on the step counter, not a fixed frame count. The save text is compared at the step-count stop. The DECISIONS audit line is not in the diff. |
| B3-1 | keep | **Yes** | The same recorded input, gears included, ends in the same saved state at the step-counter stop, through B2's frames call and the game's own accumulator. |

**Drops.** C6-1, C6-2, C6-3, C7-2 and B4-1 left no trace in the diff. In particular there is no 5.12.1 hardening, no extra Reads line, no TP-06.3 change, no B4 change and no B9 edit. All five were honoured.

## 2. In the diff but not decided by my check

1. **New C7 oracle code.**
   - R11 said only "say in the oracle which luminance space". The diff adds two new files, `c7lib.mjs` and `o2-night-picture.mjs` (about 190 lines), and neither existed on the head.
   - The files contain choices nobody decided: Frank at {120, 8}, fov 86 forced onto the stand, a 36-point disc polygon, the nearest two `quay_street` lamps, and `passTime` and `goTo` to reach 22:00.
   - The header lists "planted faults (calibration)" but no code plants them. The comment promises a calibration that is not there.
   - The code was syntax-checked only, never run. The same applies to the oracle's use of `window.LEDGER.passTime`, `goTo` and `read()`, and to whether `standAt` honours `stand.fovDeg`.
   - The advisor should treat the oracle as a draft, not a checked mend.
2. **B2 step count versus time.**
   - The B2 and B3 Finish text says "600 logic steps played as 10 real seconds". B2 also says the game runs at 120 steps a second.
   - At 120 steps a second, 600 steps is 5 seconds, and 10 seconds is 1,200 steps. R11's own "1,440 frames at 144 … 600 steps" assumed 60 steps a second.
   - The plan copied the inconsistency. The advisor must fix either the step count or the seconds before the build, or the test is ambiguous.
3. **Extras in the door.**
   - `bankReset` on launch, a default of fps 60 when `fps` is missing, and a stop that cuts the last frame's owed steps are all new.
   - They are reasonable, but not decided.
   - The schema also accepts `fps` or `untilSteps` alongside `steps`, and the frames answer does not return the step count.
   - The diff does not show that `BANK.spend` exists or that it returns a step count.
4. **Files outside the diff.** The BLUEPRINT-05 and -06 edits change design words: the 5.4.2 Standard line and the Notes bullet. Only R11's decisions authorise them. They need checking against the actual files.

**Not found:** no softened test in the visible diff, and no step outside C6, C7, B1, B2 and B3 touched. The visible hunks are in those steps' blocks plus the 5.3.4 coverage row, and no B4 or B9 text changed.

VERDICT: PARTLY — the plan text for every visible mend is as decided, but the advisor should not take the diff as it stands: the 600-steps-versus-10-seconds mismatch must be fixed, the unrun C7 oracle must be treated as a draft, and the blueprint and DECISIONS edits must be checked in the files themselves.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
