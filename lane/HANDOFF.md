status: done

## What I did

Slice 2 of 2. Found and fixed the reason slice 1's lamp patch did nothing: the map town draws world z = minus map
y while the lamp field is baked in the prototype's frame (x, up, plus map y, world less the 3,000 m offset). The
working call is `lampLight(vec3(vWp.x, vWp.y, -vWp.z) + uOld)` in `src/render/grime.js`. Made the quick check
redraw-safe: the stepped clock rests at least 250 ms after a drawn frame and a SwiftShader frame costs about 650 ms,
so 150 ms waits returned byte-identical stale canvases; it now waits 1.2 s per shot, takes up to five and retakes
when the picture's signature repeats. Remeasured the night and updated `lane/REHEARSAL.md` (new "Slice 2" section,
collisions and advice amended).

## What is next

Nothing for this job. For the real builder: C6 must be merged first; then 5.12.6 shadows, 5.12.8 air, 5.12.7
presets, and the oracle definitions pinned with the verifier. The night near-black share is now 0.68 against the
0.45 target, so more light work is still owed.

## Files that matter

- `lane/REHEARSAL.md`: findings, corrected numbers, slice estimate, advice.
- `lane/checks/c7_night_quick.mjs`: redraw-safe night check; run as
  `node lane/checks/c7_night_quick.mjs DIST --out DIR`.
- `lane/frames/c7-night-{quay,landing,quay_street_from_quay,mickeys_yard}.jpg`: the night pictures on the corrected
  build (quay and landing are visibly lit; Mickey's yard's fixed stand is still black and has no Frank in view).
- `src/render/grime.js` (candidate fix) and `src/render/core.js` (`LAMP_PARS` exported).

## Checks I ran and their results

- `node build.mjs --out <scratch dist>`: builds cleanly (build ids cd1813c95337 and c18bccb62665).
- `node lane/checks/c7_night_quick.mjs <dist>`: runs end to end. Corrected build: game camera on Quay Street
  near-black 0.6819, mean 0.0584 (slice 1: 0.9922, 0.0242); landing 0.6932, 0.0493, 5 m disc visible share 0.0367,
  mean 0.0902; Quay Street from the quay 0.8451, 0.0325; Mickey's yard 0.9638, 0.0054 with no Frank in view.
  434 draw calls, 236,706 triangles; benchmark about 640 ms a frame on SwiftShader (not a frame time). All four
  captures have distinct signatures, so none is a stale frame.
- The Finish's 0.45 near-black target and the 10 to 1 under-lamp ratio are not met or not measurable yet; the disc
  floor is met at the landing under the rehearsal projection only.
