# B4 slice 3 tasks

1. [done] Build de44de8c1675 and measure one oracle run (O5 seed 1990 route R: 29 s; full suite pass 1 about 14.5 min with both seeds in parallel).
2. [done] Run full B4 oracle suite pass 1 on both seeds, build de44de8c1675: O1 to O6 pass on both seeds, exit 0 each.
3. [done] Run full B4 oracle suite pass 2 on both seeds, build de44de8c1675: O1 to O6 pass on both seeds, exit 0 each.
4. [done] O5 route P run on both seeds on de44de8c1675: PASS; full --route P not run (route R decision below; O5 route P covers the driver start under P).
5. [done] Route R decided in B-190: marks 156/215 plus replay 120 lie beyond the driver start (24 ticks, 41 with ladder default); no tick padding; verifier asked to pick P or amend the oracle mark window.
6. [done] O5 route R run on both seeds on de44de8c1675: PASS but perturb not applied (complete false; B-190).
7. [done] Write build/HANDOFF.json (valid), lane/REPORT.md, lane/HANDOFF.md, build/PROGRESS.md line, commit.
