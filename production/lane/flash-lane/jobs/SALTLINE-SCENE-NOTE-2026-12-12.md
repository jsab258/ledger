# SALTLINE scene-building note: how the frame gets its density

Purpose: cheap coding models that cannot see pictures will use this to build a 1990 British street with the same density of built detail as Saltline. Lighting, shadows, post chain, fog, wet ground, rain, texture baker recipes and tone mapping are covered in `SALTLINE-CODE-NOTE-2026-12-01.md` and are not repeated here. This note covers how the scene is laid out, built and filled.

## 0. What was read

- Source: the 6,189-line saved copy of the page. The game code is minified with comments stripped, so I formatted it and read the level kit, the layout, all the prop generators, the label and decal system, the quay, the crane and the backdrop. I name things by role, not by their one-letter minified names.
- Numbers are read from the code unless marked "inferred" (my reading of intent) or "computed" (I counted or worked it out; it is not printed). Not read in detail: the ship hull beyond its method, the shed interior, enemies, weapon, audio, HUD.
- Units are metres, y up. World x -40 to 40, z -30 to 30. Quay edge at x 30.

## 1. How the level is laid out

### 1.1 Hand-authored, seeded for variety only

There is no scatter loop. The yard is a long list of explicit calls: about 47 container-stack entries, about 120 catalogued prop placements, about 30 hand-built one-offs (skips, cages, rebar bundles, wheel chocks) and about 8 cable runs (all computed). That is roughly 200 things in about 4,800 square metres (computed), concentrated along the walked lanes. Each call carries a small integer seed, which picks one of three or four cached geometry variants and drives the wear, colour and small rotations inside the generator.

Lesson: write the street as a list of positions, then let seeds vary each item. Do not scatter.

### 1.2 Zones and the sight line

Four rectangles: gate (x -40 to -24), yard (x -24 to 16, z -10 to 30), shed (z -30 to -10) and quay (x 16 to 40). A perimeter fence runs x -38 to 30, z -30 to 28. The player starts at x -32, z 6, looking along +x.

The main sight line is a lane about z 3.6 to 9, with container rows either side, ending at the crane legs (x 18.5 and 28.5). Something new appears every 8 to 10 m down it: a forklift at x -8.6 (yaw -0.22, forks up 0.3, carrying a pallet and a crate 1.42 m ahead); jersey barriers at x -2.9 and 5.6, each yawed 0.1 rad off the lane; four cones in a rough square at x 0.2 to 2.9, z 6.3 to 8.8; a hazard sign post; a barrel pair 0.7 m apart; a cable snaking across the ground.

### 1.3 Container rows, stacking and jitter

- Row centres in z: -5.12, 2.08, 9.92, 12.42, 20.12, 22.62. The first two are 7.2 m apart (a 4.76 m clear lane between 2.44 m wide boxes). The pairs 9.92/12.42 and 20.12/22.62 are 2.5 m apart, so boxes sit back to back with a 6 cm gap. 20 ft boxes sit at a 6.15 m pitch along x.
- Stacks are one to three boxes high (2.59 m each, 2.9 m for high-cubes). Some tops carry a metal stair and a catwalk with posts, giving a second level.
- Jitter per box: x plus or minus 0.05, z plus or minus 0.04, yaw plus or minus 0.022 rad, all times a per-row looseness (1 default, 0.3 in neat rows, 0 in a few). The bottom box is not shifted; upper boxes get 0.6 of the yaw jitter.
- Per box: geometry seed 1 to 99,999, wear 0.2 to 0.85, door-open 0 for most and 0.4 to 0.8 for chosen ones, some flipped 180 degrees so door ends face both ways. Reefer boxes get a cooling unit 0.2 m off one end. Colours come from eight names (red, blue, green, yellow, orange, white, grey, teal), hand-chosen per box.

### 1.4 Clutter rules (read from positions)

- Clutter runs along the base of stacks: a row of mixed props at z 18.2 to 18.35 sits about 0.65 m in front of the stack face at 18.9, and another at z 26.9 to 27.1. Think skirting-board clutter (inferred).
- Clusters of 2 to 5: pallet stack plus crate stack plus tank; two barrels with different colours; sandbags beside a barrier.
- Yaw is mostly small (-0.2 to 0.4 rad); a few items get 1 to 2.4 rad (cable reels, jerry cans), so the scene looks dropped by people, not laid on a grid.
- Counts by kind (computed, approximate): barrels 16, jersey barriers 13, pallet stacks 10, cones 8, tyre stacks 8, crates 12, tanks 7, tarp loads 6, sandbag walls 5, light masts 5, cable reels 5, signs 4, skips 4.

### 1.5 Perimeter and the quay

- Fence runs: 3 m panels, count round(length / 3.35), each scaled in x to close the run; only the last panel gets both posts.
- Quay edge: bevelled concrete coping 0.65 m wide, steel angle strip, yellow line 0.16 m wide, a dark wall dropping 4.2 m with a rust-run decal every 6 m, a ladder with rungs every 0.3 m, six mooring bollards at z -22, -12, -2, 9, 16.4, 25.6, tyre fenders every 5 m (one or two tyres, 0.17 m off the face, two chain rods each), timber fender posts every 5 m with steel straps.

## 2. Prop and structure generators

### 2.1 The builder pattern

Every generator uses a small builder: calls like box, cylinder, tube, bar, beam, decal, label drop parts into a bucket per material; at the end each bucket is merged into one geometry. So a prop is 3 to 8 meshes. Helpers worth copying:

- Bevelled box: hand-built chamfered box, 24 vertices and 44 triangles (computed). Default bevel is the smaller of 12 mm and a quarter of the smallest side. That 12 mm edge on everything is the most repeated number in the build; it catches the sun.
- Profile sweep: a 2D polyline, a list of stations, and a function from (profile x, profile y, station) to a 3D point. Used for corrugation, barrier body, bollard, cone, barrel, tyre. Lathe variant: list of (radius, height) points plus segments: 16 to 24 for large round things, 6 to 8 for small.
- Per-vertex colour callback: any part takes a function of (x, y, z) returning RGB (section 5).

### 2.2 Containers (the hero)

Sizes: 20 ft 6.06 by 2.59 by 2.44 m, 40 ft 12.19 m, high-cube 2.9 m tall. Corrugation is real geometry, a trapezoid wave:

- Side wall: pitch 0.278 m, depth 0.036, flat crest 0.072, flank 0.068.
- Roof: pitch 0.209, depth 0.02. End wall: pitch 0.25, depth 0.042. Door leaf ribs 0.019 to 0.031 deep.
- Height stations on the side wall: 0.167, 0.44, 1.25, top minus 0.5, top. The extra middle stations give dents something to bend.

Frame: eight corner castings 0.178 by 0.118 by 0.162 m (bevel 12 mm) each with a dark rounded-rectangle hole decal (0.078 by 0.052) on three faces; top and bottom side rails 0.062 and 0.158 m; end posts; forklift pockets on 20 ft boxes (two per side, 0.36 by 0.112 m). Roof has a 6 mm seam bump on the centre line.

Door end: two leaves 0.034 m thick, 6 ribs each (7 on high-cubes); four or five hinge boxes with pins; two locking rods of radius 0.0155 with cams and handle blocks; gasket frame as dark boxes. Doors are posed on vertical hinge axes, opening 112 and 100 degrees times the door amount, so leaves never match. An open door builds the interior: wooden floor 0.172 m up, inward corrugated walls, a dark ceiling.

Damage on the wall:

- Dents: 1 to about 3.4 per box times (0.4 plus wear). Random side and x, height 0.45 to 1.75 m, radius 0.22 to 0.52 m, depth 0.025 to 0.065 m, quartic falloff. Vertices are displaced inward and the area is tinted brown (colour times 0.66, 0.46, 0.36).
- Rust: strips 0.05 to 0.17 m wide in the top 0.75 m under the roof rail.
- Valley darkening: vertices in the bottom of each flute are darkened 17 to 18 per cent, a free fake of ambient occlusion.
- Tint noise of plus or minus 8 per cent across the panel.

Variants: geometry cached per (size, variant 0 to 5, door amount rounded to 0.1, wear rounded to 0.5); colour by swapping to one of eight vertex-colour paint materials.

### 2.3 Crane and light mast

Crane: 62 m boom, all bevelled boxes, tubes and cylinders. Four 1.2 m square legs (x 18.5 and 28.5, z plus or minus 5.4) in seven sections up to 23.8 m, each on a bogie with four wheels (radius 0.33, hubs, calipers); cross-braces; a walkway at 21.2 to 22.8 m with top rail, mid rail and a post every 2.45 m; ladder rungs every 0.3 m; a hazard stripe 1.6 to 3.6 m up each leg; a spreader on four ropes swinging about 0.012 rad.

Light mast, 14 m: plinth 0.8 by 0.32 by 0.8 m (bevel 30 mm) with 8 anchor bolts (6-sided cylinder plus washer) on a 0.215 m ring and four gussets; octagonal pole tapering from radius 0.168 to 0.07 in three drums with a 7 mm step at each joint; cable box with hazard decal at 1.05 m; conduit snaking up; ladder rungs every 0.38 m alternating sides, 3.45 to 12.9 m; headframe 1.9 m wide with four floodlights (box, emissive lens, 7 louvre fins, visor, brackets). Each head is also registered as a lamp record, so the visible lamp and the light are one object.

### 2.4 Barrier, fence, cone, barrel, pallet, tyres

- Jersey barrier: 3 m by 0.81 m, base 0.6, top 0.12. A 12-point cross-section swept at 0.25 m stations, end stations at plus or minus 1.47 and 1.5 chamfered 22 mm. Tint: base noise 0.86 plus 0.2 times noise plus 0.08 times fine noise; bottom 0.3 m at 50 per cent; a mid-height stain band; a black tyre scuff between 0.2 and 0.33 m; seven chip patches (radius 0.08 to 0.22, pale). Parts: fork pockets 0.3 by 0.058 at plus and minus 0.85, two 8 mm rebar lifting loops on top. Optional hazard stripe.
- Fence panel: 3 by 2.4 m. Posts: concrete foot 0.32 by 0.09 by 0.32, tube radius 0.03 and 2.02 m tall, base plate, three collars, an angled arm 0.36 m out carrying three barbed strands (barbs every 0.18 m, random twist). Top rail radius 0.021, two thin tension wires at 0.09 and 1.02 m. The mesh is one 2.92 by 1.93 m quad in 6 by 3 cells, z-pushed up to 20 mm by noise so it bellies; alpha-cut chainlink texture, double-sided, one tile per metre.
- Cone (3 variants plus lying): base plate 0.36 by 0.03 by 0.36, then lathe sections red, grey band, red, grey band, red tip, at heights 0.05, 0.36, 0.5, 0.56, 0.61, 0.685, 0.7; radius tapers 0.128 to 0.031; 16 sides; noise drops patches to 45 per cent for dirt.
- Barrel (4 variants): 0.6 by 0.9 m, 22 sides, two rolling hoops in the profile, 2 to 3 dents (radius 0.07 to 0.13, depth 6 to 14 mm, displaced inward), a seam, paint rubbed off the rims, two bung caps, a flammable decal wrapped as a curved strip on two thirds, a "UN 1202" label on every second one. Colours blue, red, yellow, green, white, rust.
- Pallet (3 variants): modelled as real: three bottom boards, nine blocks 0.145 by 0.145 by 0.078, three stringers, five top boards 0.022 thick. Each board has its own tint (0.62 to 1.0), 3 mm position jitter and tiny yaw jitter; a "EUR" stamp on two blocks. Pallet stack: 1 to 12 (8 default) at 0.144 m each, offsets 0.028 and 0.022, yaw 0.035, 30 per cent turned a quarter, 20 per cent with a broken board; only the top pallet is bevelled.

### 2.5 Soft things and larger props

- Tarp load: two pallets carrying four boxes (heights 0.5 to 1.42 m), under a tarpaulin built as a height field on a 22 by 14 grid. Height at each point is the highest over the boxes of (box height minus 0.95 times distance minus 0.9 times distance squared), floor 0.3, plus noise and two sine ripples. Then five rings of hem vertices drop the edge with sag noise, and two rope tubes cross it. This is the most reusable trick for clutter: a lumpy sheet over hidden boxes.
- Small hardware: mooring bollard (lathe of 10 points, 20-sided plate, 6 bolts, twin cross-pipe); bollard post (0.17 by 1 m, 14 sides, black bands at 0.6 to 0.69 and 0.78 to 0.87 m, squashed dome, base plate with four bolts, dirty foot); sign post (0.05 m post 2.38 m, concrete footing, two 4 mm aluminium plates 0.6 m wide, 2 mm paint face, decal 3 mm proud, clamp bands, four rivets per plate, lean up to 0.012 rad).

## 3. Labels, signs, numbers, markings

- Decals: about 22 named canvas-drawn textures: three hazard signs, arrow, no entry, four logos, a "BERTH 4" frame, caution stripes, grime streak, rust run, oil stain, leak stain, bullet marks, scorch, crack, graffiti tag, a container safety plate (seven lines of mono type: approval ref, date made, ident, max gross, stacking load, racking test, next exam), and a digit strip. Each has an aspect ratio, so you ask for a width and the height follows.
- Labels: free text drawn on demand from (text, colour, font stencil or sans, distress), cached on those four. Drawn at 100 px in a canvas 128 px tall up to 2,000 px wide, letter spacing 0.06 times size. Stencil look: a vertical gap 0.064 times the font size wide is cut through the centre of each letter (bridges).
- Distress runs on the canvas alpha with destination-out, so base paint shows through: chips (distress times area over 700 soft blobs, cubic size distribution), scratches (distress times 16 lines, 0.5 to 3 px), speckle (distress times area over 60), and distress times 6 soft dark smudges. Typical values: container ID 0.3, weights 0.2, sign text 0.15, yard sign labels 0.35 to 0.45, bins and barrels 0.5.
- Placement: flat surfaces use a quad offset 3 mm out (11 mm on door castings, 36 mm on sign faces); no polygon offset (inferred). On corrugated walls the label is not a flat quad: it is built with the same profile sweep as the wall, pushed out 3 mm, with UVs from x, and gets the same dent displacement, so it bends over dents. On cylinders it is a 4-segment curved strip.
- Container labelling plan: one side gets the owner ID in stencil, type code, max gross, tare and net, capacity at about 0.05 m high; the other gets a logo (0.2 m), the safety plate, and on high-cubes a caution stripe. Both get 1 to 3 rust or grime decals times (0.4 plus wear), 1.6 times that on 40 ft boxes, 0.16 to 0.5 m wide and 0.5 to 1.2 m long, hanging from the roof rail.

## 4. Backdrop and distance

The far view is cheap flat-coloured geometry with colour in vertices, merged per material into one or two meshes. Copy this most closely.

- Distant extras (computed from the code): sixteen 26 to 34 m light poles with blinking lamp meshes, five stripped-down gantry cranes, the near crane re-run on one flat material with every part under 2.6 m dropped (level of detail by recipe), eight tanks 17 to 22 m wide, two chimneys 70 to 96 m with red bands, three lattice pylons, industrial blocks 70 to 110 m long, eight ship silhouettes with mast lights, and 12 gulls in one geometry whose flapping and circling run in the vertex shader (6 vertices each, one draw call).
- Far container yards: four blocks. Grid pitch 12.6 m in x, 2.62 m in z. Slots are filled in runs of five then a gap of three (index mod 8, 1 to 5), which makes aisles. Stack height is 0.2 plus 5.4 times low-frequency noise plus or minus 1.2 random, rounded, clamped 0 to 5, a 7 per cent chance of a missing box, first slot at least two.
- Only visible faces are written: a top only if topmost, a side only where the neighbour is lower or absent. No hidden polygons. Rib strips (0.575 m pitch) are added only within 55 m and on the first 12 to 15 rows.
- Colour: 18-entry container palette times a random 0.6 to 1.0, times regional noise 0.56 to 1.08, plus a rust shift where a second noise is above 0.62.
- Distance dimming, the key to depth: vertex colour times 1 minus 0.6 times smoothstep(38, 160, distance). Far yards fade to 40 per cent.

## 5. Per-vertex grime, dents, rust, variation

All props use a vertex-colour twin of the material; the texture is near-white and the vertex colour carries the damage. Recipes:

- Global dirt at the end of every prop: multiply by (0.82 plus 0.18 times noise at 1.9 cycles per metre) times (0.92 plus 0.08 times noise at 9 cycles per metre) times (0.76 plus 0.24 times how much the normal faces up). Tops are lighter than sides.
- Ground splash: in the bottom 0.2 m, subtract up to 42 per cent times a squared falloff, with blue dropping more than red (a warm brown). One rule that makes every prop sit on the ground.
- Dents are real displacement plus a colour darkening. Rust runs are vertical alpha-faded decals 0.16 to 0.5 m wide, starting under roof rails, bolts and fixings.

## 6. Draw calls and performance

- Per-material buckets at every level: prop, crane, skyline, level. The final scene is a few dozen meshes. A runtime stats object records labels atlased, containers, props, triangles and meshes, but the values are produced at run time and are not in the file, so I cannot quote them.
- Level merge: after placement, the static root is walked, each mesh geometry cloned, its world matrix baked in, and grouped by material plus cast and receive flags. Animated or flagged objects stay in a separate dynamic root.
- Before merging, plain materials with a vertex-colour twin are swapped to the twin so more parts share a bucket.
- Geometry cache plus clone: keys like barrel|colour|lying|open|seed mod 4, pallet|broken|seed mod 4, cone|lying|seed mod 3, jerry|colour|seed mod 2. The clone shares buffers. Containers: six variants per size.
- Label atlas: all label textures packed at half size into one canvas 2,048 px wide (up to 4,096 tall), 4 px bleed, sorted by height; UVs remapped; one material.
- A showcase mode lays out every generator in rows 26 m wide (seed 7). Build such a lineup first.

## 7. What a 1990 British street should take from this

Where this goes beyond the code it is inferred.

### 7.1 Rules

1. Write the street as an explicit list: position, yaw, seed per object. Target one cluster of 2 to 5 small items every 8 to 12 m of kerb or wall base, and one new vertical or silhouette element (lamp, pillar box, bollard, chimney, tree) every 8 to 10 m on the main sight line.
2. Model relief down to 3 to 12 mm. Bevel edges 12 mm, plates 2 to 6 mm, decals 3 mm proud, bolts 6 sides. If a detail is 20 mm deep, model it.
3. Use a per-material bucket builder, one mesh per material per prop, then one merge per material per street block.
4. Put colour in vertices: near-white materials with vertex-colour twins, tinted by functions of (x, y, z) with seed offsets.
5. Cache three or four variants per prop kind; clone by seed.

### 7.2 Terraces

- Frontage 4.5 to 5.5 m, eaves about 5.4 m. Each house is a builder call with a seed; brick or render tint from a palette of 8 to 10 times 0.8 to 1.0; a door colour from a list of eight.
- Real relief: window reveals 0.1 m, stone sills 0.15 m high projecting 0.05, lintels, a door step 0.15 m, a bay, a chimney stack 0.5 by 0.9 m with 2 to 6 pots (8-sided), gutter swept from a half-pipe profile, downpipes (radius 0.04, brackets every 1.2 m) at party-wall lines, meter box, house number from the digit strip (0.1 m high).
- Roof slates: the corrugation sweep with stepped profile, pitch 0.18 to 0.2 m, depth 0.02, with vertex noise at 0.15 to 0.3 m.
- Wear: ground splash band 0.2 m at about 58 per cent; streak decals 0.3 to 0.5 m wide and 0.5 to 1.2 m long below sills and gutter joints, 1 to 3 per house times (0.4 plus wear); dents become render patches (radius 0.2 to 0.5 m, 10 to 40 mm deep, tint to bare brick).

### 7.3 Shop fronts

- Fascia: sans label at distress 0.2 to 0.4, letters 0.3 to 0.4 m, cached by text and colour, atlased.
- Roller shutter: corrugation sweep, pitch 0.07 m, depth 0.012, in a 0.25 m box above the door, with a lock casing from the container hardware.

### 7.4 Street furniture

- Lamp column: light mast recipe, 8 sides, tapering, 8 to 10 m, base plate with 4 bolts, door at 0.8 m, bracket arm; spacing 30 to 35 m, alternating sides.
- Bollards: 0.15 to 0.17 m by 0.9 to 1 m, white, 9 cm black or reflective band at 0.6 m, domed top.
- Litter bin, post box, phone box, bench, bus shelter: barrel recipe (lathe plus dents), guard booth recipe (frame plus glass), pallet recipe (boards and blocks). K6 phone box: bevelled-box frame 2.5 m tall, 3 by 3 panes per side.

### 7.5 Quay

Take the Saltline quay almost directly: coping 0.65 m with 30 mm bevel, steel angle strip, yellow safety line, dark face with a rust run every 6 m, ladder every 40 to 60 m, mooring bollards every 8 to 12 m, tyre fenders and timber posts every 5 m, rail line with sleepers every 0.9 m (inferred for a British dock). Clutter: fish boxes stacked 4 to 6 high, drums (barrel recipe), coiled rope (6-sided tube with a wobble every 1.6 m), nets (tarp builder, coarser grid), tyre stacks, pallets, a corrugated shed. Aim for 8 to 14 items per 10 m of frontage.

### 7.6 Parked cars

Saltline has no car; the forklift is the nearest recipe (lathe tyres of 20 to 24 sides, extruded arches with soft bevel, body in a few bevelled boxes, plate as a label, emissive tail lights). For a car (inferred): side-profile polyline extruded to width, three cached variants (saloon, hatchback, estate), wheel radius 0.3 m; eight to ten 1990 colours by material swap; vertex splash band 0.25 m, lighter roof, dirt under the doors; sans plate label with a G or H suffix (real-world knowledge, not in the code). Park 0.25 to 0.35 m off the kerb, yaw plus or minus 0.04 rad, gaps 0.3 to 1.2 m, 60 to 70 per cent of kerb filled; first try one car per 6 m.

### 7.7 Distance

Use the skyline method: boxes with only visible faces written, vertex colour from a 10-colour brick, slate and render palette times 0.6 to 1.0, dimmed by 1 minus 0.6 times smoothstep(40, 200, distance). Add cranes at lower detail, a gasometer (20 m wide, 15 m high), a banded chimney, a church spire, a rail bridge, two or three ship silhouettes, 12 gulls in one geometry, 20 to 30 blinking lights on one mesh.

### 7.8 First numbers

- Bevel 12 mm; decal offset 3 mm; plates 2 to 6 mm; bolts radius 0.01 to 0.014 m, 6 sides.
- 3 to 4 variants per prop kind, 6 for the terrace house; yaw jitter 0.02 to 0.1 rad, a few at 1 to 2 rad.
- Lathe sides 16 to 24 large, 6 to 8 small; text distress 0.15 to 0.5.
- 40 to 60 materials and meshes per street block, not hundreds.
