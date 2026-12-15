# Flash fairness audit (15 Dec 2026)

Read-only audit of origin/stage-1-build, origin/lane-2026-11 and origin/flash-lane/lock as fetched on 15 Dec. Plain words. Scores of "unfair" mean the setup tilts against Flash; "unmeasured" means a difference nobody has measured.

## Summary (most serious first)

1. The belief that Flash "cannot see pictures" rests on one failed test of a different model (DeepSeek V4 Pro, C5 judging, 10 Dec). DeepSeek's own docs (read 15 Dec) say `deepseek-flash` accepts images in user messages and in tool_result through the Anthropic endpoint, and that V4 Pro does not. The Flash builder may be able to look at its own screenshots like every Claude builder. Nobody has tested it. Unverified, and the whole "Claude eyes" design (J05, L04, critique briefs) was built on it.
2. The Fable-versus-Flash look test (F01 against L04n) was not like for like in at least eight further ways: Fable saw its own screenshots, built a standalone page with no game budget, was shown Flash's result first, ran one 88-minute session against Flash's cut-up 47-minute slices stopped by slice caps, and the two sets of frames came from different capture pipelines. The "7 to 8 against 4 to 5" gap is a real gap in output, but not a measure of the models.
3. Costs are one-sided in both directions. Flash is priced in DeepSeek dollars only ("about US$3" for L04): the Claude runner sessions (about 35.7 million Sonnet tokens over the 23 firings that ran L04 and J05), the Claude critics and the Claude checks are not in it. The Claude side is priced in meter points or not at all (F01 ran on "leftover" allowance and was never converted). Across the lane, Claude API spend (US$19.71, 184 calls) is larger than DeepSeek spend (US$16.52).
4. Flash runs in a harness built for Claude (Claude Code over a compatibility endpoint) with no stated effort or thinking setting, while Claude builders are "one subagent at maximum effort". `--max-turns 400` is a cap Claude subagents do not have. Flash's thinking mode and effort are unset and unmeasured; the endpoint ignores `budget_tokens` and cache_control.
5. Flash-only gates and a mixed verdict sample: one failed start sets Flash aside for the week, the lane's Flash output is judged by a strict single Sonnet checker with no Claude baseline (26 PARTLY, 14 PASS), the verdict sample B1 to B4 is look and feel steps (the category where Flash is blind), and the unlanded "spending stop" is calibrated on Fable hours. The recent rule changes (look steps fall to Opus, C6 and C7 on Flash) are in the advisor's register but not yet in the code I could read.

---

## Findings

### 1. Image reading: assumed, tested only on the wrong model

- Evidence: ADVISOR-COMMITMENTS 10 Dec 15:35: "DeepSeek V4 Pro could not read the images (tried to convert the file)". Then J05-eyes-loop.md line 3: "as far as we have seen, DeepSeek's models cannot look at pictures". CRITIQUE-BRIEF.md line 3 and CRITIQUE-SALTLINE.md line 3: "the builder (a model that cannot see pictures)". SALTLINE-SCENE-NOTE: "cheap coding models that cannot see pictures".
- Against it: DeepSeek docs, api-docs.deepseek.com/guides/anthropic_api (stored copy retrieved 15 Dec 04:09 UTC): "deepseek-flash supports images in user messages and tool_result content ... deepseek-v4-pro does not process images and replaces them with the text [Unsupported Image]". The vision guide says the same of `deepseek-flash` on the Anthropic endpoint. Claude Code's Read tool returns an image as a tool_result block, so it would reach Flash.
- Not inherent, not a fair rule: unmeasured, and possibly false. I could not test it from here (no key, by design), so it is unverified either way. The docs could be newer than the project's test, or Claude Code's image path may not survive the endpoint.
- Effect: if Flash can see, then every look result for Flash (C5 comparison, L01 to L04n, the "needs a Claude critic" conclusion, the claim that Flash is blind in the build's look steps) measures a handicap the owner may be paying for needlessly.
- Test: in /home/claude, with the exact five variables and `claude -p`, ask it to Read a PNG that holds a known word and a known colour block and say what it sees; also a keyframe from the game with a planted fault. Under US$0.01, five minutes. Do it with `deepseek-flash` and say the model name used.
- Fix: run that test now; if it passes, give Flash the same screenshot-and-look loop as the Claude builders and redo the look comparison.

### 2. F01 (Fable) against L04n (Flash): the comparison was not like for like

Each point below is separate and each tilts the same way, except where marked.

a. Sight. F01 line 31: "You may open your own page ... and look at your own screenshots as often as you like." Flash gets no such loop (finding 1); it gets a Claude critic once a slice instead, with the critic's worst-first list (CRITIQUE-SALTLINE.md).
b. Different task. F01 is a standalone three.js page ("a picture test, not a game"). L04n is the game, which must keep C5's oracles and A1's frame budget (L04-COMMON.md "Keep C5's oracles passing ... and A1's frame budget"). F01's own hand-off: about 455,000 triangles, "Ready in 15 to 18 s a stand", the still averaged over 6 to 8 jittered renders with multisampling. L04n's frames are real-time game frames. Both blind judges called L04n's frames "low resolution and mushy" and "smeared"; that is a render-path artefact as much as a model one. Not like for like.
c. Fable was shown the opponent. F01 line 20, "What the build already has: Flash's L04n street ... and the build's C5 frames, so you know what to beat." Flash never saw Fable's work.
d. Continuity and budget. F01: one continuous session, "about two and a half hours" (it took 88 minutes), its own plan. L04: cut into 47-minute slices (QUEUE.json "slice": wrap 40, handoff 44, worker_end 47) against the build's 68/70/76, three parts run in parallel (L04a, L04b, L04c) then merged, with a slice cap of 2 to 3 per job. L04n stopped at its slice cap with a critique score of 3 of 10 (ADVISOR-COMMITMENTS 12 Dec 17:37 "critiques still 3 of 10"), not because it was out of ideas.
e. Inputs. L04a, L04b, L04c and L04m ran with `"saltline_source": false` (QUEUE.json); only L04n had the source (the 11 to 12 Dec sprint also ran on placeholder art, ADVISOR-COMMITMENTS 12 Dec 07:45). Fable had the full source from the start. The advisor admitted the source gap only; the sprint's start gap and the part-wise split are separate.
f. Shared machine. QUEUE.json: "workers": 6, "browser_workers": 3. L04 jobs ran beside up to five others on one box; F01 is not recorded as sharing.
g. Capture pipelines. JUDGING.md: "Fable's frames were retaken by the advisor from the page with a capture script". L04n's were taken by the workers' own capture scripts. Different resolution paths, then both downsized to 1280 by 720.
h. Scoring scales. The reviewer's 3 to 4 of 10 on L04n (CRITIQUE-SALTLINE: "be as exacting as he is") and the blind judges' 5 and 4 (JUDGE-BRIEF) are different instruments; the owner's own eye "rates it above the reviewer's 3 to 4". Only the judges' scores are same-scale with F01's 7 and 8.
i. Fable's cost was never booked. ADVISOR-COMMITMENTS 14 Dec 14:05: F01 "started 12:05 on last week's leftover". Its price in points is not in any table, while Flash's US$3 is.
- Class: unfair or unmeasured, none inherent. Likely effect: Flash's gap is overstated by an unknown amount; Fable's lead is probably real but unmeasured.
- Fix: rerun the pair with the same rules: both get screenshots (or both get a critic), both run in the game under the same budget, same session length and stop rule, both blind to each other, same capture script, same judges and one scale, and book both costs.

### 3. Costs counted differently on the two sides

- DeepSeek is priced from tokens by flash_cost.py (build.md step 9 and lane.py `price()`); the SPEND.json total is DeepSeek dollars only (`deepseek()` in lane.py sums `j["dollars"]`).
- Not in that total: the Claude runner session that starts the Flash workers (SPEND.json `session_tokens`: 79 firings, 132 million tokens, all Claude Sonnet 5.5; the 23 firings that ran L04 or J05 account for 35.7 million), the critics (via `claude_api.py`, booked as "api", or via Sonnet subagents, booked nowhere), the Claude checks and four "shadow" checks per check. The lane's totals: DeepSeek US$16.52, Claude API US$19.71 (184 calls).
- In the build, a Flash slice also needs an Opus session to run and wait for it (session_tokens of about 2 to 4 million cache-read tokens per slice in STATE.json). FLASH-WEEK-RULE measure 1 does count meter points for those sessions, which is the right idea, but the "about US$3 for L04" and "US$0.42 per finished step" figures quoted to the owner do not.
- Claude's side: STATE.json `builder_tokens` for Claude builders (260k to 480k) is the Agent tool's own count; Flash's is a four-way split with 13 to 110 million cache-read tokens a slice (A4: 110,073,088). The two numbers are not the same quantity. Anyone comparing "tokens" will be misled.
- Class: unmeasured on the Claude side, unfair when reported. Effect: Flash looks cheaper than it is in the lane and the build; Claude looks dearer or free depending on which figure is quoted.
- Fix: one cost table per route with the same columns: builder tokens (same definition), orchestrating session, critic, checker, verifier, Claude points from the meter, DeepSeek dollars, and F01-style "leftover" runs converted to points.

### 4. Effort, thinking and harness: Flash is not run the way Claude is

- Claude builder: build.md line 15 "one subagent at maximum effort". Flash builder: build.md line 16 and lane.py lines 397 to 399, `claude -p ... --max-turns 400 --allowedTools "Bash,Read,Write,Edit,Glob,Grep" --permission-mode acceptEdits`, no effort setting, no thinking setting. DeepSeek's docs: `thinking` can be enabled or disabled, `adaptive` is treated as enabled, `budget_tokens` is ignored, and only `output_config.effort` is supported. Whether Claude Code sends any of that for `deepseek-flash` is not recorded.
- Turn cap: `--max-turns 400` is a limit the Claude subagent does not have (A4 ran 359 turns; A5 slice 1 205). A cap near 400 can truncate a slice.
- Harness: the advisor's own note (ADVISOR-COMMITMENTS 8 Dec 19:55): "the harness is Claude Code, so DeepSeek ran away from home". cache_control is ignored by the endpoint, and the tool schema is Claude's. Whether this costs Flash quality is unmeasured.
- Class: unmeasured. Likely effect: against Flash by an unknown margin, plus the tool set (finding 5).
- Fix: record what thinking and effort the Flash call used (the JSON output's usage and modelUsage), run one slice with effort set to the top supported value and thinking on, and compare; or run Opus control at default settings too, as trial 2 did (it was a fair design, but only for A1).

### 5. Tools and context differ

- Flash: Bash, Read, Write, Edit, Glob, Grep. Claude subagent: whatever a subagent gets by default (build.md bans subagents, web and API for both builders, so the real difference is image reading, finding 1, and the turn cap, finding 4). Both told to hand off at about 150 tool calls or 70 minutes; Flash overruns it (359 turns in A4), so the rule is not enforced on Flash and is not needed for Claude.
- Lane-only: lane.py line 360 adds a Flash-only instruction, "Use the whole slice ... stopping early with time left is a fault", with no Claude counterpart. It reflects Flash's habit of stopping early; fair if measured, but the habit itself was not measured against Claude.
- Class: partly inherent, partly unmeasured.
- Fix: log turns and tool calls per slice for both builders and report them side by side.

### 6. Same inputs? Mostly yes in the build, not in the lane or the look work

- Build: the slice brief, the ready-made start, the step block, the Saltline notes for look steps are the same for both (build.md steps 0 to 3). Fair. The Saltline source and LOOK-RECIPE for look builders were added only on 15 Dec after the owner's "You are not even giving flash a fair shot" (ADVISOR-COMMITMENTS 15 Dec 09:45), and sit in the unlanded intake-cost.sh. So every Flash look result before 15 Dec had less than the Fable ones. Admitted for Saltline only; the placeholder-art sprint of 11 to 12 Dec (L01 to L03, "3 of 10") is the same class.
- The C5 comparison (10 Dec): Flash arm "ready" after 2 slices and 62.6 minutes against Fable's 4 slices and 228 minutes and Opus's 4 slices and 186; Flash stopped when it said it was done, the others used their slices. Fable's arm "had O5's ruling mid-way, the others from the start" (in Fable's disfavour, noted by the advisor). Flash's lead builder arm (J05, with critic) won the owner's blind pick.
- C5b and later: the Finish bar is "a fresh blind judge scores at least 7" taken from F01's own score (STAGE-1-PROMPT C5b block), and C6 and C7 read F01's code ("extend what C5b brought in"). A Flash C6 or C7 result is Flash extending Fable's system, not Flash making a look. The advisor already says to report these apart (15 Dec 08:25); good.
- Class: unfair before 15 Dec for look work, now mostly fair but not landed.
- Fix: land the 15 Dec amendments; label every look result with what inputs the builder had; do not present C6 and C7 as evidence of Flash's look ability.

### 7. Checking: same checker in the build, a one-sided checker in the lane

- Build: Flash and Claude attempts go through the same verify.md checks and oracles, same bar. Fair. One exception: build/HANDOFF.json names the model ("DeepSeek V4.1 Flash"), so the verifier, who writes the failure notes and rulings, is not blind. The reviewer (review.md) never reads HANDOFF.json, so reviews are blind to builder.
- Lane: Flash output is checked by one Claude Sonnet 5.5 (CHECK-BRIEF.md) with strict MUST rules (line 15: "A test that passes either way is a MUST"; scope creep is a MUST; "Do not pad: no praise"). There is no Claude arm in the lane, so the 26 PARTLY and 14 PASS verdicts (SPEND.json) have no baseline; a 65 per cent PARTLY rate is a number about the checker as much as the worker. The shadow checks show the checker is noisy: Sonnet's verdict differed from Opus's in 7 of 19, from Haiku's in 7 of 17, from Fable's in 2 of 8 (SPEND.json "shadows"). Examples both ways: J24-C1 Sonnet PARTLY, Opus PASS; J26-C1 Sonnet PASS, Opus PARTLY with 2 MUSTs. So it is not clearly biased against Flash, but one noisy single judge decides pass or fix round.
- Reviewer asymmetry already seen in trial 2: the Claude reader called the same empty places() "fake" in Flash's build and "thin" in Opus's (ADVISOR-COMMITMENTS 8 Dec 19:55). The mechanical-check rule was added after; the build's two-hourly review still uses only a Claude reviewer.
- Class: build checks fair; the lane's numbers unmeasured (no control); verifier not blind.
- Fix: blind the verifier (strip the model line before it reads HANDOFF.json); give the lane a Claude arm on at least a few of the same jobs; use two checkers and the noisy ones as ties.

### 8. Rules that send work away from Flash or cap it

- heartbeat.py line 441, `flash_unavailable`: one session ending "Flash builder not available" (any HTTP 401, 402, 403, 429 or no connection) "sets Flash aside for the week" until the advisor clears it. A transient 429 therefore removes Flash from every step that week, so the sample shrinks for a reason unrelated to quality. Not measured, and there is no Claude equivalent (an Anthropic outage just waits).
- Cap: $15 a week (flash block `cap_dollars`), $1.50 spent in the build week (STATE.json `week_dollars` 1.4984), so it has not bitten. The lane's credit stop at US$1 left is a reasonable money rule. Fine, but "cap_words" is a quote of "for now ... we'll decide how to combine".
- Attempts: heartbeat.py line 117 `FLASH_ATTEMPTS = 2`, then Opus (a "look" step: Fable). A Claude step gets Claude up to three attempts, then a stronger Claude. Equivalent shape, but Flash's second attempt on A6 never happened (A6 went Fable after one failed Flash attempt, before the 9 Dec 21:29 rule), so A6 counts as a Flash fail with one try where the rule now gives two.
- Mid-attempt switch: a "Flash skipped" slice (cap or unavailable) keeps the attempt word "flash" (heartbeat.py line 547), so Opus slices inside a Flash attempt are credited to Flash's attempt. Direction unclear; the accounting is wrong either way.
- Spending stop (ADVISOR-COMMITMENTS 15 Dec 07:58): "a new attempt waits once its step used 2x its planned top hours, until his yes in STATE cost_ok". Not on stage-1-build or lane-2026-11 as of my fetch (no `cost_stop` found), so I could not read it. Planned hours are Fable's (STATE.json `planned_hours` such as 0.9 to 1.4); C5b took 624 minutes on Fable, over seven times the top figure. A stop in builder minutes would hit Flash's second attempt first, because Flash runs first. Unverified; read the code before trusting that it is symmetric.
- Look fallback (15 Dec 08:25): "flash.look_fallback ... a look step falls back to Opus, not Fable". The code I read still says Fable (heartbeat.py lines 537 to 539). Unlanded.
- Class: availability rule unfair and unmeasured; attempts rule fair in shape; spending stop unverified.
- Fix: make `flash_unavailable` retry once after an hour and count only failures after retry; book Opus slices inside a Flash attempt to the attempt that actually built them; read and selftest the spending stop for both routes with the same minutes-and-points rule.

### 9. The Flash verdict: sample, rule changes, who gets which steps

- The verdict (ADVISOR-COMMITMENTS 14 Dec 14:48) is taken after B1 to B4's first attempts: four steps, labs menu, cab, driving yard, fight core. flash.look_steps lists B1 to B5 and B8 to B8c as "look steps" (STATE.json), so they take the Fable last resort and, in the build, Flash is blind on them if finding 1 holds. Flash's real strength shows on functional steps (A4 and A5 green at first verification, one and two slices). Four steps is a small sample either way (trial 2 said so itself).
- The rule moved: FLASH-WEEK-RULE.md (9 Dec) said Flash continues only if Claude points per green share fall by more than half and measure 3 is no worse; 14 Dec replaced it with "Max plus Flash wins if Max's allowance plus Flash at measured cost covers the accepted work at equal quality on the same checks". The change was made with data in hand (A4 to A6, C5 comparison). It loosens the bar, so it is not against Flash, but "equal quality" is not defined and the written promise to fix rules before data was broken.
- Measure 1 compares Claude points over "stretches where nothing but the build runs" with the advisor's own daytime work excluded; the rule says A1's starter-kit troubles and the later oracle calibration change both sides. STATE.json `trial` compares Flash A4 at 21.8 minutes a share with Fable A1 at 200.6, which is a different, harder, earlier step under older machinery.
- Class: unmeasured, mixed direction.
- Fix: fix the sample (both functional and look steps, same step classes on both routes), define "equal quality" numerically now, and pair steps by size and class.

### 10. Reporting terms to the owner

- Flash: "Flash works well, cheaply and fast but is error-prone and needs heavy checking" (his own direction of 12 Dec 19:51) came from the advisor's summaries; the lane's checks are heavy because the advisor made them heavy (finding 7), so "needs heavy checking" is partly produced by the setup.
- "Flash's street clearly beat C5 and the blind sprint, at about US$3" (14 Dec 08:55): US$3 is DeepSeek only (finding 3).
- "The Flash arm ... US$0.42 outside per finished step" against Opus "US$6.32 of Claude": different currencies (API dollars against meter-point dollars at US$0.46 a point), shown as a ratio in the 8 Dec result.
- Flash failures are reported in a model-specific way (A6 attempt 1 "failed on Flash"), while Claude's A1 and A4a failures appear as "attempt 1 failed" with the model in the entry. Wording is similar enough that I call it fair, but the tracker has the labels "who builds".
- Admitted (not repeated here): the unmeasured Max recommendation; the Flash without Saltline's source against Fable with it.
- Fix: one reporting template for every builder and attempt: model, inputs, tools, effort, minutes, attempts, first-pass result, faults found later, Claude points, DeepSeek dollars, Claude dollars, the same words.

### 11. Slice length and parallelism in the lane

- Lane slices are 47 minutes at most, 3 parallel browser workers, 6 workers; build slices up to 76 minutes alone. Flash jobs lose context at every slice (a fresh `claude -p` resumes from a HANDOFF) in a way a single Fable session does not (F01). Same resume rule applies to Claude builders in the build (fresh subagent per slice), so inside the build this is fair; it is only unfair in the F01 comparison.
- Class: fair in the build, unfair in F01 (see finding 2d).

### 12. Scheduling and hours

- Flash slices run at DeepSeek's off-peak price and mostly off-peak hours (flash_cost.py's `window`), which is invisible to quality except through load. The 9 Dec A4 slice ran "mixed". Fine.
- A Flash slice ties up an Opus session for about 40 minutes of waiting in the build; that cost is counted in the meter (measure 1) but not in the "US$ per step" quoted. See finding 3.

---

## What I could not verify

- Whether `deepseek-flash` through Claude Code can read an image (finding 1): docs say yes, project says no, no test exists.
- The spending stop (`cost_stop`), the look fallback and the Saltline-source step for look builders: described in ADVISOR-COMMITMENTS 15 Dec, not present in the branches as fetched (intake-cost.sh not landed).
- Whether Claude Code sets thinking or effort when `ANTHROPIC_MODEL=deepseek-flash` is used: check the JSON output's usage fields for a slice.
- The pass rates of the post-9 Dec Flash steps: none exist on stage-1-build since A6 (the build's Flash block holds only four slices, A4 to A6, US$1.50). Everything said about Flash in the build is from three steps.

## Notes for the main session (memory candidates, not stored)

- The owner has said "no pro-Claude and no anti-Chinese-provider bias" (memory, 8 Dec); this audit supports that he should ask for the image test and the like-for-like look rerun.
