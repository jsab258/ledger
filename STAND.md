# Stand, 28 December, hour 4.8 of 16

What stands
- `src/walker.js`: the walk. Stands, sets off, strolls, walks, turns (walking, half round, on the spot), stops, runs, stops out of a run, kerb, stairs up and down, door (`src/door.js`), looks round. No recording in it.
- `src/people.js`: Frank, Ron, Rita, each a short sheet of numbers. `src/rig.js`: any other skeleton by one table of joints; `src/second.js`: an awkward one to prove it (`node tools/rigtest.mjs`).
- `index.html` + `page/`: the page. He walks at once; keyboard, pad, touch; three people and the second skeleton; compare button (code or recording). Not published yet.
- `tools/pen.py`, `tools/person.py`: chance persons for the blind test, thrown along the ways in which recorded people differ (`tools/crowd.json`); never taken from the recording they are shown beside.
- Trials 1 and 2 (not official): `doc/TRIALS.md`. Trial 1: 10 of 10 and 0 of 10. Trial 2: 0 and 0 of 10. Since then rebuilt: handwriting of trunk and arms, unequal sides, feet that come down braked, shoes that keep clear of each other, a shoe that rolls over its tip, first steps, more difference from step to step.

Being worked on
- Steps and kerbs suffered from the rebuild (the foot changed its mind half way): `aim`, `settle`.
- New chance persons with the new shoe are being drawn.

Next
1. Fresh critic. 2. Trial 3. 3. Helper tells the three people apart. 4. Two official rounds. 5. METHOD.md, REPORT.md, publish the page.

Commands
- Films to look at: `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` ; three people: `node tools/three.mjs out.mp4 front walk` ; second skeleton: `node tools/rigfilm.mjs out.mp4 fq walk`
- Clean the recordings for the comparison: `python3 tools/real.py DIR 35_01 02_01 ...` ; the code on their paths: `node tools/follow.mjs DIR OUT 2`
- Ruler: `python3 tools/measure.py doc/MEASURE.md` (or `ONLY="curves"`, `slide`, `times`, `pad`) ; what tells them apart: `python3 tools/tell.py OUT 2 walk 40`, `python3 tools/posture.py OUT 2 walk 24`
- Chance persons: `python3 tools/person.py 60` (legs, 20 minutes), then `python3 tools/pen.py 60` (handwriting, 1 minute)
- Ten pairs by lot: `node tools/blind.mjs DIR OUTDIR KEY.json 5 $(node tools/draw.mjs 101 DIR)`
- The round on the quay without pictures: `node tools/roundtest.mjs` ; the page in a browser: `node tools/pagetest.mjs OUTDIR`
