# STAND: guns in a yard of their own

Started 2026-12-31 10:03 UTC. This file says what stands, what is next, and the exact commands. (The first yard's own papers are STAND_YARD.md and REPORT_YARD.md; its page is yard.html.)

## What stands (11:05 UTC, hour 1.0)

- `index.html` is the guns page. All its code is in `guns/`: `sim/` runs without a picture, `body/` moves the people, `view/` draws, `sound/` makes every sound by code. All numbers are in `guns/guns.json`, each group says where it comes from.
- Both guns: draw 1.5 s, raise, kick, return, loading round by round (2.7 s for six), the click when empty. No crosshair: the eye stands on the gun's own sights.
- Shots go through glass, tin, boards and car doors, not through brick, engines or the skip (ref/guns/COVER.md). Ten hit shares are within five points of RANGE.md: `node play/shares.mjs`.
- Falls, wounds, dropped guns, tins, crockery, sack, boards, lamps.
- The fight: Terry and Col think, shout, count shots, flank, chase, fall back, help each other, give up, flee. Six kinds of computer player fight them.

## Next

Keys, pad and loop in the page; sound wired in; voices; the man at gunpoint; the street; then light, smoke and dressing; critic; strangers.

## Commands

```
node play/fights.mjs 50                      300 fights by six kinds of player, with a table
node play/tell.mjs careful 3 [--think]       one fight as a list of what happened
node play/runs.mjs careful 3 run.gz          write a run down
node play/film.mjs run.gz out.mp4 0 20       film it (--view own|over|m0|m1, --sheet 20)
node play/shares.mjs                         hit shares against RANGE.md
node play/poses2.mjs out.jpg '[[60,{"aim":true},{"draw":true},[0,0,3]]]'   pictures of poses
python3 -m http.server 8000                  then open http://localhost:8000/
```
