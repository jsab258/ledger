# B3f oracles: the labs mended from the second AI playtest

Opened by the verifier hb-20261218-1743-verify (18 December 2026), from STAGE-1-PROMPT heading 5 B3f (share 0; first,
Opus, trial; its Why, his picks of 18 Dec 15:10, and its Finish). In hand: not yet "B3f tests red". The oracles below
are written; their red on the head (both seeds) and their calibration are owed, then the four clauses the tester does
not measure (O16 to O19 below). Read-only to the builder from "B3f tests red" on (BUILD-METHOD 4.4).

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
| O15 | walking speed by the left stick at 25, 50, 75 and 100%: over 0.1 m/s at a quarter, faster at each larger tilt | B3f Finish "walking speed with the stick's tilt" |

Owed by the next verifier before "tests red", for what the tester does not measure:
- O16: brick fronts with their doors on the four opened buildings, and Mickey's stair not leading into an unbuilt
  dark flat (locked like B2f's doors): read from the drawn town and data/rooms.json's locked doors rule;
- O17: no sentence ending in a gap on a notice (the drawn notices' words);
- O18: the camera with his back to a building at its door not looking down onto the road (the camera's pitch at
  each opened door, from the monitor channel);
- O19: B1's door sound (B1-O6) heard again: `node test/oracles/B1/run.mjs DIST --only O6`, read as this step's.

## Calibration

Owed: head runs of all three labs on both seeds (seed 1990 started by hb-20261218-1743-verify on stage-1-build
17f0c98b5, build ed1c215fa54a, three at once on 4 cores; figures in build/STATE.json's in_hand), each red named
against the fault it shows; the field-of-view tolerance and the walking speeds written here beside their measured
values.
