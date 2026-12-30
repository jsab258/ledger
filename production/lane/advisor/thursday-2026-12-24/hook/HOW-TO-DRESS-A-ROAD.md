# How to dress one road

For one helper with one road. Brought up to date on 24 December 2026, evening, after our street papers were read against what stands. Start only when the owner has said yes to Back Parade **and the advisor has given the start** (the roads wait until the week's allowance is renewed). You need nobody else and you touch nobody else's files.

**What is asked:** a stranger who knows a British port of 1990 walks your road and finds nothing wrong, nothing twice, and every place that people name when asked the way.

## Read this first, about half an hour

1. `STREET-BOOK.md`, part 1 and part 2: the sizes and rules. When you doubt a size, it is there, in millimetres, with its file.
2. `EIGHT-ROADS.md`, your road only, and in `production/lane/blueprint/data/places.json` the entries of your road (`landmark`, `hours`).
3. `AGAINST-THE-BOOK.md`, the list "not mended": do not repeat those faults, and mend what lies in your two files.
4. `src/roads/back_parade.js` and `back_parade.draw.js`, the sample, with its pictures `pictures/game_P1` to `P6`.
5. For each kind of part you draw: its `TARGET.md` in `production/cloud-week/targets/` (front-doors-all, house-windows, shopfronts, kerbs-and-covers, bollards, lamp-posts, railings, litter-bins, street-dressing, fascia-signs, posters-boards-plates, wear). Only the table of sizes; ten minutes each.

If two files disagree: the owner's later word, then the measured photograph, then the rule.

## Your folder and your files

1. Copy the whole hook folder to a place of your own. In the copy: `node tools/setup.mjs PATH/TO/game` (the game itself is not changed). It needs node 20, and `three` and `playwright` in the game's `node_modules`. **Ask first whose `src` is the newest:** the session on the owner's PC has changed it since (JOIN.md, top).
2. You work in `work/game/src/hook/roads/`, in two files only: `ROAD.js` (what the numbers need: `finished`, `signs`, `stand`) and `ROAD.draw.js` (what is drawn: `plots`, `finish`, `dress`). Your places for pictures are in `tools/views/ROAD.json`. If you believe another file must change, write that in your report and go on without it.

| road | homes | plots that want a hand of their own | triangles now | your share |
|---|---|---|---|---|
| `quay_road` | 0 | qs_empty_unit, qs_launderette, qs_grocer, qs_chandler, qs_ironmonger, qs_copper_kettle, quay_smokehouse, quay_snooker, quay_regent, quay_caff, quay_metcalfes, quay_secondhand, quay_chandler_store, quay_ships_stores, quay_net_store, quay_fish_merchants, quay_boxing, landing_shelter, ice_hut; open ground: qs_chandler_yard, quay_boxing_forecourt, chapel_forecourt, school_yard, ferry_landing | 66,900 | 161,000 |
| `north_road` | 58 | lot_hut, nr_wayne, nr_corner_shop, nr_builders, nr_old_pub, cammack_lockups_s, cammack_lockups; open ground: lot | 108,500 | 300,000 |
| `chapel_lane` | 34 | chapel, chapel_hall, cl_barber, school, pigeon_loft; open ground: allotments | 88,300 | 204,000 |
| `coldstore_road` | 8 | cold_stores, cs_garage, cs_agar, cs_workshop_1, cs_workshop_2 | 36,400 | 89,000 |
| `dock_road` | 0 | dock_customs, dock_bonded, dock_harbour_board, dock_gate, dock_gate_sheds; open ground: tea_stall | 16,700 | 47,000 |
| `basin_road` | 0 | basin_wh_1, basin_wh_2, basin_wh_3, basin_wh_4, basin_wh_5, iveson_hut; open ground: iveson_yard | 73,200 | 108,000 |
| `basin_top` | 0 | burned_warehouse, bt_wh_3, bt_wh_7, bt_wh_9 | 37,400 | 61,000 |
| `warehouse_row` | 0 | dent_1, dent_2, dent_3, dent_4 | 62,000 | 88,000 |

## What to do, in this order

1. **Set `finished: true`.** Every home gets at once: the game's real windows and doors, pipes, hoppers, air bricks, milk bottles, wires, yard closets, bins, covers in road and pavement, walls laid brick by brick. Take the six pictures and look at them before you add anything.
2. **Landmarks.** The thing people name must be seen from the pavement. EIGHT-ROADS.md says which are missing.
3. **Doors with a scene** (EIGHT-ROADS.md): these are seen from one metre. Then the other plots that are not homes, dearest view first. Either add to what stands there, in `dress`, or write a builder of your own in `plots: { id: (F, s, H) => {} }`; copy the old one from `shops.js`, `works.js` or `marks.js` and go on from it.
4. **Wear.** In your `ROAD.draw.js`: `import { wearHome } from '../wear.js';` and `export const finish = (F, s, d, R, o) => { finishHome(F, s, d, R, o); wearHome(F, s, d, R, o); };` It gives splash at the foot, a streak under one sill in three, damp by the pipes, at half the measured strength, because the owner wants "old and worn, never filthy". Tried on Chapel Lane, also in the game's own light; it costs 75 to 115 triangles a home. The other marks (patches, posters, gum, oil) you set by hand, each with a cause.
5. **What belongs to the road and to no plot:** `dress(H, L)`, with `H.frame(x, y, z, yaw)`. It draws into your road only.
6. **Signs and what stands in the way.** `signs`: lettering is drawn from words, never from a picture; no dot between words. `stand(K)`: everything a man or a car can bump into goes here and not only into the drawing: `K.pole`, `K.thing` (loose: bin, dustbin, crate, drum, tyre, bench, cone), `K.post`, `K.box`.

Each thing must have a reason that a man of 1990 could tell you: the pipe is there because a sink is behind it. Neighbours differ in door, paint, nets, pots and care; the wall, the roof and the heights of one row stay the same, because one builder built it.

## Finished parts and how they come into this game

**In the hook code, ready to call:**

- `F` is a frame at the left foot of a front: `u` to the right, `v` up, `w` out to the street, in metres. `F.box(u0, u1, v0, v1, w0, w1, m, 'flrtd')`, `F.quad`, `F.face`, `F.wall(u0, u1, v0, v1, w, holes, m)`, `F.reveal`, `F.tube(path, r, sides, m)`, `F.lathe(u, w, profile, sides, m)`, `F.extrude`, `F.pane`, `F.at(u, v, w, turn)`.
- `world/houses.js`: windowUnit, doorUnit, sill, lintel, gutter, downpipe, slope, ridge, chimney, pot, aerial. `world/shops.js`: shopfront, awning. `world/parts.js`: brickWall, plankDoor, pallet, carton, crate, drum, tyre, tuft, bench, iBeam, hull, wallSheets.
- `hook/arch.js`: iron, boarded, shutter, bigDoor, hip, gabled, along, flat, quoins, words, strip, stoneHead, nets. `hook/fine.js`: hopper, soil, vent, lead, bottles, dustbin, closet, line. `hook/wear.js`: foot, streaks, damp, wearHome. `hook/shops.js`: `front`, with `top: 2.85` for the measured shop front. `hook/works.js`: hoist.
- Surfaces: `M('name', 0xcolour, { d: dirt, g: gloss })` with a name from `tools/view/v3_walls.json`, 44 of them. **No new material, no new picture, no lamp, no transparent thing, nothing that moves.** One new material is one new program, and that is a standstill while he drives. Bricks come at their true size by themselves; never set a brick size.

**In `production/cloud-week`, made in October for the other engine:** models of doors, shop fronts, guard rail, bollards, kerbs, bins, pillar box, lamp. **They cannot be loaded here**: each would bring materials of its own, and one shop front has 34,780 triangles, a fifth of all The Quay may have. What you take is their measure: open `targets/NAME/target.json` or the profile in `kit/NAME/build_NAME.py`, take the outline in millimetres, and draw it with `F.lathe`, `F.extrude` or `F.box` at 50 to 400 triangles. HANDOVER.md there says where the made model is right and the target wrong (pillar box 390 across, not 489; bollard profiles K5 and K6). The papers and signs of that week are pictures and cannot come in; their words and layouts can, through `signs`.

## Shares

Triangles as in the table (a finished home costs 3,600 to 5,700). **Measured tonight with `finished: true` and wear: Chapel Lane 187,220 of 204,000, North Road 271,251 of 300,000, Cold Store Road 63,980 of 89,000.** So on Chapel Lane 17,000 are left for chapel, hall, barber, school, loft and allotments. If that is too little, say what you need in your report; do not make the houses poorer. The whole Hook may grow to 1.4 million (JOIN.md 5). Signs of your own: 300,000 points together (width x height). One post and two loose things for the whole road. Backs and roofs get what is seen from the lane behind and from a car, no more.

What may not be shown or written: drink, betting, children, real makes or people, anything later than 1990. The pub stays boarded, the school stays shut.

## Checks, all three must end with "all right"

    node tools/road.mjs ROAD                  your share, your signs, and that no other road has changed
    node tools/check.mjs evening              doors, pavements, water, posts, signs, neighbours
    node tools/count.mjs 40 evening hook      no view in your road over 300,000 triangles

## Pictures, and the check against photographs

    node tools/pics.mjs tools/views/ROAD.json OUT evening 1600 900       plain, a minute
    node tools/real.mjs tools/views/ROAD.json OUT2 evening 1280 720      the game's own light, three to four minutes each

1. Look at every picture in full size, then stand 3 m before each door and look again. Wrong are: things that float or stick in the ground, a pipe that ends nowhere, a sign cut off, sky through a wall, light that came through a house, two alike side by side, a post before a door.
2. **Measure, do not guess.** Take one front straight on and count on the picture: courses of brick (12 come to 99 cm), door against window, head against gutter, letters against fascia. Compare with STREET-BOOK.md.
3. **Lay it beside a photograph.** The measured terrace is described line by line in `TERRACE-KIT-TABLE-2026-10-29.md`; each target names its photographs with links and dates, those of 1975 to 1995 first. Look at one for each kind of building in your road, from the page itself, and write down three things that yours has not. Mend those three. Photographs are looked at, never put into the game or into git.
4. Beside the owner's four pictures of 22 December: is ours greyer, dirtier, emptier? He wants "fun, not dirty, boring and depressing".
5. Mend, take them again. Add places to your list where the road is at its best and at its worst.

## What it cost so far

Read off file times and notes; nobody ran a clock, so take them as rough.

| Step | Hours |
|---|---|
| Whole Hook: plan, ground, 187 plots, tools and checks, by one helper on 24 December, 08:20 to 12:51 | 4.5 |
| of it Back Parade (chip shop, two houses, a store) from plain to finished, with its first pictures | about 1 to 1.5 |
| of it pictures in the real light and ten faults mended | 0.5 |
| second look and mending on the PC, with joining into the game | about 2.5 |
| reading all street papers against it, mending what is a number, 24 December evening | about 2 |
| for comparison, in the other engine in autumn: one shop front from nothing | 10.5, later 3.6 to 4 |

## Hand back

The two files, your list of places, the six pictures, and ten lines: what you made, what it costs, what you are not sure of, what you would want from another file. Whoever joins copies the files into the hook folder, runs the three checks and then `node tools/road.mjs --save`.

**And one line in this table, so that we learn what building at scale costs.** Run a clock: note the time when you start and end each step.

| Road | Hours: reading / plain to finished / landmarks and scenes / pictures and mending / all | Made new (part, minutes) | Could be used again in another district (part, where it lies) | Allowance used, share of the week |
|---|---|---|---|---|
| Back Parade | ? / 1 to 1.5 / none / 0.5 / about 2, not clocked | chip shop front and its yard, a store's boarded front, the end wall of the old row | houses, shop front, yard, wear: all of `hook/*.js` | not noted |
| The Quay | | | | |
| North Road | | | | |
| Chapel Lane | | | | |
| Cold Store Road | | | | |
| Dock Road | | | | |
| Basin Road | | | | |
| Basin Top | | | | |
| Warehouse Row | | | | |

## Rooms behind the glass (added 30 December 2026, after a find of the owner's)

A room seen from the pavement is one flat pane that works out where the look hits walls, floor and back (src/rooms.js does it with the caff's room, lent to others). From now on a shop gets a room of its OWN kind: grocer, ironmonger, barber, launderette, chandler, pawnbroker, hall, and two parlours for homes without nets; each by day, lit in the evening, shut and dark. The near 0.6 to 1 m behind the glass stays real things. One room serves many windows only if nobody can see two of them at once. The counts of nets and curtains in STREET-BOOK.md stay.
