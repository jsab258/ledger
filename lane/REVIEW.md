1. NOTE, `src/render/maptown.js`, `radioSet`, the `OFF` test. `/^radio_off$|switch/i` is run on `o.id + ' ' + note`. The joined string always ends in a space, so `^radio_off$` can never match, and the switch box appears only because the note happens to contain "switch". The main set is likewise picked out by `/radio set/i` on the note or by the hard-coded `room.id === 'mickeys_office' && o.id === 'radio'`. Editing a note would silently turn either set into a wooden wireless. Fix: test `o.id === 'radio_off'` directly, and drop the dead alternative and the note matching.

2. NOTE, `src/render/maptown.js`, the final "domestic wireless set" branch. It also draws the lockup's tape deck as a wooden wireless with a cloth grille and tuning scale, which the brief did not ask for. Removing the pip face did force some model for every `radio` object, so it is not a MUST. Fix: say in REPORT.md that the tape deck and domestic sets are stand-ins, or give the tape deck its own plain look.

3. NOTE, `test/builder/j26_radio_not_dice.mjs`. Every check except `no_pip_texture` looks for mesh names the same commit invents. Nothing checks that the microphone and coiled lead stay on the desk top: the mic reaches about 0.27 m to the side and 0.22 m forward of centre, against a 0.4 by 0.3 m object footprint. The `microphone` check passes only for one facing, which is an accident rather than an assertion. Fix: add a check that the radio parts' world box lies inside the desk's top, and name the facing the test expects.

4. NOTE, the A4a-O3 line of the done line ("the step's oracles still passing"). O3 reports false, with the only miss being the missing judge record (`A4A_VERDICTS`). The worker states this honestly, but O3 is not yet passing. Fix: the build should not count A4a as green until a verifier writes the judge record and the radio frames are judged.

5. NOTE, `lane/a4a-result.json`. It is committed, though the brief asked only for the results to be given in REPORT.md. It carries a scratch path under `/tmp/claude-0/...`. Fix: drop it from the commit, or leave it out of the build when the work is taken in.

6. NOTE, the pictures. `lane/frames/*.jpg` are binary and do not appear in DIFF.md, so they cannot be checked here. The stat in REPORT.md gives 77 to 84 KB each, under the 500 KB limit. Fix: whoever takes the work in should open `office-counter-after.jpg` and `office-radio-close-after.jpg` and confirm the sets face the room, sit on the desk and do not read as dice.

7. NOTE, `test/builder/j26_look.mjs`. It is a picture probe with no assertion, sitting beside the real tests in `test/builder/` with hard-coded camera positions. If a runner globs that folder, it will exit with no arguments. Fix: say in its header that it is not run by the suite, or move it out of the test glob.

VERDICT: PASS. No MUST finding: the pip face is removed at its cause, the new test fails on the baseline and passes after, O1, O2 and O4 still pass, and the build can take the work in, with O3's judge record still owed to a verifier.

(Reviewed by claude-sonnet-5-5 through the Claude API.)
