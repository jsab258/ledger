# Joining the chase to the game

Nothing of the game was changed. Copy `game/src/chase/` to `game\src\chase\`. It needs the game's own `car.js`, `collide.js`, `path.js` (copied beside it here only so that the tests run) and `handling.json`. No three.js in it, no clock, no Math.random.

## The files
| file | what it does |
|---|---|
| chase.js | `Chase`: the course from the first look to who knows what afterwards. The only file the game calls, with theft.js |
| theft.js | `Theft`: taking a parked car, who notices, the telephone. `sitIn(car, parked, H)` puts the player's car in the parked one's place |
| rules.js | every number, with where it comes from |
| words.js | the 62 lines and when each is said |
| rig.js | a second real car: car.js and handling.json once more, and collide.js from its own side |
| hands.js | a man at the wheel: line, pace, side, working her round. He gives the same four numbers as the pad |
| mind.js | a panda's crew: what they know and what they do about it |
| senses.js | eyes and ears. The only file that is told where Frank is |
| guess.js | where he could be by now |
| posts.js | where he has to come by: every way he can take from where he was last seen, and at which mouth of a street a car would stand best |
| keep.js | saving to the last figure: the pandas, Frank's car, the street, other people's cars |
| roads.js | the streets as a net, the way from here to there, a way as a line to drive |
| foot.js | a constable on his feet |
| folk.js | what other cars and walkers do |
| small.js | sums and chance that can be saved |

## In main.js
1. **Make it, before ParkedView** (the pandas stand in `W.parked` like the traffic, so ParkedView draws them, the camera rises over them, people keep off them, and Frank's car hits them):
```js
import { Chase } from './chase/chase.js';
// after: W.parked.push(...traffic.list);
const chase = G.chase = new Chase({ layout, handling: H, world: W, ground, seed: 1990,
  light: (x, z) => LIGHT(x, z), night: () => NIGHT(),              // 0..1; evening/lamps.js: lightAt(x, z, G.evening.h), 1 by day. night: 0 day, .5 dusk, 1 dark
  minute: () => GAME_MINUTE(),                                     // the rules' own clock, for the records
  look: { plate: 'E412 TKL', colour: 'white', model: 'saloon', sign: null } }); // what can be seen of Frank's car: change `chase.look` when he drives another
```
   The seats: `G.parkedView.seat(who, ..., traffic.T.count + 1)` needs `+ 3` so that the pandas have a driver.
2. **Every step** (1/120 s), in `step()`:
```js
car.step(DT, ...); G.traffic.step(DT, ...);
chase.before(DT, cx);        // the pandas drive, the constables walk, traffic pulls in
W.step(DT);
people?.step(DT, { ..., traffic: chase.cars.length ? [...G.traffic.list, ...chase.cars] : G.traffic.list, ... }); // so that people see the pandas as cars
chase.after(DT, cx);         // who saw what, what follows from it
```
   `cx` is one object kept from step to step: `{ car, frank, people: PEOPLE, traffic: G.traffic.list, struck: STRUCK, lamps: true, horn: S.horn }`.
   - `PEOPLE`: `[{ id, x, z, yaw, vx, vz, down, knows }]` of `G.people.list` (knows: he knows Frank by sight; it decides whether a witness can name him). Refill the same objects.
   - `STRUCK`: this step's people whom Frank's car has just hit, `[{ id, x, z, v }]`; empty otherwise. Read it from people.js where a passer-by goes `hit`.
   - `lamps`: are Frank's headlamps on. The game has no switch for it yet; the design has one (1.2.6). Without the switch leave it true.
3. **Bring in the patrol**: `chase.patrol()` puts the panda on its round somewhere out of sight, `chase.patrol({ x, z, yaw })` at a place. `beat: [[x, z, seconds], ...]` in the constructor gives it the round of data/police.json with its stops; without it, it takes every wide street in turn. `chase.reset()` in the game's `reset()`.
4. **After an arrest** the phase is `caught` and stays so, the pandas stand. Fade, let the hours go by, then `chase.over()`.
5. **The talk at the window**: at the event `at_window` set `chase.held = true`, open the talk, end it with `chase.verdict('go')` or `chase.verdict('arrest')`. If you do nothing, the constable goes through it by himself in about 40 s.
6. **Fists**: when the fight rules put a constable down, call `chase.felled(id, seconds)`. When Frank's car hits one, chase.js sees it by itself.
7. **Taking a car**: `const theft = new Theft(chase, { cars, homes })`. `cars` is `{ parkedId: { plate, colour, model, owner: { id, x, z, nerve, phone, wants, home }, keyIn, lent } }`, `homes` the other doors `[{ id, x, z, law, phone }]` (nerve, law: 0 to 1; wants: the minute he next goes to his car). At a car door `theft.choices(id, tools)` says what he can do with what is in his pockets (`strip`, `lever`, `stone`, `screwdriver`, `key:<id>`), `theft.begin(parked, choice)` starts, and every step after `chase.after`: `const done = theft.step(DT, { x, z }, buttonHeld)`. When `done` comes back: `sitIn(car, parked, H)`, `frank.state = 'drive'`, `chase.look = done.look`. Set `theft.s.taken.moved = true` once she has rolled 4 m. `theft.cutAlarm(id)` when he has the bonnet up.
8. **The soft edge** (blueprint FIT-G3, built as written). `ENDS: [{ x, z, name }]` exported by layout.js names the roads that go on. Whoever reaches the end of one with the police after him, by car or on foot, is out: the event `edge` comes, the result has `how: 'edge'`, the chase ends as lost and nobody is caught by the end of the map. Then:
```js
// at the event 'edge': fade, let 30 game minutes go by on the rules' clock, and while it is dark:
const back = chase.passed(30);          // { x, z, yaw, waits: { x, z, yaw } | null }
car.place(back.x, back.z, back.yaw);    // he comes back by the same road
```
   - The second car is back on its own beat, nobody is on foot any more, and the patrol stands on that road, lamps on him as he comes, until six in the morning. In his own car they know the number and the car, and stop him (`wanted`); a taken car stays wanted as taken (`car_taken`) and whoever comes back in it is stopped in it. Without a number they let him pass. Checked by `node test/out.mjs`.
   - One departure, with its reason: if nobody saw him go out and he was last seen on another road, the patrol does not wait at the way out but where they last had him (as DP5-C03 says for any lost chase). It would else stand where nobody can know he went. The result then has the note `unseen`, and the police go on looking until `passed` is called.
   - The second car comes in by one of these roads and may meet him right there, so each of them needs a bend, a brow or a bridge at the end of what is built, behind which a car may come into sight. It never appears closer than 40 m to Frank.
9. **The next morning**: `chase.morning()` after a chase he got away from: `{ found, how, at, where, could, line }`. `how`: `plate` (they had the number and the car is his or the firm's: a constable at the keeper's door at ten), `sign` (they ask at the office whose name was on it), `face` (a constable knows him again when he next passes within 25 m). `could` lists the people who know him and saw it; whether they say so is for the evening's minds. For a taken car set `chase.look.taken = true`: then the number leads to its owner and not to him. The number stays on the station's list (`report().police.plates`, why: car_taken) for its days.

## What it tells the game
`chase.events`, new every step: `{ type, x, y, z, strength 0..1, reach (m), ... }`.

| type | what for |
|---|---|
| struck | a constable goes down before Frank's car or by his hand (hurt, up again after 2 to 16 s; nobody dies) |
| car_found | the crew stands beside the car he has left. From now on they look for a man on foot near it |
| siren_on, siren_off | the two-tone horns start and stop (`id`). While they sound, `chase.now.sirens` has `{ id, x, y, z, strength, wall }`; wall: a house stands between |
| horns, flash | once when he is told to stop: two tones and a flash of the headlamps |
| lamp_in_mirror | the blue lamp appears in his mirror. While it is there, `chase.now.mirror = { strength, side, d }`; `chase.now.lamps` has every turning lamp |
| tyres, crash | of a panda, with place and strength |
| radio, shout | `line` (a key of words.js), `text`, `who`; radio carries only 9 m: he hears it when he stands beside an open panda |
| car_door, at_window | a constable gets out or in; he is at Frank's window |
| gasp | a walker jumps clear |
| end | for the game: how it ended (caught, lost, edge, letgo, stopped) |
| phase, edge | for the game, not for ears: calm, signal, stopped, chase, search, drop, caught; he is out of the quarter (`way`: which road): call `chase.passed(30)` |
| from theft.js (they come one step later) | noise (`what`: glass, door_forced, lock_snaps, starts, at_the_car, car_door, car_alarm), hands, window (a light goes on), owner_out, owner_at_car, phone |

To draw besides: `chase.s.men` = `[{ id, x, z, yaw, v, mode, driver }]` (up to two from each panda; when `chase.crews[i].s.driverOut` is true nobody sits in that car) with mode stand, walk, run, getting out, jump, down, halt (he stands in the gap beside the car that stands across the road, his hand up). `chase.cars[i].blue` = the lamp turns. A panda model (white, blue band, lamp on the roof) does not exist yet: until then `model: 2` of the parked cars is drawn.

## What stays afterwards
`chase.report()` gives `{ events, holds, police, results }`.
- `events` and `holds` have the fields of the evening's `rules/minds.js` (`id, kind, min, at, by, on` and `id, ev, kind, who, how, by, rung, sure, from, fromHold, hop, min, slots, lost, because, told`), with the same ladder (nothing, a noise, a shape, a mark, a face, known) and the same sureness for each rung. Kinds: speed, reckless, fled, hit_thing, hit_car, hit_person, struck_officer, car_taken, no_lamps. In `slots`: when, where, way, hit, and `car: { colour, model, sign, plate, dent }` as far as that person made it out (a plate half read is `E412 ...`).
- The evening's door has no input for this yet. `{ crash }` can be sent for hit_thing and hit_car. The rest wants one new input, for instance `{ seen: { event, holds } }`, which calls `happened` and `hold` as they are.
- `police.plates` is the station's list: number, why, since when, for how many days. A panda that reads a number on it stops the car. `results` says for each time how it ended, by what (`by`: road block, between two cars, after a crash, dead end, turning or standing, on foot, at the stop), how long it took, whether they have the number and the face.

## Saving
`chase.save()` gives plain data (up to 60 KB in the middle of a chase), `chase.load(o)` takes it back, to the last figure; `theft.save()` and `load` the same. **The rest of the street has to be saved as exactly**, else the chase goes on differently: car.js rounds the dents it saves. Use what is in keep.js instead of `car.save()`:
```js
import { keepTown, giveTown, savable } from './chase/keep.js';
new Traffic({ ..., rnd: savable(new Luck(seed)) })            // the same row of chance as seeded(seed), only that it can be saved
const o = { town: keepTown(W, G.traffic), chase: chase.save() };  // save between two steps, never inside one
giveTown(W, o.town, G.traffic); chase.load(o.chase);              // into a fresh town or into the one that has run on
```
The passers-by (people.js) and Frank on foot have to be kept just as exactly by whoever owns them: `keep(o, [names to leave out])` and `give(o, data, [...])` do it for any object. Proved with the test's stick men, not with people.js.

## Another street layout
Nothing knows the block. What the chase reads of a layout:
- `LINES`: centre lines `[{ name, title, pts, width, kind }]`. Crossings are found by itself, also where a line only touches another. Narrower than 5.2 m counts as one car wide. `kind: 'yard'` (or a name with "yard" in it) = a place to pull in, a dead end; nobody drives through it on patrol. `title` is what is said over the radio ("Quay Street"); without it the name is said.
- `height(x, z)`, `kerbDist(x, z)` (below 0 on the road; optional), `ENDS` (optional).
- everything solid through `Collide`: walls, posts, parked cars. What is lower than eye height is looked over.
Tested on two: the block of the game, and the whole quarter of 15 roads (`test/quarter.mjs`, boxes cut from data/map.json, never meant to be drawn). For the real quarter: give the lines, look whether `new Net(LINES).nodes` has a node at every crossing (`node test/map.mjs` draws it), and run `node test/share.mjs run new 1 10 quarter`.
Lanes matter more than anything: a chase is lost where sight can be broken. The test quarter has few places for that (numbers in NOTES.md).

## Cost
Processor time for one picture at 60 a second (two steps), without the town's own collisions, traffic and walkers, on a quiet machine (`node test/cost.mjs 6`):

| | before | now |
|---|---|---|
| street, patrol only | 0.159 ms | 0.140 |
| street, blue lamp behind him | 0.279 | 0.265 |
| street, chase with one panda | 0.254 | 0.248 |
| street, chase with two | 0.483 | 0.470 |
| street, search | 0.306 | 0.289 |
| **street, all together** | **0.279** | **0.265** |
| **the test quarter, all together** (mean of six) | **0.137** | **0.157** |

In the street of today a picture costs a twentieth less. In the test quarter it costs 0.02 ms more, and I know why: the ground under the pandas is remembered so that the true ground need not be asked twenty-four times a step. That pays where the ground is as detailed as in the game's street. The test quarter has a nearly flat stand-in for a ground, cheaper to ask than to remember; without the memory it costs 0.145 there, as before. A picture lasts 16.7 ms.

One step in a hundred takes about 0.4 to 1.5 ms. This was measured on this machine and not on his.

## Known when joining
- `chase.look` has to change with the car Frank drives, else the police read the wrong number.
- Frank on foot runs 5.5 m/s in the tests and never tires; a constable runs 5.2 m/s and is blown after 12 s. If the game gives Frank wind for ever, a straight run is his best way out. He should tire too: that belongs to whoever owns Frank's legs.
- A passer-by who stands before the bonnet of a panda with its lamp on should step aside: `chase.folk.wish.get(id)` says `{ mode: 'aside', dx, dz }`. The test's stick men do it. If people.js does not, the panda stands for a second and a half, backs up and goes round him.
- A panda touching somebody else's car is reckoned twice (once by the panda's own collide, once by the town's): the bounce is a little too hard. Harmless, but do not count those as blows for Frank (`event.second`).
- map.json has 15 bollards of the foot lanes and 5 lamp posts (lamp_north_road_7, lamp_north_road_10, lamp_ginnel_2, lamp_ginnel_3, lamp_yards_lane_1) inside the carriageway. In the real quarter they must stand at the kerb, or cars get stuck on them.

## Not tested without the picture
- How the pandas look when drawn by ParkedView; the driver figure in them; the constables' bodies (people.js has to lend them).
- That passers-by of people.js keep off the pandas and jump: they get them as traffic cars, and folk.js only turns their heads (`chase.folk.toGame(G.people.list)`, call it five times a second). The jumping was tested with stick men.
- Sound: no horn, bell or tyre sound was made; only when, where and how loud.
- Whether the blue lamp in the mirror is enough for a player to notice that he is meant.
- The player's own hands. The test drivers are programs; three strangers played through programs they wrote themselves.
- `sitIn` changes place and dents only: the car taken drives like Frank's own. Weight, look and door positions belong to whoever makes the parked cars enterable.
