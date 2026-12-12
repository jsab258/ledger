# V02: the checking tool's mends, corrected after Claude's check

Why: job V01 mended verify_mech.py; an independent Claude check (git show origin/flash-lane/R10:lane/REVIEW.md, read it whole) found that faults 2, 5, 6 and 10 hold, but that the mends also loosened check 3: a route now counts as applied when one seed shows it and another does not. Your copy starts from V01's branch; its hand-off is your BASE-HANDOFF.md.

Mend, worst first, each with a selftest that fails before and passes after:
1. Finding 1: check 3 requires the route shown on every seed and in every oracle; any explicit "not applied" (routeApplied false, applied null, complete false) flags; "complete: true" counts only where it describes the route.
2. Finding 2: the --only id is the O-number (O6 from "C5-O6 the grey-day view ..."), never the text after the last hyphen.
3. Finding 3: check 3's judged or not-valid label reads every run's detail; a machine miss in any run fails.
4. Finding 4: check 1 names a heartbeat commit by the heartbeat's own commit identity and file list, and a builder's edit to build/STATE.json before a later heartbeat commit still fails; a heartbeat commit touching another path is reported, not a breach, when the guard is otherwise clean.
5. The selftests the review asks for: a runner with no --route and a LEDGER_ROUTE hook; one seed applied and one not; the machine-miss-beside-judged case.
Then run the default route (pick) once on C5's copy, and A5's check 3, as J02's REPORT.md gives the commands; one long run at a time.

Write lane/REPORT.md: per finding, the change, its selftest, and the run that shows it; the selftest count; and plainly whether the review's conditions for Monday are met.

Done: findings 1 to 3 and the new selftests done, the two runs recorded, lane/REPORT.md written; or after your second slice, saying what is left.
