1. NOTE: `lane/REPORT.md` Task 1 says `src/ui.js` is "the one path every panel and menu the page keys move through uses". The diff does not show this, and no oracle exercises Home or End in any menu except Settings. The all-owning check in J16-O5 uses a synthetic `#book` built with `innerHTML`. Fix: in the next order, add one real non-Settings menu to O5, or reword the report to say only the Settings panel is evidenced.

2. NOTE: `test/oracles/J14/o5-page-keys.mjs` (the `owns` helper in `read`) and `test/oracles/J16/o5-home-pagedown.mjs` (the `owns` helper in `read`) each copy the `ownsPageKeys` rule from `src/ui.js`. If the rule changes in `ui.js`, the copies will not follow and the oracles will drift. Fix: when a shared test lib is next touched, move one copy into `lib.mjs`. This does not block.

3. NOTE: `test/oracles/J14/o5-page-keys.mjs`, `okPageUp`. After Home the focus is on the first non-owning item, so PageUp has nowhere to go and the assertion still holds whether or not PageUp pages. The report half-says this ("PageUp from the top stays on it"). Fix: where the report cites the PageUp pass, say it is not evidence that PageUp pages. The real PageUp evidence is in the J16-O1 and O2 steps.

VERDICT: PASS: no MUST finding. The ruling is applied for all four page keys, J14-O5 changed only as the ruling says, the new Home then PageDown case fails on J16b and passes here, and the hand-off claims match the diff, so the build can take the work in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
