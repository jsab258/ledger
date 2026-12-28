# Stand, 28 December, hour 10.1 of 16

What stands
- `src/walker.js`: the walk. Stands, sets off, strolls, walks, turns (walking, half round, on the spot), stops, runs, stops out of a run, kerb, stairs up and down, door (`src/door.js`), looks round. No recording in it.
- `src/middle.js`: the person every short sheet starts from, the middle of all people measured (written by `tools/middle.py` out of `tools/crowd.json`).
- `src/people.js`: Frank, Ron, Rita, each a short sheet of numbers. `src/rig.js`: any other skeleton by one table of joints; `src/second.js`: an awkward one to prove it (`node tools/rigtest.mjs`).
- `index.html` + `page/`: the page. He walks at once; keyboard, pad, touch; three people and the second skeleton; compare button (code or recording). Not published yet.
- `tools/pen.py`, `tools/person.py`: chance persons for the blind test, thrown along the ways in which recorded people differ (`tools/crowd.json`); never taken from the recording they are shown beside.
- `METHOD.md`: how he works and how he joins the game.
- Trials 1 to 4 (not official), `doc/TRIALS.md`. Code taken for the real one: trial 1, 10 and 0 of 10; trial 2, 0 and 0; trial 3, 1 and 2; trial 4, 3 and 4 (some of these points came from faults in our clean-up of the recordings; mended since).

Hours 8.3 to 10.1
- Trial 4 saw jumps from one picture to the next. All were counted and traced: a jerk at every lift-off (the foot was led by the shin of the picture before), hips jumping at stops, feet that twisted as they landed. 2600 jerks in half an hour of film before, about 700 now; the worst jump of the hips 44 mm before, 3 now.
- The recordings: floors levelled, knees steadied, single flips of hands and arms calmed (`tools/real.py`), so that no point is won by a fault of the measuring.
- Turns: the foot turns about the tip of the toe once the ball is up; inner and outer foot point into the bend as far as people's; chance persons have habits of their own in turns (arms, twist, head).
- Brisk walkers fling their arms; legs never snap straight.
- MEASURE now: planted feet slide 0.9 cm at most in 13 kinds of movement; start 0.60 to 1.13 s, stop 0.70 to 1.10, quarter turn 0.92 to 1.05, half turn 1.77 to 1.85, all inside people's.
- The judge made of numbers knows the walks 7 times in 10 (5 is guessing), the runs 5 in 10, the turns 8 in 10.

Being worked on
- Round one (official): films by lot, draws 431 and 432, two fresh helpers.

Next
1. What round one names. 2. A helper tells Frank, Ron and Rita apart as grey figures. 3. Round two. 4. MEASURE once more, REPORT.md, publish the page.

Commands
- Films to look at: `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` ; three people: `node tools/three.mjs out.mp4 front walk` ; second skeleton: `node tools/rigfilm.mjs out.mp4 fq walk`
- Clean the recordings for the comparison: `python3 tools/real.py DIR 35_01 02_01 ...` ; the code on their paths: `node tools/follow.mjs DIR OUT 2`
- Ruler: `python3 tools/measure.py doc/MEASURE.md` (or `ONLY="curves"`, `slide`, `times`, `pad`) ; what tells them apart: `python3 tools/judge.py OUT 2 walk` (or `run`, `turn`), `python3 tools/tell.py OUT 2 walk 40`
- Chance persons: `python3 tools/person.py 60` (legs, 20 minutes), then `python3 tools/pen.py 60` (handwriting, 1 minute), then `python3 tools/middle.py`
- Ten pairs by lot: `node tools/blind.mjs DIR OUTDIR KEY.json 5 $(node tools/draw.mjs 101 DIR)`
- The round on the quay without pictures: `node tools/roundtest.mjs` ; the page in a browser: `node tools/pagetest.mjs OUTDIR`
