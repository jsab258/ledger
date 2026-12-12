# V01: Monday's mechanical checks script, mended

Job V01, slice 1, 12 December 2026. The script under test is tools/lane/build/verify_mech.py in this
copy, starting from afc82cab3 (the version after the fresh review's twelve mends). J02's replay found
ten faults; six blocked a Monday landing (2, 3, 4, 5, 7, 10). All six are mended, with a selftest case
each; faults 1 and 6 are mended too; 8 and 9 are notes and stay as they were. The selftest passes whole:
35 of 35, about 13 s. The note (build/notes/VERIFY-MECH-NOTE.md) says what changed.

## The six blocking faults

Each line gives what J02 saw, the fix, its selftest, and the replay that shows it mended.

### 2. A judge-owed oracle was read as fail

- What J02 saw. C5-O6 and C5-O8 report `pass: false` with "judge owed: no verdicts record" until a
  person's record is given; check 2 read that red as the game's and failed C5, which the verifier passed
  with O6 and O8 judged.
- Fix. `twice` reads the detail's misses: when every miss is a judge-owed phrasing ("judge owed", "no
  verdicts record", "no record at") the oracle is flagged and listed as "judged: O6, O8" in check 2's
  line, never failed. A machine miss beside the judge's still fails. Check 3 uses the same test, and the
  script passes the shell's environment through, so exporting C5_VERDICTS or C5_AX11_VERDICTS still lets
  the oracles judge themselves.
- Selftest. "fault 2: an oracle reporting 'judge owed' is flagged and listed as judged, never failed";
  "the same oracle with a pass record is a normal pass".
- Replay. C5 check 2 (below), and the two selftest cases; see the replay table.

### 3. Check 3 was n/a where the oracle applies the route itself

- What J02 saw. C5's run.mjs takes no `--route`, so check 3 read n/a, though C5-O3 and C5-O4 apply the
  route themselves from LEDGER_ROUTE through harness/perturb.mjs (874a69e31) and the verifier counted
  check 3.
- Fix. A runner with no `--route` whose oracle folder names LEDGER_ROUTE or a "route: internal" line is
  run with LEDGER_ROUTE=pick in the environment (or the shell's own route name), and the route must show
  applied as for the other steps. A route the harness refuses for a run (C5's H, at the title's clock) is
  flagged "not valid for this run", never failed, as the amendment says.
- Selftest. "fault 3: a route refused for the run is flagged as not valid, never failed", beside the clean
  case's c3 and fault 4's records case; the C5 shape is the folder whose c5lib.mjs names LEDGER_ROUTE.
- Replay. C5 check 3 (below).

### 4. Check 3 could not see the route in the runners' records

- What J02 saw. A5's and A6's oracle details are only `[{seed, pass}]`; the route applied lives in the
  file's top-level `records`, so a correctly applied route was flagged "no applied field".
- Fix. `route_evidence` reads each oracle's detail first, then a top-level `records` array (A4, A5 and A6
  all write one); a name mentioned anywhere else is never evidence.
- Selftest. "fault 4: a runner whose per-seed detail carries no applied field but whose records show it
  passes c3".
- Replay. A5 and A6 check 3 (below).

### 5. Check 6's cover check looked for production/ inside the trusted tools folder

- What J02 saw. cover_check.py worked out the repository root from its own path, and the trusted folder
  has no production/, so every run failed check 6 with FileNotFoundError.
- Fix. cover_check.py takes `--repo`, and verify_mech passes the verifier's copy; the coverage file,
  prompt, blueprint data, whitelist and base list are all read from it. The prompt and blueprint are
  read-only data, not code.
- Selftest. The real cover_check.py is copied into the scratch trusted folder (no stub) and reads the
  scratch copy's plan through `--repo`.
- Replay. A6 check 6 reads the copy's real plan: "COVER CHECK: 641 lines, 60 steps, shares 100.0, 0
  failures" (was FileNotFoundError).

### 7. Check 3 ran the second route once, so a flaky route fault could pass

- What J02 saw. A6's real check 3 failure was flaky by nature (O2 under route R, seed 20261207, differed
  in three of three runs, then passed in the fourth and in eight others); a single green route run is not
  evidence the route is sound.
- Fix. Check 3 now runs the route twice on each seed, as check 2 runs the oracles. A red is re-run alone
  with `--only` and `--seed` where the runner takes them, `--reruns` times, and reported "failed k of n";
  only all-red fails, a flaky red is flagged.
- Selftest. "fault 7: a route whose O2 fails one run of three or more is flagged 'failed k of n', never
  a pass".
- Replay. A6 check 3 (below): the route is run twice per seed and the counts are reported.

### 10. `--resume` could erase the checks it was asked to keep

- What J02 saw. A resumed run re-ran the start and build, wrote its first partial file there, and the
  kept checks existed nowhere but in the overwritten file.
- Fix. The kept checks are written into the result before the first partial file and are kept ahead of
  `--only`, so a run cut off at the start, the build or any later check leaves them in `--out`.
- Selftest. "fault 10: a resumed run cut off at check 2 still holds the kept check in its verdict file".
- Replay. Every multi-invocation replay below uses `--resume` between runs; the kept checks survive.

## Also mended (small)

- 1. A heartbeat-authored commit in the guard range is named, not read as the builder's breach, when it
  changed only build/STATE.json and build/flash/*; one that changed anything else still fails. Selftests:
  both halves.
- 6. Check 7 now flags every row whose `code_home` is empty (the honest reading of "the step's rows with
  no code home"), and separates "named in a touched file and still not homed" from the rest; an
  incidental name is never a home. Selftest: a row named in a data file with an empty code_home is
  flagged.
- 8 and 9 are notes, not blocking faults, and are not mended: reading-only details are still compared,
  and the monitor half still runs run_base.mjs.

## Replay

Replay copies are worktrees under /home/claude/v01-*, at the merge commit the verifier checked, with the
stage-1-build head that merge brought in as base. All four copies built the same build ids the real
verifiers recorded, which is the check that the setup is right. The mended script was run from this
copy, with /home/claude/v01-trusted (a private copy of the trusted tools with the mended cover_check.py)
and /home/claude/ready-start. The box was shared with another worker drawing frames; A6 and C5 overlapped
for about ten minutes, which may lengthen the minutes but does not change what each check saw.

### The setups, beside J02's

| Case | Copy | Base | Built | J02's build |
|---|---|---|---|---|
| A4 | 827b356ea | b7028c21e | 61725b1385a0 | 61725b1385a0 |
| A5 | 6e8783f66 | 88cb35548 | 68db394671b9 | 68db394671b9 |
| A6 attempt 1 | c63ef37e6 | c1005b86 | 308ba44864b4 | 308ba44864b4 |
| C5 | ab196f267 | 70f936da0 | 24b1aa03c480 | 24b1aa03c480 |

### This replay's runs

| Case | Checks run | Exit | Flags and results | Minutes (script / wall) |
|---|---|---|---|---|
| A6 | c1, c2, c3 | 2 (flagged: c4 to c7 not asked) | c1 pass; c2 pass on both seeds (5 oracles twice, records identical); c3 pass, "route pick: 10 pass twice, route applied in the records" (5 oracles on 2 seeds, twice each). The real route failure (O2, route R, seed 20261207) did not reproduce on this run; J02's replay did not reproduce it either, and the fault is flaky by nature. The second run per seed and the "failed k of n" re-runs are in place and planted in the selftest | 15.4 / 15.4 |
| A6 | c1, c6, c7 | 2 (flagged) | c1 pass (read-only guard clean, commit guard clean, hand-off faults empty, history kept); c6 flagged on B-088 and B-089 with cover check 0 failures (fault 5 mended); c7 flagged, all 12 rows have an empty code home, seven of them named in a touched file and still not homed (fault 6 mended; AX-07, AX-04, 6.4 among them) | 0.1 / about 1 |
| A4 | c1 | 2 (flagged) | start and build pass (build 61725b1385a0); c1 pass | 0.0 / under 1 |
| A5 | c1 | 2 (flagged) | start and build pass (build 68db394671b9); c1 pass | 0.0 / under 1 |
| C5 | c1, c2 | 2 (flagged) | c1 pass; c2 flagged, never failed: "judged: C5-O6 the grey-day view passes the rubric, C5-O8 cues under three colour-blind simulations (the record says a person's verdict is owed, not the game's fail)". The first run's own file shows O1 to O5 and O7 pass, O6 and O8 `pass: false` with "judge owed"; the real failure J02 found is now the verifier's red, not the step's | 18.9 / 18.9 |
| C5 | c1, c3 (LEDGER_ROUTE=P) | 2 (flagged) | c1 pass; c3 flagged, never n/a: "route pick: 6 pass, route applied in the records; judged: C5-O6, C5-O8". O3 and O4 pass on both seeds under route P and the record shows it applied complete (the first replay of the internal hook; the verifier exported LEDGER_ROUTE=P, which the script passes through). O1, O2, O5 and O7 also pass; O6 and O8 are the judged halves, listed, never failed | 16.4 / 16.4 |

### Beside J02's table

| Case | J02's script exit | J02's flags | This replay |
|---|---|---|---|
| A4 | main replay cut in c4 | c6 cover-path fail; c2's O4 flake; c7 8 of 21 unhomed | c1 clean, same build |
| A5 | main replay cut in c4 | c3 applied-route flag; c6 cover-path fail | c1 clean, same build |
| A6 | main replay cut in c4 | c3 route not shown; c6 cover-path fail; c7 5 of 12 | c6 cover check now reads the plan (0 failures); c7 flags all 12 (the honest reading) |
| C5 | main replay 2 flagged | c2 runner timeout, judge-owed hidden; c3 n/a; c6 cover-path fail | c2 flagged judged (O6, O8), never failed; c3 runs the internal route (below); c6 not re-run on C5 in this slice |

## Five lines on landing on Monday

1. Yes. The six blocking faults are mended, each with a selftest, and the replay no longer shows the script
   failing a green step for its own reasons: A6's cover check reads the copy's plan (641 lines, 0
   failures) and its check 7 names all 12 rows with empty code homes; C5's O6 and O8 are flagged as
   judged, never failed, and C5's internal route is no longer n/a (route P applied, O3 and O4 pass).
2. A6's checks 1 to 3 pass on both seeds and the route passes twice per seed; the real flaky route
   failure did not reproduce in this replay (nor in J02's), but the route now runs twice per seed and a red
   is re-run alone as "failed k of n", planted one-in-three in the selftest.
3. The cost is C5: check 2 took 18.9 minutes and check 3 16.4 on this shared box, inside the 30-minute
   per-runner timeout but long; a real check wants a quiet machine or a longer --minutes, as J02 said.
4. The known shortfalls stay and are not blocking: reading-only details still flag (fault 8), and the
   monitor half can still cost a flag where run_base.mjs cannot speak to the build (fault 9); neither turns
   a pass into a fail.
5. Land it Monday as the week's only change, tag the session lines "verify_mech", and count the saving on
   the next two step checks against the baseline in the note; fix 8 only if the trial shows the flags
   outweigh the time saved.
