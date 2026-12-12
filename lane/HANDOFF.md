status: continue

What I did: built the texture baker C5 left out (5.12.5) and LEDGER's own surface recipes, part 1 of the street
dressed the Saltline way. The baker (src/render/baker.js) bakes albedo (square-root encoded), occlusion with
roughness and metalness, and height in 16 bits on the GPU in one pass, then a Sobel pass makes the normal map; the
bake target and the height are freed, and three textures per recipe are kept. Recipes: late-Victorian stretcher
brick (three palettes), paving flags 600 by 900 and 600 by 600, granite (quay cope and wall), kerb stones, 100 mm
setts, two-layer Voronoi tarmac with a patched trench and a ghost of worn paint, Welsh slate, lime render and
pebbledash. The map town's material table now uses the bakes for brick, flags, setts, asphalt, granite, kerbs and
slate, with the old pictures as fallback; window frames take the shared paint layer. The gable's uv was in an
arbitrary 0 to 3.2 range, so its bricks read the wrong size and along the slope once the brick was real; it is now
in world metres. Recipe numbers are in data/look.json, one row each.

What is next: the critique on this slice's frames; then act on it worst first, and consider using the render and
pebbledash bakes on L04b's fronts (they are ready but no facade uses them yet). The road's actual markings wait
for L04c. If the critique names brick scale, drain grids or the aliasing of setts/pavement at grazing angles, the
next things to try are a lower normal strength on setts and a coarser aggregate, and a second brick bond.

Files that matter: src/render/baker.js (new); src/render/maptown.js (material table, the gable uv, the kerb line);
data/look.json (46 new rows); lane/NOTES.md; lane/frames/; lane/checks/shot.mjs (a quick look, not an oracle).

Checks and results:
- Build: node build.mjs --out /tmp/dist1 --ready-start /home/claude/ready-start, built clean (no shader errors,
  no page errors in the browser).
- C5 O6: machine screens pass on both seeds; judge owed as usual without a verdicts record. Last full run before
  the final setts tweak: near-black 0.0064 / 0.0184 / 0.126 and luma spread 41.8 / 49.0 / 41.9 on frames 1 to 3.
  The last O6 run was stopped for the clock (it had not finished), so the lane frames are from C5's stands taken
  by lane/checks/shot.mjs at the final build, as close to the same views.
- A1 O10 (real frames): PASS. A1 O5 (determinism lint): FAIL, but for the machine, not the code: it cannot load
  acorn from tools/lane/prototype/project/node_modules, which this sparse copy does not hold. The new code has no
  Math.random and reads no clock; the bake runs at load only.
- Bake cost measured on the software renderer: about 215 ms a 1,024 recipe, nine bakes about 1.9 s at load. No
  frame cost beyond the normal maps' shading.

Taken from Saltline, by module and function and where it went:
- render/mats procedural bake (code note 2.6): one shader to three targets, square-root albedo, AO with roughness
  and metalness, height in 16 bits, Sobel to normals, temporary targets freed, size from the preset; baker.js.
- mats noise toolkit (2.6): PCG hash, tileable value noise, fbm, Voronoi F1/F2 with ids; h21, vnoise, fbm, voro.
- mats asphalt (2.6): two Voronoi layers, 110 and 230 cells to a 2 m tile, normal strength 1.6; surfAsphalt.
- mats shared paint layer (2.6, 2.7): chips, scratches, chalking, dirt, wash, roughness = base + chalk x 0.26 +
  dirt x 0.3; grime.js already, now on window frames too.
- scene note 7: brick course 86 mm, flags 600 by 600 and 600 by 900, slate courses 0.18 to 0.2, pebbledash,
  granite kerbs, painted timber through the paint layer; the recipes take shapes and sizes, not the port's colours.
- 5.12.7 preset texture sizes (code note 2.11): 512, 1,024, 1,024; no ultra in this build.

Note: Saltline's own source was not at /home/claude/saltline this slice (the folder was absent), so the notes were
the Saltline, as the common part allows.
