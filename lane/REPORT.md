# J24 report: a save inside Mickey's must not strand Sheila

## Cause

src/game/mapstand.js kept each person's town (prototype) place only in a module Map (BACK). The save wrote the
person's record while he stood in the map room, without that place. On a fresh page BACK was empty, so
unstandRoom had nothing to restore and left him in the map room.

## Change by file

- src/game/mapstand.js: removed BACK. standInRoom now stores the town place as plain data on the person's own
  record (P.mapBack: space, x, z, ang, goalKey, route, moving, state). packPeople and unpackPeople already
  carry every non-derived field of a person, so mapBack travels in the save and comes back on Continue.
  unstandRoom restores from P.mapBack and deletes both mapRoom and mapBack.
- test/builder/j24_save_room.mjs: new end-to-end check. Walk to Mickey's door, E to enter, Escape, Save and
  quit to the title, read the stored save, close the page, open a fresh page with the stored save, Continue,
  step right from the counter to the door prompt, E to leave, compare Sheila's record with the record at the
  door before entering (space, x, z, ang, goalKey, route, moving, state, mapRoom cleared), then 7200 steps
  (an hour) and check she is still in the town frame and not in mickeys_office.

## Test before and after

Command: `node test/builder/j24_save_room.mjs DIST --seed 1990` (DIST built with `node build.mjs --out ...`).

Before, on a build of stage-1-build head (build bda8bdbf9ced), exit 1, 7 checks, 2 failed:
- "once Frank is out, Sheila is back in the town's prototype frame exactly as before he went in": false;
  before {x 1004.1, y 997.1, space mickeys}, after {x 126.52, y 11.82, space mickeys_office}, mapRoom null.
- "an hour on, Sheila is still in the town's frame and not left in the map room": false; after 7200 steps she
  was still in mickeys_office at (126.52, 11.82), mapRoom null.
The other five checks passed, including entering the map room, writing the save and Continue in the office.

After, on a build of this branch (build 663e2f6b23f7), exit 0, all 7 checks passed. Sheila's record after
leaving equalled the record before entering: space mickeys, x 1004.1, z 997.1, ang 0, goalKey
mickeys:sheila|work, route null, moving false, state work, mapRoom null, mapBack absent. An hour later she
was still in mickeys at the same place, mapRoom null, no page error.

## Oracles of A5

Command: `node test/oracles/A5/run.mjs DIST --out RESULT.json` on this branch's build, default two seeds
(1990 and 20261207); the oracles were not edited. Exit 0.
- A5-O1: pass, both seeds pass.
- A5-O2: pass, both seeds pass.
- A5-O3: pass, both seeds pass.
- A5-O4: pass, both seeds pass.
Driver steps 8324 each seed, Sheila at the counter in mickeys_office, Frank within 2.5 m, no page errors.

## git diff --stat origin/stage-1-build...HEAD

```
 lane/CRITIQUE.md               |  16 ++++
 lane/HANDOFF.md                |  20 +++++
 lane/REPORT.md                 |  58 +++++++++++++
 lane/STATE.json                |  26 ++++++
 lane/TASKS.md                  |  10 +++
 src/game/mapstand.js           |  11 +--
 test/builder/j24_save_room.mjs | 181 +++++++++++++++++++++++++++++++++++++
 7 files changed, 317 insertions(+), 5 deletions(-)
```
