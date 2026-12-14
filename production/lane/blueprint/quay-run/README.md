# Quay Run: the driving study's whole source

14 Dec 2026, advisor. Quay Run is LEDGER's browser driving study (Fable, rounds 1 to 3, 17 and 18 Nov 2026), made
for LEDGER and owned by it: https://claude.ai/artifact/UdoyuRSba3tseVmA5daeFq. Its source was published beside the
page and was never in this repository; only its car physics was copied into the game (src/qr/). This folder holds it
unchanged so every step can reuse it: source/ (src, test, the study's own README, build) and round3/ (the published
run's results, settings, part B measurements and changelog). It imports three.js as 'three'; the game's
src/render/core.js exports THREE.

Which step reuses what (port into the game's own files; never leave a second copy running beside the game's):

- C5b and B2, the cars' look: source/src/gfx/carmodel.js. The floor and the close-ups: CAR.md.
- B2, the cab's camera: source/src/camera.js and camworld.js; already in the game as src/qr/camera.js, unused.
- B2 and B3, damage in stages and never stranded: source/src/damage.js, main.js; the round 4 fixes in
  production/lane/DRIVING-ROUND4-FINDINGS.md; the clumsy-player checks in tools/lane/driving-gate/.
- B3, the drills: source/src/drives.js and analysis.js (D1 to D8 and how each number is read), as
  tools/lane/driving_drives.py already ports them.
- B3, engine, gears, tyres and impacts by sound: source/src/audio.js (all made in the page, nothing recorded).
- B3, the chase: source/src/police.js (a police car that follows, nudges, loses sight), traffic.js and signals.js.
- B1 and on foot: source/src/walker.js and gfx/walkerfig.js (getting in and out, slide across).

Not carried: anything about the study's own menus, tuning panel or publishing (ui.js, zip.js, test/publish.mjs).
