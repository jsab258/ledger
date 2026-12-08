# PROGRESS

Builder progress lines for the stage 1 build. Append only.

## A1 slice 1 (2026-12-08, DeepSeek trial)
Built the game from nothing (src/, data/, the game's own build files) around the harness's fixed contract:
- the fixed 1/60 s logic step (src/game/sim.mjs) with the harness clock installed at launch (src/clock.mjs mirrors harness/clock.mjs);
- the world and its records at the frozen monitor paths (src/game/world.mjs): LEDGER.G.tom (Frank Nowak), people, money, x.econ, ev, transfers, ledger, scene, perfLog;
- the test door (src/door.mjs, src/main.js): launch, press, tick, save, restore, perf, places, road, control; screen and mix are the harness's own reads;
- presentation (src/render/render.js, src/ui.js, src/audio.js): a top-down street view and the FAULTS panel;
- build.mjs assembles DIST and stamps the git sha as the build id.
Oracles O1 to O8 pass individually (O1 hash, O2 tick budget, O3 week same record, O4 game hour, O5 determinism lint, O6 faults on screen, O7 reload, O8 layers). Full suite twice pending at wrap-up.
Numbers live in data (data/tune.json, data/town.json), each with its src; the numbers lint and dead rules read zero.
