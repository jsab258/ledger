# Reuse sweep: upcoming steps C6, C7, B1 to B9

Read-only sweep of origin/stage-1-build (plus lane-2026-11, wip, main file lists). Time box used: about 30 minutes, so the picture is wide but not every file was opened to the bottom. Branches checked: stage-1-build, lane-2026-11, wip, main, stage-1-wip/C5b (names only). The nine "oneshot-*" branches named in DATA-AND-REUSE.md no longer exist on origin, so their rule pieces (hide_rules, foot_chase, fight_defend, holdup_rules and the rest) cannot be reused from there.

## Summary (most costly miss first)

1. B2 and B3 (driving): the driving study's own test tools are in the repo and no step names them: tools/lane/driving-gate (seven checks: never stranded, damage told, smooth keys, smooth pad, camera clear, person hurt not killed), tools/lane/driving_drives.py (drives D1 to D8, measures M1 to M10) and DRIVING-ROUND4-FINDINGS.md. 6.11.3 says the driving gate's rules "are written in no source"; they are, at tools/lane/driving-gate/README.md. Sure.
2. B2 (car camera, 1.2.2): the study's ChaseCam (lag, lean into corners, speed field of view, shake, look-behind) sits in src/qr/camera.js, already in the game and never imported. B2 builds 1.2.2 and does not name it. Sure.
3. B4, B5 and B1 (feel measuring): tools/lane/melee_drills.py (melee drill scorer, sheet numbers C1 to C15) and tools/lane/gate/feel_numbers.py (walk W1 to W8, cab M5 and M10, fists C1 to C10 measured from outside) are named by no step. Likely.
4. B6 and B7 (sight and sound): the town code's real perception rules (Perception.h and .cpp, Sighting.h, with 100,000-plus golden rows in ue-probe/perception-golden) are not named; the game has only the weaker prototype piece src/game/pieces/eyes.js. CLAUDE.md says ports must match those goldens. Likely.
5. B3 car sound (SND-GEARS), LAB-DRIVE-CHASE and C6/C7 (wet, rain, air, shadows): Quay Run's engine and tyre sound and police chase live only on the published page (not in git); F01's wet, rain, mirror and post code is named by C5b only, not by C6 or C7. Worth a look. B8, B8b, B8c, B9: nothing material found.

---

## C6 Wet streets and rain

Finding C6-1 (worth a look)
- Must make: wet rows on every material (5.12.1), puddle ground and mirror (5.12.3), rain and splashes (5.12.4), glass wet row.
- Earlier work: origin/stage-1-build production/lane/blueprint/look/F01-fable-quay-street/src/50-materials.js (245 lines), 60a-ground.js (248), 70-render.js (432), plus HANDOFF.md.
- Holds: a working patch on every lit material with wet row and macro row, streaks, splash band, beads; ground ladder from dry to mirror, rain rings, two planar mirrors (road and harbour level); rain as wrapped instanced streaks; blind-judged 7 and 8 against Saltline's 10. HANDOFF.md also lists what F01 did NOT do: dry under awnings and drip bands, splash crowns, painted puddle mask, local glass reflections. Those are C6's real remaining work.
- Named by the block? No. Reads line: "5.12.2 5.12.5; data/light-weather.json." C5b names F01, and C5b "may build these methods early", so the game may already hold them when C6 starts. If C5b ends with only part of it, C6 would rebuild the rest.
- Add to block: name F01's HANDOFF.md section "What I would do next" as C6's gap list, and say C6 extends C5b's code (dry mask, drips, splashes) and builds nothing C5b already did.

Finding C6-2 (worth a look, low)
- Measured wet-road numbers from the old Unreal work: production/lab/ROAD-NOTES.md, production/lab/road/road_numbers.py (reflectance by angle against the Hook sheet, asked reduction 0.41 to 0.60), production/research/aaa-street/WET-ROAD-2026-10-03.md and PUDDLES-2026-10-02.md (zones: wet, drenched, puddle; asphalt x0.68 when wet; a perfect mirror road splits down the lane centre).
- Engine-specific (Lumen, Specular), so only the findings carry: a flat mirror road reads wrong, the road must keep micro-roughness, puddles read only where they mirror contrast. F01 note 8 already hit the same thing ("data's 0.06 made the whole road a mirror", set to 0.3 by eye).
- Named? No. Add to block: one line pointing to WET-ROAD-2026-10-03.md as the reason between-puddle roughness must not be a pure mirror.

## C7 Night and air

Finding C7-1 (worth a look)
- Must make: soft shadows (5.12.6), presets and dynamic resolution (5.12.7), air with lamp light in it (5.12.8), night lighting 5.4.2, draw call and triangle caps.
- Earlier work: F01 src/70-render.js: soft shadows by blocker search fitted to each stand, air marched against the shadow map capped by the data's fog ceiling, six-level bloom, contact shadow. F01 HANDOFF.md "next" item 5 says the night look and lamp light in the air were NOT done.
- Named by the block? No. Reads line: "5.12.2 8.11.1; data/tune.json." It also omits data/light-weather.json, where the lamp, night, sodium and lamp_rule rows live (lamp_sox, night_fill, switch lux). 5.4.2 names light-weather.json under Data, so the builder may find it through part.py, but the block should say so.
- Add to block: Reads data/light-weather.json (lamp, night) and F01 src/70-render.js for the shadow and air code C5b brings in; state which of 5.12.6 and 5.12.8 C5b already built.

## B1 The Labs menu and the walking lab

Finding B1-1 (worth a look)
- Must make: LAB-WALK-PACE, TURNS, ROOMS and the "within 100 ms" check.
- Earlier work: tools/lane/gate/feel_numbers.py (stage-1-build; also on lane-2026-11). Plays drills on the browser prototype with real key events at exactly 1/60 s and measures W1 start to 90% of speed, W2 stop, W3 a 180 degree turn while running, W4 speeds, W5 to W8 camera distance, height, lag and field of view, with bands and "no reference yet" rules. test_feel_numbers.py covers it.
- Named? No. Reads: "1.1.1 1.1.2 5.8.1 6.6; data/sounds.json".
- Add to block: name feel_numbers.py's W1 to W8 definitions as the measure definitions for the pace and turn drills (port to the door's screen() and places, not its page hooks).

Finding B1-2 (worth a look, low)
- Must make: the pad button check, each button lights its PlayStation glyph (6.11.2).
- Earlier work: production/lane/blueprint/controls/page/index.html (the published "LEDGER Controls" page, https://claude.ai/artifact/RQA2AoGqV9ofCApm85cipd): an SVG PS5 pad with glyph shapes and an on/off lighting function per button (lines 75 to 90, 130 to 135), and CONTROLS-PROPOSAL-2026-12-07.md for the button map. src has no glyph drawing (searched).
- Named? No ("6.6" only). Add: point to the pad SVG as the glyph source.

Finding B1-3 (worth a look, low)
- Footsteps and doors: the game synthesises sound in src/audio.js (one generic 'step', 'door'). Surface sets exist as generator code in production/cloud-week/sound (make_sound.py, stepcut.py, manifest.json: 40 steps in 5 surfaces by 8 variants, shop door and house door sets), but the WAVs are not in git (PC only), and data/sounds.json already carries their ids and web-audio recipes. Only production/assets/steps (16 wavs, Tom's trainers walk and run) is in git. Block names data/sounds.json, so this is mostly covered; the block should say that files are owed from the PC and recipes are the fallback.

## B2 The cab

Finding B2-1 (sure)
- Must make: the cab's camera (1.2.2: 5 to 6.5 m back, 1.6 to 2.0 m high, lag 0.1 to 0.25 s, field of view 60 to 65 at rest widening to 70 to 78 at 60 mph, look-behind, never in a wall, car or post).
- Earlier work: src/qr/camera.js on stage-1-build (the study's ChaseCam, 120 steps a second, arm that swings behind the heading, look that leans into the corner, late follow, speed-opened field of view, shake, free look and swing-back, on-foot blend). Imported by nothing (grep: only qr/cab.js is imported, by src/drive.js). src/drive.js still uses the prototype's player.js camera. DATA-AND-REUSE.md rated it "START for the camera, not brought over".
- Named? No. Reads: "8.11.2; data/vehicles.json, tune.json." (it is game code, so visible, but unused and unflagged).
- Add: "the cab's camera is the study's ChaseCam in src/qr/camera.js, wired to the step clock; do not write a second chase camera."

Finding B2-2 (sure)
- Must make: proof that the cab is the study's car and behaves (keys smooth, never stranded, camera clear).
- Earlier work: tools/lane/driving-gate/ (README, driver.js, gate.js, lib.js, page.js, lib.test.js) and production/lane/DRIVING-ROUND4-FINDINGS.md (nine fixes with gates: never strand after a 35 mph hit, damage told in words within 1 to 3 s, key release no faster than press, person hit is hurt not killed with a message). test/qrcar.mjs in tools/lane/prototype/project/test/ holds a port of rules 1 to 3 and 6 for the game page.
- Named? No (grep for driving-gate in BUILD-METHOD, STAGE-1-PROMPT and tools/lane/build: none).
- Add: point B2 and 6.11.3 at the seven gate checks as the cab's clumsy-player checks, since 6.11.3 says they are "written in no source".

## B3 The driving yard

Finding B3-1 (sure)
- Must make: the six drills (corners, handbrake, wet and dry, chase, fare stop, quay edge) and their pass numbers.
- Earlier work: tools/lane/driving_drives.py with DRIVING-DRIVES-README.md and test_driving_drives.py: scripted drives D1 to D8 (full throttle, braking 30/50/70 dry and wet, turning circle, slalom, steering step, 40 m circle, handbrake turn D7, camera D8), metrics M1 to M10 with game-set bands, telemetry format, a reference car. D7 is LAB-DRIVE-HANDBRAKE, D2 wet is LAB-DRIVE-WETDRY, D3/D6 are CORNERS. 1.2.1's own Test line says "drives D1 to D8 by keys and pad inside the bands".
- Named? No. Reads: "1.2.1 1.2.2 5.3.2; data/light-weather.json, sounds.json."
- Add: drills reuse D2, D3, D6 and D7's controllers, gains and end conditions exactly (the README says a port must copy them or numbers do not compare).

Finding B3-2 (likely)
- Must make: car sound with gear changes (5.5.5, SND-GEARS): engine note 28 to 210 Hz, gear lift and drop, squeal from 80% grip, body rock.
- Earlier work: Quay Run page, https://claude.ai/artifact/UdoyuRSba3tseVmA5daeFq (engine, tyre and impact sound in the study; source not in git, only notes in production/lane/synthesis/pack/sources/driving-round3-CHANGELOG.md). The game has only a one-oscillator engine in src/audio.js (engO) with no gears and no squeal; the car port src/qr has no sound file.
- Named? No. Add: the page is the reference to listen against; read its sound code before writing the engine layer. Page cannot be opened here, so the contents are unverified.

Finding B3-3 (worth a look)
- Must make: LAB-DRIVE-CHASE (a pursuing car) and LAB-DRIVE-FARESTOP.
- Earlier work: Quay Run page (police chase, reactive traffic, on-foot, damage stages) at the link above; tools/lane/traffic/ (traffic_model.py, goldens G1 to G8, cars.json, lanes.json: pool of cars, follower, gives way to people) for any second car; src/police.js has a walking chase only.
- Named? No. Add: the chaser car and its behaviour come from the study's police chase; check the page and the traffic model's follower before making one.

## B4 The fight core

Finding B4-1 (likely)
- Must make: blow timings (start, contact, recovery, hit-stop, reaction), fight camera, and the proof that they feel right.
- Earlier work: production/research/lane/FEEL-TARGETS-MELEE-2026-11-18.md (sheet C1 to C15, melee drills M1 to M?), tools/lane/melee_drills.py with test_melee_drills.py (drill definitions, telemetry events, scorer, pass or fail), tools/lane/gate/feel_numbers.py (C1 to C10 from outside the page), tools/lane/prototype/project/test/melee3.mjs and melee4.mjs, production/lane/playtest-round3/melee3-drills.jsonl (a recorded run).
- Named? No. Reads: "blueprint/combat/SIM; data/tune.json, sounds.json." COMBAT-SYSTEM.md cites FEEL-TARGETS-MELEE in 1.3.1 to 1.3.3's source line only. FEEL-ROWS-1 already turned some bands into tune.json rows, so part of this reaches B4 through data.
- Add: B4's blow-timing checks use melee_drills.py's event names and scorer so the same log scores the browser and later Unreal.

Finding B4-2 (worth a look)
- Fight sound (5.5.6, CS-26: whoosh, impact within 0.034 s, pain cry, shout) is built from scratch on src/audio.js's single 'hit' and 'block' recipes. No better earlier sound work found; production/cloud-week/sound has no fight sounds. Nothing to add beyond noting data/sounds.json recipes.

## B5 The fight ring

Finding B5-1 (likely, same as B4-1)
- LAB-RING drills against results.json: tools/lane/melee_drills.py scorer and test/melee3.mjs and melee4.mjs (browser drill drivers for the prototype's fight, 2 on 1 included) give a working drill-driver pattern. Named? No (Reads: "CS-03; build/notes/SCOUT-fight-ring.md; blueprint/combat/SIM").
- Note: oneshot-foot's fight_types and fight_defend pieces (58 cases) are gone from origin; src/game/pieces/fights.js is what remains in the game.

## B6 Sight and sound

Finding B6-1 (likely)
- Must make: sight by distance and light (2.2.3, 1.4.2), sound reach by act, surface, hour and weather (2.2.4, 1.4.3), the sight and sound map (G12), and a careful bot within 5 points of CS-12.
- Earlier work: the town code's own perception: ue-probe/Source/LedgerProbe/Public/Perception.h and Private/Perception.cpp (LightFactor, InSight, IdRung, FacingIsReadable, AudibleRadius, Heard, ambient floors, alertness drop), Public/Sighting.h (LightOnHim, night 19:00 to 07:00, witness rung rules), the C# original ledger/Assets/Scripts/Core/Perception.cs and Sighting.cs, and the golden rows ue-probe/perception-golden/part-01 to 05.txt (ledger/PerceptionGolden). tools/lane/one-sim/BRIDGE.md says "the real rule for how well a witness sees him is in the town code... no call on the front door yet".
- What the game holds: src/game/pieces/eyes.js (prototype-style rungs with its own multipliers) and src/seeing.js, which BRIDGE.md calls the prototype's "own way of turning that into how well".
- Named? No. Reads: "FOUNDATION B.4; CS-12; data/light-weather.json, map.json." FOUNDATION B.4 refers to "the Core's values" without a path. CLAUDE.md says simulation work must "match the C# goldens".
- Add: Perception.h and .cpp as the source of light factor, detection range and audible radius, with perception-golden rows as the test; or a decision line saying the lab uses its own numbers and why.

## B7 The stealth yard

Finding B7-1 (worth a look)
- Must make: crouch, hide, follow, glance, foot tail.
- Earlier work: the game already has src/game/foot.js (hiding without a stealth mode, slow walking, tails via startTail, run-a-man-down) with pieces/eyes.js; the better set (oneshot-foot hide_rules 31 cases, foot_chase 7) is gone from origin. B6-1's Core perception also applies (a watcher's glance and footstep hearing).
- Named? Reads list does not name src/game/foot.js. Builder sees src/ so low risk. Add: "extend src/game/foot.js, do not write a second hide or tail system."

## B8, B8b, B8c

Nothing found beyond what the blocks already name (GUNFIGHT-RULES, COVER-PENETRATION, data/cover.json). No earlier gun, cover or crew code exists: searched src, tools/lane, production/lane for revolver, sawn-off, firearm, penetration; only specs (game-design/weapons-spec.md, already cited in 2.2.4) and data. B8b/B8c armed men and crews have no earlier AI to reuse (oneshot-rise holdup and crew pieces are gone from origin). One minor: B8's gun sound has no earlier recipe; data/sounds.json recipes are the only source.

## B9 The labs page

Finding B9-1 (worth a look, low)
- Must make: a published page that opens to Labs, with his notes, and a needs-you row.
- Earlier work: tools/approval_page.py, tools/approvals.py and tools/ingame_page.py (pages with stored answers that "live beside what they approve"), tools/lane/prototype/build.py and PUBLISHED.json (pinned build publishing). CLAUDE.md names tools/approvals.py.
- Named? No (Reads: "6.11.1 to 6.11.6; 5.12.5 5.12.1"). Add: say whether the labs page is made with the existing page tools or is a build flag of the game page.

---

## Nothing found

B8, B8b, B8c (see above). Also nothing beyond the notes above for the exact items: C6 glass wet row (production/lab/GLASS-NOTES.md is Unreal capture specific), B1 doors, B9 grime sweep (uses C5's surfacesWithout, already named in 6.11.1).

## Not checked or limited

- Published pages (Quay Run, Browser Prototype, LEDGER Controls, Street camera, Camera distance, The street's light, combat end state) cannot be opened; only guessed from titles. "Street, camera" (https://claude.ai/artifact/YMW4gWcUvWV2i4qoWZDxgs) and "Camera distance" (https://claude.ai/artifact/4e5QA1UFTEGLacF3Rm4wpE) look like the source for the on-foot and cab camera rows (B1 5.8.1, B2 1.2.2); "The street's light" (https://claude.ai/artifact/SHm9UYFEqDkf8WyH5Lk4mg) looks like the source for C5 and C7's day and night exposure (the approvals answers folder SHm9UYFEqDkf8WyH5Lk4mg holds look-day-exposure-2026-10-29 verdict, so it is Unreal-era). "LEDGER: combat end state (options)" (https://claude.ai/artifact/99pXFhFjk3mV4cq9JjoedF) relates to production/lane/COMBAT-END-STATE-OPTIONS.md, which is in the repo; it matters to B4's takedown and downed-man rules (RT2-11, CS-13) and is not named by B4.
- Other branches (town, flash-lane/*, stage-1-wip/*, pc2/*) were only listed, not opened, except stage-1-wip/C5b file names.
