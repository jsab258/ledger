# STAND

Clock started 28 Dec 2026, 12:07 UTC. Nine hours end 21:07 UTC.

## What stands
- `tools/pack.py` packs the recordings to `data/clips.bin` + `data/clips.json` (not in git, 21 MB; rebuild it first). It repairs three faults alike in all of them: the bone lost between lower arm and hand, the wrist's constant slant, the shoes' constant tilt.
- `machine/` plain modules that run in Node and in the browser: `math skel clips body` (basics), `track` (cut, lay foot on foot, seams), `bend` (whole-body bend by a learned spread of joint changes, last centimetres by a two-bone formula), `form` (touches, leads, feet, balance, gaze), `hands` (fingers, eyes), `figure stage things3d` (grey figures, camera, things).
- `tools/film.mjs` films frame by frame at 60 a second, or lays sheets of pictures. `tools/exam.mjs` lays numbered films for strangers.
- First act: money handed over by 1.60 m to 1.90 m, made from recording 22_13 in 0.34 s.

## Next
- Two fresh helpers look at the first act among three recordings.
- The general machine: row -> plan -> pieces -> bend -> hands. Measures by program. Exam.

## Commands
```
pip install scipy numpy            # only for pack.py
python3 tools/pack.py              # recordings -> data/clips.bin
node tools/body.mjs                # grey body -> data/body.json
node tools/learn.mjs               # spread of joint changes -> data/prior.json
OUT=/tmp/look OPT=n=24,cols=6 node tools/film.mjs sheet 22_13    # sheet of a recording
OUT=/tmp/look node tools/film.mjs film 22_13                     # film of a recording
```
