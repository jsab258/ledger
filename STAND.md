# Stand, 28 December, hour 5.8 of 16

What stands
- `src/walker.js`: the walk. Stands, sets off, strolls, walks, turns (walking, half round, on the spot), stops, runs, stops out of a run, kerb, stairs up and down, door (`src/door.js`), looks round. No recording in it.
- `src/middle.js`: the person every short sheet starts from, the middle of all people measured (written by `tools/middle.py` out of `tools/crowd.json`).
- `src/people.js`: Frank, Ron, Rita, each a short sheet of numbers. `src/rig.js`: any other skeleton by one table of joints; `src/second.js`: an awkward one to prove it (`node tools/rigtest.mjs`).
- `index.html` + `page/`: the page. He walks at once; keyboard, pad, touch; three people and the second skeleton; compare button (code or recording). Not published yet.
- `tools/pen.py`, `tools/person.py`: chance persons for the blind test, thrown along the ways in which recorded people differ (`tools/crowd.json`); never taken from the recording they are shown beside.
- `METHOD.md`: how he works and how he joins the game.
- Trials 1 and 2 (not official): `doc/TRIALS.md`. Trial 1: 10 of 10 and 0 of 10. Trial 2: 0 and 0 of 10.

Since then
- The recordings floated one to two centimetres over the floor; they stand on it now (`tools/real.py`).
- `tools/judge.py`: a judge made of numbers. It learns from 38 recorded walks and the code's walks what tells them apart. At first it knew 9 of 10 walks, now 7 of 10 (5 would be guessing).
- Rebuilt after what it said: the heel gives by a centimetre, the knee is nearly straight before the foot lands, the free foot hangs turned out, hips and small of the back sway as people's do, steps are narrower, runners carry their weight over the standing foot.

Being worked on
- `tools/followfit.py`: the legs are fitted on the very paths of the recorded people, slow, ordinary and brisk together.

Next
1. Fresh critic and trial 3. 2. Helper tells the three people apart. 3. Two official rounds. 4. MEASURE once more, REPORT.md, publish the page.

Commands
- Films to look at: `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` ; three people: `node tools/three.mjs out.mp4 front walk` ; second skeleton: `node tools/rigfilm.mjs out.mp4 fq walk`
- Clean the recordings for the comparison: `python3 tools/real.py DIR 35_01 02_01 ...` ; the code on their paths: `node tools/follow.mjs DIR OUT 2`
- Ruler: `python3 tools/measure.py doc/MEASURE.md` (or `ONLY="curves"`, `slide`, `times`, `pad`) ; what tells them apart: `python3 tools/judge.py OUT 2 walk` (or `run`, `turn`), `python3 tools/tell.py OUT 2 walk 40`
- Chance persons: `python3 tools/person.py 60` (legs, 20 minutes), then `python3 tools/pen.py 60` (handwriting, 1 minute), then `python3 tools/middle.py`
- Ten pairs by lot: `node tools/blind.mjs DIR OUTDIR KEY.json 5 $(node tools/draw.mjs 101 DIR)`
- The round on the quay without pictures: `node tools/roundtest.mjs` ; the page in a browser: `node tools/pagetest.mjs OUTDIR`
