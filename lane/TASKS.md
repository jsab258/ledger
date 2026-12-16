# B4 slice 8 tasks

1. [done] Restore B4 oracles from origin/lane-2026-11; read hand-off and critique 2.
2. [done] B4 full suite pass 2 on final build 545c0a63a4f5, both seeds, no source change: O1 to O6 all PASS exit 0 (out7p3-1990, out7p3-20261207); rebuild to scratch gave the same build id 545c0a63a4f5 and byte-identical ledger.js.
3. [done] B1 full oracle suite both seeds on base 50c0478b51c1 (/home/claude/dist-SB4-base) and change 545c0a63a4f5: O1 to O5 PASS and O6 FAIL on both seeds on both dists (exit 1); O6 also fails on the base (b1-full-base, b1-full-change).
4. [done] Trimmed superseded out3-P/R, out4-O5 and slice 4 partial b1-base/change JSONs; kept out7p1 trial failure, out7p2 pass 1, out7p3 pass 2 and the full B1 results.
5. [done] Updated build/HANDOFF.json, build/PROGRESS.md, lane/REPORT.md, lane/HANDOFF.md; handoff_check; diff stat.
