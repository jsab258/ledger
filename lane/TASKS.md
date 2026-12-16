# SB6 slice 4 tasks (fix round 1 on Claude's check)

1. MUST 1: src/main.js skip fx.light smoothing only for a stepped lab drill with light zones; re-run an earlier light-cue oracle. CHECK: done; C5-O2 PASS both seeds on final build 6893da502a9f.
2. MUST 2: src/main.js noiseR gait from gaitAt(G.tom) (slow_walk when gait_slow_walk) so sound and reach agree. CHECK: done; gaitAt imported, node --check clean, O4/O5 PASS on final build.
3. NOTEs 5 to 9: move danger margin 1.0 m and 120 s cap to data/labs.json stealth.bot; drop unused PERCEPTION port and perception constants; restore compact pad_check.buttons; delete duplicate lightCue line in look.js; clean hook.wet fallback (confirm lookWetRow export and u guard).
4. NOTE 10: stand_hold checks the deck surface; record the route R window ruling ask in the hand-off; decision lines B-190 and B-191.
5. Rebuild dist to /home/claude/dist-SB6; run node --check, data_validator, determinism_lint, numbers.mjs. CHECK: done; build 6893da502a9f, lints clean.
6. Materialise B6 oracles and ue-probe, run all B6 oracles on both seeds twice where practical; re-run earlier light-cue/regression oracles. CHECK: done; O1 keys, O2, O3, O4, O5 solo, O6 machine, O7 PASS on final build; O6 judged owed; O1 routes P R not re-run this slice.
7. Rewrite build/HANDOFF.json (model "DeepSeek V4.1 Flash (deepseek-flash)", honest test claims, tests_ran with lints), lane/REPORT.md (per-file change), lane/HANDOFF.md; commit. CHECK: handoff_check VALID; REPORT per-file added; diff stat refreshed in next commit.
