# Against the book: where the Hook and our own papers disagree

24 December 2026, evening. Read: the whole of `src/` against the papers named at the foot of STREET-BOOK.md. The first pictures, before and after: `pictures/book_before_after.jpg`.

**In short.** I held 49 points of the book against the Hook as it stood at midday. **22 were right already** (listed at the end), **13 are mended tonight** (part 1), **14 are open** (part 2). The research was in the map and in the words; it was hardly in the measures of the houses. Besides these the session on the PC had mended slates, wall joints, copings and the dots on signs before I began.

"Seen" says from where a man on the pavement notices it.

## 1. Mended tonight, worst first

| What stood | Where | What the book says | Seen |
|---|---|---|---|
| Every house had its door in the middle and a window on each side: a detached house copied 100 times | `fit.js`, `homes.js`; the map has it so | doors in pairs, 1,125 apart, like mirror images (TERRACE-KIT-TABLE; the owner's pictures of 22 Dec). Now 1.0 m each side of the shared wall in all terraces; the detached ones keep the middle | whole street |
| Upper windows hung 20 to 50 cm too low, eaves too low, wide bare wall between | `spec.js` FAMILY, `homes.js` | sill 3.70 above the step, 1.62 high, head right under the gutter; eaves 5.7 above the step | whole street |
| Bricks of 67 to 77 mm a course, by which picture was used | tile sizes in the wall pack; `course` in `spec.js` never changed them | 85 to 88 or 79 to 81; **82.5 is agreed** (KNOWN.md). New `bricks.js`; the session on the PC has the same number in its own `sizes.js` | 10 m |
| Shop fronts 33 cm too low, with thin pilasters | `shops.js front()` | fascia 2.85 to 3.40, pilaster 350 x 140, cornice 215 (T/shopfronts). Now on the seven shops with rooms above | whole street |
| A slit of sky under every gutter | `arch.js along()` | roofs lie on walls | 20 m |
| Full nets in 58 of 100 windows, all alike | `arch.js nets()` | counted: lower half 47, full 22, dark 18, curtains 10, blind 2. Now 49, 22, 18, 9, 2 | 20 m |
| Sills 10 cm high, heads without a stone's thickness | `arch.js win()`, `light()` | sill 150 high, 95 past; head 300 high, 75 past, 14 proud | 10 m |
| Old frames in 72 of 100 houses, one wide window in most | `homes.js` | 30 to 45 of 100 new; old houses have two sashes side by side. Now 38 | 20 m |
| Telephone boxes with a yellow roof slab | `things.js` | the steel box, black band with one yellow word (T/phone-box) | 20 m |
| The box at the dock gate stood behind the dock wall: nobody could use it | `backs.js`, the map | the wall goes round it now, as round the tea stall | on the spot |
| Eight lamp posts stood in front of doors, two of them loading doors | `layout.js`, the map | at least 80 cm aside, 1.9 m at a loading door | 5 m |
| Street plates at 3 m, in a box 6 cm deep | `things.js` | middle at 2.63 m, flat (T/posters-boards-plates) | 10 m |
| House walls without a trace of a hundred years | none | splash, streaks, damp (T/wear). `wear.js`, half strength, **off until a road asks for it** | 5 m |

Checked: `check.mjs` in both shapes, `count.mjs`, `drive.mjs`, `lap.mjs`, `traffic.mjs`, `road.mjs back_parade`: all right. Dearest view 193,722 triangles (195,003 before). Two pictures through the game's own shaders, with stand-in surfaces.

## 2. Not mended, worst first

| What stands | Where | What it should be | Seen | Who |
|---|---|---|---|---|
| **The brick pictures show the wrong bond**: mostly English bond, one row long, one row short; no Flemish at all | wall pack, `brick_a`, `brick_c`, `brick_d` | garden wall in half the fronts, Flemish in a third (BRICK-2026-10-04). A Flemish wall cut from a scan passed in November: `F:\LedgerTools\game-inputs\brick-flemish-photo-n16-4`, 2.72 m a tile, 85 a course. Put it in the place of `brick_e` | 5 m | session on the PC |
| **Shop fronts of the present Quay Street** and of the six lock-ups keep the low front (fascia 2.52 to 3.08) | `world/shops.js`, and `shops.js` without `top` | 2.85 to 3.40. The new ones on The Quay are now 33 cm higher than those round the corner. For one height everywhere: the same change in `world/shops.js`; for the old one back: delete seven times `top: 2.85` | whole street | evening session |
| Soot: every house equally clean | `homes.js` | of 13 houses two black (about 0.42 as bright), two cleaned (T/wear). Touches the look: show the owner one row first | whole street | road helpers |
| Lamps 5.7 m high with a round swan neck | `layout.js` 5.7, `world/posts.js` | 5.0 m, square concrete, level arm (T/lamp-posts; the map says 5.0 too). The baked light must be made again afterwards | 20 m | session on the PC |
| Bollards with a white band, 955 high | `world/posts.js` line 15 | 1,082, no band (T/bollards) | 10 m | session on the PC |
| Telegraph pole and wires on Back Parade | `roads/back_parade.js` | He had the pole taken off Quay Street on 3 October because it cut the view. In a back road it is right for the time (T/telegraph-pole). Leave it; if he says a word, it goes | whole street | nobody now |
| Landmarks people name that are not there: buckets at the ironmonger's, crates at Hook Stores, Father Walsh's slippers, the mark of Dr Keogh's plate, numbers on Dent's doors, the lamp on the customs shed | roads' own files | `landmark` in places.json; B04 4.1.3: any place found within three minutes by those words | on the spot | road helpers, first job |
| Plots 6 m wide for houses of 3.9 m | the map | cannot be changed any more. Therefore two windows side by side and never an empty stretch of wall over 1.5 m | whole street | settled |
| Shop lettering in the computer's own fonts, without shade | `signs.js` | painted capitals with a block shade to the lower right (T/fascia-signs) | 10 m | session on the PC, once for all |
| Dock wall nearly black | `edges.js` KINDS.dock | dark, but brick. The PC session has changed its shades since; look again | whole street | session on the PC |
| Nothing pasted, no A-board, no milk crates, no salt line, no gum | nowhere | few of each: at most 8 posters and 4 poll-tax bills in Quay Street (T/posters-boards-plates) | 10 m | road helpers |
| No satellite dish | nowhere | 3 to 5 in the whole Hook (one to 20 or 30 homes, hillside-housing) | 20 m | North Road: 2 or 3, Chapel Lane: 1 |
| Drain grates 420 x 340; road rises 60 to its middle | `fine.js`, `ground.js` CROWN | 440 x 290; 75 | hardly | when somebody is there |
| How many things stand on 10 m of street | `layout.js` | nobody has counted it on dated photographs; no number is ruled (B04 4.1.5) | whole street | research, one hour |

## 3. Faults in the data, for whoever keeps it

`map.json`: the doors of all terraces stand in the middle of the plot (the code moves them); eight lamps stand before doors; the telephone box at the dock gate lies behind the wall. `places.json`: "the red box" for three boxes that are steel; the customs house is called "the long shed", but a stone house stands there. `data/people`: the fire was in "No. 4", on the map it is 5 Basin Top. Tangs' takeaway has a scene but no plot. The owner's word on Quay Street's length, 48 m, against 57.1 in the map (known, BLUEPRINT-11 C-396).

## 4. Where the papers disagree with each other, and what I took

- Course of brick: 85 to 88 (Manchester) or 79 to 81 (Hull). Taken 82.5, already agreed.
- Pillar box 489 or 390 across. Taken 390: photographs beat the first drawing.
- Bollard "sometimes a white band" or none. Taken none: no photograph shows one.
- Lamps 34 m (his word, for Quay Street) or 30 to 42 (map, other roads). Both kept: his word is about Quay Street.
- "Grime" as the look or "never filthy". Taken his later word of 22 December: wear at half strength.
- Wheeled bins never or here and there. Taken none in the Hook; the town paper leaves it to each district.

## 5. The 22 points that were right before

Lengths and widths of the roads; 9 to 15 m from front to front; every long view ends on a building or a turn; rows by one builder with one date each; the bomb gap filled in 1952; yards, closets, gates and alleys behind; chimneys with their pots; aerials; black gutters and pipes; white frames; sashes two over two and one over one; windows set back 100 mm; a light over every door; neighbours' doors in different paint; kerbs of 115; flags and iron covers; double yellow and give-way lines; the pillar box without royal letters; orange lamps with the map's dark gaps; street plates in his lettering; invented names, no drink, boarded pub, shut school; most of the landmarks.

Not checked: corner radius of kerbs, colour of single bricks against dated photographs, every shop window from near by, the inside of anything.
