1. NOTE. `production/lane/blueprint/BLUEPRINT-01-hands.md`, FIT-P18 Standard. The Test still reads "B (bot), 200 fights as written", while the How it works and Standard text the worker rewrote in the same part quotes 2,000 fights a scenario. B5 and 6.11.4 use 2,000 runs. Fix: change "200 fights" to "2,000 fights".

2. NOTE. `production/lane/blueprint/combat/COMBAT-SYSTEM.md`, CS-46 Test. It now says 2,000 shots "in each of CS-23's cases", which is six rows. 6.11.6 and B8 Finish limit the check to four listed cases. Fix: change CS-46 to "in each of B8's four listed cases (6.11.6)".

3. NOTE. `production/lane/blueprint/BLUEPRINT-06-interface.md`, 6.11.6 "Gunfight pass" paragraph. It still says "a gap of more than 5 points from the part's figure is a finding, as 6.11.1 sets". It leaves out the 10-point allowance 6.11.1 now states. Fix: add "or 6.11.1's stated allowance where the simulator's bot had none".

4. NOTE. `production/lane/build-plan/BUILD-METHOD.md`, step table, B8b row. It still checks "CS-37's car-door share run at 2,000 shots, not 200". The B8b Finish now tests CS-37 at its Standard's counts against data/cover.json. Fix: reword the row to match the Finish.

5. NOTE. `production/lane/build-plan/COVERAGE-1.csv`, row `GF-SHOT-BANDS`. Its note says "three band keys", but CS-45's hand-over now names six tune:gun.sound.* keys. Fix: change the note to the six keys.

6. NOTE (carried from check 1, note 2; the worker could not fix it under the brief's step bar). `STAGE-1-PROMPT.md`, B1 and B3. Neither carries the grime and wet-row check clause, and B9 is a read-only sweep with no fixes. The advisor adds the clause to B1 and B3 when taking the work in.

Check 1, MUST 1: now fixed. 6.11.6 reads 64.1% hit, 54.1% drop the weapon, 35.8% body, matching results.json and CS-23. Notes 3, 4, 5 and 7 of check 1 are also fixed.

VERDICT: PASS. No MUST remains, and the build can take the work in once the advisor adds the B1 and B3 clause (note 6).

(Reviewed by claude-sonnet-5-5 through the Claude API.)
