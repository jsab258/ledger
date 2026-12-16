## Earlier points (EARLIER-CHECK-1)

1. Earlier tests: fixed. REPORT and HANDOFF now give B1 padcheck and B1 walking O1 results on base and change, and the determinism lint result. The B1 walking check is O1 only, not the full B1 suite, which the change touches less directly.
2. Number source (`sound_lead_s`): fixed. The key is out of `fight_lab`, `rowSound` falls back to 0, and B-189 carries a correction. B-189's body still reads as a decision, though (see NOTE 3).
3. `pad_check` reformatting: fixed. No `pad_check` hunk appears in DIFF.md, and the `labs.json` hunks are the LAB-FIGHT additions, the `open_points` line and the `fight_lab` block.
4. Route R: still open, as B-190 says. Treated below as NOTE 5.
5. Model string: changed to the schema value, not the brief's string. Explained in the report; see NOTE 6.
6. `feel.*` source label: kept as "design value", with the claim that B1's rows use the same label. I cannot verify that from the diff.
7. Superseded `sub-B4` outputs: removed from the diff.
8. Door save/restore gap: still open, as B-190 says. See NOTE 7.
9. The diff is still cut at `lane/sub-B4/out3p1-1990.json`. I have not seen `src/fightcore.js`, `audio.js`, `door.js`, `player.js`, `main.js`, `labs.js` or the drivers, so I cannot check their logic or whether the drivers' tests would fail with the fault present.

## Findings

1. MUST, HANDOFF.json `next_action` and `working_note`, TASKS.md item 4, DECISIONS B-191: the final build id is given as 6dfeca7fa284 in HANDOFF and REPORT but 817acff23ba3 in TASKS and B-191. Fix: name one build id everywhere, and make each claim match the build that was actually built and tested.

2. MUST, HANDOFF `tests_ran` and REPORT "B4 results on final runtime": every B4 oracle was run twice on both seeds only on de44de8c1675. The final build 6dfeca7fa284 has only an O5 smoke run on both seeds. The done line asks for every B4 test passing twice on both seeds on the build that is taken in. The equality claim (same parsed data and code) is an inference, and the slice-4 trial failed O6, so it cannot stand in for a run. Fix: build 6dfeca7fa284 (or whichever build is final), run O1 to O6 twice on both seeds, and record the results in REPORT and HANDOFF.

3. MUST, DIFF.md, the unshown `src/fightcore.js`, `src/audio.js`, `src/door.js`, `src/player.js`, `src/main.js`, `src/labs.js` and `test/drivers/lab-fight/` hunks: I could not review them (see point 9 above). The fault-sensitivity of the new tests is therefore unchecked. Fix: send the rest of DIFF.md, or split it into per-file diffs, and I will check it line by line.

4. NOTE, DECISIONS B-189 (`build/DECISIONS.md`): the decision text still says "every fight sound layer starts a short lead" as if decided, with the correction appended after it. Fix: rewrite B-189 to say the lead was tried and rejected, and point to B-191.

5. NOTE, REPORT "Route status" and B-190 (`test/oracles/B4/run.mjs`, `b4lib.mjs`): route R is reported PASS, but `perturb().applied().complete` is false on both seeds, so the second route is not exercised. This is honest, but "all six pass" does not mean the route check has run. Fix: the verifier picks route P for B4, or the mark window is amended, before the step is marked proven on two routes.

6. NOTE, HANDOFF.json `"model"`: the brief asks for "DeepSeek V4.1 Flash (deepseek-flash)", and the hand-off uses "DeepSeek V4.1 Flash" because the schema rejects the parenthetical. The conflict is disclosed. Fix: the verifier or the lane owner settles which string the schema should accept, so the brief and schema agree.

7. NOTE, B-190 door note and `HANDOFF.json` `open_items`: the save-and-restore problem is real (`loadWeek` rebuilds `G.people` while `fightcore.js` holds the old opponent). It is correctly left open for B5. Fix: none needed now; add a line to the B5 brief.

8. NOTE, REPORT three-dot `git diff --stat`: it lists `lane/CRITIQUE.md`, `lane/STATE.json`, `lane/HANDOFF.md` and `lane/TASKS.md`, which DIFF.md does not show. If the worker wrote the first two, they are outside the builder's paths and should come out. If the lane wrote them, the report should say so. Fix: confirm the author, and remove them from the builder's commit if they are the worker's.

VERDICT: PARTLY: the earlier B1-path, sound-claim and pad_check MUSTs are mended, but the final build id is inconsistent, the final build has not had the full B4 suite run twice, and the core and driver code is still unreviewed, so the build cannot take B4 in yet.

(Reviewed by claude-haiku-5-5 through the Claude API.)
