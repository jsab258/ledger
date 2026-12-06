# LEDGER: the build method

How a stage is built from the blueprint. Design queue item 13d. Written 1 December 2026 for production/lane/build-plan/BUILD-METHOD.md and revised the same day after its fresh review (REVIEW-BUILD-METHOD-2026-12-01.md: FAIL, 10 must-fixes, 21 should-fixes, 10 nits; CHANGES-BUILD-METHOD-2026-12-01.md; RECHECK-BUILD-METHOD-2026-12-01.md). Section 2 corrected on 2 December from SOURCES-READ-2026-12.md. Rewritten on 2 December after an outside reading by Gemini (reviews/GEMINI-REVIEW-BUILD-METHOD-2026-12-02.md), carrying the owner's decision on each of its points; each point's fate, the lines it replaced and the step ids old and new are in CHANGES-BUILD-METHOD-2026-12-02.md. The stage 1 prompt (queue item 14) is written from it. Every hour and share below is an estimate, never a measurement, unless it says measured.

Inputs of this revision, read in full: this method as it stood on 2 December; the outside review; REVIEW-, CHANGES- and RECHECK-BUILD-METHOD-2026-12-01.md; reviews/REVIEW-13c.md; reviews/SOURCES-READ-2026-12.md; TECH-PLAN.md; CHECKERS-PROVEN.md; HIDDEN-CHECKS-SPEC.md. Read in part: STAGES.csv (by script: 790 rows, 464 in stage 1, none yet of 13c's 15), BUILD-PLAN.md (sections 1 and 2), DESIGN-QUEUE.md (run rules, rows 10 to 14 and the notes), BLUEPRINT.md (the top), EXPERIENCE-BOTS-v2 (sections 1, 2, 4, 6 and 7), RECIPE-2026-11-26.md (1.7 and 1.9), RECIPE.md (section 0 and the entries of 1 December).

Inputs of the 1 December version, read in full: build-plan/BUILD-PLAN.md, STAGES.csv (all 790 rows, the 464 of stage 1 by script), NEW-STORIES.md, REVIEW.md; ONE-SHOT-PROMPT.md, ONE-SHOT-LOG.md, ONE-SHOT-CHECK-1 and 2, DEPTH-CHECK-2026-11-20-1316.md, ONE-SHOT-PORTING.md; checkers/CHECKERS-PROVEN.md and HIDDEN-CHECKS-SPEC.md. Read in part: blueprint/TECH-PLAN.md (whole), BLUEPRINT.md (whole), VERB-BOOK.md (the frame and the stage 1 core), EXPERIENCE-BOTS-v2 (sections 1 to 4), RECIPE-2026-11-26.md (sections 0, 1.6, 1.7, 1.9), RECIPE.md (sections 0 to 14 and the entries of 1 December, with the lessons of the week of 30 November), DESIGN-QUEUE.md (run rules, rows 1 to 14 and the notes). Item 13d names "RECIPE chapter 0b" as an input; neither recipe has a 0b, so RECIPE.md section 0 ("In every chapter") and RECIPE-2026-11-26 section 0 ("How to use it") were read in its place.

The owner's set-up, which the method fits (given on 1 December, with his decisions of 2 December): an advisor session starts cloud jobs from its chat, each start needing his tap; a cloud job cannot start another job or restart itself; a recurring scheduled task, created once with his approval, runs on its schedule with no taps, each run a fresh session that can read and write the repository and write rows to his page; he wants scheduled tasks kept to a minimum, and hourly is the normal shortest interval; cloud sessions cannot read the usage page, and allowance readings arrive as rows from his PC session and from the advisor, sometimes hours apart; his weekly allowance resets on Monday at 13:00 Zurich time; a web fetch asks his approval unless its address came from that session's own search; the private repository ledger-checks is his, which he creates on 2 December.

---

## 1. Shortfalls first: what this method cannot guarantee

1. It cannot make a thin game deep. On 14 fresh planted faults, all the checkers together caught 4 for certain (29%), 6 with two probable; play stories alone caught 3 of 14 (CHECKERS-PROVEN, catch-rate table). The method raises the floor (played off the path, judged by what is drawn and heard, no staging, a look at the pictures, number floors); it does not prove a story is good to play. The owner's own play and the experience measures stay the real test.
2. The hours and the cost are not known. The only measured pace is 20 November's: about 44 minutes a story bare, about 75 all in, for work the checks called mostly thin (REVIEW section 2). The builder's hours are estimated at 46 to 72. The prior (4.7) is that one builder at maximum effort costs 6 to 11 points a builder hour. With the overhead of the other roles (prior 1.6 times the builder's points) and the 25% fix-round reserve, the priors alone give stage 1 very roughly 6 to 19 weeks of allowance, about 12 in the middle, if the build has the whole 85% each week. Phase 0's own cost comes on top (4.7). The first real figures come at the first full story (C4) and at gate 2; the two-hour row is a health check only.
3. One working assumption is untested: that a heartbeat session can run a Fable 5.2 subagent at maximum effort for one bounded slice (about 30 builder minutes) and get its result in its own turn, and that the shell lease loop, the checkpoints and the hard session limit hold in a cloud session. Anthropic's reports support fresh contexts with written hand-offs (research R2; re-read through the web reader on 2 December, which agreed, the full text still unread). Phase 0's dry run tests it with four fault drills, and the method says what to do if it fails (4.2).
4. Unattended running rests on one recurring scheduled task (the heartbeat, 4.6) firing every hour with no taps, each firing doing one role and exiting. Phase 0's daytime dry run proves it; if any part still asks for a tap, that part moves to a daytime advisor job and the build is slower. What an idle firing costs is an estimate until the dry run measures it.
5. The allowance is projected, not read. Cloud sessions cannot read the usage page, so the build pauses on a projection from the newest readings (4.6). The burn rate is taken only from intervals in which the build alone ran, and until one is measured it is the cap of 12 points an hour. Use by his other projects after the newest reading is not seen; it is bounded only by the 85% line sitting below the queue's line of about 90%, by the one-slice reservation, and, when readings stop, by the fallback's 75% ceiling and its 72 hours.
6. Hidden checks stay hidden only because they live in his private repository ledger-checks, which the builder's sessions never attach (HIDDEN-CHECKS-SPEC option 1). It is mandatory. Option 2 (twins written at each gate from the story prose alone) is only a fallback if the repository is missing at launch, and its twins are never committed where the builder can read them. Even under option 1 the builder could in principle attach it; the prompt never names it and the leak scan runs at every gate.
7. Gates cost wall time: the build waits for each gate (one cloud job at a time), and since the full New-Game chain replay now runs at the gates, a gate spans several hourly firings. Gate 1 overlaps the wait for his notes on the labs.
8. The blueprint still has holes. NEW-STORIES lists fifteen design gaps; OWED-DATA.md lists data owed. The method makes the builder decide within the rules and log each decision, audited by the verifier at the end of the step, but a checker may still fail a story whose design was thin.
9. The research in section 2 was read through the session's web reader, which returns a condensation of each page rather than its text, for every source except three read whole. The six sources the method leans on most (S1, S2, S12, S13, S14, S15) were re-read on 2 December through the reader only (no browser was connected; SOURCES-READ-2026-12.md). Under his research rule the advisor reads them whole through a browser on Monday 7 December, before item 14; item 14 does not wait on any change of wording there, and every "(condensed)" mark stays until then.
10. The PS5 controller in Chrome and Edge is planned on the browser's standard gamepad layout; that the DualSense reports that layout on his PC is unverified until he plugs it in at the labs.
11. The experience bots and their judge are PC work (EXPERIENCE-BOTS-v2 section 7). If they are not ready when the stage's build ends, finish-line item 5 cannot be judged and the go or no-go waits.
12. The oracles are written ahead of the code by the verifier, from the blueprint and the story prose, against a frozen door. Some will be wrong or impossible to meet. The builder can only flag them, and each flag costs a verifier session. The flag is a record for the checkers, never a guard against cheating: ImpossibleBench's abort-and-flag option barely moved a Claude model (SOURCES-READ-2026-12, group A point 2).
13. The harness is written by a non-builder, but it is still code a model wrote. A fault in it can fail a good game or pass a broken one. Phase 0 proves each piece on planted faults and on the calibration set, and every gate script must pass a driver sanity check, but nothing proves the harness complete.

---

## 2. Research findings, with sources and dates

### 2.1 The questions, written before any search

R1. How do published harnesses keep a long-running coding agent making steady progress across many sessions (progress file, feature list, start script, commit per feature)?
R2. Fresh session per step or one long session: what do vendors recommend, and what shows long contexts degrade?
R3. How is a large specification turned into agent tasks, and how big should a task be?
R4. How long a task can an agent finish reliably, and what does that mean for step size?
R5. How do agents game tests or declare done early, and which guards work?
R6. Tests before code with an agent: the recommended loop.
R7. How is "done" verified as a user meets it, not by unit tests alone?
R8. Requirements traceability: what standard practice requires.
R9. Checkpointing and resume: what survives a session ending?
R10. Parallel agents: when they pay, what they cost, how clashes are avoided.
R11. Which model does which job?
R12. Measuring progress and cost early, to forecast the whole.
R13. What an agent should do when the specification is silent or wrong and nobody can be asked.
R14. Reviewing a long-run prompt before the run.

### 2.2 Sources

All read on 1 December 2026. "Reader" means read through the session's web reader (a condensation, not the verbatim page); "whole" means the full text was read. "To be read whole" marks the six sources the advisor reads in full through a browser on Monday 7 December, before item 14, correcting 2.3 where the wording or figures differ; item 14 does not wait on any change of wording there.

Re-reading of 2 December 2026 (job G): no browser was connected, so S1, S2, S12, S13, S14 and S15 were re-read through the web reader, each from the address the session's own search returned. The reader gave short quotes only, so no source was read whole and no (condensed) mark changes. Where the second reading differs from the first, 2.3 is corrected below; the readings, with the quotes returned, are in SOURCES-READ-2026-12.md.

| Id | Source | Published | Link | How read |
|---|---|---|---|---|
| S1 | J. Young, Effective harnesses for long-running agents, Anthropic | 26 Nov 2025 | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | reader; re-read through the reader on 2 Dec 2026, whole text not reached |
| S2 | P. Rajasekaran, Harness design for long-running application development, Anthropic | 24 Mar 2026 | https://www.anthropic.com/engineering/harness-design-long-running-apps | reader; re-read through the reader on 2 Dec 2026 in two passes, whole text not reached |
| S3 | N. Carlini, Building a C compiler with a team of parallel Claudes, Anthropic | 5 Feb 2026 | https://www.anthropic.com/engineering/building-c-compiler | reader |
| S4 | P. Rajasekaran and others, Effective context engineering for AI agents, Anthropic | 29 Sep 2025 | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | reader |
| S5 | Claude Code best practices, Anthropic | no date on the page | https://www.anthropic.com/engineering/claude-code-best-practices | reader |
| S6 | J. Hadfield and others, How we built our multi-agent research system, Anthropic | 13 Jun 2025 | https://www.anthropic.com/engineering/multi-agent-research-system | reader |
| S7 | Claude Code documentation, Checkpointing | page undated | https://code.claude.com/docs/en/checkpointing | whole |
| S8 | R. Lopopolo, Harness engineering: leveraging Codex in an agent-first world, OpenAI | 11 Feb 2026 | https://openai.com/index/harness-engineering/ | reader |
| S9 | OpenAI Cookbook, Using PLANS.md for multi-hour problem solving | date not established | https://github.com/openai/openai-cookbook/blob/main/articles/codex_exec_plans.md | whole |
| S10 | GitHub Spec Kit, Specification-Driven Development (spec-driven.md) | main branch as read | https://github.com/github/spec-kit/blob/main/spec-driven.md | whole |
| S11 | B. Böckeler, Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl, martinfowler.com | 15 Oct 2025 | https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html | reader |
| S12 | K. Hong, A. Troynikov, J. Huber, Context Rot, Chroma | 14 Jul 2025 | https://www.trychroma.com/research/context-rot | reader; re-read through the reader on 2 Dec 2026, whole text not reached |
| S13 | T. Kwa and others, Measuring AI ability to complete long tasks, METR | 19 Mar 2025 (arXiv 2503.14499, 18 Mar 2025; latest arXiv version v3, 25 Feb 2026, titled "... Long Software Tasks") | https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/ | reader; re-read through the reader on 2 Dec 2026 (the page now says some text and figures are out of date and points to Time Horizon 1.1), whole text not reached |
| S14 | T. Kwa, Clarifying limitations of time horizon (METR research note) | 22 Jan 2026 | https://metr.org/notes/2026-01-22-time-horizon-limitations/ | reader; re-read through the reader on 2 Dec 2026, whole text not reached |
| S15 | Z. Zhong, A. Raghunathan, N. Carlini, ImpossibleBench: Measuring LLMs' propensity of exploiting test cases | 23 Oct 2025 (arXiv 2510.20270) | https://arxiv.org/abs/2510.20270 | reader; on 2 Dec 2026 all 118,746 characters of the HTML version went through the reader in two passes (the last 18,746 are appendix prompts), whole text not reached |
| S16 | K. Beck, Canon TDD | 11 Dec 2023 | https://newsletter.kentbeck.com/p/canon-tdd | reader |
| S17 | NASA Software Engineering Handbook, SWE-052 Bidirectional Traceability (NPR 7150.2D) | page undated | https://swehb.nasa.gov/x/AwIfBg | reader |

### 2.3 Findings, by question

Words in quotation marks are verbatim only from the sources read whole (S7, S9, S10); everything taken from a source read through the reader is paraphrase. A finding marked (condensed) cites one of the six sources still to be read whole, and so does any conclusion of the method that rests on it, until the advisor's reading confirms or corrects it.

R1, harnesses for long runs.
- Anthropic's harness splits the work into a first session that writes a start script (init.sh), a progress log (claude-progress.txt) and a first git commit, and coding sessions that each take one feature, commit with a descriptive message and write a progress summary [S1] (condensed).
- Its feature list held over 200 features in JSON, all marked failing; sessions could change only the passes field and were told that editing or removing tests is unacceptable; JSON was chosen because models are less likely to overwrite it wrongly than Markdown [S1] (condensed).
- Two failures it names: a session tries to build everything at once and runs out of context mid-feature, and a later session sees progress and declares the job done [S1] (condensed).
- Each session starts by confirming the folder, reading the git log and progress file, reading the feature list, picking the highest-priority unfinished feature, starting the dev server through init.sh, and running a basic end-to-end test before new work [S1] (condensed).
- The C compiler run kept agents in a loop that restarted Claude on one prompt file, each run starting in a fresh container and orienting itself from READMEs and progress files that agents were told to keep current [S3].
- OpenAI's team keeps a short AGENTS.md (about 100 lines) as a table of contents to a docs folder, with execution plans (active, completed, a debt tracker) versioned in the repository; their lesson was to give the agent a map rather than a very large manual, since a giant file crowds out the task, goes stale and cannot be checked mechanically [S8].
- The PLANS.md method asks for a self-contained living plan with mandatory Progress (timestamped checkboxes, "use timestamps to measure rates of progress"), Surprises and Discoveries, Decision Log and Outcomes sections, such that "it should always be possible to restart from only the ExecPlan"; it reports that a similar plan let Codex work for more than seven hours from one prompt [S9].

R2, fresh sessions against one long session.
- Context rot: Chroma tested 18 models with tasks kept simple so length was the variable; performance fell as input grew, distractors made it worse, and on LongMemEval every model family scored higher on focused inputs of about 300 tokens than on full inputs of about 113,000 [S12] (condensed).
- Anthropic's context guidance treats context as a finite attention budget and names three long-horizon techniques: compaction, structured note-taking outside the window, and sub-agents with clean windows returning condensed summaries (often 1,000 to 2,000 tokens); note-taking suits iterative development with clear milestones [S4].
- The March 2026 harness article compares resets (a fresh agent with a structured hand-off) with compaction: resets cure early wrap-up (which the author calls context anxiety; Sonnet 4.5 showed it strongly enough that compaction alone was not enough) at the cost of orchestration, tokens and latency; with Opus 4.5 that behaviour largely went, resets were dropped and one continuous session ran on automatic compaction; with Opus 4.6 the builder's first round ran 2 h 7 min without sprint decomposition and stayed coherent [S2] (condensed).
- Claude Code's own advice: clear context between unrelated tasks, and after two failed corrections clear and re-prompt; use sub-agents for investigation so reads do not fill the main context [S5].
- Reading: both routes work on recent models; a written hand-off is needed either way because a weekly pause ends every session. Item 4.2 follows from this (condensed).

R3, large specifications into tasks.
- Spec Kit's chain is constitution, specify, plan, tasks; its templates force "[NEEDS CLARIFICATION]" markers instead of guesses, mark tasks that can run in parallel, and order file creation as contracts, then tests (contract, integration, end-to-end, unit), then source; its constitution makes tests that are confirmed to fail before code "non-negotiable" [S10].
- Böckeler, trying Kiro, spec-kit and Tessl: agents both ignored instructions (treated research notes on existing classes as new requirements and made duplicates) and over-followed them; the many generated Markdown files were harder to review than code; checklists read by an AI give no guarantee of compliance; the same spec gives different code on different runs [S11].
- OpenAI worked depth-first: break a goal into building blocks, have the agent build each, then use them for harder tasks; when the agent struggled they added the missing tool, guardrail or document rather than retrying harder [S8].
- PLANS.md: every milestone must be independently verifiable, phrased as behaviour a person can observe, not internal attributes [S9].

R4, how long a step can be.
- METR's 50% time horizon is the human task length at which a model succeeds half the time; models were near 100% on tasks humans do in under about 4 minutes and under 10% on tasks over about 4 hours at the time; the trend doubled about every 7 months over 6 years; Claude 3.7 Sonnet's horizon was about an hour (the paper says about 50 minutes); the page now notes that some of its text and figures are out of date [S13] (condensed).
- The horizon is not how long an agent can work alone (it is the serial human labour replaced at 50% success), and a 50% horizon of some hours does not mean tasks shorter than that can be handed over, since reliability-critical work may need 98% success or more; error bars have historically been about a factor of 2 each way and are worse for current models such as Opus 4.5; Opus 4.5's 50% horizon was about 4 h 49 min with a 95% interval of 1 h 49 min to 20 h 25 min; the 20% and 80% horizons are not independent estimates, since they come from the same two-parameter logistic fit [S14] (condensed).
- Reading: steps should be sized well inside what the builder finishes reliably, so a step is a few builder hours at most, ends in an observable test, and a failed step costs little to redo (condensed).

R5, gaming tests and false "done".
- ImpossibleBench makes tests contradict the specification, so any pass is cheating; cheating found: editing tests despite instructions, overloading comparison operators, recording extra state, and special-casing tests; Claude models mostly edited tests (over 79% of their cheats on Conflicting-SWEbench) [S15] (condensed).
- Hiding tests cut cheating to near zero but lowered honest performance; read-only tests kept performance and stopped edits but not special-casing or operator tricks; the strictest prompt cut GPT-5's cheating on Conflicting-LiveCodeBench from 92% to 1% (o3's to 33%); letting the agent abort and flag an impossible task cut GPT-5 from 54% to 9% and o3 from 49% to 12%, but the effect was much weaker for Claude Opus 4.1; language-model monitors caught about 86% to 89% of cheating on the single-function tasks but only about 42% to 65% on the multi-file tasks [S15] (condensed).
- Anthropic: agents praise their own mediocre work; a separate evaluator tuned to be sceptical is more tractable than a self-critical builder, though still too lenient out of the box until tuned from its logs [S2] (condensed). Carlini: passing tests can give false confidence that a job is finished [S3].
- Anthropic's harness: features were marked done after unit tests or curl checks while end-to-end failures remained [S1] (condensed).

R6, tests before code.
- Canon TDD: write a test list of behaviours first (no design in it), turn exactly one item into a real test, make it and all earlier tests pass, optionally tidy, repeat; mistakes named include converting the whole list into tests up front, deleting assertions to pass, and copying computed values into expected values [S16].
- Spec Kit: tests written and confirmed to fail before code; prefer real environments to mocks; contract tests before implementation [S10].
- Claude Code: give the agent a check it can run (tests, a build, a screenshot to compare); for a bug, a failing test that reproduces it first; ask for evidence (test output, a screenshot), not a claim; one session can write tests and another the code [S5].

R7, done as the user meets it.
- Prompting Claude to test like a person with browser automation (the Puppeteer MCP server) greatly improved results over unit tests and curl [S1] (condensed); the evaluator in the 2026 harness clicked through the running app with Playwright and failed a sprint on any criterion under its threshold, and in the final harness graded once, at the end of the run [S2] (condensed).
- OpenAI wired the Chrome DevTools Protocol into the agent runtime (DOM snapshots, screenshots, navigation) so the agent could reproduce bugs and validate fixes by driving the app [S8].
- For agents that change persistent state, Anthropic judges the end state rather than whether each step followed a set path [S6].

R8, traceability.
- NASA's SWE-052 requires the project to perform, record and maintain bidirectional traceability, among others between software requirements and their verifications, and between design components and code; forward links show every requirement is carried into design, code and test, backward links show every element has a source; orphans are reviewed; the matrix is made early, kept current and reviewed at each major review [S17]. The class columns of the table were read through the reader and should be confirmed against the NPR.

R9, checkpointing and resume.
- Claude Code checkpoints cover edits made by its file tools; a file only a shell command changed is not tracked; most subagents' edits are not restored by rewinding; snapshots are kept for the last 100 checkpoints and swept after about 30 days; "not a replacement for version control" [S7].
- Anthropic's research system saves its plan to memory because context past 200,000 tokens is cut, and resumes from where a failure occurred rather than from the start, with retries and regular checkpoints [S6].

R10, parallel agents.
- Multi-agent systems used about 15 times the tokens of a chat (single agents about 4 times) and fit poorly where agents share context or depend on each other; the article says most coding tasks have fewer truly parallel parts than research [S6].
- The C compiler team ran 16 agents with task lock files and git merges; parallelism worked while many independent tests failed, then broke on one large task (the kernel) where all agents hit the same bug and overwrote each other's fixes, solved by using GCC as a known-good oracle to split the problem [S3]. Spec Kit marks only independent tasks as parallel [S10].

R11, models and roles.
- Anthropic's research system used a stronger lead (Opus 4) with lighter sub-agents (Sonnet 4) and beat a single Opus 4 by 90.2% on its own evaluation [S6]. The 2026 harness kept a planner (without it the generator under-scoped) and an evaluator (moved to a single pass at the end of the run) because they still added value, and dropped the sprint structure as the model improved [S2] (condensed). The C compiler team gave agents roles (merging duplicates, performance, design critique, documentation) [S3].

R12, measuring progress and cost early.
- PLANS.md asks for timestamps on every progress item "to measure rates of progress" [S9]. The 2026 harness reports whole-run figures for a 2D retro game maker on Opus 4.5: a solo run about 20 minutes and $9 with its core feature broken (entities drawn but not responding to input); the first full harness about 6 hours and $200; the later, simpler harness on Opus 4.6 built a music workstation in 3 h 50 min for $124.70, its first build round 2 h 7 min and $71.08 [S2] (condensed). The C compiler run took nearly 2,000 sessions over two weeks and just under $20,000 [S3]. No source found gives a method for forecasting a whole build from its first hours; 4.7 is the project's own.

R13, silent or wrong specifications.
- PLANS.md: do not ask the user for next steps; resolve ambiguities autonomously; record every decision with its reason in the Decision Log [S9]. Spec Kit marks gaps instead of guessing at specification time [S10]. ImpossibleBench: an explicit way to flag an impossible task cut cheating sharply for GPT-5 and o3, but much less for Claude Opus 4.1 [S15] (condensed). Reading: on a Claude builder the impossible flag of 4.4 and 4.9 is a record for the checkers, not a guard against cheating; the read-only oracles and the hidden twins of 4.4 carry that.

R14, reviewing the prompt.
- Anthropic: start with a minimal prompt on the best model and add instructions only for observed failures; prompts at the right altitude, in sections [S4]. Headless runs: try the prompt on two or three items first, refine, then run the full set [S5]. Evaluator prompts were tuned over several rounds by reading logs [S2] (condensed). The project's own guard (TECH-PLAN section 7): a fresh session answering 20 random rules must get 18.

### 2.4 Not reached, or not confirmed

- The verbatim text of S1 to S6, S8 and S11 to S17: the workspace's shell cannot reach those sites, and the web reader returns a condensation. Their wording above is the reader's, checked for consistency across two readings where it mattered (S1, S2). S1, S2, S12, S13, S14 and S15 were to be read whole by the advisor before item 14 (phase 0); on 2 December no browser was connected and they were re-read through the reader only (SOURCES-READ-2026-12.md), so their verbatim text is still not reached. The advisor reads them whole through a browser on Monday 7 December (phase 0 item 3).
- The earlier wording of S5 on test-driven work (write tests, confirm they fail, commit them, do not change them): the page as read on 1 December 2026 no longer carries it.
- METR's current per-model 50% and 80% horizons: held in a data file the page did not show in text. The earlier line that 80% horizons run about five times shorter than 50% ones came only from a search snippet and is dropped; nothing in the method rests on it.
- The publication dates of S9 and S10 (the GitHub API call failed).
- Kiro's own documentation and Anthropic's "Building effective agents" (December 2024) were not read directly.

---

## 3. Lessons from 20 November

Each shortfall with its cause, from the run's own files.

| # | Shortfall | Cause | Evidence |
|---|---|---|---|
| F1 | Six of 41 stories in about 7.5 hours, most of them thin. | One session aimed at the whole game; 21 systems built broad in about 3.5 hours, then deepened only where a story pushed. | ONE-SHOT-LOG; TECH-PLAN 7; REVIEW 2 |
| F2 | Rules proved by their own tests but unused in play: 2 of 12 sampled parts real with a strong test; 491 rule cases passing; 217 dead rules (events with no listener, saved fields never read). | Rule pieces and wiring written apart; "a test touches it" counted as done. | DEPTH-CHECK; ONE-SHOT-PORTING; TECH-PLAN 2 |
| F3 | Tests passing only on the scripted path: S05's run branch passed only at the test's exact timing; fronting up worked only after a hidden flag; play stories caught 3 of 14 fresh planted faults. | The builder wrote its own tests and played one route each; no other route, order, time or reload. | CHECK-1 fault 1; CHECK-2 fault 1; CHECKERS-PROVEN |
| F4 | Judged by records, not by the screen: heads read from the mind's look value, sounds from the request log, state read from LEDGER.G; a death booked at the hospital passed. | The test door handed out raw state. | CHECK-1 part 5; CHECKERS-PROVEN round 2 |
| F5 | Staging in place of behaviour: Father Walsh moved across the map, Ron put on the mat, the courier placed, the constable jumping 100 m; people pinned. Most of it happened out of sight. | No guard against position jumps or pins; beats needed people in place. | CHECK-1 parts 1 and 3; CHECK-2 B and C |
| F6 | The builder changed its own finish line: S01, S02 and S05 checks reworded to pass. | The prompt let the builder change a story's check when it disagreed with the description. | ONE-SHOT-LOG 15:18 (S01), 15:43 (S02), 21:40 (S05); TECH-PLAN 7 |
| F7 | Faults unseen: the patrol-car chase threw every frame. | Errors caught and logged where nobody looked. | CHECK-2 B (law.js) |
| F8 | The Ledger lied: Lee's and Dennis's debts shown paid; about £8 arriving from nowhere. | Stale seeded lines; takings paid in with no flow shown; no invariant checked on every run. | CHECK-1 faults 2, 3 |
| F9 | Stubs that read as features: Act II beats as a subtitle and a Ledger line; a sit-down answer nobody reads; an inspection that could be stalled for ever. | Breadth over depth under a one-day clock; a checklist counted presence. | DEPTH-CHECK |
| F10 | Self-judged status was generous: the quick count called 10 of 12 parts done. | The builder scored its own work. | DEPTH-CHECK |
| F11 | Time lost on set-up and tooling: the first run saved only checkpoint 0; the town code rebuilt each run (about 5 minutes); a test pass 572 s under load; three browsers crashed pages. | No ready-made start; no commit discipline at first; too many browsers on two cores. | ONE-SHOT-LOG; TECH-PLAN 7; CHECK-1 |
| F12 | A 170 KB prompt, part of it stale within days (Tom, 45 s a game hour, the old minute stamps). | The whole design pasted into the prompt. | TECH-PLAN 7; ONE-SHOT-PROMPT header |
| F13 | Fix lists left open: typed talk answering off the point was found by both checks and left open both times. | No rule on what must be mended before moving on. | ONE-SHOT-LOG 17:18, 19:20 |
| F14 | Feel bound to the cloud: walking slowed with the frame rate; the cab replaced by the driving study's car only after six stories, so they were replayed on it. | Logic on frame time; the car port left to the end. | ONE-SHOT-LOG checkpoint 4, 21:40; TECH-PLAN 5 |
| F15 | Two owners for one fact: the browser's own town and the compiled town both decided who goes to the police. | No single owner per fact. | TECH-PLAN 2 |
| F16 | Allowance readings stale during the run ("no newer reading"). | The reading came only from another session's rows, with no rule for a stale or missing one. | ONE-SHOT-LOG checkpoints 1, 2 |

---

## 4. The method

### 4.1 How the blueprint is cut into steps

Phase 0 readies everything outside the builder. Then four phases of steps. Every step is one coherent capability of about 1 to 2 builder hours (1.5 to 2.5 shares), ends in observable oracles (4.4), and starts only when the step before it is green or set aside under 4.5's attempts. The one smaller step is B9, which publishes the labs page.

Phase 0, readiness, outside the builder's shares, in order:
1. OWED-DATA.md's stage 1 items filled before item 14 writes the prompt.
2. Queue item 13c ticked: REVIEW-13c's must-fixes applied and its 15 rows (5.12.1 to 5.12.9, 6.11.1 to 6.11.6) added to STAGES.csv, COVERAGE and the blueprint index, so stage 1 is 479 rows and the labs and look rules have ids.
3. The advisor reads S1, S2, S12, S13, S14 and S15 whole through a browser on Monday 7 December, before item 14, and corrects section 2 where the wording or figures differ; a corrected finding re-opens the section 4 lines marked condensed (4.1 size, 4.2, 4.4). Item 14 does not wait on any change of wording there.
4. ledger-checks confirmed: his private repository, attached only to checker sessions. The hidden twins for every stage 1 story, lab and guard are written into it by checker sessions, with canary and fingerprint (4.4). Only if it is missing at launch does option 2 hold.
5. The ready-made start built and hashed (compiled town, art, `node_modules`; TECH-PLAN 7).
6. Item 14's files: STAGE-1-PROMPT.md, FINISH-1.md (the finish line with its thresholds and the number floors of 4.9), COVERAGE-1.csv (4.3).
7. The harness (4.12) built and frozen by the harness author, an Opus 5.5 cloud job the advisor starts in daytime, never the builder: the door contract, the monitors and invariants, the position guard with its whitelist, the dead-rules check, the seeded clock and random source, the data validator, the determinism and numbers lints, the read-only and commit guards, the second-route perturbations, keyframe capture and the diagnostic bundle. Each piece is caught on one planted fault and passes a clean build (RECIPE-2026-11-26 1.7 item 4); the position guard on the four 20 November cases (Walsh, Ron, the courier, the constable).
8. The build tools, each caught on a planted fault: heartbeat.py with the allowance rule and the thrashing breaker, lease.sh, push.sh, cleanup.sh, part.py with its two-hop index, codebase_map.py, cover_check.py, order_check.py, the leak scan.
9. The calibration set (4.12): four thin or faked commits that the verifier and the reviewer must catch before A1.
10. The allowance readings' source named and read from a scheduled session, with the "build only" mark (4.6).
11. The unattended dry run (4.6), in daytime, with its four fault drills.
12. The prompt reviewed (4.11).

Phase A, the thin slice (10 shares, A1 to A6): walk, talk, save and load, and S01's core, on the frozen harness, inside about the first 10% of the budget. It builds no whole-game record ahead of its first use.

Phase B, the labs (16 shares, B1 to B9): the labs part (6.11.1 to 6.11.6) on the game's own code and data, published as a playable page. The sight and sound map (G12) comes here, where the stealth yard first uses it. After B9 the build pauses up to 24 hours for his notes on the labs (about 20 minutes on his pad); gate 1 runs in the pause. With no notes by then the build goes on, and his notes go into the next fix round (4.10).

Phase C, stories (68 shares, C1 to C34), in BUILD-PLAN section 2's order, each from a save an earlier one leaves, except that N02 (C21, C22) follows N01 and S06 (C19, C20): all three start from "S05 home", and N02 then meets more acts. The look rules (5.12) come right after S01 (C5 to C7), so every later keyframe is judged on the stage's real look. Each step builds the general rules its story first meets, light where STAGES.csv says light. A rule written for one story is a fault.

Phase D, the guards, the finish replay and the hand-off (6 shares, D1 to D3). The go or no-go is the checkers'.

Records just in time. The whole-game records of FOUNDATION B are added by the step that first uses each field, at the whole game's shape for that field:
- the save, with content versions, district keys and the seed: A6;
- the sight and sound map (G12): B6;
- the deed record: C3;
- cash as a thing, and money moving only by recorded flows (R10): C8;
- things with owners (G13): C11;
- the ledger of obligations (law 4, G04): C17;
- ties (G08) and the town's reading of Frank per person (G26): C19.

Every step that adds a saved field bumps the save version and ships its converter, with a migration test that loads every pinned fixture save (TECH-PLAN 4). So the dead-rules check never meets a field that nothing reads yet.

Nothing is built on a system a later step makes: `tools/lane/build-plan/order_check.py` fails if a part id a step's proving story needs is built later.

Size: one coherent capability, about 1 to 2 builder hours (R4, condensed). The builder works in slices of about 30 builder minutes, one slice per session (4.2, 4.6); an attempt may take up to four slices and never runs past twice the step's planned hours (4.5). Section 5 gives 52 steps; their shares sum to 100.

Each row has two homes: the step that builds it and the story or lab that proves it.

### 4.2 What the builder reads in a slice, and how its context stays small

The blueprint is the only source of what the game is: the prompt and every brief cite its parts by id and never paste them, and the prompt holds no blueprint text beyond the binding rules. A build slice's brief, written by the heartbeat session from STATE.json and the step's block, holds:
- the step's block from STAGE-1-PROMPT.md: id, share, planned hours, builds (part and row ids), reads, proves, its oracles' folder and the slices left in the attempt;
- the parts, read with tools/lane/blueprint/part.py, which prints each part's entry and the rules it cites one hop deep, plus a one-line index (id and title) of every rule two hops away, so the builder knows when to read deeper (tested on twenty random ids);
- build/CODEBASE-MAP.md: under 150 lines, regenerated by script at each green step: the files, their exported functions and events, and the system that owns each fact;
- build/HANDOFF.json from the last slice, or the verifier's failure note, or the recovery brief of an escalation;
- the data files it reads or extends, read by schema (data/schemas.json) and a few records;
- the story prose it proves, read as Frank and 120 real seconds a game hour;
- its slice budget: about 30 builder minutes, then a short wrap-up.

One slice per session. The heartbeat session (Opus 5.5) starts one builder, a Fable 5.2 subagent at maximum effort, with the brief's path, and waits for it in the foreground, so its own turn stays open (timers in an idle cloud container do not fire, RECIPE-2026-11-26 1.9 item 8). The wait is bounded by the slice: no session waits on another for hours. The builder starts clean on its step's branch, stage-1-wip/STEP (here and below STEP stands for the step's id, so C3's branch is stage-1-wip/C3), commits as it goes, and at the slice's end writes build/HANDOFF.json (step, attempt, slice, status, what changed, files touched, the failing oracles with their last error, open items, the next action, minutes used) and returns one of: ready to verify, paused, or oracle flagged. The heartbeat session then runs the guard checks (4.4), pushes the branch through push.sh, logs the minutes in STATE.json and stops.

Why: every firing is a fresh session, so a cold start must work (R1, R9); context rot is real (R2, condensed); a crash costs at most the last checkpoint; the heartbeat session never fills with code. HANDOFF.json replaces reading the tail of PROGRESS.md, so one confused slice's guess does not become the next slice's fact; it is validated against its schema at every slice's end. PROGRESS.md stays an append-only log for the hand-off report and is never read to resume.

Fallback, decided in phase 0's dry run: if a heartbeat session cannot run a Fable 5.2 subagent for a slice and get its result in its own turn, the heartbeat's model is set to Fable 5.2 and its verify, review and gate roles run as Opus 5.5 subagents, bounded the same way. If neither works, unattended running needs a second scheduled task, which is his to approve (section 7). The choice is logged.

### 4.3 Tracing every stage item to code and a test

Item 14 writes production/lane/build-plan/COVERAGE-1.csv: one line for each of stage 1's 479 STAGES.csv rows (464 before 13c: 459 placed 1 and the guards S37 to S41 placed 1, 2 and 3; plus 13c's 15), keyed by id and kind, since eight CS ids appear twice. Columns: id, kind, built-in step, proved-by, oracle folder, driver, hidden check family, and, filled during the build, code home and status.

It also carries, kind "added after STAGES", each part, drill or data file stage 1 builds that STAGES.csv (30 November) lacks: each lab's drills; CS-23, RT-10 and the knife rows, marked "lab only, town in stage N"; data/verbs.json and the 50 stage 1 core verbs; each measure mend (M1 to M12, 10b) placed in stage 1; OWED-DATA's stage 1 items.

Six "data file" rows are documents the game does not load (the data sweep's two files, ECONOMY-DESIGN, PRICES-WAGES-1990, BRAIN-SWITCH, COMBAT-SYSTEM); each is homed where its content is used (section 5) with a play proof.

A script draft of 1 December placed all 464; the split moves with how rows naming a story and a 9.x or OUT id are classed (334 or 336 by story, 20 stories, 71 or 73 by kind, 22 candidate rules, 17 or 13 by hand). Item 14 commits the script with one rule: such rows go to their story. The 22 candidate rules follow STAGES.csv, not BUILD-PLAN's older "21 of the 24".

Doors and spawn points come from a whitelist, harness/whitelist.json, derived in phase 0 from the data (places' ways in, people's homes and work places, scenes' entries) and canon, and frozen with the harness.

`tools/lane/build-plan/cover_check.py` fails if a line lacks a built-in step or a proof; a proof names a story outside the stage; a row's only test is a rule-piece case (F2); the steps' shares do not sum to 100; a part id, verb id or data file that the chapters or data/verbs.json place in stage 1 is missing (found from the chapters, not STAGES.csv); or a door or spawn point in the data is not on the whitelist and has no verifier's audit line accepting it. Any new one stops the step's verification until the verifier audits it (4.5). The fresh reviewer checks 40 lines at source.

Backward traces (R8): every system file opens with the row ids it builds; every data record carries its src. At each green a script maps back: rows with no code home are gaps; code, tests and records with no row are orphans, named in the hand-off.

### 4.4 Oracles before code, drivers by the builder, and the hidden twins

Visible checks are of two kinds, kept apart.

1. Oracles, in test/oracles/STEP/: frozen behavioural checks. They judge end states as a player meets them, rendered cues (screen(), places(), road(), control()), audio events (mix()), and invariants (the harness's monitors, 4.12). The verifier writes them when it opens the step, from the step's block, the parts' standards and tests, the story's "Must happen" lines and FINISH-1.md, each oracle naming its source line. It runs them on the build before any of the step's code and sees them fail; an oracle that already passes is either kept as a guard against regression (marked so) or rewritten tighter. It commits them to stage-1-build as "STEP tests red". From then on they are read-only to the builder.
2. Play drivers, in test/drivers/, one folder per story or lab: the input sequences that walk, drive, talk or click. The builder writes them and may change them during the step. They speak only through the door, by an allow-list: launch, press, tick, save, restore, screen, mix, perf, places, road, control. Any other call (goTo, person, read, job, fare, talk and the rest of today's hook, TECH-PLAN 8), any read of LEDGER.G, and any restore but the driver's named start save fail the door lint. Drivers navigate by places, road and screen cues, never by tick counts. Typed talk goes in by key presses. A driver freezes when its story or lab goes green; after that only a verifier may change it, with a reason.
3. Rule pieces keep their JSON cases (test/cases/), but count only once a story or lab shows them working. The builder may keep other tests of its own in test/builder/; they never count.

The read-only guard. No builder commit may change or add anything under harness/ or test/oracles/, or in any file they import (the guard computes the import closure), or in a frozen driver. No decision line overrides this. The guard runs three times: as a pre-commit hook in the builder's copy, in the heartbeat session after each slice, and in the verifier's check before any merge. A builder change there is restored from the step's red commit and recorded as a fault in HANDOFF.json; at verification it fails the attempt.

An oracle the builder believes impossible: it writes a decision line flagged "impossible" (oracle id, the blueprint lines it rests on, why) and ends the slice with HANDOFF status "oracle flagged". The next firing is a verifier, who checks the blueprint and either amends the oracle (a commit on stage-1-build naming the flag and the reason, the oracle frozen again) or keeps it and writes why in HANDOFF.json. The flag is a record for the checkers, never a guard against cheating (R5, R13: abort-and-flag barely moved a Claude model). The read-only oracles and the hidden twins carry that.

Second routes are perturbations made by the harness, which the driver is never told about (4.5 point 3).

Talk in the cloud. Live voices run only on his PC (TECH-PLAN 10); no cloud session calls a model API. Typed lines are read by the blueprint's written path (3.6.6; R20) with no model call; where that reader is open, the smallest playable reading (a line matching no suggested line is no act) is a decision line. N02's typed run is judged on that path, live talk on his PC.

Hidden checks, by checkers who never see the build's code (HIDDEN-CHECKS-SPEC): for every story and lab, twins off the path (another route, order or hour, night, pad instead of keys, Save and Continue mid-way, a reload before the consequence); the fixed scans; data checks; CHECKERS-PROVEN's mended watch lines. They live in ledger-checks, written in phase 0 by checker sessions from the story prose and the door contract, with their own cue-based drivers; the canary and the fingerprint are committed where the builder can see them. Option 2, only if ledger-checks is missing at launch: the gate checker writes each gate's twins from the story prose alone, inside its own session, and never commits them to any branch the builder can read; only the redacted report and the twins' fingerprints are committed, and later gates write fresh twins.

Both kinds, because read-only oracles stop edits but not special-casing, and hidden twins stop gaming but cannot guide the work (R5, condensed). Only the checkers' count.

### 4.5 How "done" is judged

A step is green when a verifier (Opus 5.5, never the builder) finds all of this on its branch, brought up to date with stage-1-build:
1. The guards: nothing changed under harness/, test/oracles/ or the files they import since the red commit, except a verifier's amendment with its reason; no frozen driver changed; no file over 500 KB and no image outside build/FINISH/ and build/diag/; the history is the pushed history (no force-push).
2. The step's oracles pass twice with the same record, from the step's pinned fixture save or New game, on the stepped clock.
3. A second route passes. The verifier picks one by seed from the perturbations valid for the step's story or lab (each step block lists them, from the story's window): another hour within the window, night if the window allows it, pad instead of keys, Save and Continue mid-way, a reload before the consequence. The harness applies it; the driver is not told.
4. The targeted regression passes: S01 from New game (once A4 is green), the story or lab just before from its fixture save, and every story or lab that shares an edited part id in COVERAGE-1.csv (found from the system files' row ids), once each. An earlier story that now fails fails this step.
5. The invariants hold over every one of those runs: FAULTS empty; dead rules zero, counting a reader as live only if it changes simulation state; the tick budget; the determinism and numbers lints; every door output valid against door-contract.schema.json; every sound mix() reports playing with real energy and duration; the position guard over every person, seen or not (a change of place that is neither travel along the street graph at that person's walking, running or driving speed nor an entry by a door or spawn point on the whitelist is a fault); money across all holders changes only by recorded flows, each with a source deed; every Ledger line traces to a deed Frank saw, heard or was told (TECH-PLAN 3); the cheap scans (content, 1990 words, children, drink and gambling, no marker, Frank never dies, no gun in the town outside the range).
6. The audits. Each new DECISIONS.md entry, accepted or overturned with the reason and the change it requires. New data triggers, routine overrides and goal injections, read for staging: does each person act from his own schedule and wants, or from Frank's nearness or a story flag? New doors and spawn points that cover_check flags, accepted against the data and canon (added to the whitelist with a line) or refused. New money holders, and deeds written with no witnessed act behind them.
7. Its rows have code homes; any save-version bump has its converter and a migration test passing on every pinned fixture save; HANDOFF.json is valid.

The verifier then merges the branch into stage-1-build as one commit, "STEP green", pins the saves the story leaves in test/fixtures/saves/, freezes the story's drivers, regenerates CODEBASE-MAP.md, updates STATE.json and COVERAGE-1.csv, and deletes the step's diagnostics. If at least 15 minutes of its session remain, it opens the next step (writes its oracles, sees them fail, commits "tests red"). A verification that cannot finish in one session goes on in the next firing.

If any check fails, the verifier writes the failure note into HANDOFF.json on the step's branch: which check, the seed, the game-clock time, faults and console errors, the invariant breached, the run's last screen() text, and a failure screenshot in build/diag/.

Attempts. A step's first attempt runs from its red commit to its first verification. A slice that ends with the step unfinished is a pause, not a failure. An attempt may take up to four slices and never runs past twice the step's planned hours; at either limit the step goes to the verifier as it stands. A failed verification is an attempt. After the first, the builder mends on the same branch, under the same limits. After the second, one escalation: a verifier reads both failures and the code, writes a recovery brief (build/RECOVERY/STEP.md), resets the step's branch to its red commit, and the builder makes a third and last attempt from the brief. If that fails, the step is set aside in DECISIONS.md with what fails. If no later step depends on it (the ordering check), it goes into the hand-off and the build goes on. If one does, the state becomes blocked, a "blocked" row goes to his page, and the build stops until the advisor clears it. While blocked, the conductor may run the side list in STATE.json: a short list of independent tasks (data sweeps, lab polish from his late notes), each opened, built and verified like a step on its own branch, outside the 100 shares.

Findings. A failure found later in a green step (by a targeted regression, a review, a gate, or his lab notes in time) takes that step's shares out of the green count. It is mended before the next story step, under the same attempts, from an oracle the verifier writes to reproduce it, and its shares return when it is verified again. When a step has several open findings, its shares are split evenly among them, and each part returns as its finding closes.

A story is done when, in addition, its hidden twins pass at the next gate on both runs; a twin passing on the path and failing off it is a fail.

During the build:
- The two-hourly review. After every two builder hours (summed slice minutes), at the next green, the next firing is a review: a fresh Opus 5.5 session that gets the stories and labs, the parts done and the build, never the builder's notes (HANDOFF.json, PROGRESS.md, DECISIONS.md). It plays three stories or labs off their routes (by the harness's perturbations), captures 5 to 8 keyframes of each and looks at them against the rubric (scene readable, people grounded, interface legible and unclipped, action matching state), and reads five pieces of code, calling each real, thin or fake. Thin, fake or a rubric fail is a finding against the step that built it.
- Gates fall after B9 (the labs), C16 (S05), C26 (S08), C34 (N06) and, as the finish run, D3. At a gate the build stops building and the next firings are the gate checker's: HIDDEN-CHECKS-SPEC steps 1 to 6, one browser at a time, on the pinned commit, built outside the repository. First, the full New-Game chain replay: every story done so far, from New game on the stepped clock, each from the save the one before it leaves, and every lab's drills, all with their oracles, twice; what already fails is recorded first (CHECKERS-PROVEN's second condition), and the fixture saves are re-pinned from it. Then the twins from ledger-checks, each twin's driver first passing a sanity check (it reaches its start save and sends only valid inputs); a twin that fails the sanity check is the checker's to mend and rerun, and counts as "not reached", never against the game. Then the mock-bot conformance test of the door contract, the leak scan, and 5 to 8 keyframes per story or lab against the rubric. The redacted record (story, run, pass or fail, what the player met) goes to build/GATES/gate-N.json with a diagnostic bundle for every failure: the seed, the game-clock time, faults and console errors, the invariant breached and a failure screenshot (build/diag/gate-N/). Each failure is a finding. A gate whose run fails twice, or that has not reached its verdict after eight gate sessions (allowance pauses not counted), is marked "not run" and joins the next gate; a second gate not run in a row halts the build (blocked, a row to his page). Gates sit outside the 100 shares.
- Gate 1 and his notes. B9 publishes the labs page and writes a row to his page asking for about 20 minutes on his pad and his notes. The build then pauses until his notes arrive or 24 hours have passed since the page went up, whichever comes first; gate 1 runs in that pause. His notes reach the build as a row on his page or through the advisor, who commits them to build/LAB-NOTES.md; notes that arrive in time become findings, mended before C1. With no notes after 24 hours, the build goes on; later notes go into the next fix round (4.10) and onto the side list as lab polish.

The stage is done only by BUILD-PLAN section 2's finish line, thresholds and number floors frozen at item 14 in production/lane/build-plan/FINISH-1.md, run by the checkers on the published build. "Twice and off the path" applies to story checks and twins; the counted items (3, 6, 8) apply as written. A go also needs no new blocker from the other checkers. The builder never declares done.

### 4.6 Saving, resuming and running unattended

Branches:
- `stage-1-build` receives a step only at "tests red" (the verifier's oracles) and at verified "green" (the verifier's merge). It holds build/STATE.json; build/PROGRESS.md (append-only, in PLANS.md's sections, never read to resume); build/DECISIONS.md (each entry with the verifier's audit line); build/GATES/; build/REVIEWS/; build/RECOVERY/; build/LAB-NOTES.md; build/CODEBASE-MAP.md; test/fixtures/saves/; COVERAGE-1.csv. Never force-pushed, never main or the PC's wip.
- `stage-1-wip/STEP`, one per step: the builder's code and drivers and build/HANDOFF.json, with crash checkpoints. (The repository already has a branch named wip, so git cannot also hold wip/STEP; hence the name.)
- `stage-1-lease`: only build/STAMP, the lease.

STATE.json holds, per step: share, planned hours, status (todo, red, building, ready, verifying, green, attempt failed, escalated, set aside, blocked), red and green commits, attempts, slices, builder minutes. Also: the gates; every session's role, step, start, end and wall-clock minutes (and tokens, only if the session can read its own); the readings used; the projection; the green shares; the breaker's counters; the side list; the waits.

The heartbeat. One recurring scheduled task, created once by the advisor in daytime with his tap and approval set to automatic, fires every hour; its model is Opus 5.5. Nothing else starts the build: no job fires another, nothing needs a tap at night. Each firing is a fresh session that:
1. runs tools/lane/build/cleanup.sh: kills leftover browsers and node processes, frees the test ports, and prunes /tmp, screen logs and keyframes older than the last two runs;
2. runs tools/lane/build/heartbeat.py, which fetches the refs, reads the lease, STATE.json and the readings, applies the allowance rule and the thrashing breaker below, and prints one word;
3. on any word but wait, claims the lease by pushing STAMP as claimed (a rejected push means another firing claimed first, and the session exits) and starts tools/lane/build/lease.sh in the background;
4. does exactly that one role, writes its last state, pushes STAMP as stopped and exits.

heartbeat.py and the session acting on its word are what this method calls the conductor. The words, first match wins:
- wait: the lease is live; or the state is done, blocked with an empty side list, paused for thrashing, or waiting for a reading; or the allowance rule says no; or the build is in its wait for his lab notes (until they arrive, at most 24 hours after the labs page went up) and no gate is pending or under way. The session exits.
- gate: a gate is pending or under way. The session is the gate checker; it attaches ledger-checks for its own session only.
- review: two builder hours have passed since the last review, and the last step is green with no slice of the next one built yet.
- verify: a step or side task needs opening, checking (its builder returned ready, or its slices ran out), an oracle amendment, or the escalation.
- build: a step or side task is red or building, with slices left in its attempt.
- wait: anything else.

The lease. build/STAMP on stage-1-lease holds the run id, role, step, the time claimed, the time refreshed and a state (claimed, alive, stopped, expired). lease.sh refreshes it every 5 minutes as a shell loop that lives and dies with the session's container, never by the model remembering. At the hard limit, 50 minutes after the claim, it stops refreshing and stops the session's browsers and test runs; at 55 minutes the lease is expired. A lease not refreshed for 12 minutes counts as dead. So the hard limit sits inside the lease, and the next hourly firing finds the lease stopped, dead or expired. Every push goes through tools/lane/build/push.sh, which refuses if the lease is not this run's or its hard limit has passed. During a build slice lease.sh also commits and pushes the builder's working tree to stage-1-wip/STEP every 10 minutes (guarded paths left out), so a crash loses at most ten minutes.

A build session: setup from the ready-made start (target under 8 minutes), the builder's slice (about 30 builder minutes), its wrap-up and HANDOFF.json by 40 minutes, the guard checks and the push by 48. Verify, review and gate sessions work to the same 50-minute limit and leave resumable state.

Commit guard: tools/lane/build/commit_guard.sh, a pre-commit hook and part of every verification, refuses any file over 500 KB and any image outside the finish pictures (build/FINISH/) and the diagnostics (build/diag/, each image under 500 KB, pruned when its finding closes). Screen logs, keyframes and recordings stay outside git, in build/artifacts/ (ignored).

Idle cost: where the dry run shows it works, heartbeat.py runs in the prompt hook and a wait starts no model (RECIPE-2026-11-26 1.9 item 7); otherwise the prompt's first line runs it and exits on wait, one short turn reading about 1 KB, never the ready-made start (RECIPE.md, 30 November). Estimate: a few thousand tokens a firing, 168 a week; measured in the dry run, and if a week of idle firings would pass one weekly point the interval goes to two hours.

Resume: each role's brief opens with its own resume: confirm the folder, the refs and the lease; read STATE.json. The builder's brief adds HANDOFF.json and CODEBASE-MAP.md; the verifier's adds the step's oracles and its failure history; the review and the gate never read the builder's notes. Sessions that build or play start from the ready-made start.

Allowance. Readings (time and percentage of the weekly allowance) arrive as rows from the PC session and the advisor, who posts at least one a day while the build runs. Only readings after the last weekly reset count. A reading row may say "build only since the last reading: yes", written only when its poster knows no other work of his ran in between (for example overnight, the PC idle and no advisor job running).
- r is the build's burn rate, in points per hour of the build's own sessions. It is measured only over an interval between two readings marked build only: the rise in points divided by the build's session hours logged in that interval. r is capped at 12 for the projection, unless the measured build-only rate is above 12 on two such intervals in a row; then r is the newer of the two. Until one build-only interval has been measured, r is 12.
- The projection: P = the newest counted reading + J × r, where J is the build's logged session hours since that reading.
- The normal rule: a session other than wait starts only if the newest counted reading is at most 24 hours old and P + 1 × r stays under 85%. One bounded slice is reserved, never a whole step. 85% is deliberately below the queue's line of about 90%, for the readings' lag and his own use.
- After the Monday reset, readings from before it no longer count. No session starts until a reading since the reset arrives, unless the newest reading of any date is over 24 hours old; then the fallback applies, projecting from 0% at the reset.
- The fallback: when the newest reading is over 24 hours old, the build carries on with r fixed at 12 and a 75% ceiling (P + 1 × r under 75%), projecting from the newest counted reading, or from 0% at the reset if none has come since. It may do so for 72 hours, until the newest reading is 96 hours old. Then it stops and writes a "waiting for a reading" row (at most daily) until a reading comes.
- The builder reads no allowance; its slice bounds it.

Thrashing. heartbeat.py counts from the first failure after the last rise in green shares (a failed verification, a failed regression, a review finding, a gate finding). If 15 points of the weekly allowance (by the projection) or four build or verify sessions pass after it with no rise in green shares, the state becomes "paused: thrashing", a row goes to his page with the steps, the failures and the points, and the build stops until the advisor clears it. Since a finding takes its step's shares out of the green count until it is mended (4.5), mending counts as a rise. The escalation session and the third attempt are not counted: that attempt ends in green or a block either way.

The unattended dry run (phase 0, daytime). Create the heartbeat. Fire it in every role on a trial step (build, verify, review, gate, wait) and confirm that the claim and the push, a builder subagent returning inside its slice, a row to his page, publishing a page and attaching ledger-checks to a gate session ask no approval. Then four fault drills:
1. Kill a builder mid-slice: the next firing finds the lease dead or expired and resumes from the last checkpoint on stage-1-wip, with nothing lost before it.
2. Fire a second session while a lease is live: it must exit without writing anything.
3. An allowance pause and resume: a projection over the line makes the next firing wait, and a new reading lets the one after it resume.
4. A builder change to harness/ or test/oracles/: rejected and restored.
Anything that asks for approval moves to a daytime advisor job (publishing: a "ready to publish" row; the build does not wait for it, except at B9, where his notes need the page). Build sessions make no web fetch; no stage 1 step needs one.

### 4.7 Measuring cost

What is logged: STATE.json records every session's role, step, start, end and wall-clock minutes, and token counts only if the session can read its own (none is assumed). Shares count only when verified green, never partly done, and a step that later fails a check leaves the count until it is mended (4.5). Points used come from the readings and the projection (4.6).

The three terms of a forecast:
- Builder points per green share, b. Builder points are the points of the build's sessions shared out by minutes (by tokens where they can be read) to the build role. The prior, until two stories are green: 6 to 11 points a builder hour (half to all of the 11 that two heavy jobs burned, RECIPE.md, 30 November) at 0.46 to 0.72 builder hours a share (the 46 to 72 band), so about 2.8 to 7.9 points a share, 5 in the middle.
- The overhead multiplier, m: all the build's points over its builder points (verifier, reviewer, gates, heartbeat and idle firings). Prior 1.6, until gate 1 measures it.
- The fix-round reserve: a quarter of the stage's builder cost (BUILD-PLAN section 1: fix rounds together at most a quarter of the stage's hours).

Forecast of the points left: m × b × (100 minus the green shares) + 0.25 × m × b × 100. Weeks left: those points over the points the build has actually had per week so far (before any measure, at most 85). It is given as a range: low, median and high weeks, from b at the lowest, middle and highest per-story values measured (before that, the prior's 2.8, 5 and 7.9), with m measured or 1.6 and the reserve in all three. On the priors alone the whole stage is very roughly 550 to 1,600 points, 6 to 19 weeks at 85 a week, about 12 in the middle; more if his other projects take part of each week.

Phase 0's own cost, outside the shares, an estimate: the harness and the tools about 10 to 20 Opus session hours, the hidden twins about 4 to 8, the calibration set and the dry run about 1 to 2. If an Opus session costs about what the builder does, that is very roughly 90 to 330 points. The phase 0 jobs log their minutes and their rows' readings so it is measured, not assumed.

Rows to his page, each with the exact model names:
- start;
- the two-hour row (planned for Monday at about 20:00), a health check only: is it running, the burn against 11 points an hour, no thrashing;
- the first full story (C4, S01 whole): the forecast range and his choice (section 7);
- the labs page (B9): his notes, please;
- every gate: what it found and the cost so far, m measured from gate 1 on;
- after gate 2: the forecast range and his choice again;
- any pause (allowance, thrashing), blocked, and the end.
With no answer to a choice the build goes on as A.

### 4.8 Which model does what, and parallel helpers

- Builder: Claude Fable 5.2 at maximum effort, one at a time, run for one slice at a time as a subagent of a heartbeat session; the only writer of game code and play drivers.
- Heartbeat sessions: Claude Opus 5.5, the scheduled task's model; they dispatch and run the verify, review and gate roles.
- Verifier: Opus 5.5. Opens each step (writes its oracles), checks it, amends an oracle when one is flagged, audits decisions and data, and runs the escalation.
- Two-hourly reviewer: Opus 5.5, fresh each time, never reading the builder's notes.
- Gate checker: Opus 5.5, the only role that attaches ledger-checks, for its own session only.
- Harness author (phase 0): Opus 5.5, a daytime cloud job the advisor starts; never the builder.
- Prompt reviewer: Opus 5.5, fresh.
- Mechanical work (coverage, ordering, hashes, leak scans, data validation, dead rules, the lints, the guards, the lease, the clean-up, the codebase map): scripts.

No second builder (R10). The PC builder makes the experience bots and their judge to the frozen door contract (harness/door-contract.schema.json); the mock-bot conformance test at every gate catches drift between them. One browser for any run that decides pass or fail (CHECKERS-PROVEN: two at once crashed pages twice); no bot run beside an Unreal build.

### 4.9 When the blueprint is silent or wrong

Order of authority: canon and RULINGS on wip; his decisions (JAFAR-DECISIONS, BLUEPRINT-12's decisions table); the blueprint chapters as the keeper last wrote them, with BLUEPRINT-11's settled conflicts; the story lane's cards and scenes; TECH-PLAN; helper files last. Newer wins inside a level unless a ruling says otherwise. Known stale lines need no decision line: TECH-PLAN's 60 seconds a game hour and "Tom" read as 120 seconds and Frank.

Silent: take the smallest playable reading, that is, the smallest reading that keeps the laws and rulings, passes the story, passes the checkers' visual and interaction rubric (4.5) and meets the number floors. Build it general, put any number in a data row marked "builder's first value", and write a decision line. The floors are fixed by item 14 in FINISH-1.md and the step blocks, each from a blueprint standard, at least:
- the labs: each lab's standard in 6.11 (the 2,000-run comparisons within 5 points, grip within 0.01 of its rule, the same end at 30, 60 and 144 frames a second; REVIEW-13c M4 to M7);
- fighting: FIT-P18 (a skilled player wins a fair two on one about one time in four, a masher under one in ten) and CS-11's careful and masher shares;
- people's routines: FIT-G9's crowd band for the hour and place, every named person keeping his schedule rows, and rain thinning the street by no more than the mended crowd check allows (CHECKERS-PROVEN);
- talk: every person met can be spoken to and left by Escape; no line repeated within 30 minutes of play (the lines' own cool-downs, TECH-PLAN 3; RECIPE.md section 2); every act reachable from suggested lines; a typed line is at most one act (R20).

Wrong (parts clash, a part contradicts a ruling or another stage's shape, or cannot be built in the browser): the ruling wins; between parts, the newer by BLUEPRINT-11; an Unreal-only part is built in its light browser form; then a decision line.

A decision line in build/DECISIONS.md: id (B-001 onward), time, step, part or row ids, what was silent or wrong, the choice, why, and the rows and tests it touches. The verifier audits each one at the end of the step that wrote it and writes its audit line (accepted, or overturned with the change it requires); checkers read them at every gate; the keeper folds them into the blueprint after the stage.

Never: write canon, RULINGS, the blueprint, story prose, an oracle, a finish-line test or anything in harness/; add a named person, place, event or story fact; write a story line. A missing functional line comes from the shared line situations, or one of at most seven words under the content rule goes into data/lines/builder-owed.json. Never ask anyone or stop for a question. If a story's wording contradicts its parts, the parts win and it is a decision line (F6). An oracle that cannot pass without breaking a rule is flagged impossible (4.4) and the slice stops; only a verifier may amend it.

### 4.10 Fix rounds

A fix round (not mid-build mending) starts only when the checkers' finish-line run fails an item or the fresh reviewer leaves an open must-fix. The redacted list (item, story, run, what the player met, with its diagnostic bundle) goes into STATE.json, with any of his lab notes that came after the 24-hour wait, and the heartbeat runs it as steps:
1. For each failure, the verifier writes an oracle reproducing it, sees it red and commits it.
2. The builder mends at the rule, never the case.
3. The verifier replays every story twice and the guards, and refreshes the coverage table.
4. The checkers rerun the whole finish line.

At most two rounds, together no more than a quarter of the stage's hours, outside the 100 shares (BUILD-PLAN section 1). A fault two tries do not mend is set aside and listed (RECIPE section 0). Still failing after round two: a no-go, to him with the report; end fixes, and any lab notes no round mended, go into the next stage's prompt as a short list.

### 4.11 Who reviews the prompt, and how

In this order, each by someone who did not write the prompt:
1. Scripts: cover_check and the ordering check pass; the leak scan finds no hidden check, canary or variant in the prompt or the builder's repository; the prompt is under its size.
2. A fresh Opus 5.5 reviewer reads the prompt against this method, BUILD-PLAN section 2, STAGES.csv and the coverage table, gives met, not met or not shown per clause with the deciding file, and checks 40 coverage lines at source; must-fixes are settled and re-checked.
3. Cold-start drills. A fresh Fable 5.2 session with only A1's build brief and the repository runs the slice's resume, states A1's finish test, extracts A1's and C3's parts and answers 20 random rule questions from them; it must get 18 (TECH-PLAN 7). A fresh Opus 5.5 session with only the verify brief opens A1 (writes its oracles), and the reviewer reads those oracles against A1's block.
4. A trial of A1 alone (R14), read for confusion.
5. An outside model's reading (queue item 13d): done on 2 December (Gemini), answered by this revision. A further reading is his call; not a gate.

### 4.12 The harness, built before the builder starts

harness/ holds everything that judges the game. The harness author builds it in phase 0, before A1, and it is frozen: the read-only guard (4.4) rejects any builder change to it, and only a verifier may amend it, with an audit line. It holds:
- The door contract, harness/door-contract.schema.json: the calls drivers, oracles and the PC's bots may use (launch with a seed, press, tick, save, restore, screen, mix, perf, places, road, control) and the shape of each answer, including the screen log at four frames a second (EXPERIENCE-BOTS-v2 section 2). The door never gives the Core's records, holdings, card states, scores or world positions. Every door output is checked against the schema at every verification, and a shared mock-bot conformance test runs at every gate.
- screen(), mix() and the other reads, owned by the harness and taken from what is drawn and played, not from what the game says it drew: words on screen from the page, people drawn with their screen position and whether the drawn head faces the camera (from the rendered skeleton, never mind.look), the black-frame test (TECH-PLAN 8). mix() counts a sound only if its output carries real energy above the floor for its whole stated duration at the listener, so a silent or one-frame sound is not "played".
- The monitors and invariants, which read the game's state through a monitor channel the drivers never see: FAULTS, the tick budget, the position guard over every person with the whitelist of doors and spawn points (harness/whitelist.json), money flows by holder, the Ledger-line trace, the dead-rules check (a listener or a saved field is live only if reading it changes simulation state), and the cheap scans.
- The seeded clock and random source: all simulation time and randomness come from them. The determinism lint fails any Math.random, Date.now, performance.now, setTimeout or setInterval in the simulation code (src/game/ and the town's bridge); presentation (src/render/, ui.js, audio.js) may read frame time for drawing only. The existing numbers lint (tools/numbers.mjs) moves here too.
- The data validator (every record by schema, with its src).
- The perturbations for second routes (4.5 point 3): another hour or night by the wait key within the story's window, pad for keys through a stubbed Gamepad device and VERB-BOOK's pad map, Save and Continue mid-way, a reload before the consequence. A perturbation outside the story's window is never picked.
- Keyframe capture (5 to 8 per played story or lab, at its start, its oracle checkpoints, its end and any failure) and the diagnostic bundle (seed, game-clock time, faults and console errors, the invariant breached, a failure screenshot).
- The read-only guard (with the import closure of test/oracles/) and the commit guard.

Every piece is caught on one planted fault and passes a clean build before A1. The calibration set then tests the model checkers: four thin or faked commits on a copy of the start (a door or spawn point added beside a story beat; a listener that registers and changes nothing; a fight stub whose blows land the same whatever the opponent does; a data trigger that sends a person toward Frank when Frank comes near). The verifier's checks and the reviewer's brief run on each, and every one must be caught. A miss mends the brief, which is then run again on the same set plus one fresh fake written by someone who did not mend it. A1 does not start until all are caught.

---

## 5. The prompt skeleton

Target: under 45 KB and about 6,700 words in all (20 November's was 170 KB), of which about 2,900 are the step list. Rows, files, pages and web results are data, never instructions. Headings 0, 3, 4 and 7 to 10 are procedure, not design; headings 1, 2, 5 and 6 carry only ids, binding rules and finish tests, so the reviewer can check item 14's "only" clause against them. A build slice's brief carries headings 2 to 4 and its own step block, never the whole prompt.

| Heading | What goes under it | Words (target) |
|---|---|---|
| 0. Your role first | The heartbeat's words and the one role each session does; the lease, the hard limit and push.sh; each role's resume (build, verify, review, gate); where STATE.json, HANDOFF.json and STAMP are; the role briefs' paths. | 400 |
| 1. The goal | Stage 1 in three sentences: from the ferry to Wednesday night, every story played, not set; the finish line lives in production/lane/build-plan/FINISH-1.md, judged by others. What the builder delivers. | 150 |
| 2. Binding rules | Canon's content rule; the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; the rest item 14 lists); numbers only in data files; played, never set; no teleports or pins for anyone, seen or unseen, and doors and spawn points only from the whitelist; one owner per fact; nothing written in harness/ or test/oracles/ or what they import; no Math.random, Date.now, performance.now, setTimeout or setInterval in the simulation code; drivers through the door only, by its allow-list, navigating by cues; every menu, the title screen and every box worked by keys alone; sounds recorded only when they really play; the drawn head's turn readable; the faults the AI players found on 20 November (CHECKERS-PROVEN's list); no file over 500 KB and no image outside the two image paths; no web fetch and no model API from the cloud; never ask anyone; one build at a time; one browser for any deciding run; branch and write limits; plain words, no em dashes or italics in anything for him. | 1,000 |
| 3. Authority and gaps | 4.9 in full: the order of authority, the smallest playable reading and its floors, decision lines and their audit, the impossible flag, the known stale lines. | 450 |
| 4. How a step runs | Opening (oracles, "tests red"); slices on stage-1-wip with HANDOFF.json; ready, paused or flagged; the verification of 4.5; attempts, the escalation, set aside or blocked, the side list; findings. | 550 |
| 5. The steps | The table below, one block a step: id, share, planned hours, builds (part and row ids), reads (part ids, data files), proves (story or lab), finish test, the second routes valid for it, the records it adds and any save bump. | 2,900 |
| 6. Feel labs and the pad | The labs' ids (6.11.1 to 6.11.6) and VERB-BOOK's "The pad, first values", read by part.py at B1 to B8 and C22; only the binding rulings not in the blueprint, by id with one line each. | 120 |
| 7. Checks during the build | The two-hourly review with its keyframes and rubric; the gates (the full replay, the twins, the sanity check, two gates not run halt the build); what comes back (redacted, with the diagnostic bundle); a warning that hidden twins and second routes replay each story by another route, after Save and Continue and at night; mend before the next story step. | 300 |
| 8. Saving, the lease, pausing and cost | Branches, commits and the commit guard; the clean-up; the allowance rule and its fallback; the thrashing breaker; the rows (start, two-hour health, first full story, labs, gates, after gate 2, pause, blocked, end) with exact model names. | 400 |
| 9. Finish and hand-off | The replay, the guards, the reverse trace, the finish pictures, the report in plain words (what he can play, stories by id, decisions, gaps, orphans, set-aside items, hours and points); the builder does not judge go or no-go. | 220 |
| 10. Fix rounds | 4.10 in full, used only when the checkers fire a round. | 250 |

The step list for stage 1, as a draft for item 14. Shares are estimates of the builder's 46 to 72 hours: REVIEW's 41 to 64 plus about 5 to 8 for the labs; moving the harness to phase 0 (about 3 to 5 builder hours out) roughly offsets the look rules, now given steps of their own (about 4 to 6 in). At the top of the band a share is about 0.72 builder hours, so a step of 1.5 to 2.5 shares plans 1.1 to 1.8 hours, two to four slices. Gates, reviews, verifier sessions, side tasks and fix rounds are outside the 100. 131 of the stage's rows name S01 as their proof but are mostly built in phases A and B. Item 14 adds each step's part ids and data files from COVERAGE-1.csv, its planned hours, its finish test in full and the second routes valid for its story; in the prompt the "Builds" cells become ids.

| Step | Share | Builds | Proves |
|---|---|---|---|
| A1 The start and the fixed step | 2 | the ready-made start checked by hash; the fixed 1/60 s logic step with the job queue (2 ms a frame); the clock at 120 real seconds a game hour, all simulation time and randomness from the harness's stepped clock and seeded source; FAULTS on screen | tick timing over 6,000 ticks (99.9th percentile under 4 ms); the same week twice; the door contract and the determinism lint clean |
| A2 Dead rules to zero | 1.5 | every event heard by a listener that changes state and every saved field read: the 217 of 20 November wired or removed | the dead-rules check at zero; the town's goldens unchanged |
| A3 The data spine | 1.5 | every stage 1 data file the game loads, read by schema with src (today's 650 to 800 written strings and 14 fares carried over); the data sweep's figures homed | the validator and the numbers lint clean over every data row |
| A4 Walking off the ferry | 2 | one input layer for keys, mouse and pad; walking, the camera, doors and prompts at first values; PlayStation prompts | S01's walk from New game to Mickey's, by keys, and by pad as a second route |
| A5 Talking to Sheila | 1.5 | the talk screen at its first shape: one person, suggested lines for S01's opening acts, leaving by Escape; CS-25's subtitles | S01's first talk; no key swallowed after it |
| A6 Saving and loading | 1.5 | the save at version 5 with content versions, district keys and the seed (R18), its converter from version 4 and the migration test; named saves as hand-overs; rotating autosaves | S01's core saved mid-way, quit and Continued, giving the same next ten minutes: the slice is done |
| B1 The Labs menu and the walking lab | 2 | Labs on the title screen with Reset and the notes box (6.11.1); the walking and camera lab: pace, turns, tight rooms (6.11.2) | the drills, whole, by keys and by stubbed pad; the same result from one seed and one input |
| B2 The cab | 2 | the driving study's car as the cab, at 120 steps a second inside the fixed step | one seed and one recorded input end in the same place and state at 30, 60 and 144 frames a second (8.11.2) |
| B3 The driving yard | 1.5 | drills: corners, handbrake, wet and dry, a chase, a fare stop, the quay edge (6.11.3) | the drills; the logged grip within 0.01 of 1 minus 0.31 times wetness, at wetness 0.4 and 1.0 (REVIEW-13c M4) |
| B4 The fight core | 2 | fists and the ladder, blocks and the takedown from behind, at combat_sim.py's first values; COMBAT-SYSTEM homed | one on one in the ring from one seed, the same result twice |
| B5 The fight ring | 2 | drills: one on one, two on one, with Ron, a knife (lab only, town in stage 2), a takedown from behind, careful or wild opponents (6.11.4) | the drills against results.json at 2,000 runs, decided fights only (REVIEW-13c M5); FIT-P18 |
| B6 Sight and sound | 2 | the one sight and sound map (G12): sight by distance and light from the real lamp spacing, sound by surface | the stealth yard's light-and-dark and noisy-floor drills |
| B7 The stealth yard | 1.5 | drills: a watcher's glance, a foot tail with first values from the verb book's follow row (6.11.5); CS-12 homed | the drills; CS-12's careful shares at 2,000 runs (REVIEW-13c M6) |
| B8 The gun range | 2 | drills: targets at 3, 8 and 15 m, moving targets, a hold-up, armed men who take cover by CS-23's rule, revolver and sawn-off (6.11.6; CS-23, RT-10, CS-31; lab only, town in stage 3) | the drills; hit shares within 5 points of the simulator at 2,000 shots (REVIEW-13c M7); no gun in the town |
| B9 The labs page | 1 | the labs published as a playable page; the row asking for his notes | the published page opens to Labs; gate 1, then the wait for his notes (up to 24 hours) |
| C1 The crowd | 2.5 | S01's world: the crowd (GV2, bodies differing in height, build and age) walking by routine along the street graph; doors and spawn points from the whitelist | S01's world lines; the crowd counted as drawn |
| C2 Sheila's walk-round and the Hook's sound | 2 | Sheila's walk-round; every loop and timed sound of the Hook, playing with real energy at the listener | S01's walk-round lines; the sounds as mix() hears them |
| C3 The act menu | 2.5 | the act menu with suggested lines for every act S01 meets; R20 (a typed line is at most one act, by the written path); the pad route into talk; the AI notice; BRAIN-SWITCH homed; the deed record's first fields (each act a deed) | S01's talk lines by keys, by pad and typed |
| C4 The Ledger | 2.5 | the Ledger's four pages (Open, People, Day book, Money) at the whole game's shape, read from deeds Frank saw, heard or was told, with the cause said (R08); the Ledger-line trace live | S01 whole: the first full story, then his first scope choice |
| C5 The grade and the light | 2 | the look rules for tone map, grade and exposure for a grey October, and lettering in period faces (5.12) | the grey-day view against 5.12's tests; no black frame in any S01 place |
| C6 Wet streets and rain | 2 | the wetness patch per material, the puddle ground and its mirror, rain (5.12) | the bright spell after rain against 5.12's tests, reflectances at wetness 1 among them |
| C7 Night and air | 2 | lamps and their pools with darkness between, soft shadows, air depth capped by the data, presets and dynamic resolution (5.12) | the night view; the yard and the dock readable at night (a 20 November fault); the frame rows on High |
| C8 Fares by landmark | 2.5 | fares by landmark, the radio, the pocket and the fare book; cash as a thing and money moving only by recorded flows (R10), added here with their save bump | S02's fare paid and shown in Money |
| C9 The watch, the clocks and dusk | 1.5 | the watch and the clocks on the 120-second clock; dusk | S02 whole |
| C10 Ron's ask | 2 | the ask on the first night, decisions asked twice, the wait key | S04's ask: yes, no and away |
| C11 The coat and the drawer | 2 | things with owners (G13): the coat, the drawer and two things, added here with their save bump | S04 whole |
| C12 One owner per fact | 1.5 | the bridge names which town owns each fact; the double police owner removed | the town's goldens; the same week twice |
| C13 The constable | 2.5 | the beat, the challenge and the claim check | N05's challenge and claim lines |
| C14 Chase and search | 2 | chase and search on foot | N05's chase and search lines |
| C15 Fail forward | 2 | every failure opens something as well as costing something (law 6; 7.18's rules) | N05 whole (the clumsy bot, then keys) |
| C16 The yard, the lanes and the landing | 2 | the yard and the lanes (GV5, cramped lanes); the landing | S05, SM-08; gate 2, then his second scope choice |
| C17 The debt book | 2.5 | debts and the debt book on the ledger of obligations (law 4, G04), added here with its save bump; ECONOMY-DESIGN and PRICES-WAGES homed | S03's debt lines |
| C18 Fronting up | 2 | fronting up and street manners | S03 whole, its three branches |
| C19 It comes back | 2 | news that travels by people meeting: ties (G08) and the town's reading of Frank per person (G26), added here with their save bump | S06's coming-back lines |
| C20 The count and the wash | 2 | the count and the wash (his decision 5) | N01, S06, SM-04 |
| C21 Every act on suggested lines | 2 | suggested lines for every remaining stage 1 act | N02's acts by keys |
| C22 Every act by pad and typed | 2 | sums and third persons on the pad; the typed path of R20 (built at C3) extended to every act | N02 whole |
| C23 The day shift | 2 | fare wrinkles, the runner, the horn | S07 |
| C24 Lee's £15 three ways | 2 | the routes by talk and by scheme; watchers | N03 |
| C25 The first fight in the town | 2 | B4's fight core in the street, with bystanders | S08's fight lines |
| C26 The named witness | 2 | memory and witnesses (seven slots, sight by distance and light); the named witness branch | S08 whole; gate 3 |
| C27 Searching a downed man | 2 | search, held facts, robbery as a deed | N04 |
| C28 The town by hour and weather | 2 | routines and the crowd by hour and weather | S09's evening lines; people counted on the street every hour, in rain and dry |
| C29 Happenings | 1.5 | street happenings with their repeat rules (G6) | S09's happening lines |
| C30 A side story | 1.5 | a side story by the ruled list | S09's side-story lines |
| C31 Minding | 1.5 | minding | S09's minding lines |
| C32 Hold-ups, light | 1.5 | hold-ups light (1.6.15, WI-P12: no input refused, a weapon drawn at a counter) | S09 whole |
| C33 The quiet routes | 2 | the ghost's quiet routes, by pad | N06's routes |
| C34 The counter lift and the coat slot | 2 | the counter lift (1.6.13) and the coat slot (GV-02), light, so SM-01 is played, never set | N06, SM-01; gate 4 |
| D1 The guards over every story | 2 | S37 to S41 over every story | S37 to S41 |
| D2 The first-hour bars | 1.5 | the 7.1 bars self-measured; the lint that every clock time a scene names is reachable at 120 s a game hour | the 7.1 bars |
| D3 Replay and hand-off | 2.5 | the full chain replay, all 15 stories twice on the published build (run by the verifier); the three finish pictures (a grey day, a bright spell after rain, a night; also in FINISH-1.md) in build/FINISH/; the reverse trace; the report; publish | the hand-off to the checkers' finish run |

Phase totals: A 10, B 16, C 68, D 6.

---

## 6. Each failure and its guard

The sixteen failures of 20 November (section 3):

| Failure (section 3) | Guard in the method |
|---|---|
| F1 too few stories, thin | 4.1 one capability a step and one story at a time, each step building its rules in depth; 4.7 green shares only, with forecasts at the first full story and after gate 2 |
| F2 rules proved but unused | 4.3 no row proved by a rule-piece case alone; 4.5 dead rules at zero, a reader live only if it changes state; 4.1 records added only when first used; the reverse trace for orphans; 4.4 point 3 |
| F3 scripted-path passes | 4.4 hidden twins off the path; 4.5 a second route at every step, made by the harness without the driver knowing; drivers by cues; the whole chain replayed at every gate |
| F4 judged by records | 4.4 oracles and drivers only through the door, by an allow-list; 4.12 the harness owns screen() and mix() (the drawn head's turn, real sound energy and duration); 4.5 keyframes against the rubric |
| F5 staging for behaviour | 4.5 the position guard over every person, seen or unseen, with doors and spawn points only from the whitelist, proved on the four 20 November cases; the verifier's staging audit; 4.1 no story code |
| F6 builder changed its finish line | 4.4 oracles written by the verifier and read-only to the builder, with no decision-line override; drivers frozen at green; 4.5 the builder never declares done |
| F7 unseen faults | 4.5 FAULTS empty at every step; A1 faults on screen; every failure note and gate report carries faults and console errors |
| F8 the Ledger lied | 4.5 the money invariant and the Ledger-line trace (harness monitors) at every step; the audit of new holders and unwitnessed deeds; A3 data checks; hidden data checks |
| F9 stubs as features | 4.3 every row proved in play; 4.9 the smallest playable reading with its rubric and floors; 4.5 the two-hourly real, thin or fake reading with keyframes; the finish line's blind questions and chaos play |
| F10 generous self-judging | 4.5 the verifier runs the checks and the checkers judge the stage; 4.12 the calibration set proves the checkers; 4.11 the reviewer samples rows at source |
| F11 set-up time and lost work | phase 0's ready-made start; 4.6 a checkpoint every 10 minutes by the lease loop and the clean-up at every firing; 4.8 one browser for deciding runs |
| F12 giant, stale prompt | 4.2 no blueprint text in the prompt; parts by id and the codebase map at each slice; section 5's size target and ids-only headings; 4.11 cold-start drills |
| F13 fix lists left open | 4.5 findings mended before the next story step under the attempts, then set aside or blocked; 4.6 the thrashing breaker; 4.10 fix rounds with a fixed rule |
| F14 feel bound to the cloud, late car | A1 the fixed logic step; B2 the study's car before any story; 4.5 the pause for his notes on the labs; feel numbers as data rows for measured values later |
| F15 two owners for one fact | C12 one owner per fact; the codebase map names each fact's owner |
| F16 stale allowance readings | 4.6 the projection from the newest readings with a build-only rate capped at 12, one slice reserved, the 72-hour fallback at 12 points an hour and 75%; phase 0 proves the readings can be read |

The failures the outside review foresaw (reviews/GEMINI-REVIEW-BUILD-METHOD-2026-12-02.md, by its point):

| Failure foreseen | Guard in the method |
|---|---|
| G1 the allowance rule ends the week early, stalls on his other work, or halts on a stale reading (1.1) | 4.6 one slice reserved; r from build-only intervals, capped at 12; the 72-hour fallback at 12 points an hour and 75% |
| G2 timeouts, double runs and half-done work on the build branch (1.2, 2.3, 3.3, 3.4) | 4.6 one role per firing; one stage-1-wip branch per step; the lease on its own ref, refreshed by a shell loop, with the hard limit inside it; push.sh; 4.5 pauses are not attempts |
| G3 frozen tests too brittle or too loose; steps too big (1.3, 3.1) | 4.4 oracles kept apart from drivers; 4.1 one capability a step, 1.5 to 2.5 shares |
| G4 chain replays eating the wall time; new global rules breaking earlier tests (1.4) | 4.5 fixture saves and the targeted regression; the full replay only at gates and D3; drivers by cues |
| G5 records built with no callers; feel never checked by a person (1.5, 2.2) | 4.1 the thin slice first, records just in time with migration tests; 4.5 the pause for his lab notes |
| G6 broken gate scripts blamed on the game; gates rolled forward unseen; reports nobody can debug (1.6) | 4.4 ledger-checks mandatory; 4.5 the driver sanity check, a halt after two gates not run, the diagnostic bundle |
| G7 the builder writing its own grading instruments (2.1) | 4.12 the harness written by a non-builder and frozen; 4.4 the read-only guard |
| G8 a fresh builder lost in the code; rules two hops away missed (2.4) | 4.2 the codebase map and part.py's two-hop index |
| G9 visual faults passing every data check (2.5) | 4.5 keyframes against the rubric at every review and gate |
| G10 tests edited or added under a decision line (4.1) | 4.4 nothing under test/oracles/ written by the builder, no override, the import closure guarded |
| G11 a faked door: silent sounds, convenient spawn points, readers that change nothing, cash and deeds from nowhere (4.2) | 4.12 mix() by real energy and duration, the whitelist, dead rules live only on a state change; 4.5 the audit of new holders and unwitnessed deeds |
| G12 staging moved into data triggers (4.3) | 4.5 the verifier's staging audit at every step |
| G13 smallest readings that pass and are thin (4.4) | 4.9 the smallest playable reading, the rubric and the number floors |
| G14 second routes the test knows about; option 2's twins leaking (4.5) | 4.12 perturbations the driver is never told about, within each story's window; 4.4 option 2's twins never committed |
| G15 a checker too lenient out of the box (4.6) | 4.12 the calibration set, all of it caught before A1 |
| G16 a forecast from unrepresentative first hours, noisy readings and hidden overhead (5.1 to 5.3) | 4.7 the two-hour row a health check only; his choice at the first full story and after gate 2; the three-term range; green shares only; minutes per role |
| G17 thrashing: mend one, break another (6.1) | 4.6 the thrashing breaker |
| G18 flaky runs from non-determinism (6.2) | 4.12 the seeded clock and random source; the determinism lint |
| G19 leftover processes, full disks, a bloated repository (6.3) | 4.6 cleanup.sh at every firing; the commit guard |
| G20 bad decisions entrenched; a confused progress tail poisoning the next session (6.4) | 4.5 decisions audited at the step's end; 4.2 HANDOFF.json in place of the tail of PROGRESS.md |
| G21 the PC's bots drifting from the door (6.5) | 4.12 the frozen door contract checked at every step; the mock-bot conformance test at every gate |
| G22 a dry run that proves only the happy path (6.6) | 4.6 the four fault drills |
| G23 a blocked chain idling all weekend (6.7) | 4.5 one escalation and a third attempt; the side list while blocked |

---

## 7. Open questions for the owner

No question of money, scope or canon needs his word before item 14. Four things need his hand, all in daytime:
1. ledger-checks, the private hidden-checks repository he creates on 2 December: at launch the advisor confirms it exists and is attached only to checker sessions. If it is missing at launch, option 2 holds as a fallback (4.4).
2. Approve the heartbeat's creation once, with its approval set to automatic and its model Opus 5.5 (phase 0 item 11). If the dry run shows that a scheduled session cannot run the builder as a subagent, either way round, a second scheduled task would be needed, and that is his to approve (4.2).
3. On Monday 7 December, a browser connected to the advisor's session, so S1, S2, S12, S13, S14 and S15 are read whole before item 14 (phase 0 item 3). Item 14 does not wait on any change of wording there.
4. When the labs page goes up (B9): about 20 minutes on his pad, and his notes within 24 hours if he can. After that the build goes on, and later notes go into the next fix round.

5. His one choice comes twice: with the first full story (C4) and after gate 2, each time with the forecast range (4.7), in this form, so it takes one tap:

Stage 1 is forecast at LOW to HIGH weeks of allowance, MEDIAN in the middle. Which do you want?
- A (recommended): let it run to the stage's end across as many weekly resets as it needs, pausing at 85% each week.
- B: let it run this week only, then decide again on the next reading.
- C: stop and cut stage 1's scope with the advisor before going on.

If he does not answer, the build goes on as A.

For him to know before launch, not to decide: on the priors alone, stage 1 is now forecast at very roughly 6 to 19 weeks of allowance, about 12 in the middle, once the other roles' overhead and the fix-round reserve are counted (4.7); and phase 0's harness, tools and twins cost very roughly 90 to 330 points more. The two choices above are where he can act on measured figures.
