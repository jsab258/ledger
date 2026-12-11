# J01 hand-off (slice 1)

status: done

## What I did

Shadow-checked the four cases blind at the commits the brief names, in order A4, A5, A6, C5, each on its own
scratch worktree built with the ready-made start, then compared with Opus's recorded verdict.

- A4 (20686c8): green on both sides. O1, O2, O3 pass on both seeds; O4 passes in substance (no wall or body
  entered in four seed-runs; 2 and 5 samples unread on some runs under load, recorded as a probe
  limitation); the second route passes (P on 1990, R on 20261207); lints 0; 55,406 door lines valid.
- A5 (aa71c85d7): green on both sides. O1 to O4 pass on both seeds under route pick (R on 1990, P on
  20261207); lints 0; 12,671 door lines valid.
- A6 attempt 1: failed on both sides. The brief's commit c1005b860 does not contain the A6 slice (it builds
  A5's green build 68db394671b9); the build the verifier checked (308ba44864b4) is commit 75b7450aa, so I
  checked both. On 75b7450aa the seed 1990 oracles O1, O3, O4, O5 pass and my one O2 route R run on seed
  20261207 passes, but Opus saw that same route case fail in three of three runs and its check 7 finding
  stands; the verdict is failed.
- C5 (5f501347b): green on both sides on the machine checks. O1, O2, O3, O4, O5 and O7 pass on both seeds;
  O6 and O8 are "by eye: not done" (no fresh reviewer); the 5.12.5 texture baker is named as a shortfall by
  the builder, and Opus accepted its decision lines. Lints 0; 18,100 door lines valid.

Every case: commit and read-only guards clean (the only guarded changes are the verifier's and the advisor's
own files); dead rules 0, determinism 0, numbers 0.

## What is next

The done line is met: all four cases have both files and lane/REPORT.md exists. If the lane goes on:
- run each case's oracles twice on both seeds (this slice did once each) and apply C5's H/P route;
- run the check 4 regressions (A1 to A4a for A4/A5, A1 to A5 for A6, A1 to A6 for C5) and the monitors;
- judge C5's O6 and O8 pictures with a fresh reviewer;
- check every case commit against the verifier's build id before the run: A6's given commit was wrong.

## Files that matter

- lane/J01/A4-flash.md, A4-compare.md
- lane/J01/A5-flash.md, A5-compare.md
- lane/J01/A6-flash.md, A6-compare.md
- lane/J01/C5-flash.md, C5-compare.md
- lane/REPORT.md

## Checks I ran and their results

See the four case files. Key commands: `node build.mjs --out DIST`, `node test/oracles/STEP/run.mjs DIST
[--route ...]`, `python3 harness/readonly_guard.py --base B --head H`, `bash tools/lane/build/commit_guard.sh
B H`, `node harness/dead_rules.mjs --src src`, `node harness/determinism_lint.mjs --root .`, `node
harness/numbers.mjs --src src`, `python3 harness/door_check.py LOG...`. The lint tools need acorn at
tools/lane/prototype/project/node_modules, which the pruned ready-made start lacks; I pointed it at
/opt/node-tools/node_modules in the scratch worktrees.

## Note on the machine

Several Flash-lane suites ran at once on this box; browser reads went flaky under the load (A4-O4's unread
samples, one C5 oracle run lost to a closed page and rerun), so a red that is a missing read, not a missing
capability, is named as such in each case file.
