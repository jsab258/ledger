# Stand, 29 December, hour 12.7 of 16

What stands
- `src/walker.js`: the walk. Stands, sets off, strolls, walks, turns (walking, half round, on the spot), stops, runs, stops out of a run, kerb, stairs up and down, door (`src/door.js`), looks round. No recording in it.
- `src/middle.js`: the person every short sheet starts from, the middle of all people measured (written by `tools/middle.py` out of `tools/crowd.json`).
- `src/people.js`: Frank, Ron, Rita, each a short sheet of numbers. A fresh helper told all three apart as grey figures, six films of six. `src/rig.js`: any other skeleton by one table of joints; `src/second.js`: an awkward one to prove it (`node tools/rigtest.mjs`).
- `index.html` + `page/`: the page. He walks at once; keyboard, pad, touch; three people and the second skeleton; compare button (code or recording). Not published yet.
- Chance persons for the blind test: `tools/pen.py`, `tools/person.py` throw them along the ways in which recorded people differ (`tools/crowd.json`), `tools/cast.mjs` picks the livelier 34 of 60; never taken from the recording they are shown beside.
- `METHOD.md`: how he works and how he joins the game. `doc/TRIALS.md`: every trial and round with its points.

Blind test, official rounds (two helpers each, both must take the code for the real person at least 4 times in 10)
- Round one: 3 and 3. Not passed. Round two: 6 and 6. **Passed.** Round three: 7 and 2. Not passed.
- Round four: films of hour 12.6, draws 437 and 438, being made.

Hours 11.5 to 12.7, after round three and a fresh critic on the whole
- Compared by number only what the test can show (`tools/winlife.py`): heads look at the floor on the spot and stay down; looks about are fewer in a stroll, more in standing; arms swing less in turns and come back slowly; left and right arm hang unlike; palms further back; the hips nod with the trunk out of a turn; feet swing out no further than people's; no step for a turn that is not coming.
- From standing he first turns, then goes: feet stay 23 cm apart at most (were 45).
- Out of a run the arms sink over a second; he is out of breath for a while.
- MEASURE: slide 0.9 cm at most but one case of 1.05 (Ron, stop out of a run: open), curves slow 100 %, ordinary 100, fast 99, run 86 (only three recorded runners), pad 17 to 83 thousandths of a second, a person costs 0.05 thousandths of a second.

Next
1. Round four, and more until two rounds pass or hour 14.5. 2. The door (he stands too close, the arm is stretched too early), Frank's and Ron's elbows, hands of the figure. 3. MEASURE once more into doc/MEASURE.md. 4. REPORT.md, page tested and published.

Commands
- Films to look at: `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` ; three people: `node tools/three.mjs out.mp4 front walk` ; second skeleton: `node tools/rigfilm.mjs out.mp4 fq walk`
- Clean the recordings for the comparison: `python3 tools/real.py DIR 35_01 02_01 ...` ; the code on their paths: `node tools/follow.mjs DIR OUT 2`
- Ruler: `python3 tools/measure.py doc/MEASURE.md` (or `ONLY="curves"`, `slide`, `times`, `pad`) ; what tells them apart: `python3 tools/judge.py OUT 2 walk` (or `run`, `turn`), `python3 tools/tell.py OUT 2 walk 40`
- Chance persons: `python3 tools/person.py 60` (legs, 20 minutes), then `python3 tools/pen.py 60` (handwriting, 1 minute), then `python3 tools/middle.py`
- Ten pairs by lot: `node tools/blind.mjs DIR OUTDIR KEY.json 5 $(node tools/draw.mjs 101 DIR)`
- The round on the quay without pictures: `node tools/roundtest.mjs` ; the page in a browser: `node tools/pagetest.mjs OUTDIR`
