# The Hook in the game: working notes

Started 24 Dec 2026, 08:20. These notes say what is here, why it is so, and what is open, so that somebody else can go on.

## Where things are

- `src/` the modules that go into `game/src/hook/`. Here it is a link to `work/game/src/hook/`: they have to lie beside a copy of the game's own `world/` and `evening/` to run. Copy with `cp -rL`.
- `tools/make.mjs` the one command: `node tools/make.mjs [map.json]` writes `src/plan.js` (the map's data) and `src/made.js` (walls, gates, kerb lines, walkers' ways, reckoned from the ground, for both shapes of Quay Street).
- `tools/check.mjs` is the Hook whole. `tools/drive.mjs` the game's own car on every road. `tools/count.mjs` triangles, bytes, worst standpoint. `tools/pics.mjs LIST.json OUT evening|map` pictures. `tools/node_side.mjs` what they share.
- `work/` scratch: the copy of the game (`work/game`, code only, with the changes of join.json in it), view lists, pictures.
- `JOIN.md` for the session on the owner's PC.

## How it is put together

- `fit.js` the frame: X = map y - 100, Z = map x - 92, a quarter turn, no mirror. Map Quay Street (x 120) is the game's Z 28; map The Quay (y 0) is the game's X -100. Two shapes, `globalThis.hookQuay` = 'evening' (default: the present Quay Street stays to the centimetre, X -93.42 to -41.38, Z 2.18 to 70.4) or 'map' (exactly map.json).
- `ground.js` kerbs, pavements, lanes, heights, surfaces as distance functions (no meshes), 2 microseconds a call. `groundmesh.js` draws them, with the attribute `rd` for the ground shader.
- `backs.js` yards, alleys, passages behind the houses: not in the map, chosen here (a terrace of the 1880s has them).
- `spec.js` one line of numbers for each building: floor, eaves, ridge, roof, wings, door. Solids (layout.js) and drawings (town.js) read the same line. `FINE` there gathers the roads marked as finished.
- `layout.js` everything src/layout.js used to export, same names, same shapes; the old file goes on as `layout0.js`.
- `homes.js`, `shops.js`, `works.js`, `marks.js` the builders by kind; `arch.js` the parts the game's kit does not have; `edges.js` walls, fences, quay edge; `things.js` street furniture and the places without a house; `fine.js` what a finished road has beyond walls and roofs; `roads/ROAD.js` and `roads/ROAD.draw.js` what each road has of its own (`back_parade` is the sample); `signs.js` + `names.js` the sign sheet, drawn at the start; `way.js` lines for traffic; `present.js` cuts the present street out of the present town.
- `town.js` buildHook() puts it together into chunks (street and 64 m square), as buildHouses() of world/town.js does. A plot nobody builds stops it with an error.
- `groundshader.js` changes the text of the game's ground shader so that it reads the Hook's attribute instead of the old block's plan. `far.js` the shore, hills and water round the map. `rooms.js` lets windows of the kind "cafe" look into the game's one real cafe room (Dobson's, Rinaldi's, the Copper Kettle). `crossings.js` give way and double yellow lines, painted by the ground shader. `sunstrips.js` the sun's shadow picture in slices (JOIN.md, section 5).
- A road is finished by one word, `finished: true` in its `roads/ROAD.js`. Tried on Chapel Lane on 24 December (89,000 triangles became 179,000, all checks right), then taken back: the owner sees Back Parade first. HOW-TO-DRESS-A-ROAD.md is for the helpers.
- `tools/edits.py` writes `join.json` by comparing `work/game` with `night-code/game`; `tools/join.mjs` puts those changes into a game or takes them out.
- `tools/real.mjs` runs the game's own `world.js` with its shaders in Chromium. The pictures it needs are not here, so `stand_in.mjs` makes plain ones in memory (bricks, slates, flags drawn by rule). What it shows of light, wetness, shadow, shape is the game's; what it shows of surface is not.

## Decisions and why

1. The evening's piece of Quay Street stays whole and the map is fitted round it, because another session is building in it. What differs from the map is listed in JOIN.md.
2. Kerbs are distance functions: car, people, puddles, shader and mesh ask the same function, so what one sees is what the wheels feel.
3. Yards 7 m deep with alleys 1.6 m wide: the smallest a cart and a coalman need.
4. Window frames are white and only some surrounds painted (his ruling R6). Doors carry the difference: no two neighbours share a door colour (checked).
5. Cheap window (about 40 triangles) everywhere but in FINE roads, where the game's own windowUnit is used.
6. No ghost of the game's old names: signs say what map.json and places.json say. Street plates in Marcellus SC (his ruling); the font is not shipped here.

## Traps met, so that nobody meets them twice

- The present street's pavement lay in the road at the three rounded corners and stood 11 cm out of it. `old()` in ground.js lets the old road go on there.
- Two shapes of ground side by side show a hairline of sky if their cells differ in size. The last lay in groundmesh.js takes over the neighbours' points; between two kinds there are 5 cm of overlap.
- The game's shadow picture is drawn from back faces: a roof throws no shadow, the wall behind it does. A house with windows on two sides needs something dark inside (`core`), or the low sun lies on the street in front of it.
- `stays()` in present.js decides by the middle of a triangle. A shared chimney at the edge of the kept piece is cut in two; `rowEnd` puts a whole one there.
- Files of the game have CRLF line ends. `join.mjs` keeps them.
- Two browsers at once do not fit into this machine's memory.

## State

24 December, evening: held against all street papers and mended where it is a number. AGAINST-THE-BOOK.md lists it, STREET-BOOK.md has the sizes, EIGHT-ROADS.md the roads.

Done: layout, ground, all 187 plots, Back Parade to the last drainpipe, checks, counting, plain pictures, pictures through the game's own shaders, the join as a script with undo.
Open: see JOIN.md, sections 6 and 8. No other road goes beyond walls, roofs, windows, doors and signs before the owner has seen Back Parade.

## The second look at Back Parade

The brief asks for one fresh helper who sees only the pictures. No helper could be started from this session, so I looked at them again myself after a break, against four references of the blueprint: the measured terrace (05, line 143), street width front to front 9 to 15 m (05, line 524), low sun on wet streets (05, lines 181 and 604), road markings and flags (05, lines 641 and 651). **A fresh pair of eyes is still owed.** The ten worst faults I found, all mended:

1. The present row stood open like a doll's house behind Peart's; its last chimney was cut in half.
2. The yellow lines sank into the road at the bend: the old pavement stood 11 cm out of the carriageway.
3. The low sun shone through the empty store and lay in patches on the road.
4. The wall beside Dobson's made a step of half a metre and showed black slits between its pieces.
5. Sky under the coping of the wall at the yards' lane.
6. White, burnt-out shop windows; now one looks into the chip shop.
7. The last two panes of Dobson's showed bright strips without a reason; now ribbed glass before the potato room.
8. A soil pipe that ended in the air.
9. The middle dashes were missing on every road that does not run square to the map.
10. Grass on the doorstep of the shop at the foot of Quay Street.

Against the measured terrace: storey 2.98 m (2.925), windows 1.04 to 1.12 by 1.40 to 1.64 m (1.00 to 1.06 by 1.62 to 1.69; the upper ones are 22 cm lower than measured). Street widths front to front: Back Parade and North Road 13 m, Chapel Lane 11, The Quay and Dock Road 14.

Known and left in Back Parade: lamp and telegraph pole stand 60 cm apart (the lamp is the map's); one telephone wire goes into the store's blank wall; a black joint in the wall next to Dobson's; nobody lives behind the windows of the store.

## Posts that map.json puts into a carriageway

Checked against the data on 24 December: of 94 bollards 15 stand in a carriageway and one on the kerb line, of 91 lamps 5 stand in a carriageway and one on the kerb line. The other helper's finding is right. In the Hook none stands there any more (`check.mjs`, "posts and lamps"); `map.json` itself is untouched and still wants mending. All places are map x, y.

**In Back Parade, the finished road:** lamp `lamp_yards_lane_1` from 150.9, 62 (2.2 m inside the road) to 162.6, 59.3, behind the pavement at the mouth of the yards' lane; bollards `bollard_yards_lane_b1` and `b2` from 149.25 and 150.75, 63.85 (4.4 and 4.0 m inside) to 163.1 and 164.1, 59.9 in the same mouth. The lane comes out there because it goes round Mickey's yard.

For the others, where they stand in the Hook now and should go in the data:

| id | road it stands in | map.json has | should go to |
|---|---|---|---|
| lamp_north_road_7 | Chapel Lane, corner of North Road | 154.8, 261.5 | 153.2, 264.4 |
| lamp_north_road_10 | Cold Store Road, corner of North Road | 165.2, 351.5 | 167.4, 355.5 |
| lamp_ginnel_2 | Chapel Lane | 139.8, 262.5 | 141.4, 264.2 |
| lamp_ginnel_3 | North Road, its middle | 160, 330 | 154.8, 326.6 |
| lamp_ginnel_1 | The Quay, on the kerb line | 60, 4.5 | 59.0, 5.2 |
| bollard_yards_lane_a2 | The Quay | 158.4, 3.9 | 172.5 and 173.5, 7.2 (the pair a1, a2) |
| bollard_ginnel_a1 | The Quay, on the kerb line | 60.5, 4.5 | 62.0, 7.0 (one post, the way is 1.5 m wide) |
| bollard_ginnel_b1, b2 | North Road, its middle | 159.5, 329.8 and 160.3, 329.6 | 153.2, 307.5 (one post, where the way really comes out) |
| bollard_cut_150_a1, a2 | Basin Road | 232.6, 150.6 and 149.4 | 226.7, 150.5 and 149.5 |
| bollard_cut_150_b1, b2 | North Road | 160.3, 149.4 and 150.6 | 167.2, 149.5 and 150.5 |
| bollard_cut_300_a1, a2 | Basin Road | 215.4, 300.6 and 299.4 | 209.5, 300.5 and 299.5 |
| bollard_cut_300_b1, b2 | North Road | 160.3, 299.4 and 300.6 | 167.2, 299.5 and 300.5 |
| bollard_quay_gap_a1, a2 | Quay Street | 119.7, 27.9 and 26.1 | 112.7, 60.1 and 61.1 (the gap lies beside Peart's in the present street) |

Four more lamps stand behind the straight kerb but in the way of a rounded corner; they are set back by up to 1.2 m: lamp_quay_road_9, lamp_coldstore_road_2, lamp_coldstore_road_13, lamp_basin_road_7.

## Next, for a fresh session

Read JOIN.md, put the Hook into the game on the PC (steps 1 to 4), stand in Back Parade with the real pictures, and show the owner the six places. Nothing else is dressed before his yes.

## Added by the advisor, 24 December 12:55
The pictures here are without the real brick, slate and paving. The job "hook" on the owner's PC (26 December, 09:00) joins the quarter in a copy of the game, mends the known faults of Back Parade and takes the six pictures anew. Only those go to the owner for his yes. Until then no other road is dressed.
