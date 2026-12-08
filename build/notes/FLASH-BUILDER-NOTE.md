# The Flash builder: what changed, how it is tested, what the advisor checks before landing it

Written 8 December 2026 by the second account's fifth run (ACCT2-NIGHT-5, job M), on branch pc2/flash-builder, cut from origin/stage-1-build at 2b0984cb5. Sources: his pick A of 8 Dec 20:33 (the mixed week: DeepSeek V4.1 Flash builds, Claude verifies, reviews and gates); RULINGS.md, 8 Dec, AI spend (DeepSeek never on top of Ultra's price); DEEPSEEK-TRIAL-2 (Flash passed in round 2, about US$0.42 outside per finished step, ADVISOR-COMMITMENTS 19:55); FABLE-PLAN-1 and BUILD-METHOD 4.8 for the Claude line it falls back to.

Nothing here is live. The branch changes tools, a brief and a draft prompt; it does not touch STATE.json, and without a "flash" block in STATE.json heartbeat.py behaves exactly as before (its selftest checks that).

## Shortfalls first

1. The cap's words. The brief says the weekly cap is set only from his words, starting at US$15 for this week, "his DeepSeek trial budget". His own words for a weekly US$15 are not in the repository. What is there: ADVISOR-COMMITMENTS 20:45 ("a weekly DeepSeek dollar cap of US$15 from his trial budget", the advisor's words) and DECISIONS 20:40 ("about US$5 to 15", said of the trial, once, not of a week). heartbeat.py will not use Flash until the block's cap_words quotes him and holds the number, so the advisor must put his own sentence there, or ask him for one, before the block goes in.
2. Where the hourly task runs. claude -p reaches DeepSeek only from his Claude Code environment that holds the DeepSeek network secret behind its proxy. The runner checked on 8 Dec 12:55 could clone and reach DeepSeek but could not push (the repository was not among its sources; no add_repo). The task must run where both hold, or every Flash slice ends at build.md's "Flash builder not available" line.
3. pc2/tools-b4 (pushed earlier on 8 Dec) also changes heartbeat.py (the week_ceiling field and its selftests). This branch was cut from stage-1-build without it. A trial merge (git merge-tree, 8 Dec 21:20) gives one conflict, in heartbeat.py's selftest total, where each branch adds its own count: keep both calls (flash_selftest and week_ceiling_selftest) and add both counts to the total. So merged, on a scratch copy, the selftest holds 134 of 134. With pc2/tools-eff the trial merge is clean.
4. Nothing on this branch ran on the build's Linux machine (see "Runs only on Linux" below).

## The changes, each with its test

### 1. heartbeat.py: the builder: line can name Flash

- What: a "Flash builder" section in the module's docstring (rules a to d and the block's schema); MODEL["flash"] = "DeepSeek V4.1 Flash (deepseek-flash)"; FLASH_FROM = "A4a"; FLASH_SLICE_DEFAULT = US$1.00 (the estimate for one slice before any is recorded, set high: trial 2 ran about US$0.2 to 0.4 a slice); the new functions flash_cap, flash_spend and flash_choice. The old choose_builder is kept whole as _choose_claude; the new choose_builder asks it first, then flash_choice, so the Claude line is worked out every time and stays the fall-back.
- The rules, as the brief gives them:
  a. A step not yet green gets Flash for its first attempt, from A4a on, in STATE.json's order of steps. A3, and any step whose STATE builder says "trial" (A2, A3, B7, C2c), keep their builder. Side tasks, which are not among the steps, keep the Claude line.
  b. An attempt begun on Flash stays Flash on its next slice; one begun on Fable or Opus stays Claude.
  c. After one failed Flash attempt, the next attempt takes the builder the Fable plan gives it, under the Fable guard. A failed Flash attempt is not an Opus failure, so it gives no Fable rescue by itself.
  d. The cap: no valid cap means no Flash. When the week's spend (the block's slices since the Monday 13:00 reset) plus one slice (the dearest slice this week, or US$1.00) would pass the cap, Flash is skipped, the plan's Claude builder builds, and the line says "Flash skipped: the week's DeepSeek US$x (n slices) + one slice US$y would pass the cap ...".
- A Flash build session never counts as Fable time (session_builder returns "flash"; unclean_fable_spans skips it).
- Test: python3 tools/lane/build/heartbeat.py --selftest, 117 of 117 hold, of which 25 are the Flash cases. The planted ones: the open Opus trial A3 kept; the second trial B7 kept; a step before A4a kept; a side task kept; the second attempt after a failed Flash attempt going to the plan's Fable (A4a), to Opus after "opus enough" (B9), and to Fable before the trial's verdict (B9, BUILD-METHOD 4.8); an attempt begun on Fable kept; US$14.50 plus US$1.00 over a US$15 cap skipped with the line saying so; no cap; a cap not in his words; "115" in his words not setting 15; last week's cap lapsed; an unclean Flash build not counted as Fable time. One case turns the cap check off and confirms the selftest then fails (it is caught).
- By hand, on a copy of the live STATE.json with A3 green and A4a red and the block below added: "builder: flash, DeepSeek V4.1 Flash (deepseek-flash), attempt flash (first attempt on Flash ...)"; with US$14.60 of slices this week: "builder: fable ... (Flash skipped: ...)".

### 2. tools/lane/build/flash_cost.py (new): a slice's tokens and dollars

- What: reads the slice's claude -p --output-format json output; takes the tokens from its modelUsage (summed over every model it names), else from its usage, as fresh input, cache reads, cache writes and output; prices them at DeepSeek's deepseek-flash prices; with --write adds the slice to STATE.json's flash block and sums the week. It never uses the output's own dollar figures (total_cost_usd, costUSD), which are at Anthropic's prices.
- Prices, read 8 Dec 2026 at https://api-docs.deepseek.com/quick_start/pricing/ (deepseek-flash is DeepSeek-V4.1-Flash-1017): per million tokens at peak, input on a cache hit US$0.006, on a miss US$0.30, output US$1.20; off-peak half of each. Peak is 01:00 to 04:00 and 06:00 to 10:00 UTC, Monday to Friday; weekends and Chinese public holidays are off-peak. Cache writes are priced as misses, since DeepSeek bills input only as hit or miss. A slice that starts and ends in different windows is "mixed" and priced at peak, the safe side. Chinese holidays are listed in the block's cn_holidays (UTC dates); none is listed now, so a holiday is priced at peak until someone lists it.
- With no token counts in the output it exits 3; with --write it still records the slice at US$1.00, tokens "not reported".
- Test: python3 tools/lane/build/flash_cost.py --selftest, 13 of 13 hold: tokens from modelUsage and not usage; a peak slice US$0.48 and never the output's US$99; off-peak half; a mixed slice at peak; the window edges; Saturday; a listed holiday; cache writes as misses; planted: an output with no counts gives no record, and with --write exits 3 and records US$1.00; the week's sum leaving last week out; the no-tokens figure equal to heartbeat's estimate; heartbeat reading the same spend from the slices. Added to selftest_all.sh after readings.py.

### 3. build/briefs/build.md: steps 4 and 9 and "May touch"

- Step 4 gains "The Flash builder": when the builder: line names flash, no subagent; the builder is one command from inside /home/claude/builder, in the foreground, with the same slice brief and hand-off. Five variables are set for that command only, on its own line before it, never exported or printed: ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic, ANTHROPIC_AUTH_TOKEN=placeholder, and ANTHROPIC_MODEL, ANTHROPIC_SMALL_FAST_MODEL and ANTHROPIC_DEFAULT_HAIKU_MODEL all deepseek-flash. The proxy puts the real key in; the session never looks for it, prints it or stores it. The command is trial 2's (--output-format json, --max-turns 400, the trial's tools Bash, Read, Write, Edit, Glob and Grep, --permission-mode acceptEdits) under GNU timeout running to the claim plus 76 minutes, inside the slice's 78, with its output saved beside the brief. If it cannot start, or gets HTTP 401, 402, 403 or 429, or no connection, the session writes "Flash builder not available: <reason>", pushes, stops the lease and exits, as with a subagent that cannot start. On a timeout (exit 124 or 137) or is_error it goes on with steps 5 to 9 as after any builder, so the same guards and checks run after.
- Step 9 gains the flash_cost.py command with --write; the session line's "builder": "flash", "builder_model", "builder_tokens" (fresh input, cache reads, cache writes, output), "builder_ms", "builder_dollars" and "price_window"; the saved output as build/flash/RUN.json. "May touch" adds build/flash/.
- Test: read only; the commands it gives are the ones flash_cost.py's selftest runs and trial 2 ran. No Flash slice has run under it.

### 3b. harness/handoff.schema.json and handoff_check.py: a Flash builder's hand-off

- What: the hand-off's model list gains "DeepSeek V4.1 Flash". Without it every Flash slice's HANDOFF.json would fail the check at step 6 and be rewritten as paused, whatever the builder did. Failure notes and oracle rulings stay the verifier's, Claude Opus 5.5 only. build.md's Flash paragraph tells the slice brief to name the model.
- Test: python3 harness/handoff_check.py --selftest, 12 of 12 hold (10 before): a slice hand-off by the Flash builder valid; planted: a failure note naming the Flash model invalid. Run here with jsonschema 4.26.0 in the second account's own venv. harness/README.md still says 10 cases, left so it does not meet pc2/tools-eff's change to the same line; whichever lands second sets the count.
- These are harness files: STATE.json's harness_frozen says only a verifier amends harness/, with an audit line (BUILD-METHOD 4.12). They land on stage-1-build directly, with that line, never through a step branch.

### 4. production/lane/advisor/jobs/HEARTBEAT-PROMPT-STAGE1-FLASH.md (draft, for him)

- The full hourly prompt from lane-2026-11 (2685475c7) with two changes: the opening's "No web fetches." gains that the Flash builder's calls to DeepSeek are not the session's fetches, and step 4e allows the claude -p Flash builder beside the subagent. Every changed sentence is listed below the prompt, old and new.
- It is on pc2/flash-builder only, never lane-2026-11. The advisor shows it to him in full first; nothing changes in the scheduled task until his yes.
- Test: a diff against the lane copy shows exactly two lines changed.

## The flash block to add to STATE.json, under the lease, after his words are in

```json
"flash": {
 "model": "deepseek-flash",
 "from_step": "A4a",
 "rescue": "after one failed Flash attempt, the next attempt is the Fable plan's Claude builder, under the Fable guard",
 "cap_dollars": 15,
 "cap_words": "HIS OWN SENTENCE, QUOTED, WITH THE NUMBER",
 "cap_source": "where and when he said it",
 "cap_week_from": "2026-12-07T13:00:00+01:00",
 "week_from": "2026-12-07T13:00:00+01:00",
 "week_dollars": 0,
 "slices": []
}
```

With cap_week_from set, the cap lapses at the next Monday 13:00 reset and Flash stops until he sets a new one; leave the field out for a standing weekly cap. The placeholder cap_words holds no number, so heartbeat.py refuses Flash until it is replaced: the safe side.

## Runs only on the build's Linux machine

- GNU timeout with --kill-after (macOS has no timeout).
- claude -p through DeepSeek's endpoint, which needs the environment's proxy and its secret; the paths under /home/claude.
- In selftest_all.sh on this Mac: handoff_check.py 12 of 12 (jsonschema installed in the venv later in the run); cleanup.sh 5 of 6 (its test ages a folder with GNU touch -d); codebase_map.py 4 of 5 (the base build's map, in this sparse checkout without the game code). None of those three files changed here. leak_scan.py 6 of 6 once tools/lane/checkers was in the checkout.

## What the advisor checks before landing it under the lease

1. His words for the cap, quoted into cap_words (shortfall 1).
2. That the hourly task runs where claude -p reaches DeepSeek and the session can push (shortfall 2).
3. tools/lane/build/selftest_all.sh on the build machine, all holding, after merging with pc2/tools-b4 (shortfall 3).
4. One Flash slice by hand on a copy: the command starts, the output is saved, flash_cost.py prints the four token counts and a dollar figure at DeepSeek's prices, and nothing printed or saved holds a key.
5. That DeepSeek's prices and peak hours still read as above on the day it lands (read 8 Dec 2026).
6. His yes to the prompt in full, then the scheduled task's text changed, build.md and the tools landed in the same lease, and the flash block added last.
