# A4a oracles: Quay Street from the map

Written by the verifier opening A4a (runs hb-20261208-2144-verify, sources and plan; hb-20261208-2343-verify, the
oracles, 8 to 9 December 2026), from STAGE-1-PROMPT heading 5 A4a (Builds 4.1.1 4.1.5 4.2.1 4.3.1 5.3.1 D19 INV-22
INV-23 INV-24; Reads harness/whitelist.json; Finish; Routes none), BUILD-METHOD 4.1's row A4a, SPINE-CARDS S01,
data/map.json and harness/keyframe-rubric.json. Read-only to the builder from "A4a tests red" on (BUILD-METHOD 4.4).

Run: `node test/oracles/A4a/run.mjs DIST [--out RESULT.json] [--only O1,O3]` (DIST: the folder the game's own build
writes). Two seeds, 1990 and 20261207 (Routes none). Each oracle reaches play as A1-O9 does (New game by Enter, one
tick, the ferry shot ended by Escape, single ticks until control() says movesFrank, then 30 ticks), on the stepped clock.

## How places, doors and the fixed cameras are read

The door contract gives no world positions and has no camera call, and A4a comes before A4's walk. So the harness
reads them itself (harness/reads/reads.js, amended 9 Dec for A4a, audit line in build/DECISIONS.md):
- `view({eye, look, fovDeg})` swaps the camera handed to the game's renderer for a fixed one the harness places at a
  stand in map.json's frame (x east, y north, z up; to the drawn world, right-handed with y up: world x = map x,
  world y = map z, world z = minus map y, so north is world -z; amended 9 Dec, see below); `view(null)` gives the
  game's camera back. No game state changes.
- `drawn({outline, minTop, maxSpan, centreGrow})` measures the meshes of the world scene over a plot's outline.
- `doors()` lists objects the game marks `userData.ledgerDoor = <whitelist id>`, with their centres in map frame.

What the game owes the harness for these (its part of harness/reads, carried since the keyframe piece of 8 Dec):
`window.__ledgerReads.attach(renderer)` once after making its renderer; its world drawn in map.json's frame; each
door's object marked with its whitelist id.

| Id | Checks | Source line |
|---|---|---|
| O1 | every place in s01-places.json (the ferry landing and its shelter, Mickey's office and yard, every Quay Street building, the ferry rank and Mickey's rank) drawn on its outline: meshes centred on the plot (within 1 m of its bounds), no wider than its own extent plus 4 m, buildings topping 2.4 m a storey, covering 0.85 of a 1 m grid | A4a Finish "every place S01 names is drawn on its map.json plot"; BUILD-METHOD 4.1 row A4a; SPINE-CARDS S01; 4.1.1 4.2.1 D19 |
| O2 | every door drawn is on harness/whitelist.json, within door_radius_m (2.5) of its whitelist place, drawn once; every whitelist door of those places (28) drawn | A4a Finish "every door is whitelisted and tied to its building"; Reads whitelist.json; BUILD-METHOD 4.1 row A4a, 4.5 point 5; 4.3.1 5.3.1 INV-22 to INV-24 |
| O3 | a keyframe set per seed from the fixed stands (the landing, Quay Street from the quay, Mickey's front and rank, the yard, inside Mickey's office) and the game's own camera at the end: count kept, all four machine screens pass; the judge's record (A4A_VERDICTS) accepted by harness/keyframe_rubric.py check | A4a Finish "fixed-camera keyframes pass the rubric"; BUILD-METHOD 4.1 row A4a, 4.12; keyframe-rubric.json |
| O4 | the composited picture (measured as keyframes.mjs measures, its blank-composite retry kept) at or under near_black_max 0.9 at every stand and over a 600-tick walk at the game's camera, KeyW held for the second half | A4a Finish "no black frame"; BUILD-METHOD 4.1 row A4a; keyframe-rubric.json thresholds |

O3's judged half: at verification the verifier looks at every picture in A4A_KEYFRAMES (default
build/artifacts/keyframes/A4a, ignored by git), writes the record in the rubric's verdict shape and runs O3 with
A4A_VERDICTS naming it. Without a record O3 fails as "judge owed". A machine fail stands; the judge may only add fails.

Not here: S01's shape card also names the rows and the tenfoot. map.json has no plot, road or landmark by either name
(the terraces' ginnel is foot-only, 1.5 m) and no plot for Julie's step, so they are left to the step that builds
S01's drive (s01-places.json not_here; audit line 9 Dec).

## Red at the opening, and calibration (9 Dec, hb-20261208-2343-verify)

On stage-1-build's head (build f00a4714b85a, the A3 build), both seeds: all four red. O1 and O2 "no scene drawn through
an attached renderer"; O3 and O4 "the game has not attached its renderer", so no fixed camera can be placed.

Calibration on scratch builds of the same source outside the repository (ready-made start, both seeds):
- attach only (the game as it is, with `attach(renderer)` added): O1 red on every place, measured coverage 0 to 0.0023
  against 0.85 (the prototype's town is not drawn in map.json's frame); O2 red, 0 of 28 doors drawn; O3 machine
  screens pass and the pictures show no Quay Street at the stands, so its red is the judge's (a missing street, not
  a threshold); O4 kept as a regression guard for the walk.
- a stub town on the plots (one box a plot at its height, a marked door at each whitelist place): O1 pass (1.0 every
  place), O2 pass (28 of 28, all within 0.0 m), O3 machine screens pass (6 frames a seed; worst near-black 0.72 at the
  landing stand, luma spread 8.96 against 6), O4 pass (worst 0.72 against 0.9).
- planted faults, each failed by its oracle on both seeds alone: Mickey's moved 20 m east (O1, 0 of 48); Mickey's a
  storey low (O1, 0 of 48); one town-wide plane for the open plots (O1); a door off the whitelist (O2); Mickey's front
  door moved 5 m (O2, 5.00 m over 2.5); Mickey's front door missing (O2, 1 of 28); a black box over Mickey's front stand
  (O3 keyframe 3 scene_readable, near black 1.0; O4 stand mickeys_front 1.0).

## Amendment, 9 Dec 2026 (hb-20261209-0143-verify, at attempt 1's verification)

Two flags from the builder's slice 1 (build/DECISIONS.md B-070 and B-072, with B-071), checked against their sources:
- The frame (B-070). The opening wrote world z = map y with y up. In a right-handed renderer that is the map's mirror
  image: data/map.json's frame (FIT-G1; 4.2.1) puts the harbour south of The Quay (water y under -7.6), yet from the
  stand looking east along the quay the sea came out on the left, and from the landing stand the shelter (x 1 to 5)
  stood left of a camera at x 15 looking south. The harness was wrong, not the map. Amended in harness/reads/reads.js
  (view, drawn, doors): world z = minus map y. Frank's record (monitor-paths.json frank: x, z) is the simulation's,
  not the drawing's, and is not touched.
- The landing stand (B-072). It stood at map (15, 8, 6), inside the snooker hall's plot (quay_snooker, y 6.625 to
  24.625), so drawing The Quay's north side shut it in a roof. Moved to (15, 2, 6), over The Quay's carriageway,
  same look. The office stand (B-071) stood at x 131.5, in the back room (rooms.json x 130.325 to 133.125) though
  its note says the front room; moved to (129.9, 10.5, 1.6), inside the front room by the counter, same look.

Calibration of the amendment, both seeds, ready-made start: on the slice 1 build (cd5fff47bf4f, drawn in the old
mirrored frame) O1 red on every place (0 cells) and O2 red (every door 15 to 33 m off), O4 passes; on a scratch copy
of the same source outside the repository with the map's town mirrored back (one parent group, z scale -1) O1 and O2
pass and O4 passes, O3's machine screens pass with the moved stands (the landing deck and the front room's counter and
window in view). reads_test passes. The planted faults of the opening are unchanged in kind.
