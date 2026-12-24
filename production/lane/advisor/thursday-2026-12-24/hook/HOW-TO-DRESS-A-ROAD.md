# How to dress one road

For one helper with one road. Start only when the owner has said yes to Back Parade. You need nobody else and you touch nobody else's files.

## Your folder and your files

1. Copy the whole hook folder to a place of your own. In the copy: `node tools/setup.mjs PATH/TO/game` (the game itself is not changed). It needs node 20, and `three` and `playwright` in the game's `node_modules`.
2. You work in `work/game/src/hook/roads/`, in two files only: `ROAD.js` (what the numbers need: `finished`, `signs`, `stand`) and `ROAD.draw.js` (what is drawn: `plots`, `finish`, `dress`). Your places for pictures are in `tools/views/ROAD.json`. If you believe another file must change, write that in your report and go on without it.
3. The sample is `back_parade.js` and `back_parade.draw.js`. Read both first, and look at its six pictures.

| road | homes | plots that want a hand of their own | triangles now | your share |
|---|---|---|---|---|
| `quay_road` | 0 | qs_empty_unit, qs_launderette, qs_grocer, qs_chandler, qs_ironmonger, qs_copper_kettle, quay_smokehouse, quay_snooker, quay_regent, quay_caff, quay_metcalfes, quay_secondhand, quay_chandler_store, quay_ships_stores, quay_net_store, quay_fish_merchants, quay_boxing, landing_shelter, ice_hut; open ground: qs_chandler_yard, quay_boxing_forecourt, chapel_forecourt, school_yard, ferry_landing | 66,933 | 161,000 |
| `north_road` | 58 | lot_hut, nr_wayne, nr_corner_shop, nr_builders, nr_old_pub, cammack_lockups_s, cammack_lockups; open ground: lot | 110,169 | 300,000 |
| `chapel_lane` | 34 | chapel, chapel_hall, cl_barber, school, pigeon_loft; open ground: allotments | 88,264 | 204,000 |
| `coldstore_road` | 8 | cold_stores, cs_garage, cs_agar, cs_workshop_1, cs_workshop_2 | 36,444 | 89,000 |
| `dock_road` | 0 | dock_customs, dock_bonded, dock_harbour_board, dock_gate, dock_gate_sheds; open ground: tea_stall | 16,740 | 47,000 |
| `basin_road` | 0 | basin_wh_1, basin_wh_2, basin_wh_3, basin_wh_4, basin_wh_5, iveson_hut; open ground: iveson_yard | 73,224 | 108,000 |
| `basin_top` | 0 | burned_warehouse, bt_wh_3, bt_wh_7, bt_wh_9 | 37,399 | 61,000 |
| `warehouse_row` | 0 | dent_1, dent_2, dent_3, dent_4 | 61,982 | 88,000 |

## What to do, in this order

1. Set `finished: true`. Every home gets at once: the game's real windows and doors, pipes, hoppers, air bricks, milk bottles, wires, yard closets, bins, covers in road and pavement, walls laid brick by brick. Take the six pictures and look at them before you add anything.
2. The plots that are not homes, dearest view first. Data: the plot's line in `src/plan.js` (use, size, doors), `places.json` and `BLUEPRINT-04-place.md` (who is in it and what happens there). Either add to what stands there, in `dress`, or write a builder of your own in `plots: { id: (F, s, H) => {} }`; copy the old one from `shops.js`, `works.js` or `marks.js` and go on from it.
3. What belongs to the road and to no plot: `dress(H, L)`, with `H.frame(x, y, z, yaw)`. It draws into your road only.
4. `signs`: lettering is drawn from words, never from a picture. `stand(K)`: everything a man or a car can bump into goes here and not only into the drawing: `K.pole`, `K.thing` (loose: bin, dustbin, crate, drum, tyre, bench, cone), `K.post`, `K.box`.

Each thing must have a reason that a man of 1990 could tell you: the pipe is there because a sink is behind it. No two neighbours alike, and nothing repeated within sight.

## Parts to use, all by name

- `F` is a frame at the left foot of a front: `u` to the right, `v` up, `w` out to the street, in metres. `F.box(u0, u1, v0, v1, w0, w1, m, 'flrtd')`, `F.quad`, `F.face`, `F.wall(u0, u1, v0, v1, w, holes, m)`, `F.reveal`, `F.tube(path, r, sides, m)`, `F.lathe(u, w, profile, sides, m)`, `F.extrude`, `F.pane`, `F.at(u, v, w, turn)`.
- `world/houses.js`: windowUnit, doorUnit, sill, lintel, gutter, downpipe, slope, ridge, chimney, pot, aerial. `world/shops.js`: shopfront, awning. `world/parts.js`: brickWall, plankDoor, pallet, carton, crate, drum, tyre, tuft, bench, iBeam, hull, wallSheets.
- `hook/arch.js`: iron, boarded, shutter, bigDoor, hip, gabled, along, flat, quoins, words, strip. `hook/fine.js`: hopper, soil, vent, lead, bottles, dustbin, closet, line. `hook/works.js`: hoist.
- Surfaces: `M('name', 0xcolour, { d: dirt, g: gloss })` with a name from `tools/view/v3_walls.json`, 44 of them. **No new material, no new picture, no lamp, no transparent thing, nothing that moves.** One new material is one new program, and that is a standstill while he drives.

## Shares

Triangles as in the table (a finished home costs 3,600 to 5,500). Signs of your own: 300,000 points together (width x height). One post and two loose things for the whole road. Backs and roofs get what is seen from the lane behind and from a car, no more.

What may not be shown or written: alcohol, betting, children, real brands or people, anything later than 1990. The pub stays boarded, the school stays shut.

## Checks, all three must end with "all right"

    node tools/road.mjs ROAD                  your share, your signs, and that no other road has changed
    node tools/check.mjs evening              doors, pavements, water, posts, signs, neighbours
    node tools/count.mjs 40 evening hook      no view in your road over 300,000 triangles

## Pictures

    node tools/pics.mjs tools/views/ROAD.json OUT evening 1600 900       plain, a minute
    node tools/real.mjs tools/views/ROAD.json OUT2 evening 1280 720      the game's own light, three minutes each

Look at every picture in full size, then stand 3 m before each door and look again. Wrong are: things that float or stick in the ground, a pipe that ends nowhere, a sign cut off, sky through a wall, sunlight on the street that came through a house, two alike side by side, a post before a door. Mend, take them again. Add places to your list where the road is at its best and at its worst.

## Hand back

The two files, your list of places, the six pictures, and ten lines: what you made, what it costs, what you are not sure of, what you would want from another file. Whoever joins copies the files into the hook folder, runs the three checks and then `node tools/road.mjs --save`.
