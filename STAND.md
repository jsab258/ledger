# STAND

Hour 1.0 of 16 (started 28 December 2026, 12:05 UTC).

**Stands:** a walker written as code (`src/walker.js`), a table of joints (`src/body.js`), the grey figure (`src/figure.js`, `src/scene.js`), the film machine, the measuring programs, and the bridge that puts a recording on the same figure (`tools/real.py`). Walking straight at 0.95 to 1.6 m/s: every joint curve inside the spread of real people, scatter from step to step like theirs. Starts, stops, turns while walking and on the spot work, with balance under the foot.

**Next:** the last jumps in starts, stops and turns; run; kerb, stairs, door, looking round; three people; a fresh critic at hour 3.

**Commands** (needs node, playwright with chromium, ffmpeg, python with numpy scipy matplotlib)
- film: `node tools/shoot.mjs out.mp4 back+side+front 6 0:0,0 1:0,1.4` (views, seconds, then `second:sideways,forward` wishes)
- films and picture sheets of movements: `node tools/look.mjs DIR turnL:back:1.5:4.5 stop:side` (names in `tools/moves.mjs`; SEED, FPS, SHEET as environment)
- curves against people: `python3 tools/compare.py out.png 1.3`; life in the walk: `python3 tools/life.py 1.25`; scatter: `python3 tools/scatter.py 1.25`
- times of starts, stops, turns: `python3 tools/moves.py start stop turnL`; jumps: `python3 tools/pops.py`
- tuning: `python3 tools/tune.py legs 8 -w` (writes into HOW), `arms` likewise
- recordings on the grey figure: `python3 tools/real.py DIR 35_01` then `node tools/shootreal.mjs DIR OUT back+side 35_01`
