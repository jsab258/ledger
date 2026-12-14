# J31 report

Job: reuse sweep for C1 C1b C2 C2b C2c C3 C4 C7b C8 C8b. Slice 1 of at most 2.

- Steps swept: 10 (C1, C1b, C2, C2b, C2c, C3, C4, C7b, C8, C8b).
- Steps with findings: 10 of 10 (all have at least one sure or likely finding; all also have worth-a-look findings).
- Steps with nothing found: none.
- Entries written: 20, all ids unique and none already in EARLIER-WORK.json, covering every step.
- Files written: production/lane/build-plan/reuse-sweeps/J31-sweep.md and production/lane/build-plan/reuse-sweeps/J31-entries.json.
- Checks run: every entry path checked with `git cat-file -e HEAD:<path>` (all exist; 19 of 20 also on disk, router-examples.json is outside the sparse checkout but in HEAD); json parses; ids unique; stepped serves lists are within the ten steps; no em dash in the sweep; file sizes under 1 MB.
- State: done; no second slice needed.
