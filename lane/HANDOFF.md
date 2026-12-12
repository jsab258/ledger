status: done

What I did: slice 2 answered the surface faults the critique named, worst first. Brick now has pale lime pointing
in all three sets (the mortar was as dark as the brick, which is why it read as a tile), wider per-brick colour
spread (face variation 0.12 to 0.22) and wider palettes; the soot and wash noise was broadened from fine streaks
to masses across several bricks, so the red gable in o6-1990-02 no longer shows the stretched diagonal streaks
the critique named. Flags gained per-flag tone variation, a pale worn arris at the joint and a darker, wider
palette. Slate gained per-slate variation and a darkened lap line at the top of every course. Asphalt gained a
darker bitumen matrix, lighter aggregate at a stronger mix and deeper staining. The baked occlusion folded into
the albedo rose from 0.7 to 0.85, and the brick, flag and slate normal strengths rose a little. The lighting and
wetness faults (items 1 and 2 of the critique) are not surface recipes: they belong to the light and ground parts.

What is next: a fresh reviewer on these frames. If brick still wants more, the next step is a Flemish bond and a
second bond option per set; if the gable still reads oddly, check its uv against a wall's by drawing a metre
grid over the bake. Render and pebbledash bakes remain ready and unused, for L04b's fronts. Road markings and any
drain or manhole geometry stay with L04c; the asphalt carries only the paint ghost.

Files that matter: src/render/baker.js (the recipes); src/render/maptown.js (BRICKS palettes and mortars, the
material table); data/look.json (five rows updated: face variation, AO share, brick, flag, slate normal
strengths); lane/NOTES.md; lane/frames/ (four pictures retaken at C5's stands).

Checks and results:
- Build: node build.mjs --out /tmp/dist2 --ready-start /home/claude/ready-start, clean, 8,020 KB.
- Four frames retaken with lane/checks/shot.mjs at stands 0, 1, 2 and 4, no page errors, saved as
  o6-1990-01, o6-1990-02, o6-1990-03 and street-to-shop-1990-03 in lane/frames/ (JPEG 1600 px, under 200 KB).
- O6 and A1 were not rerun this slice for the clock. Slice 1's O6 machine screens passed on both seeds; the code
  changed only shader constants and palettes, no new patterns of load or chance.

Taken from Saltline: nothing new this slice; slice 1's list in NOTES.md still stands, and the same recipes were
tuned, not replaced.
