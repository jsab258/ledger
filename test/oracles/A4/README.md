# A4 oracles: Walking off the ferry

Written by the verifier opening A4 (run hb-20261209-0744-verify, 9 December 2026), from STAGE-1-PROMPT heading 5 A4
(Builds 1.1.1 1.1.2 1.1.3 FIT-G4 1.6.8 5.2.1 5.2.3 5.2.7 5.8.1 5.8.2 6.1.1 6.5 6.6 AX-05 AX-10 8.10 TP-06.4 G24
verb:walk verb:use verb:thingact; Reads 4.1.1 4.3.1, data/verbs.json, ui-text.json; Proves S01's walk; Finish; Routes P
R), the parts by part.py (1.1.1, 1.1.2, 1.1.3, FIT-G4, 1.6.8), S01's "Must happen" lines (production/lane/ONE-SHOT-
PROMPT.md S01), VERB-BOOK.md's pad paragraph and harness/whitelist.json. Read-only to the builder from "A4 tests red" on
(BUILD-METHOD 4.4).

Mark: first, Fable. Checked: the walk from the ferry to Mickey's door on the map's town is a capability the build has
not made (on the head Frank still takes control at the prototype's place, x -55, y 73.5, and the map's town of A4a is
drawn but not walked).

Run: `node test/oracles/A4/run.mjs DIST [--out RESULT.json] [--only O1,O3] [--route P|R|pick]` (DIST: the folder the
game's own build writes). Two seeds, 1990 and 20261207, each oracle on the stepped clock (60 logic steps a real second).
--route is the verifier's second route at check 3 (harness/perturb.mjs; P pad for keys, R a reload before the
consequence, pick by seed): it reaches the walk's oracles O2 and O4 through LEDGER_ROUTE, under the driver, untold.

## What the builder owes these oracles

- The walk's driver: `test/drivers/S01/walk.mjs`, `export default async function (door, { seed })`. It is handed the
  door after launch, at the title; it presses New game itself and walks Frank to Mickey's front door, then returns. It
  speaks only by the door's calls, presses only keyboard keys (the oracle's door refuses anything else: "by keys
  alone"), and steers by cues (places, road, screen, control), never by tick counts (BUILD-METHOD 4.4), so a harness
  reload mid-way (route R) or the pad in place of its keys (route P) leave it walking. It must not open Mickey's door:
  the oracle presses E there itself.
- Frank's record in map.json's frame, as the monitor channel reads it (harness/monitor-paths.json frank: LEDGER.G.tom x
  and z): x is map x (east) and z is map y (north), the frame harness/whitelist.json and the position guard use. The
  drawing keeps world z = minus map y (harness/reads, amended 9 Dec at A4a); the people likewise (people: x, z).
- Frank's space, while he is inside, one of the building's rooms as harness/whitelist.json lists them (Mickey's:
  mickeys_office, mickeys_back_room, mickeys_inner_office, mickeys_stair_hall, flat_kitchen, flat_living, flat_bedroom).
- A prompt drawn as a page element marked data-door (harness/reads screen().prompts) naming Mickey's when Frank stands
  at its door (1.6.8, S01 Must happen).

## The oracles

| Id | Checks | Source line |
|---|---|---|
| O1 | New game by Enter alone (the shot ends by itself), ticks only: control() says movesFrank within 5,400 steps (90 s), and Frank then stands on the ferry landing (map x 4 to 26, y -28 to -7.625, grown 2 m); no page error. The 20 s of S01's own line recorded, not judged | A4 Finish "control within 1.5 real minutes of New game"; S01 Must happen (the shot ends by itself; control); SPINE-CARDS S01 the ferry landing |
| O2 | the driver, through a keys-only door, returns without error; read every 10 steps, no move longer than 5.5 m/s x 1.1 allows (1.008 m), outside a harness restore; Frank never inside a building outline (buildings.json, copied once from map.json) by more than 0.3 m while his space is not one of its rooms; at the end within 2.5 m of d_qs_1 (x 125.125, y 9.15) with a prompt naming Mickey's; E then puts him in one of Mickey's rooms within 120 steps (2 s); FAULTS empty, no page error; under a route, the route applied | A4 Finish "Frank walks from the ferry to Mickey's door by keys alone"; 1.1.1; FIT-G4 (run 5.5); 1.1.3 Standard (door under 2 s, walks through without catching); 1.6.8 Standard (prompt names what is ahead); S01 Must happen (prompts); 4.5 point 5; whitelist d_qs_1 and door_radius_m 2.5 |
| O3 | regression guard (passes on the head; the new street must keep it): in control, still 60 steps (at most 0.05 m); the pad's left stick pushed up moves Frank more than 0.005 m by the 6th step and its release shrinks his step by the 6th; then KeyW the same, KeyD added turns his heading over 5 degrees by the 6th step, both let go shrink his step by the 6th; no page error | A4 Finish "input answers within 100 ms"; 1.1.1 ER-INPUT-01; 6.6; VERB-BOOK "Left stick move"; 8.11.2 (100 ms is 6 steps) |
| O4 | over the same walk as O2, every 10 steps: the game's camera (harness reads camera()) read at every sample, at least 50; never inside a shown solid mesh's box (harness reads boxes(); boxes over 60 m across, the ground, water and sky, and under 0.2 m thick, surfaces, skipped) by more than 0.05 m on every side; never within 0.35 m across and under 1.9 m up of Frank or any person the monitor channel reads; boxes read live at each sample (cars move); no page error | A4 Finish "the camera never enters a wall, body or car"; 1.1.2 (never inside a wall, body, car; ER-CAM-01, ER-CAM-02; B soak with clip detector); S01 Must happen (never the inside of a wall) |

harness/reads/reads.js gained camera() and boxes() at this opening (audit line in build/DECISIONS.md): the game's own
camera where it last drew the world, in map frame, and the boxes drawn() already measured, now with their floor.

## Red at the opening, and calibration (9 Dec, hb-20261209-0744-verify)

On stage-1-build's head (build e1c6e562d229, the ready-made start matching its manifest), both seeds:
- O1 red: control at 1,200 steps (20.0 s, against 5,400), Frank at x -55, y 73.5 (the prototype's place), not on the
  landing. The control time is far inside its line; the red is the start's place alone.
- O2 red: no driver at test/drivers/S01/walk.mjs.
- O3 passes (pad start at step 2, keys start at step 2, turn and stops at step 1, against 6; held step 0.0308 m on both
  devices): kept as a regression guard. A first ordering (keys first, then the pad after a turn) read the pad's held
  step at 0.0017 m with its start at step 6, because the keys had walked Frank into a wall; the pad now goes first from
  the spot where control came, so the reading is the input's, not the wall's.
- O4 red: no driver.

With a scratch driver outside the commit (New game, Escape, KeyW held 600 steps, Shift for 300), on the head, both seeds:
O2 fails on its end alone (183.8 m from Mickey's door, no prompt, no entry), its fastest 10-step move 0.308 m against
1.008, no wall entered; O4 passes (93 samples, 548 to 685 solids, nothing inside). Planted, on a scratch build outside
the repository: a 2 m box hung on the camera fails O4 at all 93 samples on both seeds. The wall test's geometry checked
offline on Mickey's outline (inside at x 129, y 10; outside at x 124, y 9 and x 125.3, y 9 by the 0.3 m inset).
Not calibrated on the head: O4's body test and O2's wall test compare the camera and Frank with map.json's frame, which
the head's prototype walk does not use (its camera draws about 2,900 m north of its record); both are judged first on
the builder's build, and the verifier then checks each red against its source line before counting it.
