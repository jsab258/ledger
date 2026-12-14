# J29 report: checked plan mends for C25 to D3 written in

Advisor answers of 14 Dec 2026 applied: every question takes FIXES.md's recommended option; where two options were named without one marked, the first was taken.

| Step | FIXES.md item | Answer used | File | What changed |
|---|---|---|---|---|
| C25 | §1 mend: stale simulator figures in 1.3.9 and CS-15 | Mend taken word for word | production/lane/blueprint/BLUEPRINT-01-hands.md; production/lane/blueprint/combat/COMBAT-SYSTEM.md | 1.3.9 Standard and CS-15 Test now cite results.json revision 1, seed 1990, 2,000 fights a scenario: lost 3.6% careful one-on-ones, 41.9% 2 v 1. |
| C27 | §1 mend: 1.6.2 Standard says search times to be set | Mend taken word for word | production/lane/blueprint/BLUEPRINT-01-hands.md | 1.6.2 Standard now states the search times and noises (verbs.json search; CS-33) and the dark-room twice rule. |
| C27, C34 | §2 question: Reads names data/tools/ | Recommended: replace the Reads line | production/lane/build-plan/STAGE-1-PROMPT.md | C27 and C34 Reads now end "data/role-kits.json (owed by the people pass)." (same token both places). Smallest text, marked. |
| C28 | §1 mend: Finish names FIT-G9's stretch band | Mend taken word for word; last check NOTE: it only removes the pointer to FIT-G9 (C1 already names the frame band) | production/lane/build-plan/STAGE-1-PROMPT.md | C28 Finish now counts one screen() frame at z_parade_quay_street against that hour band's frame_min and frame_max, half of it in rain. |
| C29 | §1 question: banger reach owed | Recommended: add tune.json row sound.reach.banger at 180 m | production/lane/blueprint/data/tune.json | New row sound.reach.banger at 180 m (basis game, status working), sourced to the advisor answer and CS-45 revolver middle-band day figure. Smallest text, marked. data/tune.json is outside the allowed paths and was not changed. |
| C30 | §1 question: Builds names D32 | Recommended: drop D32 from C30 Builds | production/lane/build-plan/STAGE-1-PROMPT.md; production/lane/build-plan/COVERAGE-1.csv | D32 removed from C30 Builds and from the binding decisions line (line 81); D32's COVERAGE row removed (no stage 1 home). |
| D1 | §1 mend: Finish omits skip and wait exception | Mend taken word for word | production/lane/build-plan/STAGE-1-PROMPT.md | D1 Finish now reads "never five real minutes with nothing new outside a skip or a wait the player chose (FINISH-1.md item 2, S41)." |
| D2 | §1 question: every 7.1 bar ambiguous | Recommended: FINISH-1.md item 4's seven bars as pass list, other three as reported figures, control 1.5 real minutes of New game | production/lane/build-plan/STAGE-1-PROMPT.md | D2 Finish takes the seven-bar wording word for word, then adds "the other three 7.1 bars are logged as reported figures". That appended clause is the smallest text for that part of the answer, marked. |
| D2 | §2 question: start hour not stated | Recommended: state the waking hour in the story data and quote it in CLK-01; last check NOTE: searched data/tune.json, the start save and S01's data | production/lane/blueprint/BLUEPRINT-07-shape.md | CLK-01 now quotes S01's card: waking hour is Monday, ten past nine in the morning (SPINE-CARDS.md S01 Arrival, scene 01); the gap remark is removed. Smallest text, marked. |

Steps with no mend or question: C26, C31, C32, C33, C34's own check and D3. C34 changed only its Reads token from C27 §2.
Small share and hours check: no mend moves a share or hours, so BUILD-METHOD.md's step table and build/STATE.json were not changed; shares still sum to 100.0 and STATE.json shares_sum is 100.0.
Last check NOTE 1 (C28 only removes the pointer to FIT-G9) is noted in the C28 row; NOTE 2 (where the start hour was searched) is noted in the D2 §2 row.

## Checks

- Every quoted old string replaced was found exactly once: 11 successful exact replacements (two in BLUEPRINT-01-hands.md, one in COMBAT-SYSTEM.md, seven in STAGE-1-PROMPT.md, one in BLUEPRINT-07-shape.md), plus the one exact D32 COVERAGE row removed and one tune row inserted.
- Replacement wording matches FIXES.md word for word where FIXES.md gives text (verified by normalised string compare for C25 both parts, C27 §1, C28, D1, D2 §1).
- production/lane/blueprint/data/tune.json parses as JSON; numbers rows increased by one; sound.reach.banger is present with value 180.
- Step table shares sum to 100.0 over 61 steps; build/STATE.json untouched (`git diff build/STATE.json` empty).
- `python tools/lane/build/cover_check.py`: COVER CHECK: 647 lines, 61 steps, shares 100.0, 0 failures (exit 0).
- `python tools/lane/build/order_check.py`: ORDER CHECK: 647 lines over 61 steps, 0 failures (exit 0).
- `git diff --check`: clean.

## git diff --stat origin/stage-1-build...HEAD

Code changes commit ed61c560d:

```
 production/lane/blueprint/BLUEPRINT-01-hands.md   |  4 ++--
 production/lane/blueprint/BLUEPRINT-07-shape.md   |  2 +-
 production/lane/blueprint/combat/COMBAT-SYSTEM.md |  2 +-
 production/lane/blueprint/data/tune.json          | 11 +++++++++++
 production/lane/build-plan/COVERAGE-1.csv         |  1 -
 production/lane/build-plan/STAGE-1-PROMPT.md      | 14 +++++++-------
 6 files changed, 22 insertions(+), 12 deletions(-)
```

The lane files (lane/TASKS.md, lane/REPORT.md, lane/HANDOFF.md) are committed after this report.
