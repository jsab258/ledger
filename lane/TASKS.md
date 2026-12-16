# SB6 slice 5 tasks (fix round 2 on Claude's check 2)

1. MUST 4: restore base wetRow line, test O7; O7 failed 131 of 195 null on 7c7a (report shows O7 cannot run on base), so keep lookWetRow fallback (no invented constant); O7 PASS final build 195 drawn 0 bad. CHECK: pass
2. MUST 2: steady step envelope and dedicated 1024-sample periodic harmonic buffer; O5 PASS both seeds over 4.5 want 4.5 (deck -14.0, wet -18.5). CHECK: pass
3. NOTE 7 noiseReach comment; NOTE 5 O3 worded decision-line only; NOTE 6/8 ruling requests in next_action; NOTE 9 model schema enum confirmed; B-192, B-193 appended. CHECK: pass
4. Build final 25a716ccc916; node --check; data_validator 0/292; determinism_lint 0/122; numbers 0/118. CHECK: pass
5. Full pass A on 7c7a (12 plays): O1 PASS all 12; O2-O4 ENOENT golden rows (materialised); O5/O7 faults fixed. Final build pass B keys both seeds: O1 keys, O2, O3, O4, O5, O6 machine, O7 PASS. Final build pass R routes P/R both seeds: pass 8 of 8
6. Rewrite build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md; handoff_check; commit. CHECK: done
