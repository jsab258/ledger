# STAND - the yard at night

Hour 0.4. First draft, plain boxes. The simulation runs (watchman, doors, sounds, hands), the page opens, nothing is tuned yet.

- `index.html` the yard. `walk.html` the older walking demo (moved, unchanged).
- `yard/sim/` the game without a picture: same code for page, bots, films. `yard/view/` picture, keys, pad.
- `node play/try.mjs [seed] [seconds]` a night without a player, printed.
- `node play/bare.mjs states OUTDIR` one of the five hearts alone; writes a run file.
- `node play/film.mjs run.gz out.mp4 [from] [to] --sheet 12` makes a film of a run.
- open: `python3 -m http.server` in this folder, then http://localhost:8000/

Next: pictures right, each heart tried alone, then the six players and the measuring.
