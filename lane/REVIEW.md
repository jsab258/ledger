1. MUST: `src/ui.js` (the `targets`/`list` hunk), `lane/HANDOFF.md`, `lane/REPORT.md` ("Slice 4" section). Task 1 and the done line are not met, and the worker has decided an open design question itself.
   - After Home, focus lands on the `subSize` select. That select keeps the next PageUp or PageDown, so the panel stops paging and the setting changes. This is the trap Task 1 says to remove ("never into a control that then eats them").
   - The report itself calls this "a shortfall".
   - Check 2 said to set the hand-off to blocked and leave the choice between options (a) and (b) to the verifier. The worker chose (b) on its own and wrote `status: done` and "the brief's done line is met".
   - Fix: change `HANDOFF.md` to a blocked or partly-done status. State that Task 1 is open for Home and that Task 1 and Task 2 conflict (J14-O5 needs Home at index 0, which is a select). Ask the verifier to choose. Remove the "accepted" and "closed inside the brief" wording from `REPORT.md` and from the `ui.js` comment.

2. MUST: `test/oracles/J16/o5-home-pagedown.mjs` and `run.mjs`. O5 was rewritten so that the fault passes.
   - It requires `home.index === 0` and requires PageDown to be unprevented while the select takes it. Those are the very behaviours Task 1 forbids.
   - It would turn red on the other fix, Home skipping owning controls, so it blocks the correct mend. This is a test softened to match the build.
   - Fix: take `['O5', ...]` out of `run.mjs` and delete or park the file, so the suite stays green without enshrining the trap. Put the Home-then-PageDown case in the report as an open, untested conflict. Fix the README and `lane/REPORT.md` text that call O5 "all five green" and a guard.

3. NOTE: `lane/REPORT.md` and `lane/HANDOFF.md`, "bundle identical to fix round 2". The diff shows no build hash for that round, so the claim cannot be checked. Drop it or give the hash.

4. NOTE: `src/ui.js`, `if (ownsPageKeys(document.activeElement)) return false;` in the page-key block. Both callers, `main.js` and `player.js`, already return before this line for owning controls, and no test shows it matters. Say so in a comment, or remove it.

Earlier check 2: MUST 2 (three-dot stat) is fixed. MUST 1 (Home) is not fixed and has been replaced by points 1 and 2 above. NOTE 3 is done. NOTE 4 is moot once O5 is removed from the suite.

VERDICT: PARTLY: the PageUp/PageDown skip, restored J14-O5 and cases O1 to O4 look sound, but the Home trap is written in as "accepted" with an oracle that asserts it and a `done` hand-off, so a fix round must restore the blocked status and drop O5 before the build takes this in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
