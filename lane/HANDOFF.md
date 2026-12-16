status: continue

## What I did (slice 1)
- Built the whole foundation of "SECTOR 7 — Pump Station": vanilla JS + WebGL2 renderer (forward PBR, 24 lights, spot shadow map, 4-level bloom, ACES, vignette/grain/chroma, additive light shafts, glass), esbuild single-file build -> `lane/game/game.html` (66.9 KB).
- Procedural texture library (concrete wall/floor, painted metal panels, diamond plate, hazard, pipe, rust, grunge, lamp), height-derived normals and AO.
- Full level: airlock, corridor, 24 x 21 x 7 m main hall (pillars, crates, barrels, central pump with cyan ring, crane beam, skylights + shafts, hanging lamps, red beacons), control room (consoles, server rack, extraction lift on its north wall). All colliders, spawn points, extraction zone, 12 drone spawn points and ~25 lights defined in `src/level.js`.
- Player controller verified by scripted test (movement, collision, step-up, jump, sprint).
- No weapon, enemies, audio, HUD or game flow yet: the page runs the level and lets you walk around it with pointer lock (click to deploy).

## What is next (slice 2)
1. Weapon view model + shooting: procedural rifle, recoil/ADS/reload, hitscan, muzzle flash light, tracers, sparks, decals, shell casings (plan items in lane/TASKS.md).
2. Enemies: hovering combat drones from `level.botSpawns`, AI, damage, death explosions.
3. Player flashlight with shadow map (renderer already supports any light flagged `shadow: true`).
4. HUD + game flow (objectives, win/lose, extraction), then WebAudio sound.

## Files that matter
- `lane/game/src/` — `main.js` (loop, input, `window.__game`), `renderer.js`, `shaders.js`, `level.js`, `textures.js`, `materials.js`, `geometry.js`, `gl.js`, `math.js`, `player.js`, `index.html`.
- `lane/game/build.mjs` -> `lane/game/game.html`. `node_modules` (esbuild) is installed but not committed (gitignored).
- `lane/tools/shot.mjs` (JSON list of poses -> JPEG in `lane/frames/`), `lane/tools/test.mjs` (controller smoke test).
- `lane/NOTES.md` — design doc, conventions, lessons learned.
- `lane/frames/` — 8 fresh views: 01_deploy_airlock, 02_corridor_portal, 03_hall_entry, 04_bay_west, 05_skylight_machine, 06_control_room, 07_bay_from_north_east, 08_bay_east (99-143 KB each).

## Checks run and results
- `node build.mjs` in lane/game: built game.html 66.9 KB (limit 3 MB). OK.
- `tools/test.mjs` (headless Chromium, SwiftShader): all controller assertions pass (walk 8.2 -> -5.35 in 3 s, blocked at machine plinth z -12.16, not inside any collider, strafe blocked by pillar, jump peaks and lands, crate blocks at z -2.96, wall stops at x 2.51). OK.
- `tools/shot.mjs`: 8 frames captured at 1280x720; only console note is the benign "missing uniform uTime" (unused in scene shader, returns null via uniform Proxy).
- Environment note: run tools with `NODE_PATH=/opt/node-tools/node_modules node tools/shot.mjs ...` (tools use `createRequire`); Chromium flags for SwiftShader are inside the tools.
