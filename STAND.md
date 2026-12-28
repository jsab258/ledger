# STAND: what stands, what is next (saved 16:30 UTC, 4.4 of 9 hours)

**Goal:** one row of data -> finished whole-body movement of one or two touching people that strangers take for recorded people.

## What stands
- All 16 kinds of act: give, take (also tug-of-war), place, pick (also into and out of another's pocket or coat), carry, sit, rise, reach, knock/bang, push, pull, lead, grab, hold, help, strike.
- **Trial 2**, one act (money handed over by two people of unlike height): two fresh judges called it *recorded* (80/88 % and 85/84 % sure).
- **Trial 3**, eight different acts of ours between six recordings: 9 of our 16 verdicts "recorded" (one judge all eight, the other one of eight); all acts named rightly.
- The machine measures its own work: for each row it makes several versions from other pieces of recordings (all within 1.5 s) and keeps the first that holds every measure (`machine/rows.js`: `make`, `gauge`). 208 rows at random over all acts: 12 have a fault left, mostly a small one (one arm brushes by a centimetre, one small jerk). A movement whose numbers break is refused (until 16:20 such a one was scored as perfect: only helping up from the floor by the forearm was hit, and it is built anew).
- Breaking off at any moment into standing, sitting or walking (`machine/play.js`), playing one person costs less than .001 ms a picture.
- `ROWS.md` and `tools/rows.mjs` (says in words what is wrong with a row), `tools/exam.mjs` (makes the films for the judges and the key beside them).

## How it works, in one paragraph
Pieces of real recordings are the backbone (`book.js` says which second of which recording shows what). They are laid foot on foot (`track.js`), two people are taken from real pairs wherever there are any (`duo.js`), the whole body is bent to what the row asks by what real joints do together (`bend.js`, `form.js`), and only the last centimetres are closed by the arm and the legs. Fingers, eyes and the things are made by rule (`hands.js`, `make.js`, `room.js`).

## General laws in it (none belongs to one act)
Hands and what they hold go round the edge of a table or shelf, never through it, and that is measured. What lies on a top is the lowest part of the hand; on a high board it is the fingertips. A box is held flat between the hands, and they turn with the arms: fingers up before a high shelf, down in front of the belly; before a high shelf one stands an arm's length back. On tiptoe one foot carries, the other heel is up sooner. Whoever sits stays on the seat; who wants to touch him steps in and bends at the hips. Fists come down again with a step back. A thing with weight tips and swings, comes down on one edge first, and the body leans against it; heavy furniture moves in heaves. Whoever is seized gives way a little at once and looks there; no one stands like a statue. Nobody reaches further than an arm; front spots are reached from the front and the sides, back spots from behind and the sides. For something high one goes on the toes first. A heavy thing sticks a moment and the body goes first. The fists go up before a blow, mostly a step brings the striker near, the blow lands while the fist still flies, the head answers at once, chest and hips after it, hands and feet only after an eighth of a second. A hand goes to where it hurts. Whoever is tugged comes round and follows with steps of his own. Whoever helps bends down beside, takes hold, comes up together with the other. Who sits stays on the seat until he rises. Hands held are a recorded handshake that goes on longer. No wrist or shoulder is turned further than people turn it; elbows and knees stay hinges. A step waits until the other foot stands. Nobody stands like a statue: where a body would be still it has the small life of somebody who waits. Half turns of the wrist within one picture in the recordings are faults of the recording and are mended.

## Next
1. Trial 4 lies before two fresh judges (ten acts of ours between eight recordings); repair the machine by what they say.
2. Hundreds of random rows: whole families that fail (as helping up by the forearm did), then single small faults.
3. Breaks without a jerk everywhere; "in a pull hips and feet begin before the hand gives way" on every seed.
4. Fresh critic, second pass, exam 1, exam 2, page, METHOD.md, REPORT.md.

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
