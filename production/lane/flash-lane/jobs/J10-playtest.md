# J10: exploratory play-testing of the built opening

Why: the build's tests check what each step promised. Players do other things. You play the opening the wrong way on purpose and write down what breaks, so faults are found now, while they are cheap.

The game as built: your copy (origin/stage-1-build: steps A1 to A6 and C5 are green: the start, Quay Street, walking off the ferry, talking to Sheila, saving and loading, the grade and the light). How to build and run it: build/CODEBASE-MAP.md, the ready-made start (your slice brief), and the harness (harness/: the play drivers in test/drivers/, harness/perturb.mjs for routes, harness/keyframes.mjs for pictures). Earlier verifiers' route notes: build/PROGRESS.md.

Play by driver scripts you write under lane/drivers/ (Playwright through the harness, on the stepped clock, seeds 1990 and 20261207). Try at least 30 different off-script things, for example: keys mashed during the ferry shot and dialogue; saving in the middle of a conversation, then loading; loading a save made in another place; walking into every wall and corner of Quay Street and the yard; going in and out of Mickey's door quickly many times; Escape at every screen; the window resized and the tab hidden and shown; two inputs at once; staying idle for a long time; pad and keys mixed; a save, a Continue, then the same again. Watch the console, the frame time, the game's own state (window.LEDGER), and the pictures.

Each fault: one entry in lane/FINDINGS-DRAFT.md: what you did (exact steps, seed), what happened, what should happen (cite the step block or blueprint line), how often (n of n runs), the evidence (console lines, state, and a small JPEG under lane/frames/ where a picture shows it), and how bad (blocks play, wrong, ugly, minor). Do not change game code.

Done: at least 30 things tried, each listed with its result (fault or fine) in lane/TRIED.md, and every fault written up.
