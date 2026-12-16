# Check of SB4 (B4, the fight core), slice 3 hand-off

Not checked: DIFF.md was cut inside lane/sub-B4/out-1990.json. The hunks for src/fightcore.js, src/audio.js, src/door.js, src/player.js, src/main.js, src/labs.js, test/drivers/lab-fight/ and the out3* outputs were not sent. So the code was not read line by line, and the "passed twice on both seeds" claim rests on the worker's word and file names only. The findings below come from DECISIONS.md, HANDOFF.json, PROGRESS.md, data/labs.json, REPORT.md and the visible part of out-1990.json.

1. MUST. data/labs.json, hunk `@@ -440,5 +648,62 @@` (fight_lab): `sound_lead_s` is not there.
   - The block ends with `sound_hold_s` and `sound_tail_share` only; the 0.015 appears just inside the `src` sentence.
   - B-189, REPORT.md ("sound_lead_s added B-189") and HANDOFF.json (number_sources, files) all say the row is in the data.
   - So either src/audio.js carries 0.015 as a literal or fallback, or the lead is not applied and O6 passed without the B-189 remedy, or the committed data is not what build de44de8c1675 was made from.
   - Fix: add `"sound_lead_s": 0.015` to fight_lab, make rowSound read it with no literal in code, rebuild, and rerun the suite twice on both seeds on the new build hash.

2. MUST. Earlier steps' tests were not run (REPORT.md "B1 walking tests: not run"; HANDOFF.json tests_ran).
   - The brief asks for "the earlier steps' tests you touch still passing".
   - The change touches what B1's tests drive: src/labs.js (walking drills filtered to LAB-WALK, Fight ring now a live menu button), src/player.js (keys routed to the core before labKey, R reused for the ladder), src/main.js, src/audio.js, src/door.js and `LAB-FIGHT built: true`.
   - "B1 in progress" is no reason: PROGRESS 21:15 records B1 O1 to O6 passing on both seeds.
   - Fix: run test/oracles/B1/run.mjs on both seeds on the handed-off build and put each result in REPORT.md; mend anything that fails.

3. MUST. HANDOFF.json and REPORT.md say "determinism lint not runnable: acorn missing in sparse copy".
   - The B1 hand-off this change replaces ran it with `--modules /home/claude/ready-start/node_modules`, and ran harness/numbers.mjs the same way.
   - A new 519-line simulation file went in with neither check, and the numbers check is the one that would catch a literal such as finding 1's.
   - Fix: run both with that `--modules` path and report the results; correct the "not runnable" line.

4. MUST. data/labs.json, hunk `@@ -39,22 +40,86 @@` (pad_check buttons): B1's block is rewritten.
   - The one-line objects are spread over 80 lines and the glyphs turned into \u escapes, with no change of content.
   - This is outside the job and will collide with B1's work on the same file.
   - Fix: restore the block byte for byte from the base and write only the added B4 rows.

5. MUST. data/labs.json, fight_lab.timing: `behind_reach_m` is 1.7 and labelled a builder's first value.
   - CS-13, quoted in the B4 oracle's own source line, says "An unaware man reached within 1 m from behind".
   - O4 walks to 0.897 m, so it passes either way.
   - Fix: set it to 1.0 with src CS-13; or, if it measures something else, say what in its src and show where the 1 m rule is held.

6. MUST. build/HANDOFF.json `"model": "DeepSeek V4.1 Flash"`. The brief gives the string as "DeepSeek V4.1 Flash (deepseek-flash)". Fix: set it exactly.

7. MUST. src/fightcore.js, by the worker's own note (B-190; HANDOFF.json not_designed): the core keeps the opponent object across loadWeek, which rebuilds G.people.
   - A save and restore inside a lab fight therefore leaves the core on a dead object.
   - B4's Routes include R, and B1's route R did save inside a lab drill (at 619 ticks in Pace).
   - If the verifier amends the mark window as the worker asks, the step fails on the worker's code.
   - Fix: hold the opponent's id and look him up in G.people each step, or relink on load, and say so in B-190.

8. NOTE. data/labs.json fight_lab.timing: `foe_hit_harm` is 0.05 against `down_harm` 12, while `jab_harm` is 1.
   - Frank cannot be floored in the lab, so O3's "0 floored in guard" would pass with the guard doing nothing.
   - It also sits badly with B-186's "same actions and thresholds".
   - Quote the CS-05 figure in the src, or list it under not_designed.

9. NOTE. build/HANDOFF.json: `flagged_oracles` is empty and status is "ready to verify", yet B-190 asks the verifier for a ruling on route R. B1's like case (B-183) was listed. Add B-190 to flagged_oracles.

10. NOTE. build/HANDOFF.json player_moments says "None observed". Things a player would meet belong there:
    - every fight sound now carries a 1.0 s tail and starts 15 ms late (B-188, B-189);
    - the man never guards;
    - the scene is at 04:00.

11. NOTE for the take-in, not the worker's fault except the last point.
    - Ids B-186 to B-190 may clash with lines the build has added since the base.
    - build/HANDOFF.json replaces B1's live "oracle flagged" hand-off.
    - build/PROGRESS.md is not among the brief's builder paths; it has two "slice 1" lines and none for slice 2.

12. NOTE. lane/sub-B4/: the out-*, out2-* and out-fix-* files (about 29,000 lines) are outputs from superseded builds. Keep only out3*.
    - Also, out3p1-20261207.json has 5542 lines and out3p2-20261207.json has 5541. Say what differs between the two passes on the same seed.

13. NOTE. data/labs.json: the seven new feel rows repeat fight_lab.timing values as second copies. Have the pause page read the timing rows, or name the timing key in each feel row's src, so they cannot drift apart.

14. NOTE. No decision line says which EARLIER-WORK.json entries serving B4 were reused or not; only melee_drills.py's event format is named in B-186. Add one line. The reuse_check tool does not apply here, since no STAGE-1-PROMPT.md block was changed.

VERDICT: PARTLY. The build cannot take the work in yet: the seven MUST points need a fix round, and the unsent src/ and test/drivers hunks still have to be read.

(Reviewed by claude-fable-5-2 through the Claude API.)
