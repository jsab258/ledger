# Landing the 43 general rules (22 Dec 2026)

Branch pc2/generalise-land, with stage-1-build of 22 Dec 23:11 (C2b green) in it. Landed by the steps below while the hourly build stands paused. Beside this file, in generalise-landing-2026-12/: WORK-ITEMS.csv, STEP-NOTES.json, CONFLICTS.md, RULINGS-CONDENSED.csv.

## What is ready

- The design text of all 43 rules, with his four answers of 18 Dec 10:19. One differs from the first report: the police station gains a back door and a records room in stage 2.
- 26 rules clash with nothing built (two mended here in data). 17 need code later; the design can land first.
- RULINGS.md: 4,899 words (cap 4,900), his words of 2 to 22 December in it.
- STAGE-1-PROMPT: the brighter day, the 79-degree lens, and his rule of 17 December (no dots or dashes between words, no stock AI words, checked on the screen as drawn) for every step.
- BLUEPRINT-02 in two files: BLUEPRINT-02-town.md (2.1 to 2.6, 318 KB) and BLUEPRINT-02b-town.md (2.7 to 2.19, 353 KB). Together they rebuild the old file exactly; all 1,453 parts read the same.

## RULINGS.md

Of 88 old lines: 34 kept, 2 kept with a later word added, 31 shortened (finished history, doubles with canon), 2 merged, 11 replaced (10 in part), 8 moved word for word to RULINGS-ENFORCED.md. The move is the file's own rule (his pick, 24 Nov); that file's cap, set by sessions, goes from 1,390 to 1,780 words.

A fresh checker compared every line with its source (22 Dec): 101 of 121 right, 20 mends. All 20 were checked again and are in: among them DS Ellis's price stands, the plan's own API credit may be used, one car speed, decisions 60 to 63, the brighter day measured from 29 October's level.

Doubtful, kept: CHARTER and PLAN as the only lists; his picks waiting for Monday; the flat voices' experiment; the townspeople measure; three router changes.

The enforcer check: 89 faults to 0. Still weak: 47 of 104 lines name only the Monday audit, whose last file is 7 December.

## What must change in the built game

| Rule | Step | Size | Reopens |
|---|---|---|---|
| SC10 neighbours, SC04 owner's silence, SC17 day world | a job of its own, before C12 | L | A2 |
| SC01 officers' offers, SC05 a stage for each suspect | C13, talk C3 | L | no; a save converter |
| SC08, SC13 beaten and robbed | C25, C27 | M | no |
| SC06 Ellis on records | C27, C32 | S | no |
| SC07 rungs open no doors | C1, C8, C33, stage 2 | M | no |
| SC26 keys, SC25 doctor | C33, C16 | S | no |
| SC36 headlines | C2 | M | no |
| SC03, SC20, SC21, SC35 | stage 2 | L | no |
| SC19 armed men | stage 3 | S | no |

S under an hour, M one session, L more; first guesses. Only A2 reopens, by its test O3.

## Tests

- Build's commit guard over the whole branch: clean. Shared hook: passed on every commit.
- A3: O1, O2, O4 pass; O3 fails as on the build without this branch (7 reworded menu texts).
- A2: O1, O2, O3 pass. A6, seed 1990: O1, O3, O4, O5 pass; O2 (all ten starts) not run. Both on the branch with C2b's green in it.
- Coverage, order, reuse, dead rules, data checks: 0 failures, the same as on the build. The built game differs from the build's in data texts and two values only; src/ is untouched.
- Document caps: CATALOGUE.md and RECIPE.md are over, as on the build.

## Landing, step by step

1. Wait until the lease has been stopped six minutes, best after C2b's third check. Claim it: tools/lane/build/lease.py claim RUN advisor -.
2. On stage-1-build's head: merge origin/pc2/generalise-land (no conflict today, nor with C2b's branch).
3. build/STATE.json: put each text of STEP-NOTES.json "notes" into that step's we_already_have; C3 has one, append.
4. The town's rule (STEP-NOTES.json "new_step") is not a step of the hourly build: it writes ue-probe, ledger/Assets and harness, closed to its builders. A job on its own branch, landed before C12; C12's note says so.
5. build/DECISIONS.md: one line naming this file; build/briefs/review.md: one sentence pointing at WORK-ITEMS.csv.
6. Run commit_guard.sh origin/stage-1-build HEAD, cover_check, order_check, reuse_check --all, rulings_check, A3. Expect the results above.
7. push.sh RUN stage-1-build; lease.py stop RUN.
8. On lane-2026-11 copy RULINGS.md and RULINGS-ENFORCED.md over (the second is missing there).
9. G33 to G36 are ranked in RANKING.md (done on this branch).

## What could break

- The two-hourly reviewer may report the 17, and three newer rulings the build does not follow yet (slower cars, sprint while held, a brighter day), as faults. The notes in STATE.json tell it.
- A step branch opened before the landing takes the build in before its check.
- Dated work records still name BLUEPRINT-02-town.md for parts now in the second file; its second line says where they are.
- A robbery is offered from the start: the one change a player can meet.
