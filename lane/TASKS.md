# SB6 slice 6 tasks (finish the done line)

1. Restore test/oracles/B6 from production/lane/openings/B6 and ue-probe/perception-golden from origin/lane-2026-11 (untracked test inputs). CHECK: pass
2. Run full pooled pass A2 on final build 25a716ccc916, both seeds, pool 4 (lane/b6_pass.mjs: 12 plays keys/P/R, rules, bots); store lane/tmpruns/passA2.json. CHECK: pass on O1 (12 of 12), O5, O6 machine, O7; O2 bot read cut by the background tool's 10-minute limit
3. Clean second run of O2, O3, O4 on final build via the oracle's own run.mjs --only O2,O3,O4; store lane/tmpruns/rulesA2.json. CHECK: pass, exit 0, all three PASS both seeds
4. Write lane/REPORT.md: every B6 test twice on both seeds on the final build, change by file, git diff --stat lane-base/look-b1...HEAD. CHECK: pass
5. Write build/HANDOFF.json (slice 6) and lane/HANDOFF.md (done); run handoff_check; commit. CHECK: handoff_check VALID, commit
