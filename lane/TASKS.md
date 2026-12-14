# J16 tasks

1. Read brief, BASE-HANDOFF, R14 review and the key-handling code; write this list. (done)
2. Find the house hit-target floor and how A1/C5 run; note paths.
3. Build the before dist from HEAD (mended J14, unguarded F5 keys).
4. Guard the page keys in src/ui.js, src/main.js and src/player.js for text boxes, text areas, sliders, selects and editable content.
5. Write J16 tests: title path (main.js) and in-play modal path (player.js); text caret unchanged, slider value unchanged, PageUp after End moves focus.
6. Build the after dist and run J16 tests on before (fail) and after (pass); run J14 suite too.
7. Measure the title button hit-target size at 1280x720 against the house floor and record the number.
8. Run A1 and C5 oracles on the after build as J14 ran them.
9. Write lane/REPORT.md and lane/HANDOFF.md; commit.
