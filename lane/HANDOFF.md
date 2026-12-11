status: done

What this slice did: read the C5 comparison branches, both blind judges' reports and their sealed key, the Saltline code and look notes, blueprint 05 (5.4.1, 5.4.3, 5.10, 5.12.1 to 5.12.9), and the C5, C6 and C7 step blocks and oracles. It extracted six comparison frames from `origin/c5cmp-flash-build` to look at the faults directly, then wrote the study and the recipe. No game code, data or build was changed; nothing was pushed.

Files that matter:
- `lane/LOOK-STUDY.md`: what Fable's C5 does that Flash's does not, technique by technique with files, functions and numbers; every judge fault traced to Flash's code; what Opus did between them; what Saltline does that none of the three did.
- `lane/LOOK-RECIPE-DRAFT.md`: the builder's recipe for any look step, 18 techniques ordered by picture for cost, each with the place, data field, numbers, source, oracle or frame and the steps it serves; then 14 mistakes from Flash's C5 and the grey-day bar.

Checks run: no em dashes or en dashes in either file (grep count 0); both files 32 KB and 35 KB, under the 1 MB limit; `git status` clean after the commit `164207835`; no pictures or build output committed. The claims were checked against the branch code, the data files and the oracle READMEs. One caveat is recorded: judge 1 found Fable's 2026 seed door frame at a different camera, so that pair is not like for like.

What is next: a fresh reviewer on the recipe against the C5, C6 and C7 briefs and the Saltline notes, then a second slice to act on its notes. The first finding to carry into the C6 and C7 briefs is that Flash passed every machine oracle of C5 and still ranked last with the judges; the recipe's finish pass, grime, tiling fixes, eye meter and room-lamp share are the visible gap. The evidence frames are on `origin/c5cmp-flash-build` under `build/diag/c5cmp/flash/` and `build/diag/c5cmp/fable/`; none was copied into lane/.
