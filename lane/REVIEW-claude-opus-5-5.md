1. **MUST: honesty, build/DECISIONS.md B-192.** This line has three false claims:
   - It names d29ab022e695 as the "final build".
   - It says out7p1-* and out7p2-* are "B4 full suite pass 1 and pass 2" on that build. In fact out7p1 is the trial build's single pass, with O6 failing on seed 20261207, and out7p2 is pass 1 on 545c0a63a4f5.
   - It cites "B1 full suite base and change (lane/sub-B4/b1full-*)". No B1 full run existed in slice 7, and the files are named b1-full-*.

   Earlier-check-2 MUST 3 (one build id) is therefore not fully fixed. lane/REPORT.md, check 2 point 3, also wrongly says d29ab022e695 is named only as the trial build.

   Fix: correct B-192's Touches and Tests text to say "trial build d29ab022e695; pass 1 only (out7p1-*), O6 failed on seed 20261207". Leave the final-build claims and the B1 claims to B-193 and the slice 8 evidence.

2. **MUST: honesty, build/HANDOFF.json `files_touched` and `working_note.files`.** Both name lane/sub-B4/b1-full-base.log and b1-full-change.log ("+ .exit, .log"). DIFF.md holds only the .json and .exit files for these runs. This is the same kind of false file claim as earlier-check-2 MUST 5.

   Fix: drop the .log entries, or commit the logs.

3. **MUST: correctness and honesty, B1 evidence, lane/REPORT.md slice 8 B1 section and HANDOFF.md "the change matches the base on every B1 oracle".**
   - The verdicts match, but the change's B1-O6 record is clearly thinner than the base's.
   - On seed 1990 the base heard flagstone slow and walk, wet run and walk, and tarmac walk. The change heard only flagstone slow and wet run.
   - The change also edits `makeBurst` (B-193) for every noise burst on the page, B1's step and door synths included. So the drop may be a regression hidden behind a failure the base already has.

   Fix, either of:
   - Run B1-O6 at least twice on both seeds on base and change, and show the heard-id sets match within run-to-run spread.
   - Limit the `loop = true` in `makeBurst` to fight layers (`rowSound`) only, then rerun B1 in full.

   Either way, state the per-seed difference in HANDOFF.md rather than "matches on every oracle".

4. **MUST: correctness and number source, data/labs.json `fight_lab` `sound_hold_s` 5.0 with `sound_tail_share` 0.12 (B-192), plus the `makeBurst` loop (B-193).**
   - Every fight layer now plays for 5 s, ending no lower than about -38 dB (0.12 is about -18 dB below peak). This includes pain_cry and attack_shout, which are oscillators, and looped noise.
   - The result is a player-audible tail on every blow, roughly five times longer than the data/sounds.json fight rows' own decay. It was set only to suit the harness's 20 ms sampler under page blocks on a loaded machine. That is a game sound not taken from its source row (5.5.6, SND-19).

   Fix:
   - Keep the held tail below hearing but above the sampler floor, for example `sound_tail_share` of about 0.002 (about -54 dB), so the audible envelope is the row's own.
   - Or raise the blocked-sampler problem with the verifier as a harness limit, with a decision line.
   - Then rerun the B4 suite twice on both seeds.

5. **NOTE: build/HANDOFF.json `"model": "DeepSeek V4.1 Flash"` and `"slice": 4`.** The brief asks for "DeepSeek V4.1 Flash (deepseek-flash)" and the real slice number (8). If the schema truly caps `slice`, say so in a decision line, not only in `what_changed`.

6. **NOTE: build/HANDOFF.json `number_sources`.** It omits the following `fight_lab` values:
   - `foe_hit_harm` 0.05
   - `jab_recover_s` 0.12
   - `heavy_recover_s` 0.2
   - `foe_first_swing_s` 0.8
   - `heavy_hold_ms` 320

   Add them as builder's first values. The CS-05 citation for "down threshold 12" could not be checked from the diff.

7. **NOTE: lane/REPORT.md, "B4 slice 7 report" block.** It still says "Done line NOT met yet", "B1 full suite NOT run" and lists kept files since removed. Cut or mark the slice 7 block as superseded so the report states only the current result.

8. **NOTE: build/HANDOFF.json `files_touched`.** It mixes slice 7 and slice 8 files, and omits src/fightcore.js, door.js, player.js, main.js, labs.js and test/drivers/lab-fight/, which the change as a whole touches. List the whole change, or say the list is per slice.

9. **NOTE: route R (B-190).** It is still unexercised on both seeds and correctly listed in `flagged_oracles`. The verifier must pick route P or amend the mark window before B4 counts as proven on two routes.

10. **NOTE: DIFF.md was cut inside lane/sub-B4/b1-full-base.json for the third round.**
    - src/fightcore.js, audio.js (`rowSound`, `makeBurst`), door.js, player.js, main.js, labs.js and the drivers were again not visible. They were not checked line by line, nor was it checked whether the drivers would fail with a fault present.
    - The "handoff_check VALID" claim in HANDOFF.md could not be confirmed.
    - Committing fewer oracle JSON dumps (one passing pair plus the failing trial) would let the code fit.

Earlier-check-2 MUST points:
- **1 (B4 twice on both seeds on the final build):** fixed (out7p2-*, out7p3-* on 545c0a63a4f5).
- **2 (B1 full suite, base and change):** run, but see finding 3.
- **3 (one build id):** not fixed (finding 1).
- **4 (PROGRESS line):** fixed.
- **5 (padcheck log claim):** fixed, but a new false .log claim was made (finding 2).

VERDICT: PARTLY. The B4 oracles now pass twice on both seeds on one build, but the build should not take B4 in until B-192 and the hand-off file list are made true, the thinner B1-O6 record is shown not to be a regression, and the 5 s audible fight tails are brought back to the rows' own decay.

(Reviewed by claude-opus-5-5 through the Claude API.)
