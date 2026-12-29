# Stand, 29 December, hour 15.7 of 16

What stands
- `src/walker.js`: the walk. Stands, sets off, strolls, walks, turns (walking, half round, on the spot), stops, runs, stops out of a run, kerb, stairs up and down, door (`src/door.js`), looks round. No recording in it.
- `src/middle.js`: the person every short sheet starts from, the middle of all people measured (written by `tools/middle.py` out of `tools/crowd.json`).
- `src/people.js`: Frank, Ron, Rita, each a short sheet of numbers. A fresh helper told all three apart as grey figures, six films of six. `src/rig.js`: any other skeleton by one table of joints; `src/second.js`: an awkward one to prove it (`node tools/rigtest.mjs`).
- `index.html` + `page/`: the page, private: https://claude.ai/artifact/CpxhRSoCCbjnxYnjgy1Mjg . He walks at once; keyboard, pad, touch; three people and the second skeleton; compare button (code or recording).
- Chance persons for the blind test: `tools/pen.py`, `tools/person.py` throw them along the ways in which recorded people differ (`tools/crowd.json`), `tools/cast.mjs` picks the livelier 34 of 60; never taken from the recording they are shown beside.
- `films/`: `round-hour15.mp4` (the page itself, Frank goes his whole round by himself), `door-hour15.mp4`, `three-hour15.mp4` (Rita, Ron, Frank side by side).
- `REPORT.md`: half a page. `METHOD.md`: how he works and how he joins the game. `doc/TRIALS.md`: every trial and round with its points. `doc/MEASURE.md`: the measuring.

Blind test, official rounds (two helpers each, both must take the code for the real person at least 4 times in 10)
- One: 3 and 3, no. Two: 6 and 6, **passed**. Three: 7 and 2, no. Four: 5 and 5, **passed**. Five: 5 and 4, **passed**. Together 46 of 100.

Hours 12.7 to 14.3
- Every stride differs from the one before as much as people's do; glances while walking; the run's arms, rhythm and landing fitted to the three recorded runners (curves 98 % inside).
- Hard play on the pad (ten minutes of random wishes a person): no more footprints three metres ahead, no squatting, no walking crabwise. Jerks from 5 to under 1 a minute.
- He ran through walls and rails. Now walls bend his way as far as he looks ahead (`mind`, `hold` in `page/world.js`), no footprint lands beyond one, and a runner slows down before steps.

Hours 14.6 to 15.7, after two looks by fresh helpers (tables at the end of `doc/TRIALS.md`; the second found nothing broken)
- The door is new: he looks at the handle, stands before it, presses it down, pushes, and the leaf swings clear of him. 108 ways through it, slow to running, from both sides; and he may turn round and come straight back.
- Setting off into a run goes in one piece, a quarter of a second quicker. A turn round at a run no longer ends in a hop.
- Wrists of the three no longer flap more than any measured person's; heads stay level (`wrist`, `headTilt` in the sheets).
- On steps he brings his feet together when he stops.
- No step costs more than 0.3 thousandths any more, on steps too (it was up to 0.95 where a foot goes over an edge): lost ways are dropped at once, not a joint moves differently for it. The page lets a second man walk the round unseen at the start, so that the browser has the code ready.
- Every joint inside the spread of people at every point of the stride, slow, ordinary and fast; the ruler now averages fifteen walks of the code instead of three.
- Setting off from standing he takes as long as people who walk at that speed (1.0 seconds; half of his starts took 0.6).
- The open leaf of the door is a wall (`door.solid`): he no longer walks through it sideways.
- The camera closes in calmly while his hand is at the door and sees wider when it is near; it rises on the way down the steps.

Next, if somebody goes on
1. What is still told apart most often: the brisk walk, the run, standing about (2 of 8 each). The head is too still there, and in the run every step is like the last.
2. More recordings of runners (there are three) and of people who stand about (two) would help more than any formula.
3. Running up steps does not exist: he walks them. He cannot pull a door open. Second hand, carrying things, sitting: not begun.
4. The blind test judged the code of hour 13.5 on a flat floor with the way known. What came after (pad, door, steps, wrists and heads of the three) was judged by two helpers in pictures, and by number.

Commands
- Open the page here: `python3 -m http.server 8000`, then http://localhost:8000/ (it needs a server because it loads modules)
- Films to look at: `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` ; three people: `node tools/three.mjs out.mp4 front walk` ; second skeleton: `node tools/rigfilm.mjs out.mp4 fq walk`
- Clean the recordings for the comparison: `python3 tools/real.py DIR` (all of them, 15 seconds) ; the code on their paths: `node tools/follow.mjs DIR OUT 2`
- Ruler: `python3 tools/measure.py doc/MEASURE.md` (or `ONLY="curves"`, `slide`, `times`, `pad`) ; what tells them apart: `python3 tools/judge.py OUT 2 walk` (or `run`, `turn`), `python3 tools/tell.py OUT 2 walk 40`
- Chance persons: `python3 tools/person.py 60` (legs, 20 minutes), then `python3 tools/pen.py 60` (handwriting, 1 minute), then `python3 tools/middle.py`
- Ten pairs by lot: `node tools/blind.mjs DIR OUTDIR KEY.json 5 $(node tools/draw.mjs 101 DIR)`
- The round on the quay without pictures: `node tools/roundtest.mjs` ; the page in a browser: `node tools/pagetest.mjs OUTDIR` ; the round as a film: `SIZE=640x360 CRF=30 node tools/roundfilm.mjs out.mp4 frank 74`
- Hard play, many minutes of random wishes: `node tools/wild.mjs 6 wild 10` ; the same among walls and steps: `node tools/walls.mjs 16` ; to and fro through the door: `node tools/doorplay.mjs` ; what a step costs on the whole round: `node tools/cost.mjs`
