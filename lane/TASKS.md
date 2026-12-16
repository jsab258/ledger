# SC6 slice 3 tasks

1. Write this file; read the brief, the look hand-off, LOOK-1c, slice 2 hand-off and frames beside F01's. DONE.
2. Probe the eye, exposure and O3 shade at the three stands in O3 order. DONE: test/builder/SC6/probe.mjs; numbers in lane/REPORT.md.
3. Retune the bright spell so the five views stand at least as good as F01's while C6-O3 stays at or above 0.8. TRIED AND REVERTED: seven settings probed; exposure is the dominant lever on O3; raising sky light share is cancelled (scene measure and mirror-dominated shade); lowering the visible sky breaks O3 because the sunlit view leaves sky pixels in the shade set (Mickey's 0.544 to 0.442). Source and data left as slice 2 had them.
4. Take the five view frames beside F01's. EXISTING: slice 2's frames match this unchanged source; no retake needed since source unchanged.
5. Run C6 tests. DONE: C6-O1 official pass both seeds; C6-O3 official re-run both seeds (result in lane/REPORT.md). Not run: O2, O4, O5, O6, earlier steps' tests.
6. Write build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md; commit. DONE after commit.
