# LOOK-1 checked before it goes into the build

The verifier's record (job runner, 15 Dec 2026, model claude-opus-5-5). Brief: production/lane/openings/LOOK-1-CHECK.md.

The copy: origin/look-1 at 67b8a16c4 with origin/stage-1-build at 75deea06 merged in locally (clean, the log driver set first; never pushed), sparse on src data test harness build tools content production/lane production/specs production/previews/look-F01 ue-probe/perception-golden. Built with `node build.mjs --out DIST` from the ready-made start (assembled from the prototype page's 13 art files; ready_start.py: "ready-made start matches its manifest", exit 0): build f59bebd86254. Stage-1-build's head built the same way for the comparisons: build 5f6a5d317194 (C5b's). Trusted tools from origin/stage-1-build (harness, tools/lane/build, tools/lane/checkers) in /home/claude/trusted.

## Check 1: the read-only guard

`readonly_guard.py --base a3630a1c (merge base of look-1 and stage-1-build) --head origin/look-1`, from the trusted copy:
"GUARDED production/lane/blueprint/look/LOOK-1/HANDOFF.md: outside the builder's own paths; 1 guarded change". That is the one file the brief expects outside the builder's paths (the advisor moves it). Every other change is in src/ and data/ (16 files). Pass.
