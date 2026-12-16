status: continue

Slice 5 of B6 Sight and sound (fix round 2 on Claude's check 2; final build 25a716ccc916).

What I did:
- MUST 4: base wetRow line restored and tested; O7 failed 131 of 195 lit materials null on 7c7a99d5b29c, so the report shows O7 cannot run on the base line; kept lookWetRow(...) fallback (slice 1's line, no invented constant). Final build O7 PASS both drills both seeds (195 lit drawn, 0 bad).
- MUST 2: lab step sound steady gain plus dedicated 1024-sample periodic harmonic buffer; O5 final build over 4.5 dB against want 4.5 both seeds (deck -14.0, wet -18.5 dB), load independent.
- MUST 1: full pass A on 7c7a99d5b29c O1 PASS all 12 plays; final build pass B keys both seeds PASS O1 keys, O2, O3, O4, O5, O6 machine half, O7; final build pass R routes P and R PASS 8 of 8.
- NOTEs 5 to 9: noiseReach comment (mapped surfaces only); O3 worded decision-line path only (B-186); day-hearing split and route R window/33 s stand rulings asked in build/HANDOFF.json next_action; model kept as handoff.schema.json enum. Decisions B-192, B-193 appended.
- Drivers: standing ticks 300; Light and dark walking 120, Noisy floors walking 5. Lints clean (data 0/292, determinism 0/122, numbers 0/118, node --check).

What is next:
- Run one more full pooled pass on final build 25a716ccc916 (keys, P, R, both drills, both seeds) so each B6 oracle passes twice per seed on the final build; verify O6 judged half with B6_AX11_VERDICTS. Rulings asked: bot day hearing (B-188/G12) and route R's 600 to 1,800 step window / 33 s stand.

Files that matter: build/HANDOFF.json, lane/REPORT.md, lane/TASKS.md, lane/b6_pass.mjs, src/main.js, src/audio.js, src/stealth.js, data/labs.json, test/drivers/lab-stealth/lightdark.mjs, test/drivers/lab-stealth/noisyfloor.mjs, build/DECISIONS.md (B-186 to B-193).

Checks run and results:
- Final build 25a716ccc916, lints and node --check clean.
- Pass B final build keys both seeds: O1 keys PASS; O2 PASS; O3 PASS (decision line B-186); O4 PASS; O5 PASS (4.5 vs 4.5 both); O6 machine PASS (samples 11; doorway 0.378, unlit 0.298, lamp 0.055; over 0.323), judged judge owed; O7 PASS.
- Pass R final build routes P and R both drills both seeds: PASS 8 of 8.
- Pass A 7c7a99d5b29c full 12 plays: O1 PASS all 12; O2/O3/O4 ENOENT golden rows (sparse worktree; materialised for final); O5 5.7/4.4 dB; O6 machine PASS; O7 131/195 null.
- Done line not yet met on final build (one pass per oracle; second full pass is next action); status continue.
