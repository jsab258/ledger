# The Flash week: what decides it, fixed before the numbers come in (9 Dec 2026, 10:45)

His pick (9 Dec 10:36): Flash runs its first week, to Wednesday 16 Dec, and stops then unless the saving is big. His condition: "we need to be sure the audit wasn't biased". AUDIT-1's estimate (Flash saves only 15 to 27% of a step's Claude cost) mixes an upper bound from the trial ("at most 2 points" for the Opus slice, from a meter window that held other use) with per-share costs taken from meter changes that include the advisor's own daytime work. It is not used to decide. Neither is the advisor's own estimate of "around half". Only the measurements below decide, read the same way for every builder, whoever reads them.

## The measures (all mechanical; no reader's judgement)

1. Claude points per green share, Flash steps against the steps Claude built (A1 to A4a and any later step built by Fable or Opus): from his PC's two-hourly readings over stretches where nothing but the build runs (nights, and any day stretch the register marks quiet), each step's points the meter rise over the sessions that built and checked it, every attempt and failed session counted against its step. A step whose first attempt was Flash is a Flash step to the end: its Fable or Opus attempts after a Flash failure (A6's second attempt on Fable, 9 Dec; from his pick of 9 Dec 21:29, Opus after two Flash attempts) count against the Flash route, since that route is Flash with a Claude rescue (added 9 Dec 21:45, before any such step's figures were read). A change to how steps are checked or how sessions run (the efficiency queue: the one-command checks, sessions that go on to the next job) changes both sides' points, so measure 1 compares steps under the same machinery: Flash and Claude steps finished before the first such change, and, if enough of each follow it, those after it as a second table; never a step from before the change against one after it (added 9 Dec 23:10, before any figures were read).
2. The same split from the logs: each session's own tokens (session_tokens, from 9 Dec) and the builder's (builder_tokens, flash_cost.py for Flash), by role, so the share the builder takes is measured, not estimated.
3. Quality, mechanically: attempts and slices to green, oracle passes on the first verification, and review findings counted only where the quoted lines exist in the code (as trial 2's rule 4).
4. Money: DeepSeek dollars per green share from flash_cost.py, checked against his DeepSeek bill.

## The rule

Flash continues past 16 Dec only if measure 1 shows Claude points per green share down by more than half on Flash steps (his condition for Max plus Flash to beat Ultra alone), with measure 3 no worse than the Claude-built steps. Otherwise the flash block is removed on 16 Dec and Ultra alone continues, with no DeepSeek spend on top (RULINGS 8 Dec, AI spend). Too few Flash steps or quiet stretches to tell by 16 Dec counts as not shown: he decides then whether one more week is worth about US$15.

## Bias guards

The numbers come from the meter and the logs, not from a Claude session's opinion. The advisor reports every Flash step and every Claude step on the same table, the figures and their sources shown, with nothing left out (trial 2's rule 7). Where a review calls Flash work thin, the quoted lines are checked mechanically before the finding counts.

## Added 9 Dec 21:15, at his word that the advisor has not been objective without his pushback

The table and the advisor's recommendation also go to a DeepSeek reader (V4 Pro, from the DeepSeek environment, as trial 2's second reader) with the builders' names kept as they are and the question "does the recommendation follow from the table, and is anything in it tilted?"; where it disagrees with the advisor, he sees both. The advisor's recommendation is shown apart from the rule's verdict and marked as the advisor's.

Amended 16 Dec 2026 09:25 by the advisor, before any figure of the table was read (the fairness audit of that morning): runs listed in production/lane/advisor/flash-exclusions.json, infrastructure failures that were not the builder's doing, are left out of every measure, for Flash and Claude alike, and so are the dollars booked for them; a stretch in which other Claude work ran (the Opus LOOK-1 check on the night of 15 to 16 Dec) is not quiet; who built each attempt is read from its attempt_builder and the session lines; the notes_for_the_table in that file are printed beside the table. Flash steps under the same machinery as the Claude steps begin with the fairness fixes of 15 Dec 11:38 (thinking on, maximum effort, the 2000-turn cap), so measure 1 compares Flash steps from then on only with Claude steps under the same machinery.

## Amended 16 Dec 2026, 18:40, before any B2 to B4 figure is read (his ok of 14 Dec 14:47 extends the test; his question of 16:21)

Measure 1 by the meter could not measure any step, Flash or Claude (the interim table of 16 Dec: no step was built wholly inside a quiet stretch). It is replaced by a measure from the logs, the same for both routes:

1. Claude use per green share: for every session that built, ran, checked or reviewed a step, its logged tokens by model and role (STATE.json's session_tokens and builder_tokens; the lane's session tokens per firing, shared among that firing's jobs by worker minutes; the Claude API checks in API dollars, reported apart because they are paid from the API credit, not the allowance; the advisor's helpers for a step, named in the register). The Flash route counts everything around its slices: the sessions that ran them, the lane runner's share, every check and any Claude rescue. The Claude route counts its builder subagents, its sessions and its checks.
2. Tokens become allowance points by one rate per model (Opus, Sonnet, Haiku, Fable), fitted once from the two-hourly readings against all logged tokens in each interval, with a term for unlogged use (this advisor chat above all), over every interval from 9 Dec on; the fit, its intervals and its error are shown beside the table. Both routes use the same rates.
3. Builder tokens come from each session line's full split (fresh input, cache reads, cache writes, output), for Opus and Fable builders as for Flash; a short total (B1 attempt 3's 0.25 M) is never used where the split exists (about 23.5 M there). B1's Opus attempt is a rescue of a Flash step and counts to the Flash route.
4. Measures 2 to 4 stand. The verdict compares Flash plus Max against Ultra on these figures for B1 to B4 and every other step green by then, as his ok of 14 Dec says.

### Corrected 16 Dec 2026, 19:00, on a fresh reviewer's findings (FLASH-RULE-REVIEW-2026-12-16.md), still before any B2 to B4 figure is read

5. One list for both routes: the builder (any model), every session that ran a slice, every check (verify sessions and the lane's Claude API checks), every review split evenly over the steps it covers, and every rescue counted to the route it rescued.
6. Per green share means everything a route spent on every step it started, steps never green included (C6), divided by the green shares it delivered.
7. Money (measure 4) adds the Claude API checks' dollars to the DeepSeek dollars, both routes.
8. The fit: the Fable rate from the Fable meter alone; token kinds weighted by their API price ratios (cache reads, fresh input, cache writes, output); intervals with advisor work left out; the verdict read at both ends of the fit's error band, and "not shown" if the two ends disagree.
9. Same machinery, as the 09:25 amendment: Flash steps are compared only with Claude steps built under the same machinery; too few on either side counts as not shown. A Claude-built B step under today's machinery would give the comparison its other side; that costs allowance and is his call, asked with the table.
10. Exclusions only for failures of machinery both routes share (the lease, the runner, a held page read), for either side; a run whose cause is unknown (lane-20261216-0245, 238 minutes) counts.
11. The line, restated before any figure: Flash continues if Claude use per green share on the Flash route is down by more than half against the Claude route, with measure 3 no worse; and in money, if Max's allowance plus Flash at measured cost covers the accepted work (his ok of 14 Dec 14:47).
