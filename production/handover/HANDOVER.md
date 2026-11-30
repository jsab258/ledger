# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-11-30 22:18 (the hourly run; the gate said GO, last Stopped 30 Nov 22:16)

**Next due:** the hourly start. Row 22:09 (32% at 22:07). Page read 22:08: verdicts after 2026-11-30T19:50 UTC none; advisor after 2026-11-30T20:54:00+01:00 none (last ack 2026-11-30-2058-416). Space for the night build checked 22:12: GO (C 80 GB, F 23 GB).
**Uncommitted:** none of this session's; the office-print PNGs, needs-you/files.json and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-11-30 22:30 (advisor 417 done; the builder's items rest until their dated steps, as at 22:16; next steps below)

(At each item's end `python tools/history_check.py`: OVER means rewrite this file, set Stopped, stop.)

**The goal:** his order of 30 November (production/orders/2026-11-30.md), adopted by his tap at 14:09 (n30-6 kept, as recommended); section 1 first (n30-1), then n30-2 to n30-6, then its waiting list. Line 0 to 90% from Mon 30 Nov 13:00 to Mon 7 Dec 07:00; `python tools/pace_line.py`.

## Standing ways of working (carry across every rewrite)
- **The night (advisor 42 and 44, 9 Nov):** round the clock; during the night's build and walk only work touching Unreal and heavy local jobs pause; never stop for the night. Space checked before the night build by 23:30.
- The hourly start round the clock, nothing touching Unreal 01:15 to 04:30, stopping before 01:40.
- A short row to 'reports' at least once an hour while working, leading 'v1: N of 6' (4 of 6 at 20:30), ending 'Allowance: N% at HH:MM (this week the newest reading, no pace clause: advisor 366); my spend US$Y since HH:MM' and the model (get_usage Weekly all models; `python tools/pace_line.py <percent>`; `python tools/token_measures.py --spend HH:MM`). "at" is +01:00. Each row: helper count and rate, F:'s free room and the next 12 h's need, what fills each helper place.
- Never end a turn while work remains (the stop hook enforces it); the Stopped line is the last thing written.
- **The lean start's page reads, filtered (advisor 97):** advisor-acks ordered by "at" desc, limit 1, then advisor where "at" after it (Swiss +01:00); verdicts where "at" after the last read, in UTC; open items by filter on items.json state "open". Never list collections whole.
- Publishing to his page: read the live page first, diff, then publish index.html with items.json.
- **His hands only when nothing else can (advisors 203, 204, 221):** an ACTION item needs only_you and a one-line tried; since 18 Nov 12:20 an open DECISION item needs "kind", one of CLAUDE.md's categories (money, sign-in, hands, licence-off-list, canon, story, scope, frame-look, person-look, taste, identity); needs_you_page.py refuses both otherwise. His own tools are not licences; deleting what nothing uses, guarded by a check, is not his decision.
- **Every standing ruling names its enforcer (advisor 205)** in production/rulings-enforcers.json the same day.
- **Kiln (RULINGS 13, 14, 18 Nov):** serves LEDGER; every module names the game item it unblocks; 'special cases: none' in each report; held-back jobs at every milestone; M7 count in every round report (0). Share: `python tools/token_measures.py --kiln-share`.
- **Fable (advisors 248, 250):** reset pressed 19 Nov; Fable at max for Kiln's hardest pieces, prototype, simulation, any Kiln fault failing two Opus tries (given problem, tries, numbers, no conclusion); his last reset untouched, never called for. final-reviewer and research-synthesis at effort high until 23 Nov 13:00, then medium.
- **Held-back jobs never reach a fixer:** never name them in any brief, report, row or file a fixer reads.
- **The heavy lock** F:/LedgerTools/tool-dev/runs/kiln-heavy.lockdir (mkdir as the lock, owner file inside, released at once) for every cargo/gate/drape run. A Kiln gate whose seconds matter runs alone.
- **Before writing Stopped: end every background job of your own, and check for runs your stopped helpers leave behind:** stopping a helper does NOT stop its bash scripts; at 12:20 four trees (legtorso sweeps, donkey, blouse) were still running and holding the lock. List processes matching kiln-lanes|sweep.py|regression_gate|heavy*.sh and taskkill /T each top bash; then clear the lock.
- **Lane rules:** F:/LedgerTools/tool-dev/LANE-RULES.md; every Kiln brief points to it.
- **Tries (RULINGS 7 Nov) over CLAUDE.md:** after two failed tries one genuinely different researched method; up to four while each closes the gap by a third with no new fault; none asks him. Helpers quote CLAUDE.md's 'third try needs his yes': correct them.
- **Page read-back, daily (19 Nov):** query verdicts with "at" after the last read-back, out_dir production/approvals/answers/1VZHkCBAHdw8HBdNHrByL8, then `python tools/page_answers.py --index` (ci fails after 2 days).
- **Storage and backup (advisors 196-198, 203):** writes and deletes only through retention.py and the storage map; nothing of his.
- **Measuring block in every row (advisors 292, 295):** read from measurements/STATUS.md (per aspect and game: planned, logged, state, open question); weekly points per measured hour, expected finish (estimate marked). Mafia is never a reference.
- **Progress page (advisor 275):** each refresh reads the live page and publishes only progress.json and changed files; never an old index.html, never plan.json. Helpers only as project types: settings_check flags catch-all helpers (target under 2%).

## Done today (30 Nov)
- Earlier runs: order of 30 Nov adopted 14:09; n30-1, n30-3, n30-4, n30-6 DONE. n30-5: DAILY-2026-11-30, backup online-only HELD (DECISIONS 18:58), API credit plan. n30-2: being seen solid with notes; chases two games; cadence a lead; crowd reactions a failed capability (DECISIONS 21:12); step length unread.
- This run (22:07-22:16): n30-5 job 2 DONE: the ranking ran in one Sonnet call with thinking off (US$0.11); a fresh small reviewer passed it with fixes (11 overstated game counts, ranking-review-2026-11-30.md); thirteen new details added to CATALOGUE.md's next tier, the twenty unchanged (DECISIONS 22:16). tools/api_batch.py now records the service's HTTP code and message. n30-2's final state written into the order's ledger line (kept open to Wed 2 Dec 12:00). Commit ed3b9babe pushed with failed=none.

- Run 22:18: advisor 417 acted on: (2) the economy pass recorded in DECISIONS 22:19 as his to overturn; (1) the deciding rows' finish-line section written into the measuring status (being seen solid; chases and walk pace leads on two games; crowd reactions a one-game lead, a failed capability; step length a first value of about 0.78 m (0.72-0.82) from Murtagh 2021, Schantz 2022 and Lordall 2024, review fixes applied, notes step-length-sources-2026-11-30.md, fresh small review step-length-review-2026-11-30.md). Ack on the page 22:20.

## In flight
- Nothing running; no helpers; no background jobs. Hourly row next due by 23:09.
- His FPS page (advisor 410, https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA): a look note before stage 1's look work. 22:20: reading it from an hourly run was refused ("needs a person's approval"); read it in a session he has opened, not from a scheduled run.

## Next, in order
0. Read his page and the advisor channel (filters as above; last ack 2026-11-30-2220-417 at 22:10+01:00, verdicts read to 2026-11-30T21:08 UTC); act on anything new at once. Pace (advisor 415): full pace; past 70% say so in the row; at 80% all work stops until Mon 13:00.
1. Night: nothing touching Unreal 01:15 to 04:30. Morning pictures by 07:30 (the three views, beside yesterday's).
2. n30-5: DAILY-2026-12-01 by 19:00 (a fresh start's read tokens and cache rewrites beside idle_gaps). Credit job 3 only when the story pass asks; job 4 from Thu 3 Dec (claim check and talk bench on stage 1's build). Job 1 stays held (no texts).
3. n30-2: on Wed 2 Dec by 12:00 mark the ledger line done-short or carried, as the order's ledger allows, from the state line already written; no fourth search method.
4. The waiting list stays for the next order (DECISIONS 22:20) unless spare allowance before the 7 Dec reset funds it (RULINGS 21 Nov) or the advisor writes 'now'.

## Footage tools
All in tools/drills/frame_sheet.js (paste after each navigation; the pane is about 800 px wide, so draw the canvas at width 100vw). YouTube's results page renders only after a screenshot brings the pane forward; javascript alone sees it empty. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 30 Nov 21:24-21:40, details ranking on Sonnet 5.5: tries 1-2 (max_tokens 9,000 then 24,000) came back empty, every token spent thinking (US$0.48); tries 3-4 guessed thinking settings ('disabled', 'enabled' with a budget) and were refused by the service at no cost; the right setting was in the tool's comment, missed because the tool was not searched first; a fifth run with it was refused by the permission guard.
- 30 Nov 21:00-21:12, written pointers (two readers): no timestamped crowd clip (Reddit unreachable to the fetch tool; articles show stills); no method-shown walk speed, no side-on walk, heights only community estimates.
- 30 Nov 20:53-21:00, long-video method for crowd reactions: long 'no commentary' videos are deed-free walks or mission playthroughs; coarse sheets cannot find a deed's minute; the one crime video was edited.
- 30 Nov 21:22, the reader's web fetch returns summaries, never verbatim text; curl plus a standard-library parser gave all 22 lists verbatim.
- 30 Nov 20:40, RDR2 cadence by 1/30 s leg sheet (49tod2eEQBA 900 s): the walker drifts out of the fixed crop in half a second and the legs merge from behind at 720p; the leg sheet's known fault, not a new method; no more frame reading here without a tracked crop or a larger source.
- 30 Nov 20:30-20:40, crowd clips by title (shorts, montages, NPC brawls in traffic, armed shoves): cut per victim, edited, dark or no crowd. Three rounds; next is the long-video method above.

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

