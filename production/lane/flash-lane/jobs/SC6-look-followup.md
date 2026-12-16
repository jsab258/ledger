# SC6: the look's follow-up, C6's wet streets and rain finished on the new look

Why: on 15 Dec one Fable session rebuilt the prototype's whole look in the game (LOOK-1, then passes LOOK-1b and LOOK-1c). Jafar chose (22:10) to take it into the build and to give what it left to this follow-up, judged view by view against F01 (the target page). You are the builder, on the same terms as the build's own Flash builder for a look step (the same model, effort, thinking and inputs; Saltline's own source at /home/claude/saltline/saltline.html when the round could fetch it from his private repository, as every builder may since his pick of 16 Dec 09:52).

Your copy starts from lane-base/look-b1 (the new look, with B1's Labs menu in progress).

## Read first

1. production/lane/blueprint/look/LOOK-1/HANDOFF.md (what the look is, by file and function, and the three passes).
2. production/lane/blueprint/look/LOOK-RECIPE.md and F01's source and frames (production/lane/blueprint/look/F01-fable-quay-street/, production/previews/look-F01/); production/lane/blueprint/look/SALTLINE-LOOK-NOTE-2026-12-01.md and SALTLINE-CODE-NOTE-2026-12-01.md and SALTLINE-SCENE-NOTE-2026-12-12.md (how Saltline made its wet port look good, technique by technique, with its numbers). Saltline's own source at /home/claude/saltline/saltline.html when it is there (someone else's page: learn its methods, never copy its code).
3. build/briefs/build.md (the builder's part); production/lane/build-plan/STAGE-1-PROMPT.md heading 0, 3, 4 and C6's block in heading 5; test/oracles/C6/README.md.
4. The look's check: `git checkout origin/lane-2026-11 -- production/lane/replays/LOOK-1`, then CHECK.md there and its check8 pictures.

## What is left, and done when

1. C6's tests: C6-O1 (wet rows on people, rooms seen through doors and the harbour), C6-O3 (the shade at Mickey's front, 0.66 against 0.8), C6-O7 (Frank's coat wets in rain and dries), with O2, O4, O5 and O6 still passing; all on both seeds, twice.
2. The five views the check found worse than F01's floor: the landing in the grey day, the bright spell and rain (the deck and setts dull and giving back little sky; in the bright spell no low sun read, no glare on the water, faint shadows), and Mickey's front in the grey day and the bright spell (the flags pale and dry-looking, no sheen, weak shadows). At each, the game must be at least as good as F01's frame at the same stand. Look at your own frames beside F01's all the time.
3. Keep everything else the look does: the far street, the sky, the night, the exposure of his ruling of 15 Dec 21:18 (the day half a stop brighter than the 29 Oct pin), no visible grain; and the earlier steps' tests you touch still passing.

The ready-made start is at /home/claude/ready-start; build with `node build.mjs --out /home/claude/dist-SC6`. Only the builder's own paths (src/, data/, test/drivers/, test/builder/, build/HANDOFF.json, new lines at the end of build/DECISIONS.md). Canon: Britain, October 1990, fictional names, no alcohol or gambling shown, no children, nothing modern. No web fetches.

## Each slice ends with

build/HANDOFF.json (kind slice, step C6, attempt 3, your slice number, model "DeepSeek V4.1 Flash (deepseek-flash)", the working note, files touched, failing tests with their last error, the next action), your frames of the five views beside F01's under test/builder/SC6/ (JPEG, 1600 by 900, under 500 KB), and lane/REPORT.md: each test's result on both seeds, the change by file, git diff --stat lane-base/look-b1...HEAD (three dots).
