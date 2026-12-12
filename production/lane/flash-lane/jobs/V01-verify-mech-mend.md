# V01: Monday's mechanical checks script, mended

Why: verify_mech.py (tools/lane/build/verify_mech.py in your copy, with build/notes/VERIFY-MECH-NOTE.md beside it) is one command for the stage 1 verifier's mechanical checks, so that Opus only judges its flags. Job J02 replayed it on four finished steps and found ten faults; six of them block landing it on Monday: 2, 3, 4, 5, 7 and 10. Your copy starts from the script's own branch (pc2/verify-mech).

Read first: J02's findings, whole: git show origin/flash-lane/J02:lane/SCRIPT-FAULTS.md and git show origin/flash-lane/J02:lane/REPORT.md. Each fault there has what happened, why it matters and a proposed fix with a selftest case.

1. Mend faults 2, 3, 4, 5, 7 and 10 in verify_mech.py, each with the selftest case J02 proposes (or a better one), and say in the note (VERIFY-MECH-NOTE.md) what changed. Faults 1, 6, 8 and 9 too if each is small; never at the cost of the six.
2. The script's selftest passes whole.
3. Replay as J02 did (its REPORT.md gives the commands and the four cases' commits; scratch worktrees under /home/claude/v01-*), A6 attempt 1 and C5 first, then A4 and A5 if the clock allows: record each run's exit, flags and minutes. The machine may be shared with one other worker drawing frames: run the long regressions one at a time, with --only where it helps, and keep every partial result (fault 10 is about exactly that).
4. Write lane/REPORT.md: the six faults, each with its fix, its selftest and the replay line that shows it mended; the replay table beside J02's; and five lines on whether the script is now ready to land on Monday, plainly yes or no with why.

Never touch stage-1-build or any stage-1-* branch; the lane pushes your branch only.

Done: the six faults mended with selftests, A6 and C5 replayed, lane/REPORT.md written; or after your third slice, saying what is left.
