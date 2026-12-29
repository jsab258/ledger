# METHOD: how he walks, and how he joins the game

## What it is

`src/walker.js` works out, sixty times a second, where every joint of a person is. It reads no clip, no recording and no table of poses. It gets a wish (which way, how fast) and answers with 25 joint positions and turns.

The order of thought is the order in a body:

1. **Wish.** The pad says a speed and a direction. A person cannot change speed at once, so the wish becomes a path, seen 1.4 seconds ahead.
2. **Footprints.** Feet are put down where the path will need them: where he can stop, turn or step up.
3. **Balance.** From the coming footprints it follows how the weight must travel now, so that he falls neatly onto each next foot. This is why he leans before he turns and sets off by first letting himself fall.
4. **Trunk.** Hips, chest and head turn, nod and tilt with the stride. Springs struck by the heel run up the spine. The eyes hold the head, and the head goes first into a turn.
5. **Legs.** The standing foot rolls over heel, sole, ball and tip and does not slide. The other leg swings like a pendulum that has to be on time.
6. **Arms.** Two hanging pendulums, thrown by the shoulders, with a little help from the muscles.
7. **Unevenness.** Slow noise with memory in thirty places, a left side that is not the right side, and looks to the side. Nothing repeats.

Because everything follows from the wish, there are no joins. Stopping out of a turn is not a third clip; it is simply what comes out.

## How to use it

```js
import { Walker } from './src/walker.js';
import { Rig, TABLE } from './src/rig.js';
import { PEOPLE } from './src/people.js';

const rig = new Rig(model.scene, TABLE.mixamo);          // once per character, in its rest pose
const man = new Walker(rig.body, PEOPLE.frank.sheet, { seed: 11, x, z, yaw, ground: (x, z) => height });

// each step of 1/60 second
man.step(1 / 60, { vx, vz });                            // the wish: metres a second over the ground
// each picture
rig.apply(man);                                          // writes the bones of the model
```

- `ground(x, z)` returns the height of the floor. Kerbs and stairs come from it alone; a runner slows down before steps by himself. Leave it out on level ground; that is cheaper.
- The wish can also carry `face` (which way to face while standing), `look: {yaw, pitch}` (where to look), `gait: 'walk' | 'run'`, and `hand` (what a hand should reach for: place of the wrist and where the fingers point; `src/door.js` shows how). `face` and `look` are how one steers him to stand before something and to look at it.
- Below 2.25 m/s he walks, above he runs, unless `gait` says otherwise.
- The feet: `man.f[0]` is the left, `man.f[1]` the right; `down` turns true in the step in which a foot lands. Use it for the sound of the steps.
- Best is a fixed step of 1/60 second, blended between two steps for faster screens; `page/app.js` does this (`blend`). Shorter steps work too. A longer step he cuts into small ones himself, because springs and balance need them.

## A door

```js
const door = new Door({ x, z, yaw, width: 0.92, hinge: 1 });   // hinge: 1 on his left, -1 on his right, going through along yaw
door.step(1 / 60, man, wish);                                   // before man.step, every step
leaf.rotation.y = door.hinge * door.a;                          // how far it is open
handle.rotation.z = -door.hinge * 0.5 * door.press;             // the handle goes down first
```

Whoever walks at a door is led to the handle, looks at it, faces the door, takes the handle with the hand on that side, pushes, goes through and lets go; the leaf falls shut slowly. It swings away from whoever comes, from both sides. The walls beside it stay the game's business (`mind`, `hold`, below).

## Another skeleton

`TABLE` in `src/rig.js` holds one line per joint: our name, their bone. Tables for Mixamo, VRM and Unreal names are there. Lengths, axes, T-pose or A-pose and scale are read from the model. `src/second.js` is an awkward skeleton to prove it, and `node tools/rigtest.mjs` checks it.

## Another person

A person is a short sheet, see `src/people.js`: step length, step width, sway, how far the arms swing, how far he leans, how fast he does things. Every sheet starts from the middle of all people measured (`src/middle.js`), so an empty sheet is already a person. The `seed` gives him his own unevenness, so ten passers-by with the same sheet still differ.

What a sheet may say (1 = like anybody; a name ending in D = degrees more; leave out what does not matter):

| | |
|---|---|
| gait | `stride`, `width`, `vigour` (how quickly he does things), `heavy`, `uneven` |
| legs | `kneeD`, `kneeSoft`, `flat` (lower in the hips), `toeD`, `landD` (toes at landing), `legTurn` |
| trunk | `tilt` (hips), `chestD`, `lean`, `sway`, `list` (to one side), `round` (back), `beat: { pYaw, pRol, cYaw, cRol, hYaw, … }` (how much hips, chest and head go with the stride) |
| arms | `armSwing`, `elbowSwing`, `elbowD`, `armD`, `armOutD`, `armTwD`, `palmD`, `wristD`, `wrist` (how loosely the hands flap), `fist` |
| head | `headDown`, `neckD`, `looks` (how often he looks about), `lookDown`, `turnDown` (looks at the floor in a turn), `headTilt` (how far the head tips sideways), `headLead` (how far the head goes first) |
| standing | `standWide`, `standKnee`, `hipStand`, `restless`, `armRest`, `elbowRest` |

Three numbers for the feel of the game stand in `HOW` at the top of `src/walker.js`: `accNow` (how hard he sets off), `accDown` (how hard he brakes out of a run) and `turnFirst` (how far he goes while he is still turning on the spot; 1 = the legs go at once).

The numbers in the formulas are averages of many measured people, and the spread between people is theirs too. No curve of any one recording is in the code. In the blind test the person in the code's film was drawn by chance from that spread (`tools/someone.mjs`), never taken from the recording beside him.

## Joining it to LEDGER

1. Copy `src/walker.js`, `middle.js`, `body.js`, `rig.js`, `people.js`, `door.js`. Nothing else is needed. No package, no asset.
2. Where the game now starts, blends and stops walking clips, take the clips out for that character and call `step` and `apply` instead.
3. Walls stay with the game, and he asks for them. Give the walker two more functions beside `ground`: `mind(x, z, ux, uz, W)` bends a wish `W = [vx, vz, pushx, pushz]` near a wall, and `hold(x, z, hx, hz, out)` keeps a footprint on his side of it. He calls them for every moment of the way he looks ahead, so he brakes in time and never steps beyond a rail. `page/world.js` has both for upright boxes, 40 lines. Bend the wish itself with the same `mind` before each step (`avoid` there), then he also turns along the wall. His position is `man.bx, man.bz`. To put him somewhere else at once, call `man.reset(x, z, yaw)`.
4. Clips for other things (sitting, fighting, picking something up) can stay. Blend from `rig.apply` to the clip over a quarter of a second, and call `reset` when he comes back to walking.
5. One person costs about 0.06 thousandths of a second a step, the dearest step on stairs under 0.3 (`node tools/cost.mjs`). The browser makes code fast only once it has run: while the game loads, let one man walk a few hundred steps unseen, over stairs and through a door (`rehearse` in `page/app.js`). People far away can be moved in every second or third picture only; he cuts the longer step up himself.

**Never put into the game:** `ref/`, `page/walks.json`, `tools/`. They hold or read recordings. The recordings may be used but not sold on, and the game does not need them.

## Checking it

`python3 tools/measure.py doc/MEASURE.md` compares him with the recorded people. `node tools/shoot.mjs out.mp4 back+side 8 0:0,1.6` makes a film. All commands stand in `STAND.md`.
