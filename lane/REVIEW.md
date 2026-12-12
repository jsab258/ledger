# R10 review of Flash's mends to verify_mech.py

I judged from the diff, REPORT.md and SCRIPT-FAULTS.md only. I could not run the code.

## Per fault

- **Fault 2 (judge-owed read as fail): yes.** `twice` now flags an oracle whose every miss is judge-owed and lists it as "judged"; a machine miss still fails when it sits in `misses`. The selftest pair is real, and the C5 replay shows O6 and O8 judged. Gaps: the "machine miss beside it still fails" half is not selftested. `judge_owed` also falls back to a substring search over the whole detail when `misses` is missing or empty. c4 was not given the same test.
- **Fault 3 (check 3 n/a where the oracle applies the route itself): partly.** The internal path exists: `internal_route` plus `LEDGER_ROUTE`, and `route_not_valid` flags a refused route instead of failing it. The only new selftest, "routeinvalid", uses a runner that takes `--route`, so `internal_route` and the env path are never exercised. The note's "route-folder case" does not appear in the diff.
  - The replay used `LEDGER_ROUTE=P`. The script's own default `pick` was never run on C5, so whether c5lib accepts `pick` is unknown.
  - Runs 2 and 4 inherit the shell's `LEDGER_ROUTE`, so an exported route would also colour check 2's plain runs.
- **Fault 4 (route not seen in `records`): partly.** `route_evidence` now reads a top-level `records` array, and the selftest is real. The evidence rule was loosened in the same change; see finding 1.
- **Fault 5 (cover check path): yes.** `--repo` is added and verify_mech passes the copy. The replay shows the real tool reading A6's plan with 0 failures. The selftest is weaker than named: it only asserts the detail starts with "cover check: " and has no FileNotFoundError. Exit 3 ("nothing read") would still pass it.
- **Fault 6 (check 7 filter): yes.** Every row with an empty `code_home` is now flagged, and "named but still not homed" is shown separately. This is J02's first proposed fix, and the selftest is real. The listing is capped at 12 ids and 8 named ids, so on larger steps the verifier does not see every row.
- **Fault 7 (route run once): partly.** The route is now run twice per seed, with `--only` reruns and "failed k of n" reported. The selftest passes only because its oracle names are bare ("A9-O2"); see finding 2. The real A6 failure did not reproduce, so the fix has only been shown on a stub.
- **Fault 10 (`--resume` erases kept checks): yes.** The kept checks are put into `res` and saved before the loop, and they now take priority over `--only`. The selftest cuts a resumed run off at check 2 and checks the file. A cut at start or build is covered by the same early `save()` but is not selftested.
- **Fault 1 (heartbeat commit): yes, with a loophole.** A heartbeat-authored change to only `build/STATE.json` or `build/flash/*` is named, not a breach, and a heartbeat commit touching anything else fails. Both halves are selftested; see finding 4 for the loophole.

## Other findings, worst first

1. **Check 3 now accepts a route as applied on weaker evidence.**
   - Old code flagged when the records said `routeApplied: false`, `applied: null` or `complete: false`, or when nothing showed it.
   - New code (`shown = shown or "shown" in ev`, then `if not shown`) passes if any run on any seed shows `routeApplied` or `complete: true`.
   - `route_evidence` itself returns "shown" before it looks for "unshown". `unshown` no longer decides anything.
   - A route not applied on one seed, or an oracle reporting `routeApplied: false` beside another that reports true, now passes.
   - Records are never searched for `complete: false`, and any `"complete": true` in `records` counts, whatever it describes.
   - This breaks "a route must never count as applied without evidence". Require "shown" on every seed, and let any explicit "not applied" flag.
2. **The `--only` id is derived wrongly for real oracle names.** `o.split("-")[-1]` turns "C5-O6 the grey-day view…" into "day view passes the rubric". Real reruns then isolate nothing. Because a missing result counts as red, the "k of n" figures are wrong (an all-red `fail` is possible where a real rerun might pass). It does not turn a red into a pass. Extract `O\d+` instead. Running a rerun on C5 or A6 would settle it.
3. **Check 3's classification looks at one run's detail only.** `judge_owed` and `route_not_valid` read `runs[0]`'s detail, or `runs[1]`'s when run 0 passed. If an oracle fails differently in the two runs, a machine failure in the other run can hide behind a judged or invalid label.
4. **Check 1 can be fooled by author name.**
   - It matches "heartbeat" in the author name, which a builder can set.
   - A builder's own edit to `STATE.json` followed by a later heartbeat commit passes, because `last_author_heartbeat` looks only at the last commit on that path.
   - `STATE.json` holds the checkpoints that c1 relies on.
   - The check also fails (and sets `breach`) on a heartbeat commit touching any other path, even when the guard is clean.
5. **Check 4 is not changed for judge-owed oracles.** An earlier C5 used as a regression step will show O6 and O8 red. It ends flagged only because the head fails too, which is noise.
6. **The replay does not support everything it claims.**
   - No full end-to-end run was done after the mends. A4 and A5 ran c1 only, yet the report cites "A5 and A6 check 3" for fault 4. A5's c3 was never run.
   - The A6 route failure was not reproduced.
   - c4 and c5 were not re-run.
   - The C5 box time is long: c2 18.9 min, c3 16.4 min, plus c5 at about 13 min.
7. **Check 7 will now always be flagged**, since `code_home` is empty at verification. That is honest, but it means no step can end "pass". Count that against the saving.

## Can Monday's verifier use it as it stands?

Not yet. Faults 2, 5, 6 and 10 are sound and the heartbeat mend is acceptable. Finding 1 weakens check 3's evidence rule and must be fixed and selftested first, with one seed unapplied and one applied. Finding 2 (the `--only` id) is a small fix and should go in with it. Also add a selftest for a runner with no `--route` and a `LEDGER_ROUTE` hook, and run once with the default `pick` on C5. Until then the verifier should read check 3's "pass" lines against the records itself.

VERDICT: PARTLY — most mends hold, but check 3 now accepts a route as applied when one seed shows it and another does not, and its `--only` rerun id is wrong for real oracle names.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
