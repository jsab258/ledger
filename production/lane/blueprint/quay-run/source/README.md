# Quay Run: source

A browser driving study for LEDGER: one fictional small 1990 hatchback, a wet British port town to drive it in, and a flat test ground to measure it on. Round one gave the car its driving. Round two made that car measurable and tunable, so the real game's car in Unreal can later be matched to its behaviour. Round three (18 November 2026) retunes it to feel like an open-world game's car, fun and easy first, against a new target set called "game", and finishes the chase camera, the sound and the sense of speed (part A). It then builds the driving prototype around the car (part B): the player on foot, getting in and out, traffic that reacts, damage in stages and a basic police chase.

What carries over to Unreal is the behaviour the scripted drives measure, never these physics settings. So the drives, the telemetry format and the results format are the parts to keep stable.

The published page is `index.html` at the top of the artifact: one minified file built from the sources in this folder. Edit the sources and rebuild; do not edit the minified page by hand.

## Build

    npm install                           # three and esbuild (and Playwright, only for the page tests)
    node test/partb.mjs                   # part B's checks and chase statistics, writes round3/partb.json (about 3 minutes)
    node test/publish.mjs 2026-11-18      # runs every drive headless, writes the rest of the round3/ folder
    node build.mjs                        # writes dist/index.html, minified, about 1.1 MB

That is the build command used for the published page. `node build.mjs --dev` writes an unminified page with source maps, about 7 MB.

`test/publish.mjs` writes what is published beside the page, and `build.mjs` puts the same numbers into the page's notes:

- `round3/results.json`: the results file from "Run all", format `ledger-driving-result-1`, target set "game"
- `round3/telemetry/<run>.csv`: one telemetry file per run
- `round3/settings.json`: the settings the run used (the defaults, automatic gearbox, mild driver aids)
- `round3/partb.json`: part B as measured by `test/partb.mjs`: enter and exit times, traffic counts and reactions, each damage stage, the scripted chases and the chase statistics, plus the lines and the section those become in the notes and the changelog
- `round3/CHANGELOG.md`: the dated round note, written from the numbers just measured into the template `test/changelog3.md`
- `round3/published.json`: what the build embeds (results, telemetry digest, file list, the measured lines of the notes)

Publish `dist/index.html` as `index.html`, the `round3/` files under the same paths, and this folder as `source/`. Round two's files stay under `round2/`.

The build also puts the page's own text inside its script (`window.QR_TEMPLATE`), so the menu's "Save this page to play with a controller" can write out a copy that is the published page byte for byte. The Claude view does not let a page see a game controller; the saved copy, opened from disk in Chrome or Edge, does. The page declares one capability, `downloads`, used by every Save and Download button. Outside Claude the same buttons fall back to an ordinary browser download.

Run `test/publish.mjs` again after any change to the car or the drives, then rebuild, or the page's notes and the "identical to the published run" check will be out of date. Run `test/partb.mjs` first after any change to the walker, the traffic, the damage rules or the police car.

## Layout, one file per part

Measuring (round two, kept):

- `src/targets.js`: the `FIRST_TARGETS` block, kept in one place so it can be replaced whole: the set "game" (round three, the default, provisional numbers) and the reference sets "ordinary" and "fast"; and the list of the 37 results with their labels and units.
- `src/drives.js`: the scripted drives D1 to D8 and the shared controllers (speed hold, steady, pure pursuit), written exactly as the driving study defines them, and the session that runs them a few physics steps at a time.
- `src/rig.js`: the test rig. Puts the car on the test ground in its reset state, steps car and camera one 1/120 s step at a time, and reads one telemetry row per step in the drives' frame. The drives run with the driver aids a player gets (mild) unless the rig is told to use the bare car.
- `src/telemetry.js`: the telemetry columns, their rounding, and the CSV writer and reader.
- `src/analysis.js`: works every result out of telemetry and nothing else.
- `src/results.js`: keeps the latest runs; builds the results JSON, the settings JSON and the "settings and results" export; reads settings files back.
- `src/testground.js`: the test ground as data (frame conversion, slalom cones and path, the 40 m circle).
- `src/dmath.js`: sine, cosine, arctangent, exponential and friends built only from add, subtract, multiply, divide and square root, so every browser and Node give the same bits.
- `src/zip.js`: a small zip writer, CRC-32 and the telemetry digest.
- `src/gfx/testground.js`: how the test ground looks (tarmac, distance lines and figures, posts, cones, circle).

The car and the town:

- `src/vehicle.js`: the car. A rigid body stepped at 120 Hz with 4 sub-steps, quarter-car corners with hub mass and a vertical tyre spring, anti-roll bars, combined-slip Magic Formula tyres with relaxation lengths, engine, clutch, gearbox, open front differential, brakes. Its own steering smoothing, the hand-driving steering help as a separate layer (`handSteer`), a wet grip setting and a full reset (`hardReset`). Round three: driver aids in `updateAssists` (traction control, anti-lock, a stability nudge that waits after the handbrake), the locked-wheel grip rule, handbrake grip and drag, lengthways slip measured against the speed of the road under the tyre, and a body slip angle that reads right when the car is broadside.
- `src/params.js`: every setting with its default, range, unit and a note on the nearest UE5 Chaos Vehicles property. The tuning panel and the settings files are generated from this table.
- `src/camera.js`: the chase camera on a sprung arm, stepped with the physics: distance, height, position lag, horizontal field of view at rest and at speed. Round three: keeping out of walls, vans and posts and riding over car roofs, look-behind, free look that recentres after 1.5 s, a damped follow over bumps, shake above 50 mph and on impacts with a switch.
- `src/camworld.js`: what the camera needs to know about the town: whether a wall or a tall vehicle lies between it and the car, the roof height of an ordinary car under it, and a place clear of lamp posts.
- `src/gfx/post.js`: the optional motion blur pass (edges of the view only).
- `src/input.js`: keyboard and controller. Keys ramp into analogue values at the rates in the tuning panel; a controller in the standard mapping passes through its dead zones and steering curve. Scripted drives never read it.
- `src/sim.js`: the 120 Hz world step for the town and the demo driver (`Autopilot`). Since part B it holds every car that is on the full physics model (`FullCar`: the player's, the police car, and traffic that has just been hit), each with its own damage, and a list of what happened in the step (`events`: hits with their stage, horns, a red light run).
- `src/world.js`, `src/collide.js`, `src/traffic.js`: the town as data, 2D collision with crumple-zone impulses, lanes, AI drivers, parked cars and pedestrians.
- `src/gfx/`: picture. `core.js` (renderer, palettes, the street-lamp light grid and the wet-surface shader), `ground.js`, `town.js`, `carmodel.js`, `fx.js`, `people.js`, `tex.js`.

The driving prototype (round three, part B). All of it is plain logic stepped at 120 Hz with the car, with no random numbers and no frame time, so every scene replays exactly:

- `src/walker.js`: the player on foot and the state machine for getting in and out: walk to the door, open, sit, close; open, step out, close; calling it off; the passenger side (slide across, or walk round). The timings are the constants `T_IN` and `T_OUT` at its top.
- `src/damage.js`: damage by closing speed for any car: the stages (5, 15 and 35 mph), the points that add up to a wreck, and what a stage does to the steering and the engine.
- `src/signals.js`: the one set of traffic lights, as a function of the simulation's clock.
- `src/police.js`: the police car and the chase: what starts one, the pursuit along the player's own path, the light nudge, the turn in the road, the search out of sight, caught (beside it, held up in plain sight, on foot) and escaped; and its manners on patrol (going round a car left in the lane, making room, backing off, giving up when boxed in unseen). The numbers to retune are at its top (`CORNER_G`, `A_PLAN`, `ESCAPE_S`, `CAUGHT_S`, `SIGHT_M`, `REACH_M`, `FOOT_M`, `HELD_M`, `HELD_S`).
- `src/traffic.js` (extended): drivers stop for a person and sound the horn, brake and sound the horn when cut up, swerve, pull in for the police car, obey the lights; a car that is hit is woken on to full physics (`wake`), driven by a shaken driver (`stepFull`), and settles to drive on or stay (`settle`). Going round something left standing in the lane is here too (`otherSideClear`, `narrowAt`, the constant `ROUND`), and the rule that nobody waits for ever (`GIVE_UP_S`).
- `src/gfx/walkerfig.js`: the figure on foot. `src/gfx/signalfig.js`: the light poles and their lamps. `src/gfx/carmodel.js` now cuts the two front doors out of the body shell and hangs them on hinges, keeps the driver as a separate piece, sizes dents by damage stage, and builds the police car (`buildPoliceCar`: the same hatch in a made-up livery).
- `src/camera.js` and `src/camworld.js` (extended): a blended view for the person on foot, the player's own car as something to keep the camera out of while they walk round it, and sliding along a van beside the camera instead of jumping away from it.
- In `src/main.js`, `stepWorld` is the one physics step of everything, in the order the tests use: the police car decides, the player drives or walks, the world moves, the camera follows.
- `src/audio.js`: all sound, synthesised in the page. The engine in three layers from one firing-pulse train (idle, on throttle, off throttle), a dip at gear changes, tyre squeal from 80 percent of the grip limit, road, wet and wind noise, impact sounds in four sizes, and three volume groups (engine, tyres, world).
- `src/ui.js`, `src/main.js`, `src/util.js`, `src/index.html`: instruments and panels (Drives menu, live readout, results screen with the reference set beside it, tuning panel, notes), the frame loop and the save-page button, shared helpers, and the page with its styles.

## The fixed step

Physics runs at 120 steps a second, apart from drawing. Each frame runs the steps that are owed, carries the remainder over and stops at 14 steps so a slow frame cannot spiral (`MAX_STEPS` in `src/main.js`). The camera and the key ramps step with the physics; the picture interpolates between steps. During a scripted drive the speed control (real time, 4x, fastest) only changes how many steps a frame runs, never the numbers.

Nothing in the physics or the drives uses random numbers or frame time. Every run starts from the same reset state (`Rig.reset`): car at rest on its springs at x = 0, y = 0 facing +y, engine idling in first gear, automatic gearbox, the mild driver aids (or none, if the Drives screen is set to the bare car), no damage, steering centred, camera in its rest pose.

## Telemetry

One CSV per run: `D1`, `D2-30`, `D2-50`, `D2-70`, `D2-wet-30`, `D2-wet-50`, `D2-wet-70`, `D3`, `D4-30`, `D4-32` and so on, `D5`, `D6`, `D7`, `D8`. The first lines are comments (`# max_steer_deg=38.5`, `# wheelbase=2.44`, `# car=browser-round3`), then the header row, then one row per physics step with the columns of the driving-study format:

    t,x,y,heading,speed,yaw_rate,lat_g,long_g,roll_deg,pitch_deg,front_load_share,steer,throttle,brake,handbrake,phase,cam_dist,cam_height,cam_fov,cam_lag,wfl_x,wfl_y,wfr_x,wfr_y

- A row is the state at the start of a physics step together with the inputs the script applies during that step. Row 0 is the reset state. `t` is the row number divided by 120.
- Frame: x to the right, y forward, heading 0 facing +y and positive when turned right (it keeps counting past half a turn), position at the centre of mass. Signs are kept: pitch nose up positive, roll right side down positive.
- `lat_g` and `long_g` are the change of velocity over the step just finished, along the car's own level axes. `front_load_share` is the front tyres' share of the vertical tyre forces. `steer` is the car's steering after its own smoothing, -1 full left to +1 full right, as a share of `max_steer_deg`.
- `cam_fov` is horizontal. `cam_lag` is the camera's own lag setting.
- Every number is rounded once, when it is recorded (decimals per column in `src/telemetry.js`), and the results are worked out from those rounded numbers. So anyone reading the files gets exactly the same results. `test/verify.mjs` does that.

The telemetry digest shown on the results screen is a CRC over all files of a run. A run with the default settings shows the digest of the published run if every row of every file is identical.

## Results

`results.json` is `{"car": "browser-round3", "format": "ledger-driving-result-1", "target_set": "game", "metrics": {...}}` with the 37 keys of the driving study, null where a drive could not produce a number. Values are rounded to 4 decimals.

How the numbers are read from the telemetry (`src/analysis.js`):

- A crossing (0 to 30 mph, speed after 100 m, 63.2% of yaw rate, field of view at a speed) is read on the straight line between the two rows either side of it.
- A "stays under" time (self-centring, handbrake settle, recovery) is the time of the first row from which the condition holds for good, without interpolation.
- Steady means 241 rows in a row within 0.25 m/s, which spans exactly 2 s.
- Braking distance runs from the first row with stage `brake` to the stop, the furthest point the car reaches. After a hard stop the body rocks back on its springs, about 3 cm at the centre of mass, before the speed falls to 0.01 m/s and the run ends, so the last row can lie that far behind the stop; measuring to the furthest point gives the same answer whether a run happened to end before that rock or after it. Pitch and front load at 0.8 g come from a least-squares line against forward g over the last second before braking plus the braking rows from 0.5 s after the brake until speed falls under 1 m/s, averaged over the three dry runs.
- Turning circle: a least-squares circle through the outer edge of the front left tyre's contact patch over the last full turn; the result is its diameter.
- Slalom: clean means the run reached the end and the car's centre passed each cone on its own side, never closer than 0.9 m (distance from the cone to the line between rows). The yaw delay is the shift, 0 to 1 s, that gives the highest correlation between `steer` and `yaw_rate` over the stage `cones`.
- Steady circle: the target speed is 6.7 m/s for 10 s, then rises as a ramp of 0.15 m/s per second. Highest steady lateral g is the highest 0.5 s average while within 2 m of the circle. Recovery uses the slip angle worked out from the positions either side of each row, so it can be reproduced from the file.
- Handbrake turn: the settle moment is the first row after which yaw rate stays under 0.1 rad/s to the end of the run; the yaw turned is the heading change from the pull to that row.
- Camera: distance, height and field of view at rest come from the last row of stage `rest`; the lag is the median over rows above 10 m/s of (distance minus distance at rest) divided by speed.
- Targets for pitch and roll are sizes: the sign is ignored when checking.

Drives use the automatic gearbox, because the scripts have no gear input, and the mild driver aids, because that is the car a player gets. Wet braking applies the wet grip setting (the wet grip factor and the wet curve shape) with no wet road and no wet look.

## Settings files

- Save settings writes `{"format": "quay-run-settings-2", "name", "date", "target_set", "gearbox", "driver_aids", "changed_from_defaults", "values", "info"}`. `gearbox` and `driver_aids` (new in round three) say what the drives used. `values` holds every setting; `info` has each setting's label, unit and nearest Unreal property.
- Load settings accepts that file, an "export settings and results" file, or a bare `{"key": value}` object. Values are clamped to each setting's range; unknown keys are ignored.
- Export settings and results writes `{"format": "quay-run-settings-and-results-2", "name", "date", "settings", "results", "results_measured", "results_match_settings", "telemetry_digest", "runs"}`.

## Tests

Node only, fast:

    npm test                       # verify.mjs, determinism.mjs, cam3.mjs, sound3.mjs and partb.mjs quick
    node test/partb.mjs            # part B in full, with the chase statistics; writes round3/partb.json
    node test/drives.mjs           # every drive headless, each result beside its target
    node test/drives.mjs D5,D7 fast steerSpeed=7     # some drives, another target set, a changed setting

- `test/verify.mjs`: reads the published CSVs back from disk, checks names, header, meta, row timing, ranges and stage names, works every result out again from the files alone and compares with `results.json`.
- `test/determinism.mjs`: the same drives on fresh cars, in reverse order, with the steps split unevenly across frames, and after the car has been thrown about: every file must be identical.
- `test/robust.mjs`: nudges every handling setting at random by up to 3 percent and counts how often a targeted number leaves its range. Shows which numbers sit close to an edge.
- `test/character.mjs`: the character the game set has to keep: gentle understeer at the limit, a small tuck of the nose on lifting off mid-corner, a push under power, and a 60 mph lane change on the keys that does not spin.
- `test/cam3.mjs`: the chase camera on laps of the town with traffic: never inside a wall, a car or a post, no popping, free look recentring, look-behind, lag and look into a turn, the damped follow over a kerb.
- `test/camsoak.mjs`: the same two counts (inside something, jumping) over many more laps, half of them with the police car on the player's tail.
- `test/partb.mjs`: part B as scripted scenes in the bare simulation. Getting in and out and their times, the wrong side both ways, calling it off; a driver stopping for a person and sounding the horn, cut up, swerving, pulling in for the police car and being passed; hit traffic going on to full physics and driving on or staying; each damage stage at its speed, square and glancing, with the speed lost; the pull and the wreck felt; a chase that is caught and one that is escaped, a wrecked car, on foot, the three things that start a chase and the three that do not, the light nudge; the turn in the road when the player doubles back, the held-up rule, a person on the pavement and a person in the road, backing off, traffic and the police car going round the player's car left in a lane, and the queue and the give-up rule where there is no room to go round; then 54 chases with the demo driver at three levels of pace on three roads.
- `test/sound3.mjs`: the engine model rendered and measured: its beat, its three layers and their crossfade, the gear-change dip, where the squeal starts, the impact sizes.
- `test/locks.mjs`, `test/trace.mjs`, `test/sweep2.mjs`, `test/opt.mjs`: tuning tools (wheel locking in the braking runs, a slice of one run's telemetry with internal values, a grid sweep, a random search toward the targets).
- `test/keysteer.mjs`, `test/keylap.mjs`: what a hand on the keys gets, as holds, taps, lane changes and laps of the town.
- `test/phys1.mjs`, `phys2.mjs`, `roll.mjs`, `launch.mjs`, `launch2.mjs`, `sweep.mjs`: round one's handling checks, still running.
- `test/soakb.mjs`: traffic with the police car among it for a long time, on patrol and called to a chase every minute against a player who stays put, with the player's car left in four places: on the quay, in a lane on an open street, in a lane beside parked cars, and in a lane just past the zebra crossing. In the first two nothing may jam (nobody still for 45 s, nobody giving up, the police car never wedged); in the other two nobody may wait longer than the give-up time. `node test/soakb.mjs 900` takes about a minute and a half.
- `test/town1.mjs`, `town2.mjs`, `map.mjs`, `trails.mjs`, `fuzz.mjs`, `soak.mjs`: the town, crashes, the demo driver on many routes (reports every contact), traffic left alone.

In a real browser, headless (Playwright with Chromium; software rendering works with `CHROMIUM_WEBGL_RENDERER=lavapipe`). Build first; they serve `dist/`:

    npm run test:page              # r3.mjs, r3b.mjs and ui.mjs

- `test/r3.mjs`: round three on the page. The defaults, the Drives menu, a drive in real time and at fastest, the page's telemetry digest against the files made in Node, the results screen with the ordinary set beside the game set, the bare car, both downloads and the zip, tuning panel save, load, reset and export, a mock standard controller, key ramps, the remembered gearbox, camera and sound settings, the sound mix rendered offline, look-behind and free look, motion blur, saving the page and running the saved copy from a file with a controller, the controller note in each case, and the notes. (`test/r2.mjs` is round two's version, kept for reference; it no longer matches the page.)
- `test/r3b.mjs`: part B on the page. The chase button, the passenger-side setting and the new lines in Controls; F and Enter, the door and the figure in the picture, the empty seat, the instruments off on foot, walking and running on the keys, the camera kept out of the player's own car, both ways in from the passenger side, a controller's Y and left stick; the chase from the key and from the menu, the flashing roof lamps, the light at the edge of the screen while the police car sees the player and gone when it does not, the siren, escaped and caught said on screen; each damage stage shown on the body and felt, and repaired; the traffic lights' sequence; and a scripted drive before and after all of it, bit for bit the same.
- `test/keys3b.mjs`, `test/shots3b.mjs`: part B with real key presses in real time, and pictures of it for looking at.
- `test/r2cmp.mjs`: compares the page's telemetry with the files made in Node, row by row.
- `test/ui.mjs`: round one's flows: menu, driving with real key events, every panel, the benchmark.
- `test/r2views.mjs`, `r2shots.mjs`, `panels.mjs`, `play.mjs` with a `scene_*.mjs` file: screenshots for looking at.
- `test/audio.mjs`, `engine.mjs`, `bench.mjs`, `prof.mjs`, `pad.mjs`: sound levels and spectrum, frame time, the controller note.

Test hooks on the page: `window.QR` (see the end of `src/main.js`), including `QR.startDrives(ids)`, `QR.session`, `QR.results`, `QR.rig`, `QR.loadSettingsText(text)`, `QR.run(steps, inputFn)` and `QR.startBench()`; for part B `QR.walker`, `QR.police`, `QR.stepWorld(input)`, `QR.handle([action])`, and `QR.hold = true` to freeze the world while a test steps it by hand.

## Not verified by a person

Nobody has driven this by hand, walked about in it, been chased in it, used a real controller on it, or listened to it. The police car's pace was set against the demo driver, a careful robot, at three levels of pace. The round three tune in particular was found by a search against the scripted drives and the character checks (`test/opt.mjs`), not by feel. The numbers come from the scripted drives; the picture was checked in software-rendered screenshots; hand driving was compared with round one in scripted key presses only. Telemetry was compared between Node and Chromium on one x86 machine and found identical; other browsers and ARM devices should give the same bits by construction, and the digest on the results screen is the way to check.
