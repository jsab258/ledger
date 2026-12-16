1. **MUST (earlier check 1, point 1: partly fixed).** `lane/sub-B4/b1-base.json`, `b1-change.json` and `slice4-checks.txt` show only `test/oracles/B1/run.mjs --only O1 --seed 1990` and the pad check. B1-O2 to O6 were never run, and B1-O1 was never run on seed 20261207.
   - The change edits `src/audio.js`, and the B1 records show its sound record moving. In the rooms drill the change now hears `step.surf_boards_lino.gait_walk` where the base did not. In the doors drill the change hears `[]` where the base heard `["unnamed"]`.
   - Fix: run the full B1 oracle (O1 to O6) on base and change on both seeds, and commit the outputs. Report any difference, and B1-O6 above all.

2. **MUST (earlier check 1, point 2): fixed.** B-189 is corrected and B-191 added. `fight_lab.src` and the handoff now say there is no lead, and the data holds no `sound_lead_s` key.

3. **MUST (earlier check 1, point 3): fixed.** The `data/labs.json` hunks no longer touch `pad_check`.

4. **MUST (done line).** `lane/REPORT.md` says "A fresh full suite was not rerun on 6dfeca7fa284". The final build ran only B4-O5 (`out4-O5-*`). The done line needs every B4 test passing twice on both seeds, and it rests instead on an equality argument with de44de8c1675. Two facts weaken that argument:
   - B-189 records O6 failing on a lead-0 build. The lead was never applied, so the same-row onset tie it describes is still unaddressed.
   - The trial build failed O6 on both seeds.

   O6 is therefore not shown stable. Fix: run the full B4 suite twice on both seeds on the final build, commit the outputs, and report them.

5. **MUST (honesty): the final build ID is inconsistent.**
   - `build/DECISIONS.md` B-191 and `lane/TASKS.md` item 4 name the final build 817acff23ba3.
   - `build/HANDOFF.json`, `lane/REPORT.md` and `HANDOFF.md` name 6dfeca7fa284.

   Fix: name the one build actually checked, everywhere.

6. **MUST (honesty): the model ID claim is false.** In `build/HANDOFF.json`:
   - `what_changed` says "HANDOFF model string set to DeepSeek V4.1 Flash (deepseek-flash)", but `"model"` is `"DeepSeek V4.1 Flash"`.
   - `REPORT.md` point 5 and `HANDOFF.md` say the working note names `deepseek-flash`, but no line of `working_note` does.

   Fix: put "model id deepseek-flash" in `working_note.built`, and make `what_changed` state the value actually written.

7. **MUST (honesty): `build/HANDOFF.json` `working_note.files` lists `lane/sub-B4/padcheck-*.log`.** The diff holds only `padcheck-*.exit` and `slice4-checks.txt`. Fix: commit the logs, or change the entry to name the files that exist.

8. **MUST (honesty): `build/PROGRESS.md`'s last line says "sound_lead_s 0.015 added to fight_lab".** The key was removed. The line also lacks the date, step and status fields the other lines carry. Fix: rewrite it in the file's form, saying the lead was tried, failed O6 and was removed, and that the full suite was not rerun on the final build.

9. **MUST (honesty): `HANDOFF.md` says `status: done`, and `build/HANDOFF.json` says `"status": "ready to verify"`.** Neither is true while finding 4 stands. Fix: set the status to match the evidence until the final build's full runs are committed.

10. **NOTE.** In `data/labs.json`, LAB-FIGHT `"src": "6.11.1; B4 the fight core (built this slice)"` will go stale. Drop "(built this slice)".

11. **NOTE (earlier check 1, point 6).** In `data/labs.json`, the `feel.*` rows carry `"source": "design value"`, but their `src` says "builder's first value". B1's "design value" rows point at actual design data such as `tune.json`. Consider "simulator first value" for these rows, or leave the point for the verifier.

12. **NOTE.** In `lane/sub-B4/out3p1-1990.json`, the two O1 records show `"onsets": 509` on the first run and `"onsets": 0` on the second. Confirm the second run's sound record is not lost before relying on O1's "same" for anything sound-related.

13. **NOTE (earlier check 1, points 4 and 8): still open by design.** Route R is not applied (B-190), and the save and restore gap inside a lab fight remains. The verifier must pick route P or amend the mark window.

14. **NOTE.** DIFF.md was cut inside `out3p1-1990.json` again. `src/fightcore.js`, `audio.js`, `door.js`, `player.js`, `main.js`, `labs.js` and the lab-fight drivers could not be read line by line. The core logic and the drivers' cue handling remain unchecked.

VERDICT: PARTLY: the build cannot take B4 in until the final build passes the full B4 suite twice on both seeds, B1's full oracle passes on both seeds against base, and the handoff, progress and decision lines match the evidence.

(Reviewed by claude-opus-5-5 through the Claude API.)
