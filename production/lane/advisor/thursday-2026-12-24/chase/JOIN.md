# Joining the chase to the game

Nothing of the game was changed. Copy `game/src/chase/` to `game\src\chase\`. It needs the game's own `car.js`, `collide.js`, `path.js` (copied beside it here only so that the tests run) and `handling.json`. No three.js in it, no clock, no Math.random.

## The files
| file | what it does |
|---|---|
| chase.js | `Chase`: the course from the first look to who knows what afterwards. The only file the game calls, with theft.js |
| theft.js | `Theft`: taking a parked car, who notices, the telephone. `sitIn(car, parked, H)` puts the player's car in the parked one's place |
| rules.js | every number, with where it comes from |
| words.js | the 46 lines and when each is said |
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
8. **Leaving the quarter**: `ENDS: [{ x, z, name }]` exported by layout.js names the roads that go on. Whoever drives out while a panda has him in sight and is closer than 45 m has **not** got away: the phase is `caught`, the result says `by: 'on the road out'` (out there the road is straight, there is nothing to turn into, and the next car comes from there). Fade as after any arrest. Else the event `edge` says he has gone; what then happens (an hour goes by) is the game's. `rules.js edge.near: 0` brings back the old rule (whoever is out is away). This differs from the blueprint's soft edge (FIT-G3), because "straight for the nearest way out" worked nine times in ten: a decision for the advisor.
   - From 90 m before the way out the event `edge_held` tells once that he is making for it with them behind him. Something should tell the player: a passenger, or Frank to himself.
   - If nobody saw him leave, the result `edge` with the note `unseen` is there at once, but the pandas go on looking as before (they cannot know). The game need not wait for them.
   - The second car comes in by one of these roads, so each of them needs a bend, a brow or a bridge at the end of what is built, behind which a car may come into sight. It never comes in closer than 45 m to Frank.
9. **The next morning**: `chase.morning()` after a chase he got away from: `{ found, how, at, where, could, line }`. `how`: `plate` (they had the number and the car is his or the firm's: a constable at the keeper's door at ten), `sign` (they ask at the office whose name was on it), `face` (a constable knows him again when he next passes within 25 m). `could` lists the people who know him and saw it; whether they say so is for the evening's minds. For a taken car set `chase.look.taken = true`: then the number leads to its owner and not to him.

## What it tells the game
`chase.events`, new every step: `{ type, x, y, z, strength 0..1, reach (m), ... }`.

| type | what for |
|---|---|
| struck | a constable goes down before Frank's car or by his hand (hurt, up again after 2 to 16 s; nobody dies) |
| car_found | the crew stands beside the car he has left |
| siren_on, siren_off | the two-tone horns start and stop (`id`). While they sound, `chase.now.sirens` has `{ id, x, y, z, strength, wall }`; wall: a house stands between |
| horns, flash | once when he is told to stop: two tones and a flash of the headlamps |
| lamp_in_mirror | the blue lamp appears in his mirror. While it is there, `chase.now.mirror = { strength, side, d }`; `chase.now.lamps` has every turning lamp |
| tyres, crash | of a panda, with place and strength |
| radio, shout | `line` (a key of words.js), `text`, `who`; radio carries only 9 m: he hears it when he stands beside an open panda |
| car_door, at_window | a constable gets out or in; he is at Frank's window |
| gasp | a walker jumps clear |
| edge_held | he makes for a way out with a panda close behind him (once) |
| phase, end, edge | for the game, not for ears: calm, signal, stopped, chase, search, drop, caught; how it ended |
| from theft.js (they come one step later) | noise (`what`: glass, door_forced, lock_snaps, starts, at_the_car, car_door, car_alarm), hands, window (a light goes on), owner_out, owner_at_car, phone |

To draw besides: `chase.s.men` = `[{ id, x, z, yaw, v, mode }]` with mode stand, walk, run, getting out, jump, down, halt (he stands in the gap beside the car that stands across the road, his hand up). `chase.cars[i].blue` = the lamp turns. A panda model (white, blue band, lamp on the roof) does not exist yet: until then `model: 2` of the parked cars is drawn.

## What stays afterwards
`chase.report()` gives `{ events, holds, police, results }`.
- `events` and `holds` have the fields of the evening's `rules/minds.js` (`id, kind, min, at, by, on` and `id, ev, kind, who, how, by, rung, sure, from, fromHold, hop, min, slots, lost, because, told`), with the same ladder (nothing, a noise, a shape, a mark, a face, known) and the same sureness for each rung. Kinds: speed, reckless, fled, hit_thing, hit_car, hit_person, struck_officer, car_taken, no_lamps. In `slots`: when, where, way, hit, and `car: { colour, model, sign, plate, dent }` as far as that person made it out (a plate half read is `E412 ...`).
- The evening's door has no input for this yet. `{ crash }` can be sent for hit_thing and hit_car. The rest wants one new input, for instance `{ seen: { event, holds } }`, which calls `happened` and `hold` as they are.
- `police.plates` is the station's list: number, why, since when, for how many days. A panda that reads a number on it stops the car. `results` says for each time how it ended, by what (`by`: road block, between two cars, after a crash, dead end, turning or standing, on foot, on the road out), how long it took, whether they have the number and the face.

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
Tested on two: the block of the game, and the whole quarter of 15 roads (`test/quarter.mjs`, boxes cut from data/map.json, never meant to be drawn). For the real quarter: give the lines, look whether `new Net(LINES).nodes` has a node at every crossing (`node test/map.mjs` draws it), and run `node test/batch.mjs quarter 1 20`.
Lanes matter more than anything: a chase is lost where sight can be broken. The test quarter has few places for that (numbers in NOTES.md).

## Cost
Measured 24 December with `node test/cost.mjs`, on two cores shared with four other jobs (load 8 on 2 cores), so the rare long steps are mostly other jobs. Only `before` and `after`, without the town's own Collide, traffic and walkers. The block; the quarter was not measured.

| what goes on | one step (1/120 s), average | one picture at 60 (two steps), average |
|---|---|---|
| panda on patrol | 0.36 ms | 0.72 ms |
| blue lamp behind him | 0.50 ms | 1.06 ms |
| chase, one panda | 0.51 ms | 1.02 ms |
| chase, two pandas | 0.88 ms | 1.76 ms |
| search | 0.75 ms | 1.50 ms |

One step in a hundred took over 8 to 17 ms here. How much of that is the shared machine and how much a real peak (working a car round, `Driver.plan`) must be measured on his PC. If it is a real peak: let the crews think in turn, not both in the same step (`this.k % 6` in chase.js `before`).

## Known when joining
- `chase.look` has to change with the car Frank drives, else the police read the wrong number.
- A panda touching somebody else's car is reckoned twice (once by the panda's own collide, once by the town's): the bounce is a little too hard. Harmless, but do not count those as blows for Frank (`event.second`).
- map.json has 15 bollards of the foot lanes and 5 lamp posts (lamp_north_road_7, lamp_north_road_10, lamp_ginnel_2, lamp_ginnel_3, lamp_yards_lane_1) inside the carriageway. In the real quarter they must stand at the kerb, or cars get stuck on them.

## Not tested without the picture
- How the pandas look when drawn by ParkedView; the driver figure in them; the constables' bodies (people.js has to lend them).
- That passers-by of people.js keep off the pandas and jump: they get them as traffic cars, and folk.js only turns their heads (`chase.folk.toGame(G.people.list)`, call it five times a second). The jumping was tested with stick men.
- Sound: no horn, bell or tyre sound was made; only when, where and how loud.
- Whether the blue lamp in the mirror is enough for a player to notice that he is meant.
- The player's own hands. The six test drivers are programs.
- `sitIn` changes place and dents only: the car taken drives like Frank's own. Weight, look and door positions belong to whoever makes the parked cars enterable.
