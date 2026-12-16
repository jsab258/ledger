# B4 slice 6 tasks

1. [done] Read hand-off, critique 2, restore B4 oracles, rebuild current source: build 6dfeca7fa284 (same as slice 5; no game or data edit).
2. [partly] Diagnose O6 misses: onset rule needs each new sound's heardMs below the previous step's max; under shared-machine load (other lanes' headless browsers) samples reset and some onsets miss (1 to 5 per run). No source change made; the build is unchanged.
3. [done] B4 full suite, first fresh pass on build 6dfeca7fa284, seed 1990: O1 to O6 all PASS, exit 0 (lane/sub-B4/out6p1-1990.json). Under other lanes' browser load.
4. [partly] B4 full suite, first fresh pass, seed 20261207: O1 to O5 PASS, O6 FAIL by two onsets (one pain_cry in the one scene, one blow_whoosh in the choke scene); exit 1 (lane/sub-B4/out6p1-20261207.json).
5. [partly] Second pass: O6-only reruns launched on both seeds after the full passes (out6p2-O6-1990.json, out6p2-O6-20261207.json); full-suite second passes on both seeds could not be run in the slice clock (four full runs take about 40 minutes on this shared machine).
6. [not done] B1 full oracle suite on base and change: not run in slice 6; no time after the B4 runs. Slice 4 padcheck and B1-O1 seed 1990 evidence stand.
7. [done] Checks: rebuilt final build id 6dfeca7fa284 matches; determinism lint and data validator not changed since slice 5 (no src/data edit).
8. [done] Trimmed superseded out4p1; report, hand-off and progress line written and committed.
