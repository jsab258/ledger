# Evidence for lane/REPORT.md

All are verify_mech.py verdict files, copied from /home/claude/j02-*.json on 11 December
2026. They are small on purpose; the full run logs stay outside the job copy.

| File | What it is |
|---|---|
| A4-verify.json | A4 replay stopped after check 1 (start, build 61725b1385a0, c1 pass) |
| A4-c1-c3.json | The script's own A4 run with --only c1,c3: c1 pass, c3 pass ("route pick: 4 pass, route applied in the records") |
| A5-verify.json | A5 replay stopped after check 1 (start, build 68db394671b9, c1 pass); its c2 seed 1990 result files were separate |
| A6-literal-commit-verify.json | A6 at the brief's commit c1005b86, base 161c7569: exit 1, c1 fail on the heartbeat commit, c2 to c5 not run, c6 and c7 fail |
| A6-c1-c6.json | A6 on the real copy c63ef37e6, base c1005b86, checks 1 and 6: c1 pass, c6 fail on the cover-check path |
| A6-c1-c7.json | The same copy, checks 1 and 7: c1 pass, c7 flagged 5 of 12 rows |
| A6-O2-route-R-20261207.json | A6-O2 run alone under route R on seed 20261207: pass false, first difference at character 1,053 |
| A6-c3-route-pick.json | The whole A6 runner with --route pick (check 3's command): O2 false on seed 1990 (first difference 3,823), pass on 20261207 |
| A5-c3-route-pick.json | A5's whole runner with --route pick: four oracles pass on both seeds, route R on 1990 and P on 20261207 applied complete in `records` |
| A5-c1-c3.json | The script's own A5 run with --only c1,c3: c1 pass, c3 flagged "no applied field" although the routes are applied |
| C5-verify.json | C5 replay stopped after check 1 (start, build 24b1aa03c480, c1 pass) |
| C5-c1-c3.json | C5 on the real copy, checks 1 and 3: c1 pass, c3 n/a ("the runner takes no --route") |

The C5-O6 direct result is quoted in lane/SCRIPT-FAULTS.md; its log is
/home/claude/j02-C5-o6-direct.log outside the copy.
