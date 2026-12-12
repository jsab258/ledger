# L04a: materials made in code (part 1 of 3)

Read jobs/L04-COMMON.md in this folder first, whole.

Your part: the texture baker C5 left out (5.12.5), the way Saltline makes every texture: one shader bakes at load, on the GPU, albedo, ambient occlusion with roughness and metalness, and height, then a Sobel pass turns height into a normal map; UVs in metres; temporary targets freed after the bake; texture size by quality preset. Then LEDGER's own recipes, replacing the flat stand-in pictures on the map town's surfaces where the baked one reads better:
1. Late-Victorian brick in Flemish or stretcher bond, per-brick colour, mortar with noise, soot and wash streaks.
2. Paving flags, 600 by 900 mm and 600 by 600 mm, worn edges, a few cracked and patched, dirt in the joints.
3. Granite kerbs and setts in the gutter.
4. Road tarmac with aggregate (two Voronoi layers as Saltline's asphalt), patched trenches, worn white lines.
5. Render and pebbledash, stained under sills.
6. Welsh slate for roofs.
7. Painted timber for shop fronts, door cases and window frames, through the shared paint layer C5 already has (src/render/look.js lookPaint, src/render/grime.js).

Files you own: src/render/baker.js (new) and its recipes; the material table where the map town makes its surface materials (src/render/maptown.js, the materials part only); data rows for the recipes' numbers. Leave building shapes and street furniture to the other two parts.

Done: when the latest critique says the surfaces in o6-1990-02 and o6-1990-03 no longer read as flat or tiled and stand beside Saltline's surfaces for craft, or after your second slice.
