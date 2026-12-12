# J15: the checked plan mends written into the plan

Made 12 December 2026 by the Flash lane (job J15, slice 1), from J13's `lane/FIXES.md` and R11's `lane/REVIEW.md`
(keep 3, change 7, drop 5). Every kept mend is J13's text as it stands. Every changed mend is R11's version; where
R11 names a fix without full text, the smallest text that does what it says is written and marked "no full text"
below. No step outside the six is touched, no test is softened, and no design word R11 says to keep is changed.

## Mends

| Step | Mend | Kept or changed | File | What changed |
|---|---|---|---|---|
| C6 | 1 | dropped | none | Nothing. O1 is the audit; the 5.12.1 hardening would conflict with the oracle. |
| C6 | 2 | dropped | none | Nothing. The door's `wet({brightSpell:true})` already opens the spell. |
| C6 | 3 | dropped | none | Nothing. O2 measures the dry albedo itself. |
| C6 | 4 | changed | production/lane/build-plan/STAGE-1-PROMPT.md | After the Reads line: 5.3.2's browser form is 5.12.5, built at C5; C6 builds no grime and brings asphalt and paving albedos to the wet reflectances O2 reads. |
| C6 | 5 | kept | STAGE-1-PROMPT.md; production/lane/build-plan/COVERAGE-1.csv | The 5.3.4 line as J13 wrote it; the 5.3.4 coverage row's note now matches it (glass wet row only; frames, glass and watcher rules are Unreal). |
| C7 | 1 | kept | STAGE-1-PROMPT.md; production/lane/blueprint/BLUEPRINT-05-looks-sound.md | The Finish clause as J13 wrote it, and 5.4.2's Standard line: a fresh reviewer's yes at the yard and ferry landing. |
| C7 | 2 | dropped | none | Nothing. The plan and coverage row already split TP-06.3. |
| C7 | 3 | changed | STAGE-1-PROMPT.md; test/oracles/C7/c7lib.mjs; test/oracles/C7/o2-night-picture.mjs | The share stays `screen().nearBlackShare` at black_level 24; the disc and 9 by 9 lamp ratio read from a 320 by 180 keyframe screenshot decoded to linear luminance, at `quay_street_from_quay` at 22:00 on both seeds with Frank in frame. The oracle states the luminance space (5.12.2 and 5.12.8 mean linear luminance). No full text: R11's wording was followed. |
| C7 | 4 | changed | STAGE-1-PROMPT.md | The benchmark clause is R11's; the resolution-log clause and the two shadow tests are kept, each naming its read: `LEDGER.benchmark`, the game's own dynamic resolution log, the keyframe screenshots. Draw calls and triangles are 8.11.1's 1,000 and 1.5 million. No full text: R11's wording was followed. |
| B1 | 1 | changed | data/sounds.json; STAGE-1-PROMPT.md | A structured `mix_id_pattern` (`step.{surface}.{gait}`) in `footsteps.rules` after checking the schema allows it; the Finish text is J13's as proposed. |
| B1 | 2 | changed | production/lane/blueprint/BLUEPRINT-06-interface.md | The Notes bullet gains the `data-door="notes"` mark, the record `{drill, build, date, feelRows, text}` and the key `ledger.notes.<drill>`; the original "browser storage and the account database, as saves are" sentence is kept verbatim; the test says browser storage only for stage 1 and names the fields compared. Checked: the frozen door's page read collects any `data-door` element, and a browser reload keeps `localStorage`. |
| B1 | 3 | changed | STAGE-1-PROMPT.md | No B9 edit. One sentence only: the menu, the notes box and the labs page are 6.11.1's part, built at B1. The publish and B9 split stay with the advisor. |
| B2 | 1 | changed | harness/door-contract.schema.json; src/door.js; src/main.js; STAGE-1-PROMPT.md; build/DECISIONS.md | The schema keeps its `oneOf` and gains `frames`, `fps` and an optional `untilSteps`; the door's frames branch calls the game's own bank (`BANK.spend` via `x.bank`) with dt = 1/fps and stops when the step counter reaches `untilSteps` (600 in the Finish), never a fixed frame count and never a copied accumulator. The verifier's amendment has an audit line in build/DECISIONS.md. |
| B3 | 1 | kept | STAGE-1-PROMPT.md | J13's Finish text kept, narrowed to the step-count stop and B2's real frame path as R11 requires. |
| B4 | 1 | dropped | none | Nothing. CS-13 and verb:grab are B4's; only the ring drill is B5's. |

## Diff summary against origin/stage-1-build

```
 build/DECISIONS.md                                 |   1 +
 data/sounds.json                                   |   1 +
 harness/door-contract.schema.json                  |  26 +++-
 lane/HANDOFF.md                                    |   9 ++
 lane/REPORT.md                                     |  51 ++++++++
 production/lane/blueprint/BLUEPRINT-05-looks-sound.md |   2 +-
 production/lane/blueprint/BLUEPRINT-06-interface.md   |   4 +-
 production/lane/build-plan/COVERAGE-1.csv          |   2 +-
 production/lane/build-plan/STAGE-1-PROMPT.md       |  11 +-
 src/door.js                                        |  28 ++++-
 src/main.js                                        |   2 +
 test/oracles/C7/c7lib.mjs                          | 133 +++++++++++++++++++++
 test/oracles/C7/o2-night-picture.mjs               |  54 +++++++++
 13 files changed, 311 insertions(+), 13 deletions(-)
```

## Checks run

- `node --check` on `src/door.js`, `src/main.js`, `test/oracles/C7/c7lib.mjs` and `test/oracles/C7/o2-night-picture.mjs`: clean.
- `harness/door-contract.schema.json` and `data/sounds.json` parse as JSON; the tick schema accepts `{steps}`, `{frames, fps}` and `{frames, fps, untilSteps}`, and rejects both `steps` and `frames` or an answer with both (Draft 2020-12 validator).
- `harness/data_validator.py` reports no failure for `sounds.json`; its other failures (2,699 in 289 files) were on the head before this job.
- Not run: the game, the oracles and the pictures, since this job writes plans, tests and data and needs no build. The C7 oracle's thresholds and the B2 door path are owed to the first C7 and B2 checks.
