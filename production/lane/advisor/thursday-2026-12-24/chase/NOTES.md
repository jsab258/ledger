# NOTES (chase, stopped cars, stolen cars). Read this first when cut off
Worked on 24 Dec 2026 from 08:23 to about 12:35, then stopped on the coordinator's word (allowance), five hours before the plan. Nothing outside this folder was changed; SP/night-code, SP/hook and /home/claude/lane are read only.

## What is where
- `game/src/*.js`, `game/handling.json`: copies of night-code, unchanged (car, collide, traffic, layout, path, util, evening/places). Never edit.
- `game/src/chase/`: the modules, see JOIN.md. rules.js has every number.
- `test/`, each with `node test/<name>.mjs` from this folder (`bash test/all.sh` runs all the checks, 10 to 30 minutes):
  checks: course (12 checks of the stop), misuse (the game calls it wrongly), break (ten tricks of a player), monkey (anything at all with the pad), fair (did they know too much), saves, slip (leaves the car unseen), onfoot, blocked (a street shut), two (second car);
  numbers: batch + table (many chases), theft (table of ways), cost;
  looking into one run: run (told line by line), crawl (drives at 8 mph for ever), hard (what came before a hard hit), near, what, shunt, cutpath, trace, slow, drive1, speed;
  what they stand on: world (a whole small town, no pictures), town, quarter (15 roads as boxes, from data/quarter.json), walkers (stick men), bots (the six Franks and one that creeps);
  page: build (makes chase.html from view.mjs and view.html; needs esbuild from SP/rs-test/node_modules), look3.py (pictures of it).
- `data/final-*.txt`: what the tests printed at the end. `old/`: earlier runs and scraps, only here in the scratchpad, may go.
- `copy.sh` copies everything finished to /mnt/user-data/outputs/chase.

## Rules I hold to
- mind.js never gets the player's car. Only senses.js does.
- State is plain data; save() and load() on every class. Chance only from Luck (small.js).
- No `//` in the middle of the long lines: twice it switched off the rest of one (the limit of sight, and the second car's road block, until 09:52: batches t1 to t7 are void).
- The machine is shared, 2 to 7 runs a minute. Never judge from fewer than about 20 runs of one kind.

## State
Done and green on the last code (24 Dec, 11:50 to 12:15): course 12 ok; misuse 11 of 11; break 20 of 20 ended; monkey 47 minutes of play, no fault; fair 30 exchanges, 0 leaks (and 20 more in an earlier run); blocked ok; slip and onfoot as meant. saves: two loads of one save run exactly alike, but 4 of 23 went on more than half a metre differently from the run that was not interrupted (car.js rounds what it saves), so that test ends with "4 went on differently" and exit code 1. That is known, not a new fault.

### The numbers: `node test/batch.mjs quarter 1 60 all 20 19 f1`, then `node test/table.mjs data/runs-quarter-f1.jsonl`
130 runs on the last code (22 of each kind), the quarter, eight in the evening. "Away" = lost him or he left the quarter.

| Frank | runs | stopped, waved on | caught | away | let go | chase, middle / nine in ten under |
|---|---|---|---|---|---|---|
| careful | 22 | 100 % | 0 | 0 | 0 | no chase |
| fast | 22 | 0 | 9 % | 87 % | 5 % | 82 / 164 s |
| reckless | 22 | 0 | 14 % | 86 % | 0 | 73 / 107 s |
| hides in a yard | 22 | 0 | 9 % | 73 % | 18 % | 104 / 192 s |
| gives up | 21 | 0 | 95 % | 5 % | 0 | 53 / 74 s |
| drives badly | 21 | 0 | 14 % | 48 % | 38 % | 156 / 207 s |

- All 108 chases: middle 76 s, nine in ten under 181 s, longest 210 s. Away: middle 78 s, nine in ten under 157 s; with the search behind it 145 and 222 s.
- Against the design: middle of a lost car chase 60 to 120 s: met (78). Nine in ten under 240 s: met (157). None over 240 s: met. His ruling of 1 to 3 minutes: met in the middle, a tenth runs to 3 and a half.
- Against other games (our research): GTA VI 27 to 122 s, middle 47, and RDR2 41 to 97 s, middle 70: ours is about as long as RDR2's.
- Let go: 11 for danger, 2 because it went on too long.
- Pandas stuck: 2 times longer than 6 s in 130 runs, the longest 8 s.
- Hits: panda into Frank 12 times in 108 chases, twice over 4 m/s (9 mph), hardest 5.6 m/s; Frank into a panda 30 times, hardest 9 m/s. Hardest a panda hit anything else: 2.9 m/s. Nobody on foot was struck by a panda, nor by Frank, in these runs.
- What they do in a chase: behind him 61 %, looking for him 23 %, to a corner ahead 9 %, beside him 3 %, boxing him in 3 %, across the road in front of him under 1 %.
- When he got away or was let go they had his number in 64 of 78 cases and his face in 9.

### Not done, in the order I would do it
1. The police catch few who really flee: 10 of 87 (without the one who gives up). The lengths are right, the share is low. Handles: `rules.police.callAnyway`, `comesAfter` (when the second car comes), `chase.alongMost`, and the constable's row in `SKILL` (hands.js). Second car's road block: on a street 9 m wide he drives round it. Staying at his side while the other blocks (`hem`) almost never comes about.
2. Runs: thousands were asked, 130 stand on the last code, 872 on earlier ones, in old/. No numbers for the block of the game or for daytime. `node test/batch.mjs block 1 40 all 20 19 f2`, `node test/batch.mjs quarter 1 40 all 14 19 f3`.
3. The theft table (`node test/theft.mjs 20`): the one in data/ has 8 runs a row and was made before passers-by became less suspicious of a quiet hand and the owner quicker on the step. The checks of theft run green after that change, the table was not made again.
4. The fresh helper who tries to break it: I have no tool to start one. break.mjs, misuse.mjs and monkey.mjs are my own tries. A fresh session should play that part.
5. Cost on a quiet machine, and in the quarter.
6. Look at chase.html once more after all changes to the driving: the last long look was before them; after them only stills and told runs.

## Traps
- car.js: reverse is the brake held at a standstill for .3 s. Steer + is right, yaw grows to the left, left of a car is (cos yaw, -sin yaw).
- A panda stands in `Collide.parked` as if asleep; the town's Collide meets Frank with it, its own `Bumps` everything else. Events with `second` are between others.
- A new way is planned about twice a second. Whatever a driver was doing for the old way (working her round) must be dropped when the new one is open: `S.anew`, `S.turning`.
- A way that goes back while the car is fast: he must brake in his lane first (`turns back`), else he swerves into what is parked.
- Anything a crew decides must rest on `c.s.last` or `c.s.fix`, never on `this.him`. After touching chase.js, mind.js or senses.js run test/fair.mjs.
- test/run.mjs and the others look at process.argv: start them as files, not with `node -e`.

## Found and mended
- Leak 1: "lost beyond 200 m" used Frank's true distance. Now: how far off he was when last seen. Leak 2: a noise nobody heard moved the row of chance; two rows now. Leak 3: at the order to stop his true speed and distance were used while he was out of sight; now what they last saw.
- Pandas wove at 45 mph (line jumped sideways): `now` moves over at 1.1 to 2.5 m/s, aims further ahead.
- Met him head on at 40 mph: now they pull over and turn after him (`meets`); if he only creeps they stand bonnet to bonnet (`face`).
- Dragged on for seven minutes through glimpses across the basin: once lost, he is known again only within 90 m (130 by day).
- Constable got straight back into the car: he knew nothing of Frank for the first tenth of a second.
- Followed a car doing 7 mph for three minutes without passing: the rule for passing asked for a street 8 m wide, and the way was planned to where Frank was, so once ahead they drove round the block to get behind him. Now the room is measured, the slower he goes the less they need, they stay on their own road beside him, slow down in front, and the second car stays at his side (`along`, `block`, `hem`).
- Stood for two minutes before a narrow place, forwards and back: after three times stuck they take the street for shut for two minutes and go another way (`jammed`).
- Called second car came in facing out of town. Mended.
- A panda touching another car was counted as a blow between Frank and the panda, and shook the panda twice. Mended at 10:22 (touch numbers before that are too high).
- Every neighbour within hearing rang the police (ten calls for one window). Now some do not hear, and each call makes the next less likely.
- map.json of the blueprint: 15 bollards of the foot lanes and 5 lamp posts stand inside the carriageway (centre line of the road the lane meets). Left out in the test quarter; whoever builds the real one must move them to the kerb.
- The car worked itself round for 25 s because its own constable stood in its way and ran after a door that moved: now the driver waits for his mate, six seconds at most.
- Backing off a wall towards the panda was taken for coming at it: they stood and waited. Mended.
- Ran at 45 mph into cars that pulled out of side streets or turned across: drivers near a crossing now stop before it or clear it, and the constable reckons with a car that brakes in the middle.
- Two pandas side by side pushed each other into parked cars: the one nearer to him goes first, the other drops in behind.
- He forgot the car behind him: now there is a mirror, 32 m.
