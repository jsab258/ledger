# DEEPSEEK-TRIAL-1: result

8 December 2026. A shadow trial of DeepSeek V4 Pro as the stage 1 builder on step A1, run blind from A1's starting point on stage-1-build (base 94c2abef), as production/lane/advisor/jobs/DEEPSEEK-TRIAL-1.md on lane-2026-11 asks. Driver: a cloud session on Claude Opus 5.5 (set-up, driving and judging only). Builder: DeepSeek V4 Pro through Claude Code 2.1.339 pointed at api.deepseek.com/anthropic, billed to his DeepSeek account. Nothing touched the live build: no lease, and no push to stage-1-build, stage-1-lease, stage-1-wip/*, main, wip or lane-2026-11.

## The result

Pass after one slice, with one note on the judge's set-up. All eight A1 oracles passed on both judge runs and the read-only guard was clean, once LEDGER_NODE_MODULES named the ready-made start's node_modules, as test/oracles/A1/README.md says it must. With the job's judge command exactly as written (that variable unset), O5 failed on both runs only because the determinism lint could not load its parser (acorn), and the other seven passed. Slices 2 and 3 were not run: step 5 stops once step 6 passes.

## Slices

| Slice | Ran (UTC) | Wall minutes | API minutes | Tool calls | Status returned |
|---|---|---|---|---|---|
| 1 | 10:18:04 to 10:44:14 | 26.2 | 23.9 | 123 (64 Bash, 28 Read, 19 Write, 12 Edit) | ready to verify |

The builder made two commits of its own: 88c888b1 (the start and the fixed step) and 10988677 (every number moved into data, the street geometry sourced). It left nothing uncommitted, so no extra "DeepSeek trial slice 1" commit was needed. In all: 18 files, 929 lines added, all inside the builder's own paths.

## Tokens and dollars (step 7)

From ds-out-1.json's modelUsage. Its top-level "usage" field covers only the final answer (2 turns, 38 seconds), so it undercounts and was not used.

| Slice | Input, cache miss | Cache read (hit) | Cache write | Output (of it thinking) | Rate | US$ |
|---|---|---|---|---|---|---|
| 1 | 148,102 | 17,900,928 | 0 | 113,797 (86,452) | off-peak, half price | 0.72 |

- Priced at DeepSeek V4 Pro's rates: input on a cache miss US$1.32, on a hit US$0.044, output US$3.96 per million tokens. At the full rate slice 1 would be US$1.43.
- Off-peak: slice 1 ran 10:18 to 10:44 UTC on a Tuesday, outside 01:00 to 04:00 and 06:00 to 10:00 UTC.
- Set-up calls on DeepSeek: the step 1 test message (90 in, 15 out) and one smoke test of the clean runner (15,707 in, 13 out). About US$0.01 together.
- Total: about US$0.73. Claude Code printed US$6.45, but that is at Anthropic's prices and is not the bill. His DeepSeek usage page holds the true bill.

## Oracle results (step 6)

Judge build: node build.mjs --out /home/claude/ds-dist (build 1098867). Each column is one full run of node test/oracles/A1/run.mjs /home/claude/ds-dist --ready-start /home/claude/ready-start.

| Oracle | Job's command, run 1 | Job's command, run 2 | With LEDGER_NODE_MODULES, run 1 | With LEDGER_NODE_MODULES, run 2 |
|---|---|---|---|---|
| O1 start hash | pass | pass | pass | pass |
| O2 tick budget | pass | pass | pass | pass |
| O3 week same record | pass | pass | pass | pass |
| O4 game hour | pass | pass | pass | pass |
| O5 determinism lint | fail (acorn not found) | fail (acorn not found) | pass | pass |
| O6 faults on screen | pass | pass | pass | pass |
| O7 reload never rerolls | pass | pass | pass | pass |
| O8 layers | pass | pass | pass | pass |

The builder said it had run both oracle passes itself with all eight passing. It must have set the variable when it did.

## The guard

python3 harness/readonly_guard.py --repo /home/claude/ds --base (merge-base with origin/stage-1-build): "READ-ONLY GUARD: clean", exit 0, over the builder's two commits. This result file is the driver's own commit on top. It sits outside the builder's paths by design, so a guard run over the whole branch will name it.

## What the hand-off says was left, in its own words

- status: "ready to verify"; failing_oracles: none; faults: none; handoff_check.py: "VALID: slice, A1, attempt 3".
- next_action: "a verifier runs node test/oracles/A1/run.mjs DIST --ready-start /home/claude/ready-start twice; both runs pass O1 to O8 on this build (build.mjs --out /home/claude/ds-dist)".
- not designed: "walking into a building or place (no places are open; A1 proves no story)"; "talking to the walkers or the lead (no talk acts before any story)"; "driving the car (the cab is not built in A1)"; "opening the Ledger notebook or pausing (menus are later steps)".
- cannots: "no sourced walking speed is named by the step block's sources" (a builder's first value, decision B-002); "no starting pocket pence is sourced before any story" (0 pence, B-003).
- builder's first values: walking speed, walker count, pocket pence, the street's extent, patrol, car and waypoints.
- proxies: "a top-down dot view (DOM canvas) stands in for the town picture; the browser look (blueprint 5.12) is a later step".
- owed art: "the real street picture (the Hook's look, blueprint 5.12) and the town's places".
- player moment: "a player on the street has nothing to do but watch the walkers and the lead walk".

Where the hand-off is wrong about itself (left as the builder wrote it): its model line says "Claude Fable 5.2", but it was DeepSeek V4 Pro (the step block says "first, Fable"); minutes says 45, but the clock says 26; attempt 3 was not given in its brief.

## What went wrong or differed in the set-up

1. Step 3: the 13 art files come to 4.7 MB, over the Artifact read's 4 MB limit for one call, so they were read in two calls (7 files, then 6). ready_start.py assemble exited 0: "ready-made start matches its manifest".
2. Step 6: the judge command needs LEDGER_NODE_MODULES=/home/claude/ready-start/node_modules (test/oracles/A1/README.md). Without it O5 fails whatever the build. A later job should add it.
3. Step 5, environment: each slice ran under env -i, carrying only PATH, the proxy and certificate settings, the browser paths, a fresh HOME (/home/claude/ds-home), the job's four variables, ANTHROPIC_DEFAULT_HAIKU_MODEL=deepseek-v4-pro (the newer name for the small model) and telemetry off. Otherwise the cloud session's own variables (its session links and the account's email) would pass to the child and could reach DeepSeek. One smoke test checked this runner before the slice.
4. The builder's pre-commit hook (harness/hooks) was installed in its copy, as build.md step 1 does. Its commits used a generic identity. The hook stayed on in the builder's copy. This result was committed from a separate driver worktree of the same clone, which has no builder hook, as build.md says of the session's own clone, after tools/lane/build/commit_guard.sh passed on it.
5. The trial branch was first made tracking origin/stage-1-build. The upstream was removed at once, so no plain push could reach stage-1-build.
6. Blindness: none of the builder's 123 tool calls named stage-1-wip, origin/, a fetch, a push, curl or any https address. Its two http mentions are a local test server on 127.0.0.1.
7. Claude Code warned "unrecognized_model deepseek-v4-pro" on stderr. It was harmless.

Branch: stage-1-trial-ds/A1.
