# Capture log

Captured 16 Dec 2026, 14:31 to 15:40 CET. Screenshots only; no judging.

## Setup (same for both games)

- Browser: the pre-installed Playwright, `chromium.launch()` with no options (Chromium headless shell 158.0.8127.88).
- WebGL: software, "ANGLE (Mesa, Vulkan 1.4.335 (llvmpipe (LLVM 20.1.2 256 bits)))"; 2 CPU cores; about 6.2 GB memory limit.
- Page: 1920 x 1080, deviceScaleFactor 1, fresh browser and fresh context for every set.
- Frames: JPEG quality 90, full page, nothing hidden or added; each game's HUD left as it is.
- Settle rule (identical for both): after every change of position, wait for 3 animation-frame callbacks (2 full rendered frames), then take the screenshot, which itself waits for a new composited frame. Aim view: 7 callbacks. Walking view: W key held for 3 callbacks and kept held through the screenshot.
- Files: Game P from /home/claude/ledger-reading/saltline/saltline.html (read only). Game Q from `origin/flash-lane/SF1:lane/game/game.html` (commit c1ddc3f3), saved as q.html in this folder (sha256 3708ea58...042520). Nothing in /home/claude/lane or /home/claude/ledger-reading was changed; the only git action was the instructed fetch.

## A problem that shaped the method (applies to both)

Starting either game the normal way (clicking Deploy or the start screen) gives the page pointer lock. In this headless browser a locked mouse keeps sending input events, and when frames take seconds to draw, those events pile up until memory runs out. Game P's page was killed by the system 3 times this way (memory went from about 2 GB to over 6 GB within 30 seconds of the click). Game Q's memory also climbed about 30 MB per second under lock, and a blank test page with 2-second frames crashed the same way, so this is the browser setup, not either game.

So neither game used pointer lock. Each was started through its own no-lock path:

- Game P: its own `?autostart=1` page switch (the path its bench mode uses). It goes straight to play at the start point, skipping the 3.5 second intro (fade, location card, opening radio line) and the "click to capture the mouse" hint.
- Game Q: its documented `state.forceActive = true` switch plus hiding its start overlay, which is what its own screenshot tool does; the player was then put at the level's spawn point, as its start click does. Side effect: internally the game stays in its menu state, so its one-time "CONTAINMENT BREACH" message and klaxon (which only fire in the playing state) never appeared, and win or death checks were off.

Walking around the levels was not practical: both games cap each frame's game step at 0.05 s, so game time ran 20 to 200 times slower than real time. Views 2 to 4 were therefore reached by setting the player's position and facing through each game's hooks (Game P: `window.__G.player` position, yaw, pitch; Game Q: its documented `window.__game.setPose`). Both games then ran their own physics from there.

## Game P

- Default set: the game auto-picked "medium" (its detection names llvmpipe as a software renderer). Medium: render scale 0.85 (drawn at 1632 x 918, shown at 1920 x 1080), MSAA 2, shadows 2048, 16 volumetric steps, half planar reflections, no motion blur, rain 0.8.
- High set: "ultra", set with the game's own `?q=ultra` page switch (same preset as the Ultra button in its settings menu). The menu button applies ultra only after start-up, which would leave start-up settings such as rain density at the auto-picked medium level; the switch gives the full ultra preset from the start. Ultra: scale 1 (drawn at 1920 x 1080), MSAA 4, shadows 4096, 40 volumetric steps, full planar reflections, motion blur on, rain 1.0. Checked at every shot: the quality stayed "ultra" and the resolution scale stayed 1 (its automatic quality drop never started, because it ignores frame times over 1.5 s).
- Exploration: 6 test views (shed interior at relay B, yard at relay A, quay crane base, container-roof vantage looking west, quay looking along the water, container side close up). Picked from them as below.

| View | How it was reached | Position (feet), yaw, pitch |
|---|---|---|
| 1 start | where play begins, untouched | (-32, 0, 6), -1.571, 0 |
| 2 most detailed | inside the shed at relay B: racks, stairs, catwalk, lamps | (-3.2, 0, -15), -0.214, 0 |
| 3 widest | the level's own roof vantage point at the top of the yard stairs, looking west over the yard | (13.5, 2.59, 12.4), 1.217, -0.08 |
| 4 close | container side about 1.6 m away, barrels at right | (-21.3, 0, 4.9), -0.34, -0.12 |
| 5 moving | yard toward relay A, real W key held; moving at 3.8 m/s when taken | start (-6.2, 0, 7.9), -1.534, -0.03 |
| 6 aimed | entry lane, aiming down sights; aim blend 1.0, view angle 52 degrees | (-26, 0, 6), -1.571, 0.02 |

- Aiming: Game P aims only with the right mouse button, which needs pointer lock. So the aim flag on its input object was set each frame through `window.__G.input` (its own input update ran first, then aim was set on). The game's own aim animation and view change did the rest. This differs from Game Q, which aimed with its own keyboard key.
- Frame times: medium about 5.7 to 8.3 s per frame (title screen about 30 s); ultra about 9 to 13.7 s per frame. Screenshots took 30 to 57 s on medium and 60 to 87 s on ultra. The game's own fps readout said 0.2 to 0.5. Start-up took 70 to 96 s.
- Console: no errors in either set. Warnings: "KHR_parallel_shader_compile extension not supported" (three.js) and the driver's "GPU stall due to ReadPixels".
- HUD notes: the game's radio subtitle ("CONTROL: It has seen you. Gulls fly, Hounds walk. Put them down.") is on screen in several frames because enemies spotted the player. Health stayed 100.
- Failures: 3 crashes from pointer lock (above), none after the switch to the no-lock start.

## Game Q

- Default set: Game Q has no graphics setting at all (no quality, preset or settings options in its page; its notes list a quality toggle as a future item). It draws at 1920 x 1080 with its shadows, SSAO, bloom and light shafts always on.
- High set: since there is no higher setting, this set repeats the default: a second independent capture in a fresh browser with the same positions and steps.
- Exploration: 6 test views (hall toward the pump, control room, hall north-east looking back, hall south-west corner diagonal, hall entrance straight on, crate close up). Picked from them as below.

| View | How it was reached | Position (feet), yaw, pitch |
|---|---|---|
| 1 start | the level's spawn point in the airlock, as its start click sets it | (0, 0, 8.2), 0, 0 |
| 2 most detailed | control room just inside the doorway: consoles, monitors, server rack, extraction lift | (13.2, 0, -8.7), -0.847, -0.05 |
| 3 widest | south-west corner of the main hall, looking diagonally across to the far corner | (-11.2, 0, -1.8), -0.858, 0.08 |
| 4 close | metal crate face about 1.45 m away | (9.6, 0, -4.5), 0, -0.2 |
| 5 moving | hall entrance toward the pump, real W key held; moving at about 4.6 m/s when taken | start (0, 0, -2.2), 0, 0.02 |
| 6 aimed | hall entrance aiming at the pump, its own Q key held (aim down sights); aim blend about 1.0 | (-1.5, 0, -3), -0.119, 0.03 |

- Frame times: about 0.9 to 1.5 s per frame; screenshots 6 to 9 s; start-up 6 to 9 s. Its own fps readout always says 20, which comes from its capped game step, not real time, so it is not a real measure.
- Console: no errors. Warnings: its own "[shader scene] missing uniform uTime" and the driver's "GPU stall due to ReadPixels".
- HUD notes: drones noticed the player and closed in, so drones are near or in several frames, the "WARDEN, HEAVY SECURITY UNIT" health bar shows in several, and the player took hits (health 95 in default views 2 to 5, 85 in default view 6; 95 in high views 5 and 6).
- Failures: none, apart from the pointer lock memory climb seen in a probe before the method was settled.

## Time spent

- Shared setup and reading both games' controls: about 22 minutes (14:31 to 14:53), most of it diagnosing the pointer lock crash, which showed up on Game P first.
- Game P: about 37 minutes (14:54 to 15:31): 6 test views, then 12 frames.
- Game Q: about 7 minutes (15:31 to 15:38), plus a 2 minute probe earlier: 6 test views, then 12 frames.
- Both games had the same number of test views and the same capture steps; the difference in minutes comes from drawing speed (Game P frames took 6 to 14 s, Game Q about 1 s).

## Blind copies

- A coin flip (Python `secrets.randbelow(2)`) decided which game is A and which is B; the result is only in KEY.json.
- blind/ holds A-default-1.jpg to B-high-6.jpg, 24 files, byte copies of the frames. All 24 have the same JPEG header blocks (JFIF, the browser's standard sRGB colour profile, image tables), with no comments or EXIF, and no game, model or author name in their names or metadata. The HUD inside the frames is unchanged.

## Fingerprint check (Game Q's page, case-sensitive, occurrences)

| String | Count |
|---|---|
| SALTLINE_ | 0 |
| KR-7 | 0 |
| PAC-9 | 0 |
| owned by the Game agent | 0 |
