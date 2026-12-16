# B4 slice 1 tasks

1. [done] Read the brief, B4 tests (README, run.mjs, b4lib.mjs), B1 lab code, fight.js, audio and door.
2. [done] Wire the door's mouse presses (MouseLeft, MouseMiddle, MouseRight) and the verb book's fight bindings in player.js (jab tap, heavy held/middle, guard right mouse held, slip Space with a direction, grab F).
3. [done] Fight core in src/fightcore.js: input record and hit timings (jab 0.22 s, heavy 0.70 s), hit-stop, uncancellable heavy, guard/block, slip, telegraphs 0.5 s, grab and choke from behind, enemy temper after first blow, ladder deeds.
4. [done] Name the fight sounds from data/sounds.json group fight rows and play them through audio.js rowSound with ledgerSound (whoosh, impact, pain, shout, block row hit_light, slip blow_whoosh, fall body_fall), no music; hold 1.0 s tail 0.12 (B-188).
5. [done] Fight ring lab in data/labs.json, src/labs.js, src/main.js: scenes one, behind, ladder on The Quay carriageway (90,0 04:00 north), pax0, nobody else within 4 m; reset restores start.
6. [done] Drivers test/drivers/lab-fight/one.mjs, behind.mjs (CHOKE), ladder.mjs (default), by keys steering on the screen.
7. [done] Build with node build.mjs --out /home/claude/dist-SB4 (build b6e81eae34f1).
8. [part] Oracle runs: seed 1990 build 1d36ddfa465f O1, O2, O3, O5 pass; O4 pass earlier on 6c0de7eef32b; O6 failed seed 1990 (one scene missed impact 2, pain 3, fall 1; choke run no event in fineT) and is patched in b6e81eae34f1, not rerun. Seed 20261207, second runs, routes P/R owed to slice 2.
9. [done] build/HANDOFF.json (valid, status paused), lane/REPORT.md, lane/HANDOFF.md written and committed.
10. [part] data validator 0 failures; determinism lint not runnable in sparse copy (acorn missing); B1 lab oracle not rerun (walkingLabHTML filtered to LAB-WALK, menu item added).
