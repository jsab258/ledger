status: done

What I did: read J08a's pre-check (origin/flash-lane/J08a:lane/PRECHECK.csv and PRECHECK.md) and the six blocks
C6, C7, B1, B2, B3 and B4 in production/lane/build-plan/STAGE-1-PROMPT.md, with their parts, data and the frozen
harness. Checked every J08a row for these six against the current tree (commit 0c2bce9af), found two more
problems, and wrote lane/FIXES.md: a counts table, then per step a numbered list of problem, still stands,
the exact replacement text or test change quoted against the words it replaces, and one line why. The C6 oracles
of 10 December already mend three of J08a's four C6 rows; the C7 picture and part-coverage gaps, the C6 scope
sentences, the B1 page and note, the B2/B3 frame pacing and the B4 wording are the mends left.

What is next: none for this slice. The advisor can take the mends into STAGE-1-PROMPT and the parts. The B2 and
B3 mends need a verifier's door amendment (a frames call) with an audit line at B2's opening; B3 reuses it. The
new C7 picture oracle and the C7 5.12.6/5.12.7 checks are for the verifier opening C7.

Files that matter: lane/FIXES.md; origin/flash-lane/J08a:lane/PRECHECK.csv and PRECHECK.md; the C6, C7, B1, B2,
B3 and B4 blocks in production/lane/build-plan/STAGE-1-PROMPT.md; test/oracles/C6/ (README.md, o1, o2, o6);
harness/door-contract.schema.json; src/door.js; src/game/step.js; src/hook.js; BLUEPRINT-05 5.12.1, 5.4.2,
5.12.6, 5.12.7; BLUEPRINT-06 6.11.1, 6.11.3; data/sounds.json; data/look.json; production/lane/build-plan/
COVERAGE-1.csv.

Checks I ran: every quoted old string read back against the file it names; the C6 oracle claims checked against
test/oracles/C6/README.md, o1-every-material-wet-row.mjs, o2-wet-albedo.mjs, o6-bright-spell-rubric.mjs and
c6lib.mjs; the door's calls checked against harness/door-contract.schema.json $defs.launchArgs, tickArgs,
tickAnswer and the door in src/door.js; the step status and coverage rows checked against build/STATE.json and
COVERAGE-1.csv (CS-13 is B4 twice, LAB-RING-TAKEDOWN is B5, TP-06.3 is C7); data counts checked in
data/sounds.json (7 surfaces, 3 gaits, 3 shoes) and data/look.json (4 materials, no wet rows); FIXES.md is
about 4,900 words, ASCII only, no em dashes. I did not run the game or any oracle; this job is a plan read, and the
build needs the ready-made start.
