status: continue

## What I did (slice 3)
- Control room ambush: 2 more drones spawn inside the control room (14 total, objective text counts live); the window glass is now a solid collider so they only wake through the doorway or when shot at; idle drones slowly orbit their home point instead of twitching.
- Visuals: rain streaks falling through both broken skylights into the light shafts (additive ribbons, die on the floor with a small splash bloom), painted floor hazard strips (doorway threshold, lift approach, corridor mouth, shutter), living title-screen camera pan around the airlock, key hints line now lists F torch and Esc pause.
- HUD: warden boss health bar (`#bossbar`, shows while the heavy drone is awake or damaged) and kill toast (DRONE DESTROYED / WARDEN DESTROYED) on top of the existing damage arc, pickups toast, hit marker.
- Rain splash blooms at the shaft floor when drops land (capped particle count).
- Refactor: main loop split into `simulate(dt)` (all game logic) and `frame()` (build + render); exposed as `window.__game.simulate(dt)`. `tools/playthrough_test.mjs` rewritten to drive the sim synchronously: aim-bot deploys via real click, clears 12 hall drones and 2 control room drones, walks the doorway route, reaches the lift: victory in 1.6-2.5 s real (22.8 s sim), 14/14 kills, 125 shots / 46 hits, 77 hp, victory overlay shown.
- 16 fresh frames in `lane/frames/` (01_deploy_airlock ... 14_control_room_ambush, 15_title_menu, 16_rain_splash_pickup; 76-149 KB).

## What is next (slice 4)
- Optional gameplay depth: control room drones wake only via doorway; consider a scripted "wave" beat or a shutter that opens.
- Visual polish: SSAO/contact shadows, softer floor stain decals, better hand shapes, lamp sway, more variety in crate stacking, rain splash puffs at the shaft floor.
- Audio: check balance by ear on real hardware; add warden-specific sound queues (already uses same charge/shot sounds, slightly higher gain).
- Keep tests green: `NODE_PATH=/opt/node-tools/node_modules node tools/<name>.mjs` for test, combat_test, pickup_test, flow_test, playthrough_test, shot.

## Files that matter
- `lane/game/src/`: `main.js`, `renderer.js`, `shaders.js`, `level.js`, `textures.js`, `materials.js`, `geometry.js`, `gl.js`, `math.js`, `player.js`, `weapon.js`, `effects.js`, `enemies.js`, `pickups.js`, `audio.js`, `index.html`.
- `lane/game/build.mjs` -> `lane/game/game.html` (130.4 KB). Run `npm install` in `lane/game` first after resume (node_modules is gitignored and not restored).
- `lane/tools/`: `shot.mjs`, `test.mjs`, `combat_test.mjs`, `flow_test.mjs`, `pickup_test.mjs`, `playthrough_test.mjs`.
- `lane/NOTES.md` (design doc, conventions, lessons), `lane/TASKS.md`, `lane/frames/` (16 views).

## Checks run and results
- `node build.mjs`: game.html 130.4 KB. OK.
- `tools/test.mjs`: controller assertions all pass (unchanged).
- `tools/combat_test.mjs`: drone killed in 3 hits, reload 5 -> 30, player at 55 hp after 8 s standing still. OK (needed a solo rerun; chained batch hit the 110 s bash timeout under shared CPU load).
- `tools/pickup_test.mjs`: ammo 150 -> 210, medkit 50 -> 90, full-health medkit not consumed, reset restores 4. OK.
- `tools/flow_test.mjs`: menu -> deploy (pointer lock, audio running) -> victory overlay -> restart -> death overlay. OK.
- `tools/playthrough_test.mjs` (sync simulate, ran 4x with varied real-time pre-wait): ok true every run, 683-839 ticks (22.8-28 s sim), 14/14 kills, 77-90 hp, victory overlay "EXTRACTION COMPLETE ... 14 / 14". A one-off run before the bot got a strafe-when-stuck fallback stalled at 13/14 behind the server rack; fixed in the bot.
- Spawn overlap check: no drone spawn overlaps geometry ([]).
- `tools/shot.mjs` / menu capture: 16 frames at 1280x720, 76-149 KB each; only console note is the benign "missing uniform uTime".
- Environment: run tools with `NODE_PATH=/opt/node-tools/node_modules node tools/<name>.mjs`.
