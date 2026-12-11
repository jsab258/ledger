status: done

What I did:
- Built J07's second direction, painted textures and a held-back palette, on origin/stage-1-build (C5) in this worktree.
- Painted surfaces: a stretched world-space brush noise and a broad slate wash on every lit material, in the map town's grime layer and in the shared `lit()` patch; every surface tile softened at load (blurred copy plus broad washes); a small 5-tap edge softening in the final pass.
- Held-back palette: after the tone curve the grade pulls colour toward a slate ramp and keeps only warm, lit colour (lit windows, sodium lamps, brick in part). All values are new look rows in data/look.json.
- Ran the C5 oracles on the painted build: O6 gave 6 keyframes a seed, O8 gave 20 frames a seed, all 40 kept. Both report only "judge owed" (no verdict records exist), exactly as the stock build does; every machine screen passed.
- Saved the sixteen frames into lane/frames/ as named in the brief, 1600 px wide, 117 to 173 KB each.
- Wrote lane/NOTES.md: what changed and where, cost, which C5 tests stand, what a real step would need.

What is next:
- Nothing for this slice. If a second slice is given, it could tune the palette and brush against the Hook sheet, measure frame cost on a quiet machine, and judge the softening at a sign's reading distance; NOTES lists the open calls.

Files that matter:
- lane/NOTES.md; lane/frames/ (16 JPEGs); data/look.json; src/render/look.js, core.js, grime.js, effects.js.
- Oracle output: build/artifacts/keyframes/C5 and build/artifacts/ax11/C5 (not committed; build/ is ignored).

Checks I ran and their results:
- node build.mjs: built, build 3d6e81e29467 (two page-load faults found by a smoke test and fixed first: a lost `seed` declaration and a missing brush constant); dist is ignored by git.
- A page smoke test: window.LEDGER and door present, no page errors.
- node test/oracles/C5/o6-grey-day-rubric.mjs dist: machine pass on every keyframe, both seeds; overall false only for "judge owed: no verdicts record".
- node test/oracles/C5/o8-cues-colour-blind.mjs dist: 40 frames kept, every simulation neither flat nor near black; overall false only for "judge owed: no fresh reviewer record".
- Pillow: all 16 JPEGs under 500 KB.

Known shortfalls: frame cost not separately measured (SwiftShader, and another lane's browser shared the machine); the palette keep for warm windows is tuned by eye, not against the Hook sheet.
