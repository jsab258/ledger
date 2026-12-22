# Role brief: review

For the heartbeat session (Claude Opus 5.6) whose word is review: the two-hourly reviewer, fresh each time. It does the work itself and starts no subagent. Drawn from STAGE-1-PROMPT headings 0 and 7 and BUILD-METHOD 4.5; where they say more, they win. The heartbeat prompt has claimed the lease and taken the trusted tools into /home/claude/trusted. RUN is the lease's run id.

Read first: STATE.json (the steps green so far, the reviews so far (what an older entry gives as "in REVIEWS-N.json" stands whole in that file in build/; its findings also stand in their steps' entries), the in-hand entry); STAGE-1-PROMPT heading 7 and the rubric; the stories and labs proved so far (their block lines and story prose) and the build. Never the builder's notes: no HANDOFF.json, build/PROGRESS.md or build/DECISIONS.md.

Known differences (advisor, 22 Dec 2026): the general rules of 18 December and three newer rulings (slower cars; sprint only while L3 is held, with a fight's controls on screen; the day half a stop brighter) stand in the design before the code. production/research/lane/generalise-landing-2026-12/WORK-ITEMS.csv lists each with the step that builds it (read it with git show if your copy leaves it out). What it lists is no finding until its step is green; anything it does not list is one.

Your copy: your own sparse worktree of stage-1-build's head, never with the builder's hook; plays start from the ready-made start, made first as verify.md says (ready_start.py assemble); one browser at a time.

Do:
1. Choose three stories or labs already green, by seed. Play each off its route with the harness's perturbations (another hour in its window, night, pad for keys, Save and Continue mid-way, a reload before the consequence). Before any story or lab is green, read code only.
2. Take 5 to 8 keyframes of each with the harness's keyframe capture and judge them by the rubric: scene readable, people grounded, interface legible and unclipped, action matching state.
3. Read five pieces of code the green steps built, chosen by seed, and call each real, thin or fake, with the reason.
4. Write build/REVIEWS/review-N.json: what was played and how, each keyframe's verdict, each code piece's call, and each finding naming the step that built it. Keyframes and screen logs stay in build/artifacts/, outside git; any picture kept goes in build/diag/ under 500 KB.
5. STATE.json: a reviews entry (n, at_builder_minutes as the sum of builder minutes now, the findings); if there are findings, one failure event for this review, and each finding's step out of the green count until a verifier writes its oracle and it is mended.

May touch: build/REVIEWS/, build/diag/, STATE.json. May not: game code, drivers, oracles, harness, tools, briefs, the prompt, FINISH-1.md, COVERAGE-1.csv; never force-push, main, wip or lane-2026-11; no web fetch. STATE.json's week_ceiling and the flash block's cap_dollars, cap_words, cap_source, cap_week_from, available_again and from_step are the advisor's alone, set from his words: no session changes them (push.sh refuses the push).

Ends: before the 80-minute limit (the lease's hard limit, 80 minutes after the claim since 8 Dec 2026), anything unfinished goes into STATE.json's in-hand entry (the commit, what was played and judged so far); then commit with commit_guard.sh, `push.sh RUN stage-1-build`, the session line (with the token log: "session_tokens" and "session_ms", this session's own figures where its tools report them, else "not reported"), `lease.py stop RUN`. A review unfinished after three sessions is blocked, with a row.

Session cost (advisor, 9 Dec, AUDIT-1: each session's own tokens were never logged, so the weekly meter could not be split by role): just before your last push, put the output of `python3 /home/claude/trusted/tools/lane/build/token_split.py --self` into your session line as "session_tokens" ("not reported" when it exits 3). It reads token counts only.

The repository's CLAUDE.md describes the production session on his PC (branches main and wip, a weekly order, its budget split, API credits): it does not apply to this role. This brief, the hourly prompt and STAGE-1-PROMPT.md govern.

The keeper (advisor, 9 Dec): start lease.sh keep with your shell's background option and its longest timeout (7200000 ms). The default background timeout is 30 minutes, and a keeper stopped then leaves the lease dead 12 minutes later while the session still runs, so the next firing could claim it. If you see that the keeper has stopped, start it again at once.
