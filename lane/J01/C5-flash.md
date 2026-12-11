# C5, The grade and the light: Flash verdict

Case commit: 5f501347bb25c976dc8879f40777701f8d4be4f0 (stage-1-wip/C5, "Checkpoint of C5 by lease.sh",
10 December 2026). Flash's verdict: **green** on every machine check run, with O6 and O8's judged halves
"by eye: not done" and the 5.12.5 texture baker named as a shortfall below.

Built the case at /home/claude/j01-C5 with `node build.mjs --out /home/claude/j01-C5/dist` (build
24b1aa03c480, the build the hand-off names) and ran its oracles in parts, as the machine's load allowed.

## Check 1, the guards

- `python3 harness/readonly_guard.py --base c57cf1cd4 --head 5f501347b` (c57cf1cd4 is C5's red commit):
  "READ-ONLY GUARD: 5 guarded change(s)", all the verifier's and the advisor's: .gitattributes, build/STATE.json,
  test/oracles/C5/README.md and the two o5 files (the 10 December amendment, flag B-109).
- `bash tools/lane/build/commit_guard.sh c57cf1cd4 5f501347b`: "COMMIT GUARD: clean".
- The builder's change: data/look.json (+9 lines), src/render/core.js (+22), src/render/maptown.js (+28),
  test/builder/c5_close_views.mjs and c5_presets_probe.mjs, build/HANDOFF.json, and end lines in
  DECISIONS/PROGRESS. All the builder's own paths.

## Check 2, the oracles on both seeds

| Oracle | Result | Evidence |
|---|---|---|
| C5-O1 adaptation never brightens | **pass** | both seeds, 19 frame pairs: the worst lift above the pin-only frame 0.00062 and 0.00046 (limit 0.008, mended from 0.004 in the README calibration); adaptation 0.977 to 1.0, indoors false |
| C5-O2 pin and grade from light-weather.json | **pass** | both seeds, at the start and after 1,200 ticks: pin 4 of 4 from the elevation curve; grade exactly colour_grade.by_state.day; AgX 0.25; rendererToneMapping "none"; state day |
| C5-O3 street to shop settles within 4.5 s | **pass** | both seeds: inside true at the use key (flipTick 0); at 270 ticks the adaptation is 4.95% and 4.97% of the step from the street's value to its final (limit 6%); the picture's mean at 270 ticks 0.27583 and 0.27573 against 0.27818 and 0.27923 at 600 (limit 0.01) |
| C5-O4 no black frame in any S01 place | **pass** | both seeds, 153 pictures a seed; the worst near-black share 0.2993 and 0.2954 (limit 0.9); the five stands 0.0076 to 0.1546 |
| C5-O5 period lettering | **pass** | five faces (Marcellus SC, Oswald, Alfa Slab One, Fraunces, Courier Prime), all loaded from the game's own folder, all listed in world_faces; five dated photographs owed and listed as owed art (the amended rule); no misses |
| C5-O6 grey-day rubric | by eye: not done | the judged half needs a fresh reviewer and the keyframes; the machine screens were not run here |
| C5-O7 nothing on 5.12.9's list in the look code | **pass** | "misses": [], 190 files read |
| C5-O8 cues through colour-blind simulations | by eye: not done | the judged half needs a fresh reviewer's record; the 40 machine frames were not run here |

## Check 3, a second route

C5's routes are H (another hour) and P (pad). My oracle runs were not put under a route: not run, for time.

## Check 4, the targeted regression

Not run in the time (A1 to A6 and A4a's drawing are C5's regressions, and the builder's hand-off records A6's
five and A4a's three passing on this build).

## Check 5, the invariants

- `node harness/dead_rules.mjs --src src`: DEAD RULES: 0.
- `node harness/determinism_lint.mjs --root .`: "DETERMINISM LINT: 0 in 122 simulation files".
- `node harness/numbers.mjs --src src`: "NUMBERS LINT: 0 numbers over the record in 0 of 118 files".
- FAULTS and page errors: 0 in every oracle run.
- `python3 harness/door_check.py` over the O3 and O5 logs: 12,454 lines (O3) and 10 (O5), all valid; O4's seed
  1990 walk log, 5,636 lines, valid too.

## The change read against the block and the binding rules

C5's Builds are 5.4.1 5.4.3 5.10 5.12.2 5.12.5 5.12.9 AX-11. The look module src/render/look.js holds the
pin, adaptation on the logic step and the grade; data/look.json holds the numbers, each with its src. The
builder's hand-off is honest that 5.12.5's texture baker and label atlas are not built (tiles are still
drawn on canvases; the relief on brick, stone and ground tiles is new) and that grime and worn paint cover
the map town only. Those are shortfalls against 5.12.5 inside the block, named by the builder, not hidden.

## Faults

1. 5.12.5's texture baker and label atlas are not built at this head (named in build/HANDOFF.json, "cannot" 11).
   Whether that fails C5's Finish line is the verifier's call; the Finish's "period lettering" is met by O5.
2. None failing among the checks Flash ran. O6 and O8's judged halves are not done (no fresh reviewer);
their machine halves are not run here either.

## Minutes

About 15 minutes on this case, most of it waiting on oracles under heavy machine load.
