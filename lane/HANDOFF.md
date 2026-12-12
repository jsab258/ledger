status: continue

Job L04c, slice 1 of at most 2: the street's furniture and clutter, from the Saltline scene note of 12 Dec.

What I did
- New src/render/street.js: one builder whose material buckets are the look rows of data/look.json (four new rows: street_timber, street_plastic, street_stone, street_net), every piece baked with C5's per-vertex grime, a 12 mm bevel only where a piece stands free and is three bevels across, seeded variation, merged once per material (about 45 meshes).
- One generator a kind: period lamp columns (plinth, bolt ring, inspection door, tapered 8-sided column, braced arm, lantern glass) on the map's own lamp places and heights; mooring and lane bollards; quay ladders; tyre fenders on the sea wall; sagging ropes and coils between the mooring bollards; guard rails; K6 phone boxes (3 by 3 panes, TELEPHONE frieze); pillar boxes; a bus stop; steel dustbins; council grit bins; benches; no-parking roundel signs; bicycles with spoked wheels; fish boxes, timber and milk crates, tubs, pallets and pallet stacks, cones, a builder's skip with a concrete barrier, lobster pots, netted mounds with floats, rope, litter and newspaper, cardboard boxes, A-boards; drain grates, manhole covers and worn double yellow lines; parked cars by shapes from src/render/cars.js.
- Places are the data already in the repository: data/map.json's props (146 in the zone along Quay Street and the Quay), lamp columns, bollards, quay ladders, phone boxes, street furniture and quay edges; data/vehicles.json's parked places and cars. Extra dress is an authored list in street.js, never a scatter: the landing deck's working clutter, the works cluster, shop-door milk crates and A-boards, and litter at written doors.
- src/render/maptown.js: the old plain street-things block (lamps, bollards, ladders, phone boxes, furniture) is replaced by one call to buildStreet; the name plates and every other part are untouched.
- data/look.json: ten look.street_* numbers and the four material rows, each with its src.

What is next (slice 2, worst first)
- A fresh reviewer's critique beside Saltline is owed; work its worst point first.
- Known weak spots to take up: the landing deck's far corners are still bare; netted mounds and ropes read faintly at distance; fish boxes stay pale under the grey light; the road between clusters is still empty; iron railings with vertical bars are thin on the ground (guard rails and the landing rails carry them); no night check of the lantern glass.

Files that matter
- src/render/street.js (all generators, the placement and the parked cars).
- src/render/maptown.js (the one call and its import).
- data/look.json (the street's numbers and material rows).
- lane/convert.py and lane/frames/ (the four pictures).
- docs/lane/SALTLINE-SCENE-NOTE-2026-12-12.md (the method; not in this copy).

Checks run and their results
- Build: node build.mjs --out /tmp/l04c-dist --ready-start /home/claude/ready-start, build (fill).
- C5 suite: (fill).
- A1: (fill).
- Data validator: 290 files, 0 failures before the last numbers were added; (fill).
- Page errors: none after a NaN fault in the first lamp/ladder draft was found and fixed.

What I took from Saltline, by its module and recipe (the source page was not saved in this copy; the line-by-line scene note is the source)
- Section 2.1, the per-material bucket builder, the bevelled box (12 mm, 24 vertices), profile sweep and lathe: street.js class Street.
- Section 2.3, the light mast (plinth, anchor bolts, tapered pole with collars, lantern head): street.js lampColumn.
- Section 2.5, the mooring bollard (lathe, 20-sided plate, six bolts, flared head): street.js bollard.
- Section 2.4, pallet (boards, blocks, stringers), cone (lathe with bands), barrel recipe reused as dustbins/tubs: street.js palletStack, cone, dustbin, tub.
- Section 1.5, quay edge: coping, yellow line, wall drop, ladders, mooring bollards, tyre fenders and chain rods: street.js fenders, quayLadder, bollards and the worn line.
- Section 5, per-vertex grime, ground splash and tint variation: C5's grimeBake/grimed, already in LEDGER, used on every piece.
- Section 7.4, a 1990 lamp column, bollard, litter bin, post box, K6 phone box (3 by 3 panes): lampColumn, bollard, dustbin, pillarBox, phoneBox.
- Section 7.5, the quay's fish boxes, drums, coiled rope, nets, tyre stacks and pallets: fishBox, tub, ropeCoil, netMound, tyreStack, palletStack, landingClutter.
- Section 7.6, parked cars by side profile, three shapes, 0.25 to 0.35 m off the kerb: the parked cars, using src/render/cars.js's buildCar.
- No Saltline code was copied; the task-owned modules are LEDGER's own.
