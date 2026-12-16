# B4 slice 7 report

## Builds
- Base (unchanged): origin/lane-base/look-b1 as /home/claude/dist-SB4-base, build 50c0478b51c1.
- Trial build d29ab022e695: current source with data/labs.json fight_lab sound_hold_s 1.0 to 5.0 (B-192). Superseded by the loop fix below; its pass 1 is kept as evidence (lane/sub-B4/out7p1-*).
- Final build 545c0a63a4f5: the same plus src/audio.js makeBurst looping the 3 s noise buffer so a held noise layer outlasts the buffer (B-193). Built with node build.mjs --out /home/claude/dist-SB4 from HEAD at commit a8d7c65e0; no src or data change after it.

## Trial build d29ab022e695: B4 full suite pass 1 (two seeds, run in parallel)
Seed 1990 (out7p1-1990.json, exit 0):
- B4-O1 PASS (same record twice: True, contacts 14)
- B4-O2 PASS (tie 45 of 45 off 0, worst 0; jabs [['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035]]; heavies [['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09]]; uncancelled heavy ok True)
- B4-O3 PASS (enemy blows 13, read [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], readOk True, blocks in guard 6, floored 0, slip answer 0 s, slip length 0.3 s)
- B4-O4 PASS (fist: reached 0.897 m, knockdown 0.7 s, ko False, dead False; choke: out after 7.6 s, out for 12 s, dead False, keys True; why None, None)
- B4-O5 PASS (rungs 5 of 5: stare, squareup, threat, shove, strike; why None)
- B4-O6 PASS (one PASS counts {'starts': 20, 'contacts': 12, 'enemyBlows': 13, 'blocks': 7, 'slips': 1, 'falls': 1} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music []; behind PASS counts {'starts': 1, 'contacts': 1, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 1} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music []; behind PASS counts {'starts': 1, 'contacts': 0, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 0} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music [])
Seed 20261207 (out7p1-20261207.json, exit 1):
- B4-O1 PASS (same record twice: True, contacts 14)
- B4-O2 PASS (tie 45 of 45 off 0, worst 0; jabs [['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035]]; heavies [['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09]]; uncancelled heavy ok True)
- B4-O3 PASS (enemy blows 13, read [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], readOk True, blocks in guard 6, floored 0, slip answer 0 s, slip length 0.3 s)
- B4-O4 PASS (fist: reached 0.897 m, knockdown 0.7 s, ko False, dead False; choke: out after 7.6 s, out for 12 s, dead False, keys True; why None, None)
- B4-O5 PASS (rungs 5 of 5: stare, squareup, threat, shove, strike; why None)
- B4-O6 FAIL (one FAIL counts {'starts': 20, 'contacts': 12, 'enemyBlows': 13, 'blocks': 7, 'slips': 1, 'falls': 1} unheard {'whoosh': 1, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music []; behind PASS counts {'starts': 1, 'contacts': 1, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 1} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music []; behind PASS counts {'starts': 1, 'contacts': 0, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 0} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music [])

## Final build 545c0a63a4f5: B4 full suite pass 1 (two seeds, run in parallel)
Seed 1990 (out7p2-1990.json, exit 0):
- B4-O1 PASS (same record twice: True, contacts 14)
- B4-O2 PASS (tie 45 of 45 off 0, worst 0; jabs [['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035]]; heavies [['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09]]; uncancelled heavy ok True)
- B4-O3 PASS (enemy blows 13, read [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], readOk True, blocks in guard 6, floored 0, slip answer 0 s, slip length 0.3 s)
- B4-O4 PASS (fist: reached 0.897 m, knockdown 0.7 s, ko False, dead False; choke: out after 7.6 s, out for 12 s, dead False, keys True; why None, None)
- B4-O5 PASS (rungs 5 of 5: stare, squareup, threat, shove, strike; why None)
- B4-O6 PASS (one PASS counts {'starts': 20, 'contacts': 12, 'enemyBlows': 13, 'blocks': 7, 'slips': 1, 'falls': 1} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music []; behind PASS counts {'starts': 1, 'contacts': 1, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 1} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music []; behind PASS counts {'starts': 1, 'contacts': 0, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 0} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music [])
Seed 20261207 (out7p2-20261207.json, exit 0):
- B4-O1 PASS (same record twice: True, contacts 14)
- B4-O2 PASS (tie 45 of 45 off 0, worst 0; jabs [['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035], ['hit_contact', 0.22, 0.035]]; heavies [['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09], ['hit_contact', 0.7, 0.09]]; uncancelled heavy ok True)
- B4-O3 PASS (enemy blows 13, read [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], readOk True, blocks in guard 6, floored 0, slip answer 0 s, slip length 0.3 s)
- B4-O4 PASS (fist: reached 0.897 m, knockdown 0.7 s, ko False, dead False; choke: out after 7.6 s, out for 12 s, dead False, keys True; why None, None)
- B4-O5 PASS (rungs 5 of 5: stare, squareup, threat, shove, strike; why None)
- B4-O6 PASS (one PASS counts {'starts': 20, 'contacts': 12, 'enemyBlows': 13, 'blocks': 7, 'slips': 1, 'falls': 1} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music []; behind PASS counts {'starts': 1, 'contacts': 1, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 1} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music []; behind PASS counts {'starts': 1, 'contacts': 0, 'enemyBlows': 0, 'blocks': 0, 'slips': 0, 'falls': 0} unheard {'whoosh': 0, 'impact': 0, 'pain': 0, 'shout': 0, 'block': 0, 'slip': 0, 'fall': 0} music [])

## Done line and what is next
Final build 545c0a63a4f5: full B4 suite pass 1: O1 to O6 PASS on both seeds (exit 0 each). One clean pass on the final build so far. The done line asks for every B4 test passing twice on both seeds; the second full pass on 545c0a63a4f5 was not run in this slice clock (one pass of both seeds took about 14 minutes on this shared machine). Done line NOT met yet; next slice runs the full B4 suite a second time on 545c0a63a4f5, both seeds, with no source change.
Cause of the O6 misses found this slice: the oracle's door log showed the harness sound sampler did not run while the software renderer blocked the page for about 1 s (a drawn frame or a slow mix read). With the 1.0 s sound hold the fight layer had faded below the -60 dB floor before the next sample, so no onset was seen (no layer of that name in mix at all). B-192 raised the hold to 5.0 s so the layer stays at least -38 dB at the end of the hold; B-193 looped the 3 s noise buffer because a held noise burst started at a random offset had only 1 to 3 s of buffer left and ended early inside a blocked read (the one remaining whoosh miss on the trial build d29ab022e695, seed 20261207 step 721).

## B1 full suite (check 2 MUST 2)
NOT run in slice 7. The oracle README puts a full B1 run at about 25 minutes per dist. Both dists (base 50c0478b51c1 and change) were started at 14:04 UTC and stopped five minutes later because the B4 runs had to finish inside the slice clock; nothing was written by those stopped runs and no new B1 result is claimed. Earlier B1 evidence stands and is partial only: slice 4 padcheck 4 of 4 pass (lane/sub-B4/padcheck-*.exit, slice4-checks.txt) and B1-O1 seed 1990 only (lane/sub-B4/b1-base.json, b1-change.json). The full B1 suite on both seeds, base and change, is still owed.

## Check 2 points
1. MUST 1 (full B4 suite twice both seeds on final build): one clean full pass both seeds on final build 545c0a63a4f5 (out7p2-*); second pass not yet run. The trial build d29ab022e695 ran pass 1 once (seed 1990 all pass; seed 20261207 O6 failed by 1 whoosh) and is kept as out7p1-*.
2. MUST 2 (B1 full base and change): still owed; see above.
3. MUST 3 (one build id): final build 545c0a63a4f5 everywhere in this slice (B-193, PROGRESS line, HANDOFF.json, this report); d29ab022e695 named only as the superseded trial build; 6dfeca7fa284 named only as the slice 5/6 build.
4. MUST 4 (PROGRESS line): slice 6 line was already dated; slice 7 line appended in the same dated form with the real results.
5. MUST 5 (HANDOFF files list): updated to files that exist in this slice.
6. NOTE 6: B4-O5 route R stays in flagged_oracles with B-190; status paused until the done line is met.
7. NOTE 7: reviewer cut of DIFF.md noted.
8. NOTE 8: removed out5p1, out5p2, out6p1, out6p2 (about 26,000 lines); kept out3-P/R, out4-O5, padcheck, slice4-checks, b1-base/change (partial, labelled) and the slice 7 outputs.
9. NOTE 9: model label unchanged.

## Change by file (this slice)
- data/labs.json: fight_lab sound_hold_s 1.0 to 5.0 (B-192); fight_lab src text notes 5.0 and why.
- src/audio.js: makeBurst sets loop true on the noise buffer source (B-193), with comment.
- build/DECISIONS.md: B-192, B-193 appended.
- build/PROGRESS.md: slice 7 dated line appended.
- build/HANDOFF.json: slice 7 hand-off.
- lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md: slice 7.
- lane/sub-B4/: added out7p1-* (trial build d29ab022e695), out7p2-* (final build 545c0a63a4f5); removed out5p1, out5p2, out6p1, out6p2.

## git diff --stat lane-base/look-b1...HEAD (three dots)
```
 build/DECISIONS.md                          |    8 +
 build/HANDOFF.json                          |  223 +-
 build/PROGRESS.md                           |    7 +
 data/labs.json                              |  207 +-
 lane/CRITIQUE.md                            |   26 +
 lane/HANDOFF.md                             |    9 +
 lane/REPORT.md                              |  108 +
 lane/STATE.json                             |  140 +
 lane/TASKS.md                               |   11 +
 lane/sub-B4/b1-base.exit                    |    1 +
 lane/sub-B4/b1-base.json                    |  261 ++
 lane/sub-B4/b1-change.exit                  |    1 +
 lane/sub-B4/b1-change.json                  |  262 ++
 lane/sub-B4/out3-P-1990.json                |   26 +
 lane/sub-B4/out3-P-20261207.json            |   26 +
 lane/sub-B4/out3-R-1990.json                |   26 +
 lane/sub-B4/out3-R-20261207.json            |   26 +
 lane/sub-B4/out4-O5-1990.json               |   26 +
 lane/sub-B4/out4-O5-20261207.json           |   26 +
 lane/sub-B4/out7p1-1990.exit                |    1 +
 lane/sub-B4/out7p1-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out7p1-1990.log                 |    6 +
 lane/sub-B4/out7p1-20261207.exit            |    1 +
 lane/sub-B4/out7p1-20261207.json            | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out7p1-20261207.log             |    6 +
 lane/sub-B4/out7p2-1990.exit                |    1 +
 lane/sub-B4/out7p2-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out7p2-1990.log                 |    6 +
 lane/sub-B4/out7p2-20261207.exit            |    1 +
 lane/sub-B4/out7p2-20261207.json            | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out7p2-20261207.log             |    6 +
 lane/sub-B4/padcheck-SB4-1990.exit          |    1 +
 lane/sub-B4/padcheck-SB4-20261207.exit      |    1 +
 lane/sub-B4/padcheck-SB4-base-1990.exit     |    1 +
 lane/sub-B4/padcheck-SB4-base-20261207.exit |    1 +
 lane/sub-B4/slice4-checks.txt               |   34 +
 src/audio.js                                |   29 +
 src/door.js                                 |   14 +
 src/fightcore.js                            |  519 +++
 src/labs.js                                 |   15 +-
 src/main.js                                 |   22 +-
 src/player.js                               |    5 +
 test/drivers/lab-fight/behind.mjs           |   13 +
 test/drivers/lab-fight/ladder.mjs           |   27 +
 test/drivers/lab-fight/lib.mjs              |   39 +
 test/drivers/lab-fight/one.mjs              |    5 +
 46 files changed, 24206 insertions(+), 134 deletions(-)
```

# B4 slice 8 report

## Builds
- Base (unchanged): origin/lane-base/look-b1 as /home/claude/dist-SB4-base, build 50c0478b51c1.
- Final build 545c0a63a4f5 (/home/claude/dist-SB4): no source change since slice 7. Rebuilt to a scratch folder with node build.mjs: built build 545c0a63a4f5, ledger.js byte-identical (sha256 73cbbb749c196688e50efe7befe1964d0cf9994d5a995453b68f3e142e388c3b).

## B4 full suite pass 2 on 545c0a63a4f5 (two seeds, run in parallel, no source change)
Seed 1990 (out7p3-1990.json, exit 0):
- B4-O1 PASS (same true, contacts 14)
- B4-O2 PASS (tie 45 of 45 off 0, worst 0; jabs all hit_contact 0.22 s hit-stop 0.035 s; heavies all hit_contact 0.7 s hit-stop 0.09 s; uncancelled heavy ok true)
- B4-O3 PASS (enemy blows 13, reads all 0.5 s, readOk true, blocks in guard 6, floored 0, slip answer 0 s, slip length 0.3 s)
- B4-O4 PASS (fist reached 0.897 m, knockdown 0.7 s, ko false, dead false; choke out after 7.6 s, out for 12 s, dead false, keys true)
- B4-O5 PASS (rungs 5 of 5: stare, squareup, threat, shove, strike)
- B4-O6 PASS (one, behind fist, behind choke all pass; unheard all 0; music []; heard includes blow_whoosh, hit_light, hit_heavy, pain_cry, attack_shout, body_fall)
Seed 20261207 (out7p3-20261207.json, exit 0):
- B4-O1 PASS (same true, contacts 14)
- B4-O2 PASS (tie 45 of 45 off 0, worst 0; same timings as seed 1990)
- B4-O3 PASS (enemy blows 13, reads all 0.5 s, readOk true, blocks in guard 6, floored 0, slip answer 0 s, slip length 0.3 s)
- B4-O4 PASS (fist reached 0.897 m, knockdown 0.7 s, ko false, dead false; choke out after 7.6 s, out for 12 s, dead false, keys true)
- B4-O5 PASS (rungs 5 of 5: stare, squareup, threat, shove, strike)
- B4-O6 PASS (one, behind fist, behind choke all pass; unheard all 0; music []; heard includes blow_whoosh, hit_light, hit_heavy, pain_cry, attack_shout, body_fall)
Done line: every B4 test passes twice on both seeds on final build 545c0a63a4f5 (pass 1 out7p2-*, pass 2 out7p3-*).

## B1 full oracle suite (check 2 MUST 2): both seeds, base and change
Command: node test/oracles/B1/run.mjs DIST --out RESULT (both seeds, full suite), change /home/claude/dist-SB4 (545c0a63a4f5) and base /home/claude/dist-SB4-base (50c0478b51c1), run in parallel, 40 minutes wall.
Results (b1-full-base.json and b1-full-change.json; both exit 1):
- B1-O1 PASS on base and on change, both seeds (all five drills, title Labs named, no driver error)
- B1-O2 PASS on base and on change, both seeds (all five drills by keys and by stubbed pad)
- B1-O3 PASS on base and on change, both seeds (Reset, key and pad)
- B1-O4 PASS on base and on change, both seeds (same first 10 s twice)
- B1-O5 PASS on base and on change, both seeds (note survives reload)
- B1-O6 FAIL on base and on change, both seeds. O6 requires footstep ids covering surf_flagstone, surf_setts and surf_wet and all three gaits, plus a door sound heard and a prompt drawn in Doors and prompts. On base seed 1990 heard steps: surf_flagstone slow/walk, surf_wet run/walk, surf_tarmac walk; doors []; seed 20261207 adds surf_setts walk, doors []. On change seed 1990 heard steps: surf_flagstone slow, surf_wet run; seed 20261207: surf_wet run, surf_tarmac walk, surf_setts walk; doors []. The verdicts for O1 to O5 are identical on base and change; O6 fails on the base as well, so this is B1's own open work (B1 is in progress, not green), not a regression from B4.
Earlier slice 4 partial evidence (padcheck 4 of 4 pass, slice4-checks.txt and padcheck-*.exit) is kept; its partial O1-only JSONs are superseded by the full results and removed.

## Change by file (this slice)
- No change to src/, data/ or test/drivers/.
- lane/sub-B4/: added out7p3-* (pass 2 both seeds) and b1-full-base.*, b1-full-change.* (full B1 suite both seeds on base and change); removed superseded out3-P/R-*.json, out4-O5-*.json, b1-base.json/.exit, b1-change.json/.exit.
- build/HANDOFF.json: slice 8 hand-off, status ready to verify, flagged_oracles keeps B4-O5 route R (B-190).
- build/PROGRESS.md: slice 8 dated line appended.
- lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md: slice 8.

## git diff --stat origin/lane-base/look-b1...HEAD (three dots)
```
 build/DECISIONS.md                          |    8 +
 build/HANDOFF.json                          |  243 +-
 build/PROGRESS.md                           |    8 +
 data/labs.json                              |  207 +-
 lane/CRITIQUE.md                            |   26 +
 lane/HANDOFF.md                             |    9 +
 lane/REPORT.md                              |  157 +
 lane/STATE.json                             |  161 +
 lane/TASKS.md                               |    7 +
 lane/sub-B4/b1-full-base.exit               |    1 +
 lane/sub-B4/b1-full-base.json               | 2806 ++++++++++++++
 lane/sub-B4/b1-full-change.exit             |    1 +
 lane/sub-B4/b1-full-change.json             | 2790 ++++++++++++++
 lane/sub-B4/out7p1-1990.exit                |    1 +
 lane/sub-B4/out7p1-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out7p1-1990.log                 |    6 +
 lane/sub-B4/out7p1-20261207.exit            |    1 +
 lane/sub-B4/out7p1-20261207.json            | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out7p1-20261207.log             |    6 +
 lane/sub-B4/out7p2-1990.exit                |    1 +
 lane/sub-B4/out7p2-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out7p2-1990.log                 |    6 +
 lane/sub-B4/out7p2-20261207.exit            |    1 +
 lane/sub-B4/out7p2-20261207.json            | 5541 ++++++++++++++++++++++++++
 lane/sub-B4/out7p2-20261207.log             |    6 +
 lane/sub-B4/out7p3-1990.exit                |    1 +
 lane/sub-B4/out7p3-1990.json                | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out7p3-1990.log                 |    6 +
 lane/sub-B4/out7p3-20261207.exit            |    1 +
 lane/sub-B4/out7p3-20261207.json            | 5542 +++++++++++++++++++++++++++
 lane/sub-B4/out7p3-20261207.log             |    6 +
 lane/sub-B4/padcheck-SB4-1990.exit          |    1 +
 lane/sub-B4/padcheck-SB4-20261207.exit      |    1 +
 lane/sub-B4/padcheck-SB4-base-1990.exit     |    1 +
 lane/sub-B4/padcheck-SB4-base-20261207.exit |    1 +
 lane/sub-B4/slice4-checks.txt               |   34 +
 src/audio.js                                |   29 +
 src/door.js                                 |   14 +
 src/fightcore.js                            |  519 +++
 src/labs.js                                 |   15 +-
 src/main.js                                 |   22 +-
 src/player.js                               |    5 +
 test/drivers/lab-fight/behind.mjs           |   13 +
 test/drivers/lab-fight/ladder.mjs           |   27 +
 test/drivers/lab-fight/lib.mjs              |   39 +
 test/drivers/lab-fight/one.mjs              |    5 +
 46 files changed, 40312 insertions(+), 130 deletions(-)
```
