status: done

## What I did

Rehearsed B1, the Labs menu and the walking lab, on a throwaway copy of origin/stage-1-build (branch lane-J12b). I built a working walking lab on the game's own code: a `labs` phase, a Labs entry on the title, the Labs menu with the five labs, the three drills of the B1 block (Pace, Turns, Tight rooms), fixed starts from a new data home, Reset from the drill's seed, notes kept in browser storage, the tight room's door, the drill's keys and pad bindings, footstep sounds by surface and gait, and door sounds named for the harness's `mix()`. I did not build the pad's opening button check, Doors and prompts, Camera re-centre, the 100 ms measure, the friends'-build flag, the account database, or the real sound files.

## What is next

For the real B1 builder: read lane/REHEARSAL.md, then start with the phase and the read-back, as its advice lists. The three labs not built are marked in the menu; the two missing drills and the button check need a scope decision. The wet faces wait on C6 (not in this copy).

## Files that matter

- `lane/REHEARSAL.md`: the rehearsal notes, the findings and the advice.
- `data/labs.json`, `data/schemas.json`: the labs' data home and its schema.
- `src/labs.js`: the menu, drills, Reset, notes, lab keys.
- `src/main.js`, `src/player.js`, `src/audio.js`, `src/game/mapwalk.js`, `src/index.html`: the wiring and the small changes to existing files.
- `src/game/spine_files.js`: regenerated after the new data file.
- `lane/checks/lab_data.mjs`, `lane/checks/lab_check.mjs`: the checks.

## Checks I ran and their results

- `node build.mjs --out /tmp/j12b-dist`: built, 8,002 KB bundle, exit 0.
- `python3 harness/data_validator.py --data data`: 0 failures in 291 files (0 of 9,702 records without src).
- `node lane/checks/lab_data.mjs`: 19 passes.
- `node lane/checks/lab_check.mjs /tmp/j12b-dist 1990`: 31 passes, no page errors. It covers the title entry by keys and pad, the five-lab menu, all three drills' fixed starts, Reset, the same first 10 s twice, footsteps and a door heard by `mix()`, the tight room camera, notes surviving a reload.
- `node harness/determinism_lint.mjs --root . --modules /home/claude/ready-start/node_modules`: 0 in 122 simulation files.
- The repository's `npm test` and `tools/numbers.mjs` were not run: this sparse copy has no tools/lane/prototype node_modules and no tools/numbers.mjs. The determinism lint and data validator stand in.
