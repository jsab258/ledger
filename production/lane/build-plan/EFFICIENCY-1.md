# EFFICIENCY-1: where the stage 1 build's time and tokens go

Written 8 December 2026 by ACCT2-NIGHT-3 job F (Claude Opus 5.5, the second account on his work Mac), for the advisor's Monday re-plan. A study only: no build file was changed.

Read: stage-1-build's build/STATE.json as fetched at about 17:00 on 8 Dec (19 session lines, the steps, amendments, harness_due, failure_events, progress, reviews and the fable block); the git history of stage-1-build, stage-1-wip/A1 and stage-1-wip/A2 since launch (commit times are stored in UTC and read here one hour later, in Swiss time); build/briefs/build.md and the other three briefs; HEARTBEAT-PROMPT-STAGE1.md; BUILD-METHOD.md 4.6 to 4.8; FABLE-PLAN-1.md; BUILD-TOOLS-2.md; and the readings in ADVISOR-COMMITMENTS.md. Every figure below is taken from those records or worked out from them, unless it is marked ESTIMATE. Minutes are session minutes as STATE.json records them.

## 1. Where the time went, launch (7 Dec 20:07) to the last recorded session (8 Dec 16:30)

Wall time: 1,223 minutes (20.4 hours). Sessions ran for 552 of them (45%). For the other 674 minutes (55%), no session was running: the time between launch and the first firing, and the gaps between one session's end and the next hourly firing.

| Role | Sessions | Minutes | Share of session minutes |
|---|---|---|---|
| build (A1 10, A2 1) | 11 | 434 | 79% |
| verify | 7 | 115 | 21% |
| review | 1 | 3 | under 1% |
| gate | 0 | 0 | 0 |
| all | 19 | 552 | 100% |

Wait firings are not recorded in STATE.json. The only firing known to have been missed is 10:44: the 09:44 build session held the lease until 10:47.

A1, session by session:

| Session | Role | Minutes | Ready-made start | What it produced |
|---|---|---|---|---|
| 07 Dec 20:43 | verify | 9.2 | not needed | A1 opened, 8 oracles red |
| 21:46, 22:45, 23:44 | build | 36, 33, 36 | no | three paused slices; the compiled town's build failed in the third |
| 08 Dec 00:44 | build | 39 | made | slice 4, ready to verify |
| 01:45, 02:44, 03:44 | verify | 4.1, 6.6, 1 | could not be made | check not finished; attempt 1 failed as not finished (03:45) |
| 04:43, 05:44, 06:44 | build | 34, 33, 38 | no (download refused) | three paused slices, attempt 2 |
| 07:37 | advisor | (not a session line) | mended | the start kept in the harness; every brief assembles it first |
| 07:45, 08:43, 09:44 | build | 39, 39, 62 | yes | three paused slices; slice 6 ran under the new 80-minute slice |
| 11:43 | verify | 40 | yes | O2 amended; A1 green (progress entry 12:17) |
| 12:44 | review | 2.9 | not needed | review 1, one finding against A1 |

- Set-up: the session time outside the builder is measured only where builder_ms is logged. It was 3.9 minutes in A1 slice 6 (62 minus 58.1) and 4.2 in A2 slice 1 (45.2 minus 41.0), about a tenth of a slice. The builder's own reading of its brief, code map, oracles and parts, inside builder_ms, is not split out anywhere.
- Building: A1 has 341 builder minutes (STATE.json), against 54 to 84 planned (0.9 to 1.4 hours), so 4.1 to 6.3 times the plan. Six of its ten build sessions (210 of 389 session minutes, 54%) ran without the ready-made start. The advisor ruled that a harness fault, not the builder's, and it was mended at 07:37. ESTIMATE: the four sessions that had the start hold about 163 builder minutes (179 session minutes less about 4 a session), still 1.9 to 3 times the plan.
- Checking: 115 verify minutes. 36 of them built harness pieces (keyframe capture 22, the A1 oracle hardening 14, as harness_due records them). 11.7 minutes went to three A1 verify sessions that could not run the play oracles without the start. The 13:44 session records 22 harness minutes inside a 17.6-minute session, so one of those two figures is wrong.
- Waiting between firings: from A1 green (12:17) to A2 opening (15:20) took 183 minutes, and sessions ran for 63 of them. The 11:43 verify left about 40 minutes unused rather than start a harness piece it could not finish. The 13:44 verify stopped at 17.6 minutes with work still due. The advisor's carry-on amendment (14:13) mended this for verify, and the 14:43 session used it.
- Unclean stops: none recorded (unclean_stops is empty).
- Lost work: attempt 1 of A1 (four slices and three verify sessions), plus slices 1 to 3 of attempt 2, all for want of the start. Later slices built on that work (the checkpoints kept it), so not all of it was lost. How much survived is not recorded.
- Oracle trouble: both steps opened so far needed an oracle changed after building began. A1's O2 read the title, where the town never steps: it was ruled at 02:44 and amended at 10:50. A2's first slice (41 builder minutes, 385,343 tokens) ended "oracle flagged" on O2's calibration (B-056).

## 2. Where the tokens went, and the cost of a green share so far

- Logged tokens (since BUILD-TOOLS-2 at 09:29): two slices.
  - A1 slice 6 (Fable 5.2): 258,032 tokens in 58.1 builder minutes, about 4,400 a minute.
  - A2 slice 1 (Opus 5.5): 385,343 tokens in 41.0 minutes, about 9,400 a minute.
  - Neither figure is split into fresh input, cache reads and output.
  - Every session's own tokens are "not reported".
- Overall meter. The only build-only stretch so far is 22:41 to 07:24: 30% to 40% over 222 session minutes, that is 2.7 points a build session hour. It is the same figure FABLE-PLAN-1 uses. The PC's small use is counted in, so it errs high.
- Fable meter: 34% at 08:31, 36% at 09:39, 39% at 14:14.
  - Over 08:31 to 14:14, the only Fable work was A1's slices 5 and 6. Slice 6 is 58 builder minutes; slice 5's builder minutes are not logged (ESTIMATE: about 35).
  - That gives about 3 Fable points a Fable builder hour. heartbeat.py measured 2.9 over one interval.
  - FABLE-PLAN-1's f is 7, from the single reading at 08:31: about 4.6 to 5 Fable hours with the fight-ring scout counted in.
  - The two figures differ by more than half. Either use before 08:31 that is not in STATE.json, or a real change in the rate, would explain it. Which one is not known.
- ESTIMATE, A1's cost on the overall meter: its 450 session minutes at 2.7 points an hour come to about 20 points for its 1.7 shares, about 12 points a green share. Without the minutes lost to the missing start (about 222), it would be about 10 points, or about 6 a share.
  - At 12 points a share, the 98.3 shares left cost about 1,180 points: about 14 weeks at 85 a week, close to BUILD-METHOD's median of 13.
  - At 6 a share, about 7 weeks.
  - These rest on one step and one night's rate, so they show the size of the effect, not a forecast.
- Overhead so far, by minutes (4.7's m is by points): all session minutes (552) over builder minutes (382) come to 1.45, against the prior of 1.6.
- The allowance, not the clock, is what limits the week. At 2.7 points a session hour, sessions round the clock would spend 85 points in about 31 hours. At this week's pace (45% of wall time in sessions) they would spend it in about three days. So the 55% of wall time between sessions costs no allowance, and closing it would only bring the weekly stop forward. What matters is points per green share.

## 3. The five changes with the biggest expected saving per green share

Professional practice checked first (read in full on 8 Dec 2026 unless marked):
- Anthropic, "How we built our multi-agent research system", 13 June 2025 (https://www.anthropic.com/engineering/multi-agent-research-system):
  - agents spend about 4 times the tokens of chat, multi-agent systems about 15 times;
  - token use alone explains 80% of performance variance;
  - "restarts are expensive", so they resume from where the agent was, with checkpoints;
  - effort is scaled to the task by explicit rules;
  - full tracing is needed to find why runs fail.
- Anthropic, "Effective context engineering for AI agents", 29 September 2025 (https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents): context is a finite budget with falling returns, so use the smallest high-signal set loaded just in time, structured notes kept outside the context for long tasks, and compaction.
- Claude Platform docs, "Prompt caching" (https://platform.claude.com/docs/en/build-with-claude/prompt-caching, read to its pre-warming section; the rest is worked examples):
  - the cache lives 5 minutes by default, 1 hour at extra cost;
  - cache hits cost 0.025 times the input price on Fable 5.2 and 0.05 times on Opus 5.5;
  - exact prefixes only, so a fresh session an hour later pays full price for everything it rereads.
  - UNCONFIRMED: how cached tokens count on the subscription meter the build runs on. The docs give API prices only.
- A large software firm's Testing Blog, John Micco's post on flaky tests and how the firm mitigates them, 27 May 2016 (https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html): 84% of the pass-to-fail transitions seen involved a flaky test. False signals cost investigation and teach people to ignore real failures, so tests are watched for flakiness and quarantined.

Ranked by expected saving per green share:

1. Calibrate every new oracle on the current build before the first slice.
   - Measured reason: two of the two steps opened needed an oracle changed after building began. A2's first slice, about 45 session minutes and 385,343 tokens, ended in a calibration flag. A1's builder worked against an O2 that could not pass as written.
   - The change: when opening a step, the verifier runs each oracle on the current stage-1-build head with the ready-made start, then writes the measured value beside each threshold. It flags any oracle whose red result comes from something other than the missing capability (a threshold inside run-to-run noise, a reading taken in the wrong place) before committing the step red. Planted faults stay as they are.
   - Cost to make: a paragraph in verify.md and about 10 to 15 verify minutes per step.
   - Risk to quality: a verifier could bend an oracle to fit the code. The planted-fault rule and the audit line guard against that.
   - ESTIMATE of saving: one builder slice per affected step, about 2 points, so 1 to 2 points per share while the rate holds.
   - Measured the next week: the share of opened steps whose oracle is flagged or amended after the first slice (2 of 2 so far), and slices lost to flags.
2. A preflight for every slice, not only for the ready-made start.
   - Measured reason: 54% of A1's build minutes and three verify sessions ran without a precondition. The start's check has been in place since 07:37, but build.md still lets a slice go on without the merge of stage-1-build when it conflicts ("go on without it and say so"), and nothing checks that the oracles run on the start before the builder is paid.
   - The change: before the builder starts, the session checks four things: the start assembles; the merge is clean; the step's oracles run (red) on the builder's copy; and no harness_due piece before this step is open. On any failure it exits as the start rule does, counting no attempt.
   - Cost to make: about 20 lines in build.md and a small script.
   - Risk: none to quality. A wrongly failing preflight would only delay a slice.
   - ESTIMATE of saving: what is saved is the loss when a precondition fails, which was about 10 points on A1. How often that happens from now on is not known.
   - Measured the next week: slices that start and then pause or fail for a reason outside the builder's work.
3. Resume rather than restart.
   - Measured reason: A1 took 10 builder slices, each a fresh builder that rereads its brief, the code map, the oracles and the parts. The prompt cache cannot help across hourly sessions, because it lives 5 minutes or an hour. Anthropic's practice is to resume from saved notes rather than rebuild context.
   - The change:
     - the builder keeps a short working note in HANDOFF.json (what is built, what is next, which files matter, which tests it ran);
     - the slice brief gives the note first and loads the rest by path rather than whole;
     - slices stay at 80 minutes;
     - a small step goes in one slice.
   - Cost to make: changes to build.md and the hand-off schema, with a selftest.
   - Risk: a note can leave out what mattered. The verifier never reads builder notes, so checking is not affected.
   - ESTIMATE of saving: 10 to 25% of builder tokens. Unmeasured, because the logs do not split fresh input from output.
   - Measured the next week: builder tokens per green share, and the share of each slice's tokens spent before its first commit, once the logging in section 4 exists.
4. Plan Fable from the measured rate.
   - Measured reason: since 08:31, Fable has cost about 3 points a Fable builder hour (2.9 by heartbeat.py), not the 7 the plan assumes. The plan therefore keeps back more than twice what Fable has cost, and moves first-of-its-kind steps to Opus that Fable could have built within his 95 line.
   - The change: f is taken from the readings as FABLE-PLAN-1 1.2 already allows, at Monday's placement, with the reason for the 08:31 gap found first.
   - Cost: nothing.
   - Risk: if 7 was right, the guard (95) still moves later slices to Opus, so no week overruns.
   - ESTIMATE of saving: redo attempts on hard steps built by Opus instead of Fable. The trial (A2, A3) is the measure of how big that is, and it has no result yet.
   - Measured the next week: f over the week's two-hourly Fable readings, and first-pass greens by model.
5. Scale effort to the step.
   - Measured reason: every builder runs at maximum effort, and the one Opus slice logged produced about 9,400 tokens a minute. Anthropic's practice is to set effort budgets by explicit rules for the task.
   - The change: as a trial like A2 and A3, volume steps with a need score of 4 or less run at high effort rather than maximum, with the same oracles and reviews.
   - Cost: one word in heartbeat.py's builder line, and a row in the trial.
   - Risk: lower first-pass greens. The trial measures that before any wider use, and a fake still meets the same oracles.
   - ESTIMATE of saving: unknown until tried. It is ranked last because it is the only change that can cost quality.
   - Measured the next week: tokens per green share and first-pass greens at high against maximum effort, on comparable volume steps.

Not ranked: closing the gaps between firings (section 2: the allowance binds, not the clock); the per-week ceiling (job G), which changes when the build stops, not what a share costs.

## 4. What cannot be measured yet, and the smallest logging that would fix it

- A session's own tokens: every session line says "not reported". The smallest fix is to log, for every session, its tool-call count and the size of its slice brief or read set in bytes, as a proxy, until a token figure can be read.
- The builder's token split (fresh input, cache read, output): log it alongside builder_tokens wherever the Agent tool's result gives it, and "not reported" otherwise.
- Wait firings, and firings that exit on a held lease: add a one-line session entry for every firing, including wait (run, word, minutes), so the overhead multiplier m counts them.
- How the overall meter splits between the build, the PC's hourly runs, the advisor and side trials (the DeepSeek trial ran beside the build on 8 Dec): the readings cannot separate them. Each reading row should say which other sessions ran since the one before. The PC already posts its own rows; the advisor would add one line per session of its own.
- Builder minutes for slices before 09:29: they are lost and cannot be recovered. From now on, builder_ms is logged on every slice.
- The cost of oracle trouble: add a field to each step for oracle changes after its first slice, and the slices spent before each.
- Work carried over from lost slices: on each new attempt, record how much of the last checkpoint the builder kept (files kept against files rewritten).
- Fable's rate: f needs two Fable readings with only logged Fable builder minutes between them. The two-hourly reading task gives that, provided each Fable reading is written into STATE.json beside the builder minutes since the last one (BUILD-TOOLS-2 already writes the newest).
- Harness minutes: give their start and end times rather than a count of minutes, so they cannot disagree with the session line (13:44: 22 harness minutes in a 17.6-minute session).
