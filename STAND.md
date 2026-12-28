# Stand, 28 December, hour 8.3 of 16

What stands
- `src/walker.js`: the walk. Stands, sets off, strolls, walks, turns (walking, half round, on the spot), stops, runs, stops out of a run, kerb, stairs up and down, door (`src/door.js`), looks round. No recording in it.
- `src/middle.js`: the person every short sheet starts from, the middle of all people measured (written by `tools/middle.py` out of `tools/crowd.json`).
- `src/people.js`: Frank, Ron, Rita, each a short sheet of numbers. `src/rig.js`: any other skeleton by one table of joints; `src/second.js`: an awkward one to prove it (`node tools/rigtest.mjs`).
- `index.html` + `page/`: the page. He walks at once; keyboard, pad, touch; three people and the second skeleton; compare button (code or recording). Not published yet.
- `tools/pen.py`, `tools/person.py`: chance persons for the blind test, thrown along the ways in which recorded people differ (`tools/crowd.json`); never taken from the recording they are shown beside.
- `METHOD.md`: how he works and how he joins the game.
- Trials 1 to 3 (not official): `doc/TRIALS.md`. Code taken for the real one: trial 1, 10 of 10 and 0 of 10; trial 2, 0 and 0 of 10; trial 3, 1 and 2 of 10 (the run both times).

Since then
- The recordings floated one to two centimetres over the floor; they stand on it now (`tools/real.py`).
- `tools/judge.py`: a judge made of numbers. It learns from 38 recorded walks and the code's walks what tells them apart. At first it knew 9 of 10 walks, now 5 to 6 of 10 (5 is guessing). In turns it still knows 9 of 10.
- The legs are fitted on the very paths of the recorded people (`tools/followfit.py`).
- Balance: he strayed metres from his way in one run out of ten; causes found and mended, `tools/stray.mjs` tests it on 852 ways.
- Setting off and stopping: his speed now follows people's to a few centimetres a second (`src/follow.js`: `crisp`), first steps as quick as theirs.
- Standing: hips over the front of the foot as people's, livelier, looks round further, shoulders level (`tools/standing.py`).

- What trial 3 named and what was done: a jerk at every push-off (the hips fell 5 mm for one picture: gone); toes slid sideways at push-off (gone); an arm that stood off the body (gone); first step without the arm (mended); a bend at a run taken upright (mended); standing stiff, leaning back on bent knees (mended).

Since hour 7.7
- Variety from stride to stride as people have it; sink and rebound at each landing; setting off with the weight first; the head goes 17 degrees ahead in a turn; the head tilts into it; quieter trunk when standing. Setting off takes 0.57 to 1.07 s (people 0.55 to 1.55), before 1.4.
- The judge made of numbers now knows the walks 6 times in 10 (5 is guessing), the runs 6 in 10, the turns still 9 in 10.

Being worked on
- Trial 4 (films made at hour 8.3, new draws 421 and 422).

Next
1. What trial 4 names. 2. Frank, Ron, Rita on top of the middle person; a helper tells them apart. 3. Two official rounds. 4. MEASURE once more, REPORT.md, publish the page.

Commands
- Films to look at: `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` ; three people: `node tools/three.mjs out.mp4 front walk` ; second skeleton: `node tools/rigfilm.mjs out.mp4 fq walk`
- Clean the recordings for the comparison: `python3 tools/real.py DIR 35_01 02_01 ...` ; the code on their paths: `node tools/follow.mjs DIR OUT 2`
- Ruler: `python3 tools/measure.py doc/MEASURE.md` (or `ONLY="curves"`, `slide`, `times`, `pad`) ; what tells them apart: `python3 tools/judge.py OUT 2 walk` (or `run`, `turn`), `python3 tools/tell.py OUT 2 walk 40`
- Chance persons: `python3 tools/person.py 60` (legs, 20 minutes), then `python3 tools/pen.py 60` (handwriting, 1 minute), then `python3 tools/middle.py`
- Ten pairs by lot: `node tools/blind.mjs DIR OUTDIR KEY.json 5 $(node tools/draw.mjs 101 DIR)`
- The round on the quay without pictures: `node tools/roundtest.mjs` ; the page in a browser: `node tools/pagetest.mjs OUTDIR`
