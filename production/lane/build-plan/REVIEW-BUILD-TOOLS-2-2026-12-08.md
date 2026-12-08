# Review of BUILD-TOOLS-2 (8 December 2026)

A fresh headless session (claude -p, Claude Opus 5.5, read-only tools: Read, Grep, Glob) checked the diff of /home/claude/tools2 against c4a12782c, against FABLE-PLAN-1.md and the job brief. Its words, unedited:

**Verdict: PASS WITH FIXES.** One thing must be fixed: heartbeat.py can under-count the Fable meter after a build session that dies. The rest are should-fixes. I only read; I ran nothing, so no selftest result here is mine.

**Must-fix**

1. **tools/lane/build/heartbeat.py (`fable_hours`) and build/briefs/build.md step 9: a build session that dies is never counted as Fable time.**
   - The tool counts Fable hours only from finished session lines that carry a builder. A build session writes that line only at step 9, after its builder returns.
   - A session that stops uncleanly therefore leaves no line, or only an unclean_stops entry with no builder. Up to 80 minutes of Fable work drop out of PF.
   - That is the unsafe side of his 95 line. The guard's margin is one slice, about 9.3 points at f 7, and one lost slice uses up all of it.
   - Its first slice also never writes attempt_builder, so the attempt's model is not fixed.
   - Fix: in heartbeat.py, count each unclean build stop, pending ones included, as Fable from its claim to its last refresh (at most the claim plus 80). Leave it out only when the step's attempt_builder for that attempt says opus. Add a planted case: an unclean Fable build since the newest reading must raise PF.
   - Alternative fix: have the build brief write and push the session line (start, builder, builder_why) and attempt_builder before it starts the builder.

**Should-fix**

1. **heartbeat.py, the rescue's cost.** The plan (1.1) prices a rescue at its slices left, at most four, about half an hour each: about 2 hours, 14 points. The code uses the step's top planned hours, at least one 80-minute slice: 9.3 points for B7. The guard still checks every slice, so the risk is small. Either use the lesser of slices left times one slice and twice the planned top (4.5's cap), or say in BUILD-METHOD 4.6 why the code differs.
2. **build.md step 9 and `choose_builder`: one guarded slice can lock a whole attempt on Opus.** If the guard turns an attempt's first slice to Opus, attempt_builder records opus, and every later slice returns "began on Opus". That holds even after the Monday reset. The plan only lets the guard move a single slice. Fix: write the model chosen before the guard into attempt_builder, and add a test.
3. **The prompt's step 3b reads only the newest 40 rows (heartbeat.py, `fable_projection`).** After about 40 hourly rows without a Fable figure, this week's Fable reading drops out of the window. PF then starts from 0 at the reset even though a reading exists. The raise by half covers it this week, but not by design. Fix: keep the newest counted Fable reading in STATE.json's fable block, or have the session query the Fable rows separately.
4. **Landing the STATE.json change.** The diff is against the STATE.json of 08:22. Applying it on stage-1-build's moving head will conflict with session lines written since. Settling that conflict carelessly would undo build progress. BUILD-TOOLS-2.md should say to land it by running `heartbeat.py --apply-plan` on the head's STATE.json under the lease, not by merging the file.
5. **BUILD-METHOD has older lines that now disagree:**
   - 4.2, lines 223 and 237: "slices of about 30 builder minutes".
   - 4.2, line 239: "a Fable 5.2 subagent".
   - 4.6, line 330, and 4.7, line 386: token counts "only if the session can read its own (none is assumed)".

   They were outside the brief's list (4.6 and 4.8), but a session reading them gets the wrong picture. Give each a one-line pointer to the new rule.
6. **heartbeat.py docstring: Fable hours are counted from whole session spans.** The plan (1.2) says builder minutes, and the docstring calls spans "the safe side". When f is measured over two intervals, the longer spans lower f by about as much as they raise the hours, so the two cancel out. It is only clearly safe while f is still the plan's 7. Say so plainly, or use builder_ms now that it is logged.
7. **Minor.**
   - Side tasks have no builder field, so they default to Fable (guarded). That was the old behaviour; worth a line.
   - Any error inside `choose_builder` stops the whole run, and the build word is never printed. Catching it and falling back to the step's planned builder would avoid a stall.

**Checked and right**

- **Builder order:** A2 and A3 are always Opus with no rescue. B7 and C2c start on Opus, are rescued on Fable after a failed Opus attempt if PF allows, and never get spare Fable. Volume steps stay on Fable until STATE.json's trial entry says "opus enough", then Opus with a rescue. The guard switches to Opus only at PF plus one 80-minute slice of 95 or more. The builder line is worked out after the word, so the Fable meter never causes a wait. No path picks Fable without a PF check.
- **PF and f:** both follow 1.2. f is measured over two Fable readings in the same week with at least one Fable builder hour between them. With one interval, the higher of it and 7. Raised by half when the newest reading is over 24 hours old. PF starts from 0 at the reset when there is no reading. The reset is Monday 13:00 Zurich. The selftest arithmetic holds (21 and 10.5; f 7; f 2).
- **readings.py:** the Fable pattern needs "Fable:" then a number and "%". It skips "builder Claude Fable 5.2" and "Fable 45 percent". Allowance parsing is unchanged (only moved into `read_time`).
- **Lease:** 80 minutes and 85 minutes in lease.py, heartbeat.py and lease.sh (4800 seconds). No live 50, 55, 48 or 38 is left in the briefs, BUILD-METHOD 4.6, STAGE-1-PROMPT headings 0 and 4, or the proposed prompt lines.
- **Build brief:** the claim plus 78, the early hand-off, builder_tokens and builder_ms, and attempt_builder in the shape the tool reads. Verify, review and gate briefs record session_tokens and session_ms, else "not reported". The wrap-up times moved from 38 and 40 to 68 and 70; the brief didn't ask for that, but it follows.
- **STATE.json:** each step's need and builder match plan.json at rate 7 with the B7 and C2c overrides. The fable block has the line 95, reserve 15, f 7 and W1's Fable steps (A1 and A4a). Nothing else changed.
- **Selftests:** the planted cases test what they claim, including the whole path with Fable at 94% (build, then Opus) and the lease live at 70 minutes and expired at 86.
- **Prompt lines:** the three old texts and the step 3c text are exact quotes. The new texts say what the brief asks.
- **Beyond the brief:** `--apply-plan`, the spare rule and the "fable leads" path come from the plan and are stated in the docstring and BUILD-METHOD 4.6.
