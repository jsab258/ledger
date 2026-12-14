1. MUST, lane/FIXES.md, C13 item 1 (Problem, Recommended reason, and the slice 3 closing paragraph). The file says the 240 s single-constable check "passes at either 6 m or 10 m". No quoted source gives a single-constable gap. The only figure is open_points[0], "FIT-G5 on edge ... With 6 m the gap is 122 s against 120". "On edge" is the second-constable case. FIT-G5 says that second constable halves the gaps ("become 2 and 4"), so the single-constable gap at 6 m may be about 244 s, which would also fail 240 s. Check 2's reasoning on this point was too quick. Quote the `sight_checks` row for the single-constable gap at 6 m and 10 m. If that row is not in police.json, delete the claim and say only that 6 m gives 122 s against the 120 s line. Fix the closing paragraph to match.

2. NOTE, lane/FIXES.md, C11 item 1 Recommended. "C11 Reads already reaches FIT-G8 through the places and tune data" is false, because C11's Reads names neither file. The replacement Reads then adds data/tune.json, data/places.json and data/map.json with no evidence that C11 needs places.json. Drop that sentence. Either add only the files G18 and 1.6.10 are shown to read, or leave the replacement open.

3. NOTE, lane/FIXES.md, C12 header and item 1. The header says all Builds ids resolve in COVERAGE-1.csv. The item quotes 9.3 as "Coverage row: none". Say whether COVERAGE-1.csv holds a 9.3 row, or take 9.3 out of the "all resolve" sentence.

4. NOTE, lane/FIXES.md, C8b item 2 Problem. It cites "2.15.3" as the booking-by-telephone source, but the Evidence never quotes it. Quote it or drop the citation.

5. NOTE, lane/FIXES.md, C9 item 2. The 28 against 29.3 difference is real. The item ties it to the "dusk falls at its data hour" check, but dark minutes a day is not a dusk hour. Name the C9 check that reads 4.7's figure, or mark the mend as tidying only.

6. NOTE, lane/FIXES.md, Sources paragraph against C8 item 2. The Sources paragraph says no test/oracles folder exists for C7b to C14, but C8 item 2 cites "oracle folder test/oracles/C9/". Say it is the planned folder from the COVERAGE-1.csv row.

7. NOTE, HANDOFF.md. "What is next: apply the 13 advisor questions" leaves out the 4 mends. The "Python count" and the grep results cannot be seen in DIFF.md, so the verifier should rerun them. The diff holds only lane/FIXES.md, so lane/TASKS.md and HANDOFF.md are unchecked against it.

VERDICT: PARTLY. One unsourced and probably wrong figure in C13 item 1 needs a short fix round, then the build can take lane/FIXES.md in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
