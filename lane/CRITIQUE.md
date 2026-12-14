# Claude's check 2 of your done hand-off (fix round 2 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST: `src/ui.js`, the `targets`/`list` hunk, and `lane/HANDOFF.md`. Task 1 and the done line are not met. After Home, focus lands on `subSize`, a select that keeps the page keys. The next PageUp or PageDown then changes the select and the panel stops paging. That is the trap Task 1 says to remove. The worker's own J16-O5 fails on the after build, so the J16 suite exits 1, yet the hand-off says `status: done`. The worker had no way to fix this inside the brief: it forbids softening J14-O5, and J14-O5 requires Home to land on index 0. The build cannot take in a deliberately red oracle.
   - Fix: change the hand-off to a blocked status that says task 1 is open for Home pending a ruling, not `status: done`. The verifier has to choose between the report's option (a), in which Home skips owning controls and J14-O5's Home and PageUp expectations move to index 3, and option (b), accepting the trap. Do not add the `Home` filter to `ui.js` until the ruling is given.

2. MUST: `lane/REPORT.md`, "git diff --stat against origin/stage-1-build". The brief asks for `git diff --stat origin/stage-1-build...HEAD` with three dots. The pasted stat is the two-dot form, as the `build/briefs/verify.md | 2 +-` line shows: that file is not this branch's change, and a three-dot diff from the merge-base would leave it out. This also makes the MUST 3 explanation in the report unnecessary.
   - Fix: regenerate the stat with three dots after the last edit and paste the real output. Rename the heading to match.

3. NOTE: `lane/REPORT.md`, Task 1 and Task 2 evidence, "PageUp index 0 in sight". J14-O5's PageUp pass is empty. After Home the focus is on the `subSize` select, `ownsPageKeys` returns early, the key goes to the select, and focus never leaves index 0. The same assertion would hold on J14's own build. State in the report that this pass comes from the trap and is not evidence that PageUp pages.

4. NOTE: `test/oracles/J16/README.md`, line 3, "Read-only once the checks are green". O5 is red on this branch by design. Say that O5 is expected to fail until the Home ruling is made, so a later reader does not treat the red as a regression.

VERDICT: PARTLY: the PageUp/PageDown skip, the restored J14-O5 and the new O1 to O4 cases look sound, but Home still lands on a control that eats the next page key (O5 red), so the build should not take this in until the verifier rules on that and the stat is regenerated with three dots.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

