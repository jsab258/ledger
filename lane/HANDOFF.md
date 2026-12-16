status: done

Slice 6 of B6 Sight and sound (done line met on final build 25a716ccc916; no source change this slice).

What I did:
- Ran pass 2 for every B6 oracle on both seeds on the final build 25a716ccc916. Pass A2 full pool pass: O1 PASS all 12 plays (keys, P and R, both drills, both seeds); O5 PASS both seeds (deck -14.0 dB, wet -18.5 dB, over 4.5 want 4.5); O6 machine PASS both seeds (samples 11; doorway 0.378 (2), unlit 0.298 (6), lamp 0.055 (3); over 0.323); O7 PASS all four drill-seed starts (220 pieces, 0 without grime; 195 lit materials, 0 bad). Rule and bot reads via the oracle's own run.mjs --only O2,O3,O4 (rulesA2.json, exit 0): O2 PASS both seeds (1990: 99.0/85.0/16.3/6.9/22.4%, 16,745 reactions, mean 0.250 s, least 0.200 s; 20261207: 99.6/85.3/16.3/6.0/23.7%, 16,557 reactions, mean 0.250 s, least 0.200 s; reaches tie the map); O3 PASS both seeds (decision-line branch, B-186); O4 PASS both seeds (3.6 m, x1.25, x1.7, x2.1, halves 0.5, noon 0).
- Pass 1 on the same build was slice 5's pass B (keys) and pass R (routes P and R, 8 of 8); each oracle therefore passed twice on both seeds on the final build.
- Pass A2's O2 bot read was cut when the background tool hit its 10-minute limit as passA2.json was written; O2, O3 and O4's clean second run is rulesA2.json from the oracle's own script. No build fault and no code change.
- O6 judged half remains judge owed (no fresh reviewer record B6_AX11_VERDICTS, not writable by the builder); listed in build/HANDOFF.json failing_oracles. Rulings asked in next_action: bot day hearing (B-188/G12) and route R's 600 to 1,800 step window / 33 s stand.

What is next:
- Verification: O6 judged half with B6_AX11_VERDICTS on build 25a716ccc916; review of check 2 fixes and slice 6 passes.

Files that matter: build/HANDOFF.json, lane/REPORT.md, lane/TASKS.md, lane/tmpruns/passA2.json, lane/tmpruns/rulesA2.json, src/main.js, src/audio.js, src/stealth.js, data/labs.json, test/drivers/lab-stealth/, build/DECISIONS.md (B-186 to B-193).

Checks run and results:
- Final build 25a716ccc916: every B6 oracle PASS twice on both seeds (O1, O2, O3, O4, O5, O6 machine, O7); O6 judged half judge owed.
- handoff_check.py build/HANDOFF.json --step B6: VALID.
- Lints from slice 5 on the same tree: data 0/292, determinism 0/122, numbers 0/118, node --check clean.
