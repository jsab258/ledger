# Landing the 43 general rules (22 Dec 2026)

Branch pc2/generalise-land, made from stage-1-build of 22 Dec 19:44. Nothing is landed. Full lists beside this file, in generalise-landing-2026-12/: WORK-ITEMS.csv (all 43 rules, file and line), CONFLICTS.md (every conflict, both texts), RULINGS-his-later-words.patch.

## What is ready

- The design text of all 43 rules sits on today's build, with his four answers of 18 Dec 10:19 written in. One differs from the report of 18 Dec: the police station gains a back door and a records room in the stage 2 police work, so it can be got into at night.
- 26 rules can land as they are: nothing built contradicts them. 24 never did; for two (the War stops SC16, customs officer Fenwick SC40) the data was mended here.
- 17 rules need code later. The design can still land first: the code then holds the old rule until its step.

## Conflicts

Git found none. Seven of meaning in the design were settled by his newest word. RULINGS.md on the build is behind him in ten places: three lines stand on lane-2026-11 already, seven are missing there too (the camera's 79 degrees, a brighter day, bright spells, slower cars, police offers, testing, sprint and fight controls).

The RULINGS change is a patch, not a commit: the repository's own guard refuses it. The file has 5,306 words against his cap of 4,900 and would have 5,650. It must land with the design: the build prompt ranks RULINGS above the blueprint, so the old window line would win.

## What must change in the built game

| Rule | Step it fits | Size | Green step reopened |
|---|---|---|---|
| SC10 neighbours report, SC04 owner's silence, SC17 day world | a new small step before C12 | L | A2 |
| SC01 any officer weighs an offer, SC05 a stage for each suspect | C13, talk part C3 | L | no, but a save converter |
| SC08 where a beaten man wakes, SC13 who robs him | C25, C27 | M | no |
| SC06 Ellis moves on records | C27, C32 | S | no |
| SC07 rungs open no doors | C1, C8, C33, stage 2 | M | no |
| SC26 keys, SC25 doctor's report | C33, C16 | S | no |
| SC36 the paper's reporters | C2 | M | no |
| SC03 one haggle, SC20 truces, SC21 rivals' pressure, SC35 the road ended | stage 2 | L | no |
| SC19 armed men | stage 3 | S | no |

S is under an hour, M one session, L more; first guesses.

Only A2 reopens, by its test O3, which holds the town's code, cast and golden rows byte for byte. The change starts in the C# reference, then the port, the rows and the compiled town; the test is then amended by a verifier, never by the builder. It must come before C12, whose finish line says "the goldens unchanged".

Done here in data: robbery possible from the start (rung 1, was 2; his ruling of 25 Nov), the bought constable's one look-away, police and Fenwick wording, 51 key-cutter lines. The first is the only change a player can meet.

## Tests

- A3 (the data): O1, O2, O4 pass. O3 fails, exactly as on the build without this branch (7 reworded menu texts).
- A2: O1, O2, O3 pass.
- A6 (saving), seed 1990: O1, O3, O4, O5 pass; O2 not run (about 45 minutes).
- Neighbour check: 61 of 86 report, 71%.
- Plan checks (coverage, order, reuse): 0 failures.
- Shared commit hook: passed on every commit.
- Build's commit guard over the whole branch: REFUSED for one file, BLUEPRINT-02-town.md, 670 KB against 500. It was 654 KB on the build already.
- Document caps: four files fail, the same four as on the build; this branch touches none of them.

## Order to land

1. His answer to the question below.
2. In a gap between steps: merge the branch and apply the RULINGS patch in one landing; the seven new lines also on lane-2026-11.
3. Put each WORK-ITEMS row into its step's we_already_have note in STATE.json, as C2b to C4 have since tonight.
4. Add the town step before C12, or change C12's finish line.
5. Rank G33 to G36 in RANKING.md.

A trial merge with C2b's branch is clean.

## What could break

- The two-hourly reviewer reads new design against old code and may report the 17 as faults: give it WORK-ITEMS.csv as known.
- A step branch opened before the landing must take the build in before its check, or its guard sees the 670 KB file.
- RULINGS.md also fails the check that every ruling names its enforcer (89 faults on the build today), so the shared hook refuses it even under the cap.
- From C13, saves gain fields: A6's old saves need a converter.

## For Jafar

RULINGS.md is over the length you set, and only you can change that.

- A (recommended): raise the cap to 5,800 words until the reassessment, then cut it once.
- B: keep 4,900; the advisor cuts about 750 words first and shows you what goes. The landing waits.
- C: a second file for rulings after 8 December, read together with the first.
