status: continue

Blocked on the verifier's ruling on Home in Settings (fix round 2 after Claude check 2). Task 1 is done for
PageUp and PageDown but open for Home, so the done line is not met. J14-O5, restored to its original text,
requires Home to land on index 0, which is the subSize select; that select owns the page keys, so the next
PageDown changes it and the panel stops paging. As the check directs, no Home filter was added to src/ui.js.
The ruling is between (a) Home skips owning controls and J14-O5's Home and PageUp expectations move to index 3
(chatterSubs), or (b) accept the Home trap and record it.

What I did this slice: changed the hand-off to continue (not done); left src/ui.js behaviour untouched; fixed
J16's README to say O5 is expected to fail until the Home ruling (its red result is not a regression); regenerated
the report's diff stat with three dots (git diff --stat origin/stage-1-build...HEAD), which leaves out
build/briefs/verify.md; stated in the report that J14-O5's PageUp pass after Home comes from the trap and is not
evidence that PageUp pages.

What is next: the verifier's Home ruling; then either option (a), changing the Home branch of the targets filter
plus J14-O5's expectations, or option (b), recording the trap.

Files that matter: lane/REPORT.md (one line per task, before and after runs for every case, real three-dot stat),
test/oracles/J16/README.md (O5 expected red note), src/ui.js (unchanged this slice), test/oracles/J16/o5-home-pagedown.mjs
(expected FAIL until ruling), test/oracles/J14/o5-page-keys.mjs (restored J14 text, no diff).

Checks I ran and their results: documented from fix round 1 (docs-only changes since): J16 suite on before J14
8a52457a764c FAIL O1 to O5 (exit 1); on after 867723797b1a PASS O1 to O4, FAIL O5 (flagged conflict, exit 1);
J14 suite on after PASS O1, O2, O3, O5 (exit 0); J14-O5 on J16 un-mended 5ab96a0545ce FAIL; A1 quick oracles
9 of 9 PASS; A1-O3 and A1-O7 not run (long runs outside the quick set); npm test not runnable in this sparse copy.
