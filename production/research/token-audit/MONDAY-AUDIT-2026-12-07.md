# Monday audit, week 30 November to 6 December 2026

Written 7 December 2026 from 17:20 Swiss (task n07-2), from the project's files, this PC's session logs and his page's verdicts only. Late against the 12:50 line: the weekly stop held every session until 13:00 today and the order was adopted at 17:02. Dollars are a list-price measure, not a bill. The new form (advisor 183; order of 7 Dec): judgement first, the five tests, last audit's three changes judged, his taps with what asked them, at most three changes, then the evidence.

## 1. Judgement

**The week was spent in a day and a half, again.** Sessions worked Monday 30 Nov from 13:00 and Tuesday 1 Dec until 15:48, when the account's allowance passed the 85% stop (76% at 13:35 already). From Wednesday to Sunday the PC did nothing but the morning pictures and the nightly build. Last week the stop came on Wednesday; this week a day earlier, although the order planned for it.

**The PC session's own steps cost about US$120 at list price** (Mon US$77.55, Tue US$42.04; 2,255 steps), against about US$290 the week before. The allowance reading is the whole account's (advisor 411): his other projects share it, so the 85% is not LEDGER's alone, and LEDGER's share beyond the PC (the advisor, its cloud jobs) is not in this PC's logs. Not measured. What is measured: on Tuesday the hourly gate-only runs had cost US$22.69 by 13:40 against US$12.64 for the working sessions; by 7 Dec that was down to one run, US$0.43 (DAILY-2026-12-07).

**The order delivered more than last week, by share.** Four of six items done (n30-1, n30-3, n30-4, n30-6), about 9.5 of 24.5 planned hours (39%, last week 7%). n30-2's deciding rows ended at their finish line (crowd reactions a failed capability in a second game), n30-5 carried.

**The time log still misses most of the work.** 66% of the session's cost fell outside any logged task (35% after filling short gaps). The hourly runs open no task for their start-up reads.

## 2. The five tests

| Test | Result | Reading |
|---|---|---|
| No fault unnoticed for over an hour | Not measured | No file records when a fault began and when it was seen. Known: the gate-only runs' cost was seen on Tue 13:40, after running since the stop rules of 30 Nov. |
| 95% of the allowance used | Fail (85%, by rule) | The stop is 85% since his ruling of 1 Dec (advisor 419); it came on Tuesday. The fault is timing, not the ceiling. |
| Hours per piece down | Not measured | The time log covers 34% of the cost; hours per piece cannot be traced. |
| 80% of planned hours delivered | Fail (about 39%) | 9.5 of 24.5 h. Cause: the stop on Tuesday afternoon. |
| Only his taps | Pass (3 of 3 his) | Section 4. |

## 3. Last week's three changes, judged

1. **Pace to the line (judged by: no stop before Fri 4 Dec 18:00; working on six of seven days; its 3-to-6-point helper rule replaced by his ruling of 30 Nov, advisor 415, full pace).** Fail. The stop came Tue 1 Dec 15:48; sessions worked on two days. The allowance stood at 76% by Tue 13:35, ahead of a 13.6% line; the account's other use is not separable from LEDGER's.
2. **Every working minute in the time log (judged by: "not in the time log" under 20%).** Fail: 66% (73% the week before); 35% with gaps filled.
3. **Spend the API credit before it lapses (judged by: at least US$60, 30 Nov to 7 Dec).** Fail: US$0.64 in seven rows, all Mon 30 Nov (production/api-spend.jsonl); US$24.43 logged since 1 Nov. The lapse date (about 11 Dec) is still the order's figure, unverified; n07-3 checks it first.

## 4. His taps, 30 Nov 13:00 to 7 Dec 13:00, with what asked them

| When (Swiss) | Item | Asked by | His answer | His to give? |
|---|---|---|---|---|
| Mon 30 Nov 13:34 | Weekly stop of 25 Nov | The session (the stop item, before advisor 353's gate) | Done | Yes: his hands |
| Mon 30 Nov 14:09 | Adopt the order of 30 Nov | The weekly order task | Yes | Yes: scope |
| Mon 30 Nov 19:37 | Card for motion (n30-3) | The session, n30-3 | No card | Yes: money |

His rulings and picks of 1 Dec (advisors 419, 420, 423-426) reached the session through the advisor channel, not as page taps; they are counted there.

## 5. Three changes, judged next Monday (14 Dec)

1. **Cheaper steps at full pace (judged by: the stop not before Thu 10 Dec 18:00; the PC session's cost per working day under US$60 at list price).** Within his ruling of 30 Nov (advisor 415: full pace, no line ceiling, stop at 85%): footage and text reading go to Sonnet helpers and the API credit, the session reads only their hits; one Opus reviewer per result. Cost: none beyond the work. Decided by the builder (n07-6).
2. **Start-up inside the time log (judged by: "not in the time log" under 20%).** Last week's change failed because the start-up reads ran before any task was opened; now the handover's first next step is `timelog.py start` with the item's id, before the first read, and the stop goes with the Stopped line. Cost: minutes. Decided by the builder.
3. **The credit on gun and fist feel (judged by: at least US$20 of the API credit spent on n07-3's reading by Fri 11 Dec; the credit's month ends about 11 Dec, derived from the 2 Nov order's monthly cycle, the exact date needing his console, not asked).** Cost: up to about US$46 a day of credit (US$186 left over four days), none bought. Decided by the builder.

## 6. Evidence

- **Session cost:** `python tools/token_audit.py --since 2026-11-30 --until 2026-12-07`: 2,255 steps, US$119.59, history 21%; building 56%, research 18%, records 17%, helpers 6% (their research, building and reviewing, with briefing), replies 2%. Output at F:/LedgerTools/tmp/audit-n07-2/.
- **Days:** `token_audit.py --shares` per day: 30 Nov US$77.55, 1 Dec US$42.04, 2-6 Dec none.
- **Order ledger:** production/orders/2026-11-30.md, "## Items" (n30-1, 3, 4, 6 done; 2 and 5 carried).
- **His taps:** the page's verdicts with "at" from 2026-11-30T12:00Z to 2026-12-07T12:00Z (three).
- **API credit:** production/api-spend.jsonl, the seven rows of 30 Nov.
- **Gate-only runs:** DAILY-2026-12-01.md and DAILY-2026-12-07.md.
- **Not measured:** LEDGER's share of the allowance beyond the PC; the advisor's and cloud jobs' cost; when each fault began; permission prompts.
