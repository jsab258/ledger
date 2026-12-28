# STAND: what stands, what is next (saved 14:00 UTC, 1.9 of 9 hours)

**Goal:** one row of data -> finished whole-body movement of one or two touching people that strangers take for recorded people.

## What stands
- All acts have a first version: give, take (also tug-of-war), place, pick (also into and out of another's pocket or coat), carry, sit, rise, reach, knock/bang, push, pull, lead, grab, hold, help, strike.
- The money handover by two people of unlike height was called *recorded* by two fresh judges (80/88 % and 85/84 % sure), with three real recordings between them, which they also called recorded.
- The machine measures its own work: for each row it makes up to seven versions from other pieces of recordings (all within about a second) and keeps the first that holds every measure (`machine/rows.js`, `make`, `fault`).
- Measured now (rows at random, `tools/measure.mjs`): give, take, place, pick, carry hold nearly everywhere; see below for what does not.

## How it works, in one paragraph
Pieces of real recordings are the backbone (`book.js` says which second of which recording shows what). They are laid foot on foot (`track.js`), two people are taken from real pairs wherever there are any (`duo.js`), the whole body is bent to what the row asks by what real joints do together (`bend.js`, `form.js`), and only the last centimetres are closed by the arm and the legs. Fingers, eyes and the things are made by rule (`hands.js`, `make.js`, `room.js`).

## Next
1. Hold the measures for push, pull of heavy things, grab, strike, help, hold.
2. `ROWS.md` (manual for writing rows), `machine/play.js` (break off at any moment, join standing and walking).
3. Fresh critic, second pass, exam 1, exam 2, page, METHOD.md, REPORT.md.

## Commands
```
pip install scipy numpy                # once
python3 tools/pack.py                  # ref/ -> data/clips.bin (21 MB, not in git)
node tools/body.mjs; node tools/learn.mjs; node tools/real.mjs   # body, learned spread, real yardsticks (their results are in git)
node tools/measure.mjs                 # MEASURE over rows of every act   (N=2 SEED=7 SHOW=3 node tools/measure.mjs give take)
node tools/exam.mjs                    # lays films for judges
```
