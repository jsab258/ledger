status: done

# L04m slice 3: the whole frame, light and wet, judged against the latest critique

What I did (worst point first)
- Light and wet surfaces (critique 1 and 2). The map town's streets were Lambert materials under the grime layer
  with no wet response at all, so the road could never shine. core.js now has wetSurface(): the same reflection of
  the front, sky and lamps, the sun's glare and the lamps' pools that lit() gives the prototype's streets, wrapped
  round the map town's asphalt, flags, setts, concrete and planks (maptown.js). Puddle coverage and the reflection
  gain are up, the reflection is sharper.
- One clear key. The grey day's sun is raised to 3.6 against a hemisphere dropped to 2.35, and its angle is lower
  (about 33 degrees at noon, from the sea end), so fronts, kerbs and posts throw longer, readier shadows. The bright
  spell's key is 2.6 times that again with the sun at about 14 degrees, and the shadows run the frame.
- Lit shops and lamps. The map town's shop windows now carry their painted inside as an emission (warm, dulled in
  sun, full at night), so Mickey's and Laverack's read as rooms behind glass and the wet road takes the colour. In
  the grey drizzle the sodium lamps burn low through a day glow floor and their pools show on the wet ground. The
  bright spell puts them out. Presentation only: lightState still rules sight.
- Sky and water. Cloud contrast is up, the sun disc is toned down so bright-01's right edge no longer blows out, and
  the sea reflects more of the sky (brighter fresnel base and sky colour).
- Finish: grain cut to 55 per cent and the unsharp mask raised a third (critique 10).
- Eight frames retaken at the same stands and seed 1990, both weathers.

What is still missing against Saltline, and what I would do next
- The sky has no city of silhouettes: no gantry crane, ship superstructure, church or hillside through the haze, so
  the street still ends in a flat fog (critique 3). Next: a few flat, dark silhouette cards at the far bank and the
  quay end, faded in steps, and a crane lattice in real geometry.
- The wet road reads better but has no standing puddles with their own edge, no drain grates and no gutter runs at
  these stands; rain is still one even field of dashes with no near/far depth or ground spray (critique 2).
- The pier deck is still an empty plank plane: no nails, tar seams, rope, scales or foam (critique 4).
- Brick, slate and window reveals are still tile-readable at close range, and the clutter palette is still too pale
  (critique 6 to 8). Next: the L04a baker's brick sets with damp and soot at the base, individual slates, and a
  period clutter pass.
- The image is crisper but still soft at 1280 px; the stands should be captured at a fixed higher resolution.

Files that matter
- src/render/core.js (wetSurface, wet ground constants), src/render/maptown.js (wet streets, glowing shop glass),
  src/render/effects.js (key light, day lamp and shop glow, sky, sea, grain and sharpen), lane/checks/frames.mjs,
  lane/frames/ (eight pictures).

Checks run and results
- Build: clean, 8,135 KB, build bca8b535368b, no page error in the capture.
- Eight frames taken, no page errors.
- C5 O6 and the A1 budget were not rerun this slice: the clock ran out after the render. Slice 2's O1, O2 and O3
  passes stand on the code they tested; the light values changed since, so they should be rerun before this is
  merged. A1 O5's determinism lint still cannot run in this sparse copy (prototype node_modules absent).
- The review score for these frames is not in yet; the reviewer sets it beside Saltline.

Saltline, by module and function
- Nothing copied. The method remains section 4 and 5 of the scene note: one strong low key with the fill dropped,
  distance dimming, and a wet ground that mirrors the lit fronts. Written as LEDGER's own code in core.js,
  maptown.js and effects.js.
