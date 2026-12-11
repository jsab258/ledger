# J06: best of three

Why: Flash is cheap enough to build the same step three times and keep the best. Three workers run this same brief separately; one blind judge picks the best set, which is then judged against Fable's C5.

Your copy starts at 9cbb851490028e87ccdd237ad6fe2962b3aa5061, the same start the three builders had in the blind test of step C5 (the grade and the light); C5's tests are in test/oracles/C5/, read-only for you.

Build it yourself (advisor, 11 Dec 17:20, after a first run copied Fable's finished C5): never read or copy C5's code or data from another build. That means nothing from origin/stage-1-build's src/, data/ or test/builder/ (Fable's green C5 lives there) and nothing from any c5cmp-* branch (the earlier comparison's builds). The point of this job is what Flash builds from C5's block, the tests, the recipe and the Saltline notes. You may read origin/stage-1-build only for production/lane/ and build/briefs/. Copying makes the result void. In your hand-off, say in one line which sources you read.

Read before any code: build/briefs/build.md, its section "The builder" (you are that builder, but you never push); production/lane/build-plan/STAGE-1-PROMPT.md headings 2 to 4 and C5's block in heading 5; build/CODEBASE-MAP.md; test/oracles/C5/README.md; the look recipe drafted by job J04 (git show origin/flash-lane/J04:lane/LOOK-RECIPE-DRAFT.md, and LOOK-STUDY.md beside it); production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md and SALTLINE-CODE-NOTE-2026-12-01.md. Take their techniques wherever C5's block and canon allow.

Build C5 to its block and its tests (node test/oracles/C5/run.mjs DIST; the machine halves of O6 and O8 must pass). Then make the frames: O6 leaves its keyframes in build/artifacts/keyframes/C5, O8 its street-to-shop frames. Save these sixteen as JPEG, about 1600 px wide, under 500 KB each, into lane/frames/, named exactly: o6-1990-01.jpg to o6-1990-06.jpg, o6-20261207-01.jpg to o6-20261207-06.jpg, street-to-shop-1990-02.jpg, street-to-shop-1990-03.jpg, street-to-shop-20261207-02.jpg, street-to-shop-20261207-03.jpg. Pillow converts them (pip install --user pillow if missing). Hand off with each test's result.

Done: C5 built, its tests run, the sixteen frames in lane/frames/.
