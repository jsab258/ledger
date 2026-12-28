# STAND

Hour 2.0 of 16 (started 28 December 2026, 12:05 UTC).

**Stands**
- Walker as code (`src/walker.js`): stands about (shifts weight, mends his feet, looks about), sets off, walks 0.9 to 1.6, turns while walking and on the spot, stops, runs, steps up and down kerbs, climbs and descends stairs one tread a step, goes through a door with his hand on the handle (`src/door.js`).
- `tools/measure.py` measures the whole list: walking curves inside the people at 99 to 100 % of the stride for nearly every joint; planted feet slide under 1 cm (turns: worst 1.2); pad to body 17 to 83 thousandths of a second; a person costs 0.03 thousandths.
- Pairs "same path, same speed, one recording, one code" (`tools/pair.mjs`, `tools/blind.mjs`). A first trial with two strangers is running.

**Next:** what the strangers saw; run closer to people (61 % inside); three people; second skeleton; fresh critic at hour 3; page.

**Commands** (needs node, playwright with chromium, ffmpeg, python with numpy scipy matplotlib)
- film: `node tools/shoot.mjs out.mp4 back+side+front 6 0:0,0 1:0,1.4` (views, seconds, then `second:sideways,forward` wishes); on steps: `PLACE=stairs DIST=4 node tools/shoot.mjs ...` (kerb, stairs, down, overkerb); door: `node tools/doorfilm.mjs out.mp4 back+q 6 1.3`
- films and picture sheets of movements: `node tools/look.mjs DIR turnL:back:1.5:4.5 stop:side` (names in `tools/moves.mjs`; SEED, FPS, SHEET as environment)
- all measures: `python3 tools/measure.py out.md`; delay and cost only: `node tools/latency.mjs`
- curves against people: `python3 tools/compare.py out.png 1.3`; life in the walk: `python3 tools/life.py 1.25`; scatter: `python3 tools/scatter.py 1.25`
- times of starts, stops, turns: `python3 tools/moves.py start stop turnL`; jumps: `python3 tools/pops.py`
- tuning: `python3 tools/tune.py legs 8 -w` (writes into HOW), `arms` likewise
- recordings on the grey figure: `python3 tools/real.py DIR 35_01` then `node tools/shootreal.mjs DIR OUT back+side 35_01`
- the code on the path of a recording: `node tools/follow.mjs DIR OUT 2`, what tells them apart: `python3 tools/tell.py OUT 2 walk 40`; both on one sheet: `node tools/pairs.mjs DIR OUT 35_01:side`
- blind test: `node tools/blind.mjs DIR OUT KEY.json seed clip:view:from:to ...`
