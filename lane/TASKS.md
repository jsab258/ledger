# J17 tasks (slice 1)

1. [done] Deleted `test/oracles/C7/c7lib.mjs` and `o2-night-picture.mjs`; search found no plan or test-list line naming them; C7 plan text stays. Commit d538fcb40.
2. [done] Step rate 60 (`tech.fixed_step_hz`, data/tune.json, read by src/game/time.js). Kept 10 real seconds and 600 steps; changed B2's "120 steps a second" to 60 in STAGE-1-PROMPT.md and BUILD-METHOD.md. Commit ebbd2d218.
3. [done] fps required for a frames call (missing fps is an error), bankReset on launch kept, untilSteps stop kept, frames answer returns frames run and steps reached; schema updated; `BANK.spend` exists in src/game/step.js and returns the whole steps owed. Checks passed. Commit 1631d5ab7.
4. [done] BLUEPRINT-05 and BLUEPRINT-06 edits are R11's C7-1 and B1-2, kept; dropped J15's undecided "notes collection" phrase; DECISIONS audit line is R11's B2-1, kept. Commit 10ed69327.
5. [done] npm test unavailable in the sparse worktree (tools/ and top-level tests absent); door_check selftest, door recorder test, clean log check and a stub-page door test all pass.
6. [done] `lane/REPORT.md` written, hand-off written, committed.
