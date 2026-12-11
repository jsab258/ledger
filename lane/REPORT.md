# J01: Flash as a shadow checker, report

Four cases checked blind at the commits the brief names, each compared with Opus's recorded verdict.

| Case | Opus verdict | Flash verdict | Findings both | Only Opus | Only Flash | Flash minutes |
|---|---|---|---|---|---|---|
| A4 Walking off the ferry | green | green | none | none | none | about 17 |
| A5 Talking to Sheila | green | green | none | none | none | about 9 |
| A6 Saving and loading, attempt 1 | failed | failed | the verdict, and that the slice does not finish the step | check 3's O2 route R divergence (Flash's one run passed); the check 7 rows with no code home | the brief's commit builds A5's green build, not the verifier's build | about 14 |
| C5 The grade and the light | green | green | none that failed; both name 5.12.5's baker as not built | the picture judges (O6, O8), the monitors over 6,000 ticks, the A1 to A6 regression | none | about 15 |

## The one case whose commit line is wrong

A6's given commit (c1005b860) does not hold the A6 slice: it builds to A5's green build. The verifier's
attempt 1 names build 308ba44864b4, which commit 75b7450aa builds. Flash checked both heads and records the
difference in lane/J01/A6-flash.md. A later shadow check should confirm each commit builds to the build the
verifier's session line names.

## Five lines on the checking role

1. Flash reached Opus's verdict on all four cases: green on A4, A5 and C5, failed on A6. Verdict agreement is
   four of four.
2. Its findings are thinner. It ran the oracles once per seed, not twice; did not re-run earlier steps'
   oracles; read FAULTS and page errors from runs instead of running the monitors; and cannot judge pictures
   (C5-O6 and C5-O8 were "by eye: not done").
3. On A6 it would have missed Opus's check 3 finding: its one run of O2 under route R on seed 20261207 passed,
   while Opus saw the same case fail in three of three runs. A single Flash run cannot settle an intermittent
   failure.
4. Its session time is far lower, about 9 to 17 minutes a case against Opus's 43 to 71, because of those gaps
   rather than faster work; and its browser reads went flaky on a loaded machine (A4-O4's unread samples,
   never finding the camera inside anything).
5. So Flash can take the checking role where a step's verdict is decided by machine oracles, guards and
   lints, on a quiet machine, with the commit list checked against the verifier's build ids and with repeated
   runs where a failure is intermittent; the picture judges, the twice-runs and the wider regressions still
   need Opus or a fresh reviewer.
