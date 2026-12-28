# STAND: what stands, what is next (saved 15:35 UTC, 3.5 of 9 hours)

**Goal:** one row of data -> finished whole-body movement of one or two touching people that strangers take for recorded people.

## What stands
- All 16 kinds of act: give, take (also tug-of-war), place, pick (also into and out of another's pocket or coat), carry, sit, rise, reach, knock/bang, push, pull, lead, grab, hold, help, strike.
- **Trial 2**, one act (money handed over by two people of unlike height): two fresh judges called it *recorded* (80/88 % and 85/84 % sure).
- **Trial 3**, eight different acts of ours between six recordings: 9 of our 16 verdicts "recorded" (one judge all eight, the other one of eight); all acts named rightly.
- The machine measures its own work: for each row it makes several versions from other pieces of recordings (all within 1.5 s) and keeps the first that holds every measure (`machine/rows.js`: `make`, `gauge`). Two hundred rows at random over all acts: 17 have a fault left, mostly two arms or legs that brush by 1 to 3 cm, or one small jerk.
- Breaking off at any moment into standing, sitting or walking (`machine/play.js`), playing one person costs less than .001 ms a picture.
- `ROWS.md` and `tools/rows.mjs` (says in words what is wrong with a row), `tools/exam.mjs` (makes the films for the judges and the key beside them).

## How it works, in one paragraph
Pieces of real recordings are the backbone (`book.js` says which second of which recording shows what). They are laid foot on foot (`track.js`), two people are taken from real pairs wherever there are any (`duo.js`), the whole body is bent to what the row asks by what real joints do together (`bend.js`, `form.js`), and only the last centimetres are closed by the arm and the legs. Fingers, eyes and the things are made by rule (`hands.js`, `make.js`, `room.js`).

## General laws in it (none belongs to one act)
Nobody reaches further than an arm; front spots are reached from the front and the sides, back spots from behind and the sides. For something high one goes on the toes first. A heavy thing sticks a moment and the body goes first. The fists go up before a blow, mostly a step brings the striker near, the blow lands while the fist still flies, the head answers at once, chest and hips after it, hands and feet only after an eighth of a second. A hand goes to where it hurts. Whoever is tugged comes round and follows with steps of his own. Whoever helps bends down beside, takes hold, comes up together with the other. Who sits stays on the seat until he rises. Hands held are a recorded handshake that goes on longer. No wrist or shoulder is turned further than people turn it; elbows and knees stay hinges. A step waits until the other foot stands. Nobody stands like a statue: where a body would be still it has the small life of somebody who waits. Half turns of the wrist within one picture in the recordings are faults of the recording and are mended.

## Next
1. From trial 3: weight of lifted things, the grip closes at the touch, the cut in the handover, a pushed thing follows the pushes, feet at the start of a hand laid on somebody seated, acting fingers for the recordings too.
2. The faults that are left in the sweep; breaks without a jerk everywhere.
3. Trial 4 with fresh judges, fresh critic, second pass, exam 1, exam 2, page, METHOD.md, REPORT.md.

## Commands
```
pip install scipy numpy                # once
python3 tools/pack.py                  # ref/ -> data/clips.bin (21 MB, not in git)
node tools/body.mjs; node tools/learn.mjs; node tools/real.mjs   # body, learned spread, real yardsticks (their results are in git)
node tools/measure.mjs                 # MEASURE over rows of every act   (N=2 SEED=7 SHOW=3 node tools/measure.mjs give take)
node tools/rows.mjs rows.json          # checks rows somebody wrote
node tools/breaks.mjs                  # breaks movements off at random moments and measures the joins
node tools/exam.mjs rows.json folder 3 # makes the rows, mixes them with recordings, films NN.mp4 + NN_sheet.jpg, key in folder.key.json
```
