status: done

Job L04c, slice 2 of at most 2: the street's furniture and clutter, after the reviewer's critique of 12 Dec.

What I did
- Worked the critique worst first where it is this part's: point 7 (props sparse, cube-like, scattered with no logic) and point 8's furniture (hairline railings, bollard a blob), plus point 1's drain stain.
- The landing deck is now four tight working clusters at its edges (fish landed and stacked by the gangway, a net drying over pallets, boxes and tyres at the east rail, pallets and the last fish at the yard end, one net-mending spot mid-deck), the middle left clear to walk. The old dotted scatter is gone.
- Companions from the cluster rule now set back toward the wall or rail from the kerb, never into the road; a written place that sits inside a carriageway is not dressed at all. Frame 02's mid-road objects are gone.
- Iron railings rebuilt as real ironwork: stone footings, square posts with ball finials, three rails and a bar every 14 cm.
- On the quay face: timber fender posts with steel straps beside every tyre fender, and cast-iron mooring rings set into the coping face.
- Props detailed: fish boxes get a moulded rim, hand recesses, a raised lid centre and a worn stencilled berth mark; milk crates get hand holes, a rim and more colour; dustbins sometimes have the lid set down askew; bicycles get thicker tyres, twelve spokes, mudguards, a chain guard and a prop stand; a drum joins the works cluster.
- Damp patches at every gully and cover, oil stains where vehicles stand, and new working clusters of fish boxes, nets, rope and a lobster pot on the quay apron by four mooring bollards.
- Frames re-rendered with C5's own stands and replaced in lane/frames.

What is next (for whoever takes the street again)
- A fresh reviewer's critique beside Saltline is still owed; slice 2 is the brief's last.
- Known weak spots kept: the deck's far corners are still the barest; the net texture reads darker than real netting at distance; fish boxes stay muted under the grey light; no night check of the lantern glass; the landing rails themselves belong to maptown and are unchanged.
- The larger critique points (wet surfaces, directional light and shadow, brick, roofs, glass, sky and sea) are the other two parts' and lighting's, not this one's.

Files that matter
- src/render/street.js (all generators, the placement, the railings, the stains and the parked cars).
- src/render/maptown.js (the one unchanged buildStreet call).
- data/look.json (the street's ten numbers and four material rows; no new rows this slice).
- lane/frames/ (the four pictures) and lane/convert.py.

Checks run and their results
- Build: node build.mjs --out /tmp/l04c-dist --ready-start /home/claude/ready-start, built (8058 KB, build e54daddbafc2), no page errors.
- C5 O6: pass false only on "judge owed: no verdicts record (C5_VERDICTS)", the same standing miss as before this job; the six measured frames are within the old bands.
- C5 O8: pass false only on "judge owed: no fresh reviewer record (C5_AX11_VERDICTS)", also standing; 40 frames measured, the four cue frames named.
- A1 O2 tick budget: PASS. A1 O1, O4, O6, O8: PASS. A1 O7, O3, O9, O10, O11: PASS. A1 O5 determinism lint FAILS because tools/lane/prototype/project/node_modules/acorn is absent in this sparse copy, an environment fault, not this change.
- Each frame is a JPEG 1600 px wide under 500 KB.

What I took from Saltline, by its module and recipe (the source page is not in this copy; the line-by-line scene note of 12 Dec is the source)
- Section 7.1 rule 1, one cluster of 2 to 5 items every 8 to 12 m: the cluster companions and the landing's work clusters, street.js buildStreet section 4 and landingClutter.
- Section 1.4, clutter along the base of stacks as skirting-board clutter: companions set back to the wall, street.js buildStreet section 4.
- Section 1.5, quay edge (timber fender posts with steel straps, mooring hardware): street.js fenders, plus the new rings.
- Section 2.4, the barrel recipe (lathe, hoops, bungs), reused as a works drum: street.js barrelAt.
- Section 3, labels and stencils with distress: the fish box's worn berth mark, street.js fishBox (textTex in a period face, alpha cut).
- Section 7.4 and 7.5, street furniture and quay clutter (fish boxes stacked 4 to 6, nets, coils, pots, pallets, tyres): the deck and apron clusters, street.js landingClutter and the apron block.
- No Saltline code was copied; every generator is LEDGER's own.
