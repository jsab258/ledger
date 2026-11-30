# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-11-30 13:52 (the hourly run; the gate said GO, last Stopped 25 Nov 19:08)

**Next due:** the hourly start. Last row 14:03 (allowance 3% about 14:00, line 0.5%); page read 14:20: verdicts after 2026-11-30T12:35 UTC (none since), advisor after 2026-11-30T14:00:00+01:00 (none since); last ack 410 at 14:22.
**Uncommitted:** nothing of this session's after its commit; the office-print PNGs and the untracked voice files are not this session's, left alone.
**Stopped:** 2026-11-30 14:16 (history check OVER; being seen set aside at three of five; committed on wip, NOT pushed: ci failed=5, see In flight)

(At each item's end `python tools/history_check.py`: OVER means rewrite this file, set Stopped, stop.)

**The goal:** his order of 23 November (production/orders/2026-11-23.md) until he adopts the order of 30 November (production/orders/2026-11-30.md, saved 14:00 from the advisor's order row; page item adopt-order-2026-11-30 open, with the keep-or-drop line on live talk's note). On his tap: set this line to the new order, then its section 1 first (n30-1: records of advisors 395-408 into RULINGS, CLAUDE.md and canon; NOTEBOOK-ADD and RECIPE from lane-2026-11), then n30-2 to n30-6. Line 0 to 90% from Mon 30 Nov 13:00 to Mon 7 Dec 07:00; `python tools/pace_line.py`.

## Standing ways of working (carry across every rewrite)
- **The night (advisor 42 and 44, 9 Nov):** round the clock; during the night's build and walk only work touching Unreal and heavy local jobs pause; never stop for the night. Space checked before the night build by 23:30.
- The hourly start round the clock, nothing touching Unreal 01:15 to 04:30, stopping before 01:40.
- A short row to 'reports' at least once an hour while working, leading 'v1: N of 6', ending 'Allowance: N% at HH:MM (this week the newest reading, no pace clause: advisor 366); my spend US$Y since HH:MM' and the model (get_usage Weekly all models; `python tools/pace_line.py <percent>`; `python tools/token_measures.py --spend HH:MM`). "at" is +01:00. Each row: helper count and rate, F:'s free room and the next 12 h's need, what fills each helper place.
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
- 13:52 run: weekly-stop item closed on his Done tap (12:34 UTC); production/weekly-stop.json deleted; the order of 30 Nov saved and raised on his page (republished v196); advisors 396-409 and the order row acknowledged (their records wait for his adoption tap, as 408 says); advisor 410 (his look ruling, 13:53) recorded in RULINGS and DECISIONS the same day, the lapsed stop-at-90% line removed (4,896 words); hourly row 14:03.
- KCD2 being seen from short clips: six clips read at 0.5 s; fresh review NOT SOLID; restated: alarm to first challenge three clean samples within about 1 s (pmWPl64nqhg x2, ibyJamin), a lead, two more owed; guard at hand 3.5 and 8.5 s, a lead (kcd2-being-seen-short-clips-2026-11-30.md and its review; STATUS.md; NOTEBOOK).

## In flight
- Nothing running. ci-checks ended failed=5 (order-ledger, progress-page, page-answers-fresh, research-rules, branch-check: nine branches over a week neither archived nor held, oneshot-* among them), so nothing was pushed. Read each failure's line first; most look like week-turn staleness (progress page and page read-back not refreshed since 25 Nov; the order ledger waiting on the new order's adoption). Fix them, then push wip.
- His FPS page (advisor 410, https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA): reading it needs a person's approval in a scheduled run; read it in an attended session or ask the advisor for its code; a look note to the research library before stage 1's look work.

## Next, in order
0. Read his page and the advisor channel (filters as above). If he tapped adopt: goal line, n30-1 first.
1. Clear the five ci failures and push wip (gate the push on failed=none).
2. Daily items owed: progress page (progress.json only), page read-back (page_answers.py --index), DAILY by 19:00; Monday's audit (n30-4) is in the new order.
3. Being seen (n30-2): two more uncut KCD2 incidents with the red and the first line both framed at 0.5 s, the step before the alarm framed too. Searches tried: caught stealing, caught lockpicking, caught pickpocketing, guard caught me (mostly guides). Next: wlYAJNV8GMg (DragonsDream, 12:18 compilation, only stretches uncut by eye), wryQXck-_KM (Quite_Gamer, 22:36), tv1sKUNzw3g (Die Bliksem EP79, 58:20, scan at 2 s). Then crowd reactions from the same clips. Adverts: click the player's Skip (find "Skip"), often twice.
4. Chases on foot: Sleeping Dogs edges at 1 s for samples 1-4 and the loss rule; then GTA V by a shape method. On foot: step length, a second game's walk.
5. n30-3 graphics card and motion check (advisor 404 v11) once the order is adopted. If he types "RDR2 drill starting" or "done": tools/drills/rdr2_record.py start or stop. Marvelous stays open. History rewrite HELD for his word.

## Footage tools
All in tools/drills/frame_sheet.js (sheet, SAVED EVIDENCE to F:/LedgerTools/game-inputs/footage/<id>/, RED SCAN for RDR2, HARE BOX SCAN for KCD2), each with its known faults. Stamp every time from Get-Date. Storyboard sprites for colour cues only; leg crops every 0.1 s read cadence.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 25 Nov 17:25-18:22: one PC thief playthrough (ibyJamin Parts 3-5, about 5.6 h) gave one being-seen sample: its time goes to quests, fights and travel. Red or orange runs are mostly fights (enemy marks on the compass) and lamp or fire light; look at each. A 1 s alarm can fall between 4 s steps: use 2 s. Part 3 streamed at about 1 frame a second (Parts 4-5 at 3-5).
- 25 Nov 11:33: GamesMediaLA uploads carry advert pods every two or three seeks (five in 12 min); set aside for Santosx07's. 10:57: the motion scan stalls when the player drops its source hidden; fixed with the player's own seek and play calls.

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

