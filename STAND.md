# Stand, 28 December, hour 3.2 of 16

What stands
- `src/walker.js`: the walk. Stands, sets off, strolls, walks, turns (walking, half round, on the spot), stops, runs, stops out of a run, kerb, stairs up and down, door (`src/door.js`), looks round. No recording in it.
- `src/people.js`: Frank, Ron, Rita, each a short sheet of numbers. `src/rig.js`: any other skeleton by one table of joints; `src/second.js`: an awkward one to prove it (`node tools/rigtest.mjs`: 0.000 mm off).
- `index.html` + `page/`: the page. He walks at once; keyboard, pad, touch; three people and the second skeleton; compare button (code or recording). Not published yet.
- Measured: planted feet slide under 1 cm everywhere (95 of 100 readings under 0.3 cm); slow and ordinary walk 100 % inside the spread of people, fast 97 %, run 68 % (only three runners were recorded).
- Trial 1 (not official): one helper took the code for the real person 10 times of 10, the other 0 of 10: both had sorted the films by a constant sign. Since then the constant signs are gone or drawn by chance. Trial 2 is being watched.

Next
1. Read trial 2, repair what betrays him. 2. Fresh critic (every third hour). 3. Helper tells the three people apart. 4. Two official rounds. 5. METHOD.md, REPORT.md, publish the page.

Commands
- Films to look at: `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` ; three people: `node tools/three.mjs out.mp4 front walk` ; second skeleton: `node tools/rigfilm.mjs out.mp4 fq walk`
- Clean the recordings for the comparison: `python3 tools/real.py DIR 35_01 02_01 ...` ; the code on their paths: `node tools/follow.mjs DIR OUT 2`
- Ruler: `python3 tools/measure.py doc/MEASURE.md` (or `ONLY="curves"`, `slide`, `times`, `pad`) ; what tells them apart: `python3 tools/tell.py OUT 2 walk 40`, `python3 tools/posture.py OUT 2 walk 24`
- Ten pairs by lot: `node tools/blind.mjs DIR OUTDIR KEY.json 5 $(node tools/draw.mjs 101 DIR)`
- The round on the quay without pictures: `node tools/roundtest.mjs` ; the page in a browser: `node tools/pagetest.mjs OUTDIR`
