# Notes: where the work stands

Started 10:02 Swiss time on 23 December 2026, to run to about 20:05. Branch evening-1, from stage-1-build. Only this folder is touched.

## Where things are

- `rules/` the rules. `data/numbers.json` every number. `data/words/` every line. `data/street.json` the stand-in street.
- `door/` the one list between rules and picture.
- `play.html` the page to play it on. Built by `node check/build.mjs` from `play/` and everything above.
- `check/` the programs that try to break it. `node check/all.mjs` runs them all.
- `cases/` cases as plain data, for a port to another language.

## Log

- 10:02 to 11:15: read; rules, street, 1,113 lines, page, door list, ten players, gate, cases.
- 11:20: every "never without an answer" thing done in sixty evenings each, none missing.

## Next

Coverage: every written line must happen in play. Then golden evenings, 2,000 evenings, DOOR.md, FOR-A-FRESH-READER.md, REPORT.md, voices.
