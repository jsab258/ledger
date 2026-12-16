# SF1 tasks

Brief: a tiny-level first-person shooter, one self-contained `lane/game/game.html`
(under 3 MB), everything made from scratch, photorealistic-leaning look aimed at
1920 x 1080 on a Radeon RX 6700 class card in Chrome.

## Slice 1 (11:35 to 12:18) — done
1. [x] Write TASKS.md and NOTES.md (design pillar, level layout, tech stack). Check: files exist. — done.
2. [x] Set up build: `lane/game/package.json`, esbuild, build script that inlines JS/CSS into `lane/game/game.html`. Check: `node build.mjs` gives 66.9 KB, page opens with no page errors. — done.
3. [x] Screenshot harness: `lane/tools/shot.mjs` (Playwright + Chromium, 1280x720, file:// load, JPEG to lane/frames). Check: wrote 8 JPEGs 99-143 KB. — done.
4. [x] WebGL2 core: context, HDR framebuffers, resize, camera, loop. Check: renders. — done.
5. [x] Renderer v1: forward PBR, 24 point/spot lights, spot shadow map (PCF 3x3), fog, ACES tonemap + 4-level bloom, vignette/grain/chromatic aberration, additive light shafts, alpha glass. Check: frames 01-08 show shading and bloom. — done.
6. [x] Procedural texture library: concrete wall/floor, painted metal panels, diamond plate, hazard stripes, pipe, rust, grunge, lamp diffuser (albedo + height-derived normal + ORM). Check: visible in frames; tuned down normal strength after first pass looked cratered. — done.
7. [x] Level geometry + colliders: airlock, corridor, main hall with pillars/beams/machine/crates/barrels/crane/skylights/lamps, control room with consoles/server rack/extraction lift. Check: frames show all rooms. — done.
8. [x] Player controller: WASD + sprint + jump + step-up + AABB collision, view bob, landing dip, head bob. Check: `tools/test.mjs` passed: walks airlock->corridor->hall (z 8.2 -> -5.35 in 3 s, -> -12.16 blocked by machine plinth), never inside a collider, strafe blocked at pillar, jump off ground then lands, crate blocks at z -2.96, airlock wall stops at x 2.51. — done.
9. [x] Commit, fresh frames (8 views), NOTES.md + HANDOFF.md. — done.

## Slice 2 plan (next)
11. [ ] Weapon module: procedural rifle assembled from boxes/cylinders in camera space, view-model sway + bob + recoil kick, ADS lerp, reload animation, muzzle flash quad + dynamic point light, hitscan raycast vs colliders and enemy hit spheres, tracers, impact sparks/smoke particles, bullet hole decals, shell casings. Check: screenshot with weapon visible, firing shows flash/tracer/decal; test ray hits wall.
12. [ ] Floating combat drone mesh + enemy manager: idle/alert/chase/strafe/attack states, shots at player, damage feedback, death explosion. Check: scripted test kills a drone; screenshot shows drones.
13. [ ] Player flashlight spotlight with shadow map; tighten shadow bias. Check: frame in dark corner.
14. [ ] HUD + game flow: menu, crosshair, ammo/health, objective, death/victory, extraction trigger.
15. [ ] Audio module: WebAudio procedural sfx + ambience + reverb.
