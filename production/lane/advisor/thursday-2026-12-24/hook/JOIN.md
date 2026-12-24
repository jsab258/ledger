# Putting the Hook into the game

> ## 24 December 2026, 20:45: `src` has changed since you took it
>
> For the session on the PC. The street papers were held against the Hook (AGAINST-THE-BOOK.md) and what is a number was mended here, in **six commits, one subject each**. You started from commit `7673332`; your own changes are not in the repository, so nothing here knows them.
>
> | Commit (by its title) | Files in `src/` | What it does | Have you got it already? |
> |---|---|---|---|
> | bricks at their true size | `bricks.js` (new), `town.js` | 82.5 mm a course | **Yes, your `sizes.js`. Leave this commit out.** |
> | terrace doors in pairs, storeys, sills, heads and nets | `fit.js`, `spec.js`, `homes.js`, `arch.js`, `fine.js` | doors side by side, 1.0 m from the shared wall; eaves 5.92 to 5.98, upper windows 3.86 to 5.42; sills 150, heads 300; nets as counted; no sky under the gutters | Only the upper windows of Back Parade; there keep yours. The rest is new and changes every row |
> | seven shops with the measured front | `shops.js` | `top: 2.85` on The Quay, North Road, Chapel Lane | No |
> | telephone boxes, dock gate, street plates | `things.js`, `signs.js`, `backs.js`, `made.js` | steel boxes as in the evening; the dock wall goes round the box; plates at 2.63 m | No |
> | eight lamp posts out of the line of doors | `layout.js` | moved 30 cm to 1.9 m along the kerb | No |
> | wear on house fronts | `wear.js` (new) | nothing, until a road asks for it | No |
>
> **How to take it:** in a clone, make a branch at `7673332`, put your `src` over it, commit, then cherry-pick the last five. Git stops only where we both changed the same lines (most likely `arch.js`, `homes.js`, `layout.js`). `arch.js along()`: we both closed gaps at eaves and ridge; if yours shows no sky, keep yours.
>
> **After it:** `node tools/check.mjs evening`, `count.mjs`, `drive.mjs evening`, `road.mjs --save`; then bake the light (lamps and eaves have moved) and the table of what is seen (house bodies are up to half a metre higher). Then look at three places: North Road from its start, Rinaldi's, the dock gate.
>
> **Please push your own `src` into this folder** before the eight road helpers start. Otherwise they build on a Hook that is not the one in the game.
>
> **Yours to decide, from the list "not mended":** the Flemish brick tile in the place of `brick_e`, lamp posts of 5.0 m, bollards without the white band, one shop-front height for Quay Street and The Quay.

For the session on the owner's PC. Everything here was made against the code of 22 and 23 December (`night-code/game`), without the picture and model files. The present Quay Street with the evening in it stays; the rest of the old block (Albion Street, Chapel Hill, Custom House Hill, warehouse, net store, chapel, viaduct) is replaced by the harbour quarter of `map.json`.

## 1. Do it

1. Copy `src/` with its folder `roads/` to `game/src/hook/`, and `tools/`, `join.json` anywhere outside `game/`.
2. `node tools/join.mjs PATH/TO/game` makes 66 small changes in 12 of the game's files and renames `src/layout.js` to `src/layout0.js`, with a new `layout.js` of one line: `export * from './hook/layout.js';`. If one place has changed since, nothing at all is written and the places are named. `node tools/join.mjs PATH/TO/game undo` takes all of it back to the byte.
3. Start the game. Without step 4 it runs, but it draws more than it must.
4. Bake the table of what is seen from where (`evening/pvsbake.js`, as `tools/pvs.mjs` does it) and save it as `assets/world/pvs_hook.bin`. 5,028 squares of 4 m, against 1,078 today: reckon with five to eight times the time.
5. Leave the baked light (`light_a`, `light_b`, `light_g`, `light_s`) alone for the first look: it covers X -128 to 128, Z -48 to 80, which is Quay Street, Back Parade, the first 115 m of North Road and The Quay from Regent House to Metcalfe's. See 6.

What each change is for:

| file | what and why |
|---|---|
| `world.js` | builds the present block from `layout0.js`, cuts it down to the piece that stays (`cutPresent`), builds the Hook beside it (`buildHook`) with a sign sheet and a material of its own, draws iron covers, moves the far scenery, asks the sun's picture for its next piece once a picture. `buildEnds` and `buildBoats` are not called |
| `world/ground.js` | the Hook's ground mesh; the shader reads kerb, road middle and direction from the attribute `rd` and not from the old block's plan (`hook/groundshader.js` does it to the shader's text, and stops with the name of the place if a piece it needs has changed); puddle picture over the whole town; clusters instead of one piece |
| `world/sunmap.js`, `materials.js`, `mirror.js`, `life.js` | the sun's shadow picture (8192 x 4096, as large as before) no longer lies over the whole town but over a window of 200 x 86 m, seen from the sun, that goes with the eye (`hook/sunstrips.js`, section 5); one uniform more, `uSunAt` |
| `world/mirror.js` | one mirror material for each sign sheet. Before, every second sheet would have shown the evening's signs in the puddles |
| `world/cafe.js` | the boards on the cafe's wall say DOBSON'S and chip shop prices where the room is lent to the chip shop; the shader finds the room at three windows instead of one (`hook/rooms.js`) |
| `world/life.js` | wires from `layout.WIRES`. The old lines need poles on both sides of the old block and stop without them |
| `world/far.js` | the height of the water, where the harbour's mirror is needed |
| `traffic.js` | any closed way instead of a rectangle; the indicator by the next corner |
| `people/who.js` | the places where passers-by stop, from `layout.HABITS` |
| `evening/pvsbake.js` | where an eye can be, from `layout.eyeZone` |
| `evening/places.js` | one number: the telephone box stands at X -85 (was -5.2, which is no longer there). 42.0 m from Peart's door; the evening asks for 40 to 45 |

`globalThis.hookQuay = 'map'` before the modules load gives Quay Street exactly as `map.json` has it (6 m road, bays, climbing). It is built, checked and driven, but the evening has no place in it, so `world.js` does not support it: it is there for the day when the evening moves.

## 2. What the evening session must know

The frame: game X = map y - 100, game Z = map x - 92. A quarter turn, no mirror. North on the map is +X.

- **Unchanged to the last bit:** every solid, height, lamp, door and measure between X -93.42 and -41.38, Z 2.18 and 70.4: Rita's, Mickey's, Ada's, Peart's, Laverack's front, the yard, the workshop (`tools/check.mjs` compares them one by one). `world/` and `evening/` still build all of it. Whatever changes there is seen here too.
- **Gone from the present block:** everything else. Halloran's warehouse ends at X -45.4: its north-west corner with Laverack's in its foot stands, the rest would lie across Back Parade. Its painted name and the hoists went with it. Do not build on anything outside the kept piece.
- **The street now ends.** Looking +X from Rita's one sees Dobson's chip shop, 35 m on, at the bend; looking -X the quay timber and the sea. The viaduct and dock gates are gone.
- **The telephone box** moved to the wall of Mickey's yard, X -85, Z 34.72, door to the street as before.
- **The three rounded corners.** Where Quay Street meets The Quay and Back Parade the kerb is a curve now: 9 square metres of the old pavement at X -93 and X -46 to -39 are road. No place of `places.js` stands on them (checked).
- **Behind Peart's the row ends.** The old row ran on; now a gable closes it, with the marks of the house that is gone (`rowEnd` in `roads/back_parade.draw.js`).
- **The lamps have other numbers.** `evening/lamps.js` calls them `lamp0`, `lamp1` ... by their place in the list; the lamps of the kept piece come first now, then 91 more. No code names one by number today. Each lamp's own few seconds of delay at dusk hangs on the number, so they come on in another order.
- **The compass.** On the map Quay Street runs north. The game's low sun shines along it from -X, which is south on the map, and so it sets over the sea. Left as it is, because the evening's light is made for it. If the owner wants the sun in the west, it must turn a quarter, and all baked light with it.
- **Against map.json**, in the shape with the evening: Quay Street is 9 m wide and flat, 61 m to the bend instead of 57.1; its 3 m climb lies in Back Parade and North Road. Back Parade and its three houses are turned 5.4 degrees. The ironmonger, the Copper Kettle, the empty unit, the Washeteria, Hook Stores and the chandlery have no room in the present street and stand as one-storey lock-up shops along The Quay (map x 127 to 162). Cottages 4 and 6 and the builder's store are plain houses of the present row. Rita's stands opposite Mickey's; the map has her two doors up on his side. The parade's yards are gone. Metcalfe's is 50 cm narrower. The yards' lane goes round Mickey's yard.
- **The cafe** (`world/cafe.js`, the old corner house at X 93) has no house any more. Its room would fit Rinaldi's on The Quay (plot `quay_caff`, 13.5 x 16 m). `SPOTS.doors` calls that door `cafe`, so the jobs find it.

## 3. Picture files wanted by name

No new picture is needed to start. The sheet with the Hook's 100 signs, plates and numbers is drawn when the game starts (`hook/signs.js`, 4096 x 2048), as the evening's is.

- **Font "Marcellus SC"** for the street plates (his ruling). Load it before `buildWorld`; without it Georgia stands in.
- `v2_ground`: a layer **grass** is missing. The open land behind the walls is the yard's picture tinted green (`groundshader.js`, `land`). Setts along the quay use the existing `setts`, gravel the existing `gravel`.
- Used of `v3_walls`: 39 of the 44 layers, all by the names they have.
- `parked_1` to `parked_5` for 50 parked cars and 9 for sale in the lot.

## 4. How fast it is

`node tools/count.mjs` prints this for both towns, measured the same way (the game's own clusters, painted in numbers from eyes in the road, widest view of 16 directions).

| street | plots | wall triangles | pane triangles | MB | worst view in it, triangles |
|---|---|---|---|---|---|
| the present stretch | 21 | 352,334 | 688 | 14.5 |  |
| north_road | 65 | 110,169 | 1,438 | 7.4 | 147,748 |
| chapel_lane | 39 | 88,264 | 920 | 6.2 | 147,512 |
| basin_road | 6 | 73,224 | 310 | 3.5 | 99,900 |
| quay_road | 19 | 66,933 | 508 | 4.1 | 195,003 |
| warehouse_row | 4 | 61,982 | 248 | 3.8 | 148,291 |
| basin_top | 4 | 37,399 | 268 | 2.8 | 78,827 |
| coldstore_road | 13 | 36,444 | 370 | 2.5 | 87,353 |
| back_parade | 3 | 19,191 | 172 | 1.2 | 45,430 |
| dock_road | 5 | 16,740 | 226 | 1.2 | 40,926 |
| quay_street | 1 | 3,872 | 36 | 0.3 | 193,373 |
| together | 180 (one added; 8 more are open ground) | 867,520 | 5,184 | 47.5 | 195,003 |

Ground: 207,262 triangles in 8 kinds, 8.3 MB.

| | the present town | the Hook |
|---|---|---|
| wall triangles built | 899,622 | 867,520 |
| triangles in the worst view | 356,966 in 306 pieces | 195,003 in 218 pieces |
| triangles in the middle view | 178,302 | 76,173 |
| standpoints tried | 29 | 79 |

The budget was the present town itself, and it is kept on both lines. The pieces are clusters inside one shape for each material, so they cost no draw calls of their own: walls 1, the Hook's walls 1, panes 2, ground 8 kinds. The game's own frame, run here, made 30 to 43 calls with 32 programs and 360,000 to 1,100,000 triangles for the picture, the sun's shadow and the puddles together, without the table of step 4. The present town, run the same way: 28 to 31 calls, 30 programs, 750,000 to 1,120,000. What the numbers leave out: people, cars, the evening's rooms, which are the same as before.

## 5. Nothing is made ready while he drives

**The plan.** All of the Hook is in the graphics card before he starts: 868,000 wall triangles (47.5 MB), 207,000 of ground (8.3 MB), the sign sheet, every material and every program. `buildWorld` puts it into the scene, and `warmUp()` in `main.js` already draws everything once, seen or not. So no street has to be prepared when he comes near it: it is only left out of the picture (table of step 4) or not. Together that is less than the present town.

**The one thing that must be done on the way** is the sun's shadow picture, because no single picture is fine enough for the whole town. It is done in slices:

- The window has 16 x 8 tiles of 12.5 x 10.75 m. When the eye goes on, only the tiles newly reached are drawn, into pictures that exist since the start. Nothing is made or thrown away.
- **The largest slice: 8,800 triangles**, depth only, drawn twice (fine and coarse picture), at most 12 calls. The dearest tile has 164,000 triangles and is shared out over 21 pictures. `STRIPS.most` in `sunstrips.js` is the number to turn.
- **The order:** the tile nearest to where he will be in one and a half seconds, then outwards. Tiles behind him come last. The shader looks for shadows only inside the largest whole rectangle round the eye and lets them fade in over 6 m, so an unfinished tile is never seen.
- **The budget is 2 ms a picture.** 8,800 triangles twice are far below that on an RX 6700 by reckoning; it is not measured.
- When he is put down somewhere else (a cut, a new game), the whole window is drawn at once, in that one picture.

**Proof without a graphics card:** `node tools/lap.mjs` drives all six ways of the town at 45 miles an hour, 60 pictures a second. Result on 24 December: at most 8,800 triangles in any picture; 13 % of the pictures have something to draw at all; shadows reach at least 66 m ahead of the car; the processor needs under 0.03 ms in 99 of 100 pictures. At 80 miles an hour the shadows still reach 30 m ahead.

**Proof of the rest:** `node tools/lap.mjs card 24` runs the same laps through the game's own `world.js` and counts every program, picture, buffer and byte that goes to the card after the start, and every program that draws for the first time in a new way. Result on 24 December over 3,440 m, a picture every 24 m, software drawing: 0 programs, 0 pictures, 0 buffers, nothing drawn for the first time, nothing sent. People, the player's car and the evening's jobs were not in it: they are not in `world.js`.

**Proof on the PC over a whole lap:** put `tools/view/watch.js` before the game's own scripts (a `<script>` line in `index.html`, not to be kept). After the start call `WATCH.take(renderer)` once. Drive one lap of The Quay, Basin Road, Chapel Lane and North Road. Then `WATCH.take(renderer)` again: `programs`, `pictures`, `buffers` and `first` must be 0 or empty. Beside it the game's own list of long pictures must have none over 25 ms.

**When the other roads are dressed** the walls grow to about 1.4 million triangles, 75 MB. That still goes in before the start. Should it ever become too much: the walls lie in 98 pieces of 64 m; the largest has 40,000 triangles and 3 MB, which would be 24 slices of 128 kB.

## 6. What is not proved, because the real files and the card are not here

What was run: the game's own `world.js` with all shaders, in Chromium with software drawing and stand-ins for the pictures (`tools/real.mjs`). So the code runs, the shaders compile and the light falls right. Not proved:

1. **The speed on the RX 6700.** Triangles and pieces are counted, milliseconds are not.
2. **How the edge of the shadows looks** 60 to 90 m off, where they fade in. If it can be seen from the harbour bridge, make the window larger (`tw`, `th`) at the cost of coarser points.
3. **How the walls look close up** with the real pictures: sizes of bricks and slates come from the pack's own metres, tints were chosen on mean colours. The dock wall along Dock Road and Warehouse Row comes out nearly black here (`pictures/game_R7`, `game_R9`): look at it first, the number is `KINDS.dock` in `edges.js`.
4. **Baked light outside the old frame.** There the volume repeats its edge and the ground takes open sky. By day that is close to right; in passages, under eaves and at night by lamplight it is not. Needed: `world/bake.js` with three frames of the old size (or one of X -116 to 304, Z -180 to 468 at half the fineness), and `light.js`, `spill.js`, `materials.js` (`uVolMin`, `uVolInv`) choosing by place. This is the largest open piece of the join.
5. **People.** `people/town.js` takes the five new ways (`layout.WALKS`) and crossed streets were not watched with real walkers. Their number and their beats are still those of the old block.
6. **Gulls, leaves, chimney smoke, washing, sounds** sit at places of the old block (`world/life.js`, `sound.js`).
7. **Road markings.** Give way lines and double yellow lines lie at all crossings as paint in the ground shader (`crossings.js`); the old block's own are gone. Not there: arrows, SLOW, bus stop, zebra. The covers carry pictures only in the finished road.
8. **Camera, HUD, jobs.** `SPOTS.doors` has the same five names, now at doors of the map, but the way there was not played.

## 7. Checks

- `node tools/check.mjs`: 187 plots, nothing in anything else, every door has a leaf at the data's place and is reached on foot, no way into the water, ground under every step, no post in a roadway, signs in the data's words, no two neighbours alike, the evening untouched.
- `node tools/drive.mjs`: the real car (`car.js`, `collide.js`, `handling.json`) through all 12 stretches of road, both ways, and round all 40 corners, past the parked cars.
- `node tools/traffic.mjs`: the real traffic on the Hook's loops.
- `node tools/count.mjs [metres between standpoints]`.
- `node tools/lap.mjs`: nothing made ready on the way (section 5).
- `node tools/road.mjs ROAD`: one road within its share, all others untouched. For whoever dresses a road (HOW-TO-DRESS-A-ROAD.md).
- `node tools/pics.mjs LIST.json OUT evening` plain pictures, `node tools/real.mjs LIST.json OUT evening` through the game's own shaders (three minutes a picture on two cores).

They look for the joined game beside them in `work/game`. `node tools/setup.mjs PATH/TO/game` makes it (a copy of the code, the Hook joined in; the game itself is not touched), or `HOOK_GAME=PATH/TO/game` names another place. three and playwright must be in its `node_modules`.

## 8. What the map gets wrong, and what was done

- Five lamps and 15 lane bollards stand in a carriageway, one more of each on the kerb line. In the Hook all are moved; NOTES.md lists every one with its id, its road and where it should go. Four more lamps are set back from rounded kerbs. Every foot way has its posts in its mouth, behind the pavement.
- The homes have no yards and no alleys in the data. Added on land that is empty there (`backs.js`).
- Every home has its door in the middle of its front. Until 24 December, midday, kept; since the evening the terraces have them in pairs (`hands` in `fit.js`), detached houses still in the middle.
- `lm_caff`, `lm_snooker_hall` and `steps_regent` do not lie at their plots. The plots win.
- The builder's store (`qs_corner_store`) reaches to 35 cm from the rounded kerb at the bend: its corner is cut off.
- The bonded store has a door but no way to it: a cartway from Warehouse Row was added. The tea stall stands behind the dock wall: the wall goes round it.
- 1,596 scattered things: 43 stand (every sixth dustbin, every fifth fish box and so on, where 1.1 m of pavement stay free), because a car can knock each of them.
- About two fifths of the ground inside the map is empty land behind walls.
