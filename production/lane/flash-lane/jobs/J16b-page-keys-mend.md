# J16b: the PageDown guard, mended after its Claude check

Why: job J16 guarded the F5 page keys so text boxes and sliders keep Home, End, PageUp and PageDown. A Claude check (git show origin/flash-lane/R15:lane/REVIEW.md, read it whole) found the guard right for the controls it names, with tests that really fail on the old fault, but two things wrong. Your copy starts from J16's branch (its hand-off is your BASE-HANDOFF.md; its lane/REPORT.md is its account).

Tasks:
1. PageDown in Settings now lands on a slider, and the next page key changes the slider's value instead of paging. Make the page keys move between panels or sections as F5 intended, never into a control that then eats them: the panel's own PageUp and PageDown handling skips past editable controls and sliders, or moves focus to the next panel heading. Choose the smaller change and say why in the report.
2. Put J14's O5 test back to what it tested before J16 edited it (the extra ArrowDown hid the fault): it must pass on your fix with no step added for the slider.
3. Add the cases the check named as untested: PageUp and PageDown in a text box and on a slider, a select, a text area, and the title screen's text box. Each must fail on J14's branch (the old fault) and pass on yours; show both runs.
4. Run J14's and J16's oracles and the game's quick tests the oracles' READMEs name; give each result.

Never touch anything outside src/ and test/ (and your own lane/), never soften a test, never push.

Write lane/REPORT.md: one line per task with the file and the result, the before and after runs for each new test, and git diff --stat origin/stage-1-build...HEAD (three dots: your branch's own change; anything else on stage-1-build since your base is not yours and never yours to touch).

Done: tasks 1 to 4 done, every listed case tested before and after, and lane/REPORT.md written.
