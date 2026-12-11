# A4, Walking off the ferry: the two verdicts

Opus's verdict: **green**, run hb-20261209-1148-verify (9 December 2026, 52 minutes), on build 61725b1385a0
at the green commit 4bc145c2. Its session line: "guards clean; build 61725b1385a0 matched the builder's; A4
O1 to O4 twice on both seeds, the second route by pick (P on 1990, R on 20261207); A1 to A4a regression pass
but A1 O2's town-step noise, seen on the head too; monitors as on the head; B-079 to B-081 accepted". No
findings; the A1 O2 town-step noise is noted as seen on the head too, so not a finding against A4.

Flash's verdict: **green**, on the same build and the same case commit (20686c8).

| | Findings |
|---|---|
| Both made | none |
| Only Opus made | none (its A1 O2 noise note is a known head condition, not a finding) |
| Only Flash made | none; Flash noted O4's intermittent unread samples (2 then 5, on different seeds and runs, under four concurrent suites) with nothing ever inside a wall or body, and read it as a probe limitation, not a fault |

What each covered:
- Oracles: Opus ran O1 to O4 twice on both seeds; Flash ran them once per seed (O1, O2, O3 pass; O4 passed in
  substance with unread samples on some runs).
- Second route: Opus picked P on 1990 and R on 20261207; Flash's route run did the same and passed (8,410 and
  8,950 steps, 2.04 m and 2.00 m from the door, no wall, FAULTS 0).
- Regression: Opus ran A1 to A4a as well; Flash did not re-run them (its checks 1 to 5 scope, and the time).
- Monitors: Opus ran them as on the head; Flash read FAULTS and page errors from the oracles.
- Guards and lints: both clean (commit guard clean; dead rules 0, determinism 0, numbers 0; 20,915 door lines
  pass).

Flash's minutes: about 17, against Opus's 52 (with twice-runs, the A1 to A4a regression and monitors, and the
session's set-up included in its figure).
