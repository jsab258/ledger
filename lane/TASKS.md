# SF1 tasks

Brief: a tiny-level first-person shooter, one self-contained `lane/game/game.html`
(under 3 MB), everything made from scratch, photorealistic-leaning look aimed at
1920 x 1080 on a Radeon RX 6700 class card in Chrome.

## Slice 1 (11:35 to 12:18)
1. [ ] Write TASKS.md and NOTES.md skeleton (design pillar, level layout, tech stack). Check: files exist.
2. [ ] Set up build: `lane/game/package.json`, esbuild, build script that inlines JS/CSS into `lane/game/game.html`. Check: build runs, page opens in headless Chromium with no console errors.
3. [ ] Screenshot harness: `lane/tools/shot.mjs` using Playwright + installed Chromium, 1280x720, route-less file:// load, saves JPEG to lane/frames. Check: produces a JPEG.
4. [ ] WebGL2 core: context, HDR framebuffer, resize, camera, input, game loop. Check: clear colour renders.
5. [ ] Renderer v1: forward PBR (Cook-Torrance), point/spot lights, normal/roughness/metal maps, fog, ACES tonemap + bloom post chain. Check: test scene renders with visible shading.
6. [ ] Procedural texture library: concrete, painted metal panels, floor panels, hazard stripes, grime noise (albedo + normal + roughness). Check: in-game screenshot shows materials.
7. [ ] Level geometry builder: brush system (box rooms, bevels, pillars, crates, pipes, light fixtures), UV world scaling, tangents. Check: level renders from a camera.
8. [ ] Level layout: small industrial bay ("SECTOR 7 maintenance bay") with entry alcove, corridor, main hall, side room. Check: walk-through screenshot.
9. [ ] Player controller: pointer lock, WASD, jump, sprint, capsule vs AABB collision, step-up. Check: scripted move changes position, no wall clipping.
10. [ ] Commit, fresh frames, HANDOFF.md and NOTES.md. Check: `git log`, frames under 500 KB.

## Later slices (planned)
- Weapon view model (procedural rifle), ADS, recoil, reload, muzzle flash, projectile/hitscan, decals, tracers, shell casings.
- Enemies: hovering combat drones, AI states, projectile attack, hit feedback, death explosions.
- Dynamic lighting: flashlight shadow map, flickering fixtures, emissive strips, volumetric shafts, dust motes.
- Audio: WebAudio procedural ambience, gunshots with convolution reverb, footsteps, drone sounds, music drone.
- Game flow: menu, HUD, objectives, win/lose screens, pause.
- Polish: SSAO, reflections/wet floor, screen shake, damage flash, FOV kick, particles, performance settings.
