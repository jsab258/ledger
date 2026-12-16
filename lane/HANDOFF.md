status: done

Slice 3 of B6 Sight and sound (final build 99462ba9a688, same id as slice 2; no game code, data or driver changes this slice).

What I did:
- Rebuilt the final dist to /home/claude/dist-SB6 (build 99462ba9a688).
- Finished O1: Light and dark route R passes both seeds (seed 1990 steps 2,666 mark 619; seed 20261207 steps 2,336 mark 1,709; applied complete true, 0 faults, done panel seen). Replayed keys for both drills both seeds: PASS all four. Route P both drills and Noisy floors route R passed in slice 2 on the same build id and unchanged code.
- Reran O2 on the final build: PASS both seeds (2,000 runs a scene; out shares seed 1990 99.0/85.0/16.3/6.9/22.4 and seed 20261207 99.6/85.3/16.3/6.0/23.7 per cent; 16,745 and 16,557 reaction events mean 0.250 s least 0.200 s; reaches tied to the map; reaction-0 controls logged).
- Ran O3 and O4 with run.mjs --only O3,O4: PASS both seeds (O3 decision line B-186 naming Perception.h; O4 all eight checks).
- Fresh key runs on the final build: O5 PASS both seeds (deck over wet 4.5 dB seed 1990, 4.3 dB seed 20261207, want 4.5 floor 3); O6 machine half PASS both seeds (samples 38; doorway 0.378, unlit street 0.299, lamp 0.074; doorway over lamp 0.304); O7 PASS both seeds both drills (220 pieces, 0 without grime or macro row; 195 lit materials, 0 without a good wet row).
- O6 judged half: frames capture ran clean on both seeds (3 frames each: doorway, unlit street, lamp; three colour-blind simulations; build id and SHA-256 in frames.json); the oracle reports judge owed until the fresh reviewer record B6_AX11_VERDICTS is supplied at verification. The builder cannot write that record.

What is next:
- Verify B6. Run test/oracles/B6/run.mjs on both seeds with the fresh reviewer B6_AX11_VERDICTS record for O6 judged half. Every other oracle and half passes twice on both seeds on build 99462ba9a688.

Files that matter: build/HANDOFF.json, lane/REPORT.md, lane/TASKS.md, src/stealth.js, data/labs.json, test/drivers/lab-stealth/*.mjs, build/DECISIONS.md (B-186 to B-189).

Checks run and results:
- b6lib playDrill/judgeWhole in parallel workers on final build: O1 keys PASS 4/4; Light and dark route R PASS 2/2; O5 PASS 2/2; O6 machine PASS 2/2; O7 PASS 2/2 drills both seeds.
- run.mjs --only O3,O4 on final build: B6-O3 PASS both seeds; B6-O4 PASS both seeds.
- b6lib botRuns/judgeShares/ruleReads: B6-O2 PASS both seeds.
- cue_judged judgeColourBlind per seed: 3 frames kept per seed, all three simulations written; judge owed without B6_AX11_VERDICTS.
- Note: ue-probe/perception-golden, production/lane/openings/B6 and test/oracles/B6 were only materialised in the worktree to run the oracles and were removed before the slice commit.
