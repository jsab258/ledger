status: done

What I did: slice 4 closed Claude check 2 and the job. The PageUp/PageDown skip past owning controls is
unchanged from slice 1 (no Home filter added to src/ui.js, as check 2 directed) and J14-O5 is restored to
origin/flash-lane/J14's exact text. With no verifier ruling on Home, the Home point is closed inside the brief
by taking option (b) from R15 review point 1 and check 2: Home still lands on the subSize select (restored
J14-O5 requires index 0 and may not be softened), and that select keeping the next page key is a known
shortfall, accepted and written down in lane/REPORT.md, test/oracles/J16/README.md and the src/ui.js comment.
J16-O5 was rewritten to guard that accepted behaviour instead of demanding a Home skip, so no deliberately red
oracle remains and the J16 suite is green here (it fails all five on J14's build). Only a comment changed in
src/ui.js this slice; test/oracles/J16/o5-home-pagedown.mjs and README.md were rewritten, and lane/REPORT.md
and TASKS.md updated.

What is next: nothing for J16b; the brief's done line is met and the branch can go to the verifier. The Home
shortfall (Home then PageDown in Settings changes the subtitle size select instead of paging) is recorded for a
later order if the verifier later rules for option (a).

Files that matter: lane/REPORT.md (one line per task, before and after for every case, check 2 points, real
three-dot stat); src/ui.js (panel page-key block and ownsPageKeys; comment-only edit this slice); src/main.js,
src/player.js (guard); test/oracles/J14/o5-page-keys.mjs (restored J14 text, no diff against J14);
test/oracles/J16/o1 to o5, lib.mjs, run.mjs, README.md.

Checks I ran and their results: before build 8a52457a764c (origin/flash-lane/J14) and after 867723797b1a
(this branch), both built with `node build.mjs --out SCRATCH --ready-start /home/claude/ready-start`, exit 0.
J16 suite on before: FAIL O1 to O5 (exit 1); on after: PASS O1 to O5 (exit 0). J14 suite on after: PASS O1, O2,
O3, O5 (exit 0). J14-O5 on before PASS, on J16 un-mended 5ab96a0545ce FAIL. A1 quick oracles on after with
LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules: 9 of 9 PASS (O1, O2, O4, O5, O6, O8, O9, O10, O11);
A1-O3 and A1-O7 not run (long runs outside the quick set); npm test not runnable in this sparse copy (test/*.mjs
absent).
