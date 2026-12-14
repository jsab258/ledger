status: done

What I did: J16 slice 1 guarded the F5 page keys. `ownsPageKeys` in src/ui.js is true for text boxes (every type
but checkbox, radio, button, submit, reset and image), text areas, selects and editable content; src/main.js and
src/player.js now return before preventDefault and uiKey when the target or active element owns Home, End, PageUp
or PageDown, and the panel block in ui.js does the same. Checkboxes, radios and buttons still work the panel. I
added test/oracles/J16 with two oracles: the title path (Settings slider and PageUp after End) and the in-play
modal path (the talk's own-words box and the pause menu's Settings). J14-O5 steps off an editable control with
one ArrowDown after PageDown, because PageDown now lands on the sensitivity slider, which keeps its own End.
The title menu hit target is measured against the house floor: 41.2 px tall at 720 and 800, 2.8 px under the
44 px floor, and 51.2 px at 900 and 1080; width 250 px and gaps 4 px at the short windows. That is reported, not
changed, because meeting 44 px at 720 would make the title scroll and J14-O1 requires it not to.

What is next: nothing for J16; the brief's done line is met and the branch can go to the verifier. C5-O6 and
C5-O8 stay red in any container without the two judge records (C5_VERDICTS and C5_AX11_VERDICTS), as J14 found;
their machine numbers are gathered.

Files that matter: lane/REPORT.md (the change, tests, before and after, the target measurement, all checks);
src/ui.js, src/main.js, src/player.js (the guard); test/oracles/J16/lib.mjs, run.mjs, o1-title-page-keys.mjs,
o2-play-page-keys.mjs, measure-target.mjs, README.md (new); test/oracles/J14/o5-page-keys.mjs (the one step off
an editable control).

Checks I ran and their results: before build 8a52457a764c, after 5ab96a0545ce, both built with `node build.mjs
--out SCRATCH --ready-start /home/claude/ready-start`, exit 0. J16 on before FAIL O1 and O2; on after PASS O1 and
O2 (title slider End: focus stayed on the slider, value 1.40; talk box Home: caret 13 to 0 with the text
unchanged). J14 on after PASS O1, O2, O3, O5. A1 on after with LEDGER_NODE_MODULES=/home/claude/ready-start/
node_modules: 11 of 11 PASS, O5 lint "0 in 122 simulation files". C5 on after: 6 of 8 PASS (O1, O2, O3, O4, O5,
O7); O6 and O8 FAIL only on judge owed, the same two as J14.
