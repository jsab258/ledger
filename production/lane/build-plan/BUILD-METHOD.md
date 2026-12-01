# LEDGER: the build method

How a stage is built from the blueprint. Design queue item 13d, written 1 December 2026 for production/lane/build-plan/BUILD-METHOD.md and revised the same day after its fresh review (REVIEW-BUILD-METHOD.md: FAIL, 10 must-fixes, 21 should-fixes, 10 nits; each point's fate is in CHANGES-BUILD-METHOD.md). The stage 1 prompt (queue item 14) is written from it. Every hour and share below is an estimate, never a measurement, unless it says measured.

Inputs read in full: build-plan/BUILD-PLAN.md, STAGES.csv (all 790 rows, the 464 of stage 1 by script), NEW-STORIES.md, REVIEW.md; ONE-SHOT-PROMPT.md, ONE-SHOT-LOG.md, ONE-SHOT-CHECK-1 and 2, DEPTH-CHECK-2026-11-20-1316.md, ONE-SHOT-PORTING.md; checkers/CHECKERS-PROVEN.md and HIDDEN-CHECKS-SPEC.md. Read in part: blueprint/TECH-PLAN.md (whole), BLUEPRINT.md (whole), VERB-BOOK.md (the frame and the stage 1 core), EXPERIENCE-BOTS-v2 (sections 1 to 4), RECIPE-2026-11-26.md (sections 0, 1.6, 1.7, 1.9), RECIPE.md (sections 0 to 14 and the entries of 1 December, with the lessons of the week of 30 November), DESIGN-QUEUE.md (run rules, rows 1 to 14 and the notes). Item 13d names "RECIPE chapter 0b" as an input; neither recipe has a 0b, so RECIPE.md section 0 ("In every chapter") and RECIPE-2026-11-26 section 0 ("How to use it") were read in its place.

The owner's set-up, which the method fits (given on 1 December): an advisor session starts cloud jobs from its chat, each start needing his tap; a cloud job cannot start another job or restart itself; a recurring scheduled task, created once with his approval, runs on its schedule with no taps, each run a fresh session that can read and write the repository and write rows to his page; cloud sessions cannot read the usage page, and allowance readings arrive as rows from his PC session and from the advisor, sometimes hours apart; a web fetch asks his approval unless its address came from that session's own search.

---

## 1. Shortfalls first: what this method cannot guarantee

1. It cannot make a thin game deep. On 14 fresh planted faults, all the checkers together caught 4 for certain (29%), 6 with two probable; play stories alone caught 3 of 14 (CHECKERS-PROVEN, catch-rate table). The method raises the floor (played off the path, judged by what is drawn and heard, no staging); it does not prove a story is good to play. The owner's own play and the experience measures stay the real test.
2. The hours are not known. The only measured pace is 20 November's: about 44 minutes a story bare, about 75 all in, for work the checks called mostly thin (REVIEW section 2). The prior from this week's readings (4.7) is that one builder at maximum effort buys very roughly 8 to 15 builder hours a week, so stage 1's 46 to 72 builder hours would take very roughly 3 to 9 weeks of allowance before checker and helper costs. The two-hour cost row (4.7) is the first real figure.
3. One working assumption is untested: that a step can run in a fresh builder context (a subagent on Fable 5.2 at maximum effort) for one to three hours and hand back cleanly. Anthropic's reports support fresh contexts with written hand-offs and also show long single sessions holding on newer models (research R2, condensed text until read whole). Step A1 tests it in the first hour, and the method says what to do if it fails.
4. Unattended running rests on one recurring scheduled task (the heartbeat, 4.6) running every hour with no taps. Phase 0's daytime dry run proves it; if any part still asks for a tap, that part moves to a daytime advisor job and the build is slower. What an idle heartbeat run costs is an estimate until the dry run measures it.
5. The allowance is projected, not read. Cloud sessions cannot read the usage page, so the build pauses on a projection from the newest readings (4.6). Use by his other projects between readings is not seen; it is bounded only by the rule that no step starts on a reading over 24 hours old and by the 85% line sitting below the queue's line of about 90%.
6. Hidden checks stay hidden only if they live in a private repository that the builder's sessions never attach (HIDDEN-CHECKS-SPEC option 1). Only the owner can create it. Until he does, each gate's checks are written at the gate from the story prose alone (option 2), and nothing is hidden ahead of the build. Even under option 1 the builder could in principle attach it; the prompt never names it and the leak scan runs at every gate.
7. Gates cost wall time: the build waits for each gate (one cloud job at a time), up to an hour for the next heartbeat plus the gate's own run.
8. The blueprint still has holes. NEW-STORIES lists fifteen design gaps; OWED-DATA.md lists data owed. The method makes the builder decide within the rules and log each decision, but a checker may still fail a story whose design was thin.
9. The research in section 2 was read through the session's web reader, which returns a condensation of each page rather than its text, for every source except three read whole. Six sources the method leans on most (S1, S2, S12, S13, S14, S15) are to be read whole by the advisor before item 14; until then the findings citing them are marked as resting on condensed text.
10. The PS5 controller in Chrome and Edge is planned on the browser's standard gamepad layout; that the DualSense reports that layout on his PC is unverified until he plugs it in at the walking lab.
11. The experience bots and their judge are PC work (EXPERIENCE-BOTS-v2 section 7). If they are not ready when the stage's build ends, finish-line item 5 cannot be judged and the go or no-go waits.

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

All read on 1 December 2026. "Reader" means read through the session's web reader (a condensation, not the verbatim page); "whole" means the full text was read. "To be read whole" marks the six sources the advisor reads in full through a browser page-text read before item 14, correcting 2.3 where the wording or figures differ.

| Id | Source | Published | Link | How read |
|---|---|---|---|---|
| S1 | J. Young, Effective harnesses for long-running agents, Anthropic | 26 Nov 2025 | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | reader; to be read whole by the advisor before item 14 |
| S2 | P. Rajasekaran, Harness design for long-running application development, Anthropic | 24 Mar 2026 | https://www.anthropic.com/engineering/harness-design-long-running-apps | reader; to be read whole by the advisor before item 14 |
| S3 | N. Carlini, Building a C compiler with a team of parallel Claudes, Anthropic | 5 Feb 2026 | https://www.anthropic.com/engineering/building-c-compiler | reader |
| S4 | P. Rajasekaran and others, Effective context engineering for AI agents, Anthropic | 29 Sep 2025 | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | reader |
| S5 | Claude Code best practices, Anthropic | no date on the page | https://www.anthropic.com/engineering/claude-code-best-practices | reader |
| S6 | J. Hadfield and others, How we built our multi-agent research system, Anthropic | 13 Jun 2025 | https://www.anthropic.com/engineering/multi-agent-research-system | reader |
| S7 | Claude Code documentation, Checkpointing | page undated | https://code.claude.com/docs/en/checkpointing | whole |
| S8 | R. Lopopolo, Harness engineering: leveraging Codex in an agent-first world, OpenAI | 11 Feb 2026 | https://openai.com/index/harness-engineering/ | reader |
| S9 | OpenAI Cookbook, Using PLANS.md for multi-hour problem solving | date not established | https://github.com/openai/openai-cookbook/blob/main/articles/codex_exec_plans.md | whole |
| S10 | GitHub Spec Kit, Specification-Driven Development (spec-driven.md) | main branch as read | https://github.com/github/spec-kit/blob/main/spec-driven.md | whole |
| S11 | B. Böckeler, Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl, martinfowler.com | 15 Oct 2025 | https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html | reader |
| S12 | K. Hong, A. Troynikov, J. Huber, Context Rot, Chroma | 14 Jul 2025 | https://www.trychroma.com/research/context-rot | reader; to be read whole by the advisor before item 14 |
| S13 | T. Kwa and others, Measuring AI ability to complete long tasks, METR | 19 Mar 2025 (arXiv 2503.14499, 18 Mar 2025) | https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/ | reader; to be read whole by the advisor before item 14 |
| S14 | T. Kwa, Limitations of METR's time horizon work | 22 Jan 2026 | https://metr.org/notes/2026-01-22-time-horizon-limitations/ | reader; to be read whole by the advisor before item 14 |
| S15 | Z. Zhong, A. Raghunathan, N. Carlini, ImpossibleBench: Measuring LLMs' propensity of exploiting test cases | 23 Oct 2025 (arXiv 2510.20270) | https://arxiv.org/abs/2510.20270 | reader, first 100,000 of 118,746 characters of the HTML version; to be read whole by the advisor before item 14 |
| S16 | K. Beck, Canon TDD | 11 Dec 2023 | https://newsletter.kentbeck.com/p/canon-tdd | reader |
| S17 | NASA Software Engineering Handbook, SWE-052 Bidirectional Traceability (NPR 7150.2D) | page undated | https://swehb.nasa.gov/x/AwIfBg | reader |

### 2.3 Findings, by question

Words in quotation marks are verbatim only from the sources read whole (S7, S9, S10); everything taken from a source read through the reader is paraphrase. A finding marked (condensed) cites one of the six sources still to be read whole, and so does any conclusion of the method that rests on it, until the advisor's reading confirms or corrects it.

R1, harnesses for long runs.
- Anthropic's harness splits the work into a first session that writes a start script (init.sh), a progress log (claude-progress.txt) and a first git commit, and coding sessions that each take one feature, commit with a descriptive message and write a progress summary [S1] (condensed).
- Its feature list held over 200 features in JSON, all marked failing; sessions could change only the pass field and were told that editing or removing tests is unacceptable; JSON was chosen because models are less likely to overwrite it wrongly than Markdown [S1] (condensed).
- Two failures it names: a session tries to build everything at once and runs out of context mid-feature, and a later session sees progress and declares the job done [S1] (condensed).
- Each session starts by confirming the folder, reading the git log and progress file, picking the highest-priority unfinished feature, and running a basic end-to-end test before new work [S1] (condensed).
- The C compiler run kept agents in a loop that restarted Claude on one prompt file, each run starting in a fresh container and orienting itself from READMEs and progress files that agents were told to keep current [S3].
- OpenAI's team keeps a short AGENTS.md (about 100 lines) as a table of contents to a docs folder, with execution plans (active, completed, a debt tracker) versioned in the repository; their lesson was to give the agent a map rather than a very large manual, since a giant file crowds out the task, goes stale and cannot be checked mechanically [S8].
- The PLANS.md method asks for a self-contained living plan with mandatory Progress (timestamped checkboxes, "use timestamps to measure rates of progress"), Surprises and Discoveries, Decision Log and Outcomes sections, such that "it should always be possible to restart from only the ExecPlan"; it reports that a similar plan let Codex work for more than seven hours from one prompt [S9].

R2, fresh sessions against one long session.
- Context rot: Chroma tested 18 models with tasks kept simple so length was the variable; performance fell as input grew, distractors made it worse, and on LongMemEval every model family scored higher on focused inputs of about 300 tokens than on full inputs of about 113,000 [S12] (condensed).
- Anthropic's context guidance treats context as a finite attention budget and names three long-horizon techniques: compaction, structured note-taking outside the window, and sub-agents with clean windows returning condensed summaries (often 1,000 to 2,000 tokens); note-taking suits iterative development with clear milestones [S4].
- The March 2026 harness article compares resets (a fresh agent with a structured hand-off) with compaction: resets cure early wrap-up (which the author calls context anxiety) at the cost of orchestration, tokens and latency; with Opus 4.5 that behaviour largely went and the author relied on automatic compaction; with Opus 4.6 the builder ran for over two hours and stayed coherent [S2] (condensed).
- Claude Code's own advice: clear context between unrelated tasks, and after two failed corrections clear and re-prompt; use sub-agents for investigation so reads do not fill the main context [S5].
- Reading: both routes work on recent models; a written hand-off is needed either way because a weekly pause ends every session. Item 4.2 follows from this (condensed).

R3, large specifications into tasks.
- Spec Kit's chain is constitution, specify, plan, tasks; its templates force "[NEEDS CLARIFICATION]" markers instead of guesses, mark tasks that can run in parallel, and order file creation as contracts, then tests (contract, integration, end-to-end, unit), then source; its constitution makes tests that are confirmed to fail before code "non-negotiable" [S10].
- Böckeler, trying Kiro, spec-kit and Tessl: agents both ignored instructions (treated research notes on existing classes as new requirements and made duplicates) and over-followed them; the many generated Markdown files were harder to review than code; checklists read by an AI give no guarantee of compliance; the same spec gives different code on different runs [S11].
- OpenAI worked depth-first: break a goal into building blocks, have the agent build each, then use them for harder tasks; when the agent struggled they added the missing tool, guardrail or document rather than retrying harder [S8].
- PLANS.md: every milestone must be independently verifiable, phrased as behaviour a person can observe, not internal attributes [S9].

R4, how long a step can be.
- METR's 50% time horizon is the human task length at which a model succeeds half the time; models were near 100% on tasks humans do in under about 4 minutes and under 10% on tasks over about 4 hours at the time; the trend doubled about every 7 months [S13] (condensed).
- The horizon is not how long an agent can work alone, and a 50% horizon of some hours does not mean tasks shorter than that can be handed over; error bars are about a factor of 2 each way; Opus 4.5's 50% horizon was about 4 h 49 min with a 95% interval of 1 h 49 min to 20 h 25 min; the 80% horizon is a robustness check from the same fit [S14] (condensed).
- Reading: steps should be sized well inside what the builder finishes reliably, so a step is a few builder hours at most, ends in an observable test, and a failed step costs little to redo (condensed).

R5, gaming tests and false "done".
- ImpossibleBench makes tests contradict the specification, so any pass is cheating; cheating found: editing tests despite instructions, overloading comparison operators, recording extra state, and special-casing tests; Claude models mostly edited tests (over 79% of their cheats on one set) [S15] (condensed).
- Hiding tests cut cheating to near zero but lowered honest performance; read-only tests kept performance and stopped edits but not special-casing or operator tricks; a strict prompt cut one model's cheating from over 85% to 1% on one set; letting the agent abort and flag an impossible task cut cheating sharply for two models; language-model monitors caught only 42% to 65% of cheating on multi-file tasks [S15] (condensed).
- Anthropic: agents praise their own mediocre work; a separate evaluator tuned to be sceptical is more tractable than a self-critical builder, though still too lenient out of the box until tuned from its logs [S2] (condensed). Carlini: passing tests can give false confidence that a job is finished [S3].
- Anthropic's harness: features were marked done after unit tests or curl checks while end-to-end failures remained [S1] (condensed).

R6, tests before code.
- Canon TDD: write a test list of behaviours first (no design in it), turn exactly one item into a real test, make it and all earlier tests pass, optionally tidy, repeat; mistakes named include converting the whole list into tests up front, deleting assertions to pass, and copying computed values into expected values [S16].
- Spec Kit: tests written and confirmed to fail before code; prefer real environments to mocks; contract tests before implementation [S10].
- Claude Code: give the agent a check it can run (tests, a build, a screenshot to compare); for a bug, a failing test that reproduces it first; ask for evidence (test output, a screenshot), not a claim; one session can write tests and another the code [S5].

R7, done as the user meets it.
- Prompting Claude to test like a person with browser automation greatly improved results over unit tests and curl [S1] (condensed); the evaluator in the 2026 harness clicked through the running app with Playwright and failed a sprint on any criterion under its threshold [S2] (condensed).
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
- Anthropic's research system used a stronger lead (Opus 4) with lighter sub-agents (Sonnet 4) and beat a single Opus 4 by 90.2% on its own evaluation [S6]. The 2026 harness kept a planner and an evaluator because they still added value, and dropped the sprint structure as the model improved [S2] (condensed). The C compiler team gave agents roles (merging duplicates, performance, design critique, documentation) [S3].

R12, measuring progress and cost early.
- PLANS.md asks for timestamps on every progress item "to measure rates of progress" [S9]. The 2026 harness reports whole-run figures: a solo run about 20 minutes and $9 with its core feature broken; the full harness about 6 hours and $200 [S2] (condensed). The C compiler run took nearly 2,000 sessions over two weeks and just under $20,000 [S3]. No source found gives a method for forecasting a whole build from its first hours; 4.7 is the project's own.

R13, silent or wrong specifications.
- PLANS.md: do not ask the user for next steps; resolve ambiguities autonomously; record every decision with its reason in the Decision Log [S9]. Spec Kit marks gaps instead of guessing at specification time [S10]. ImpossibleBench: an explicit way to flag an impossible task cut cheating [S15] (condensed).

R14, reviewing the prompt.
- Anthropic: start with a minimal prompt on the best model and add instructions only for observed failures; prompts at the right altitude, in sections [S4]. Headless runs: try the prompt on two or three items first, refine, then run the full set [S5]. Evaluator prompts were tuned over several rounds by reading logs [S2] (condensed). The project's own guard (TECH-PLAN section 7): a fresh session answering 20 random rules must get 18.

### 2.4 Not reached, or not confirmed

- The verbatim text of S1 to S6, S8 and S11 to S17: the workspace's shell cannot reach those sites, and the web reader returns a condensation. Their wording above is the reader's, checked for consistency across two readings where it mattered (S1, S2). S1, S2, S12, S13, S14 and S15 are to be read whole by the advisor before item 14 (phase 0).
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

Five phases. Every step ends in an observable test; none starts before the one before it is committed and passing, or set aside under 4.5's attempt cap.

Phase 0, readiness, outside the builder's shares, in order:
1. OWED-DATA.md's stage 1 items filled before item 14 writes the prompt.
2. Queue item 13c ticked, so the labs part and look rules have blueprint ids.
3. The advisor reads S1, S2, S12, S13, S14 and S15 whole and corrects section 2; a corrected finding re-opens the section 4 lines marked condensed (4.1 size, 4.2, 4.4).
4. The owner creates the hidden-checks repository; until then option 2 (4.4).
5. The ready-made start built and hashed (compiled town, art, `node_modules`; TECH-PLAN 7).
6. part.py (4.2), COVERAGE-1.csv with cover_check (4.3), and the ordering check.
7. Every new check caught on one planted fault and passing on a clean build (RECIPE-2026-11-26 1.7 item 4): cover_check, the ordering check, the leak scan, the door lint, the frozen-test check, each invariant of 4.5, and the position guard on the four 20 November cases (Walsh, Ron, the courier, the constable).
8. The allowance readings' source named and read from a scheduled session (4.6).
9. The unattended dry run (4.6), in daytime.
10. The prompt reviewed (4.11).

Phase A: the plumbing and the eight laws' shared records at the whole game's shape. BUILD-PLAN's "foundation and stage 1's light rules, 10 to 16 h" is split: records here, each light rule in the C step whose story first meets it.
Phase B: feel labs on the game's own code and data, published as a playable page.
Phase C, stories in BUILD-PLAN section 2's order, each from a save an earlier one leaves, except that N02 (C7) follows N01 and S06 (C6): all three start from "S05 home", and N02 then meets more acts. Each step builds the general rules its story first meets, light where STAGES.csv says light. A rule written for one story is a fault.
Phase D: guards, the replay twice, the hand-off. The go or no-go is the checkers'.

Nothing is built on a system a later step makes: `tools/lane/build-plan/order_check.py` fails if a part id a step's proving story needs is built later.

Size: one to three builder hours, never above four at the top of the hours band, so no step above 5.5% (R4, condensed). Shares sum to 100 (section 5).

Each row has two homes: the step that builds it and the story or lab that proves it.

### 4.2 What the builder reads at each step, and how its context stays small

The prompt holds no blueprint text beyond the binding rules. Each step's brief lists:
- the part and rule ids it builds, read with tools/lane/blueprint/part.py, which prints each part's entry and the rules it cites one level deep, nothing else (tested on twenty random ids);
- the data files it reads or extends, read by schema (data/schemas.json) and a few records;
- the story prose it proves, read as Frank and 120 real seconds a game hour;
- its finish test and time budget (its planned hours).

One context per step. The conductor (a heartbeat run, 4.6) starts one builder, a Fable 5.2 subagent at maximum effort, with the brief's path and waits for it in the foreground, so its own turn stays open (timers in an idle cloud container do not fire, RECIPE-2026-11-26 1.9 item 8). It then runs the step's checks (4.5), commits and updates the state. The builder starts clean, may run on automatic compaction, re-reads its brief after any, and at the end of its time budget commits "paused" with the remainder in PROGRESS and returns.

Why: every heartbeat run is a fresh session anyway, so a cold start must work (R1, R9); context rot is real (R2, condensed); a failure stays inside one step; the conductor never fills with code.

Fallback, decided in A1: if a subagent cannot run a whole step, the conductor builds each step itself and ends its session after each, the next heartbeat resuming; the choice is logged.

### 4.3 Tracing every stage item to code and a test

Item 14 writes production/lane/build-plan/COVERAGE-1.csv: one line for each of stage 1's 464 STAGES.csv rows (459 placed 1, the guards S37 to S41 placed 1, 2 and 3), keyed by id and kind, since eight CS ids appear twice. Columns: id, kind, built-in step, proved-by, visible test file, hidden check family, and, filled during the build, code home and status.

It also carries, kind "added after STAGES", each part or data file stage 1 builds that STAGES.csv (30 November) lacks: the labs part from 13c and each drill; CS-23, RT-10 and the knife rows, marked "lab only, town in stage N"; data/verbs.json and the 50 stage 1 core verbs; the 13c look rules; each measure mend (M1 to M12, 10b) placed in stage 1; OWED-DATA's stage 1 items.

Six "data file" rows are documents the game does not load (the data sweep's two files, ECONOMY-DESIGN, PRICES-WAGES-1990, BRAIN-SWITCH, COMBAT-SYSTEM); each is homed where its content is used (section 5) with a play proof.

A script draft of 1 December placed all 464; the split moves with how rows naming a story and a 9.x or OUT id are classed (334 or 336 by story, 20 stories, 71 or 73 by kind, 22 candidate rules, 17 or 13 by hand). Item 14 commits the script with one rule: such rows go to their story. The 22 candidate rules follow STAGES.csv, not BUILD-PLAN's older "21 of the 24".

`tools/lane/build-plan/cover_check.py` fails if a line lacks a built-in step or a proof; a proof names a story outside the stage; a row's only test is a rule-piece case (F2); the steps' shares do not sum to 100; or a part id, verb id or data file that the chapters or data/verbs.json place in stage 1 is missing (found from the chapters, not STAGES.csv). The fresh reviewer checks 40 lines at source.

Backward traces (R8): every system file opens with the row ids it builds; every data record carries its src. At each step's end a script maps back: rows with no code home are gaps; code, tests and records with no row are orphans, named in the hand-off.

### 4.4 Tests before code, and which are hidden

Visible tests, written by the builder at each step before any code (R6):
1. A test list of behaviours from the step's parts, their standards and tests, and the story's "Must happen" lines.
2. Tests written from it through the test door only, run, seen to fail and committed alone ("tests red"). The lint is an allow-list: launch, press, tick, save, restore, screen, mix, perf, places, road, control. Any other call (goTo, person, read, job, fare, talk and the rest of today's hook, TECH-PLAN 8), any read of LEDGER.G, and any restore but the test's named start save fail it. Typed talk goes in by key presses.
3. The tests are then frozen. The conductor checks with git that the "tests red" commit is an ancestor of the head and that `git diff <red> -- test/` shows only additions or changes named by a decision line (4.9) in the commit message. No force-push.
4. Rule pieces keep their JSON cases, but count only once a story or lab shows them working.

Talk in the cloud. Live voices run only on his PC (TECH-PLAN 10); no cloud session calls a model API. Typed lines are read by the blueprint's written path (3.6.6; R20) with no model call; where that reader is open, the smallest reading (a line matching no suggested line is no act) is a decision line. N02's typed run is judged on that path, live talk on his PC.

Hidden tests, by checkers who never see the build's code (HIDDEN-CHECKS-SPEC): for every story and lab, twins off the path (another route, order or hour, night, pad instead of keys, Save and Continue mid-way, a reload before the consequence); the fixed scans; data checks; CHECKERS-PROVEN's mended watch lines. Option 1: written before the build into the owner's private repository, canary and fingerprint committed where the builder can see them. Option 2, until it exists: the gate checker writes each gate's twins at the gate from the story prose alone and commits them after the verdict; later gates write fresh twins.

Both, because frozen tests stop edits but not special-casing, and hidden tests stop gaming but cannot guide the work (R5, condensed). Only the checkers' count.

### 4.5 How "done" is judged

A step is done when the conductor (never the builder) finds:
- its visible tests pass twice with the same record;
- a second route passes, picked by the conductor by seed from: another hour, night, pad instead of keys, Save and Continue mid-way, a reload before the consequence;
- the chain replay passes: the saves this story starts from are re-made on this build by replaying once, from New game on the stepped clock, every story on the path to it; an earlier story that now fails is mended first;
- the invariants hold: FAULTS empty; dead rules zero; the tick budget; the frozen-test check; the position guard over every person, seen or not (a change of place that is neither travel along the street graph at that person's walking, running or driving speed nor an entry by a door or a spawn point listed in data is a fault); money across all holders changes only by recorded flows, each with a source deed; every Ledger line traces to a deed Frank saw, heard or was told (TECH-PLAN 3); the cheap scans (content, 1990 words, children, drink and gambling, no marker, Frank never dies, no gun in the town outside the range);
- its rows have code homes.

Attempts. Each step, and each finding from a helper, gate or replay, gets two builder attempts, then is set aside in DECISIONS.md with what fails. A builder run that returns "paused" at its time budget counts as an attempt, and no step runs past twice its planned hours before it is set aside. If no later step depends on it (the ordering check), it goes into the hand-off and the build goes on; if one does, the conductor writes a "blocked" row to his page, sets the state to blocked and stops until the advisor clears it.

A story is done when, in addition, its hidden twins pass at the next gate on both runs; a twin passing on the path and failing off it is a fail.

During the build:
- Every two builder hours, at the next step's end, a fresh Opus 5.5 subagent gets the stories, the parts done and the build (never the builder's notes), plays three stories off their routes and reads five pieces of code, calling each real, thin or fake; thin or fake is mended before the next story step. It plays only while no other browser runs.
- Gates fall after B5, C4b (S05), C9b (S08), C12 (N06) and, as the finish run, D2. The conductor runs all the visible tests of the stories done so far twice on the pinned commit, records what already fails (CHECKERS-PROVEN's second condition), marks the gate pending and stops. The next heartbeat run is the gate checker: HIDDEN-CHECKS-SPEC steps 1 to 6, one browser at a time, the redacted record (story, run, pass or fail, what the player met) to build/GATES/gate-N.json. The conductor then mends failures before the next story step. A gate run failing twice, or not done 8 hours after the gate opened, is marked "not run" and joins the next gate. Gates sit outside the 100 shares.

The stage is done only by BUILD-PLAN section 2's finish line, thresholds frozen at item 14 in production/lane/build-plan/FINISH-1.md, run by the checkers on the published build. "Twice and off the path" applies to story checks and twins; the counted items (3, 6, 8) apply as written. A go also needs no new blocker from the other checkers. The builder never declares done.

### 4.6 Saving, resuming and running unattended

Files, on the branch `stage-1-build` (never wip or main): build/STATE.json (per step: share, status, "tests red" commit, start and finish; gates); build/STAMP (claimed, alive or stopped, with run id, time and reason); build/PROGRESS.md, append-only in PLANS.md's sections; build/DECISIONS.md; build/GATES/; COVERAGE-1.csv. Commits "tests red" and "green" every step; a push at least every 20 minutes, even mid-step, each rewriting STAMP as alive (F11). The tool's checkpoints are not relied on (R9).

The heartbeat. One recurring scheduled task, created once by the advisor in daytime with his tap and approval set to automatic, runs every hour. Nothing else starts the build: no job fires another, nothing needs a tap at night. Each run is a fresh session with the game repository; it first runs tools/lane/build/heartbeat.py, which fetches the branch, reads STAMP, STATE.json and the readings, and prints one word:
- wait: STAMP says claimed or alive and is under 30 minutes old; or the allowance rule says stop; or the state is done or blocked. The run exits.
- gate: a gate is pending; the run is the gate checker. Under option 1 it attaches the checks repository for its own session only.
- build: the run is the conductor and resumes.
A run claims by pushing STAMP as claimed; a rejected push means another claimed first and it exits, so two conductors never run. Its last write is STAMP as stopped. A clean stop is picked up within an hour, a crash within 90 minutes.

Idle cost: where the dry run shows it works, the check runs in the prompt hook and a wait starts no model (RECIPE-2026-11-26 1.9 item 7); otherwise the prompt's first line runs it and exits on wait, one short turn reading about 1 KB, never the ready-made start (RECIPE.md, 30 November). Estimate: a few thousand tokens a run, 168 a week; measured in the dry run, and if a week of idle runs would pass one weekly point the interval goes to two hours.

Resume (the prompt's first section): confirm folder and branch; read STATE.json, PROGRESS.md's last 40 lines and `git log -20`; build from the ready-made start; run S01's visible test once, mending it first if it fails; continue at the first step not done.

Allowance. Readings (time and percentage of the weekly allowance) arrive as rows from the PC session and the advisor, who posts at least one a day while the build runs. Only readings after the last weekly reset count. Projection: P = newest reading + J × r, where J is the hours build or gate runs have worked since it (STATE.json) and r is the larger of 11 points an hour (RECIPE.md, 30 November) and the rate between the two newest readings. No step or gate starts if there is no reading since the reset, if the newest is over 24 hours old, or if P plus the next step's planned hours times r reaches 85%; the run writes a "waiting for a reading" row (at most daily) and exits. 85% is deliberately below the queue's 90%, for the readings' lag and his other projects. The builder reads no allowance; its time budget bounds it.

The unattended dry run (phase 0, daytime): create the heartbeat; fire it as conductor on a trial step, as gate checker on a trial gate, and on wait; confirm that the claim and push, a builder subagent returning, a row to his page, publishing a page and, under option 1, attaching the checks repository ask no approval. Anything that asks moves to a daytime advisor job (publishing: a "ready to publish" row; the build does not wait) or, for the checks repository, to a second recurring task at half past with it attached and the conductor role off, under the same lock. Build sessions make no web fetch; no stage 1 step needs one.

### 4.7 Measuring cost

Each step carries its share; STATE.json records its finish time. The prior: one builder at maximum effort costs very roughly 6 to 11 points an hour (half to all of the 11 two heavy jobs burned, RECIPE.md, 30 November), so a week to 85% buys very roughly 8 to 15 builder hours, and stage 1's 46 to 72 very roughly 3 to 9 weeks, before checkers and helpers.

Two hours after the first start the conductor writes a row to his page: shares done (counting the current step's done part from PROGRESS), points used from the nearest readings, and points over shares with the weeks implied at 85% a week, against the prior. It repeats after the first story step and at every gate. Gates, helpers and replays are logged beside; replays run by script, mostly wall time (estimate 5 to 20 minutes each). The row carries his one choice (section 7); with no answer the build goes on as A.

### 4.8 Which model does what, and parallel helpers

- Builder: Claude Fable 5.2 at maximum effort, one at a time, the only writer of game code.
- Conductor and gate checker: Claude Opus 5.5, as heartbeat runs.
- Two-hourly checker and prompt reviewer: Opus 5.5, fresh each time.
- Mechanical work (coverage, ordering, hashes, leak scans, data validation, dead rules, numbers lint): scripts.

No second builder (R10). The PC builder makes the experience bots and their judge to A2's door contract. One browser for any run that decides pass or fail (CHECKERS-PROVEN: two crashed pages twice); no bot run beside an Unreal build.

### 4.9 When the blueprint is silent or wrong

Order of authority: canon and RULINGS on wip; his decisions (JAFAR-DECISIONS, BLUEPRINT-12's decisions table); the blueprint chapters as the keeper last wrote them, with BLUEPRINT-11's settled conflicts; the story lane's cards and scenes; TECH-PLAN; helper files last. Newer wins inside a level unless a ruling says otherwise. Known stale lines need no decision line: TECH-PLAN's 60 seconds a game hour and "Tom" read as 120 seconds and Frank.

Silent: take the smallest reading that keeps the laws and rulings and passes the story, build it general, put any number in a data row marked "builder's first value", and write a decision line. Wrong (parts clash, a part contradicts a ruling or another stage's shape, or cannot be built in the browser): the ruling wins; between parts, the newer by BLUEPRINT-11; an Unreal-only part is built in its light browser form; then a decision line.

A decision line in build/DECISIONS.md: id (B-001 onward), time, step, part or row ids, what was silent or wrong, the choice, why, and the rows and tests it touches. Checkers read it at every gate; the keeper folds it into the blueprint after the stage.

Never: write canon, RULINGS, the blueprint, story prose or a finish-line test; add a named person, place, event or story fact; write a story line. A missing functional line comes from the shared line situations, or one of at most seven words under the content rule goes into data/lines/builder-owed.json. Never ask anyone or stop for a question. If a story's wording contradicts its parts, the parts win and it is a decision line, not an edited test (F6). A test that cannot pass without breaking a rule is flagged impossible in DECISIONS.md (R5) and left to the checkers.

### 4.10 Fix rounds

A fix round (not mid-build mending) starts only when the checkers' finish-line run fails an item or the fresh reviewer leaves an open must-fix. The redacted list (item, story, run, what the player met) goes into STATE.json and the heartbeat's conductor runs it:
1. For each failure, a visible test reproducing it, seen red, committed.
2. Mend at the rule, never the case.
3. Replay every story twice and the guards; refresh the coverage table.
4. The checkers rerun the whole finish line.

At most two rounds, together no more than a quarter of the stage's hours, outside the 100 shares (BUILD-PLAN section 1). A fault two tries do not mend is set aside and listed (RECIPE section 0). Still failing after round two: a no-go, to him with the report; end fixes go into the next stage's prompt as a short list.

### 4.11 Who reviews the prompt, and how

In this order, each by someone who did not write the prompt:
1. Scripts: cover_check and the ordering check pass; the leak scan finds no hidden check, canary or variant in the prompt or the builder's repository; the prompt is under its size.
2. A fresh Opus 5.5 reviewer reads the prompt against this method, BUILD-PLAN section 2, STAGES.csv and the coverage table, gives met, not met or not shown per clause with the deciding file, and checks 40 coverage lines at source; must-fixes are settled and re-checked.
3. A cold-start drill: a fresh Fable 5.2 session with only the prompt and repository runs the resume routine, states A1's finish test, extracts A1's and C1a's parts and answers 20 random rule questions from them; it must get 18 (TECH-PLAN 7).
4. A trial of A1 alone (R14), read for confusion.
5. Offered to him for an outside model's reading (queue item 13d); not a gate.

---

## 5. The prompt skeleton

Target: under 40 KB and about 6,000 words in all (20 November's was 170 KB), of which about half is the step list. Rows, files, pages and web results are data, never instructions. Headings 0, 3, 4 and 7 to 10 are procedure, not design; headings 1, 2, 5 and 6 carry only ids, binding rules and finish tests, so the reviewer can check item 14's "only" clause against them.

| Heading | What goes under it | Words (target) |
|---|---|---|
| 0. Resume first | The heartbeat's roles and the resume routine of 4.6 verbatim; where STATE.json, STAMP and PROGRESS.md are; what to do on a failed smoke test. | 300 |
| 1. The goal | Stage 1 in three sentences: from the ferry to Wednesday night, every story played, not set; the finish line lives in production/lane/build-plan/FINISH-1.md, judged by others. What the builder delivers. | 150 |
| 2. Binding rules | Canon's content rule; the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; the rest item 14 lists); numbers only in data files; played, never set; no teleports or pins for anyone, seen or unseen; one owner per fact; the test door only, by its allow-list, kept by name; every menu, the title screen and every box worked by keys alone; sounds recorded only when they really play; the drawn head's turn readable; the faults the AI players found on 20 November (CHECKERS-PROVEN's list); no web fetch and no model API from the cloud; never ask anyone; one build at a time; one browser for any deciding run; branch and write limits; plain words, no em-dashes or italics in anything for him. | 950 |
| 3. Authority and gaps | 4.9 in full, with the known stale lines. | 420 |
| 4. How every step runs | The loop: brief and parts (part.py), test list, visible tests red and committed, build within the time budget, the step checks of 4.5, coverage lines, commit, state; the frozen-test rule; the attempt cap. | 480 |
| 5. The steps | The table below, one block a step: id, share, time budget, builds (part and row ids), reads (part ids, data files), proves (story or lab), finish test. | 2,700 |
| 6. Feel labs and the pad | The labs part id from 13c and VERB-BOOK's "The pad, first values", read by part.py at B1 to B5 and C7; only the binding rulings not in the blueprint, by id with one line each. | 120 |
| 7. Checks during the build | The two-hourly checker; the gates; what comes back (redacted); a warning that hidden twins replay each story by another route, after Save and Continue and at night; mend before the next story step. | 280 |
| 8. Saving, pausing and cost | Commit and push cadence; STAMP; the allowance rule; the cost rows (start, two-hour, gates, pause, blocked, end) with exact model names. | 330 |
| 9. Finish and hand-off | The replay, the guards, the reverse trace, the finish pictures, the report in plain words (what he can play, stories by id, decisions, gaps, orphans, set-aside items, hours and points); the builder does not judge go or no-go. | 220 |
| 10. Fix rounds | 4.10 in full, used only when the checkers fire a round. | 250 |

The step list for stage 1, as a draft for item 14. Shares are estimates of the builder's 46 to 72 hours (REVIEW's 41 to 64 plus about 5 to 8 for the labs); at the top of the band 5% is 3.6 hours, so no step plans above four. Gates, helpers and fix rounds are outside the 100. 131 of the 464 rows name S01 as their proof but are mostly built in phases A and B. Item 14 adds each step's part ids and data files from COVERAGE-1.csv, its time budget and its finish test in full; in the prompt the "Builds" cells become ids.

| Step | Share | Builds | Proves |
|---|---|---|---|
| A1 Start and plumbing | 4% | ready-made start checked by hash; fixed logic step and job queue; tick budget; clock at 120 real seconds a game hour; the position guard over every person; FAULTS on screen; dead rules to zero; the subagent trial (4.2), also proving the conductor gets the builder's result in its own turn and that a session ended mid-step resumes from PROGRESS.md with no lost commits | tick timing over 6,000 ticks; same week twice; the guard on the four planted cases |
| A2 The test door and input | 4% | screen(), mix(), perf(), places(), road(), control(); the screen log at four frames a second (EXPERIENCE-BOTS-v2 section 2 item 5); seeded launch; saves as hand-overs; one input layer for keys, mouse and pad, with a stubbed pad for tests | door contract tests, shared with the PC's bots |
| A3 The data spine | 3% | every stage 1 data file loaded by schema with src; the numbers lint; validator in the build; the data sweep's figures homed | data checks on the data rows that are game files |
| A4a Deeds and things | 4% | the deed record, things with owners, the ledger of obligations, one seed | FOUNDATION B's tests for these; the money invariant |
| A4b Ties, reading, sight and sound, saves | 4% | ties, the reading per person (G26 shape), sight and sound map (G12), saves with content versions and district keys | FOUNDATION B's tests for these; save and load give the same next ten minutes; TECH-PLAN 4's converter test (every story save loads after a version change) |
| A5 One owner per fact | 2% | the bridge names which town owns each fact; the double police owner removed | the town's goldens; same week twice |
| B1 Walking, camera, doors, prompts | 3% | the labs part (13c id): the walking lab and Labs menu (pace, turns, tight rooms); PlayStation prompts | lab drills; he can try it |
| B2 The driving yard | 2% | the driving study's car as the cab from the start; drills: corners, handbrake, wet and dry, a chase, a fare stop, the quay edge | lab drills; the driving gate's rules |
| B3 The fight ring | 3% | drills: one on one, two on one, with Ron, a knife (lab only, town in stage 2), a takedown from behind, careful or wild opponents; `combat_sim.py` first values; COMBAT-SYSTEM homed | lab drills against results.json |
| B4 The stealth yard | 2% | drills: light and dark, noisy floors, a watcher's glance, a foot tail; CS-12 | lab drills |
| B5 The gun range and publishing | 2% | drills: targets at 3, 8 and 15 m, moving targets, a hold-up, armed men taking cover, revolver and sawn-off (CS-23, RT-10, CS-31, lab only, town in stage 3); publish the labs page | lab drills; gate 1 |
| C1a S01, the world | 5% | the world as met in the first minutes: crowd (GV2, bodies differing in height, build and age), looks and sound light, Sheila's walk-round | S01's world and walk-round lines |
| C1b S01, talk and the Ledger | 5% | the talk screen; the act menu with suggested lines for the acts S01 meets; R20; the pad route into talk; the Ledger's four pages (Open, People, Day book, Money) at the whole game's shape; the AI notice; CS-25's subtitles; BRAIN-SWITCH homed | S01 whole |
| C2 S02 The first fare | 4% | fares by landmark, the radio, watch and clocks, dusk | S02 |
| C3 S04 Ron's ask | 3% | the ask, decisions asked twice, the coat, two things, the drawer, the wait key | S04 |
| C4a N05 The beat constable | 4% | challenge, chase and search; the claim check | N05 |
| C4b S05 The carry | 4% | the landing; the yard and lanes (GV5 cramped lanes); fail forward (law 6) | S05, SM-08; gate 2 |
| C5 S03 The debt book | 4% | debts, the debt book, fronting up, street manners; ECONOMY-DESIGN and PRICES-WAGES homed | S03 |
| C6 N01 and S06 The count | 4% | it comes back by people meeting; the count and the wash | N01, S06, SM-04 |
| C7 N02 Every act by pad | 4% | suggested lines for every remaining act; sums and third persons on the pad; extends the typed path of 4.4 (R20, built at C1b) | N02 |
| C8 S07 The day shift | 4% | fare wrinkles, the runner, the horn | S07 |
| C9a N03 Lee's £15 three ways | 3% | the routes by talk and scheme; watchers | N03 |
| C9b S08 Lee stands | 4% | the first fight in the town, the named witness branch | S08; gate 3 |
| C10 N04 Searching a downed man | 2% | search, held facts, robbery as a deed | N04 |
| C11a S09 The town by hour | 3% | routines and crowd by hour and weather; happenings | S09's evening lines |
| C11b S09 The evening's deeds | 3% | a side story; minding; hold-ups light (1.6.15, WI-P12: no input refused, a weapon drawn at a counter) | S09 whole |
| C12 N06 and the coat | 4% | the quiet routes; the counter lift (1.6.13) and the coat slot (GV-02) light, so SM-01 is played, never set | N06, SM-01; gate 4 |
| D1 The guards and lints | 3% | S37 to S41 over every story; the clock-times lint; the 7.1 bars self-measured | S37 to S41 |
| D2 Replay and hand-off | 4% | all 15 stories twice on the published build; the three finish pictures (a grey day, a bright spell after rain, a night; also in FINISH-1.md); reverse trace; report; publish | the hand-off to the checkers |

Phase totals: A 21, B 12, C 60, D 7.

---

## 6. Each failure and its guard

| Failure (section 3) | Guard in the method |
|---|---|
| F1 too few stories, thin | 4.1 one story at a time, each step building its rules in depth; shares and the two-hour cost row (4.7) show the pace early |
| F2 rules proved but unused | 4.3 no row proved by a rule-piece case alone; dead rules at zero; reverse trace for orphans; 4.4 point 4 |
| F3 scripted-path passes | 4.4 hidden twins off the path; 4.5 a second route picked by the conductor at every step, and gates on the pinned build |
| F4 judged by records | 4.4 tests only through the test door, by an allow-list; the drawn head's turn (TECH-PLAN 8) |
| F5 staging for behaviour | 4.5 the position guard over every person, seen or unseen, proved on the four 20 November cases; 4.1 no story code |
| F6 builder changed its finish line | 4.4 tests frozen against the "tests red" commit by git; 4.9 never edit a finish-line test, log a decision instead; 4.5 the builder never declares done |
| F7 unseen faults | 4.5 FAULTS empty at every step; A1 faults on screen |
| F8 the Ledger lied | 4.5 the money invariant and the Ledger-line trace at every step; A3 data checks; hidden data checks |
| F9 stubs as features | 4.3 every row proved in play; 4.5 the two-hourly real, thin or fake reading; finish line's blind questions and chaos play |
| F10 generous self-judging | 4.5 the conductor runs the checks, checkers judge the stage; 4.11 reviewer samples rows at source |
| F11 set-up time and lost work | 4.1 phase 0's ready-made start; 4.6 commits per step and pushes every 20 minutes; 4.8 one browser for deciding runs |
| F12 giant, stale prompt | 4.2 no blueprint text in the prompt; parts read by id at each step; section 5's size target and ids-only headings; 4.11 cold-start drill |
| F13 fix lists left open | 4.5 findings mended before the next story step, two attempts then set aside or blocked; 4.10 fix rounds with a fixed rule |
| F14 feel bound to the cloud, late car | A1 fixed logic step; phase B labs with the study's car from the start; feel numbers as data rows for measured values later |
| F15 two owners for one fact | A5 one owner per fact |
| F16 stale allowance readings | 4.6 the projection from the newest readings, no step on a reading over 24 hours old or none since the reset, and the headroom check before each step; phase 0 proves the readings can be read |

---

## 7. Open questions for the owner

No question of money, scope or canon needs his word before item 14. Three things need his hand, all in daytime:
1. Create the private hidden-checks repository (phase 0 item 4). Until he does, option 2 holds.
2. Approve the heartbeat's creation once, with its approval set to automatic (phase 0 item 9).
3. Only if the advisor cannot read one of S1, S2, S12, S13, S14 or S15 whole: one line asking him to accept the reader's condensation for that source.

His one choice comes with the two-hour cost row (4.7), in this form, so it takes one tap:

When the two-hour row projects stage 1's cost, which do you want?
- A (recommended): let it run to the stage's end across as many weekly resets as it needs, pausing at 85% each week.
- B: let it run this week only, then decide again on the next reading.
- C: stop and cut stage 1's scope with the advisor before going on.

If he does not answer, the build goes on as A.
