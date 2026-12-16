# SB5: build step B5 (The fight ring) ahead of the build

Why: Jafar's pick A of 15 Dec 20:36: the B steps are built at the same time by the Flash lane while the main build checks and takes them in, in order. You are the builder of one step, B5, on the same terms as the build's own Flash builder (the same model, effort, thinking and inputs).

Your copy starts from the lane's finished draft of B4 (flash-lane/SB4, done 16 Dec 16:17: the fight core, on lane-base/look-b1, which carries the new look and B1's Labs menu). B5 builds the fight ring on that fight core.

## Read first

1. build/briefs/build.md: the builder's part (what a slice does, the builder's own paths, the hand-off, decision lines).
2. production/lane/build-plan/STAGE-1-PROMPT.md: heading 0, headings 3 and 4, and B5's block in heading 5 (Builds, Reads, Proves, Finish, Routes); every Reads line in full, reuse first (production/lane/build-plan/EARLIER-WORK.json: every entry whose "serves" names B5, and its floor).
3. build/CODEBASE-MAP.md for where things are; B1's work (src/labs.js, data/labs.json, test/drivers/lab-walking/) for how a lab is reached, reset and driven, and B4's draft (its lane/REPORT.md and build/HANDOFF.json) for the fight core you build on.
4. B5's tests, written 16 Dec: `git checkout origin/lane-2026-11 -- production/lane/openings/B5`, then copy production/lane/openings/B5/test/oracles/B5/ to test/oracles/B5/ and read its README, above all "What the builder owes these oracles", and production/lane/openings/B5/OPENING.md (its six points for the advisor are open: where one blocks you, choose the reading closest to the step block, write it as a decision line and go on). Never edit the tests (the lane's scope guard takes them back at the end, which is right; the build lands its own copy).

## Work

The ready-made start is at /home/claude/ready-start. Build with `node build.mjs --out /home/claude/dist-SB5` and run B5's tests as their README says, on both seeds. Build B5 until every one of its tests, and B4's, passes twice on both seeds, with the earlier steps' tests you touch still passing. Only the builder's own paths (src/, data/, test/drivers/, test/builder/, build/HANDOFF.json, new lines at the end of build/DECISIONS.md). Canon: Britain, October 1990, fictional names, no alcohol or gambling shown, no children, nothing modern. No web fetches.

## Each slice ends with

build/HANDOFF.json (kind slice, step B5, attempt 1, your slice number, model "DeepSeek V4.1 Flash (deepseek-flash)", the working note, files touched, failing tests with their last error, the next action) as build.md says, and lane/REPORT.md: each test's result on both seeds, the change by file, and git diff --stat origin/flash-lane/SB4...HEAD (three dots).

Done: every B5 test passing twice on both seeds, the hand-off written, lane/REPORT.md written.
