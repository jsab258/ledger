status: continue

Job L02, slice 1 of up to 8. One dusk round made, six frames taken.

What I did
- Built the copy (build fbab875757b2) and wrote `lane/checks/dusk_capture.mjs`: it launches the real game in Chrome through the ready start, reaches control as A4a does, sets the clock to 16:50 on 30 October 1990 (sun 3.1 degrees below the horizon, state dusk, pin 0.97), drizzle with the street wet, and takes the six frames at C5 O6's five stands plus the game's own camera. The check now also hides `#subs`; the six frames committed here were taken before that change and still carry the stale Act I line. They are `lane/frames/dusk-01..06.jpg`, 1600 by 900, 169 to 188 KB.
- The picture's hour now follows the sun, not a fixed 18.25 o'clock. `src/light.js` `lightState` takes the night factor from the sun's elevation (sunset to -12 degrees) and the lamps from light-weather.json's own rule: clear-sky lux at that elevation times the weather's overcast factor against the 70 lux photocell. Before this, the lanterns at 16:50 on 30 October were still off, because the old code struck them from the prototype's fixed dusk hour.
- `src/render/effects.js`: the sky's west glow is keyed to the sun at about 1 degree below the horizon instead of a fixed 18:00; the direct sun fades out below the horizon; house windows and lit shop windows come on with the lamps, not only at full night.
- Lamp-light frame fix in `src/render/core.js` and `src/render/maptown.js`: the two towns stand 3,000 m apart and one has its z mirrored, so every lit material now samples the lamp field in its own frame. Before, the lamp light was sampled 3 km from the surface it should have lit.

What is next (worst first)
- No lamp pools are visible in the frames yet, although the light state says the lamps are struck. Next round: read `uLampOn` and the lamp field sample at a known lamp (Quay Street, map 123.7, 11.5) in the drawn frame, find why the pool is missing, then get pools and their wet mirror into the street views.
- The street reads too dark and flat for "sky still light in the west", and no frame looks west; add or turn one stand that takes in the west glow.
- Wet ground shows little mirror and no puddles; rain is thin and even.
- The Act I line "There is not enough in the book for wages" is re-emitted over every view; this check hides `#subs`, but the fault itself is not fixed.

Files that matter
- `src/light.js`: the sun-driven night factor and lamp rule.
- `src/render/effects.js`: dusk glow, sun fade, window levels.
- `src/render/core.js`, `src/render/maptown.js`: lamp-light frame per town.
- `lane/checks/dusk_capture.mjs`: the capture; `--out DIR` writes elsewhere.
- `lane/frames/dusk-01..06.jpg`: this round's six frames.

Checks run and their results
- Build: `node build.mjs --out /tmp/l02-dist`, build fbab875757b2.
- Capture: clock 4.50pm, Tue 30 Oct; `LEDGER.look()` state dusk, sun -3.14 degrees, pin 0.972; weather drizzle, wet 1. Six frames written, none flat or near black; near-black share 0.40 to 0.89, mean display luminance 0.07 to 0.16.
- The day hour is unchanged by construction: at 15:36 on 15 October (sun about +9 degrees) the night factor is 0, the lamps off, the sun at full strength and the dusk glow zero, the same values as before. The C5 suite was not run in this slice: the copy has no playwright.
- The story's Act I deadline fires on any day after the playable week and would skip the clock to the next morning, so the check sets `story.flags.act1Done`; this is a picture device only, not a game change.
