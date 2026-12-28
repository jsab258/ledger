# NOTES: what this job learned (newest last)

## About movement between two people
- Two people are one movement. The thing has ONE path; each hand has its own way to the thing. A hold is never blended, only the way in and the way out. In HOLD ON the forearm is the thing.
- What makes it look bought or cheap: touch and release in the same instant, looking at faces while the thing changes hands, a thing that slides on by itself, taking at once. Real people wait .6 s with the hand out, need .8 s from touch to release, look down for it, look up again 1 to 2.5 s later (notes\REAL.md).
- Order of a body: eyes, then trunk, then arm. If an arm does not reach, the body moves first. Nobody locks an elbow; a hand that should rest on a table arrives only when the arm is no longer stretched, otherwise the elbow snaps.
- An arm that swings back is caught when it is almost at rest, and the held arm starts to move together with the body, or the body swings past its own arm.
- Who sits down comes in beside the chair: near foot turns out, far foot goes round its heel, near foot follows. Mixed up once: he sat with crossed legs and both knees in one place, and from the side nobody saw it. Since then the check has a line for a person's own legs.
- Paper held flat is a line for the viewer. Rolled 20 degrees, face towards the viewer, giver's palm a little down, taker's a little up, it is money at a glance; and that is how people do it.
- Two hands on one note hold at opposite corners of its short edges (17 to 19 mm off the middle) and 17 degrees aslant. That straightens both wrists.

## About the solver
- Search and solver must use the same body measures. Different sleeve radii: elbow 4 to 8 cm off, a jerk of 150 m/s2.
- Search every great moment by itself (catch, just after, held, pulled, slack, turn, half way, face to face), then ONE smooth path through all of them. The search must start from where the arm really hangs, not from where it will be.
- While a hand closes it may still turn as the wrist likes; firm only afterwards. The same when the arm begins to turn under it.
- What stands in the way is noted in one pass and gone round smoothly in the next.
- Elbow directions are kept in the chest's own axes, not the room's. Two solvers for one leg are never blended. A raised heel stays up until its own step begins.
- Angles past 90 degrees read with asin are wrong: use the turn itself.

## About clothes in this game
- Clothes are drawn wider than the raw figures: measure what is drawn (pads.json), never the figure beneath.
- The game knows clothes for standing and for the seat of a car. On a chair the jacket hung beside the thigh with the thigh through it. Cure: let the garment fall once by calculation (tools\settle.mjs), keep the shifts for five heights of the thigh, lay them over the game's own clothes while somebody sits.
- Trousers have holes where a standing jacket hides them. A patch closes them; its material must be the denim WITHOUT step folds, since folds are looked up by point number. That material only compiles with `vIn` defined.
- Baked shade: trousers are painted dark where a standing jacket covers them; `_sit.w` holds the shade for sitting. three.js gives `_sit` back as raw half floats through getComponent: decode.
- The turned-in hem comes through the outer cloth when folded: left away while sitting (Outfit.fill). Ron's rollneck looked out beneath the jacket when he leaned: cut shorter.
- A dark ragged spot under a raised arm was the arm's own real shadow on folds. Looked for the cause four times; one test with the shadow would have told.

## About working
- A program check is only as good as its list. "Inside the cloth" tested one way gives false alarms: always two ways.
- `ask.mjs snap` and `look1.sh` after a failed command leave the old picture lying there. Read only after success.
- Replace text only with a guard that counts matches (work\rep.py); chain commands with &&.
- One test browser as its own background task; it closes itself after four idle minutes.
- Doors tried: MotionBricks (NVIDIA) opened after 17 minutes, runs without a graphics card, makes single bodies between key poses, no fingers, no second person. Not needed: way 1 held.
