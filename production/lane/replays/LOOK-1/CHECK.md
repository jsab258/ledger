# LOOK-1 checked before it goes into the build

The verifier's record (job runner, 15 Dec 2026, model claude-opus-5-5). Brief: production/lane/openings/LOOK-1-CHECK.md.

The copy: origin/look-1 at 67b8a16c4 with origin/stage-1-build at 75deea06 merged in locally (clean, the log driver set first; never pushed), sparse on src data test harness build tools content production/lane production/specs production/previews/look-F01 ue-probe/perception-golden. Built with `node build.mjs --out DIST` from the ready-made start (assembled from the prototype page's 13 art files; ready_start.py: "ready-made start matches its manifest", exit 0): build f59bebd86254. Stage-1-build's head built the same way for the comparisons: build 5f6a5d317194 (C5b's). Trusted tools from origin/stage-1-build (harness, tools/lane/build, tools/lane/checkers) in /home/claude/trusted.

## Check 1: the read-only guard

`readonly_guard.py --base a3630a1c (merge base of look-1 and stage-1-build) --head origin/look-1`, from the trusted copy:
"GUARDED production/lane/blueprint/look/LOOK-1/HANDOFF.md: outside the builder's own paths; 1 guarded change". That is the one file the brief expects outside the builder's paths (the advisor moves it). Every other change is in src/ and data/ (16 files). Pass.

## Check 6: review 9's finding against C5b (the picture not redrawn at control after New game)

The oracle: amend/test/oracles/C5b/f1-picture-at-control.mjs (to go in as test/oracles/C5b/f1-picture-at-control.mjs; run `node test/oracles/C5b/f1-picture-at-control.mjs DIST`). Each seed, three trials: launch; wait until a frame of the title has been drawn (the harness's camera() frame count for the world scene moves); Enter, one tick, Escape, single ticks until control() says movesFrank; then, after two animation frames and no more, the world must have been drawn since Enter (that frame count moved on); read again two steps later; no page error. Waiting for a title frame first takes the machine's clock out of it: the stepped clock rests 250 to 800 ms after each drawn frame, so on a fast or slow machine the fault shows or hides by chance unless the keys come inside that rest. Two earlier drafts were thrown away on the way: a camera-to-Frank distance (the harness's camera() reads the live camera object, and the play camera starts 24 m off at the landing's high view, so it judged nothing) and a sync on a ferry-shot frame (the ferry shot's last frame already shows the landing, so it hid the fault).

| Build | Seed 1990 trials | Seed 20261207 trials | At control | Two steps later |
|---|---|---|---|---|
| stage-1-build head (5f6a5d317194) | fail, fail, fail | fail, fail, fail | no world frame drawn since Enter (frame 89 to 91 before and after); the screen still shows the title's backdrop street with the save notice over it (pictures/check6-head-1990-at-control.jpg), review 9's picture exactly | drawn (passes on this machine; review 9's machine saw the fault here too) |
| LOOK-1 copy (f59bebd86254) | pass, pass, pass | pass, pass, pass | drawn at once (frame 90 to 94 before, 96 to 99 after); Frank on the landing (pictures/check6-look1-1990-at-control.jpg) | drawn |

No page error in any trial. Records: check6-head.json, check6-look.json. Red on the head, green on the copy: LOOK-1's mend (src/main.js lookAfterSteps, turnNow) holds. Pass.
