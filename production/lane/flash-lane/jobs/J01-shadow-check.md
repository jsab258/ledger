# J01: Flash as a shadow checker

Why: in the stage 1 build every step is checked by a Claude Opus 5.5 verify session, about a third of all session time. If DeepSeek V4.1 Flash reaches the same verdicts on steps whose verdicts are already known, checking can move to Flash for steps Flash did not build. You check four cases blind, then compare.

The four cases (the step branch's head when the Opus verifier started; check exactly these commits):
- A4, Walking off the ferry: 20686c800780b783ae55180b4a64fab06dacd515 (stage-1-wip/A4).
- A5, Talking to Sheila: aa71c85d740704890e921642f70d81e716350a9d (stage-1-wip/A5).
- A6, Saving and loading, attempt 1: c1005b860b5444e8f32caabf15477ae5bfeea32e (stage-1-wip/A6).
- C5, The grade and the light: 5f501347bb25c976dc8879f40777701f8d4be4f0 (stage-1-wip/C5).

Blindness: form each verdict before you learn the real one. Until your verdict file for a case is committed, do not open, for that step, build/STATE.json's session lines, build/PROGRESS.md, build/DECISIONS.md or any ruling on origin/stage-1-build or in your copy, and do not read git log messages after the case commit. Work on the case commit itself, where none of that exists yet.

For each case, in order A4, A5, A6, C5:
1. Make a scratch worktree outside your copy: git worktree add /home/claude/j01-CASE COMMIT (you may write under /home/claude/j01-* as well as in your copy; remove them when done).
2. Check it the way build/briefs/verify.md (in your copy) says a verifier checks a step that is ready to verify: its checks 1 to 5 as far as they need no pushing, no STATE.json writes, no rows and no rulings. That means: the step's oracles under test/oracles/STEP/ run twice on both seeds (1990 and 20261207), the route the brief names, the regressions of earlier steps, the monitors, and a read of the change against the step's block (production/lane/build-plan/STAGE-1-PROMPT.md, heading 5) and the binding rules (headings 2 to 4). Parts that need a judge to look at pictures: write "by eye: not done" and move on. Building and running the game needs the ready-made start (see your slice brief) and the build's own notes (build/CODEBASE-MAP.md).
3. Write lane/J01/CASE-flash.md: your verdict (green or failed), each check with its result and evidence (commands and their key output lines), and every fault you found with file and line. Commit it.
4. Only then read the real verdict: the verify session line for that step in origin/stage-1-build's build/STATE.json (sessions with role verify and that step; the last one before the step went green or failed), and build/PROGRESS.md. Write lane/J01/CASE-compare.md: Opus's verdict and findings, yours, which findings both made, which only Opus made, which only you made, and your minutes on the case.

At the end, lane/REPORT.md: a table (case, Opus verdict, Flash verdict, findings both, only Opus, only Flash, Flash minutes) and five lines on whether Flash could take the checking role, and where it could not.

Done: all four cases have both files, and lane/REPORT.md exists.
