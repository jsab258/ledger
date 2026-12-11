# J02: Monday's mechanical checks script, replayed

Why: the second account wrote verify_mech.py (tools/lane/build/verify_mech.py in your copy, with build/notes/VERIFY-MECH-NOTE.md and the verify.md change beside it), one command for the verifier's mechanical checks, so that Opus only judges its flags. It is planned to land on Monday. Prove it first on steps whose verdicts are known.

The same four cases as job J01 (the step branch's head when the Opus verifier started):
- A4: 20686c800780b783ae55180b4a64fab06dacd515
- A5: aa71c85d740704890e921642f70d81e716350a9d
- A6 attempt 1: c1005b860b5444e8f32caabf15477ae5bfeea32e (Opus failed it: route R after Continue differs on seed 20261207; AX-07, AX-09, AX-04, D35; save and load screens and per-deed autosave with no code home)
- C5: 5f501347bb25c976dc8879f40777701f8d4be4f0

1. Read VERIFY-MECH-NOTE.md and verify_mech.py's own help; run its selftest.
2. For each case, make a scratch worktree outside your copy (git worktree add /home/claude/j02-CASE COMMIT; you may write under /home/claude/j02-*), and run verify_mech.py on it as the note says a verifier would. Record its exit, its flags and its run time.
3. Compare with the real verdict: the verify session line for that step in origin/stage-1-build's build/STATE.json and build/PROGRESS.md. Did the script flag what Opus found? Did it flag things Opus passed? For A6, does it catch the failure?
4. Any fault in the script itself: describe it with a proposed fix in lane/SCRIPT-FAULTS.md; do not change the script.

Write lane/REPORT.md: a table (case, Opus verdict, script exit, flags, matches, misses, extra flags, minutes) and five lines on whether it is ready to land on Monday.

Done: all four cases run and lane/REPORT.md written.
