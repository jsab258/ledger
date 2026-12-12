# J16: the PageDown fix made safe for text boxes and sliders

Why: job J14 mended four screen faults; an independent Claude check (git show origin/flash-lane/R14:lane/REVIEW.md, read it whole) passed three but found that the F5 mend takes Home, End, PageUp and PageDown away from text boxes and probably sliders, that its test covers only the title's Settings path, and that the PageUp check passes on a no-op. Your copy starts from J14's branch; its hand-off is your BASE-HANDOFF.md.

1. Guard the F5 keys so they never act while the focus is in a text box, a text area, a slider or anything editable; the keys keep their normal meaning there.
2. Extend the test: the in-play modal path (player.js) as well as the title's; typing in a text box and moving a slider with those keys leaves the text cursor and the value alone; PageUp after End really moves the focus.
3. The button hit-target size the check asks about for F2: measure it against the house's floor and report it.
4. A1's and C5's oracles still pass, as J14 ran them.

Write lane/REPORT.md: the change, the tests, before and after. Never touch stage-1-build or any stage-1-* branch.

Done: the guard and its tests pass and lane/REPORT.md is written; or after your second slice, saying what is left.
