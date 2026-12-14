# J16 tasks

1. Read brief, BASE-HANDOFF, R14 review and the key-handling code; write this list. (done)
2. Find the house hit-target floor and how A1/C5 run; note paths. (done: a11y-pc.json AX-028, 44 px at 1080p;
   `test/oracles/A1/run.mjs DIST --ready-start DIR`, `test/oracles/C5/run.mjs DIST`)
3. Build the before dist from HEAD (mended J14, unguarded F5 keys). (done: 8a52457a764c)
4. Guard the page keys in src/ui.js, src/main.js and src/player.js for text boxes, text areas, sliders, selects and
   editable content. (done)
5. Write J16 tests: title path (main.js) and in-play modal path (player.js); text caret unchanged, slider value
   unchanged, PageUp after End moves focus. (done: test/oracles/J16 O1 and O2)
6. Build the after dist and run J16 tests on before (fail) and after (pass); run J14 suite too. (done: after
   5ab96a0545ce, J16 O1 and O2 FAIL before, PASS after; J14 O1, O2, O3, O5 PASS after)
7. Measure the title button hit-target size at 1280x720 against the house floor and record the number. (done:
   41.2 px at 720 and 800 against 44 px, 51.2 px at 900; lane/REPORT.md)
8. Run A1 and C5 oracles on the after build as J14 ran them. (done: A1 11 of 11 PASS; C5 6 of 8 PASS, O6 and O8
   judge owed only, as J14 found)
9. Write lane/REPORT.md and lane/HANDOFF.md; commit. (done)
