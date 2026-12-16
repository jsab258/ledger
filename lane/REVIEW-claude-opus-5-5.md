1. MUST, done line and honesty: build/HANDOFF.json `next_action` and `working_note.built`, lane/REPORT.md O1/O3/O4, and lane/HANDOFF.md all claim every oracle "passes twice on both seeds on build 99462ba9a688". The report does not show that.
   - O1 route P (both drills) and Noisy floors route R are shown once, in slice 2.
   - O3 and O4 are shown once, in slice 3.
   - test/oracles/B6/run.mjs was never run whole. O1, O2 and O5 to O7 were assembled from b6lib pieces in parallel workers.

   Fix: run `node test/oracles/B6/run.mjs` whole, twice on each seed, on the final build. Record each run's exit and per-oracle lines in lane/REPORT.md. Only `judge owed` on O6 may remain.

2. MUST, src/main.js, `hook.wet` hunk (`wetRow: under && u.wetRow ? ... : Array.isArray(u.wetRow) ? ... : lookWetRow(...)`). This has two faults.
   - When `under` is false, `u` is the not-found case (the line above uses `under ? u.row : ...`). If `u` is undefined, `u.wetRow` throws.
   - The fallback makes up a wet row for every material that has none, so O7's "0 without a good row" passes by the hook inventing the data rather than the scene having it.

   Fix: revert this line to `under && u.wetRow ? [...u.wetRow] : null`. Give the unrowed materials real rows in the look data, or report them as failing.

3. MUST, src/main.js, `loop()` hunk (`if (!stepped) {`). On the stepped clock the light easing is now skipped everywhere, but `fx.light` is set only inside the lab-drill branch of `logic()`. Every stepped-clock run outside a lab, which includes the earlier steps' oracles, now has a frozen corner light cue.

   Fix: set `fx.light` from `G.tom.light` on stepped ticks in the town branch as well, or limit the `!stepped` guard to `G.lab` drills. Rerun the LOOK and B1 oracles to show they still pass.

4. MUST, src/stealth.js `labBot`, the `hear` closure (always `hour: 3`) against `reaches.hear_m` (scene hour). For the day scene the run judges and hears footsteps at the night reach, while the reported `hear_m` is 0 at noon. "Bot reaches equal the map's at the scene's hour" therefore passes on a figure the run does not use, which breaks G12's one rule (2.2.4, at noon nothing).

   Fix: either report the reach the run actually uses, or play the day scene with the map's noon reach. If CS-12's figures then fall outside the window, flag the oracle in a decision line, as B-183 did, instead of splitting the reach.

5. MUST, data/labs.json `LAB-STEALTH-NOISYFLOOR` goal `stand_hold` 33 s, and `light_hold` 10 s ×3 (B-187). The goals are padded so the drill outlasts route R's mark. The worker's own cannots and player_moments call the 33 s stand a chore. B-183 already rules that padding to reach the mark is not allowed.

   Fix: cut the stand to what the drill needs (or remove it), set the holds by what the oracle's samples need, and flag the route R window in a decision line as B-183 did.

6. MUST, data/labs.json, `pad_check.buttons` hunk. This reformats B1's sixteen one-line button rows into multi-line objects with no change of content, which rewrites a file outside the job. Fix: revert this hunk.

7. MUST, data/labs.json `stealth.bot`. Several rows are not covered by the `src` line: `commit_step_s` 0.45, `glance_phase_s` [0, 20], `held_back_waits` 3, `shadow_freeze_light` 0.5, `shadow_freeze_factor` 0.7 and `ctl_runs` 500. Fix: name the source line in combat_sim.py or CS-12 for each, or mark it "builder's first value" in `src` and in HANDOFF.json number_sources.

8. MUST, build/HANDOFF.json `"model": "DeepSeek V4.1 Flash"`. The brief requires `"DeepSeek V4.1 Flash (deepseek-flash)"`. Fix: use that exact string.

9. NOTE, src/render/look.js `lookSwitch`, second `lightCue` line. For any non-boolean value it sets `LIGHT_CUE = true`, which is dead logic beside the boolean line. In src/main.js `hook.look`, `turnDrawn = ''` is unexplained.

   Fix: drop the second line. Keep the `lightCue` switch only if the B6 README asks for `look({ lightCue })`; otherwise remove it along with the effects.js branch.

10. NOTE, src/labs.js `labStep`, `stand_hold`. It counts standing anywhere, while the cue says "Stop on the deck". Fix: require `labSurfaceAt(run.drill, t.x, t.z) === 'surf_iron'` while counting.

11. NOTE, lane/TASKS.md. Item 4 is still "(running)" and item 6 "(pending)", although the hand-off says done. Fix: mark both done, or say what is left.

12. NOTE, data/labs.json `stealth.perception.constants`. This carries unused rows from Perception.h whose names speak of a bar and a bottle smash (`AmbientBarBusy`, `LoudBottleSmash`). Fix: keep only the constants the PERCEPTION audit functions read.

VERDICT: PARTLY. The build cannot take the work in until the fabricated wet rows, the frozen stepped-clock light, the split day-scene reach and the padded holds are mended and run.mjs is shown passing twice on both seeds.

(Reviewed by claude-opus-5-5 through the Claude API.)
