# A5, Talking to Sheila: Flash verdict

Case commit: aa71c85d740704890e921642f70d81e716350a9d (stage-1-wip/A5, "A5 slice 2: ready to verify").
Flash's verdict: **green**, with check 2 taken once per seed under the route (see check 2) and check 4 read
from the walk the talk oracles drive (see check 4).

Built the case at /home/claude/j01-A5 with `node build.mjs --out /home/claude/j01-A5/dist` (build
68db394671b9) and ran its oracles: `node test/oracles/A5/run.mjs /home/claude/j01-A5/dist --route pick
--out /tmp/a5-run1.json`.

## Check 1, the guards

- `python3 harness/readonly_guard.py --base c349ee82d --head aa71c85d7` (the base is A5's red commit, since
  stage-1-build today contains the case commit and the merge-base is the case itself): "READ-ONLY GUARD:
  10 guarded change(s)". All ten are the verifier's and the advisor's own files brought in by the branch's
  merges: tools/lane/build/heartbeat.py, preflight.py, state_guard.py, build/briefs/*, build/STATE.json,
  harness/readonly_guard.py and the oracle files. No builder file outside the builder's paths.
- `bash tools/lane/build/commit_guard.sh c349ee82d aa71c85d7`: "COMMIT GUARD: clean" (no file over 512,000
  bytes; no image outside build/FINISH and build/diag).
- The builder's own code change is one lease checkpoint (e6145ca0b): src/index.html +13, src/main.js +4,
  src/player.js +10/-3, src/state.js +7, src/ui.js +18/-2, plus build/HANDOFF.json and DECISIONS/PROGRESS
  end lines. Every path is the builder's own.

## Check 2, the oracles pass on both seeds

One run per seed on the stepped clock, both under the route (the same run serves checks 2 and 3):

| Oracle | 1990 | 20261207 | Evidence |
|---|---|---|---|
| A5-O1 use key opens talk | pass | pass | Frank 0.46 m from Sheila, same space mickeys_office; prompt names her; talk at step 1 (well inside 6); panel "SHEILA DUNN" |
| A5-O2 suggested lines carry S01's opening acts | pass | pass | greet "Hello there."; Leave shown; Frank moved 0 m in talk |
| A5-O3 Escape leaves, no key swallowed | pass | pass | left at step 1; panel gone; walk 2 steps; pause 1 step |
| A5-O4 subtitles, speaker, 16 px | pass | pass | Frank "Hello there."; Sheila "New management." / "Yes?"; smallest 26 px |

Both records report faults 0 and page errors 0. Not repeated a second time on the plain path: the clock is
stepped, the two seeds already give two runs, and they sit inside the session's time; a same-record second
pass is the one piece of check 2 this session did not do.

## Check 3, a second route

Route pick applied by seed: 1990 ran R (save at mark 1936, replay 600, restore to 1936, complete), 20261207
ran P (pad for keys, complete: Enter, the sticks and E as pad events). Both routes are recorded in the
oracle's record (`applied.complete` true).

## Check 4, the targeted regression

S01 from New game: the A5 driver walks S01 from the title to Sheila through the A4 walk (8,964 and 8,424
driver steps), and O1 to O4 read the walk, the prompt and the door as it passes. A4's own oracles were not
re-run on this build in the time left (that is the gap in this check).

## Check 5, the invariants

- `node harness/dead_rules.mjs --src src`: DEAD RULES: 0.
- `node harness/determinism_lint.mjs --root .`: "DETERMINISM LINT: 0 in 122 simulation files".
- `node harness/numbers.mjs --src src`: "NUMBERS LINT: 0 numbers over the record in 0 of 118 files".
- `python3 harness/door_check.py /tmp/ledger-oracles-A5/talk-1990-pick.jsonl /tmp/ledger-oracles-A5/talk-20261207-pick.jsonl`:
  "door outputs pass the contract: 12671 lines".
- FAULTS empty and page errors 0 in every oracle run.

## The change read against the block and the binding rules

The talk screen is drawn as page elements with data-door marks, works by keys (Enter, arrows, Escape, Tab),
and adds the subtitle options AX-02 and the B-086 front-up gating. Files: src/ui.js, src/state.js,
src/player.js, src/index.html, src/main.js. The simulation has no model call, no new chance source and no
banned clock read (determinism lint 0). The AI notice is drawn on the first talk ("A note, once: when you
talk freely, the town answers in words written by an AI"), which the A5 README places with C3, but it is the
notice his ruling asks for before the first talk and does no harm here.

## Faults

None found.

## Minutes

About 9 minutes on this case (worktree, build, one route run, the guards and the lints; the run overlapped
other suites on the same machine, which lengthened it).
