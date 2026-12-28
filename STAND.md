# STAND: what stands, what is next (saved 17:31 UTC, 5.4 of 9 hours)

**Goal:** one row of data -> finished whole-body movement of one or two touching people that strangers take for recorded people.

## What stands
- All 16 kinds of act: give, take (also tug-of-war), place, pick (also into and out of another's pocket or coat), carry, sit, rise, reach, knock/bang, push, pull, lead, grab, hold, help, strike.
- **Trial 2**, one act (money handed over by two people of unlike height): two fresh judges called it *recorded* (80/88 % and 85/84 % sure).
- **Trial 3**, eight different acts of ours between six recordings: 9 of our 16 verdicts "recorded" (one judge all eight, the other one of eight); all acts named rightly.
- **Trial 4**, ten acts of ours between eight recordings: 10 of our 20 verdicts "recorded" (the exam asks for four in ten), all eight recordings called recorded by both judges, all acts named rightly. What the judges saw was mended as a law of the machine, not in the act: hips that snapped forward as a hand touched, a near-split after a tug, a cabinet that glided, a stiff bag, forearms left in the air, a box through the nose, knocks like a metronome.
- **Trial 5**, fourteen acts of ours between four recordings, one fresh viewer: 12 of our 14 taken for recorded (86 %), all four recordings too, all acts named rightly. The two he saw through (the knock, the trolley) were mended as laws.
- **The page** (`index.html`, `page/`): pick a row, the machine makes the movement in the browser in under a second and plays it; buttons for the nearest real recording and for breaking off. `node tools/serve.mjs` shows it here.
- The machine measures its own work: for each row it makes several versions from other pieces of recordings (all within 1.5 s) and keeps the first that holds every measure (`machine/rows.js`: `make`, `gauge`). 624 rows at random over all acts (17:05): 53 have a fault left, nearly all of them one jerk a fifth over the limit of real people; about ten break a hard limit (a centimetre inside the other, an arm in a shelf's edge). A movement whose numbers break is refused.
- Breaking off at any moment into standing, sitting or walking (`machine/play.js`), playing one person costs less than .001 ms a picture.
- `ROWS.md` and `tools/rows.mjs` (says in words what is wrong with a row), `tools/exam.mjs` (makes the films for the judges and the key beside them).

## How it works, in one paragraph
Pieces of real recordings are the backbone (`book.js` says which second of which recording shows what). They are laid foot on foot (`track.js`), two people are taken from real pairs wherever there are any (`duo.js`), the whole body is bent to what the row asks by what real joints do together (`bend.js`, `form.js`), and only the last centimetres are closed by the arm and the legs. Fingers, eyes and the things are made by rule (`hands.js`, `make.js`, `room.js`).

## General laws in it (none belongs to one act)
Hands and what they hold go round the edge of a table or shelf, never through it, and that is measured. What lies on a top is the lowest part of the hand; on a high board it is the fingertips. A box is held flat between the hands, and they turn with the arms: fingers up before a high shelf, down in front of the belly; before a high shelf one stands an arm's length back. On tiptoe one foot carries, the other heel is up sooner. Whoever sits stays on the seat; who wants to touch him steps in and bends at the hips. Fists come down again with a step back. A thing with weight tips and swings, comes down on one edge first, and the body leans against it; heavy furniture moves in heaves. Whoever is seized gives way a little at once and looks there; no one stands like a statue. Nobody reaches further than an arm; front spots are reached from the front and the sides, back spots from behind and the sides. For something high one goes on the toes first. A heavy thing sticks a moment and the body goes first. The fists go up before a blow, mostly a step brings the striker near, the blow lands while the fist still flies, the head answers at once, chest and hips after it, hands and feet only after an eighth of a second. A hand goes to where it hurts. Whoever is tugged comes round and follows with steps of his own. Whoever helps bends down beside, takes hold, comes up together with the other. Who sits stays on the seat until he rises. Hands held are a recorded handshake that goes on longer. No wrist or shoulder is turned further than people turn it; elbows and knees stay hinges. A step waits until the other foot stands. Nobody stands like a statue: where a body would be still it has the small life of somebody who waits. Half turns of the wrist within one picture in the recordings are faults of the recording and are mended.

New since 16:30: what an arm still lacks the body covers while the hand is on its way, never as a lunge at the touch. Quick steps stay as recorded; no foot waits until the body is out of its reach. What is lifted goes up in one go. Arms with nothing left to do hang down, one a little after the other. Tall heavy things are pushed walking behind them, low ones in lunges, dragged ones backwards. What hangs from a handle is a pendulum and is passed on low. Knocks come at uneven pauses and heights. The head draws back from a box that comes down past it. Bigger things stand a little out over the edge of a shelf, where they are taken hold of. Whoever is seized or hauled by collar, neck, hair or coat against his will goes with a hand to the hand that holds him. Whoever gets something put into his clothes feels for it. After a blow the two keep clear of each other's arms.


New since 17:10: from the side a blow lands on the near side of the body; the striker clears the other at once. Helped up by the hand one is taken from straight in front, by the arm from beside. Tall things are pushed leaning, not squatting. A fist is on the wood for a thirtieth of a second, bounces off, draws back further than it came, and the chest goes into every blow. Small things are turned over while they are looked at. After letting go the two arms come to rest each in its own time.

## Next
1. Exam 1 (from 17:32), mend, exam 2.
2. Publish the page; METHOD.md, REPORT.md.
3. Faults left: arm in the edge of the high shelf with bulky boxes, small jerks at seams when helping somebody up and leading, blows against somebody seated.

## Commands
```
pip install scipy numpy                # once
python3 tools/pack.py                  # ref/ -> data/clips.bin (21 MB, not in git)
node tools/body.mjs; node tools/learn.mjs; node tools/real.mjs   # body, learned spread, real yardsticks (their results are in git)
node tools/measure.mjs                 # MEASURE over rows of every act   (N=2 SEED=7 SHOW=3 node tools/measure.mjs give take)
node tools/rows.mjs rows.json          # checks rows somebody wrote
node tools/breaks.mjs                  # breaks movements off at random moments and measures the joins
node tools/serve.mjs                    # the page, on http://localhost:8080/
node tools/exam.mjs rows.json folder 3 # makes the rows, mixes them with recordings, films NN.mp4 + NN_sheet.jpg, key in folder.key.json
```
