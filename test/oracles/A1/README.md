# A1 oracles: The start and the fixed step

Written by the verifier opening A1 (run hb-20261207-2043-verify, 7 December 2026), from STAGE-1-PROMPT heading 5 A1
(Builds, Finish, Routes), blueprint 8.11.1, 8.11.2, 9.13.1 and 9.13.3, law 5, the TP rows of COVERAGE-1.csv and
FINISH-1.md's "Logic step" row. Read-only to the builder from "A1 tests red" on (BUILD-METHOD 4.4).

Run: `node test/oracles/A1/run.mjs DIST [--ready-start DIR] [--out RESULT.json] [--only O2,O4]`

- DIST is the folder the game's own build writes: index.html and everything it loads. The game is served from it on
  127.0.0.1 and opened in Chromium with the harness's reads and monitor collector installed before it loads.
- The oracles speak to the game only through harness/door-record.mjs (launch, tick, save, restore, screen, perf);
  the harness's own reads are the monitor channel at the paths of harness/monitor-paths.json (faults, tick_ms,
  town_ms, people, frank and the rest) and the harness clock the launch installs (window.__ledgerClock, harness/clock.mjs).
  The stage 1 core keeps its records at those paths (monitor-paths.json: "the stage 1 core keeps these records at
  these paths"); the paths were not amended at this opening.
- LEDGER_NODE_MODULES names the ready-made start's node_modules for the determinism lint; A1_LOG_DIR the folder
  for the door logs (harness/door_check.py reads them at verification).
- A1 proves no story and has no second route: each browser oracle runs from two seeds, 1990 and 20261207.

| Id | Checks | Source line |
|---|---|---|
| O1 | the ready-made start matches harness/ready-start.json (ready_start.py check exits 0) | A1 Finish "the start matches its hash"; 9.13.3; TP-09 |
| O2 | (amended 8 Dec) from New game by Enter, the ferry shot ended by Escape, control reached: 6,000 single ticks at walking pace holding the first hourly town call; the game's own tick log's 99.9th percentile under 4 ms, not under-reported against the harness clock, perf() p999 under 4 ms; the town step read every tick, above 0 at least once and never over 2 ms; no page error | A1 Finish; FINISH-1 "Logic step"; 8.11.1; 8.11.2; TP-06.2 |
| O3 | one game week (1,209,600 steps) twice from one seed: the monitors' read at every game hour and the end save's size identical; the world moves; FAULTS empty; no page error | A1 Finish "one game week twice from one seed gives the same record"; law 5; 9.13.1; L5 |
| O4 | the harness clock installed for the launch seed at a 1/60 s step; 7,200 steps are exactly 120 real seconds and 60 game minutes, twice | A1 Finish "a game hour takes 120 real seconds"; ruling of 24 Nov; 8.11.2 |
| O5 | the determinism lint over src/game/ and the town's bridge exits 0 (3, nothing read, fails) | A1 Finish "the determinism lint clean"; heading 2 build rules |
| O6 | FAULTS empty at start; a fault text planted in the faults record (scratch run) is drawn on the page within 60 steps, read by the harness's screen() | A1 Finish "FAULTS on screen"; TECH-PLAN 2; TP-08.4; FINISH-1 section 3 |
| O7 | save at two game hours, play one hour, restore, play the same hour: the monitors' reads every 600 steps identical | law 5 "a reload never rerolls"; TP-08.3; 9.13.3 |
| O8 | src/game/ has simulation files and none imports src/render/, ui.js or audio.js | 9.13.1 "no layer calls upward"; TP-02.5; TP-05 |
| O9 | (added 8 Dec) input through door.press moves Frank as the monitor channel reads him: still with no key, at least 1 m for KeyW held 120 ticks, at least 1 m back for KeyS; paused by Escape, KeyW moves him not; control().movesFrank equals what was seen in both states | A1 Builds 9.13.3 (press, control; TP-08.3); 9.13.1; 8.11.2 |
| O10 | (added 8 Dec) door.tick's steps counted where they run; on the real clock with no door tick the frames step the game, no frame over 5 steps, the steps follow real time within the cap, the game clock moves 1 minute a 120 steps, KeyW held moves Frank; a 400 ms stall runs at most 5 steps a frame | 8.11.2 (accumulator, at most 5 steps a frame); A1 Finish (120 real seconds a game hour); 9.13.3 |
| O11 | (added 8 Dec) with no door call the page shows its title ("New game" visible), its frames step the game and the picture is not one flat colour; the time to title recorded (judged on his PC) | A1 Builds (the start; 9.13.3); 8.11.1 "page open to title 5 s" |

Red on stage-1-build at the opening (no game built yet): all eight fail (O1 nothing checked, O5 nothing read,
O8 no simulation files, O2 to O4, O6, O7 no built game). Each browser oracle was also run on a scratch stub page
outside the repository: it passed on a sound stub and failed on a planted fault (a 45-second hour for O4, a reroll
on restore for O7, no FAULTS panel for O6, a 3 ms town step for O2, Math.random in the step for O3 and O7).

Audit line, 8 December 2026, verifier hb-20261208-1143-verify: O2 amended on the ruling of hb-20261208-0244-verify
(STATE.json a1_carry o2_ruling). As first written O2 ticked 6,000 steps from launch at the title, where the town is
never stepped (town_ms 0 on every tick) and no hourly town call can fall in 50 game minutes, so it proved nothing of
play. The amended O2 reaches play as a player does and places its window over the first hourly town call after the
new game (B-026). Seen on scratch builds of the real game outside the repository, both seeds: the town step padded
to 3 ms on its hourly call fails (town worst 3.8 and 4.2 ms); the town never stepped fails (no reading above 0).
Frozen again from this commit; read-only to the builder.

Audit line, 8 December 2026, verifier hb-20261208-1443-verify: O9, O10 and O11 added, the A1 oracle hardening owed
before A2 (advisor amendment of 8 Dec 12:26; STATE.json harness_due). A shadow build (DeepSeek, 8 Dec) passed O1 to
O8 twice while its keys reached nothing, its control() answered a hardcoded movesFrank: true, its frame loop never
stepped the game and nothing launched on load. The new oracles read only through the door and the harness's own
reads: Frank's place by the monitor channel, the steps by frames.js (a counter wrapped on the step function at
monitor-paths.json "step", noted at every frame before the game's loop), the picture by a screenshot. A door answer
is believed only where it matches what is seen. lib.mjs openGame takes further init scripts and can open without a
launch. Seen on scratch builds of the real game outside the repository, both seeds: keys that reach nothing fail O9
(KeyW and KeyS move 0 m); control() hardcoded true fails O9 (says movesFrank while paused, KeyW moves 0 m); a frame
loop that never steps fails O10 (0 steps in 6 frames); the per-frame cap removed fails O10 (193 steps in one frame,
51 to 71 after a stall); the loop started only by door.launch fails O11 (0 steps on load). On the green A1 build
05c48fb6de88 all three pass, both seeds; A1 stays green. Frozen from this commit; read-only to the builder.
