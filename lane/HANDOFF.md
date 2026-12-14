status: done

What I did: applied the advisor's ruling of 14 Dec 2026 in src/ui.js: Home and End now land on the first and last
panel item that does not own the page keys, on the same filtered list as PageUp and PageDown, and a menu whose
every item owns them leaves focus where it is. Changed J14-O5's Home and End (and PageUp's) expectations to the
first and last non-owning item with a comment citing the ruling and saying it is the advisor's change, not a
softening, and nothing else in the test. Rewrote J16-O5 as the named case: Home then PageDown on Settings lands
on a non-owning item and pages the panel, and added the all-owning menu check; updated the J16 README.

What is next: nothing for J16c; the brief's done line is met and the branch can go to the reviewer.

Files that matter: src/ui.js (panel page-key block); test/oracles/J14/o5-page-keys.mjs;
test/oracles/J16/o5-home-pagedown.mjs; test/oracles/J16/README.md; lane/REPORT.md (one line per task, before
and after runs, real three-dot stat); lane/TASKS.md.

Checks I ran and their results: before build origin/flash-lane/J16b (3083d1a4a), bundle 867723797b1a; after
build this branch, bundle 4196634f66a9; both built with node build.mjs --out SCRATCH --ready-start
/home/claude/ready-start, exit 0. J16 on before: PASS O1 to O4, FAIL O5, exit 1. J16 on after: PASS O1 to O5,
exit 0. J14 on before: PASS O1 to O3, FAIL O5, exit 1. J14 on after: PASS O1, O2, O3, O5, exit 0. J16-O5 fails
on J16b and passes here, as the brief asks; J14-O5 passes here.
