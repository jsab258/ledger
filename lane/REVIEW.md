# R12 review of V02's mends to verify_mech.py

I judged from the diff, REPORT.md and R10's REVIEW.md only. I could not run the code. Where I say a selftest "should pass", I traced the stub by hand.

## 1. R10's findings

1. **Check 3 accepted a route as applied on weaker evidence: met.**
   - `_route_flags` reads every oracle's detail and the top-level `records`. Any explicit not-applied (`routeApplied` false or null, `applied` null or false, `complete` not true inside an applied object or beside `route`) decides, even beside a shown one.
   - `c3` now keeps a list of verdicts per seed and run. Any "unshown" flags, and any run with no evidence flags too. This is the rule R10 asked for.
   - The `halfev` selftest (applied on seed 1990, not applied on the other seed) is real, and it traces to a flag.
   - The strictness errs toward flagging. Any stray `"applied": false` or `"complete": false` nested anywhere in a detail also flags.
   - The plain-text fallback no longer treats `routeApplied: null` as unshown. This only matters for non-JSON or truncated details, which end "missing" and flag anyway.
2. **The `--only` id: met for names that carry an O-number.**
   - `only_id` takes `\bO\d+\b`. The end-to-end A11 selftest separates the old id ("failed 3 of 4") from the new one ("failed 1 of 4"). That is a real discriminating test.
   - A name with no O-number falls back to the whole name, which isolates nothing. That is untested.
   - I cannot see from the diff whether any other rerun site (c2 or c4) used the same `split("-")[-1]`.
   - No real rerun ever ran. No real oracle went red.
3. **Check 3 read one run's detail: met.**
   - Every failing run's detail is read. Any failing run whose detail is neither judge-owed nor a refused route sends the oracle to the "failed k of n" tally. The `judgemix` selftest covers it.
   - The tally counts judge-owed reruns as red. So an oracle with one machine miss and otherwise judge-owed misses will usually end `fail`, not `flagged`. That is conservative, so acceptable.
   - `for o in runs[0][0]` still ignores an oracle that appears only in run 1. This is minor and was already there.
4. **Check 1 fooled by author name and last-commit-only: mostly met, with a Monday risk.**
   - Every commit touching `build/STATE.json` or `build/flash/*` must now be a heartbeat identity, and all three selftested cases trace correctly. A heartbeat commit on another path is now reported and not a breach.
   - The trust anchor is `HEARTBEAT_IDS`, a hard-coded list. Four of its entries look guessed, and nothing in the diff or report shows them checked against the real heartbeat commits.
   - The selftest uses the constant's own first entry, so it cannot catch a wrong list.
   - If the real identity is absent, every real heartbeat commit becomes a builder intruder. That is a `breach` that stops all code checks, which is exactly J02's fault 1 back again.
   - A whole identity is still forgeable by a builder. It reduces accident, not forgery. That was R10's point, only partly answered.
   - The old "heartbeat commit changing src/ fails" selftest was deliberately inverted, as R10 asked. A forged-identity commit on src now only flags. The read-only guard still catches guarded paths.
5. **Check 4 unchanged for judge-owed oracles: not met.** Nothing in the diff or report touches it. It is minor noise, but it was not mentioned.
6. **The replay did not support all its claims: partly.**
   - C5 c3 (11.5 min) and A5 c3 were run, and A5 shows the strict rule accepting a real applied route on the records shape.
   - There is still no end-to-end run after the mends. c1, c4 and c5 were not re-run on real copies. The A4 shape (route in the oracle detail) and the A6 failure that started fault 7 were not replayed. The report admits c1 was not run on real copies.
7. **Check 7 always flagged: acknowledged, unchanged.** The report states that a step will usually end flagged. That cost must be counted against the saving.

Other gaps R10 noted per fault are untouched and still minor:
- Fault 5's selftest would pass on exit 3.
- Fault 6 caps the listing.
- Fault 10 has no selftest for a cut at start or build.
- Fault 2 has no selftest that a machine miss beside a judge-owed one in `twice` still fails.

R10's three named conditions are met in form: the one-seed case, the `--only` fix, and the runner with no `--route` plus a `LEDGER_ROUTE` hook. The A10 selftest traces to a pass.

## 2. New in this diff, wrong, weaker or untested

- `HEARTBEAT_IDS` is unverified against real history (see finding 4). This is the main new risk.
- The `LEDGER_ROUTE` scrub in `Ctx` has no selftest. A10 passes the route explicitly, so nothing shows that check 2's plain runs are clean of an exported route.
- C5 with the default pick still cannot pass c3, because seed 1990 picks H and the harness refuses it. The report advises "name route P", but it never says how and gives no run:
  - For an internal-route runner, `extra` reads `LEDGER_ROUTE` from the shell, so exporting it presumably works.
  - For a runner that takes `--route`, `route="pick"` is hard-coded and the env is ignored.
  - C5 with P was not run under the new strict rule, so whether it can pass at all is unknown.
  - The note was not updated with this instruction.
- The report's "All are met" overstates the C5 condition. The run happened, but it produced a flag, not a pass.

## 3. Can Monday's verifier use it?

Yes, once one step is done and two cautions are taken.

- **Before Monday, with no code change if it matches:** list the author name and email of the real heartbeat commits (`git log --format='%an <%ae>'` over build/STATE.json) and confirm each is in `HEARTBEAT_IDS`. Add any that are missing. Run check 1 once on a real copy whose range includes a heartbeat state commit, and see it named and not a breach.
- **For C5:** write down in the note how to run it. Use `LEDGER_ROUTE=P` exported, not the default pick. Do one run first to see that it passes the strict rule. Otherwise the verifier should read C5's check 3 flag as the harness's refusal of H.
- **Treat a check 3 "pass" as real only with its "route applied in the records" wording.** Treat check 7 as always flagged.

VERDICT: PARTLY — all three of R10's blocking findings are fixed with real selftests, but the new hard-coded heartbeat identity list was never checked against real history, and the C5 route-P path has not been run under the strict rule.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
