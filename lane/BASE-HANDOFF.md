status: done

Slice 8 of B4: done line met. No source change. Final build 545c0a63a4f5 (rebuilt to a scratch folder: same build id, byte-identical ledger.js) ran the full B4 suite a second time on both seeds: O1 to O6 all PASS, exit 0 (lane/sub-B4/out7p3-1990.json, out7p3-20261207.json; pass 1 is out7p2-*). Full B1 oracle suite on both seeds on base 50c0478b51c1 (/home/claude/dist-SB4-base) and change 545c0a63a4f5: O1 to O5 PASS and O6 FAIL on both seeds on both dists (exit 1; lane/sub-B4/b1-full-base.json, b1-full-change.json). B1-O6 fails on the base as well (the base lacks the full surface and gait coverage and any door sound), so the change matches the base on every B1 oracle.

What is next: verifier checks B4 attempt 1 on build 545c0a63a4f5 and picks route P or amends the oracle mark window for route R (B-190); after B4 green, wire the town's ladder fights to src/fightcore.js (CS-01) and B5 the fight ring.

Files that matter: src/fightcore.js, src/audio.js (makeBurst loop, B-193), data/labs.json fight_lab sound_hold_s 5.0 (B-192), build/DECISIONS.md B-186 to B-193, build/HANDOFF.json (status ready to verify), build/PROGRESS.md slice 8 line, lane/REPORT.md, lane/TASKS.md, lane/sub-B4/out7p1-* (trial failure), out7p2-* (pass 1), out7p3-* (pass 2), b1-full-* (both dists).

Checks: B4 full suite twice on both seeds on 545c0a63a4f5 all six PASS exit 0; B1 full suite base and change both seeds O1 to O5 PASS, O6 FAIL on both (base too) exit 1; rebuild gives 545c0a63a4f5 byte-identical; handoff_check VALID.
