1. MUST from check 1 (worth-a-look count): fixed. `J31-sweep.md` line 3 and `lane/REPORT.md` line 6 now say "worth a look in 5 steps: C1, C1b, C2b, C4, C7b". This matches the five worth-a-look findings (C1-3, C1b-4, C2b-3, C4-3, C7b-4), since C8-2 was promoted to likely.

2. MUST from check 1 (overstated path check): fixed. `J31-sweep.md` line 3 now limits the claim to "every repository path named as earlier work in this sweep and every path in the entries file". REPORT.md and HANDOFF.md describe the same check.

3. NOTE: `J31-entries.json`, entry C7-TRAFFIC-MODEL, and `J31-sweep.md` finding C7b-1, "Earlier work" line. Both say "eight golden traces G1 to G8" but list only `goldens/G1-free-road.csv` and `goldens/G8-blocked-rush.csv`, so a block built from the entry would leave G2 to G7 unnamed.
   - Fix: replace the two golden files with `tools/lane/traffic/goldens` (the directory) in both places, after checking it with `git cat-file -e HEAD:tools/lane/traffic/goldens`.
   - C7b-1's "Named by the block?" line also mentions "the README", which no path list names. Either add its exact path or drop the word.

4. NOTE: `J31-entries.json`, entry SOUND-CLOUD-WEEK, says the loops include "voices through a wall". The sweep says "through a window" in C2b-1, "through glass" in C8b-2 and "through-a-wall cut" in C2c-1. Fix: use the one wording that `make_sound.py`'s `build_voices` actually implements, in all four places.

5. NOTE: `J31-entries.json`, entry C7-QR-TRAFFIC, repeats the files EARLIER-WORK.json already holds as QR-CHASE (for B3). This is allowed, since a further step needs them. Fix: when the advisor merges, add C7b to QR-CHASE's serves rather than keeping a second entry for the same files.

VERDICT: PASS. Both earlier MUST points are fixed and nothing blocks, so the build can take the sweep in; the advisor can apply the notes while merging the entries into EARLIER-WORK.json.

(Reviewed by claude-opus-5-5 through the Claude API.)
