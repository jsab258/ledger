# B4 slice 4 tasks (fix round after Claude check 1)

1. [ ] MUST 3: restore data/labs.json pad_check text byte for byte from origin/lane-base/look-b1; keep only LAB-FIGHT additions.
2. [ ] MUST 2: add "sound_lead_s": 0.015 to data/labs.json fight_lab so rowSound reads it from there (B-189 text matches data).
3. [ ] MUST 1: build base and change; run B1 walking drivers and test/builder/b1_padcheck.mjs on both, compare results; run determinism lint on src/fightcore.js (acorn present).
4. [ ] Re-run B4 oracle suite (twice, both seeds) on the rebuilt change; report results.
5. [ ] NOTES: model string in HANDOFF.json and trailing newline; remove superseded lane/sub-B4 output files (keep out3*); B-190 open item noted; source labels checked against B1's rows.
6. [ ] Write build/HANDOFF.json, lane/REPORT.md, lane/TASKS.md, lane/HANDOFF.md; commit.
