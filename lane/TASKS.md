# J26 tasks

1. Build stage-1 baseline into scratch, capture the office counter picture (before). DONE: dist-before build 8830b4f22def; lane/frames/office-counter-before.jpg and office-radio-close-before.jpg.
2. Replace the pip-face radio in src/render/maptown.js with a 1990 taxi base radio model and models for radio_off and the domestic wireless sets. DONE: radioSet in src/render/maptown.js; faceTex('radio') removed.
3. Add test/builder/j26_radio_not_dice.mjs; show it failing on stage-1-build and passing on this branch. DONE: before pass=false, pips blobs=4 on "things radio", parts=1; after pass=true, all checks true, parts=38.
4. Rebuild, rerun the A4a oracles, capture the office counter pictures (after) into lane/frames/. DONE: after build 97bc6cd3fb2c; frames copied; A4a-O1, O2, O4 pass, O3 machine screens pass but judge owed (no A4A_VERDICTS, as README says).
5. Write lane/REPORT.md and lane/HANDOFF.md, commit all. DONE: committed.
