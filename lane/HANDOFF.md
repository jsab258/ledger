status: done

# L04b slice 2: building fronts and lettering

What I did (slice 2, acting on lane/CRITIQUE.md's front-specific points)
- Shopfronts: the flat sign face is now covered by a real fascia board standing 0.15 m off the wall, lettered from the atlas at the board's own shape, with a bead above and below and a row of corbels under it; raised pilaster panels, capitals and plinths; the stall riser gets a cill and a plinth and loses the seam-like battens; the shop door has an architrave standing 0.12 m proud, a kick plate, a letter plate, a knob, a closer and three hinges; the glass lettering (CABS, RADIO) is larger and white; some windows carry a printed card; every shop step now carries a dark coir mat on a darker stone; the empty unit's TO LET is drawn on its own fascia.
- Windows and doors: the reveal is 0.07 m proud (about 0.09 m to the sash), with a dark inner cheek and a head shadow, a contact shadow under each sill and lintel, a textured dirty limewash, and door jambs slimmed to 0.06 m with shadowed cheeks; the shop door's fanlight keeps its three bars, now set in the fanlight's own plane (inside the cut opening at Mickey's too).
- Eaves and rainwater: a dark timber fascia board under both gutters (the strong eaves shadow line), bracket plates, stop ends, and bigger downpipe brackets, collars and shoes.
- Roof: chimney pots of varied height and a little lean with rims; a wall-mounted dish on some fronts; aerials raised from 0.22 to 0.38 of roofs.
- Brick fronts: air bricks; tie plates on exposed end walls; a fly-poster on exposed end walls (Mickey's always, the rest by seed), with a faded painted wall advert, MERIDIAN COACHES, above it on taller end walls: bare lettering in the atlas, distressed back to the brick.
- Bug fixed: endExposed compared the plot with `q !== p`, but the building pass holds a copy, so every end wall read as enclosed; quoins and end-wall checks were silently off since slice 1. It now compares ids.
- labels.js: the shelf packer is replaced by a free-rectangle guillotine packer, fascia canvases are drawn at the board's own width and height at about 180 px a metre, and the glass/hanging canvases are trimmed; the town's fifteen fascias, signs, posters and the ghost sign fit one 2048 by 4096 atlas with room to spare (checked on both seeds after the ghost sign was added, the full warning never fired).
- data/look.json: ten new rows (fascia proud, fascia height, eaves board, sill shadow, step nosing, dish share, air-brick share, pot lean, fascia ppm); casing proud 0.055 to 0.07; aerial share to 0.38.

What is next
- A Claude reviewer sets lane/frames beside Saltline and names what is still wrong; this was slice 2 of at most 2, so the job is at its done line either way.
- Not this part, still open from the critique: the key light, cast shadows and ambient-occlusion pass; ground, kerbs, puddles, fog and street furniture; the brick surface texture; shop-glass reflections and the room's own furnishing (the bare white interior seen through Mickey's glass is the interior kit's, not the front's). House doors carry no fanlight: their wall is solid in the town kit, and cutting the opening is outside this part's files; the brief's fanlights stand on the shop doors, which are cut.

Files that matter
- src/render/fronts.js, src/render/labels.js; src/render/maptown.js (the one dressFront call, unchanged in slice 2); data/look.json.
- lane/frames/o6-1990-01.jpg, o6-1990-02.jpg, o6-1990-03.jpg (the O6 stands, 1600 px) and lane/frames/street-to-shop-1990-03.jpg (a fresh close view of Mickey's from the pavement, seed 1990).

Checks run
- node build.mjs --out ... --ready-start /home/claude/ready-start: builds, 8,022 KB, no page error in the built page (checked by the frame captures and O6).
- C5 O5 period lettering: passes on both seeds; the only notes are the dated photographs owed for all five faces, as before.
- C5 O6: machine screens pass on both seeds; the oracle still reports pass false only for "judge owed: no verdicts record", as before this slice. New frames written and copied.
- C5 O7 nothing unruled: passes, 192 files read.
- A1: O1, O2 (tick budget), O3, O4, O6, O7, O8, O9, O10, O11 pass. O5 (determinism lint) passes once LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules is set; without it the lint cannot find acorn and exits 1, which is the lane environment, not the code.
- Atlas: checked on both seeds with a temporary full-atlas warning, after the ghost sign was added; it never fired, and the warning was removed before the final build (the build hash returned to the pre-warning one).
- Frames looked at by eye for faults: fascia lettering reads at distance, CABS and RADIO read on the glass, the poster and the ghost sign on Mickey's end wall read, the step mats read, the eaves shadow line reads; no stray geometry or page error seen.
- The four frames in lane/frames are from the final build (O6 run and the close view both taken after the last source change).

Saltline, by module and function
- /home/claude/saltline/saltline.html was not present in this environment; SALTLINE-SCENE-NOTE-2026-12-12.md served as Saltline, read whole (its sections 2, 3 and 7).
- Slice 2 took, from the note: its label method (note 3) applied to fascia boards drawn at the board's own shape, including the distress on the alpha and the 4 px bleed, and again to the bare ghost wall advert whose distress eats it back to the wall; the moulded fascia bead and corbels, the shop architrave and recessed door, and the door hardware from note 7.3; the eaves fascia line, bracket plates and varied chimney pots from note 7.2; the side-wall fly-poster as a label quad from note 7.3's wall labels. The note's picture, palette and hour are still not taken.
