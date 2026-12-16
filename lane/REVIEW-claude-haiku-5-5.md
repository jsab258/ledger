## Findings

1. **MUST: game sound changed to suit the test rig** (`data/labs.json` fight_lab `sound_hold_s` 1.0 → 5.0; `src/audio.js` `makeBurst` loop = true; DECISIONS B-192 and B-193). The hold applies to every fight layer, and the loop makes each noise burst run for its whole hold. Blows, whooshes and cries last well under a second in the sources, so as built every blow rings for 5 s and every whoosh is a 5 s looped hiss. The stated reason is a headless page that does not run the 20 ms sampler during a blocked frame. That is a test artefact, and B-193's claim that "no short sound changes" is not shown by anything in the diff. Fix: restore sound durations to the values the sound rows and 5.5.6 give. If O6 then cannot pass on a headless page, record that as an oracle problem for the verifier. Do not change the game's sound to meet it.

2. **MUST: B4-O5 on route R is not evidence** (B-190; HANDOFF `status` "ready to verify" with `flagged_oracles` set; REPORT slice 7). The worker says O5 passes on route R with `applied().complete` false. A test that passes with the route not applied passes whether or not the route fault is present, so it cannot count as a second route. The HANDOFF's "all six B4 oracles pass twice" holds only on route P. Fix: set `status` to "oracle flagged", as B1 did, and say route R is unproven. The verifier rules on route P or the mark window.

3. **MUST (not checkable here): the code is not in what I was sent.** DIFF.md is cut inside `lane/sub-B4` output before `src/fightcore.js` (519 lines), the `rowSound`/`makeBurst` bodies in `src/audio.js`, `src/door.js`, `src/player.js`, `src/main.js`, `src/labs.js` and `test/drivers/lab-fight/*`. I cannot confirm the core logic, the key routing, or that the drivers would fail with a fault present. Fix: resend the diff for those paths before take-in. This is an input gap, not a worker fault.

4. **NOTE: two fight models in the build.** HANDOFF `open_items` and B-186 leave the town's fights on `src/fight.js`, so CS-01 ("one model everywhere") is not met. If B4's Finish in STAGE-1-PROMPT heading 5 names the town's fights, this becomes a MUST. Check it and say so in the HANDOFF.

5. **NOTE: known save/restore defect** (B-190 note; HANDOFF `cannots`). A door save and restore inside a lab rebuilds `G.people` while `fightcore.js` keeps the old opponent. If the player can reach that inside a lab, it is a MUST. Otherwise state in the HANDOFF that it is unreachable.

6. **NOTE: model label.** HANDOFF `model` reads "DeepSeek V4.1 Flash"; the brief asks for "DeepSeek V4.1 Flash (deepseek-flash)". Earlier rounds accepted this; fix it when the file is next written.

7. **NOTE: padcheck evidence.** Only `padcheck-*.exit` files and `slice4-checks.txt` are committed, not the logs. Exit codes alone do not show "all 16 glyphs passed". Commit the logs or describe the evidence as exit codes only. B-189 also still reads as if the lead applies; it does say so in the correction.

8. **NOTE: B1 is not green on this base.** B1-O6 fails on the base and on the change, so this step does not make B1 green. The worker reports this honestly. The verifier should know B1 is still open.

## Earlier MUST points

Round 1:
- MUST 1 (B1 tests on base and change; lint): **fixed.** `b1-full-base/change` ran both seeds, O1–O5 match, O6 fails on both. Padcheck exit codes are present (see note 7).
- MUST 2 (`sound_lead_s` claim): **fixed.** The key is absent from `data/labs.json`; B-191 corrects B-189; the fight_lab `src` text says lead 0.
- MUST 3 (`pad_check` rewritten): **fixed.** No `pad_check` hunk appears in DIFF.md.
- NOTE 4 (route R): **open**, for the verifier (finding 2).
- NOTE 6 (feel row source label): **fixed.** "design value" matches B1's rows.
- NOTE 7 (old outputs): **fixed.** Only out7p1/p2/p3 and b1-full remain.
- NOTE 9 (DIFF cut): **still open** (finding 3).

Round 2:
- MUST 1 (full B4 suite twice, both seeds, final build): **fixed on 545c0a63a4f5** (out7p2, out7p3). I have only the REPORT's summary of these JSON files, not the files themselves.
- MUST 2 (full B1 suite, base and change): **fixed.**
- MUST 3 (one build id): **fixed.** 545c0a63a4f5 appears consistently.
- MUST 4 (PROGRESS line): **fixed.**
- MUST 5 (files named in HANDOFF exist): **fixed.**
- NOTE 6 (flagged route R): partly. B-190 is listed, but `status` is not "oracle flagged" (finding 2).

VERDICT: PARTLY (MUST findings a fix round can mend). The build cannot take B4 in yet: the sound change made for the harness must be reverted or re-routed to the verifier, the route R pass must not count, and the core and driver code must be re-sent for checking.

(Reviewed by claude-haiku-5-5 through the Claude API.)
