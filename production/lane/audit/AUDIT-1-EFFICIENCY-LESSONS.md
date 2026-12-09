# AUDIT-1 job R: the old efficiency lessons against today's build

Second account, 9 December 2026, for the advisor's Monday re-plan. His question (9 Dec, 09:00): are the efficiency lessons from the weeks of building on his PC used in the stage 1 cloud build?

## Sources

All files below were read at these refs: lane-2026-11 at 376346e39, stage-1-build at ae57655bc and pc2/efficiency.

- Lessons:
  - ledger-v2/research/waste-lessons.md (W1 to W9).
  - RECIPE.md: chapter 14 and the entries of 19 Nov, 30 Nov and 8 Dec.
  - DECISIONS.md, searched for efficiency, waste, tokens, cache, routing, idle and model.
  - RULINGS.md: the 8 Nov models line.
  - His efficiency rulings and their history in git. These are the approval items efficiency-philosophy-2026-11-07 and rulings-room-efficiency-2026-11-07, his verdicts beside them (including efficiency-ruling-2026-11-11), and RULINGS-ENFORCED.md on wip.
  - EFFICIENCY-PLAN-2026-12.md and its review.
  - EFFICIENCY-1.md on pc2/efficiency.
- The build, as it stands on stage-1-build:
  - build/briefs/build.md, verify.md and review.md;
  - tools/lane/build/heartbeat.py, preflight.py and token_split.py;
  - build/STATE.json: 37 sessions, five steps opened, four green (5.9 shares).

The figures below come from STATE.json unless marked otherwise:
- Session minutes so far: 1,036.6 in all. Build sessions account for 685.2, verify sessions for 340.7 (33%) and review sessions for 10.7.
- Builder minutes: 614.
- One point is taken as 2.7 points a session hour. That is EFFICIENCY-1's single build-only stretch, so it is an estimate.

## First: his efficiency ruling is not in the build's rulings

- His ruling of 11 Nov: "the most important philosophy of this entire project is efficiency (not at the cost of quality)".
  - It was in RULINGS.md from 11 Nov.
  - On 24 Nov (wip commit 3ca4dcf5b, advisor 367, his pick A) it was moved word for word to RULINGS-ENFORCED.md, as a ruling a check tool enforces (tools/token_audit.py). That file was new.
- On 7 Dec, RULINGS.md was brought up from wip to lane-2026-11 (273aac681). RULINGS-ENFORCED.md was not brought with it.
  - It exists on wip only, not on lane-2026-11 or stage-1-build.
  - STAGE-1-PROMPT's order of authority (line 102) names "canon and RULINGS at the repository root".
- The cloud build's rulings therefore carry none of the following:
  - the efficiency philosophy;
  - "records and process under ~15% of spend";
  - "small pictures for first reviews";
  - "startup files edited at most daily";
  - the rest of the 24 rulings in RULINGS-ENFORCED.md.
- The check tool that enforces them (token_audit.py) runs on his PC, which is off.
- This is a record gap, not a story decision.
  - The kind of job that closes it: bring RULINGS-ENFORCED.md to lane-2026-11 and stage-1-build beside RULINGS.md, and name it in STAGE-1-PROMPT's order of authority.
  - Whether its PC-era lines (Marvelous clicks, Dropbox, C: floors) bind the cloud build is for the advisor to mark line by line.

## The lessons, one line each

Columns:
- Applies? Whether the lesson applies to the cloud build.
- Applied? Whether the build already applies it, with the file that shows it.

| # | Lesson (source) | Applies? | Applied? (file) |
|---|---|---|---|
| L1 | Turn ceilings generous, resumable state, one deliverable a brief (W1, W3) | yes | yes. The builder hands off at about 70 minutes or 150 tool calls or on long context; HANDOFF.json; one step a slice (build.md, the builder) |
| L2 | Standing constraints live in definitions, not retyped (W2) | yes | yes. Role briefs in build/briefs/; the slice brief names files by path (build.md step 3) |
| L3 | Per-agent scratch (W4) | yes | yes. /home/claude/builder, slice-STEP.md, preflight-STEP.json (build.md steps 1 to 3) |
| L4 | Branch per agent, one integrator (W5) | yes | yes. stage-1-wip/STEP, lease.py checkpoints, the verifier merges (build.md, verify.md) |
| L5 | Cap what is read most; move, never drop; history file on landing (W6; RECIPE 14) | yes | no. STATE.json is 80.8 KB (steps 31 KB, sessions 25 KB) and grows about 690 bytes a session, with no cap and no history file |
| L6 | Top model only where judgement is needed; routing law (W7; RULINGS 8 Nov: Sonnet or Haiku for reading, extraction and routine edits, moved only after a matching three-task replay) | yes | partly. Builders follow the Fable plan and Flash from A4 (heartbeat.py). Every session (build, verify, review, wait) is Claude Opus 5.5, its mechanical parts included (briefs' first lines) |
| L7 | Effort medium, diagnosis high; Fable one builder, max effort (RULINGS 8 Nov, 20 Nov) | yes | partly. Fable at max effort as ruled. Opus builders also at "maximum effort" (build.md step 4; heartbeat.py line 56), against "effort medium" for Opus code helpers |
| L8 | Decisions written the same day (W8) | yes | yes. build/DECISIONS.md, decision lines in the builder's brief |
| L9 | A stop names a countable exit, two exits, the budget stated in the definition (W9) | yes | yes. 150 tool calls or about 70 minutes, the claim plus 78 minutes, the lease's 80 and 85 (build.md, lease.py) |
| L10 | An hourly gate takes over after a stop (RECIPE 14; DECISIONS 9 Nov 19:12) | yes | yes. Lease expiry 85 minutes, unclean stops recorded (lease.py; STATE.json unclean_stops, 0 so far) |
| L11 | Quiet starts: a wait writes no row and reads little (DECISIONS 14 Nov 20:33) | yes | yes. A wait firing is one short turn reading about 1 KB (BUILD-METHOD 4.6, line 360) |
| L12 | Close idle gaps between runs (DECISIONS 12 Nov 23:51, 16 Nov 20:35) | no | not needed. The allowance binds, not the clock (EFFICIENCY-1 section 2) |
| L13 | Helpers hand back a short verdict, not their work (DECISIONS 16 Nov 14:18) | yes | yes. The builder returns a status; the work is in HANDOFF.json (build.md step 4) |
| L14 | Measure each helper's tokens (DECISIONS 17 Nov 20:15) | yes | partly. builder_tokens and builder_ms are logged on every slice since 8 Dec 09:29. The four-way split (token_split.py, landed 8 Dec 21:15) was logged on 0 of the 3 slices since (A4a at 00:44, 02:43 and 04:43). Sessions' own tokens are "not reported" on every line |
| L15 | Every row names its model, checked (DECISIONS 14 Nov 21:40) | yes | partly. builder and builder_why are on every build line; the session's own model is not logged or checked |
| L16 | Fetch fresh before quoting (RECIPE 30 Nov, a stale local copy misled helpers) | yes | yes. Merge of origin/stage-1-build, the preflight (build.md 1, 1b) |
| L17 | Cheap builders pass tests unless a code read judges them (RECIPE 8 Dec) | yes | yes. The reviewer reads five code pieces (review.md 3); doors report state (harness_due) |
| L18 | One change at a time, kept or dropped on its numbers (his ruling 5 and 7 Nov; RULINGS 8 Nov "moved only after a matching three-task replay"; DECISIONS 8 Dec 09:25 "leaner slice briefs trialled on two steps before becoming the rule"; his yes of 8 Dec 10:00 to "one change a week tried on two steps, kept only if the cost per green share falls", ADVISOR-COMMITMENTS.md) | yes | no. See below |
| L19 | Small pictures for first-round reviews, full size only for final ones (his ruling 11 Nov, RULINGS-ENFORCED) | yes | no. review.md takes 5 to 8 keyframes of each of three stories (15 to 24) with no size for judging; only kept pictures are capped (500 KB) |
| L20 | Startup files edited at most once a day (his ruling 11 Nov, RULINGS-ENFORCED) | yes, read as briefs and trusted tools | no. 14 commits touched build/briefs on 8 Dec. See the cost below |
| L21 | Records and process under about 15% of spend, measured every Monday (his ruling 11 Nov, RULINGS-ENFORCED) | yes | no measure. m by minutes is 1.45 (EFFICIENCY-1), but that counts verify and review, not records. No line separates records work |
| L22 | Unasked improvements daily (his ruling 11 Nov) | yes, for the advisor | partly. The advisor's register lines; EFFICIENCY-1 was a one-off. The weekly measure on the tracker is planned (EFFICIENCY-PLAN), and no tool writes it yet |
| L23 | Calibrate every new oracle on the current build before the first slice (EFFICIENCY-1 change 1) | yes | yes since 8 Dec 17:07 (verify.md, open a step), but missed once. See below |
| L24 | A preflight for every slice (EFFICIENCY-1 change 2) | yes | yes since 8 Dec 21:15 (build.md 1b; preflight.py) |
| L25 | Resume rather than restart (EFFICIENCY-1 change 3) | yes | yes since 8 Dec 21:15 (build.md step 3, working_note first) |
| L26 | Plan Fable from the measured rate (EFFICIENCY-1 change 4) | yes | yes in heartbeat.py (f measured over two readings; A4a's line used f 4.7). STATE.json's fable.f still says 7.0, "the plan's estimate, one reading": the record lags the tool |
| L27 | Scale effort to the step (EFFICIENCY-1 change 5) | yes | no. Same as L7, which is his ruling already |
| L28 | Slices up to 80 minutes, a context guard tuned on the token log (DECISIONS 8 Dec 09:25) | yes | the length yes (lease 80, hand-off about 70). The tuning is not yet done (needs L14's split) |
| L29 | His PC off while stage 1 has no work for it; the advisor's own use about 8 points a week (DECISIONS 8 Dec 09:25) | yes, account-wide | the PC is off. The advisor's use is not measured apart from the account's (EFFICIENCY-1 section 4) |

## Not yet applied, ranked by saving

The saving is per green share unless marked. 94.1 shares are left in stage 1.

Since A4, first attempts are built by Flash (DeepSeek, paid in dollars under his cap, not from the allowance). That moves the allowance's cost of a share towards the Opus sessions around the builder: verify, review, and the build session that starts and waits for the Flash builder. That is why routing ranks first.

1. Route verify's mechanical work off Opus (L6).
   - The measure: 16 verify sessions, 340.7 minutes, 33% of all session minutes. That is 57.7 verify minutes a green share, about 2.6 points a share.
   - Much of each verify session is mechanical:
     - assembling the ready-made start;
     - bringing stage-1-wip up to date;
     - running guards and oracles on two seeds;
     - writing STATE.json and the session line.
     The judgement is writing oracles, ruling on flags and writing failure notes.
   - The change: one script runs the mechanical checks and writes one result file (as preflight.py does for the builder), and the Opus session reads that result and does only the judgement. Or, after his "matching three-task replay" (RULINGS 8 Nov), a Sonnet session for the run-only part.
   - Saving: ESTIMATE about half of verify's points, about 1.3 points a share, about 120 points over the stage.
   - Risk to quality: low if every judgement stays on Opus. A script's fault would show as a preflight-like stop, as on 9 Dec.
2. Finish oracle calibration (L23).
   - The measure: since change 1 landed, two steps opened.
     - A3: no amendment.
     - A4a: its oracles and harness read were amended at 01:55 on 9 Dec, on the builder's flags B-070 to B-072. The opening's frame mirrored data/map.json, and two stands stood inside the wrong plots. That came after a paid first slice of 58.4 minutes and 443,652 tokens.
   - So the calibration still misses placement and frame faults, because it runs the oracle on a build that cannot yet reach the place.
   - The change: at opening, the verifier also checks each oracle's fixed positions and frames against the data file they come from (map, plots), by script.
   - Saving: EFFICIENCY-1's estimate of 1 to 2 points for each affected step. The rate since the change is 1 in 2, an estimate on two steps.
   - Risk: as change 1, a verifier bending an oracle. Planted faults stay.
3. Cap STATE.json and move closed lines to a history file (L5).
   - The measure:
     - Today: 80.8 KB, about 20,000 tokens.
     - The sessions list grows about 690 bytes a session, at about 6 sessions a green share.
     - On that rate the file passes 400 KB, about 100,000 tokens, before stage 1 ends.
     - Whether sessions read it whole is not recorded. The briefs say "STATE.json's entry for STEP", but the session line and other edits are made to the same file.
   - The change: at each green, move that step's closed sessions, amendments and carry notes to build/STATE-HISTORY.jsonl. heartbeat.py reads what it needs by script.
   - Saving: ESTIMATE, conditional. If each session reads it whole once, about 10,000 to 80,000 tokens a session by mid-stage. Measure first with EFFICIENCY-1 section 4's read-set bytes.
   - Risk: low. Move, never drop (RECIPE 14).
4. Opus builders at medium effort, as his ruling says (L7, L27).
   - The measure: Opus builder slices so far ran 9,400, 4,900 and 7,800 tokens a minute (A2 two slices, A3), against 4,400 to 7,900 for Fable. Opus built 132 of 614 builder minutes (21%). With Flash on first attempts, Opus is now rescue and trial work.
   - The change: as his 8 Nov ruling reads, Opus code helpers at medium effort. Since he also ruled "moved only after a matching three-task replay", the change is a three-step trial at medium against maximum, judged by first-pass greens.
   - Saving: ESTIMATE, unknown size, on a shrinking share.
   - Risk: the only one here that can cost quality. The trial measures it.
   - The builder brief and his ruling disagree today. The advisor may hold that "maximum effort" for every builder was a deliberate call, but no record says so.
5. Land brief and tool changes once a day, after selftest_all.sh (L20).
   - The measure: 14 commits touched build/briefs on 8 Dec.
   - On 9 Dec a landing (preflight.py at 08:15) read the oracle result file in one shape where A4's runner writes another. Two A4 sessions stopped at the pre-check (5.7 minutes), A4 was paused by its breaker, and A4's first slice waited from 08:44 to 10:42.
   - The change: one daily landing window with the selftest run over every changed tool, and the preflight dry-run on the open step.
   - Saving: measured on 9 Dec, about 0.3 points and two hours of A4's wall time. The wall time costs no allowance.
   - Risk: none. A fix that cannot wait still lands with the selftest.
6. Small pictures for first-round reviews (L19).
   - The change: the reviewer judges the 15 to 24 keyframes at reduced size first and opens full size only for a suspected fault and for a gate's final review.
   - Saving: ESTIMATE, about 15,000 to 20,000 image tokens a review: about 1,230 tokens a 1280x720 frame against about 310 at half size. Reviews so far read code only.
   - Risk: RECIPE 13's failure, "bundles of ninety pictures hid a black block". So the first look is small but never bundled, and any doubt goes to full size.

## Measures that change nothing yet but make the others countable

7. Tag every session line with the efficiency changes in force (L18).
   - Changes 2 and 3 and the token split landed in one commit (fa751c366, 8 Dec 21:15), change 1 four hours earlier (a03286b4a), the measured f at 09:33 (c76bc1467), and Flash from A4 on 9 Dec (ae57655bc).
   - A4a ran under changes 1 to 4 together, and A4 adds a new builder model.
   - No change's saving can be separated, and none was trialled on two steps first, as the 8 Dec 09:25 decision said for leaner briefs and as his yes of 8 Dec 10:00 to the weekly experiment loop (one change a week on two steps) says for every change.
   - Kind of job: a "changes" field on each session line, and a staggered order for the next ones.
8. Mend the token split (L14).
   - token_split.py is in the build brief (step 7), yet 0 of 3 slices since carry builder_tokens_split.
   - Without it, change 3 (resume) cannot be measured. A4a's three slices logged 443,652, 381,168 and 333,967 tokens in all, with no split.
   - Kind of job: run token_split.py against one recorded A4a agent id to see whether it exits 3, and why.
9. Log each session's own cost (L14, L15, L21).
   - Every session line says session_tokens "not reported".
   - With Flash builders, the Opus session's own turns become most of the allowance a build slice costs, and they are unmeasured.
   - EFFICIENCY-1 section 4's proxy (tool-call count and read-set bytes a session) has not landed. Neither has a records minute count against his 15% line.

## What needs him

- Nothing here is a story decision.
- Item 4 is his own ruling against a brief line. The advisor decides whether to apply the ruling or ask him to change it.
- Item 1's Sonnet route needs the three-task replay his ruling names, not his tap.
