status: continue

What I did: mended J10's four screen faults on lane-J14 and wrote a failing-then-passing oracle for each, under
test/oracles/J14/ (O1 title fits at 1280 by 720, O2 talk own-words label, O3 the title and talk at 640 by 360,
O5 Settings page keys). Range: src/index.html (title scrolls and tightens its spacing on short windows; the talk
stops at the window and scrolls inside itself; the own-words input takes its own row), src/ui.js (PageDown,
PageUp, Home and End now move the panel's focus and view together), src/main.js and src/player.js (the title and
play pass those keys through and stop the browser's own scroll). lane/REPORT.md has per fault the cause, the
change, the test, and the before and after numbers.

What is next (slice 2): finish the checks the brief asks beside the tests. (1) A1 on the mended build: the full
run finished at wrap-up with O1, O2, O3, O4, O6, O7, O8, O9, O10 and O11 all PASS; O5 (determinism lint) failed
only because the run had no acorn on the path it searches, and it passes when LEDGER_NODE_MODULES names the
ready-made start's node_modules (`LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules node
harness/determinism_lint.mjs --root REPO` exits 0, "0 in 122 simulation files"). Re-run A1 with that variable for
the clean record. (2) C5: `node test/oracles/C5/run.mjs DIST`, not yet run. (3) A like-for-like frame time before
and after the mends, which the CSS and key-handling changes should not move; A1-O2's tick budget passed on the
mended build.

Files that matter: lane/REPORT.md; test/oracles/J14/run.mjs and o1, o2, o3, o5 + lib.mjs; the mended files
above. Build was `node build.mjs --out /tmp/j14-dist2 --ready-start /home/claude/ready-start` (build
8a52457a764c); the build before the mends is 24b1aa03c480.

Checks I ran and their results: the four J14 oracles FAIL on build 24b1aa03c480 and PASS on 8a52457a764c, with
the numbers in lane/REPORT.md. A1 on 8a52457a764c: O1, O2, O3, O4, O6, O7, O8, O9, O10, O11 PASS; O5 passes
with the node_modules path above and failed without it. C5 not run. No page error in any J14 run.
