# SECTOR 7 — design notes

## What the game is
A small first-person shooter: **SECTOR 7, Pump Station — Containment Breach**.
You deploy into an abandoned underground pump station whose security drones have
turned hostile. One tiny level, four connected spaces:

- **Airlock** (start room, 6 x 6.5 m): concrete, warm ceiling lamp, lockers, the blast door you came through.
- **Corridor** (3.4 x 4.5 m): metal panels, ceiling pipes, a tired fluorescent tube, a red emergency lamp over the portal.
- **Main hall** ("the bay", 24 x 21 m, 7 m high): concrete pillars with hazard-striped feet, crates, barrels, a big central pump/turbine with a cyan light ring, overhead crane beam, hanging high-bay lamps (one failing), red wall beacons, two skylights letting in cold blue moonlight with volumetric shafts.
- **Control room** (6.5 x 6.5 m, attached to the hall's east wall, door + window): consoles with glowing monitors, server rack, and the green-framed extraction lift on its north wall.

Goal (planned, see "not yet built"): clear the hostile drones, then reach the extraction lift.

Controls: WASD move, mouse look (pointer lock), Shift sprint, Space jump, LMB fire, RMB aim down sights, R reload, Esc pause.

## Tech stack
- **Vanilla JavaScript ES modules**, bundled by **esbuild** into one inline `<script>` in `lane/game/game.html`. No runtime dependencies, no network, no external assets.
- **Raw WebGL2** renderer, written from scratch (no three.js).
- Everything procedural: textures (2D noise + height-derived normal/AO maps), geometry (box/cylinder/quad builders), audio (planned WebAudio synthesis).

## Build and test
```
cd lane/game
npm install            # esbuild only (devDependency, node_modules not committed)
node build.mjs         # writes lane/game/game.html (print size)
node build.mjs --dev   # unminified for debugging

# Screenshots (headless Chromium via Playwright, software WebGL; 1280x720):
cd lane
NODE_PATH=/opt/node-tools/node_modules node tools/shot.mjs '[{"name":"hall","pos":[0,0,-2],"yaw":0,"pitch":0.05,"frames":3}]'
# pos = player feet position (metres), yaw/pitch in radians; yaw 0 looks along -Z.
NODE_PATH=/opt/node-tools/node_modules node tools/test.mjs   # player controller logic smoke test
```
`window.__game` is the debug API (renderer, level, player, state, setPose(pos,yaw,pitch)).

## Files (lane/game/src)
- `math.js` — vec3/mat4 helpers, seeded RNG (mulberry32), tileable value noise/fbm.
- `gl.js` — program compile with uniform cache (+ Proxy warning for missing uniforms), texture, mesh (static + dynamic), framebuffers, shadow target.
- `shaders.js` — GLSL: forward PBR scene shader (Cook-Torrance GGX, up to 24 point/spot lights, 1 shadowed spot with 3x3 PCF, hemisphere ambient + cheap env specular, exponential fog, emissive), depth pass, bright/blur/composite post chain (ACES, bloom, vignette, grain, chromatic aberration, damage vignette), additive light-shaft shader.
- `textures.js` — procedural material maps: concrete wall, concrete floor, painted metal panel (tinted variants), diamond floor plate, hazard stripes, pipe, rust, neutral grunge, lamp diffuser. Each returns albedo/normal/ORM ImageData (512 or 256 px), height-derived normals and AO.
- `materials.js` — material table: bucket name -> map set, tint, rough/metal multipliers, emissive, opacity/blend.
- `geometry.js` — `MeshBuilder` / `WorldBuilder` (not used by level.js yet; level.js has its own compact builder clones; both use the 13-float vertex layout: pos3 normal3 tangent4 uv2 ao1).
- `level.js` — the whole level: walls with openings, slabs with holes, door frames, props, lights (with flicker type), shafts, colliders (AABBs), spawns, extraction zone.
- `renderer.js` — draws shadow map, forward scene, shafts, glass, bloom + composite; light flicker model; dynamic geometry pool (`beginDynamic` / `addDynamic` / `uploadDyn`).
- `player.js` — FPS controller: AABB collision with axis-separated move, step-up (0.38 m), gravity, jump, sprint, ADS FOV, view bob, landing dip, footstep callback.
- `main.js` — boot, input, pointer lock, main loop, `window.__game`.
- `src/index.html` — page template with menu overlay + loading screen; build inlines JS into it.

## Renderer conventions
- Column-major mat4; camera yaw 0 faces -Z, forward = (-sin(yaw)cos(pitch), sin(pitch), -cos(yaw)cos(pitch)).
- Light colours in level.js are multiplied by intensity and a global `LIGHT_SCALE = 8` in renderer.js.
- Flicker types: 0 steady, 1 tired fluorescent, 2 red beacon pulse, 3 breathing sodium, 4 failing lamp.
- Shadow: first light with `shadow: true` gets the 1024² spot shadow map.
- Static meshes are drawn with identity model matrix (geometry is world space). Dynamic objects will be built into world space each frame and submitted via `renderer.addDynamic(matName, meshBuilder)`.

## Open items for the next slices
1. Weapon: procedural rifle view model (built from boxes/cylinders in camera space), sway/bob/recoil/ADS/reload animation, hitscan with spread, muzzle flash + dynamic light, tracers, impact sparks/smoke, bullet-hole decals, shell casings. Audio: gunshot etc.
2. Enemies: hovering combat drones (sphere/hex shell, glowing eye, thruster glow), AI states (idle patrol, alert, chase, strafe, fire), hitscan/projectile shots at player, hit flash, death explosion + debris. Spawns already listed in `level.botSpawns`.
3. Flashlight: spot light attached to camera with `shadow: true`, cone ~0.86/0.95, adds to `opts.lights`.
4. Game flow: HUD (crosshair, health, ammo, hit marker, objective, damage vignette), menu/pause/death/victory, waves or all-at-once, extraction zone check.
5. Audio: WebAudio procedural everything (ambience drones, reverb impulse, gunshots, footsteps, drone hum, UI).
6. Polish: SSAO maybe, wet floor reflection improvements, screen shake, particle systems (dust motes in shafts), performance toggles.

## Lessons learned so far
- Software WebGL in this sandbox works with flags `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Playwright resolves through `NODE_PATH=/opt/node-tools/node_modules` only via `createRequire` (ESM `import` ignores NODE_PATH).
- Procedural normal maps need restraint: high-octave noise in height with strong normal strength gives a cratered/pebbled look. Keep height influenced by mid-frequency noise (2-3 octaves), normal strength ~2-2.5 for concrete, and much less for smooth painted metal / crates.
- Coplanar boxes z-fight (crate trim on top of crate); offset trim by ~1 cm.
- `gl.uniform1f` on a vec3 uniform and missing uniforms silently break rendering: the uniform Proxy in `gl.js` logs missing names.
- Light intensities need `LIGHT_SCALE ~8` because physical 1/(d²) falloff plus albedo/π makes "1.0" lights nearly invisible.
- Emissive values above ~2-4 blow out to white under ACES; lamps ~9-10, indicators ~1.3-2.2.
- OpenGL row: the level builds in about 0.4 s; texture generation is most of the ~2.4 s load.

## Status log
- **Slice 1**: build pipeline, WebGL2 PBR renderer with shadows/bloom/tonemap/shafts, procedural texture library, full level geometry + colliders + lights, player controller verified with `tools/test.mjs`, first screenshot set in `lane/frames/`. No weapon, enemies, audio or game flow yet — the page currently shows the level and lets you walk around.
