# J14: the four small screen faults, mended with a test each

Why: job J10 played the built opening and found four small screen faults (git show origin/flash-lane/J10:lane/FINDINGS-DRAFT.md and lane/HANDOFF.md, with its drivers under lane/drivers/): F1 the title's blurb cut off at 1280 by 720; F2 the talk button clipped; F3 the menu off-screen at 640 by 360; F5 PageDown moving the focus wrongly. Your copy starts from stage-1-build.

For each fault:
1. Reproduce it with a test that fails now (in the style of the existing oracles under test/oracles/, run through the built page), using J10's drivers where they help.
2. Mend it at its cause in the game's own code, the smallest change that does it.
3. The test passes after; A1's and C5's oracles still pass (node test/oracles/A1/run.mjs DIST, node test/oracles/C5/run.mjs DIST); say if any frame time changed.

Build with the ready-made start: node build.mjs --out SCRATCH/dist --ready-start /home/claude/ready-start. Write lane/REPORT.md: per fault, the cause, the change, the test, before and after. Never touch stage-1-build or any stage-1-* branch; the build takes your branch in later.

Done: all four mended with passing tests and lane/REPORT.md written; or after your second slice, saying what is left.
