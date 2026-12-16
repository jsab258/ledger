status: continue
Slice 2 of at most 6 for B6 Sight and sound (final build 99462ba9a688).

What I did:
- Fixed O5's missing footsteps in the oracle mix: Noisy floors driver now ticks 5 logic steps and rests 90 ms while walking (30 steps, 60 ms standing); 30-step ticks blocked the software-rendered page past the 1.0 s step sound so mix() never sampled a step. Extended the metal deck zone to x 60.5 so a walk stopped by the post at 59.3 stays on surf_iron. B-189 appended to build/DECISIONS.md.
- Confirmed on build 99462ba9a688, both seeds: O3 PASS (decision line B-186), O4 PASS, O5 PASS (seed 1990 wet -26.9 dB iron -21.8 dB gap 5.1 dB; seed 20261207 wet -26.1 dB iron -22.1 dB gap 4.0 dB; want 4.5 dB, at least 3 dB), O7 PASS for both drills (220 pieces, 0 without grime/macro row; 195 wet rows), O1 key runs pass for both drills (steps 2336 lightdark, 2526 noisyfloor; keyboard only; done panels; Frank in control; 0 faults) Light and dark route P passes both seeds (pad only, 2396 steps, applied complete true), Noisy floors route P passes both seeds (pad only, 2526 steps) and Noisy floors route R passes both seeds (2526 steps, applied complete true), O6 machine half PASS both seeds (doorway 0.378, unlit 0.299, lamp 0.074 darkening; doorway over lamp 0.304).

What is next:
- Finish O1: Light and dark route R on both seeds (2 plays) then the whole oracle run with test/oracles/B6/run.mjs on both seeds. Keys, route P both drills and Noisy floors route R pass both seeds.
- O6 judged half is owed to the fresh reviewer via B6_AX11_VERDICTS; the oracle writes frames when run.mjs runs O6.
- O2 passed both seeds in slice 1 and its labBot/stealth code is unchanged this slice; rerun on the final build if wanted.

Files that matter: test/drivers/lab-stealth/noisyfloor.mjs, data/labs.json, build/DECISIONS.md (B-186 to B-189), src/stealth.js, src/main.js, src/labs.js, src/audio.js.

Checks run:
- test/oracles/B6/run.mjs --only O3,O4: PASS both seeds on final build (O3 decision line, O4 all eight checks ok; reach dry 3.6, wet 4.5, gravel 6.12, metal 7.56).
- b6lib playDrill/judgeWhole/judgeHeard/judgeCue/judgeScene on four parallel workers: O1 keys pass both drills both seeds; O5 PASS both seeds; O6 machine PASS both seeds; O7 PASS both seeds both drills.
- Scratch probes: with 30-step ticks noisyfloor key run heard no step.* (only unnamed -36.9 dB); with 5-step ticks both step.surf_wet.gait_walk and step.surf_iron.gait_walk heard with heardMs > 0 on both seeds.
- Not done: Light and dark route R (launched at 11:30), O6 judged half, O2 rerun.
