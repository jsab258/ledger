# J31 report

Job: reuse sweep for C1 C1b C2 C2b C2c C3 C4 C7b C8 C8b. Slice 2 of at most 2 (fix round 1).

- Steps swept: 10 (C1, C1b, C2, C2b, C2c, C3, C4, C7b, C8, C8b).
- Steps with findings: 10 of 10 (all have at least one sure or likely finding; worth a look in 5 steps: C1, C1b, C2b, C4, C7b).
- Findings by strength: 6 sure, 16 likely, 5 worth a look.
- Steps with nothing found: none.
- Entries written: 21, all ids unique and none already in EARLIER-WORK.json, covering every step.
- Files written: production/lane/build-plan/reuse-sweeps/J31-sweep.md and production/lane/build-plan/reuse-sweeps/J31-entries.json.
- Fix round 1: corrected the worth-a-look count (5 steps, not 10); fixed the shorthand path for pieces/money.js; checked every repository path named as earlier work in the sweep and every path in the entries file with `git cat-file -e HEAD:<path>` (all exist; 70 of 71 files on disk, router-examples.json is outside the sparse checkout but in HEAD; quoted Reads lines keep the blocks' own short forms); promoted C8-2 to likely with a new entry C8-FARES-CODE and set LEDGER-GAME-CODE serves to C4; kept the extend-existing-Ledger instruction in C4-2; json parses; ids unique; serves lists within the ten steps; no em dash; file sizes under 1 MB.
- State: done; no further slice needed.
