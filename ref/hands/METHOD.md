# METHOD: how the four were made, and what the next one costs

## The way, in short
Nobody drew poses and no film was copied. A movement is written down as an agreement between two people: **which thing goes where when, who touches it when and where, where the eyes go, which foot goes when.** A solver (`pair.js`) then works out both bodies for each pair from their own measures: arm length, height, thickness of the sleeve as the game draws it, shape of the hand. That is why the same text fits Frank with Ron and Rita with Darren; the two pairs share every line.

1. **Watch** (notes\REAL.md): 15 clips of real people and actors, measured picture by picture: who moves first, how long a hand waits, when the eyes go down, how far the trunk leans.
2. **Thing first.** One path for the notes, for the watch; in HOLD ON the held forearm is the thing.
3. **Hands meet the thing.** Fingers close by contact with each person's own skin (joint limits and grips from *handcraft*, MIT). A hold is never blended.
4. **Body before arm.** Under it lies the quiet standing of a real person (CMU recording): breathing and swaying are not invented. Then trunk, feet, eyes, shoulders, elbows; the elbow turns until sleeve and wrist are content.
5. **What is in the way** is noted in one round and gone round smoothly in the next, four rounds.
6. **Worked out when the page loads**, one to three seconds for each movement and pair, 60 pictures a second. While it plays nothing is computed but the reading of the pictures.
7. **Clothes while sitting**: the garment falls once over thighs and seat by calculation (`tools\settle.mjs`, 25 to 100 s, no graphics card); its shifts for five heights of the thigh are laid over the game's jacket.

## The four
| | what is agreed | what was hard |
|---|---|---|
| HAND OVER, 15.6 s | he holds them out 2.3 s; fingers touch 2.9; let go 3.7; both hands 4.8 to 7.1, he reads; pocket 8.8 to 10.1 | the paper: held flat it is a line; rolled 20 degrees it is money. Fingers sticking through the paper: grips at opposite corners |
| PUSH ACROSS, 13 s | hand on the watch 1.4; pushes 2.1 to 3.5, 20 cm; hand gone 3.9; it lies alone for three seconds; the other covers it 8.1 | nothing much; hands on tables are good-natured |
| HOLD ON, 11 s | he goes 1.9; caught 2.7; stands 3.3; pulls 4.4 to 5.0; turns back 5.8 to 7.2; let go 7.8 | everything. Two bodies on one arm: eight moments are searched one by one (caught, just after, held, pulled, slack, turning, half way, face to face), then one smooth path goes through all |
| SIT DOWN, 11 s | comes in beside the chair 0 to 3.1; hand to the table 4.1; seated 4.7; feet drawn in 5.6 and 6.1 | the clothes, and the feet: he has to turn between chair and table |

## What the next one costs
Measured on this job (1 point is what the price table counts):
- **Solver, grips, checks, stage, clothes**: about 0.9 points. Paid once; they stay.
- **A movement with one or two touches** (hand over a letter, a key, a glass; put money on a table; point at something on it; shake hands): **0.1 to 0.15 points, about half an hour**, mostly looking at it.
- **A movement in which two bodies pull at each other** (lead away by the arm, push back, hold a door shut): **0.3 to 0.4 points, one to two hours**.
- **Another person** (already in the game): nothing for a movement with a thing; if he wears a jacket and sits, one run of `settle.mjs`. Tried with all twelve ordered pairings of the four, nothing retuned:
  SIT DOWN passes for 12 of 12, HAND OVER for 9 (the other three miss by a tenth of a millimetre or by 2 to 5 degrees at a wrist), PUSH ACROSS for 7 (the other five miss by less than half a millimetre), HOLD ON for 3 of 12.
  HOLD ON fits whoever takes **Frank** by the sleeve (Ron and Rita clean, Darren's thumb sinks 9 mm into the cloth), which is what the story needs first. A small person held by a tall one, or heavy Ron held, needs the search widened: count 0.1 points more for that.
  Also with a man very unsure and very sure of himself (`sure` 0.2 and 1; it changes waiting and speed): all eight pass.
- **Another thing**: its size and where it can be held (10 lines in `things.js`), and a grip out of `ring` (a rod, a forearm), `key` (paper, a key), `plane` (flat hand on something), `pinch`.
- **A second skeleton**: `moves\` holds every movement as places of joints in metres, 30 a second, with touches, standing feet and moments; `moves\joints.json` is the one table that says which joint is which. For this solver a new skeleton needs that table, the two lists `PART` and `AT` in `fit.js`, new body measures (`tools\pads.mjs`) and finger grips measured anew: about **0.3 points**, once.

## How the game would call it
`HANDS.ask({ move: 'handover', who: 'frank', whom: 'ron', at: {x, z, yaw}, sure: 0.6 })` gives back `'done'`, or `'broken off'` if `HANDS.cut()` came before the hands had met: then the hand is taken back. After the touch it goes on to its end.
Not built: walking up to the spot from anywhere, and going over into the game's own walking afterwards. That is the next piece of work before these can stand in a scene.

## Where things lie
`HANDS.bat`, `HANDS.mjs` start it · `play\game\src\hands\`: `pair.js` the solver, `acts.js` HAND OVER and PUSH ACROSS, `hold.js`, `sit.js`, `steps.js` feet, `grips.js` fingers, `fit.js` arithmetic, `things.js` notes, watch, table, chairs, `sitting.js` clothes, `scene.js` stage and cameras, `check.js` the test by program · `play\assets\hands\` measures, recording, settled clothes.
Checks: `node tools/check.mjs` (all four, both pairs), `node tools/others.mjs` (all pairings), `node tools/keep.mjs` (writes `moves\`). Pictures: `node tools/live.mjs` as its own task, then `node tools/ask.mjs snap out.jpg "handover,0,3.4,film"`.
`settle.mjs` needs the garments as the page holds them (`work\drawn\*.json`, taken by `work\dump.js`); if a jacket changes, both have to be taken anew.

## Switched off or corrected in this page only
The evening's story, passers-by near the spot; for who sits: the car-seat shape of clothes, Frank's live net, the turned-in hem, the baked shade on the thighs; a denim patch where the game's trousers have holes; Ron's rollneck cut shorter under the jacket. None of the game's own files was changed.
