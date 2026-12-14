1. NOTE: `J31-sweep.md`, finding C8-1, last "Holds" sentence: "the older 80p plus 1.10 a mile constants" has no pound sign. Fix: write "£1.10 a mile" (or "110p"), so it matches the 80p beside it.

2. NOTE: `HANDOFF.md` says C4-2's extend-the-existing-Ledger instruction was "strengthened", while `lane/REPORT.md` and `TASKS.md` say "kept". The diff shows the line is present and clear, so this is only a wording mismatch. Fix: say "kept" everywhere.

Earlier-round MUST points, each checked against the diff:
- **MUST 1, worth-a-look count:** fixed. The sweep has five worth-a-look findings (C1-3, C1b-4, C2b-3, C4-3, C7b-4), in C1, C1b, C2b, C4 and C7b. Both files now say "5 steps".
- **MUST 2, path-check sentence:** fixed. The sweep now says exactly what was checked: paths named as earlier work and every path in the entries file, with quoted Reads lines left as the blocks write them. Only the worker's own `git cat-file -e` run backs this, so the diff cannot confirm it.
- **Earlier NOTES 3 and 4:** both acted on. C8-2 is promoted to likely and has its own entry, C8-FARES-CODE. LEDGER-GAME-CODE now serves C4 only.

The other counts match the sweep text: 6 sure, 16 likely, 5 worth a look, 21 entries with unique ids, and every sure or likely finding has an entry. Every step is in the `swept` map. No step block in `STAGE-1-PROMPT.md` is changed, so the reuse check does not apply. I found no project-rule breaches in the text.

VERDICT: PASS (no MUST finding), the build can take the sweep and its entries into EARLIER-WORK.json.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
