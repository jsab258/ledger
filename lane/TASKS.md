# B4 slice 1 tasks

1. Read the brief, B4 tests (README, run.mjs, b4lib.mjs), B1 lab code, fight.js, audio and door (done).
2. Wire the door's mouse presses (MouseLeft, MouseMiddle, MouseRight) and the verb book's fight bindings in player.js (jab tap, heavy held/middle, guard right mouse held, slip Space with a direction, grab F).
3. Add the fight core under the game's own rules: input record and hit timings (jab 0.22 s, heavy 0.70 s), hit-stop, uncancellable heavy, guard and block, slip, telegraphs 0.5/0.75 s, grabs and choke from behind, enemy temper after first blow, ladder deeds.
4. Name the fight sounds from data/sounds.json group fight rows and play them through audio.js with source.ledgerSound (whoosh, impact, pain, shout, block rows, slip, fall), no music.
5. Add the Fight ring lab to data/labs.json and src/labs.js/main.js: scenes one, behind, ladder; place Frank and the man on open ground, nobody else in 4 m, calm until struck; Reset and pause work.
6. Write the three drivers: test/drivers/lab-fight/one.mjs, behind.mjs (CHOKE), ladder.mjs (default), by keys only steering on the screen.
7. Build with node build.mjs --out /home/claude/dist-SB4 and fix build errors.
8. Run B4 oracles part by part (--only O4, O5, O1..) on seed 1990, then both seeds, twice; fix until green.
9. Write build/HANDOFF.json and lane/REPORT.md with results and diff stat; commit.
10. Run earlier tests touched (B1 labs, A1 smoke) to confirm no regression.
