# METHOD: how the machine joins our game, and what a new act costs

## What it is, in short
One row of data goes in (who, whom, what thing, from where to where, standing or sitting, how willing, how strong), a finished movement of one or two whole bodies comes out, as a rule in an eighth of a second; the longest of the last fifteen hundred took 1.6 (measured here; a phone is slower). Nobody poses anything and nobody touches the result.

1. **Real recordings are the backbone.** `machine/book.js` says which second of which recording shows what: a reach at knee height, a step back, somebody giving way when pulled. Two people come from recordings of two people wherever there are any.
2. **Pieces are laid foot on foot.** Where one piece ends and the next begins the same foot stands and the hips have the same speed (`track.js`, `duo.js`).
3. **The whole body is bent to the row, never the arm alone.** From all recordings the machine has learned which joints move together (72 numbers against each other, `bend.js`). Ask for a hand twenty centimetres lower and back, hips, knees and the other arm go along as they do in people.
4. **Only the last centimetres are closed by arm and leg** (`form.js`), so that the hand lies on the thing and the sole on the floor.
5. **What no recording holds is made by rule:** fingers, eyes, things and their weight, the answer of the one who is touched (`hands.js`, `hold.js`, `touch.js`).
6. **It measures its own work and tries again.** Hand off its thing, body in body, sliding sole, a joint further or faster than in real people, a weight that would topple: each costs points. It makes several versions out of other pieces and keeps the first clean one, or the best it has after a second and a half (`measure.js`, `rows.js`).

## How it joins the game

**Open it once, in a worker**, so that the picture never waits:
```js
import { opened } from './machine/lib.js';
import { make, warm } from './machine/rows.js';
const lib = opened(clips, prior, real, dims);   // clips.js reads the recordings, the other three are in data/*.json
warm(lib);                                      // a few seconds once, behind the loading picture
const m = make(lib, { act: 'give', who: { height: 1.86, hand: 'right', pose: 'stand' },
  whom: { height: 1.62, hand: 'left', pose: 'stand' }, thing: 'money', will: .4, force: .5, seed: 3 });
```
`page/work.js` does exactly this and can be copied.

**What comes back.** `m.T` pictures, 60 a second. `m.bodies[i].pose`: the place of the hips and 23 turns per picture; `.fingers`, `.eyes`. `m.things`: everything in it and the way of what is moved. `m.marks`: the moments the rules of the game wait for (`on` = the hand has it, `off` = it lets go, `give` = the pull is won). Money changes its owner at `off`, not at the end of the film.

**Playing it** is one call per person and picture, under a thousandth of a millisecond: `poseAt(m.bodies[0], m.T, seconds, out)`. Any picture rate will do.

**Breaking it off**, at any moment: `breakOff(lib, m, who, picture, { into: 'walk' })`, about 11 thousandths of a second (the slowest of six hundred took a tenth); leave `into` out and the person goes on into standing, or stays seated. Whoever is caught in the middle of a step finishes it first: `b.late` says by how many pictures. If the hands had not met yet, the thing has not changed hands: ask `m.marks`.

**Our people.** The machine knows a body by height, girth and arm side, and works on 23 joints named as in the CMU recordings (`skel.js`: Hips, LeftUpLeg … RightHand). Our figures hang on another skeleton: one table that says which joint is which (last night's `moves\joints.json` is that table) and one turn per joint for the different rest pose. Hands must meet at the end, so give the machine their true limb lengths (23 small vectors in place of `makeOff` in `body.js`), do not stretch the finished movement. That is the one piece of work left before our people can wear this; I did not have the game here and have not done it.

**Where it happens.** Every movement begins and ends in calm standing or sitting. The game sets the place and heading of `who`; `m.bodies[1].pose` says where `whom` has to be. Let the other walk there with the game's own walking, break that walk off, and start. People more than a step apart walk up within the movement.

**From rules to a row.** `will` is the relation (does one like the other, does one owe the other), `force` is temper and strength, `seed` is a new number every time: the same row never looks the same twice. What the row leaves out the machine fills in.

**When to make it.** As soon as the rules know what will happen; while the two walk up to each other there is time enough. A finished movement takes 130 to 290 KB in memory; throw it away after playing.

**What has to be downloaded.** 86 of the 172 recordings are used: 12 MB as they lie here, about a third of that if turns are kept in 16 bits and 30 pictures a second (not done). The code is 440 KB unpacked and needs no graphics card and no library; three.js only draws the page.

## What a new act costs
Measured on this job, from the history of the branch.

| what is new | what it costs |
|---|---|
| another row of an act that exists (taller, seated, left hand, low shelf, unwilling, other thing) | nothing |
| a thing | one line in `room.js`: size, weight, how it is held |
| a place, or a spot on the body | one or two lines there, and a look at ten rows |
| an act close to one that exists (stamp a paper, search somebody, tie a shoe) | the seconds of a fitting recording into `book.js` and 5 to 25 lines that say which hand is where when; a first version in 10 to 30 minutes, as long again for looking and mending |
| a family of its own (two people, a new way of touching) | all sixteen stood as first versions within the first three hours; mending them took the four hours after that. Count one to two hours each |
| something no recording here resembles (climb through a window, fight on the ground, carry a person) | first look among the other two thousand recordings of the same free collection; without a real backbone it will look made |

The mending is never done on the one act. What a viewer saw became a rule for all of them (whoever is touched answers; soles creep; nobody bends past the level on straight knees), which is why the later families were cheaper than the first.

## Checks and tools
```
node tools/measure.mjs            # every act at random rows against all limits
node tools/breaks.mjs             # breaks movements off at random moments, measures the joins
node tools/rows.mjs rows.json     # says in words what is wrong with a row
node tools/exam.mjs rows.json out # films of these rows mixed with real recordings, key beside
node tools/serve.mjs              # the page, on this machine
```

## What it cannot do
Stairs, slopes and uneven ground; three people; running; lying down; faces and speech; clothes (last night's `settle.mjs` still stands for who sits). Things are simple bodies: a letter does not bend, a sack does not sag. It does not know the room: walls and furniture other than those of the act are the game's business.
