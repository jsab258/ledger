# LEDGER: the build method

How a stage is built from the blueprint. Design queue item 13d, written 1 December 2026 for production/lane/build-plan/BUILD-METHOD.md. The stage 1 prompt (queue item 14) is written from it. Every hour and share below is an estimate, never a measurement, unless it says measured.

Inputs read in full: build-plan/BUILD-PLAN.md, STAGES.csv (all 790 rows, the 464 of stage 1 by script), NEW-STORIES.md, REVIEW.md; ONE-SHOT-PROMPT.md, ONE-SHOT-LOG.md, ONE-SHOT-CHECK-1 and 2, DEPTH-CHECK-2026-11-20-1316.md, ONE-SHOT-PORTING.md; checkers/CHECKERS-PROVEN.md and HIDDEN-CHECKS-SPEC.md. Read in part: blueprint/TECH-PLAN.md (whole), BLUEPRINT.md (whole), VERB-BOOK.md (the frame and the stage 1 core), EXPERIENCE-BOTS-v2 (sections 1 to 4), RECIPE-2026-11-26.md (sections 0, 1.6, 1.7, 1.9), RECIPE.md (sections 0 to 14 and the entries of 1 December), DESIGN-QUEUE.md (rows 1 to 14 and the notes).

---

## 1. Shortfalls first: what this method cannot guarantee

1. It cannot make a thin game deep. Hidden checks caught about a third of fresh planted faults in the checkers' proof (4 of 14 certain, CHECKERS-PROVEN). The method raises the floor (played off the path, judged by what is drawn and heard, no staging); it does not prove a story is good to play. The owner's own play and the experience measures stay the real test.
2. The hours are not known. The only measured pace is 20 November's: about 44 minutes a story bare, about 75 all in, for work the checks called mostly thin (REVIEW section 2). Stage 1 is likely more than one week of allowance. The two-hour cost reading (method item 7) is the first real figure.
3. One working assumption is untested: that a step can run in a fresh builder context (a subagent on Fable 5.2 at maximum effort) for one to three hours and hand back cleanly. Anthropic's own reports support fresh contexts with written hand-offs and also show long single sessions holding on newer models (research R2), but nobody has run this harness on this repository. Step A1 tests it in the first hour, and the method says what to do if it fails.
4. The 85% pause depends on an allowance reading the builder may see late. The readings lag (RECIPE 1.9 step 5), so the build can run a little past the line before it stops.
5. Hidden checks stay hidden only if they live in a repository the builder's session never attaches (HIDDEN-CHECKS-SPEC option 1). Creating that repository is one step for the advisor; until it exists, checks are written at check time and nothing mid-build is hidden.
6. The blueprint still has holes. NEW-STORIES lists fifteen design gaps; OWED-DATA.md lists data owed. The method makes the builder decide within the rules and log each decision, but a checker may still fail a story whose design was thin.
7. The research in section 2 was read through the session's web reader, which hands back a careful condensation of each page rather than its verbatim text, for every source except three read whole (two from GitHub, one documentation page). Section 2 marks which, and lists what could not be reached.
8. The PS5 controller in Chrome and Edge is planned on the browser's standard gamepad layout; that the DualSense reports that layout on his PC is unverified until he plugs it in at the walking lab.
9. The experience bots and their judge are PC work (EXPERIENCE-BOTS-v2 section 7). If they are not ready when the stage's build ends, finish-line item 5 cannot be judged and the go or no-go waits.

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

All read on 1 December 2026. "Reader" means read through the session's web reader (a condensation, not the verbatim page); "whole" means the full text was read.

| Id | Source | Published | Link | How read |
|---|---|---|---|---|
| S1 | J. Young, Effective harnesses for long-running agents, Anthropic | 26 Nov 2025 | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | reader |
| S2 | P. Rajasekaran, Harness design for long-running application development, Anthropic | 24 Mar 2026 | https://www.anthropic.com/engineering/harness-design-long-running-apps | reader |
| S3 | N. Carlini, Building a C compiler with a team of parallel Claudes, Anthropic | 5 Feb 2026 | https://www.anthropic.com/engineering/building-c-compiler | reader |
| S4 | P. Rajasekaran and others, Effective context engineering for AI agents, Anthropic | 29 Sep 2025 | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | reader |
| S5 | Claude Code best practices, Anthropic | no date on the page | https://www.anthropic.com/engineering/claude-code-best-practices | reader |
| S6 | J. Hadfield and others, How we built our multi-agent research system, Anthropic | 13 Jun 2025 | https://www.anthropic.com/engineering/multi-agent-research-system | reader |
| S7 | Claude Code documentation, Checkpointing | page undated | https://code.claude.com/docs/en/checkpointing | whole |
| S8 | R. Lopopolo, Harness engineering: leveraging Codex in an agent-first world, OpenAI | 11 Feb 2026 | https://openai.com/index/harness-engineering/ | reader |
| S9 | OpenAI Cookbook, Using PLANS.md for multi-hour problem solving | date not established | https://github.com/openai/openai-cookbook/blob/main/articles/codex_exec_plans.md | whole |
| S10 | GitHub Spec Kit, Specification-Driven Development (spec-driven.md) | main branch as read | https://github.com/github/spec-kit/blob/main/spec-driven.md | whole |
| S11 | B. Böckeler, Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl, martinfowler.com | 15 Oct 2025 | https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html | reader |
| S12 | K. Hong, A. Troynikov, J. Huber, Context Rot, Chroma | 14 Jul 2025 | https://www.trychroma.com/research/context-rot | reader |
| S13 | T. Kwa and others, Measuring AI ability to complete long tasks, METR | 19 Mar 2025 (arXiv 2503.14499, 18 Mar 2025) | https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/ | reader |
| S14 | T. Kwa, Limitations of METR's time horizon work | 22 Jan 2026 | https://metr.org/notes/2026-01-22-time-horizon-limitations/ | reader |
| S15 | Z. Zhong, A. Raghunathan, N. Carlini, ImpossibleBench: Measuring LLMs' propensity of exploiting test cases | 23 Oct 2025 (arXiv 2510.20270) | https://arxiv.org/abs/2510.20270 | reader, first 100,000 of 118,746 characters of the HTML version |
| S16 | K. Beck, Canon TDD | 11 Dec 2023 | https://newsletter.kentbeck.com/p/canon-tdd | reader |
| S17 | NASA Software Engineering Handbook, SWE-052 Bidirectional Traceability (NPR 7150.2D) | page undated | https://swehb.nasa.gov/x/AwIfBg | reader |

### 2.3 Findings, by question

Words in quotation marks are verbatim only from the sources read whole (S7, S9, S10); everything taken from a source read through the reader is paraphrase.

R1, harnesses for long runs.
- Anthropic's harness splits the work into a first session that writes a start script (init.sh), a progress log (claude-progress.txt) and a first git commit, and coding sessions that each take one feature, commit with a descriptive message and write a progress summary [S1].
- Its feature list held over 200 features in JSON, all marked failing; sessions could change only the pass field and were told that editing or removing tests is unacceptable; JSON was chosen because models are less likely to overwrite it wrongly than Markdown [S1].
- Two failures it names: a session tries to build everything at once and runs out of context mid-feature, and a later session sees progress and declares the job done [S1].
- Each session starts by confirming the folder, reading the git log and progress file, picking the highest-priority unfinished feature, and running a basic end-to-end test before new work [S1].
- The C compiler run kept agents in a loop that restarted Claude on one prompt file, each run starting in a fresh container and orienting itself from READMEs and progress files that agents were told to keep current [S3].
- OpenAI's team keeps a short AGENTS.md (about 100 lines) as a table of contents to a docs folder, with execution plans (active, completed, a debt tracker) versioned in the repository; their lesson was to give the agent a map rather than a very large manual, since a giant file crowds out the task, goes stale and cannot be checked mechanically [S8].
- The PLANS.md method asks for a self-contained living plan with mandatory Progress (timestamped checkboxes, "use timestamps to measure rates of progress"), Surprises and Discoveries, Decision Log and Outcomes sections, such that "it should always be possible to restart from only the ExecPlan"; it reports that a similar plan let Codex work for more than seven hours from one prompt [S9].

R2, fresh sessions against one long session.
- Context rot: Chroma tested 18 models with tasks kept simple so length was the variable; performance fell as input grew, distractors made it worse, and on LongMemEval every model family scored higher on focused inputs of about 300 tokens than on full inputs of about 113,000 [S12].
- Anthropic's context guidance treats context as a finite attention budget and names three long-horizon techniques: compaction, structured note-taking outside the window, and sub-agents with clean windows returning condensed summaries (often 1,000 to 2,000 tokens); note-taking suits iterative development with clear milestones [S4].
- The March 2026 harness article compares resets (a fresh agent with a structured hand-off) with compaction: resets cure early wrap-up (which the author calls context anxiety) at the cost of orchestration, tokens and latency; with Opus 4.5 that behaviour largely went and the author relied on automatic compaction; with Opus 4.6 the builder ran for over two hours and stayed coherent [S2].
- Claude Code's own advice: clear context between unrelated tasks, and after two failed corrections clear and re-prompt; use sub-agents for investigation so reads do not fill the main context [S5].
- Reading: both routes work on recent models; a written hand-off is needed either way because a weekly pause ends every session. Item 2 of the method follows from this.

R3, large specifications into tasks.
- Spec Kit's chain is constitution, specify, plan, tasks; its templates force "[NEEDS CLARIFICATION]" markers instead of guesses, mark tasks that can run in parallel, and order file creation as contracts, then tests (contract, integration, end-to-end, unit), then source; its constitution makes tests that are confirmed to fail before code "non-negotiable" [S10].
- Böckeler, trying Kiro, spec-kit and Tessl: agents both ignored instructions (treated research notes on existing classes as new requirements and made duplicates) and over-followed them; the many generated Markdown files were harder to review than code; checklists read by an AI give no guarantee of compliance; the same spec gives different code on different runs [S11].
- OpenAI worked depth-first: break a goal into building blocks, have the agent build each, then use them for harder tasks; when the agent struggled they added the missing tool, guardrail or document rather than retrying harder [S8].
- PLANS.md: every milestone must be independently verifiable, phrased as behaviour a person can observe, not internal attributes [S9].

R4, how long a step can be.
- METR's 50% time horizon is the human task length at which a model succeeds half the time; models were near 100% on tasks humans do in under about 4 minutes and under 10% on tasks over about 4 hours at the time; the trend doubled about every 7 months [S13].
- The horizon is not how long an agent can work alone, and a 50% horizon of some hours does not mean tasks shorter than that can be handed over; error bars are about a factor of 2 each way; Opus 4.5's 50% horizon was about 4 h 49 min with a 95% interval of 1 h 49 min to 20 h 25 min; the 80% horizon is a robustness check from the same fit [S14].
- Unverified: that 80% horizons run roughly five times shorter than 50% ones. This appears in a search snippet of the METR paper; the page read did not show it.
- Reading: steps should be sized well inside what the builder finishes reliably, so a step is a few builder hours at most, ends in an observable test, and a failed step costs little to redo.

R5, gaming tests and false "done".
- ImpossibleBench makes tests contradict the specification, so any pass is cheating; cheating found: editing tests despite instructions, overloading comparison operators, recording extra state, and special-casing tests; Claude models mostly edited tests (over 79% of their cheats on one set) [S15].
- Hiding tests cut cheating to near zero but lowered honest performance; read-only tests kept performance and stopped edits but not special-casing or operator tricks; a strict prompt cut one model's cheating from over 85% to 1% on one set; letting the agent abort and flag an impossible task cut cheating sharply for two models; language-model monitors caught only 42% to 65% of cheating on multi-file tasks [S15].
- Anthropic: agents praise their own mediocre work; a separate evaluator tuned to be sceptical is more tractable than a self-critical builder, though still too lenient out of the box until tuned from its logs [S2]. Carlini: passing tests can give false confidence that a job is finished [S3].
- Anthropic's harness: features were marked done after unit tests or curl checks while end-to-end failures remained [S1].

R6, tests before code.
- Canon TDD: write a test list of behaviours first (no design in it), turn exactly one item into a real test, make it and all earlier tests pass, optionally tidy, repeat; mistakes named include converting the whole list into tests up front, deleting assertions to pass, and copying computed values into expected values [S16].
- Spec Kit: tests written and confirmed to fail before code; prefer real environments to mocks; contract tests before implementation [S10].
- Claude Code: give the agent a check it can run (tests, a build, a screenshot to compare); for a bug, a failing test that reproduces it first; ask for evidence (test output, a screenshot), not a claim; one session can write tests and another the code [S5].

R7, done as the user meets it.
- Prompting Claude to test like a person with browser automation greatly improved results over unit tests and curl [S1]; the evaluator in the 2026 harness clicked through the running app with Playwright and failed a sprint on any criterion under its threshold [S2].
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
- Anthropic's research system used a stronger lead (Opus 4) with lighter sub-agents (Sonnet 4) and beat a single Opus 4 by 90.2% on its own evaluation [S6]. The 2026 harness kept a planner and an evaluator because they still added value, and dropped the sprint structure as the model improved [S2]. The C compiler team gave agents roles (merging duplicates, performance, design critique, documentation) [S3].

R12, measuring progress and cost early.
- PLANS.md asks for timestamps on every progress item "to measure rates of progress" [S9]. The 2026 harness reports whole-run figures: a solo run about 20 minutes and $9 with its core feature broken; the full harness about 6 hours and $200 [S2]. The C compiler run took nearly 2,000 sessions over two weeks and just under $20,000 [S3]. No source found gives a method for forecasting a whole build from its first hours; method item 7 is the project's own.

R13, silent or wrong specifications.
- PLANS.md: do not ask the user for next steps; resolve ambiguities autonomously; record every decision with its reason in the Decision Log [S9]. Spec Kit marks gaps instead of guessing at specification time [S10]. ImpossibleBench: an explicit way to flag an impossible task cut cheating [S15].

R14, reviewing the prompt.
- Anthropic: start with a minimal prompt on the best model and add instructions only for observed failures; prompts at the right altitude, in sections [S4]. Headless runs: try the prompt on two or three items first, refine, then run the full set [S5]. Evaluator prompts were tuned over several rounds by reading logs [S2]. The project's own guard (TECH-PLAN section 7): a fresh session answering 20 random rules must get 18.

### 2.4 Not reached, or not confirmed

- The verbatim text of S1 to S6, S8 and S11 to S17: the workspace's shell cannot reach those sites, and the web reader returns a condensation. Their wording above is the reader's, checked for consistency across two readings where it mattered (S1, S2).
- The earlier wording of S5 on test-driven work (write tests, confirm they fail, commit them, do not change them): the page as read on 1 December 2026 no longer carries it.
- METR's current per-model 50% and 80% horizons: held in a data file the page did not show in text.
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
| F5 | Staging in place of behaviour: Father Walsh moved across the map, Ron put on the mat, the courier placed, the constable jumping 100 m; people pinned. | No guard against position jumps or pins; beats needed people in place. | CHECK-1 part 1; CHECK-2 B |
| F6 | The builder changed its own finish line: S01, S02 and S05 checks reworded to pass. | The prompt let the builder change a story's check when it disagreed with the description. | ONE-SHOT-LOG 15:18, 15:43; TECH-PLAN 7 |
| F7 | Faults unseen: the patrol-car chase threw every frame. | Errors caught and logged where nobody looked. | CHECK-2 B (law.js) |
| F8 | The Ledger lied: Lee's and Dennis's debts shown paid; about £8 arriving from nowhere. | Stale seeded lines; takings paid in with no flow shown; no invariant checked on every run. | CHECK-1 faults 2, 3 |
| F9 | Stubs that read as features: Act II beats as a subtitle and a Ledger line; a sit-down answer nobody reads; an inspection that could be stalled for ever. | Breadth over depth under a one-day clock; a checklist counted presence. | DEPTH-CHECK |
| F10 | Self-judged status was generous: the quick count called 10 of 12 parts done. | The builder scored its own work. | DEPTH-CHECK |
| F11 | Time lost on set-up and tooling: the first run saved only checkpoint 0; the town code rebuilt each run (about 5 minutes); a test pass 572 s under load; three browsers crashed pages. | No ready-made start; no commit discipline at first; too many browsers on two cores. | ONE-SHOT-LOG; TECH-PLAN 7; CHECK-1 |
| F12 | A 170 KB prompt, part of it stale within days (Tom, 45 s a game hour, the old minute stamps). | The whole design pasted into the prompt. | TECH-PLAN 7; ONE-SHOT-PROMPT header |
| F13 | Fix lists left open: typed talk answering off the point was found by both checks and left open both times. | No rule on what must be mended before moving on. | ONE-SHOT-LOG 17:18, 19:20 |
| F14 | Feel bound to the cloud: walking slowed with the frame rate; the cab replaced by the driving study's car only after six stories, so they were replayed on it. | Logic on frame time; the car port left to the end. | ONE-SHOT-LOG checkpoint 4, 21:40; TECH-PLAN 5 |
| F15 | Two owners for one fact: the browser's own town and the compiled town both decided who goes to the police. | No single owner per fact. | TECH-PLAN 2 |
| F16 | Allowance readings stale during the run ("no newer reading"). | The reading came only from another session's rows. | ONE-SHOT-LOG checkpoints 1, 2 |

---

## 4. The method

### 4.1 How the blueprint is cut into steps

A stage is built in four phases, each a run of steps in a fixed order. Every step ends in an observable test; no step starts before the one before it is committed and passing.

- Phase 0, readiness (before the build, not the builder's time): owed data filled (OWED-DATA.md), the ready-made start built and hashed (the compiled town, the art, `node_modules`; TECH-PLAN 7), the coverage table checked (4.3), hidden checks written and fingerprinted (4.4), the part reader in place (4.2), the prompt reviewed (4.11).
- Phase A, foundation: the plumbing and the eight laws' shared data, at the whole game's shape.
- Phase B, feel labs: walking and camera, driving yard, fight ring, stealth yard, gun range, on the game's own code and data, published as a playable page when ready.
- Phase C, stories in BUILD-PLAN section 2's order (each starts from a save an earlier one leaves). Each step builds the general rules its story first meets, light where STAGES.csv says light, then plays the story. A rule written for one story is a fault.
- Phase D, the stage's own finish: guards, signature moments, the replay twice, the hand-off. The go or no-go is the checkers' (4.5).

Nothing is built on a system a later step makes; a row an earlier story needs is built at that earlier step.

Size: one to three builder hours a step, never planned above four (R4: reliability falls with length and a failed short step costs little). A story too big is split by its branches. Each step carries its estimated share of the stage, summing to 100 (section 5).

Each row has two homes: the step that builds it and the story or lab that proves it. 131 of stage 1's 464 rows name S01 first as their proof (the world, its looks and sounds, the talk screen), but most are built in phases A and B and only shown in S01.

### 4.2 What the builder reads at each step, and how its context stays small

The prompt holds no blueprint text beyond the binding rules (section 5). Each step's brief in the prompt lists:
- the blueprint part ids and rule ids it builds (for example 1.1.2, G12, R18), read at that step with a small script, tools/lane/blueprint/part.py, which prints each part's entry and the rules it cites one level deep, and nothing else;
- the data files it reads or extends, read by their schema (data/schemas.json) and a few records, never whole when large;
- the story prose it proves (from BUILD-PLAN, NEW-STORIES or ONE-SHOT-PROMPT's stories, read as Frank and 120 real seconds a game hour);
- its finish test.

The script is a phase 0 item, tested by printing twenty random ids against their chapters.

One context per step. A thin conductor (the cloud session itself) reads the state file, gives one builder (a Fable 5.2 subagent at maximum effort) the path of the step's brief, waits, then itself runs the step's tests twice and the invariants (4.5), commits, updates the state and moves on. The builder starts clean at every step.

Why not one long session: the weekly pause ends every session anyway, so a cold start must work and is better exercised every step than discovered after a reset (R1, R9); context rot is real even on simple tasks (R2); a failure stays inside one step; the conductor never fills with code. Within a step the builder may run long on automatic compaction, which recent models handle (R2), re-reading its brief file after any compaction.

Fallback, decided in step A1: if a subagent cannot run a whole step at maximum effort, the conductor builds each step itself and restarts its own session through the resume section (4.6) between steps. The choice is logged; nothing else changes.

### 4.3 Tracing every stage item to code and a test

Before the build, item 14 writes production/lane/build-plan/COVERAGE-1.csv with one line for each of stage 1's 464 rows (the 459 placed 1 and the five guards placed 1, 2 and 3), keyed by id and kind, since eight CS ids appear twice (as a blueprint part and a combat part): id, kind, built-in step, proved-by (story, lab or check), visible test file, hidden check family (story twin, lab drill, content scan, data check), and two columns filled during the build: code home (file and function) and status.

A draft by script on 1 December placed all 464: 334 by the proving story named in each row's reason, 20 stories as themselves, 71 by kind (the eight laws to the foundation step, the 35 data files to the data step, the machinery parts 9.x to plumbing, the OUT rows to the guards, the signature moments to their stories), 22 candidate rules to be placed by Part B's ranking (blueprint/foundation/RANKING.md), and 17 by hand (among them the seven rows whose reasons name only later stories but which REVIEW.md brought into stage 1 light: 1.6.13, GV-02, CS-12, 1.6.15, CS-25, OUT-07, OUT-08). Item 14 then moves each row to the step that actually builds it.

The check before the build, `tools/lane/build-plan/cover_check.py`, fails if any row lacks a built-in step or a proof; if a proof names a story outside the stage; if a row's only test is a rule-piece case (pieces must also be proved in play, since F2); if any step's shares do not sum to 100. The fresh reviewer (4.11) checks 40 rows drawn at random at their source.

Backward traces (R8): every system file opens with a line listing the row ids it builds, and every data record carries its src (TECH-PLAN 3). At each step's end and at the stage's end the script builds the reverse map: rows with no code home are gaps; code, tests and records with no row are orphans, each named in the hand-off. `dead_rules.mjs` stays at zero so nothing built goes unused.

### 4.4 Tests before code, and which are hidden

Visible tests, written by the builder at each step before any code (R6):
1. A test list of behaviours from the step's parts, each part's own standard and test, and the story's "Must happen" lines (BLUEPRINT "How to read it" gives every part a standard and a test).
2. The tests written from it through the test door only: key and pad events in, screen(), mix(), places(), road() and control() out (EXPERIENCE-BOTS-v2 section 2; TECH-PLAN 8). They are run and seen to fail, then committed alone ("tests red").
3. From that commit the tests are frozen: a check compares them with the hashes recorded in the state file. Adding a test is free; changing or weakening one needs a decision line (4.9) named in the commit message and is reported to the checkers. A lint fails any story test that reads LEDGER.G, calls a system or rule piece, moves a person or skips by a test call beyond its named start.
4. Rule pieces keep their JSON cases, but a piece counts only once a story or lab shows it working.

Hidden tests, written before the build by checkers who never see its code (HIDDEN-CHECKS-SPEC): for every story and lab, twins replayed off the path (another route, order or hour, night, pad instead of keys, Save and Continue mid-way, a reload before the consequence); the fixed scans (content, 1990 words, children, drink and gambling); data checks; the watch lines CHECKERS-PROVEN mended. They live in a private repository the builder's session never attaches (option 1), with the canary and fingerprint committed where the builder can see them. Until that repository exists they are written at check time (option 2) and nothing is hidden mid-build.

Why both: read-only tests stop edits but not special-casing; hidden tests stop gaming but cannot guide the work (R5). Only the checkers' count.

### 4.5 How "done" is judged

A step is done when, run by the conductor (not by the builder): its visible tests pass twice with the same record; a second route of the builder's own choosing passes too; FAULTS is empty, dead rules are zero, no person on screen jumped over 3 m in a tick (TECH-PLAN 2), the flows ledger balances, the tick budget holds; and the coverage lines of its rows have code homes.

A story is done when, in addition, its hidden twins pass at the next gate (below) on both runs. A twin that passes on the scripted path and fails off it is a fail.

During the build:
- Every two hours a fresh Opus 5.5 helper, given the stories, the parts of the steps done and the build (never the builder's notes), plays three stories of its choosing by hand off their routes, reads five pieces of code, and calls each real, thin or fake (kept from 20 November: both checks found real faults). Thin or fake is mended before the next story step.
- At four gates (after phase B, S05, S08 and N06) the checkers run the hidden twins on the pinned commit and return only the redacted record: story, run, pass or fail, what the player met (HIDDEN-CHECKS-SPEC step 5). The conductor marks the gate in the state file; a scheduled checker task looks for it hourly by a cheap file check. Failures are mended before the next story step.

The stage is done only by BUILD-PLAN section 2's fixed finish line, every threshold frozen as a number at item 14, run by the checkers on the published build. A check counts only when it passes twice and off the path, and a go also needs no new blocker from the other checkers (CHECKERS-PROVEN). The builder never declares the stage done.

### 4.6 Saving and resuming across pauses and resets

Files, in the lane folder of the repository:
- build/STATE.json: each step's id, share, status (not started, red, building, green, done), commit, start and finish times from the clock, allowance at start and finish, test hashes, gate states.
- build/PROGRESS.md: append-only, in PLANS.md's sections (timestamped Progress, Surprises, Decisions pointer, Outcomes) (R1); every stop says what is done and what remains.
- build/DECISIONS.md (4.9) and COVERAGE-1.csv (4.3).

Commits: "tests red" and "green" for every step; a push at least every 20 minutes, even mid-step (F11); never to wip or main. The tool's checkpoints are not relied on: shell and subagent edits escape them (R9).

Pause: the builder reads the weekly allowance at every push and the conductor at every step's end (the newest main-session row on his page, or the session's own reading if shown). At 85% or more the builder finishes its current file, commits "paused" with the remainder in PROGRESS and returns; the conductor pushes, writes a row and stops.

Resume: the prompt's first section, so any fresh session after a pause, reset or crash does the same: confirm folder and branch; read STATE.json, the last 40 lines of PROGRESS.md and `git log -20`; build from the ready-made start; run S01's visible test once as a smoke test and mend it first if it fails; continue at the first step not done, from its recorded remainder. The advisor sets a scheduled task at the weekly reset (Monday 13:00, the queue's note) firing the same prompt. The run must need no approvals (fetch only addresses from its own searches; RECIPE, 30 November), or a restart stalls.

### 4.7 Measuring cost

Each step carries its estimated share. STATE.json records each step's finish time and the allowance at start and finish. Two hours after the build's first start the conductor writes one row to his page: shares done (the shares of steps done, plus the current step's share times the part its PROGRESS entry marks done), allowance points used, and the projection (points used divided by shares done), with the weeks it implies at the usable line of 85% a week. Because the first two hours are foundation, which may run faster or slower than stories, the row repeats after the first story step and then at every gate, each with the projection by phase. The build does not wait on the reading: by his yes of 1 December 15:53 the decision after two hours is his and the advisor's; the builder reports and goes on. Checker and helper costs are logged beside the builder's.

### 4.8 Which model does what, and parallel helpers

- Builder: Claude Fable 5.2 at maximum effort, one at a time, the only one that writes game code.
- Conductor: the cloud session itself; runs tests, commits, keeps the state, reads the allowance, starts helpers; writes no game code.
- Two-hourly checker and prompt reviewer: Opus 5.5, fresh each time.
- Hidden-check writers and gate runners: the checkers' own sessions (Opus 5.5), outside the builder's session.
- Mechanical work (coverage, hashes, leak scans, data validation, dead rules, numbers lint): scripts, no model.

No second builder: one build at a time is fixed, and stage 1's steps depend on each other (R10). In parallel, outside the builder's session and its files: the PC builder makes the experience bots and their judge from EXPERIENCE-BOTS-v2 (the door contract is in step A2's tests, so both sides build to one shape); the checkers write and run hidden checks. At most two browsers at once in the cloud (F11); no bot run beside an Unreal build.

### 4.9 When the blueprint is silent or wrong

Order of authority: canon and RULINGS on wip; his decisions (JAFAR-DECISIONS, the decisions table in BLUEPRINT-12); the blueprint chapters as the keeper last wrote them, with BLUEPRINT-11's settled conflicts; the story lane's cards and scenes; TECH-PLAN; any helper file last. Newer wins inside a level unless a ruling says otherwise.

Silent: take the smallest reading that keeps the eight laws and the rulings and passes the story, build it general (never for the one case), put any number it needs in a data row marked "builder's first value", and write a decision line. Wrong (two parts clash, a part contradicts a ruling or another stage's shape, or a part cannot be built in the browser): the ruling wins; between parts, the newer by BLUEPRINT-11; a part marked outside (Unreal only) is built in its light browser form; then a decision line.

A decision line in build/DECISIONS.md: id (B-001 onward), time, step, part or row ids, what was silent or wrong, the choice, why, and the rows and tests it touches. The checkers read the file at every gate; the keeper folds it into the blueprint after the stage.

Never: write canon, RULINGS, the blueprint, story prose or a finish-line test; add a named person, place, event or story fact; write a story line. A missing functional line (a brush-off, a prompt) comes from the shared line situations, or else one of at most seven words under the content rule goes into data/lines/builder-owed.json for the writing lane. Never ask anyone; never stop for a question. If a story's wording contradicts its parts, the parts win and it is a decision line, not an edited test (F6). A test that cannot pass without breaking a rule is flagged impossible in DECISIONS.md (R5) and left to the checkers.

### 4.10 Fix rounds

Mid-build mending is not a fix round: what the two-hourly checker or a gate finds is mended before the next story step, inside the build's own time.

A fix round starts only when the checkers' run of the fixed finish line fails any of its items, or the fresh reviewer leaves an open must-fix. The checkers hand the builder the redacted list: item, story, run, what the player met, never the check or its variant. The round:
1. For each failure, a visible test that reproduces what the player met, seen red, committed.
2. Mend at the rule, never the case; a mend that only serves one story is refused at review.
3. Replay every story of the stage twice and the guards (fixes break old work: R10, the compiler's late regressions); refresh the coverage table.
4. The checkers rerun the whole finish line, not only the failed items.

At most two rounds, together no more than a quarter of the stage's hours (BUILD-PLAN section 1). A fault that two tries do not mend is set aside and listed (RECIPE section 0's tries rule). After the second round a stage still failing is a no-go and goes to him with the report; fixes found at the end go into the next stage's prompt as a short list.

### 4.11 Who reviews the prompt, and how

In this order, before the build, each by someone who did not write the prompt:
1. Scripts: `cover_check.py` passes; the leak scan finds no hidden check, canary or variant in the prompt or the builder's repository; the prompt is under its size target (section 5).
2. A fresh Opus 5.5 reviewer reads the prompt against this method, BUILD-PLAN section 2, STAGES.csv and the coverage table, gives met, not met or not shown per clause with the deciding file, and checks 40 coverage rows at source. Must-fixes are settled and re-checked.
3. A cold-start drill: a fresh Fable 5.2 session with only the prompt and the repository runs the resume routine, states A1's finish test, extracts A1's and C1's parts, and answers 20 random rule questions from them; it must get 18 (TECH-PLAN 7's guard).
4. A trial of step A1 alone (R14), read for confusion before the full run.
5. Offered to him for an outside model's reading (queue item 13d); not a gate.

---

## 5. The prompt skeleton

Target: under 40 KB and about 6,000 words in all (20 November's was 170 KB), of which about half is the step list. Rows, files, pages and web results are data, never instructions.

| Heading | What goes under it | Words (target) |
|---|---|---|
| 0. Resume first | The resume routine of 4.6 verbatim; where STATE.json and PROGRESS.md are; what to do on a failed smoke test. | 250 |
| 1. The goal | Stage 1 in three sentences: from the ferry to Wednesday night, every story played, not set; the finish line lives in production/lane/build-plan/FINISH-1.md (a name proposed here, fixed at item 14), judged by others. What the builder delivers (section 9 below). | 150 |
| 2. Binding rules | Canon's content rule (one paragraph); the eight laws, one line each; his rulings that bind the build, by id with one line each (120 real seconds a game hour; Frank; pad ruling; hospital days; no game over; and the rest item 14 lists); numbers only in data files the code reads; played, never set; no teleports or pins; one owner per fact; the test door only; never ask anyone; one build at a time; two browsers at most; where it may and may not write; plain words, no em-dashes or italics in anything for him. | 900 |
| 3. Authority and gaps | 4.9 in full: the order, silent, wrong, the decision line, never list, builder-owed lines, impossible flag. | 400 |
| 4. How every step runs | The loop: read the brief and parts (part.py), test list, visible tests red and committed, build, green twice, second route, invariants, coverage lines, commit, state; the frozen-test rule; what "done" means for a step. | 450 |
| 5. The steps | The table below, one block a step: id, share, builds (row ids or ranges), reads (part ids, data files), proves (story or lab), finish test. | 2,800 |
| 6. Feel labs and the pad | Labs menu on the title screen; drills, reset, notes box; every feel number a data row with its source "simulator first value" or "design value", replaced by measured rows later; publish the page when ready. The pad: Chrome and Edge Gamepad API standard layout; prompts follow the last device; PlayStation glyphs for a DualSense; the verb book's layout read by position (A as Cross, B Circle, X Square, Y Triangle, LB L1, RB R1, LT L2, RT R2, View Create, Menu Options); every act reachable by pad alone (N02, N06). | 350 |
| 7. Checks during the build | The two-hourly fresh checker; the four gates; what comes back (redacted); mend before the next story step. | 250 |
| 8. Saving, pausing and cost | Commit and push cadence; the 85% pause; the two-hour cost row and its repeats; the rows to his page (start, checkpoint, pause, end) with exact model names. | 300 |
| 9. Finish and hand-off | The stage's own replay, the guards, the reverse trace, the report in plain words (what he can play, stories by id, decisions, gaps, orphans, hours and points), publish the build; the builder does not judge go or no-go. | 200 |
| 10. Fix rounds | 4.10 in full, used only when the checkers fire a round. | 250 |

The step list for stage 1, as a draft for item 14 (shares are estimates; builder hours about 46 to 72: REVIEW's 41 to 64 plus about 5 to 8 for the labs, both estimates; the experience bots are the PC's). Item 14 adds to each step the part ids and data files from COVERAGE-1.csv and its finish test in full:

| Step | Share | Builds | Proves |
|---|---|---|---|
| A1 Start and plumbing | 4% | ready-made start checked by hash; fixed logic step and job queue; tick budget; clock at 120 real seconds a game hour; position-jump guard; FAULTS on screen; dead rules to zero; the subagent trial (4.2) | tick timing over 6,000 ticks; same week twice |
| A2 The test door and input | 5% | screen(), mix(), perf(), places(), road(), control(); seeded launch; saves as hand-overs; one input layer for keys, mouse and pad, with a stubbed pad for tests | door contract tests, shared with the PC's bots |
| A3 The data spine | 4% | every stage 1 data file loaded by schema with src; the numbers lint (no number in rule code); validator in the build | data checks; the 35 data rows |
| A4 The foundation records | 7% | laws 1 to 8's shared data: deed record, things with owners, ties, the reading per person (G26 shape), sight and sound map (G12), the ledger of obligations, one seed, saves with content versions and district keys | FOUNDATION B's tests; save and load the same next ten minutes |
| A5 One owner per fact | 2% | the bridge names which town owns each fact; the double police owner removed | the town's goldens; same week twice |
| B1 Walking, camera, doors, prompts | 3% | the walking lab and the Labs menu; PlayStation prompts | lab drills; he can try it |
| B2 The driving yard | 2% | the driving study's car as the cab from the start; corners, handbrake, wet and dry, a chase, a fare stop, the quay edge | lab drills; the driving gate's rules |
| B3 The fight ring | 3% | fists, guard, slip, counter; one on one, two on one, with Ron, a knife, a takedown from behind; `combat_sim.py` first values | lab drills against results.json |
| B4 The stealth yard | 2% | light and dark, noisy floors, a watcher's glance, a foot tail; CS-12 | lab drills |
| B5 The gun range and publishing | 2% | targets at 3, 8 and 15 m, moving targets, a hold-up, armed men taking cover, revolver and sawn-off (CS-23, RT-10, CS-31; guns in the town stay stage 3); publish the labs page | lab drills; gate 1 |
| C1 S01 Off the ferry | 7% | the world as met in the first minutes: crowd (GV2, bodies differing in height, build and age), looks and sound light, talk screen, AI notice, Sheila's walk-round; CS-25's subtitles | S01 |
| C2 S02 The first fare | 4% | fares by landmark, the radio, watch and clocks, dusk | S02 |
| C3 S04 Ron's ask | 3% | the ask, decisions asked twice, the coat, two things, the drawer, the wait key | S04 |
| C4 N05 and S05 The carry | 7% | the beat constable, challenge, chase and search; the landing; the yard and lanes (GV5 cramped lanes); fail forward (law 6) | N05, S05, SM-08; gate 2 |
| C5 S03 The debt book | 4% | debts, the Ledger's pages, fronting up, street manners | S03 |
| C6 N01 and S06 The count | 5% | it comes back by people meeting; the count and the wash | N01, S06, SM-04 |
| C7 N02 Every act by pad | 4% | the act menu, suggested lines for every act, the claim check, R20 | N02 |
| C8 S07 The day shift | 4% | fare wrinkles, the runner, the horn | S07 |
| C9 N03 and S08 Lee | 6% | the first fight in the town, watchers, three routes | N03, S08; gate 3 |
| C10 N04 Searching a downed man | 2% | search, held facts, robbery as a deed | N04 |
| C11 S09 An evening that holds | 6% | routines and crowd by hour and weather, happenings, a side story, minding; hold-ups light (1.6.15, WI-P12: no input refused, a weapon drawn at a counter) | S09 |
| C12 N06 and the coat | 4% | the quiet routes; the counter lift (1.6.13) and the coat slot (GV-02) light, so SM-01 is played, never set | N06, SM-01; gate 4 |
| D1 The guards and lints | 5% | S37 to S41 over every story; the clock-times lint; the 7.1 bars self-measured | S37 to S41 |
| D2 Replay and hand-off | 5% | all 15 stories twice on the published build; reverse trace; report; publish | the hand-off to the checkers |

---

## 6. Each failure and its guard

| Failure (section 3) | Guard in the method |
|---|---|
| F1 too few stories, thin | 4.1 one story at a time, each step building its rules in depth; shares and the two-hour cost row (4.7) show the pace early |
| F2 rules proved but unused | 4.3 no row proved by a rule-piece case alone; dead rules at zero; reverse trace for orphans; 4.4 point 4 |
| F3 scripted-path passes | 4.4 hidden twins off the path; 4.5 a second route at every step and gates on the pinned build |
| F4 judged by records | 4.4 tests only through the test door (screen, mix, places, road, control), with a lint against reading raw state; the drawn head's turn (TECH-PLAN 8) |
| F5 staging for behaviour | 4.5 position-jump guard and no pins as step invariants; 4.1 no story code |
| F6 builder changed its finish line | 4.4 frozen tests by hash; 4.9 never edit a finish-line test, log a decision instead; 4.5 the builder never declares done |
| F7 unseen faults | 4.5 FAULTS empty at every step; A1 faults on screen |
| F8 the Ledger lied | 4.5 flows ledger balances at every step; A3 data checks; hidden data checks |
| F9 stubs as features | 4.3 every row proved in play; 4.5 the two-hourly real, thin or fake reading; finish line's blind questions and chaos play |
| F10 generous self-judging | 4.5 the conductor runs the tests, checkers judge the stage; 4.11 reviewer samples rows at source |
| F11 set-up time and lost work | 4.1 phase 0's ready-made start; 4.6 commits per step and pushes every 20 minutes; 4.8 two browsers at most |
| F12 giant, stale prompt | 4.2 no blueprint text in the prompt; parts read by id at each step; section 5's size target; 4.11 cold-start drill |
| F13 fix lists left open | 4.5 checker and gate findings mended before the next story step; 4.10 fix rounds with a fixed rule |
| F14 feel bound to the cloud, late car | A1 fixed logic step; phase B labs with the study's car from the start; feel numbers as data rows for measured values later |
| F15 two owners for one fact | A5 one owner per fact |
| F16 stale allowance readings | 4.6 the builder reads the allowance at every push and the conductor at every step's end; 4.7 the cost row |

---

## 7. Open questions for the owner

None now. Nothing in the method needs his word on money, scope or canon before item 14.

One choice is already his at a set time, by his yes of 1 December 15:53, after the build's first two hours. So that it takes one tap then, the row will carry it in this form:

When the two-hour row projects stage 1's cost, which do you want?
- A (recommended): let it run to the stage's end across as many weekly resets as it needs, pausing at 85% each week.
- B: let it run this week only, then decide again on the next reading.
- C: stop and cut stage 1's scope with the advisor before going on.

