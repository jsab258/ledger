status: done

Slice 4 of B6 Sight and sound (fix round 1 on Claude's check 1; final build 6893da502a9f).

What I did:
- Fixed MUST 1 (src/main.js loop/logic): fx.light smoothing skipped only while a stepped lab drill with light zones runs; exact zone light set in logic; old smoothing elsewhere. Earlier look oracle C5-O2 PASS both seeds on the final build (exit 0).
- Fixed MUST 2: lab surface noise reach uses gaitAt(G.tom) === 'gait_slow_walk' ? 'slow_walk' : 'walk', the same gait the footstep sound names.
- MUST 3 and 4: claims reworded to what was run; lints recorded (data_validator 0 failures in 292 files, determinism 0 in 122, numbers 0 in 118, node --check clean).
- NOTES 5 to 11: danger_margin_m 1.0 and max_run_s 120 moved to data/labs.json stealth.bot; unused Perception.h port and stealth.perception removed; pad_check.buttons compact restored; duplicate lightCue line deleted; hook.wet row fallback confirmed/tidied (lookWetRow is look.js line 45 used by grime.js; u = mat.userData || {}); stand_hold checks surf_iron deck; route R window ruling asked in build/HANDOFF.json; per-file account added.
- Fresh results on final build 6893da502a9f: O1 keys PASS both drills both seeds (lightdark 2336 steps both; noisyfloor 2526 both; faults 0); O5 PASS both seeds solo (over 5.4 and 4.0 dB vs want 4.5); O6 machine half PASS both seeds (doorway 0.378, unlit 0.299, lamp 0.074, over 0.304); O7 PASS both drills both seeds (220 pieces, 195 lit materials, 0 bad).
- On the final build O2, O3, O4 PASS both seeds via run.mjs --only O2,O3,O4 (exit 0); on b3ca75ab634a they also passed both seeds twice.

What is next:
- Verify B6 on 6893da502a9f: capture O6 judged frames for the fresh reviewer record B6_AX11_VERDICTS, and re-run O1 routes P and R on the fixed build (not re-run this slice; last passed in slices 2 and 3 on 99462ba9a688).

Files that matter: build/HANDOFF.json, lane/REPORT.md, lane/TASKS.md, src/main.js, src/labs.js, src/stealth.js, src/render/look.js, data/labs.json, build/DECISIONS.md (B-186 to B-191).

Checks run and results:
- Final build 6893da502a9f; lints and node --check clean.
- B6 key runs (b6lib playDrill + judges) both drills both seeds: O1 keys PASS, O5 PASS on solo seed-1990 rerun (first loaded run 6.2 dB outside tolerance), O6 machine PASS, O7 PASS.
- run.mjs --only O2,O3,O4 on final 6893da502a9f and on b3ca75ab634a: PASS both seeds, exit 0 (b3ca75 twice for O3/O4).
- C5-O2 earlier look oracle: PASS both seeds on b3ca75ab634a and on final 6893da502a9f.
- O6 judged half: judge owed (B6_AX11_VERDICTS); not re-captured this slice.
