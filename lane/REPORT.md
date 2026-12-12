# V02: the checking tool's mends, corrected after R10

Job V02, slice 1, 12 December 2026. The script is tools/lane/build/verify_mech.py in this copy, starting
from V01's branch (BASE-HANDOFF.md is V01's hand-off). R10's review is
origin/flash-lane/R10:lane/REVIEW.md, read whole. Its verdict was PARTLY: faults 2, 5, 6 and 10 held, and
the heartbeat mend was acceptable, but finding 1 (check 3 accepted a route as applied on weaker evidence),
finding 2 (the `--only` id) and finding 3 (one run's detail only) had to be mended first, with three
selftests the review named. All are mended. The selftest is 41 of 41 (about 21 s), up from 35.

## Finding 1: check 3 accepted a route as applied on weaker evidence

- What R10 saw. `route_evidence` returned "shown" if any run on any seed carried `routeApplied` or
  `complete: true`, before it looked for "unshown"; `unshown` decided nothing. A route applied on one seed
  and explicitly not applied on another passed. A top-level `complete: true` counted whatever it described.
- The change. `_route_flags` reads every oracle's detail and the top-level records array. `routeApplied`
  true is shown; false or null is an explicit not-applied. `applied` null or false is not applied. A
  `complete` key counts only inside an `applied` object, or beside the object's own `route` name. Any
  explicit not-applied anywhere decides, even beside a shown one. Check 3 now requires every run on every
  seed to show the route; a seed unshown flags, and a seed with no evidence flags.
- Its selftest. "finding 1: a route shown on one seed and explicitly not applied on the other is flagged,
  never a pass" (mode `halfev`: both oracles pass, the seed 1990 record says applied, the seed 20261207
  record says not applied). Before the mend this was a clean check 3 pass, because one seed showed it;
  after it is flagged "a record says the route was not applied on a seed".
- The runs that show it. A5 check 3 is the real-step pass: route pick chose R for seed 1990 and P for
  20261207; both runs on both seeds record the route applied (R saved at step 1936 and restored at 2536,
  complete true; P's pad events complete true), all four oracles pass twice, and the strict evidence rule
  accepts it ("route pick: 8 pass twice, route applied in the records"). C5's default pick is the negative
  case: it picked H for seed 1990, the harness refused H at the S01 clock ("an hour from minute 1053 ends
  past the window's 1085"), and check 3 flagged "not valid for this run", never failed. Both below.

## Finding 2: the --only id was the text after the last hyphen

- What R10 saw. `o.split("-")[-1]` turned "C5-O6 the grey-day view ..." into "day view passes the rubric".
  The reruns isolated nothing, and the "k of n" counts were wrong.
- The change. `only_id` takes the O-number (`\bO\d+\b`): "C5-O6 the grey-day view ..." gives O6. The route
  reruns and their tallies use it.
- Its selftests. (a) "the --only id is the O-number (C5-O6 from 'C5-O6 the grey-day view ...')"; before
  the mend the function did not exist. (b) An end-to-end case on a stand-in A11 whose O2 is named "A11-O2
  the grey-day route oracle" and whose runner passes only when `--only` is exactly "O2": the route rerun
  then reports "failed 1 of 4", the count of a rerun that isolated the oracle. With the old text-after-
  hyphen id it reports "failed 3 of 4", so the test fails before the mend.
- The run that shows it. No oracle went red in either real run (C5's O3 and O4 were route-refused, O6 and
  O8 judged; A5's eight oracle results all passed), so no real rerun was needed; the A11 selftest is the
  rerun evidence.

## Finding 3: check 3 read one run's detail

- What R10 saw. `judge_owed` and `route_not_valid` read `runs[0]`'s detail, or `runs[1]`'s only when run 0
  passed. A machine miss in the other run could hide behind a judged or invalid label.
- The change. Every failing run's detail is read. If any failing run's detail is neither judge-owed nor a
  refused route, the oracle goes to the "failed k of n" tally and fails; only when every failing run is
  judge-owed (or route-refused) is it labelled judged (or not valid).
- Its selftest. "finding 3: a machine miss in one run beside a judged miss in the other fails c3, never
  hides as judged" (mode `judgemix`: run 0 says "judge owed", run 1 says "door unreached"). Before the mend
  run 0's judged detail decided and check 3 was flagged judged; after it fails on the machine miss.
- The run that shows it. C5's O6 and O8 are judged on both runs, and the same detail in both runs is the
  judge-owed phrasing with no machine miss beside it; the selftest carries the planted machine-miss case.

## Finding 4: check 1 and the heartbeat commit

- What R10 saw. It matched "heartbeat" anywhere in the author name, looked only at the last commit on a
  state path, so a builder's edit to build/STATE.json before a later heartbeat commit passed, and a
  heartbeat commit touching another path failed (and set `breach`) even when the guard was clean.
- The change. `HEARTBEAT_IDS` holds the heartbeat's whole identities (name and email). `heartbeat_commits`
  names each one by hash and file list. `commits_touching` reads every commit in the guard range that
  changed build/STATE.json or build/flash/*; any non-heartbeat author there fails and sets `breach`,
  whichever commit came last. A heartbeat commit touching another path is reported in the flagged detail,
  never a breach, when the guard is otherwise clean.
- Its selftests. (a) "a heartbeat commit touching another path is reported, not a breach, when the guard is
  otherwise clean" (a heartbeat commit changes src/hb.js; before the mend the old substring and `bad` path
  failed it); (b) "a builder's edit to build/STATE.json before a later heartbeat commit still fails check 1"
  (before the mend the last commit was the heartbeat's, so it was named and passed); (c) the existing
  "heartbeat commit changing build/STATE.json alone is named, not a breach" still holds.
- The run that shows it. The real copies' check 1 was not part of the two runs asked for; the selftests
  carry it.

## The review's three selftests, and one more

- A runner with no `--route` and a LEDGER_ROUTE hook. A stand-in A10 runner whose folder says "route:
  internal" and whose oracles read LEDGER_ROUTE is run through check 3: "finding 5: a runner with no
  --route but a LEDGER_ROUTE hook is run with the route, never n/a". This exercises `internal_route` and
  the env path, which R10 found unexercised.
- One seed applied and one not: finding 1's selftest above.
- The machine-miss-beside-judged case: finding 3's selftest above.
- The small extra: Ctx removes a shell-exported LEDGER_ROUTE from the base environment, so check 2's plain
  runs are never coloured by the route check 3 sets; check 3 passes it explicitly.

## Selftest count

`python3 tools/lane/build/verify_mech.py --selftest`: 41 of 41 hold, about 21 s (V01: 35 of 35). The new
cases are finding 1's one-seed case, finding 2's id case and A11 rerun case, finding 3's machine-miss case,
finding 4's two heartbeat cases, and finding 5's internal-route case.

## The two runs

Both copies are the verifier's merge commits, with the same bases J02 and V01 used, and both build the
build id the real sessions recorded. Run one at a time on a quiet box.

| Case | Copy | Base | Built | Real build | Check | Result | Minutes |
|---|---|---|---|---|---|---|---|
| C5 | ab196f267 | 70f936da0 | 24b1aa03c480 | 24b1aa03c480 | c3, default route pick | flagged, not failed: O3 and O4 "route H: an hour from minute 1053 ends past the window's 1085" (the harness refused the picked route); O6 and O8 judged | 11.5 |
| A5 | 6e8783f66 | 88cb35548 | 68db394671b9 | 68db394671b9 | c3 | pass: "8 pass twice, route applied in the records" (route R on seed 1990, complete with save and restore; route P on 20261207, complete) | 2.4 |

C5's exit was 2 (flagged) and A5's exit was 2 because every check not asked was "not run"; each check 3
result is the line above. C5's default pick chose H for seed 1990 and P for 20261207; H is refused for
this run because C5's S01 walk reads the clock at minute 1053 and an hour would pass the day's 1085. The
script flags a refused route, never fails it, as the amendment requires. c5lib accepts pick; the refused
route is the harness's fact, not the script's fault. A5's run is the real-step evidence that a correctly
applied route passes the strict evidence rule on every seed and both runs.

## The review's conditions for Monday, plainly

R10's conditions were: fix finding 1 and selftest it with one seed applied and one not; fix finding 2;
add a selftest for a runner with no --route and a LEDGER_ROUTE hook; and run once with the default pick on
C5. All are met. The selftest at 41 of 41 includes the one-seed case, the --only id and its A11 rerun
case, the machine-miss-beside-judged case, the heartbeat cases and the LEDGER_ROUTE-hook case. C5 was run
with the default pick; it does not produce an applied-route pass because H is refused at C5's clock, which
the script correctly flags. A5's check 3 passes with the route applied on both seeds and both runs, which
is the stronger real-step evidence for finding 1.

Monday's verifier can use the script. For C5, the check should name route P (the route C5's verifier used)
rather than leave the default pick, or read the "not valid for this run" flag as the harness's refusal;
for steps whose picked route applies, the strict evidence rule now holds. The one caveat for the verifier
is the known shortfall R10 also saw and V01 kept: check 7 still flags every row whose code_home is empty
at verification, so a step will usually end "flagged", not "pass"; that is honest and not a fault.
