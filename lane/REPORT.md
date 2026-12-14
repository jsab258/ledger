# J32 report

Status: done. Reuse sweep for C9 to C20 written.

- Sweep: production/lane/build-plan/reuse-sweeps/J32-sweep.md (five-line summary, one section per step C9 to C20, then Nothing found and limits).
- Entries: production/lane/build-plan/reuse-sweeps/J32-entries.json, 41 entries, 12 swept steps (C9 to C20), every path exists in HEAD.
- Steps with findings: 12 of 12 (C9, C10, C11, C12, C13, C14, C15, C16, C17, C18, C19, C20). No step had nothing found.
- Top misses: the one-shot story drivers S02 to S06 at tools/lane/prototype/project/test/stories/ and the story definitions in ONE-SHOT-PROMPT.md and NEW-STORIES.md; economy pass 4b changing the wash limit from 40% and 80% to 10% and 25% (C20 block quotes the old figures); the real town's Arrangement, Waiting, PoliceFile and Custody rules with golden rows; live game systems outfit, carry, book, count, crime, law and crew; the real gossip rules and one-sim measurements.
- Checks run: JSON parses; ids unique and not in EARLIER-WORK; every step in serves is a plan block; all 41 entries' where paths pass git cat-file -e HEAD; all 129 repository paths quoted in the sweep pass git cat-file -e HEAD; no em dashes in either file.
- Not checked: published pages; the oneshot-* branches (gone from origin); large data files read by structure and samples.
