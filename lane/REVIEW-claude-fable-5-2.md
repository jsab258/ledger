**Earlier MUST points**

- Earlier 1 (B1 tests on the touched paths): partly fixed. The padcheck and B1-O1 runs and the determinism lint are now there, but see finding 3.
- Earlier 2 (`sound_lead_s`): fixed in what I can see. `fight_lab` holds no such key, and B-189, B-191 and the hand-off now say the lead is 0. The `src/audio.js` comment was not in the part of DIFF.md sent.
- Earlier 3 (`pad_check`): fixed. The `data/labs.json` hunks are only the Fight ring additions and one `open_points` line.

**Findings**

1. MUST: done line, `lane/REPORT.md` "B4 results on final runtime". The full B4 suite was not run on the build handed in; only O5 was. The two full passes are on de44de8c1675, with an argument that the runtime is the same.
   - That argument is weakest for O6, which depends on sound sampling timing.
   - B-189 records an O6 failure on this same runtime (seed 20261207, second pass, one impact unheard). Its correction says the remedy was never applied, so by the records the cause it names (overlapping same-row impacts under the 1.0 s hold) still stands.
   - Fix: run the full suite twice on both seeds on the final build and commit the verdicts. Add to B-189 that the 07:56 failure has no fix in the build, and how many O6 runs have now passed without it. If it shows again, mend it another way, since B-191 shows the lead breaks the choke whoosh.

2. MUST: honesty, `build/DECISIONS.md` B-191 and `lane/TASKS.md` item 4. Both name the final build as 817acff23ba3. `build/HANDOFF.json`, `lane/REPORT.md` and `lane/HANDOFF.md` name 6dfeca7fa284. Fix: name one final build everywhere, and say which build the B1 padcheck and B1-O1 "change" runs were made on.

3. MUST: earlier tests, `lane/sub-B4/b1-change.json` and REPORT "Checks". Only B1-O1 was run on the change, on seed 1990 only.
   - B-186 changes what R does (ladder climb or Reset), which B1-O3 tests.
   - `src/audio.js` is changed, which B1-O6 tests.
   - The verdict detail in `b1-base.json` and `b1-change.json` is identical as claimed, but the sounds heard differ between them. For example, doors hears "unnamed" on base and nothing on the change.
   - Fix: run the whole B1 suite on base and change on both seeds, and report each oracle's verdict side by side.

4. MUST: honesty, `build/PROGRESS.md` last line. It says "sound_lead_s 0.015 added to fight_lab", but the key is not in `data/labs.json`. Fix: rewrite the line in the form of the lines above it (date, time, slice, status) to say the lead was tried on 1ae47e550a59, failed O6 and was removed.

5. MUST: honesty, `build/HANDOFF.json` `working_note.files`. It names `lane/sub-B4/padcheck-*.log`. Neither the diff nor the worker's own stat has any such file; only `padcheck-*.exit` and `slice4-checks.txt` exist. Fix: name the files that exist, or commit the logs.

6. NOTE: DIFF.md was again cut inside `lane/sub-B4/out3p1-1990.json`, so none of the code or the new drivers was sent. I could not check the core's logic or whether the drivers would fail with a fault present.
   - Not sent: `src/fightcore.js`, `audio.js`, `door.js`, `player.js`, `main.js`, `labs.js` and `test/drivers/lab-fight/`.
   - The cause is about 33,000 lines of oracle output in `lane/sub-B4/`. Cut each to its `verdicts` block, and drop the `out4p1-*` records of the failed trial build, so the next check can read the code.

7. NOTE: `build/HANDOFF.json` `flagged_oracles` is empty and the status is "ready to verify". B-190 asks the verifier to rule on route R, which never applies. B1's hand-off listed the same case (B-183) under `flagged_oracles`. List route R there with B-190.

8. NOTE: `lane/sub-B4/out3p1-1990.json`, records `one`, shows `"deeds": 2` after the fight. The Labs panel says nothing done in a lab is a deed. Confirm the 2 is the count at launch and not two deeds written by the core; if the core writes them, stop it in a lab.

9. NOTE: `data/labs.json` `fight_lab.timing.src` gives CS-05 as the source of `foe_hit_harm` and the down threshold of 12. `HANDOFF.json` `number_sources` calls harm 1/3/12 builder's first values. Make the two agree.

10. NOTE: B-186 has R climb the ladder while a rung climb is open and reset the drill otherwise, with no source named. Name the verb book row or the oracle README line. If there is none, call it a builder's first value and say what resets the drill in the middle of a climb.

VERDICT: PARTLY. The build should not take B4 in until the full suite has passed twice on both seeds on the one named final build, B1's suite is shown unchanged by it, and the three record faults are corrected.

(Reviewed by claude-fable-5-2 through the Claude API.)
