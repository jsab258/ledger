# B3f oracles: the labs mended from the second AI playtest

Opened by the verifiers hb-20261218-1743-verify and hb-20261218-1854-verify (18 December 2026), from STAGE-1-PROMPT heading 5 B3f (share 0; first,
Opus, trial; its Why, his picks of 18 Dec 15:10, and its Finish), and made red by hb-20261218-1956-verify (seed
20261207's three tester runs, below). Read-only to the builder from "B3f tests red" on (BUILD-METHOD 4.4).

Run: `node test/oracles/B3f/run.mjs DIST [--out RESULT.json] [--seed N] [--only O1,O7] [--quick] [--from DIR]`. Two
seeds, 1990 and 20261207. Every command that runs it starts with the key-clearing env -u of the verify brief.

## How it plays

The frozen AI playtester, pt/: production/lane/playtest from origin/pc2/playtest-feel at c2b7ccbf2 (the tester the
Finish names, taught the game's feel in his second account's round 2), run with no model on all three labs (drive,
walk, b3) on each seed, at its feel bands: feel-refs.json is production/research/lane/FEEL-REFS-2026-12-17.json from
the same commit (a number outside a measured band is a fault, feel-outside). The lists, checks/drive.txt (the drive
and b3 labs) and checks/walk.txt, start as B2f's own (the owner's list less the words naming keys and buttons, B3b's).
Its faults.json is read by fault kind and its feel rows by id. A full run of one lab is about 30 minutes.

The Finish says "taken from the tester's replays wherever one exists (a replay is an oracle)": the replays of round 2
are in jsab258/ledger-reading (playtest-runs/2026-12-18-pc2-b3), a repository this verifier cannot reach. The kinds
below are the same machine checks those replays trip, read over the whole run of every lab rather than one recording;
where the next verifier can reach the replay files, each replay goes in as its own oracle beside the kind it trips.

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | no camera-jump in the drive and b3 labs | B3f Finish "the camera easing on getting in and out"; "no camera jump ... against the south edge's brick" |
| O2 | no cab-in-solid in the drive and b3 labs | B3f Finish "parked cars solid to the cab"; "the yard's east edge walled" |
| O3 | no chase-car-hits or chase-car-missing in the b3 lab | B3f Finish "the chase car keeping its distance" |
| O4 | no too-dark or black-frame in any lab | B3f Finish "halls and shops lit where built"; "no ... dark picture against the south edge's brick" |
| O5 | no cab-under-ground, cab-floating or cab-off-ground in the drive and b3 labs | B3f Finish "tyres seen from behind" (the drawn wheels on the drawn ground); 1.2.1 |
| O6 | no frank-in-solid in any lab | B3f Finish "no prop in a doorway" |
| O7 | no camera-jump or camera-in-solid in the walk and b3 labs | B3f Finish "the on-foot camera over the shoulder against things, behind him in rooms, no jump at shop fronts" |
| O8 | no drill-not-done in the walk and b3 labs | B3f Finish "the Tight rooms drill finishable" |
| O9 | no cannot-get-in or cannot-get-out in the drive and b3 labs | B3f Finish "getting back into the cab on the slope" |
| O10 | no frank-under-ground or frank-floating in any lab | B3f Finish "Frank's feet on the ground at the caff corner" |
| O11 | no height-jump in the drive and b3 labs | B3f Finish "no height jump at the yard's north edge" |
| O12 | no feel-outside (a feel number outside a measured band) in any lab | B3f Finish "The tester's machine run on all three labs, at its feel bands, finds none of these" |
| O13 | the car's field of view at rest (M10_hfov0_deg) 75 to 83; walking (W8_hfov_walk_deg) 79, within 1 degree | B3f Why, his picks of 18 Dec 15:10: "the car's field of view at rest from the footage band (75 to 83 degrees, about 78)"; "the walking field of view 79 degrees in place of 86" |
| O14 | A_thr_share and A_brk_share at 25, 50 and 75% of R2 and L2 inside the tester's bands (0.1 to 0.4, 0.35 to 0.65, 0.6 to 0.9) | B3f Finish "R2 and L2 proportional to how far they are pressed"; the bands from his brief of 17 Dec (pt/lib/feel.mjs) |
| O15 | walking speed by the left stick at 25, 50, 75 and 100%: over 0.1 m/s at a quarter, no slower at a half, faster at three quarters and at full (amended at calibration, below) | B3f Finish "walking speed with the stick's tilt" |

| O16 (own play) | a. the four opened buildings (quay_regent, quay_snooker, qs_ritas, qs_laveracks) each have a built inside, so their front doors open (data/tune.json kit.interiors, the one owner of that fact, B-221); b. a closed front beside each one's front door: rays from 3 m out, square to the front, at 1.2 and 2.0 m either side of the door and 1.0 and 2.2 m up, each meet something drawn within 0.8 m behind the door's line (LEDGER.scene's 'map town'); c. the walking lab's Doors drill by its frozen driver never puts Frank in a room above the ground floor (data/rooms.json floor over 0, or the prototype's 'flat') | B3f Finish "brick fronts with their doors on the four opened buildings"; "Mickey's stair not leading into an unbuilt dark flat (locked like B2f's doors)" |
| O17 (own play) | in the Driving yard (the frozen cab driver's start, then 300 steps of W and 120 of S): the place the game names for him (the page's place line, #zone, filled by src/ui.js from the same G.tom.zone the deed lines say "on {zone}" with, data/ledger-texts.json) is not empty; and no words on screen (subtitles, panels, prompts) end a sentence in a gap (a word, white space, then the stop) | B3f Finish "no sentence ending in a gap on a notice" (round 2's yard notice read "something on .") |
| O18 (own play) | New game by the frozen S01 walk driver to Mickey's door; in by the use key and out by the street door's own prompt (the pick when it shares the key with Sheila), so he stands at the door with his back to the building; standing 120 steps, the drawn camera's look below the level (LEDGER.camera's world direction) never more than 10 degrees steeper than the steepest the open street's camera took on the walk (read every 200 steps) | B3f Finish "the camera with his back to a building at its door not looking down onto the road" |
| O19 | B1's own oracle O6 (`node test/oracles/B1/run.mjs DIST --only O6`, footsteps by surface and gait and the door sounds), read as this step's | B3f Finish "B1's door sound (O6) heard again" |

Not measured apart: the four buildings' fronts are read as drawn geometry, not as brick: what they are drawn in is the
look, judged at the gate. O16 c and B1's Doors drill: the drill's last goal goes up Mickey's stair today, and its
frozen driver picks the stair from the pick; a stair locked as the Finish asks leaves that drill unfinishable unless
its goal changes (data/labs.json LAB-WALK-DOORS), so the builder changes the goal with the lock (B1-O2 holds the drill
whole).

## Calibration

Head: stage-1-build 003e9677f (no game code changed since 17f0c98b5), game build ed1c215fa54a, the ready-made start.

Own plays (hb-20261218-1854-verify), both seeds, the same figures on each:

| Oracle | Threshold | Head | Red from |
|---|---|---|---|
| O16 a | the four in kit.interiors | none (kit.interiors "qs_mickeys" only): red | the missing capability: the four doors stay locked (B2f's B-221) |
| O16 b | first thing drawn within 0.8 m of the door's line, 32 rays | all 32 met, 0.57 m before to 0.13 m behind the line (2.427 to 3.125 m from 3 m out); a first version that took any nearer hit read 0.54 m (a prop in front), mended before the opening to pass things nearer than the band | passes on the head (the fronts are whole while the doors stay shut): a regression guard for the opening of the four, the round-2 fault was the front gone once opened |
| O16 c | no room above the ground floor | the Doors drill's driver took him from mickeys_stair_hall to flat_kitchen (floor 1): red | the missing capability: the stair is not locked |
| O17 | the place line not empty; no gap | place "" (empty), no gap seen in the texts on screen (no crash line drawn in 450 steps): red | the missing capability: G.tom.zone is never set in the yard (the labs' clock does not run, so src/clock.js never fills it), so every deed line there reads "on ." |
| O18 | door look at most 10 degrees steeper than the street's steepest | street 12.20 to 12.23 degrees down (36 reads); at Mickey's door, back to the building, 73.75 degrees down throughout (stood at 124.22, 9.15 facing west): red | the missing capability: the camera looks straight down onto the road |
| O19 | B1-O6 passes | passes on both seeds (six footstep sounds, door_creak_house heard): kept as a regression guard | round 2 found B1-O6 failing on its own branch after stage-1-build was merged in (HANDOFF-PC2-2 section 5), so the merge of pc2/fix-b3 is what it guards |

O15 amended before the opening: round 2's own after-values (HANDOFF-PC2-2 section 3: 0.9, 0.9, 1.17, 1.6 m/s) walk as
fast at a quarter as at a half; the first version asked strictly faster at each tilt, which that mend fails although
it gives the capability the Finish names (moving at a quarter, the walk following the stick). Now: over 0.1 m/s at a
quarter, no slower at a half, faster at three quarters and at full. The head's 0, 0.9, 1.11, 1.6 fails it at a
quarter (Frank stands still).

The tester's runs (O1 to O15), seed 1990, full (not --quick), on build ed1c215fa54a: the b3 lab by
hb-20261218-1743-verify (NOT YET, 5 machine faults; its figures in build/STATE.json's in_hand as of fc2b22e13); the drive and walk labs by
hb-20261218-1854-verify, two at once on 4 cores (load about 9), about 50 minutes each:

| Oracle | Drive | Walk | Red from |
|---|---|---|---|
| O1 | camera-jump 19 (6.9 m in one step, Frank hardly moving) | | the missing capability (round 2's camera easing) |
| O2 | cab-in-solid 1 (the cab in the snooker hall) | | the missing capability (the yard's edges walled) |
| O4, O5, O6, O9, O10 | clean | clean (O4, O6, O10) | none seen on the head: regression guards for the merge (round 2 saw each in its own runs: the halls dark once opened, the cab under the ground east of the yard, get-in on the slope, the feet at the caff corner) |
| O7 | | camera-jump 1 (1.7 m) | the missing capability (the shoulder camera) |
| O8 | | clean | a guard (Tight rooms unfinishable came with round 2's drill move into Laverack's) |
| O11 | height-jump 11 (1.26 m between two frames) | | the missing capability |
| O12 | feel-outside: W8 86.776 (75 to 82), M10_behind_m 5.507 (5.8 to 7.1), M10_hfov0_deg 62 (75 to 83) | the same three | the missing capability; the same three as the b3 lab |
| O13 | car 62, walk 86.776 | | his picks not yet made |
| O14 | every R2 and L2 share 1 | | pedals on or off |
| O15 | | 0, 0.9, 1.112, 1.6 m/s | Frank stands still at a quarter |

Not read by any oracle (B3b's, "Not in this step"): prompt-wrong-buttons (2,159 drive, 1,662 walk) and words-overlap
(18, 8). WALK_FOV_TOL (1 degree): the walk's W8 reads
86.776 to three places on both runs and the b3 lab, the drawn camera's own field of view and aspect with no
run-to-run noise, so 1 degree stands.

The tester's runs, seed 20261207, full, on the same build ed1c215fa54a, by hb-20261218-1956-verify: the drive and b3
labs started together, the walk lab ten minutes later (three at once on 4 cores, load under 5; drive 29 minutes, b3 10,
walk 26). Read by `run.mjs DIST --from DIR --seed 20261207`:

| Oracle | Drive | Walk | B3 | Verdict |
|---|---|---|---|---|
| O1 | camera-jump 20 (6.8 m, worst near x 46, y 24) | | camera-jump 1 (8.7 m, the cab hardly moving) | red, both seeds |
| O2 | cab-in-solid 1 (the snooker hall, x 24, y 25) | | clean | red, both seeds |
| O3 | | | clean | a guard (clean on both seeds) |
| O4 | too-dark 1 (36% near black, mean 32 of 255, the camera against the yard's brick wall in drive-owner-list; picture P07 of the run) | clean | clean | red on this seed from the missing capability ("no dark picture against the south edge's brick"); clean on seed 1990 |
| O5, O6, O9, O10 | clean | clean (O6, O10) | clean | guards (clean on both seeds) |
| O7 | | camera-jump 1 (1.7 m, x 132, y 12, walk-drill-doors) | camera-jump 1 (8.7 m) | red, both seeds |
| O8 | | clean | clean | a guard (clean on both seeds) |
| O11 | height-jump 12 (1.26 m) | | clean | red, both seeds |
| O12 | W8 86.776, M10_behind_m 5.507, M10_hfov0_deg 62 | the same three | the same three | red, both seeds |
| O13 | car 62, walk 86.776 | | | red, both seeds |
| O14 | every R2 and L2 share 1 | | | red, both seeds |
| O15 | 0, 0.9, 1.112, 1.6 m/s | | | red, both seeds |

Guards, marked: O3, O5, O6, O8, O9, O10 and O19 pass on the head on both seeds and are kept as regression guards for
the merge of pc2/fix-b3 (round 2 saw each fail in its own runs). Every other oracle is red on the head from the missing
capability, on both seeds (O4 on seed 20261207 alone). Not read: prompt-wrong-buttons (2,153 drive, 1,625 walk, 659 b3)
and words-overlap (20 drive, 8 walk), B3b's.

## Amendments

18 Dec 2026, hb-20261218-2256-verify, flag B-230: O16 a read data/tune.json's rows under `rows`, but the file keeps them under `numbers` (its schema since A1), so kit.interiors always read empty and O16 a could never pass. own.mjs's tuneText now reads `numbers` first. Recalibrated by the data alone (O16 a reads only the file): stage-1-build's head kit.interiors "qs_mickeys", red as before (the four not built); stage-1-wip/B3f d17a73ec7 "qs_mickeys quay_regent quay_snooker qs_ritas qs_laveracks", the four built. O16 b and c unchanged.

18 Dec 2026, hb-20261218-2256-verify, flag B-231: O18 kept. Its walk to Mickey's door is the S01 walk driver, which steers by what is in view and was tuned at the old 86 degree lens; his pick of 79 is the step's own. The driver is unfrozen for B3f (build/frozen-drivers.json) so the builder may mend its cue, still by what the door shows and never by positions (A4's README); it is frozen again at B3f's green, and the check reads its diff.

18 Dec 2026, hb-20261218-2356-verify, flag B-238: O11 amended in the frozen tester (pt/lib/session.mjs and pt/lib/probe.js only). A press of the lab's Reset (the cutControls the camera-jump check already rests for) now also records its step, cutAt; the cab's height-jump is not tripped between two drawn frames that span a Reset, since Reset puts the cab back in the yard at once by design (6.11.1). Frank's height-jump and every other check are unchanged. The slice 3 trip (-0.74 m at step 1030, the first frame after RB at step 982 on the north slope) is such a frame. Owed before the check: O11 recalibrated on stage-1-build's head, both seeds (the head's 11 and 12 trips of 1.26 m at the north edge were read as the cab over the edge; any that span a Reset fall out).
