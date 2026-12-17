# LEDGER's AI playtester

His ruling of 17 Dec 2026: every lab is played by an AI tester as if it were him, rigorously, and only when the tester rates it good does he play it. This folder is that tester. It plays a lab of a built game through the game's own test door, the way he plays: a PS5 DualSense first (as the door's stubbed pad), the keyboard and mouse second. It ends in one word: GOOD TO PLAY or NOT YET.

## Run it

From the game's source folder (the stage-1-build checkout the game was built from):

    node production/lane/playtest/playtest.mjs --dist DIST --lab drive --out OUTDIR
    node production/lane/playtest/playtest.mjs --dist DIST --lab walk --out OUTDIR

Options: `--src DIR` (the game's source, if not the current folder: it needs `harness/` and `data/`), `--seed N` (1990 by default), `--minutes N` (free play, 3 by default when the model runs), `--no-model` (machine checks and the checklist only), `--stub-model` (a scripted fake model, no key, no money: proves the model chain), `--plant` (puts a magenta "PLACEHOLDER TEXT" box on screen, the planted fault the judge must report), `--quick` (one pass at each edge in the yard; in the walking lab four edges a drill and 35 s for a drill's cues), `--report-from OUTDIR` (writes OUTDIR's REPORT.md again from its run.json), `--only a,b` (some scripts), `--budget 10` (US$ for the model layer), `--list FILE` (another owner's list).

A fault can be played again exactly: `node production/lane/playtest/playtest.mjs --replay OUTDIR/replays/P01-cab-under-ground.json --dist DIST`. The replay opens a fresh page on the same seed, makes the same presses at the same logic steps, stops where the fault was found and saves a picture beside the replay file.

Needs Node 22 or later and Playwright's Chromium (software WebGL, `--use-angle=swiftshader`). The model layer needs the key in the environment variable LEDGER_CLAUDE_KEY; it is read in one function only (`lib/model.mjs` callClaude) and never printed, logged or written.

## What it does

1. Machine checks, no model, inside the page (`lib/probe.js`), after every logic step and every drawn frame:
   - the cab's wheels against the drawn ground under them (a face-by-face index of every mesh the game marks as ground or water): more than 0.15 m under it is "the cab sinks into the ground", all four wheels 0.6 m over it is "floats"; Frank's feet the same;
   - the cab's body, Frank or the camera inside a building, a lamp post, a bollard or a phone box of data/map.json;
   - sudden height jumps of the cab, Frank or the camera between two drawn frames;
   - stuck: where a script holds the controls and expects movement, nothing moved for 3 s;
   - values that are not numbers, a runaway speed, an all-black picture, errors the page reports;
   - the words on screen: a keyboard key or an Xbox name ("pad Y", "Press E", RT) while on the pad, words over other words or off the screen (ported from the prototype's playtester);
   - the cab's own model, looked over once a session: plain boxes (eight corners and nothing else) inside the glass line, where a player sees them through the windows (three or more is a fault: placeholder seats), and big flat near-black faces standing low at either end (a slab under a bumper);
   - the time of each logic step and each drawn frame (measured and shown; on a software renderer they are not judged).
   Each trip records the step, a picture, and the input recording that led there (the replay file).
2. The player's checklist (`lib/checklist.mjs`), as input scripts through the door, each from the title on a fresh page:
   - Driving yard: throttle, steering, brake, reverse and handbrake on the pad and on the keys; Reset; the camera on the right stick at rest, while driving and all the way round, up and down, and by the mouse; getting out and in by the pad and by the key the prompt shows, on flat ground, on a slope and against a wall; pause and resume; save and reload mid-drive; every button mashed; everything held at once; then every edge of the yard and its surroundings, each driven at head-on at full throttle, the slopes, rises, kerbs and yard edges also at low speed from 45 degrees, the walls, things and water's edge also tail first, and each time backing away (which must move).
   - Walking lab: the pad check page (every button must light its glyph); each drill done properly by following its own cues on the pad (it must say complete), the camera all round by the right stick and by the mouse, then done badly (backwards, spinning, Reset mid-way, which must put him back at the start), then the walls, corners, doors, kerbs and slopes near the drill's start, run or walked into and walked away from.
   - The cab gets to each edge by a route round the buildings and the water (a grid search over data/map.json's built plots and water), then makes its run-up of 22 m from the first side with a clear straight run in.
   - The edges are derived, not hand-placed (`lib/edges.mjs`): the yard's sides from data/labs.json; slopes and rises from a scan of the drawn ground; kerbs from the roads' kerb upstands; buildings from the built plots' outlines; the water's edge from the quay edges; posts, bollards and phone boxes from the map. A later lab gets its own list from the same rules.
3. The owner's list (`checks/drive.txt`, `checks/walk.txt`): one plain line a check, so every fault he finds that the tester missed becomes a permanent check. Verbs: `never-say` (words that must never show), `ground` (the sink tolerance), `camera-stick` and `camera-mouse` (in the cab at rest, driving, or on foot; "full" means all the way round), `get-out` (by pad or keys, on flat ground, a slope or against a wall), `drive-at` (an edge kind the edges script must include), `look` (a fixed view put to the judge with a question, for faults only eyes can see). The file's own head line says the format.
4. The model layer (`lib/model.mjs`, Claude Messages API): keyframes at about one a second of game time (1280 by 720), four at a time, each with a short readout, screened by claude-sonnet-5-5 as a demanding player; every candidate fault, the owner's "look" pictures and the free player's suspicions go to claude-opus-5-5, which says whether a player would notice it; claude-opus-5-5 gives the final verdict. The free player (claude-sonnet-5-5) plays a few minutes of game time choosing the next two seconds of input from the picture and the state, aiming to break things, with the machine checks running. Only text blocks are read (both models think first; max_tokens leaves room for it); a refusal or an answer cut off at max_tokens is reported, never guessed at. Every answer's usage is counted at US$4 and US$20 a million tokens in and out for Opus, US$3 and US$15 for Sonnet, and the layer stops at the budget (US$10 by default) and says so.

## The report

OUTDIR/REPORT.md, verdict first, in plain words: each fault with one picture, where on the map, how often, what the player was doing, and how to replay it; then the camera's measured turns, the speed figures, what was played. OUTDIR/faults.json holds the same for machines. Pictures are JPEGs under 300 KB in OUTDIR/pictures; replays in OUTDIR/replays; keyframes in OUTDIR/keyframes. Any machine-check fault, or any fault the Opus judge calls real, makes it NOT YET. Where the tester's own script broke, the report says so apart and does not count it against the game; the game's page crashing under play is a fault (with its replay), marked to be replayed on a real graphics card.

## Limits

- The mouse is not wired to the door (src/door.js takes only the keyboard and the pad). The mouse checks use the browser's own mouse (Playwright), recorded with their step like every press. Owed by the game: a mouse device on door.press (move by dx, dy; button down and up).
- The pad's triggers are buttons on the door (down is fully pressed), so a light throttle is pulsed.
- Ground is what the game marks as ground (material.userData.ground) or water; a drivable surface drawn without that mark would read as no ground.
- Looks (placeholder boxes, slabs, ugly parts) are for the judge: with --no-model their pictures are kept and listed, not judged.
- Swiftshader is slow (seconds a frame on the town), so the picture is drawn only when needed: about once a game second for the drawn checks and for every picture; the logic-step checks run on every step regardless (the game's own LEDGER_NORENDER switch, set between pictures). A full drive run is about 30 minutes; with the model add the screening calls and the free play.
- The eye's exposure (the game's eye adaptation) measures only when a picture is drawn; in a run that is about once a game second, so a black picture in the first seconds of a dark scene can be the eye still adapting. A replay draws after every 15 steps and shows the picture as a player would see it: replay a black-frame fault before trusting it.
- The harness's own reads (harness/reads/reads.js) are not installed: the tester reads the words and the picture's darkness itself. reads.js keeps a tap on every sound node it has seen and samples them all every 20 ms; with it installed, a walking run's page grew past 2 GB and slowed. Whether that is what crashed the page is not proven (the page also crashed without it, below).
- The walking lab's Pace drill crashed the page twice, at the same action (Reset, then walking backwards with the camera spinning), with and without the harness's reads. The replay file is in the report; it is reported as a page crash to be replayed on a real graphics card before it is blamed on the game.
- One run at a time on a machine with 8 GB: two software-rendered pages at once ran out of memory here.
- Earlier work reused: the prototype's playtester (tools/lane/prototype/playtester on stage-1-build) for the words' layout check, seeded runs and the report's shape; not its way of moving Tom (it set his position in straight lines through walls). This tester moves only by the door's pad and keys.
