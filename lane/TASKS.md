# J17 tasks (slice 2, fix round 1)

1. [done] Deleted `lane/BASE-HANDOFF.md`; a search finds it named only in this list (as removed).
2. [done] BLUEPRINT-06 Notes bullet: the extra account-database clause is gone; the line is R11's record, key, mark and original "as saves are" sentence. The BLUEPRINT-05 check was a diff of J15's branch against stage-1-build: exactly one hunk (5.4.2), R11's C7-1.
3. [done] `stepsRun` in `src/door.js` is declared at line 29 as the launch counter, set to 0 on launch (39), raised by every step (72, 82), and compared with `untilSteps` (67, 69); the frames answer gives it, not a per-call count. No code change needed.
4. [done] Schema `tickArgs` oneOf: the steps branch rejects `frames`, `fps` and `untilSteps`; the frames branch rejects `steps`. Selftest plants a steps call carrying `untilSteps`.
5. [done] New `harness/tests/door_tick_test.mjs`: a frames call with no fps is refused (this fails if the default of 60 returns), plus the launch counter, the stop and the launch reset. `door_check.py --selftest` gained a planted frames call with no fps.
6. [done] `build/DECISIONS.md`: the verifier's J15 line is restored byte for byte (diff against J15 shows one added line only), and a new audit line hb-20261214-1140-verify records the fps and answer change.
7. [done] B2 Finish and the BUILD-METHOD B2 row now say the game's 60 logic steps a second with the cab's own 120 substeps a second inside it. The advisor is asked in the report.
8. [done] Checks: `door_tick_test.mjs` 11 of 11; `door_check.py --selftest` clean passes and 10 planted faults caught; recorder test and its clean log (6 lines) pass; `node --check` clean.
9. [done] `lane/REPORT.md` and `lane/HANDOFF.md` written and committed; the report carries the final diff stat.
