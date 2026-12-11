# J05: Flash builds C5, Claude looks

Why: as far as we have seen, DeepSeek's models cannot look at pictures, which may be why Flash's C5 looked worst in the blind test. Here you build step C5 (the grade and the light) and, after each slice, a Claude reviewer looks at your frames and writes what is wrong; you fix it. The result is judged blind against Fable's C5.

Your copy starts at 9cbb851490028e87ccdd237ad6fe2962b3aa5061, the same start the three builders had in the blind test (C5's tests are in test/oracles/C5/, read-only for you).

Build it yourself (advisor, 11 Dec 17:20, after a first run copied Fable's finished C5): never read or copy C5's code or data from another build. That means nothing from origin/stage-1-build's src/, data/ or test/builder/ (Fable's green C5 lives there) and nothing from any c5cmp-* branch (the earlier comparison's builds). The point of this job is what Flash builds from C5's block, the tests, the recipe and the Saltline notes. You may read origin/stage-1-build only for production/lane/ and build/briefs/. Copying makes the result void. In your hand-off, say in one line which sources you read.

Read before any code: build/briefs/build.md, its section "The builder" (you are that builder, but you never push); production/lane/build-plan/STAGE-1-PROMPT.md headings 2 to 4 and C5's block in heading 5; build/CODEBASE-MAP.md; test/oracles/C5/README.md (what the game owes the tests); and the look recipe drafted by job J04: git show origin/flash-lane/J04:lane/LOOK-RECIPE-DRAFT.md (and LOOK-STUDY.md beside it), plus production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md and SALTLINE-CODE-NOTE-2026-12-01.md. Take their techniques wherever C5's block and canon allow.

Each slice:
1. On slice 1, build C5 to its block and its tests. On later slices, read lane/CRITIQUE.md first (a Claude reviewer's notes on your latest frames, worst fault first) and fix what it names, worst first, without breaking the tests.
2. Run C5's tests: node test/oracles/C5/run.mjs DIST (README says how; DIST is the built game folder). O6 and O8 have halves a judge does by eye: their machine halves must pass.
3. Make the frames: O6 leaves its keyframes in build/artifacts/keyframes/C5 (C5_KEYFRAMES), O8 its street-to-shop frames (see its file). Save these sixteen as JPEG, about 1600 px wide, under 500 KB each, into lane/frames/, replacing the last set, named exactly: o6-1990-01.jpg to o6-1990-06.jpg, o6-20261207-01.jpg to o6-20261207-06.jpg, street-to-shop-1990-02.jpg, street-to-shop-1990-03.jpg, street-to-shop-20261207-02.jpg, street-to-shop-20261207-03.jpg. (01 the ferry landing from the quay road; 02 Quay Street from the quay, looking east; 03 Mickey's front and its rank; 04 the yard behind Mickey's; 05 inside Mickey's office, looking back from the counter; 06 the game's own camera, control back; street-to-shop 02 at Mickey's door, 03 inside the office after going in.) Pillow converts them (pip install --user pillow if missing).
4. Hand off with each test's result and what you changed for which critique point.

Done: at the end of your fourth slice, or earlier when the latest critique names no fault a viewer would notice; the frames in lane/frames/ are then your final set.
