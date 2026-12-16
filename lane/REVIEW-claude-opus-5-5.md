1. **MUST** (data/labs.json, pad_check hunk at @@ -39,22): the worker rewrote B1's 16 pad_check buttons from one-line entries with literal glyphs into expanded objects with `\u` escapes. Nothing changes in meaning, but B1 is still in progress on stage-1-wip/B1, so this rewrite of another step's data will conflict when B1 lands. Restore the base's form of the pad_check block, and add the fight_lab, feel and drill entries without re-serialising the rest of the file.

2. **MUST** (data/labs.json, fight_lab block at @@ -440,5 +648,62): B-189, the REPORT.md "Change by file" line and HANDOFF.json number_sources all say `sound_lead_s 0.015` is in data/labs.json fight_lab. The block ends at `sound_hold_s` and `sound_tail_share` with no `sound_lead_s` key, so the value is either hard-coded in src/audio.js or missing. Add `"sound_lead_s": 0.015` to fight_lab, make rowSound read it from there, and rebuild and rerun O6 on both seeds. Otherwise strike the claim from B-189, REPORT.md and HANDOFF.json.

3. **MUST** (build/HANDOFF.json tests_ran, "determinism lint: not runnable: acorn missing"; lane/REPORT.md "Builds and checks"): the base hand-off this diff replaces ran the lint successfully with `node harness/determinism_lint.mjs --root . --modules /home/claude/ready-start/node_modules`, so the tool was runnable. src/fightcore.js is 519 new lines of simulation that O1's determinism depends on. Run the lint with that `--modules` path and record the result.

4. **MUST** (build/HANDOFF.json tests_ran, "B1 walking tests: not run"):
   - The brief requires "the earlier steps' tests you touch still passing".
   - The worker changed B1's src/labs.js (walking drills filtered to LAB-WALK), src/player.js, src/main.js and data/labs.json.
   - B1's O1 to O6 passed on both seeds on the base, so "B1 in progress" is no reason to skip them.

   Run `test/oracles/B1/run.mjs` on both seeds against dist-SB4 and record each result.

5. **MUST** (build/HANDOFF.json `flagged_oracles: []`, `failing_oracles: []`, status "ready to verify"):
   - B-190 records that B4's route R never applies and asks the verifier for a ruling, which is the same kind of item B-183 listed under flagged_oracles.
   - The hand-off also reports "O5 route R PASS both seeds" when the perturbation was never applied.

   Add B-190 to flagged_oracles, and record route R as "not applied" rather than as a pass in tests_ran and REPORT.md.

6. **MUST** (build/HANDOFF.json `"model"`): the brief requires `"DeepSeek V4.1 Flash (deepseek-flash)"`, but the file has `"DeepSeek V4.1 Flash"`. Set the exact string.

7. **NOTE** (lane/REPORT.md, both O6 sections): each seed lists "scene behind" twice. The second entry (contacts 0, falls 0) is the choke run, so label it "scene behind (choke)".

8. **NOTE** (choke behaviour behind B-188 and the O6 choke counts): the choke run records falls 0 and hears only `blow_whoosh`, even though O4 has the man out at 7.6 s.
   - A choked-out man gets no fall event or `body_fall` sound.
   - The choke emits a synthetic `hit_start` and whoosh only so that the oracle window has an event.

   Emit a fall when the choke puts him out. Have the verifier rule on whether a whoosh on a choke is wanted.

9. **NOTE** (lane/sub-B4/out-*, out2-*, out-fix-*, out-P-*, out-R-*): about 45,000 lines of outputs from superseded slice 1 and 2 builds are committed but not listed in files_touched. In out-1990.json the second O1 record even shows `onsets: 0`. Remove them and keep only the out3* slice 3 outputs.

10. **NOTE** (data/labs.json fight_lab timing src against HANDOFF.json number_sources): the src names "CS-05 foe hit harm and down threshold 12 (Frank's capacity)", but number_sources calls harm 1/3/12 builder's first values. Make the two agree.

11. **NOTE** (lane/REPORT.md git diff stat):
    - It was taken before the last commit: it shows REPORT.md at 100 lines where the file has 104.
    - It used `origin/lane-base/look-b1` rather than the brief's `lane-base/look-b1`.

    Retake the stat after the final commit.

12. **NOTE** (TASKS.md item 4; HANDOFF.json next_action "pick route P"): only O5 was run under route P, yet the verifier is steered to route P for all of B4. Run the full suite under `--route P` on both seeds, or state plainly that only O5 was run.

13. **NOTE** (B-190, open_items): a door save and restore inside a lab fight leaves src/fightcore.js holding a stale opponent object after loadWeek. This should be fixed by relinking the opponent by id on load, rather than left until the route window is ruled on.

VERDICT: PARTLY. The fight core and its oracle passes look sound, but the build cannot take the work in until the B1 pad_check data is restored, the missing `sound_lead_s` data and the skipped determinism and B1 checks are put right, and the hand-off flags route R honestly.

(Reviewed by claude-opus-5-5 through the Claude API.)
