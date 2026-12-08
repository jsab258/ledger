# REVIEW-LANDING-1: the three branches as they would land together (8 to 9 Dec 2026)

A fresh review by the second account's sixth run (ACCT2-NIGHT-6, job N), in a new Claude Code session on his work Mac that did not write any of the code. Reviewed: pc2/tools-b4 (9ad964781), pc2/tools-eff (10574fec7) and pc2/flash-builder (546c1fc79), merged in that order onto a scratch branch from origin/stage-1-build (ef650472a). Read against ACCT2-NIGHT-3 job G, ACCT2-NIGHT-4 job I, ACCT2-NIGHT-5 job M, EFFICIENCY-1 (pc2/efficiency), build/briefs/*.md and BUILD-METHOD 4.6 to 4.8. Line numbers are those of the merged scratch branch, kept as the first commit of pc2/review-fixes.

## What was run

- The merge. tools-b4 and tools-eff merge cleanly. flash-builder then conflicts in tools/lane/build/heartbeat.py at the selftest's total line (both branches add a selftest and its count). Kept both: `total = len(cases) + 4 + n_unclean + n_refs + n_builder + n_week + n_flash`. tools-b4 was cut from an older stage-1-build (c0f8f0c94); its data/tune.json merges without losing any of the 560 code rows stage-1-build added since (1,592 rows before, 1,601 after: 9 added, 19 changed, none lost).
- tools/lane/build/selftest_all.sh on the merge, with jsonschema 4.26.0 in a virtual environment in the work folder: every tool holds (heartbeat.py 134 of 134, flash_cost.py 13 of 13, handoff_check.py 20 of 20, preflight.py 23 of 23, token_split.py 9 of 9, the rest as before) except cleanup.sh, 5 of 6. That failure ("an old scratch folder in /tmp pruned") is macOS only: its touch -d takes a GNU date form. It fails the same way on stage-1-build alone.
- The combat simulator: `python3 combat_sim.py --seed 1990 --n 2000` remade results.json and results-print.txt byte for byte (15 s). check_windups.py (CS-03's test): jab 0.22 s in 0.16 to 0.27, heavy 0.74 s in 0.63 to 0.85, exit 0.
- The data: harness/data_validator.py --data data gives 0 failures in 289 files, the same as stage-1-build. The 22 rows FEEL-ROWS-1 names in data/tune.json hold its new values; the six gun rows it leaves owed are still owed; the two copies of tune.json (data/ and the blueprint's) agree on every row tools-b4 touched.
- The prompt draft: a word diff of HEARTBEAT-PROMPT-STAGE1-FLASH.md's prompt block against HEARTBEAT-PROMPT-STAGE1.md on lane-2026-11 (2685475c7).

## Findings, worst first

### 1. The Flash builder cannot run "in the foreground" for a slice (stall, lost slices)

build/briefs/build.md:16 and the draft prompt's step 4e say to start `timeout ... claude -p ...` as one command in the foreground and wait for it, with a timeout near the claim plus 76 minutes. A Claude Code session's shell tool stops a foreground command after at most 10 minutes (2 by default). The likely result: each Flash slice is cut at 2 to 10 minutes, its output file is empty, HANDOFF.json is missing, the slice is marked paused and counted, and four such slices use up the attempt with a few minutes of building each. DeepSeek trial 2 ran its builders side by side (DEEPSEEK-TRIAL-2.md step 5), so it did not prove a single foreground run of an hour.
Smallest fix: build.md step 4 starts the command with the shell's background option, writing its exit code to a file (`( timeout ... claude -p ... > OUT; echo $? > /home/claude/flash-exit-RUN ) `), then waits in foreground waits of under 10 minutes each until that file exists; the prompt's 4e says "wait for the builder" without "in the foreground" for Flash. Not checked here: it needs the build's cloud environment (see the last section).

### 2. Clean exits that count nothing have no breaker: one fault repeats every hour (stall)

Three exits now end a build session without a slice, an attempt or a failure event: "no ready-made start" (already there), "preflight failed" (tools-eff, build.md:12) and "Flash builder not available" (flash-builder, build.md:16). heartbeat.py counts unclean stops and failure events (heartbeat.py:635), but none of these is either, so decide() gives the same "build" word on the next firing (heartbeat.py:667) and the session pays its set-up again. Cases that repeat until the advisor acts: DeepSeek out of balance (HTTP 402) or the key withdrawn (401); a merge conflict between the step's branch and stage-1-build; a harness piece added for a step that is already red (heartbeat.py raises due pieces only for a step still todo, so the preflight's harness check fails each hour while heartbeat never sends a verify for it).
Smallest fix: in heartbeat.py, count the step's session lines since its last slice that begin "preflight failed", "Flash builder not available" or "no ready-made start"; at two, wait with a row naming the last line. And in flash_choice(), after one "Flash builder not available" this week, Flash is skipped for the rest of the week (the Claude line builds), the line saying so.

### 3. DeepSeek spend can pass the weekly cap (money)

The cap check (heartbeat.py:424) sees only slices that flash_cost.py has written into STATE.json's flash block. Spend goes unrecorded when:
a. the output file is empty or cut short. flash_cost.py:152 does `json.load` with no guard; tested here on an empty file and on a cut one, both raise JSONDecodeError, exit 1 and write nothing. That is exactly the timeout case (exit 124 or 137) that build.md:16 sends on to step 9, and the case finding 1 makes the usual one. The docstring's "US$1.00, the safe side" never happens for it.
b. a Flash build stops uncleanly (no step 9 runs);
c. DeepSeek refuses mid-run (a 429 after 40 minutes): build.md:16 then exits as "not available" without step 9, so the tokens already spent are never priced.
And the margin for the next slice is the dearest slice so far this week, not a bound: nothing stops one slice costing more than any before it. DeepSeek's own prepaid balance is the only hard stop, and nothing in the repository says what it is.
Smallest fix: (a) flash_cost.py treats unreadable output as "no token counts" (exit 3, US$1.00 recorded); pushed on pc2/review-fixes. (b, c) heartbeat.py adds FLASH_SLICE_DEFAULT for each Flash build session line or unclean Flash stop that has no slice in the flash block. The hard stop (a DeepSeek balance no higher than the cap) is his to set; it goes to the advisor.

### 4. His ceiling and his cap are checked for form, not for who wrote them (money)

week_ceiling (heartbeat.py:182) and the flash cap (heartbeat.py:377) are honoured when a number appears in a free-text "words" field. Every role may write STATE.json (build.md:23, verify.md's May touch), and neither "source" nor "cap_source" is read. A session that raised its own ceiling to 100 with words it wrote itself would pass, and so would words that say the opposite ("not 95"). His Flash words are now on record (DECISIONS.md, 8 Dec 22:16, "$15 per week for now ..."), and they pass the check as written.
Smallest fix: the four briefs' May not lines name STATE.json's week_ceiling and the flash block's cap_dollars, cap_words, cap_source and cap_week_from; and push.sh (or commit_guard.sh) refuses a session's push to stage-1-build that changes any of them, so only the advisor's own commits can.

### 5. The Flash command may carry a Claude credential to DeepSeek, and a raw output is committed (secrets)

build.md:16 sets ANTHROPIC_AUTH_TOKEN=placeholder for the command but clears nothing. If the session's environment holds ANTHROPIC_API_KEY or CLAUDE_CODE_OAUTH_TOKEN (the variables Claude Code itself reads), the child claude may send it in a header to api.deepseek.com. This review could not check which variables that environment holds, and the brief rightly forbids looking.
Separately, step 9 commits the whole claude -p output as build/flash/RUN.json. Its "result" field is the builder's own last words and error text, unchecked; nothing runs leak_scan.py over it.
Smallest fix: prefix the command with `env -u ANTHROPIC_API_KEY -u CLAUDE_CODE_OAUTH_TOKEN`, and commit only flash_cost.py's printed record (tokens, minutes, window, dollars) in place of the raw output. Both pushed on pc2/review-fixes as brief wording.

### 6. The preflight's "already pass" sets a step ready with no hand-off and maybe no branch

build.md:12: on exit 1 whose last line says the oracles already pass, the session sets the step ready and exits. At that point the keeper has not started (step 2 comes after 1b), so on a first slice stage-1-wip/STEP may not exist on the remote, and there is no HANDOFF.json. verify.md's check then has no branch to bring up to date and handoff_check.py exits 3 (nothing checked): an attempt is likely failed with no builder having run. Also, preflight.py's last line lists every failed check, so "already pass" can sit beside a harness failure, and the session would still set ready.
Smallest fix: build.md: only when the oracles are the one failed check, push the copy once (`lease.py checkpoint STEP RUN "STEP: oracles already pass at preflight"`) before setting ready, and the verify then checks it as a normal ready step. This lets nothing pass unchecked: the verifier still runs all seven checks.

### 7. The Flash builder reads the repository's CLAUDE.md

claude -p started in /home/claude/builder loads the copy's CLAUDE.md (a root file, present in a cone sparse checkout), which describes the production session on his PC (main and wip, its weekly order, its reading list). The builder's rule (build.md, "Reads first: its brief and the files it names") says otherwise, and a weaker model may follow the wrong one. Not checked whether the Claude subagent builder sees it too. The copy's .claude/ folder (hooks and permissions for his PC) is outside the sparse set, so its hooks do not run, as long as no step widens the set to the root's folders.
Smallest fix: the slice brief's first line says the repository's CLAUDE.md is the production session's and does not apply to the builder.

### 8. The landing order has a hand merge

heartbeat.py conflicts when flash-builder lands after tools-b4 (above). The resolution keeping both selftests is the first commit of pc2/review-fixes; with it, heartbeat.py --selftest gives 134 of 134. Landing flash-builder first moves the same conflict to tools-b4.

### 9. Smaller points

- build.md:21 still says "builder" (fable or opus) and the attempt word "(fable or opus, the model before the guard)"; on Flash the line's attempt word is flash. A session following the words literally would write the wrong attempt_builder, and rule c (one Flash attempt only) then misreads the next slice. Fix: "(fable, opus or flash ...)".
- The flash block's "rescue" field is documented (heartbeat.py docstring) and never read; the rescue rule is in code. Job M asked for "the rescue rule" in the block. Harmless; say so in the docstring or drop the field.
- The DeepSeek prices and the off-peak half price (flash_cost.py docstring, read 8 Dec at api-docs.deepseek.com) were not read again here. If off-peak is not half, every off-peak slice is priced at half its cost.
- tune.json's indentation differs between the two copies for the four gunfight.soft_cover rows (data/ has them one level deeper in its text). Values are equal; only a text diff tool sees it.
- cleanup.sh's selftest fails on macOS only (GNU touch -d); not a landing matter.

### What the review checked and found sound

- The week ceiling's lapse at the Monday 13:00 reset, its fallback rule (a lower ceiling lowers 75, a higher one does not raise it), the number-in-words check against 195 and 115, and the planted fault.
- Flash's choice: trials keep their builder (A3, B7, C2c), steps before A4a and side tasks keep the Claude line, an attempt begun on a model keeps it, one failed Flash attempt goes to the plan's Claude builder without a Fable rescue by itself, a cap set for last week lapses, and a Flash session is never counted as Fable time (also when unclean).
- No check is skipped on the Flash path: steps 1b and 5 to 9 are the same, the hand-off schema allows the Flash model only on a slice (a failure note by it is refused), and the read-only guard and commit_guard run as before.
- The working note is optional (old hand-offs still pass) and bounded (12 lines, 400 characters, no extra fields).
- token_split.py reads token counts only.
- The prompt draft: the only changes are the opening's web-fetch sentence and step 4e, as its own list says; nothing else in the prompt moved (word diff).

## The fixes on pc2/review-fixes

Cut from the merged scratch branch, so its first commit is the three branches merged with the hand merge of finding 8; then one commit a finding: flash_cost.py and unreadable output (3a, with two planted cases, 15 of 15 hold); build.md's credentials and saved record (5); build.md step 9's builder words (9); the slice brief's CLAUDE.md line (7); the Flash builder run in the background (1; the prompt draft's step 4e needs the same change and is his to read, so it is left to the advisor); step 1b's "already pass" (6); harness/README.md's selftest count (notes section below). selftest_all.sh after them: all hold but cleanup.sh's macOS-only case. Findings 2, 3b and c and 4 need code in heartbeat.py and push.sh with selftests, and are left for a builder or the advisor.

## The three notes, read after the findings above

Read only after the findings were written. One disclosure: an early search of the clone for the ceiling's field names printed four single lines of TOOLS-B4-NOTE.md and FLASH-BUILDER-NOTE.md (the field list, the conflict and the cap's placeholder) before the notes were read; nothing else of them was seen.

Claims found untrue, or true only in part:
- FLASH-BUILDER-NOTE.md, section 2: "With no token counts in the output it exits 3; with --write it still records the slice at US$1.00." Untrue for an empty or cut-short output: flash_cost.py raises and records nothing (finding 3a). Section 3 sends exactly that case (a timeout, exit 124 or 137) to step 9.
- FLASH-BUILDER-NOTE.md, section 3: the command runs "under GNU timeout running to the claim plus 76 minutes" in the foreground. Not so in a Claude Code session, whose shell stops a foreground command after at most 10 minutes (finding 1). The note says no Flash slice has run under it, which is true.
- FLASH-BUILDER-NOTE.md, section 1: "A Flash build session never counts as Fable time (unclean_fable_spans skips it)." True for the current attempt only: unclean_fable_spans (heartbeat.py, the attempt_builder test) skips an unclean stop when the step's current attempt began on Flash; an unclean Flash stop on attempt 1, read after attempt 2 has begun on Fable, is counted as Fable time. Opus had the same gap before this branch.
- FLASH-BUILDER-NOTE.md, section 3b: harness/README.md "whichever lands second sets the count". Neither branch does: flash-builder leaves the line, so after both land it says 18 while the selftest gives 20. Fixed on pc2/review-fixes.
- TOOLS-EFF-NOTE.md, section 1: "If the only failure is that the oracles already pass, the step is set ready." build.md step 1b does not say "only": it acts on any last line that says the oracles already pass, and preflight.py's last line lists every failed check (finding 6).
- TOOLS-EFF-NOTE.md, shortfall 3: the build.md edits were "placed apart" from flash-builder's and merge cleanly. True, but the merged step 9 then carries Flash words that still say "(fable or opus)" for the attempt word (finding 9).
- TOOLS-B4-NOTE.md, check 7: data/tune.json "checked against the harness schema by hand, not by handoff_check.py. A handoff_check.py run on the build's machine confirms it." handoff_check.py checks HANDOFF.json only; the data check is harness/data_validator.py, which this review ran: 0 failures in 289 files.

Claims checked and found true: the 17 week-ceiling cases and 109 of 109 on tools-b4 alone; the 25 Flash cases and 117 of 117 on flash-builder alone; the one conflict and 134 of 134 merged; 1,038 rows in data/tune.json on tools-b4 with the build's own rows kept; the simulator byte for byte and check_windups.py; src/rules.js:539 and src/game/tune/fightx.js:12 holding the old jab figures (0.28 and 0.3), left for B4; the prompt draft changing two lines only; handoff_check.py's 18 cases on tools-eff alone.

## What could not be checked on the Mac, and why

- Anything that needs the build's cloud environment: whether its shell tool stops a long foreground command (finding 1); which variables it holds and whether its proxy replaces the placeholder (finding 5); whether claude is installed there for the session's shell; DeepSeek's real error bodies on 401, 402 and 429; the keeper and lease.sh with a claude -p builder. The smallest test is one Flash slice on a trial step with trial refs (heartbeat.py's pick_refs), before the real lease.
- GNU-only tools: `timeout` (not on macOS), cleanup.sh's touch -d. The preflight's real oracle run needs the ready-made start (the Artifact read) and node with the build's modules; only its selftest ran.
- DeepSeek's prices and windows: not fetched again (no web reading in this job's brief).
- The claude -p JSON shape (modelUsage, num_turns, is_error) under DeepSeek: flash_cost.py and token_split.py rely on it; trial 2's saved outputs are not in this clone.
- The Mac's clone had to be widened once to merge (a sparse merge needs the touched files), so its .git holds every blob; the work folder stays under 5 GB.
