# SB3: build step B3 (The driving yard) ahead of the build

Why: Jafar's pick A of 15 Dec 20:36: the B steps are built at the same time by the Flash lane while the main build checks and takes them in, in order. You are the builder of one step, B3, on the same terms as the build's own Flash builder (the same model, effort, thinking and inputs).

Your copy starts from lane-base/look-b1: the build with the new look (LOOK-1) and B1's Labs menu in progress (stage-1-wip/B1, not yet green).

## Read first

1. build/briefs/build.md: the builder's part (what a slice does, the builder's own paths, the hand-off, decision lines).
2. production/lane/build-plan/STAGE-1-PROMPT.md: heading 0, headings 3 and 4, and B3's block in heading 5 (Builds, Reads, Proves, Finish, Routes); every Reads line in full, reuse first (production/lane/build-plan/EARLIER-WORK.json: every entry whose "serves" names B3, and its floor).
3. build/CODEBASE-MAP.md for where things are; B1's work (src/labs.js, data/labs.json, test/drivers/lab-walking/) for how a lab is reached, reset and driven.
4. B3's tests, written tonight: `git checkout origin/lane-2026-11 -- production/lane/openings/B3`, then copy production/lane/openings/B3/test/oracles/B3/ to test/oracles/B3/ and read its README, above all "What the builder owes these oracles", and production/lane/openings/B3/OPENING.md. Never edit the tests (the lane's scope guard takes them back at the end, which is right; the build lands its own copy).

B3's drills start in B2's Driving yard with B2's cab, which the lane builds at the same time on flash-lane/SB2. At the start of every slice, merge origin/flash-lane/SB2 into your copy (git fetch origin flash-lane/SB2 first; a conflict in a file B2 owns: take B2's side and note it in the hand-off). If B2's yard is not there yet, build what does not need it first and say so in the hand-off.

## Work

The ready-made start is at /home/claude/ready-start. Build with `node build.mjs --out /home/claude/dist-SB3` and run B3's tests as their README says, on both seeds. Build B3 until every one of its tests passes twice on both seeds, with the earlier steps' tests you touch still passing. Only the builder's own paths (src/, data/, test/drivers/, test/builder/, build/HANDOFF.json, new lines at the end of build/DECISIONS.md). Canon: Britain, October 1990, fictional names, no alcohol or gambling shown, no children, nothing modern. No web fetches.

## Each slice ends with

build/HANDOFF.json (kind slice, step B3, attempt 1, your slice number, model "DeepSeek V4.1 Flash (deepseek-flash)", the working note, files touched, failing tests with their last error, the next action) as build.md says, and lane/REPORT.md: each test's result on both seeds, the change by file, and git diff --stat lane-base/look-b1...HEAD (three dots).

Done: every B3 test passing twice on both seeds, the hand-off written, lane/REPORT.md written.
