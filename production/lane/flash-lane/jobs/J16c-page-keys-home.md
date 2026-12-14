# J16c: the page keys, finished with the advisor's ruling on Home

Why: J16b (your copy starts from its branch; its hand-off is your BASE-HANDOFF.md, and its Claude checks are git show origin/flash-lane/J16b-C1:lane/REVIEW.md and J16b-C2 the same way) made PageUp and PageDown skip the controls that eat them, but stopped on Home: J14's O5 test, restored to its original text, wants Home to land on item 0, which is the subtitle size select, and a select owns the page keys, so the next PageDown changes it instead of paging.

The advisor's ruling (14 Dec 2026): Home and End land on the first and last item that does not own the page keys, the same rule PageUp and PageDown now follow. A menu whose every item owns them leaves focus where it is. J14-O5's expectation changes from "index 0" to "the first item that does not own the page keys" (and End's likewise); this is the advisor's change to the test, not a softening: write it as such in the test's own comment, citing this ruling.

Tasks:
1. Make Home and End follow the ruling in the settings panel and every menu the page keys move through.
2. Change J14-O5 as the ruling says, and nothing else in it.
3. Add the case the checks named: Home, then PageDown, lands on a non-owning item and pages; it must fail on J16b's branch and pass on yours; show both runs.
4. Run J14's and J16's oracles and J16b's new cases; give each result.

Never touch anything outside src/ and test/ (and your own lane/), never push.

Write lane/REPORT.md: one line per task with the file and the result, the before and after runs, and git diff --stat origin/stage-1-build...HEAD (three dots: your own change).

Done: tasks 1 to 4 done and lane/REPORT.md written.
