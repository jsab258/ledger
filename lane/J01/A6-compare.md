# A6, Saving and loading, attempt 1: the two verdicts

Opus's verdict: **failed**, run hb-20261209-1946-verify (9 December 2026, 51 minutes), on build 308ba44864b4.
Its session line: "A6 attempt 1 verified and failed: ... check 1 clean; O1 to O5 pass twice on both seeds
with the same record (build 308ba44864b4); check 3 failed: O2 under route R on seed 20261207 differs after
Continue in three of three oracle-runner runs and one of eight other runs (terry, walking, 0.72 m on), while
stage-1-build's head passed every such run; check 7 failed: AX-07, AX-09, AX-04, D35, 6.4's save and load
screens and 7.8's per-deed autosave have no code home; checks 4 and 5 not run in the browser."

Flash's verdict: **failed**, on the commit the brief names (which holds no A6 slice) and on the commit that
builds the verifier's build (75b7450aa).

| | Findings |
|---|---|
| Both made | the verdict (failed); the A6 slice does not complete the step |
| Only Opus made | check 3's route divergence (O2 under R on 20261207 differs after Continue in 3 of 3 oracle-runner runs and 1 of 8 other runs; Flash's one run passed); the check 7 rows with no code home (AX-07, AX-09, AX-04, D35, 6.4's screens, 7.8's autosave) |
| Only Flash made | the brief's commit does not build the verifier's build: c1005b860 builds A5's green build, and 308ba44864b4 is 75b7450aa |

What each covered:
- Heads: Opus checked the branch head at the time (build 308ba44864b4). Flash first checked the given commit,
  found no A6 code, then found and checked 75b7450aa, which builds to 308ba44864b4.
- Oracles: Opus ran O1 to O5 twice on both seeds; Flash ran O1, O3, O4 and O5 on seed 1990 (all pass) and O2
  under R on 20261207 once (pass; the verifier's same case failed in three of its runs).
- Check 7, code homes: both found gaps. Flash's own grep of src and data finds no mention of D35, TP-04 or
  TP-06.5; AX-07, AX-09 and AX-04 are named in the code, and whether each has a real home is Opus's reading,
  which Flash does not overturn.
- Guards, lints: both clean (read-only guard: only the verifier's STATE.json; commit guard clean; dead rules
  0, determinism 0, numbers 0).

Flash's minutes: about 14, against Opus's 51 (its twice-runs, the check 3 repeats and the check 7 reading
included in its figure).
