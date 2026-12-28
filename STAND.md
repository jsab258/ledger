# STAND

Hour 0.5 of 16 (started 28 December 2026, 12:05 UTC).

**Stands:** a walker written as code (`src/walker.js`), a table of joints (`src/body.js`), the grey figure (`src/figure.js`, `src/scene.js`), the film machine (`tools/film.mjs`), the measuring program (`tools/ruler.py`, `tools/compare.py`) and the bridge that puts a recording on the same figure (`tools/real.py`). Walking straight at normal speed lies inside the spread of real people in nearly every joint.

**Next:** landing without a kink, slow and brisk and run, starts, stops, turns; then a fresh critic.

**Commands**
- film: `node tools/shoot.mjs out.mp4 back+side+front 6 0:0,0 1:0,1.4` (views, seconds, then `second:sideways,forward` wishes)
- curves against people: `python3 tools/compare.py out.png 1.3`
- recordings on the grey figure: `python3 tools/real.py DIR 35_01` then `node tools/shootreal.mjs DIR OUT back+side 35_01`
- needs: node, playwright with chromium, ffmpeg, python with numpy scipy matplotlib
