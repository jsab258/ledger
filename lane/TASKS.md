# B4 slice 7 tasks

1. [done] Restore B4 oracles; read hand-off, critique 2, debug log: O6 misses are sounds lost behind a blocked frame (a ~1 s software-drawn frame or slow mix read inside which the 1.0 s sound hold faded below the -60 dB floor before any sampler read saw it positive).
2. [done] Fix in data/labs.json fight_lab: sound_hold_s 1.0 to 5.0 so every fight layer stays above the floor across a blocked frame; rebuild to /home/claude/dist-SB4 (build d29ab022e695); decision line B-192.
3. [running] B4 full suite pass 1 on build d29ab022e695, both seeds (lane/sub-B4/out7p1-*).
4. [todo] B4 full suite pass 2 on the same build, both seeds (lane/sub-B4/out7p2-*).
5. [todo] B1 full oracle suite on base 50c0478b51c1 (/home/claude/dist-SB4-base) and change d29ab022e695, both seeds (lane/sub-B4/b1full-*).
6. [todo] Fix check 2 points: one build id everywhere (B-191, PROGRESS, HANDOFF, REPORT), PROGRESS line in dated form, HANDOFF files list, flagged_oracles/status as B1; trim superseded out5/out6 JSON.
7. [todo] Report, hand-off, diff stat.
