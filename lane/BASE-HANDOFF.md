status: done

What I did: read J13's `lane/FIXES.md` and R11's `lane/REVIEW.md` whole and wrote the checked result into this copy. Kept 3 mends (C6-5, C7-1, B3-1), wrote R11's version of the 7 changed ones (C6-4, C7-3, C7-4, B1-1, B1-2, B1-3, B2-1) and changed nothing for the 5 dropped ones (C6-1, C6-2, C6-3, C7-2, B4-1). Files: `STAGE-1-PROMPT.md` (C6, C7, B1, B2, B3), `BLUEPRINT-05-looks-sound.md` (5.4.2 readable line), `BLUEPRINT-06-interface.md` (6.11.1 notes record, key, data-door mark and browser-storage test), `data/sounds.json` (`mix_id_pattern`), `harness/door-contract.schema.json` and `src/door.js` with `src/main.js` (B2 frames call on the game's own bank, stopping at 600 steps), a verifier's audit line in `build/DECISIONS.md`, the matching 5.3.4 coverage note, and the new `test/oracles/C7/c7lib.mjs` and `o2-night-picture.mjs`.

What is next: none for slice 1; the brief's done line is met. The advisor can take the six blocks into the build in one step. The C7 oracle's thresholds, the B2 door path and the new B1 note fields are owed to the first C7, B2 and B1 checks; none was run here.

Files that matter: the plan at `production/lane/build-plan/STAGE-1-PROMPT.md`, the two blueprints, the schema and door, the C7 oracle pair, and `lane/REPORT.md` with the mend table and diff summary.

Checks: `node --check` clean on `src/door.js`, `src/main.js`, both C7 files; the door schema and `sounds.json` parse; the Draft 2020-12 validator accepts the steps, frames and frames+untilSteps calls and rejects both keys; `data_validator.py` reports no `sounds.json` failure (its other 2,699 failures were on the head before this job). Not run: the game, the oracles, the pictures.
