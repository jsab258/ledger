# B4 slice 7 tasks

1. [done] Restore B4 oracles; read hand-off, critique 2, debug log: O6 misses are sounds lost behind a blocked frame (a ~1 s software-drawn frame or slow mix read inside which the 1.0 s sound hold faded below the -60 dB floor before any sampler read saw it positive).
2. [done] Fix in data/labs.json fight_lab: sound_hold_s 1.0 to 5.0 so every fight layer stays above the floor across a blocked frame; rebuild to /home/claude/dist-SB4 (build d29ab022e695); decision line B-192.
3. [done] B4 full suite pass 1 on build d29ab022e695: seed 1990 all six PASS (out7p1-1990); seed 20261207 O1-O5 PASS, O6 FAIL by 1 whoosh (out7p1-20261207). Diagnosis: noise buffer (3 s) exhausted inside a 1.3 s blocked mix read before the 5 s hold ended; whoosh source ended early.
4. [done] B-193: makeBurst loops the 3 s noise buffer; rebuild to /home/claude/dist-SB4, build 545c0a63a4f5.
5. [done] B4 full suite pass 1 on build 545c0a63a4f5, both seeds: O1 to O6 all PASS, exit 0 both (out7p2-1990.json, out7p2-20261207.json).
6. [drop] B4 full suite pass 2 on 545c0a63a4f5: not run; the slice clock ran out after pass 1 finished at 14:34 UTC.
7. [drop] B1 full oracle suite (about 25 min per dist per the oracle README) did not fit the slice clock after the B4 runs; nothing claimed.
8. [done] Fix check 2 points: one build id everywhere (B-191, PROGRESS, HANDOFF, REPORT), PROGRESS line in dated form, HANDOFF files list, flagged_oracles/status as B1; trim superseded out5/out6 JSON.
9. [done] Report, hand-off, diff stat.
