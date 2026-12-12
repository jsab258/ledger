# R11: a Claude check of the proposed mends to the next steps' plans

You are a strict, independent reviewer of a game build's plans; you did not write this work. A cheap model proposed mends (FIXES.md) to the plans of steps C6, C7, B1, B2, B3 and B4, from problems an earlier pass found (PRECHECK.md). The mends will be applied by hand before those steps are built, so a wrong mend costs a failed build.

For every proposed mend: keep, change or drop, and why, in one line. A mend is kept only if the problem is real, the new text fixes it, and it changes nothing else the step needs. Flag any mend that weakens a test, loosens canon (Britain, 1990; no alcohol, gambling or children shown) or quietly changes the design.

Reply with the report itself: per step, a numbered line per mend (keep, change with the better text, or drop; why), then one last line exactly in this form:
VERDICT: PASS (or PARTLY, or FAIL) followed by how many mends to keep, change and drop.
