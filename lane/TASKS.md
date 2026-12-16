# SF1 tasks

Brief: a tiny-level first-person shooter, one self-contained `lane/game/game.html`
(under 3 MB), everything made from scratch, photorealistic-leaning look aimed at
1920 x 1080 on a Radeon RX 6700 class card in Chrome.

## Slice 1 (11:35 to 12:18) — all done
1. [x] Write TASKS.md and NOTES.md. Check: files exist. — done.
2. [x] Build: `lane/game/package.json`, esbuild, `build.mjs` -> `lane/game/game.html`. Check: builds 110 KB, page opens with no errors. — done.
3. [x] Screenshot harness `lane/tools/shot.mjs`. Check: JPEGs 111-154 KB in lane/frames. — done.
4. [x] WebGL2 core + HDR targets + loop. Check: renders. — done.
5. [x] Renderer: forward PBR, 24 lights, spot shadow map (3x3 PCF), fog, ACES + 4-level bloom, vignette/grain/chroma, additive shafts, alpha/add particle blends, glass. Check: frames 01-10. — done.
6. [x] Procedural texture library + material table. Check: visible in frames; tuned after first pass. — done.
7. [x] Level geometry + colliders + lights + spawns + extraction zone. Check: 19 static lights (renderer clamps at 24, torch first in list so never cut). — done.
8. [x] Player controller. Check: `tools/test.mjs` all pass (walk, block at machine z -12.16, no clipping, jump, crate block, wall stop x 2.51). — done.
9. [x] Weapon: procedural rifle view model, sway/bob/recoil/ADS/reload, hitscan, muzzle flash light, tracers, sparks, smoke, decals, HUD crosshair/ammo/hit marker. Check: frames 09/10, combat script (drone killed, reload 5 -> 30). — done.
10. [x] Floating combat drones: model, idle/chase/charge/attack, projectiles, damage, death explosion. Check: combat script kills drone (hp -12), 11 drones chase, player health drops. — done.
11. [x] Weapon torch spot light with shadow map; `uSkipMainLight` keeps view model lit properly. Check: frames 01-10. — done.
12. [x] HUD + game flow: menu, pause, death, victory, restart, extraction trigger, objective text. Check: flow script: menu -> playing -> victory -> restart -> dead, audio context running. — done.
13. [x] Audio engine: procedural ambience, reverb, gunshot, reload, drone charge/shot, explosion, footsteps, hurt, UI, stingers. Check: flow script audioReady true, no errors; not judged by ear yet (headless). — done.
14. [x] Balance pass: drone dmg 6, cooldown 1.9-2.9 s, spread 0.06. Check: standing still 8 s leaves 28 hp. — done.
15. [x] Commit, 10 fresh frames, NOTES.md, HANDOFF.md. — done.

## Next slice (after resume)
16. [x] Low-health heartbeat + desaturation added; audio context verified running in flow test. Muffling still open.
17. [x] Wall signage (hand-coded 5x7 stencil font), wainscot alignment fix, dust motes in shafts. Check: frames 03/05/07 show signs, wainscot band, dust specks. Shell casings, explosion debris and gloved hands added later in the slice; SSAO still open.
18. [ ] Extend tests into `lane/tools/` (move combat + flow scripts there); tune balance with a scripted play-through.
19. [ ] Performance sanity: shadow map size / bloom cost; check light count and dynamic mesh churn on real GPU assumptions.
20. [ ] Final frames, NOTES, handoff done when the game is finished.

## Slice 2 (12:09 to 12:48)
21. [x] Review slice 1 frames and code for gaps. Findings: rifle reads as pale green stack of boxes (metal_panel texture on gun, oversized rail teeth, pale slab hands/forearms); crates are flat tinted grunge; no pickups; no full play-through script. — done.
22. [x] Weapon art pass: procedural gunmetal / polymer / glove-fabric maps, rebuilt rifle geometry (round handguard, slimmer rail teeth, buffer-tube stock, curved magazine, torch, smaller dark gloved hands with angled forearms, view-model fill light). Check: hip view airlock/hall and ADS frames read as a dark carbine with metallic highlights; sight glass removed (it blew out white).
23. [x] Crate/prop material upgrade: crates mapped to panelled metal texture with olive/tan tints. Check: crates in ADS frame now show rivets/panels/chips.
24. [x] Pickups: medkit (+40 hp) and ammo box (+60 reserve), 4 placed (2 hall, 1 control room, 1 hall south), bob/spin/emissive strips, proximity pickup, HUD toast, audio cue. Check: `tools/pickup_test.mjs`: ammo 150 -> 210, medkit 50 -> 90, full-health medkit not consumed, reset restores 4.
25. [x] Full scripted play-through test `lane/tools/playthrough_test.mjs` (aim-bot deploys, fights, reaches lift). Found and fixed: 2 drone spawns overlapped crates and stuck the drones (new spawns + free-spot nudge); balance: alert radius 26 -> 15 m, drone dmg 6 -> 5, cooldown 2.2-3.4 s, wider spread, player health regen after 4 s (13 hp/s). Check: victory in 29.1 s sim, 12/12 kills, 123 shots / 36 hits, 100 hp, overlay shown.
26. [x] Extra: heavy warden drone variant, health regen, audio muffle, steam leak, resolution cap. Performance notes: 19 static lights + torch + fill = 21 (< 24 cap), render capped at 1080p pixels, dynamic mesh pool reused. 13 fresh frames, NOTES/HANDOFF updated. — done.

## Slice 3 (12:39 to 13:18)
27. [x] Reinstall esbuild, rebuild. Check: built 127.3 -> 129.6 KB, tests ran.
28. [x] Control room ambush: 2 spawns at (15.3,-9.3) and (14.4,-13.1), total 14; window glass now a solid collider; idle drones orbit their home point. Check: spawn check returns []; playthrough test wins 14/14.
29. [x] Rain falling through the two skylights into the light shafts (additive streak ribbons, die at floor, 34/s). Check: frame 12 shows streaks in the shaft.
30. [x] Warden health bar (`#bossbar`, shows when heavy is awake or damaged) and kill toast (DRONE DESTROYED / WARDEN DESTROYED). Check: frames 12/13 show the bar; flow + playthrough pass. Also refactored the main loop into `simulate(dt)` + render so headless tests can step the game synchronously (`window.__game.simulate`), and rewrote `playthrough_test.mjs` on it: victory in 2.5 s real (22.8 s sim), 14/14 kills, 125 shots / 46 hits, 77 hp. — done.
31. [x] Polish: painted floor hazard strips (doorway threshold, lift approach, corridor mouth, shutter), living title-screen camera pan, key hints (F torch, Esc pause). Check: frames 06/14/15 show floor strips, ambush pair and the menu.
32. [x] Regenerate 15 final frames from the final build, update NOTES/TASKS/HANDOFF, run all five tests (all pass; two needed a solo rerun because the shared CPU timed a chained batch out), commit.

## Slice 3 wrap
33. [x] Rain splash blooms at the shaft floor; frame 16_rain_splash_pickup added; playthrough + flow tests re-run green; docs updated.

## Slice 4 (13:45 to 14:24)
34. [x] Reinstall esbuild, rebuild. Check: builds clean, all tests ran.
35. [x] Breach beat: toast CONTAINMENT BREACH — HOSTILES ACTIVE + procedural klaxon on first entry (z < -1.3), once per run, reset on redeploy. Check: simulate check shows breached true, msg set, messageT 2.03; playthrough reports breached true.
36. [x] Lightning + thunder: double-pulse flash curve, cool point light + ambient lift, delayed procedural thunder, every 11-26 s. Check: frame 17_lightning_flash shows the cool-lit hall; simulate check flash reaches 0.8 then decays to 0, no errors.
37. [x] SSAO pass: half-res depth-based AO (12-tap golden-angle spiral, depth-derivative normals, range check, 2-pass blur), multiplied in composite; `renderer.ssaoEnabled` toggle. Check: after fixing the occlusion sign, side-by-side with off shows clean contact darkening under crates/barrels with no halos; strength 0.8 / radius 0.55 / bias 0.05 / intensity 1.15.
38. [x] All tests pass (playthrough 6/6 runs after bot learns to strafe, use medkits and resupply at ammo boxes); 17 fresh frames; NOTES/TASKS/HANDOFF updated; committed.

## Slice 4 wrap
39. [x] Real DOM input test `tools/input_test.mjs`: real click deploy (pointer lock + audio), W walks, LMB fires, R reloads, F toggles torch, Space jumps, exit pointer lock shows PAUSED, click resumes. All pass. Final state: game complete, handoff done.
