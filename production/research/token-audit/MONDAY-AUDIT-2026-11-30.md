# Monday audit, week 23 to 29 November 2026

Written 30 November 2026 from 14:55 Swiss (task n30-4); revised after a fresh review (F:/LedgerTools/gate/new/monday-audit-2026-11-30-review.json, pass with fixes, all ten points taken), from the project's files and this PC's session logs only. Late against the 12:50 line: the weekly stop held every session until 13:00 today. Dollars are a list-price measure, not a bill. The new form (advisor 183, 16 Nov; order of 30 Nov): judgement first, the five tests, at most three changes judged next Monday, his taps with what asked them, then the evidence.

## 1. Judgement

**The week was spent in three days and idle for four and a half.** The account's allowance (shared with his other projects) reached 90% on Wednesday 25 Nov at 18:23 and the weekly stop held every session until Monday 30 Nov 13:00. From Thursday to Sunday the PC did nothing but the morning pictures. The line ran 0 to 90% over about 162 hours; 90% came after about 53, so the spend ran about four and a half days ahead of it.

**The PC session's own steps cost about US$290 at list price** (Mon 76, Tue 123, Wed 91). Last week's US$2,340 is untraced and included Fable and a double week of helpers, so the two do not compare like for like. The allowance reading is the whole account's: his other projects run on the same weekly allowance (his note, advisor 411), so the 90% is not LEDGER's alone. LEDGER's share beyond the PC session (the advisor, its cloud jobs) is not in this PC's logs and stays unmeasured.

**Measuring got cheaper and more solid, then its plan changed under it.** Solid numbers rose from one (22 Nov) to five by Wednesday: the GTA V walk, G5 heat length, Sleeping Dogs sprint and jog, and RDR2 being seen. Fresh reviews caught the chases-on-foot samples as not solid the same afternoon. On Wednesday advisor 395 replaced the one-shot with three stages and narrowed measuring to five deciding rows, so most of the week's plan stopped counting.

**The order delivered little of what it planned.** Two of seven items were done (the recipe rewrite and last week's audit), about 6 of 86 planned hours. The rest was carried into the order of 30 Nov or closed into its items.

**The time log no longer measures the work.** 73% of the session's cost (56% after filling short gaps) fell outside any logged task. Hours per item cannot be read from it.

## 2. The five tests

| Test | Result | Reading |
|---|---|---|
| No fault unnoticed for over an hour | Not measured | No file records when a fault began and when it was seen. The one fault seen: the chases-on-foot samples were found not solid by fresh reviews between about 11 and 75 minutes after each was written (commits 25 Nov 15:05 to 16:53). |
| 95% of the allowance used | Fail (90%) | The weekly stop came at 90% on Wed 18:23; no session ran after it (the keeper's one final run to 93% is a rule of 30 Nov, after this week). The bigger fault is timing: the whole allowance was spent by Wednesday. |
| Hours per piece down | Not measured (lead: down) | About 7.5 h for one solid number the week before. This week four new solid numbers came from a time log holding only 470 minutes in all and missing most steps, so hours per number cannot be traced; the lead is that they fell. |
| 80% of planned hours delivered | Fail (about 7%) | Done: n23-5 (3 h) and n23-6 (3 h) of 86 planned hours. Causes: the weekly stop on Wednesday, and advisor 395 dropping the one-shot the same day. |
| Only his taps | Fail (2 of 4 not his) | Two of his four taps told the session to stop asking (section 4). |

## 3. Last week's three changes, judged

1. **Prove the code measurers and reprice (judged Fri 27 Nov by rows solid or not needed).** Partly done. Repriced on 24 Nov 22:59 (advisor 368): crowd counts became a lead, headlamps and frame times not needed. Five numbers solid by 25 Nov. The automatic GTA V star reader was set aside after two tries. Advisor 395 then narrowed the block to five rows, so it ends under the new order (n30-2, due Wed 2 Dec), not on 27 Nov.
2. **Frame reading on the API credit (judged by credit spent).** Fail. About US$5.47 was spent this week by real token counts (23 to 25 Nov: the cheap-reader trial and the talk benches), plus up to US$4.90 of in-game talk runs logged at their caps. In all about US$8.08 exact (about US$13 with the caps) of US$200 is used. The expiry date, about 11 Dec, is the order's figure, unverified here. The daily token files do not yet show credit left.
3. **Count his asks daily, with what raised each.** Not done as a daily count. This week's four taps are listed below. No file records permission prompts yet.

## 4. His taps, 23 Nov 13:00 to 30 Nov 13:00, with what asked them

| When (Swiss) | Item | Asked by | His answer | His to give? |
|---|---|---|---|---|
| Mon 23 Nov 14:40 | Uninstall three games | Advisor 317 (inZOI and Silent Hill 2 budget table, then room) | Done | Yes: his hands |
| Mon 23 Nov 16:06 | Store copies for measuring | The session, n23-1 | "Use what is installed now, stop asking about this" | No: his 17 and 23 Nov rulings answered it |
| Mon 23 Nov 16:06 | Scripted keys in games | The session, n23-1 | The same words | No: the same rulings |
| Tue 24 Nov 10:39 | Page read-back | Advisor 338 (the copying task's approval) | Done | Yes: an approval in another window |

His adoption tap for the order of 30 Nov (14:09 today) falls in the new week.

## 5. At most three changes, judged Monday 7 December

1. **Keep to the existing pace rule (RULINGS-ENFORCED, 7 and 10 Nov) every hour.** Each hourly row reads the line (tools/pace_line.py): 3 to 6 points ahead, two helpers at most; over 6, no new token-heavy work or helpers. Each row says the reading is the whole account's (advisor 411). Judged by: the weekly stop not reached before Friday 4 Dec 18:00, and the session working on at least six of the seven days. Cost: none beyond the row. Decided by the builder (part of n30-5).
2. **Every working minute in the time log.** Each hourly run opens a task for its item before its first step and stops it at the Stopped line. Judged by: token_audit.py --since 2026-11-30 --until 2026-12-07, its "not in the time log" share under 20% (73% this week). Cost: minutes a run. Decided by the builder.
3. **Spend the API credit before it lapses.** Caption and frame reading for n30-2 and the hidden-details catalogue go on the credit, within each day's ceiling (credit left divided by days left), logged in production/api-spend.jsonl. Judged by: at least US$60 spent from 30 Nov to Mon 7 Dec (the daily ceiling is about US$16, so this needs work most days: n30-2's captions first, the catalogue from Tue 1 Dec), and the daily token file showing credit left; none bought or reloaded. Cost: none beyond the work. Decided by the builder (n30-5).

## 6. Evidence

- **Session cost:** `python tools/token_audit.py --since 2026-11-23 --until 2026-11-30`: 5,163 steps, US$289.74, the history's share 30%; building 40%, research 34%, records 13%, helpers 11%; Opus 5.5 US$275.91. Output kept at F:/LedgerTools/tmp/audit-n30/.
- **Time log:** `python tools/timelog.py week --date 2026-11-23`: 470 minutes in 34 tasks, all Mon to Wed.
- **Week before, for comparison:** about US$2,340 (MONDAY-AUDIT-2026-11-23.md, evidence).
- **Weekly stop:** commit of 25 Nov 18:29, "Weekly stop at 90% (read 18:23)". After it, only the morning-pictures commits (26 to 30 Nov, 04:24).
- **Order ledger:** production/orders/2026-11-23.md, "## Items" (n23-5 and n23-6 done, five carried).
- **Solid numbers:** production/research/lane/measurements/STATUS.md, "Solid count today".
- **His taps:** the page's verdicts with "at" from 2026-11-23T12:00Z to 2026-11-30T12:00Z (four); what asked them from DECISIONS.md 23 and 24 Nov.
- **API credit:** production/api-spend.jsonl, rows 31 to 44 (23 to 25 Nov).
- **Not measured:** the advisor's and cloud jobs' cost per result (not in the PC's logs); when each fault began against when it was seen; permission prompts.
- **No DAILY token file for 26 to 29 Nov:** sessions stopped, so none was due. The last is DAILY-2026-11-25.md.
