# ACCT2-NIGHT-6: a fresh review of what lands tomorrow (new session, his work Mac, second account)

This runs in a NEW Claude Code session, not the one that wrote the code, so the review is fresh: do not read the return file on pc2/return or any *-NOTE.md before you have written your own findings. Keep every rule in ACCT2-NIGHT-1.md's "Rules" section and ACCT2-NIGHT-3.md's opening paragraph (no sudo, nothing installed system-wide, pc2/ branches only, never ask him anything, push at least every hour, no helpers, plain words, British spelling, third person, no em dashes, no italics). Clone afresh into ~/ledger-review (blob-filtered, sparse), so the other session's folder is untouched.

## Job N: review the three branches as they would land together (branch pc2/review-landing)

Tomorrow the advisor lands three branches on stage-1-build under the build's lease: pc2/tools-b4, pc2/tools-eff and pc2/flash-builder, and shows him the Flash version of the hourly prompt (production/lane/advisor/jobs/HEARTBEAT-PROMPT-STAGE1-FLASH.md on pc2/flash-builder). Merge all three onto a scratch branch from origin/stage-1-build, run every selftest the Mac can run, and read every changed line against what it is meant to do: production/lane/advisor/jobs/ACCT2-NIGHT-3.md job G, ACCT2-NIGHT-4.md job I, ACCT2-NIGHT-5.md job M, production/lane/build-plan/EFFICIENCY-1.md (on pc2/efficiency), build/briefs/*.md and production/lane/build-plan/BUILD-METHOD.md 4.6 to 4.8.

Look hardest for:
1. Any way a builder's work could pass without doing the step (a weaker check, a check skipped on the Flash path, a preflight that marks a failure as success).
2. Any way the hourly build could stall, loop or lose work: attempt and slice counting on the Flash path and its rescue, the lease's time limit with a claude -p builder, a failed DeepSeek call, a hand-off the schema rejects.
3. Money: any way DeepSeek spend could pass the weekly cap, or the cap be set from anything but his words; the per-week allowance ceiling likewise.
4. Secrets: anything that could print, store or log a key or an Authorization header.
5. The prompt draft: every sentence changed from the live prompt (production/lane/advisor/jobs/HEARTBEAT-PROMPT-STAGE1.md on lane-2026-11), and whether anything else changed that should not have.

Write production/lane/build-plan/REVIEW-LANDING-1.md: findings ranked worst first, each with the file and line, what goes wrong, and the smallest fix; then what you could not check on the Mac and why. Only after writing your findings, read the three notes (build/notes/TOOLS-B4-NOTE.md, TOOLS-EFF-NOTE.md, FLASH-BUILDER-NOTE.md) and add a section on anything they claim that you found untrue. For a finding with a plain, small fix, you may push the fix on a separate branch pc2/review-fixes, one commit a finding. A paragraph headed "Sixth run" in the return file on pc2/return at the end.
