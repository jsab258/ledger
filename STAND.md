# Stand, 28 December, hour 11.2 of 16

What stands
- `src/walker.js`: the walk. Stands, sets off, strolls, walks, turns (walking, half round, on the spot), stops, runs, stops out of a run, kerb, stairs up and down, door (`src/door.js`), looks round. No recording in it.
- `src/middle.js`: the person every short sheet starts from, the middle of all people measured (written by `tools/middle.py` out of `tools/crowd.json`).
- `src/people.js`: Frank, Ron, Rita, each a short sheet of numbers. A fresh helper told all three apart as grey figures, six films of six. `src/rig.js`: any other skeleton by one table of joints; `src/second.js`: an awkward one to prove it (`node tools/rigtest.mjs`).
- `index.html` + `page/`: the page. He walks at once; keyboard, pad, touch; three people and the second skeleton; compare button (code or recording). Not published yet.
- Chance persons for the blind test: `tools/pen.py`, `tools/person.py` throw them along the ways in which recorded people differ (`tools/crowd.json`), `tools/cast.mjs` picks the livelier 34 of 60; never taken from the recording they are shown beside.
- `METHOD.md`: how he works and how he joins the game. `doc/TRIALS.md`: every trial and round with its points.

Round one (official, films of hour 10.1): 3 of 10 and 3 of 10. Not passed (four each needed). Trials before it (not official): 10 and 0, 0 and 0, 1 and 2, 3 and 4 of 10.

Hours 10.5 to 11.2, after what round one and a fresh critic named
- Standing: feet never drawn up in line, straighter knees, hanging arms, no leaning to one side, no step that leads nowhere; he stands whenever his way is still for half a second; a drift of a hand's breadth is taken by the hips.
- Knees no longer give twice in one step; no foot hangs in the air; the foot comes down from outside on its outer edge; the ankle is back sooner in the swing; no knee folds higher than people's.
- Turns: the head always goes first (24 degrees ahead of the hips, people 11, 80 of 100 between -9 and 38), stays more upright, no foot lands far inwards.
- MEASURE now: planted feet slide 0.87 cm at most in 13 kinds of movement; curves inside people's: slow 100 %, ordinary 100, fast 97, run 73 (only three recorded runners).

Being worked on
- Round two (official): draws 433 and 434, state of hour 11.2, two fresh helpers.

Next
1. What round two names; round three and so on until two rounds pass or hour 14.5. 2. MEASURE once more into doc/MEASURE.md. 3. REPORT.md, page tested and published.

Commands
- Films to look at: `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` ; three people: `node tools/three.mjs out.mp4 front walk` ; second skeleton: `node tools/rigfilm.mjs out.mp4 fq walk`
- Clean the recordings for the comparison: `python3 tools/real.py DIR 35_01 02_01 ...` ; the code on their paths: `node tools/follow.mjs DIR OUT 2`
- Ruler: `python3 tools/measure.py doc/MEASURE.md` (or `ONLY="curves"`, `slide`, `times`, `pad`) ; what tells them apart: `python3 tools/judge.py OUT 2 walk` (or `run`, `turn`), `python3 tools/tell.py OUT 2 walk 40`
- Chance persons: `python3 tools/person.py 60` (legs, 20 minutes), then `python3 tools/pen.py 60` (handwriting, 1 minute), then `python3 tools/middle.py`
- Ten pairs by lot: `node tools/blind.mjs DIR OUTDIR KEY.json 5 $(node tools/draw.mjs 101 DIR)`
- The round on the quay without pictures: `node tools/roundtest.mjs` ; the page in a browser: `node tools/pagetest.mjs OUTDIR`
