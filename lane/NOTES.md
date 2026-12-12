# L04a, slice 2: the critique acted on

The critique of the first slice's frames named five surface faults inside this part, so slice 2 answered the
material ones and left the lighting ones (no key light, no shadow, wet sheen) to the parts that own them.

- Brick (critique 4, worst surface fault): every set now has pale lime pointing, lighter than its bricks, where the
  mortar used to be as dark as the brick. The face variation row rose from 0.12 to 0.22, so one brick runs more
  from its neighbour; the red and yellow palettes were spread wider. The soot and wash noise was broadened from
  fine streaks (repeating 9 and 17 times a tile) to masses of 3 and 5 a tile, so a gable seen at a grazing angle
  no longer shows what read as stretched diagonal streaks.
- Flags: one flag to the next now varies in its own tone from its own hash, the arris is worn pale where boots
  cross the joint (a mix toward 1.42 times the face colour, not a flat lift), the palette is a shade darker and
  wider, and the joint a shade darker still.
- Slate: each slate varies a little more, and the lap line at the top of every course is darkened, so the rows
  separate on a roof seen from the street.
- Asphalt: a darker matrix, lighter aggregate at a stronger mix and deeper staining, so the road reads as stone
  in bitumen rather than one grey plane.
- The occlusion folded into the albedo went from 0.7 to 0.85, so joints and recesses darken; the brick, flag and
  slate Sobel strengths went up a little (2.2, 2.2, 2.0).
- data/look.json rows updated in place with their source lines; the numbers set: face variation, AO share, three
  normal strengths. Build clean and four frames retaken at C5's stands this slice.

# L04a, slice 1: materials made in code

## What was made

The texture baker C5 left out (5.12.5), in `src/render/baker.js`, and LEDGER's own surface recipes. The baker
draws one full-screen pass per recipe into a three-picture target: the albedo (square-root encoded, Saltline's
storage so eight bits keep the darks), the occlusion with roughness and metalness, and the height in 16 bits over
two channels. A Sobel pass turns the height into a tangent-space normal map. The two pictures that are kept are
then copied into a two-picture target and every bake target (height and all), its shaders and its quad are freed,
so the map town holds three ordinary textures per recipe: albedo, normal, and the occlusion/roughness/metalness
picture. UVs are tile coordinates in metres; the caller sets a repeat from the tile's own metres and the surface's
uv scale. The size follows the quality preset (512 on low, 1,024 on medium and high; 5.12.7. This build has no
ultra, so the hero asphalt does not reach 2,048).

Recipes, all written here, none pasted from Saltline:

1. Late-Victorian brick, stretcher bond: ten bricks of 225 mm pitch across, 28 courses of 86 mm (5.3.1's prior
   research), 10 mm joints, per-brick colour and grain, mortar with noise, soot and rain wash streaks, chips.
2. Paving flags 600 by 900 and 600 by 600 mm, six 600 mm courses to a 3.6 m tile, rows staggered, worn edges,
   cracks, patched flags, damp patches, dirt in the joints.
3. Granite: the quay's cope and wall in 600 mm courses of 1.2 m blocks, split face, chips; and a kerb recipe of
   900 by 300 mm stones for the kerb's upright face.
4. Setts: 100 mm granite setts in a 1.6 m tile, domed tops, dirt in the joints, some setts proud or sunk.
5. Road tarmac: two Voronoi aggregate layers of 110 and 230 cells to Saltline's 2 m tile, a fines matrix, a crack
   sealant band, a patched trench, oil and damp stains, and the palest ghost of worn white paint.
6. Welsh slate: 200 mm courses, 300 mm slates, staggered, the lap shadow of each course, moss and lichen.
7. Lime render: mottling, trowel arcs, a patch a shade off, hair cracks, rain staining.
8. Pebbledash: 200 stones to a 1.2 m tile, each a dome with its own tone, shadow between stones, weathering.
9. Painted timber is not a bake: it stays the shared paint layer of 5.12.5, which was already on doors and fascias
   and is now on window frames too (`M.sash` takes the `paint` row). Sills and lintels stay stone (`M.trim`).

## Where it went

- `src/render/baker.js` (new): the shader, the recipes, `bakeSurface(renderer, name, opts)` and `bakeSize(quality)`.
- `src/render/maptown.js`, the materials part: the material table now bakes brick (three palettes), flags, setts,
  asphalt, granite (quay), kerb stones and slate, with the old canvas pictures kept as the fallback if a bake
  cannot run. The baked albedo is square-root encoded, so the material squares it back after the map sample; the
  material cache key carries the difference. The gable's uv was in an arbitrary 0 to 3.2 range, so its bricks were
  the wrong size and ran along the slope; it is now in world metres like every wall, which the old stand-in hid.
  The kerb's upright face takes the kerb's own granite bake (`lay.kerb`, one line in the ground pass) instead of
  the flags' picture.
- `data/look.json`: 46 rows for the recipes' numbers (tile sizes, pitches, joints, shares, normal strengths, the
  bakes' sizes), each with its source.

## What it costs

Bakes happen at load only, while the title is up: about 215 ms a recipe at 1,024 on the software renderer this
machine's oracles use (measured, nine bakes about 1.9 s), faster on a real card; no frame cost. Damping the
shading is the normal maps' little extra. Each recipe keeps three 1,024 square pictures, about 16 MB with mipmaps,
so about 145 MB for the nine bakes at high. The occlusion picture is kept for a future Standard material even
though the map town's materials are Lambert and take its occlusion folded into the albedo instead.

## Checks

- `node test/oracles/C5/run.mjs /tmp/dist1 --only O6`: every machine screen of the rubric passes on both seeds
  (near-black and luma spread within the thresholds); the judged half reports "judge owed" as it does without a
  verdicts record. A last run after the setts tweak was stopped for the clock before it finished, so the frames
  below are from C5's stands taken by `lane/checks/shot.mjs` on the final build.
- `node test/oracles/A1/run.mjs ... --only O5,O10`: O10 (real frames) passes; O5 (determinism lint) fails because
  it cannot load acorn from a path this sparse copy does not hold, not because of the code.
- Frames in `lane/frames/`: o6-1990-01, o6-1990-02, o6-1990-03 from C5's own stands at the final build, and
  street-to-shop-1990-03 from O6's inside-the-office keyframe (the oracle that once drew the street-to-shop pair
  no longer writes pictures; see below).

## Not done, and why

- No facade uses lime render or pebbledash yet: the map town is all brick, so both bakes are ready and named for
  L04b's fronts to call; their shader code compiles with every other recipe in the one shader.
- The road's actual white lines belong to L04c's street (its item 3, "road markings worn"); the asphalt carries
  only a faint ghost of paint, and the patch and trench scale is the material's world-space macro row, since a
  line or a patch drawn into a 2 m tile would repeat every 2 m.
- The street-to-shop pair of pictures is not written by any oracle at this commit; O3 only measures the eye's
  settle. The office keyframe is used in its place.
- Saltline's source was not present at /home/claude/saltline this slice, so the notes were the Saltline, as the
  common part allows.

## Taken from Saltline, by its module and function name (through the notes)

- render/mats, the procedural texture bake (code note 2.6): one shader to three targets, albedo square-root
  encoded, ambient occlusion with roughness and metalness, height in 16 bits, the Sobel pass to a normal map,
  temporary targets freed after the bake; texture size from the preset (5.12.7). LEDGER: `baker.js` throughout.
- mat noise toolkit (code note 2.6): PCG hash, tileable gradient noise, fbm and Voronoi F1/F2 with cell ids;
  LEDGER: `h21`, `vnoise`, `fbm`, `voro` in `baker.js`.
- render/mats asphalt (code note 2.6): two Voronoi layers at 110 and 230 cells to a 2 m tile, normal strength
  1.6; LEDGER's `surfAsphalt` uses the same counts and tile, with LEDGER's own aggregate tones and stains.
- render/mats shared paint layer (code note 2.6 and 2.7): chips in clusters, scratches, chalking, a dirt film,
  wash streaks, roughness = base + chalk x 0.26 + dirt x 0.3; already C5's `grime.js`; L04a puts it on the window
  frames too.
- ground/level detail notes (scene note 7): brick course 85 to 88 mm and real courses, flags 600 by 600 or
  600 by 900 mm, slate courses 0.18 to 0.2 m, pebbledash render, painted timber through the paint layer, granite
  kerbs; LEDGER's recipes take the shapes and sizes, not Saltline's colours or its port.
- preset texture sizes (5.12.7, from the code note's 2.11): 512, 1,024, 1,024, 2,048; LEDGER has no ultra yet.
