# SECTOR 7 — design notes

## What the game is
A small first-person shooter: **SECTOR 7, Pump Station — Containment Breach**.
You deploy into an abandoned underground pump station whose security drones have
turned hostile. One tiny level, four connected spaces:

- **Airlock** (start room, 6 x 6.5 m): concrete, warm ceiling lamp, lockers, the blast door you came through.
- **Corridor** (3.4 x 4.5 m): metal panels, ceiling pipes, a tired fluorescent tube, a red emergency lamp over the portal.
- **Main hall** ("the bay", 24 x 21 m, 7 m high): concrete pillars with hazard-striped feet, crates, barrels, a big central pump/turbine with a cyan light ring, overhead crane beam, hanging high-bay lamps (one failing), red wall beacons, two skylights letting in cold blue moonlight with volumetric shafts.
- **Control room** (6.5 x 6.5 m, attached to the hall's east wall, door + window): consoles with glowing monitors, server rack, and the green-framed extraction lift on its north wall.

Goal: destroy all 14 hostile drones (12 in the hall, 2 waiting in the control room as an ambush; objective text counts them live), then reach the extraction lift in the control room. Death or victory shows an overlay with stats and a redeploy / play again click.

Controls: WASD move, mouse look (pointer lock), Shift sprint, Space jump, LMB fire, RMB (or Q) aim down sights, R reload, F toggle weapon torch, Esc pause, click to deploy/resume.

## Gameplay systems
- **Player** (`player.js`): AABB collision (axis-separated move, step-up 0.38 m, gravity, jump), sprint, ADS FOV, view bob, landing dip, health 100 with regen after 4 s without damage (13 hp/s), hurt flash, footstep callback.
- **Weapon** (`weapon.js`): "Pulse Carbine" rifle built from boxes/cylinders in gun space with dedicated procedural maps: `gunmetal` (dark brushed steel, high metalness, wear), `polymer` (matte stippled), `fabric` (woven glove cloth). Parts: upper/lower receiver, flared mag well, ejection port + bolt carrier accent, charging handle, pins, side insets, octagonal polymer handguard with metal rings and vent slots, slim top rail with fine teeth, barrel + gas block + slotted muzzle brake, buffer tube + polymer stock + rubber butt pad, raked pistol grip, trigger group, angled foregrip, holographic sight (hood + glowing reticle dot), folded iron sights, left-side weapon torch with glowing lens, ammo indicator strips, curved two-part magazine (base plate, separate so it drops during reload), gloved hands (grip wrap, curled fingers, trigger finger, palm/fingers/thumb under handguard, angled forearm tubes that leave the frame). Procedural view model transform: hip/ADS lerp, look sway lag, movement bob, idle breathing, spring recoil kick, reload dip animation. Firing: 10.5 rounds/s, 30-round mag, hitscan with spread (heat + movement + ADS), ray vs AABB colliders + ray vs enemy spheres, damage 24, tracer, muzzle glow/sparks + transient light, wall decals + sparks + smoke, enemy hit sparks, hit marker, ejected brass casings. Reserve 150 (max 240). A short-range soft fill light follows the camera so the gun reads in dark corners.
- **Enemies** (`enemies.js`): hovering security drones (sphere hull, brow armour, dark eye socket with glowing red lens, side pods with thruster glow discs and gun barrels, antenna). States: idle (slow wandering orbit around the home point, gently pulled back home; tracks the player with its eye), chase (keeps 5.5-11 m range, strafes, avoids walls/pillars, separates from other drones, faces player), charge (0.42 s telegraph), fires glowing projectile (17 m/s, 5 dmg, 2.2-3.4 s cooldown, spread ±0.085 rad). 60 hp, 3 hits. Two extra spawns sit in the control room (15.3, -9.3) and (14.4, -13.1) as an ambush; the window glass is a solid collider so they only wake through the doorway or when the player is hit. One **heavy warden** variant (spawn index 7, scale 1.38, amber eye, 160 hp, slower 2.3 m/s, 0.55 s charge, 3-round bursts). Death explosion (glow, sparks, debris, smoke, fire ring, light, sound). Alert on gunfire within 15 m (`alertNear`); idle drones also wake when they see the player within 20 m. `freeSpawn()` nudges any spawn that would overlap geometry.
- **Pickups** (`pickups.js`): 4 collectibles (2 ammo boxes +60 reserve, 2 medkits +40 health; medkits are not consumed at full health). Procedural models (white case + glowing red cross; olive ammo can with cyan strips), bob and spin, proximity pickup (1.2 m), HUD toast (`#toast`), audio cue; reset on redeploy.
- **Effects** (`effects.js`): CPU particle system rebuilt into dynamic geometry each frame: sparks (camera-facing stretched quads, gravity, bounce on floor), glows, smoke (alpha, grows), dust motes drifting inside the skylight shafts (cool additive billboards with twinkle, spawned continuously by `ambientDust`), brass shell casings ejected to the right with gravity and floor bounce, debris chunks in explosions, a continuous steam jet leaking beside the pump plinth (alpha steam billboards), rain streaks falling through the two broken skylights into the light shafts (`ambientRain`, additive 'rain' ribbons that die at the floor with a small splash bloom), tracers, decal ring buffer (70 bullet holes, procedural 'hole' texture), transient lights. Per-particle fade is carried by the vertex AO channel (`aoAffectsAlpha` materials).
- **Signage & details**: 5x7 pixel stencil font drawn in code (`FONT5` in textures.js) makes wall sign plates (PUMP BAY 7 / SECTOR 7, DANGER HIGH PRESSURE, AIRLOCK A, EXTRACTION, CONTROL ROOM), with wear noise; hall/airlock/control room wainscot and wall linings sit on the true inner wall faces (walls are +-0.15 m around their nominal lines).
- **Audio** (`audio.js`): fully procedural WebAudio: master -> low-pass muffle filter -> compressor, convolution reverb from generated impulse, ambience bed (filtered noise, 49/98/147 Hz room hums, 6.2 kHz whine, random metallic creaks and water drips), drone hum rising when drones are alerted, spatially attenuated/panned sfx: gunshot (noise + thump layers), dry fire, reload start/end, hit marker/kill chime, drone charge whine, drone shot, explosion, footstep, player hurt, pickup cues, breach klaxon (three descending two-tone wails), delayed thunder rumble, low-health heartbeat (below 35 hp, with slight desaturation and a low-pass muffle on the whole mix), UI click, extraction chime, win/lose stinger.
- **HUD** (`index.html` + `main.js`): crosshair with dynamic spread, hit marker, vitals bar/number, ammo, objective line, pickup toast, kill toast (DRONE DESTROYED / WARDEN DESTROYED), warden boss bar (`#bossbar`, visible while the heavy is awake or damaged), and a red ring-arc around the crosshair that rotates toward the attacker when hurt (`player.hurtDir`, `hurtFlash`).
- **Cinematic beats**: first entry behind the corridor mouth (player z < -1.3) fires a one-per-run breach beat: toast CONTAINMENT BREACH — HOSTILES ACTIVE and the procedural klaxon. Lightning strikes randomly every 11-26 s: a double-pulse cool flash (`state.flashT` 0.55 s curve) drives a point light at (0, 7.4, -11) and a lift of renderer ambientSky/ambientGround, with delayed procedural thunder (`audio.thunder`).
- **Game flow** (`main.js`): states menu -> playing -> paused (pointer lock lost) / dead (after 1.1 s) / victory-pending (1.8 s cinematic pause) -> victory; overlay HTML regenerated per state; resetRun() restores player, weapon, enemies, effects, pickups, run timer. The title screen slowly pans the camera around the airlock (`state.time`, only when not forceActive). The main loop is split into `simulate(dt)` (all logic, no rendering) and `frame()` (input snapshot is inside simulate, then builds dynamic geometry and renders); `window.__game.simulate(dt)` lets headless tests step the game synchronously without waiting for slow software frames. Painted hazard strips on the floor (doorway threshold, lift approach, corridor mouth, shutter, thin boxes at y 0.008).

## Tech stack
- **Vanilla JavaScript ES modules**, bundled by **esbuild** into one inline `<script>` in `lane/game/game.html`. No runtime dependencies, no network, no external assets.
- **Raw WebGL2** renderer, written from scratch (no three.js). Everything procedural: textures (2D noise + height-derived normal/AO maps), geometry, audio.

## Build and test
```
cd lane/game
npm install            # esbuild only (devDependency, node_modules not committed)
node build.mjs         # writes lane/game/game.html (prints size; currently ~119 KB)
node build.mjs --dev   # unminified for debugging

# Screenshots (headless Chromium via Playwright, software WebGL; 1280x720):
cd lane
NODE_PATH=/opt/node-tools/node_modules node tools/shot.mjs '{"..."}'   # or pass a JSON file path as argv[2], optional name filter argv[3]
# Each shot: {"name","pos":[x,y,z feet],"yaw":rad,"pitch":rad,"frames":n,"pre":"JS with g=__game","eval":"page JS (use window.__game)"}
NODE_PATH=/opt/node-tools/node_modules node tools/test.mjs   # player controller logic smoke test
```
`window.__game` is the debug API: renderer, level, player, state, effects, weapon, enemies, audio, gameState, setPose(pos,yaw,pitch), fps, ready.
`state.forceActive = true` makes the loop treat input as active for screenshots without pointer lock.

## Files (lane/game/src)
- `math.js` — vec3/mat4 helpers, seeded RNG, tileable value noise/fbm.
- `gl.js` — program compile with uniform cache (Proxy warns once on missing uniforms), textures, static/dynamic meshes, framebuffers, shadow target.
- `shaders.js` — GLSL: forward PBR scene shader (Cook-Torrance GGX, up to 24 point/spot lights, 1 shadowed spot with 3x3 PCF, hemisphere ambient + cheap env specular, exponential fog, emissive, per-vertex AO, `aoAffectsAlpha` for particles, `uSkipMainLight` for view-model/noShadow materials), depth pass, bright/blur/composite post chain (ACES, 4-level bloom, vignette, grain, chromatic aberration, damage vignette, desaturate), SSAO pass (`ssaoFS`: half-res, depth reconstruction through uInvProj, normals from depth derivatives, 12-tap golden-angle spiral rotated per pixel, range check, 2-pass blur via blurFS, multiplied in the composite with `uAOStrength`; `renderer.ssaoEnabled` toggles it, parameters ssaoStrength 0.8 / radius 0.55 / bias 0.05 / intensity 1.15), additive light-shaft shader.
- `textures.js` — procedural material maps: concrete wall, concrete floor, painted metal panel (tinted variants), diamond floor plate, hazard stripes, pipe, rust, neutral grunge, lamp diffuser, bullet hole decal. Each returns albedo/normal/ORM ImageData (512 or 256 px, hole 64 px).
- `materials.js` — material table: bucket name -> map set, tint, rough/metal multipliers, emissive, opacity, blend mode ('alpha' / 'add'), flags (noCull, noShadow, aoAffectsAlpha, decal).
- `geometry.js` — `MeshBuilder` (quad, tri, box, cylinder, disc, sphere, transform, clone, append) and `WorldBuilder`. Same 13-float vertex layout as level.js: pos3 normal3 tangent4 uv2 ao1.
- `level.js` — the whole level: walls with openings, slabs with holes, door frames, props, lights (flicker type per light), shafts, colliders (AABBs), spawns, extraction zone.
- `renderer.js` — shadow pass, forward scene pass (static + dynamic geometry pools, shafts additive, alpha then additive transparent passes), bloom downsample/blur chain, composite; light flicker model; dynamic lights via `opts.lights` (shadowed light = first with `shadow: true`); `LIGHT_SCALE = 8`.
- `player.js`, `weapon.js`, `effects.js`, `enemies.js`, `pickups.js`, `audio.js`, `main.js`, `index.html` as described above.
- `main.js` caps the internal render resolution at 1920 x 1080 worth of pixels (DPR clamped to 1.25) so the 24-light forward pass stays cheap on 1440p/4K displays.

## Renderer conventions
- Column-major mat4; yaw 0 faces -Z, forward = (-sin(yaw)cos(pitch), sin(pitch), -cos(yaw)cos(pitch)).
- Dynamic geometry is world space (weapon geometry is built in gun space and transformed by `cameraWorldMatrix(camera) * gunMatrix`).
- Camera-attached torch (`main.js`): spot light with `shadow: true`, cone [0.74, 0.92], intensity 3.6, range 26; materials with `noShadow` (gun, particles, decals) skip its direct light via `uSkipMainLight` so the view model is not blown out.
- Light colours in level.js are multiplied by intensity and global `LIGHT_SCALE = 8`.
- Flicker types: 0 steady, 1 tired fluorescent, 2 red beacon pulse, 3 breathing sodium, 4 failing lamp.

## Open items for the next slices
1. More gameplay depth: drone patrol paths when idle, a second encounter beat (e.g. drones in the control room / a closing ambush), or a securable door between hall and control room. Keep scope tiny.
2. Visual polish: SSAO or contact shadows, dust/rain outside the skylights, animated lamp swing, better gloved-hand shapes (fingers rather than blocks), door details on the blast door and lift, floor decals (oil trails, hazard arrows) via the sign texture system.
3. HUD polish: sprint/ADS hints, kill feed or enemy health bar for the warden; weapon view model sway tuning.
4. Audio check by ear on real hardware; tweak levels; add distance filtering for the warden.
5. Performance: confirm on a real GPU; if needed add a quality toggle (shadow map 1024 vs 2048, bloom levels, DPR cap).
6. Tests live in `lane/tools/`: `test.mjs` (controller), `combat_test.mjs`, `flow_test.mjs`, `pickup_test.mjs`, `playthrough_test.mjs` (aim-bot end-to-end), `shot.mjs`. Run all after gameplay changes.

## Lessons learned
- Software WebGL in this sandbox works with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`. Playwright resolves through `NODE_PATH=/opt/node-tools/node_modules` only via `createRequire` (ESM `import` ignores NODE_PATH).
- Procedural normal maps need restraint (mid-frequency height, normal strength ~2-2.5 concrete, much less for painted metal/crates). Avoid high-octave "pebbled" noise.
- Coplanar boxes z-fight; offset trim ~1 cm.
- GLSL uniform type mismatches / missing uniforms silently break rendering; the uniform Proxy logs missing names once. `gl.uniformMatrix4fv` with `undefined` throws ("cannot be converted to a sequence").
- Dynamic geometry for blend materials must be uploaded before the transparent pass (upload all `dynBuilders` once per frame at the start of `render`).
- `gl.uniform1f` on a vec3 uniform raises GL_INVALID_OPERATION each call.
- SSAO in a left-handed-looking negative-z view space: geometry farther from the camera has a more negative z, so a sample is occluded when the surface behind the sample point has smaller z (`sp.z - samplePos.z >= bias`). Getting that sign wrong darkens flat surfaces uniformly. Keep intensity ~1.1-1.3, bias >= 0.05 and radius ~0.55 m to avoid halo streaks.
- Light intensities need `LIGHT_SCALE ~8`; emissive 2-4 reads as glow, lamps ~9-10, indicators ~1.3-2.2. A camera-mounted spot light at 11 blew out nearby walls; 3.6 is right.
- Headless Chromium grants pointer lock on synthetic overlay mousedown, so the real click flow can be tested.
- The main loop clamps dt to 0.05 s, so in slow software rendering (and with another worker sharing the CPU) rAF-driven bot tests crawl. `window.__game.simulate(dt)` steps the whole game logic without rendering, so `playthrough_test.mjs` now runs a 23 s play-through in ~2 s wall-clock and is deterministic; rendering is still covered by `shot.mjs` and the flow test.
- Playthrough test value: the aim-bot play-through caught two drone spawns that overlapped crates (drones stuck forever, objective unfinishable without hunting them) and exposed that `alertNear` at 26 m woke the whole hall at once. Spawns now nudged via `Enemies.freeSpawn()`.
- Gun readability: metalness 1.0 with dark albedo looks black in dim rooms; half-metalness + a short-range camera fill light placed on the gun's visible (left) side fixes it. Glass panes on a holographic sight blow out white under strong nearby lights; leave the sight open.
- Sign textures built from ImageData are vertically flipped relative to quad UVs (image row 0 is v=0 = quad bottom), so flip rows when generating text.
- `glUniform1f` on vec3 uniform logs GL_INVALID_OPERATION per draw; `uEmissive` must be float in the shader.
- Worktree is recreated between slices: `lane/game/node_modules` is gone after resume, run `npm install` again before `node build.mjs`.

## Final state

The job is finished: `lane/game/game.html` (135.7 KB, single self-contained file) opens in Chrome and plays from title menu to victory overlay, all assets are generated in code, and all six test scripts pass. Further ideas are optional polish only (see open items).

## Status log
- **Slice 1**: build pipeline, WebGL2 PBR renderer with shadows/bloom/tonemap/shafts, procedural texture library, full level geometry + colliders + lights, player controller verified with `tools/test.mjs`, first screenshot set.
- **Slice 1 (continued)**: wall signage with a hand-coded 5x7 stencil font, wainscot/lining alignment fix on inner wall faces, dust motes in the skylight shafts, extraction sign moved to the east wall, shell casings and explosion debris, gloved hands on the rifle. Final frames regenerated (10).
- **Slice 4**: SSAO post pass (fixed occlusion sign: view-space z is negative in front of the camera, so occlusion is `sp.z - samplePos.z >= bias`), breach toast + klaxon beat, lightning + thunder (ambient lift and flash light), playthrough bot now strafes, falls back to medkits and resupplies at ammo boxes (6 consecutive wins, 871-888 ticks, 14/14 kills, 90-100 hp), real DOM input test `input_test.mjs` (click deploy, pointer lock, W walk, mouse fire, R reload, F torch, Space jump, Esc pause, click resume), 17 fresh frames (added 17_lightning_flash); hanging high-bay lamps sway their light source gently (`swing: true` lights offset in renderer) and the warden's charge glow uses the amber lens material.
- **Slice 3**: control-room ambush pair (14 drones total), idle drones orbit their home point, solid glass collider, rain through the skylights, warden health bar, kill toast, painted floor hazard strips, living title-screen camera pan, key hints (F torch, Esc pause), `simulate(dt)` refactor + synchronous `playthrough_test.mjs` (victory, 14/14 kills, 125 shots / 46 hits, 77 hp), 16 fresh frames (added 14_control_room_ambush, 15_title_menu, 16_rain_splash_pickup).
- **Slice 2**: weapon art pass (gunmetal/polymer/fabric maps, rebuilt rifle geometry, fill light), crate material upgrade (panelled metal tints), pickups (ammo + medkit) with HUD toast and audio, heavy warden drone, health regen, softer drone fire (5 dmg, 2.2-3.4 s, wider spread), gunfire alert radius 26 -> 15 m, fixed two drone spawns that overlapped crates (+ `freeSpawn` nudge), steam leak, low-health audio muffle, render resolution cap, directional damage arc, new tests `pickup_test.mjs` and `playthrough_test.mjs` (aim-bot wins end-to-end), 13 fresh frames.
- **Slice 1 (part 2)**: weapon view model + firing/effects/decals, drone enemies with AI and projectiles, player health + HUD (crosshair, hit marker, vitals, objective, ammo), procedural audio engine wired to all events, game flow (menu/pause/death/victory/restart), camera torch with shadow map. Verified with `tools/test.mjs`, combat script (drone killed in 3 hits, reload 5 -> 30, player survives 8 s standing still at 28 hp after tuning) and flow script (menu -> playing with audio running -> victory overlay -> restart -> death overlay).
