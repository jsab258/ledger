status: continue

Job L02, slice 2 of up to 8. The nightlight round: the map town's lamps now light it, and the wet ground shows the sky and the lamps.

What I did, worst critique point first
1. Light does no work: the map town had no lamp light at all. Its lamp posts come from data/map.json (lamp_columns), but the light field was baked only from the prototype town's LAMPS list, a different street plan, so the field held no lamp within reach of Quay Street. The drawn posts now add their own sources to the field when maptown builds (light.js addLamp), and their heads get a lens and a halo that burn with lightState, as the prototype town's do (maptown, effects). Mickey's window (open till 23:00, data/places.json) spills onto its pavement (addGlow, late-window channel).
   The frame bug from slice 1 is fixed: the map town's world z is already minus map y (the scene's -3,000 and the town's +3,000 cancel), so its materials must call lampLight with z negated and uOld put back, and the prototype town must pass its world position raw. Before, the map town sampled 3 km off the edge of the field and the prototype town sampled the wrong sign; both are right now.
2. Wet ground: the reflection now reads at a strength and sharpness that shows the buildings and lamp glow upside down in the road; puddles are rarer and have a crisp edge, the sheen grows toward the distance, and the ground takes the lamp light twice (diffuse and a puddled gloss).
3-10. Not reached this round (see next).

What is next (worst first)
- The wet road still mirrors mostly the dark near buildings; the lamps' own streaks on the road are faint. Sharpen the vertical smear and raise the lamp term at grazing angles.
- Pavement in front of the shops reads as a flat pale sheet under the lamp (see dusk-03); the pool needs a closer falloff and a darker kerb line.
- Street detail the critique names: kerbs and gutters, drain grates, contact shadow at wall feet, sills and fascia shadow (no shadow map exists; painted or a low sun map is needed).
- No frame looks west into the glow; C5's five stands have no west view, and the brief's list asks for one.
- Sky is still a smooth gradient; cloud structure, masts, crane and smoke in depth are untouched.
- The Act I line "There is not enough in the book for wages" still fires over the game view; the capture hides #subs, the fault itself stands.

Files that matter
- src/light.js: paintSource split out; addLamp and addGlow; fieldData and bindLampTexture.
- src/render/core.js: the two towns' lamp frames corrected; the ground's reflection, puddle and lamp terms retuned; fieldData in lampMapTexture.
- src/render/maptown.js: addLamp per drawn lamp column, lens and halo, Mickey's spill.
- src/render/effects.js: the map town's lenses and halos driven by lightState.
- lane/checks/dusk_capture.mjs: puppeteer path falls back to this copy's node_modules (the ready start is missing here).
- lane/frames/dusk-01..06.jpg: this round's six frames.

Checks run and their results
- Build: node build.mjs --out <scratch>/dist --ready-start <scratch>/ready, build bd31c9dcfe26. The ready start is not at /home/claude/ready-start in this session; I made one in the scratchpad from this copy's harness/ready-start/one-sim.wasm (identical hash to the trusted copy) with node_modules linked to this copy's, where I installed the packages package.json already lists. The art and fonts are still owed: 404s in the capture log for the world faces; the frames are drawn without them.
- Capture: clock 4.50pm, Tue 30 Oct; look state dusk, sun -3.14 degrees, pin 0.972; drizzle, wet 1. Six frames 1600 by 900, 161 to 198 KB. Near-black share 0.041 to 0.45, mean display luminance 0.11 to 0.21.
- Day hour unchanged: a frame at 15:36 on 15 October, dry overcast, reads near-black 0.018, mean 0.338, luma spread 42.2 against the slice's stored day frame's 0.022, 0.340, 41.3 (C5 O6's own screens: near-black under 0.9, spread well over the floor); the C5 suite itself was not run: playwright is not in this copy.
- No page errors beyond the owed faces and fonts.

Notes
- The map town and the prototype town are two different street plans (map.json's Quay Street at x about 115 to 133, y 9 to 50; the prototype's around x 0). The light field is one grid in map coordinates, so the map town's sources are added to it beside the prototype's; gameplay lightAt at those points changes only where the two plans overlap.
