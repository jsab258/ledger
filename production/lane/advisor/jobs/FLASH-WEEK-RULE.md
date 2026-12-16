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
