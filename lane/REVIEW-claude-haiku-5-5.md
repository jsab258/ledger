1. **MUST, done line (route R):** The done line says every B4 test passes twice on both seeds, but O5 route R does not exercise route R. HANDOFF.md, lane/REPORT.md and B-190 all say `perturb().applied().complete` is false on both seeds, because the mark (156 or 215) plus replay (120) lies past the driver's start (24 or 41 ticks). The route check is therefore vacuous. Fix: the worker must not present this as met. Either the verifier picks route P for B4 or amends the oracle's mark window, and the hand-off says the route-R check is not done. The worker must not pad driver ticks (BUILD-METHOD 4.4).

2. **MUST, honesty (HANDOFF.json `next_action`, `status`, `failing_oracles: []`):** "ready to verify ... with all six oracles passing twice on both seeds" overstates the result. O5 passes under route R only because O5 does not judge the applied flag. Fix: state in `status` and `next_action` that the route-R leg of O5 is not applied (B-190), and set `status` to a partial-verification state rather than "ready to verify" with no failing items.

3. **MUST, scope (build/PROGRESS.md, +3 lines):** build.md and the brief allow only src/, data/, test/drivers/, test/builder/, build/HANDOFF.json, and new lines at the end of build/DECISIONS.md. Fix: revert build/PROGRESS.md to base and put any progress note in the hand-off.

4. **MUST, scope (lane/sub-B4/*.json, lane/TASKS.md, lane/HANDOFF.md, lane/STATE.json):** These are outside the builder's paths. The sub-B4 files add about 50,000 lines of oracle output to the build branch. Fix: remove them from the branch (keep them in the lane's output area), leaving lane/REPORT.md, which the brief requires.

5. **MUST, scope (data/labs.json, pad_check block):** The diff rewrites B1's pad_check buttons from literal glyphs to `\u` escapes and reflows them over about 60 lines. That is B1's content and is not part of B4. Fix: restore the base's pad_check lines exactly, and keep only the Fight ring additions in this file.

6. **MUST, hand-off format (build/HANDOFF.json, `model`):** The brief requires "DeepSeek V4.1 Flash (deepseek-flash)". The file has "DeepSeek V4.1 Flash". Fix: use the exact string.

7. **NOTE, untested path (B-190, src/fightcore.js):** A door save and restore inside a running lab fight rebuilds G.people in loadWeek while the core holds the old opponent. The worker says this is untested. Fix: either block saves while a lab fight is running or add a test before B5 relies on it.

8. **NOTE, sound timings tuned to the harness (B-188, B-189; data/labs.json fight_lab `sound_hold_s` 1.0, `sound_tail_share` 0.12, `sound_lead_s` 0.015):** These values are chosen so the oracle sampler can hear the layers, not from the game's own sound rules. The 0.015 s lead must still leave the impact inside 5.5.6's 0.034 s window after contact, and the 1.0 s hold makes same-row impacts overlap. Fix: record in DECISIONS that these are harness-driven, and check the impact timing against 5.5.6 on a real run.

9. **Limit of this check, not a finding:** DIFF.md was cut before src/fightcore.js (519 lines), src/door.js, src/player.js, src/main.js and the oracle output files. I could not read them line by line, so I have not checked the core's logic, its guard and slip rules, or the O1 to O6 results against the output files. Those need a fresh pass once the diff is complete.

VERDICT: PARTLY (MUST findings 1 to 6 are fixable in a round, but the route-R gap needs the verifier's ruling before the done line can be called met). The build cannot take this work in yet: the out-of-scope files, the exact model string and the O5 route-R claim must be corrected first.

(Reviewed by claude-haiku-5-5 through the Claude API.)
