# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-11-30 20:22 (the hourly run; the gate said GO, last Stopped 30 Nov 19:37)

**Next due:** the hourly start. Row 20:30 (30% at 20:22, no line ceiling since advisor 415). Page read about 20:36 (last before the stop): verdicts after 2026-11-30T19:20 UTC none; advisor after 2026-11-30T20:27:30+01:00 none (last ack 2026-11-30-2027-eff).
**Uncommitted:** the time log lines only; the office-print PNGs and the untracked voice and approval files are not this session's, left alone.
**Stopped:** 2026-11-30 20:42 (history near its point after the pace ruling, the card item and an n30-2 round; pieces finished and committed; next steps below)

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
- Earlier runs: order of 30 Nov adopted 14:09; n30-1, n30-3, n30-4, n30-6 DONE (evidence in the order's ledger). n30-5: DAILY-2026-11-30 written; backup online-only HELD after research (DECISIONS 18:58); API credit plan (production/research/bulk-api/CREDIT-PLAN-2026-11-30.md). n30-2: KCD2 being seen SOLID WITH NOTES; Sleeping Dogs chase length SOLID WITH NOTES; crowd reactions one RDR2 lead (saloon gunshot, room empty in about 7-10 s).
- This run (20:22-20:42): advisor 415 (his 19:42 ruling) enforced: no line ceiling, no slowing, all LEDGER work stops at 80% until the Monday 13:00 reset; pace_line.py and fresh_gate.py changed (self-tests 44 and 91 pass), RULINGS-ENFORCED and HOURLY-TASK rewritten, DECISIONS 20:26; committed eada7f7aa. His card pick (no card) closed: page republished (now empty), items doc done. Advisor 415 and the efficiency review acknowledged; faster hand-overs (start within 2 min of a stop, Monday 13:01 start) on the order's waiting list as item 11, a schedule change only he can make.
- n30-2 on foot: fresh small review (rdr2-cadence-review-2026-11-30.md): RDR2 LEAD about 1.85 steps a second, not solid. With GTA V solid that meets "leads on two games"; step length still open.
- n30-2 crowd reactions: six more clips set aside (nRW7RziC3rI, cMTRezMjasc, IW5Jn711VKo, 3cVgma09Z68, YH8wGvoP4-w; b8qYOqM0LwA re-checked); still one lead (RDR2). Notes in crowd-reactions-first-reads-2026-11-30.md and STATUS.md; NOTEBOOK 20:42.
- Rows on his page 20:30.

## In flight
- Nothing running; no helpers. His page has no open items.
- His FPS page (advisor 410, https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA): a look note before stage 1's look work.

## Next, in order
0. Read his page and the advisor channel (filters as above). Pace (advisor 415): full pace, no line ceiling; past 70% say so in the row; at 80% all work stops until Mon 13:00 (the gate holds starts itself once pace_line.py has written a reading of 80 or more).
1. n30-2 (due Wed 2 Dec 12:00): crowd reactions' second game (KCD2 or GTA V). Title search failed three rounds; the different method next: YouTube's long-video filter (over 20 min, sp=EgIYAg%253D%253D) with "no commentary" for a busy KCD2 town (Kuttenberg market) or GTA V downtown in which the player commits one small deed; coarse sheet for a crowd, fine around the deed; spread (who looks or gathers, how far) and settle (back to routine). Then RDR2 EVqoYv4U2IA (90 min) for settle. Then the measure's tick in the design queue (production/lane/DESIGN-QUEUE.md on origin/lane-2026-11, item 11 is ours).
2. n30-2 on foot, if time: step length (ground covered against steps) for GTA V or RDR2.
3. n30-5: the API credit by CREDIT-PLAN-2026-11-30.md: job 1 Tue 1 Dec, job 2 Tue to Thu.
4. Daily: morning pictures 07:30; DAILY-2026-12-01 by 19:00 (add a fresh start's read tokens and cache rewrites beside idle_gaps, as the efficiency review asks); hourly rows; time log per item.

## Footage tools
All in tools/drills/frame_sheet.js (paste after each navigation; the pane is about 800 px wide, so draw the canvas at width 100vw). YouTube's results page renders only after a screenshot brings the pane forward; javascript alone sees it empty. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 30 Nov 20:40, RDR2 cadence by 1/30 s leg sheet (49tod2eEQBA 900 s): the walker drifts out of the fixed crop in half a second and the legs merge from behind at 720p; the leg sheet's known fault, not a new method; no more frame reading here without a tracked crop or a larger source.
- 30 Nov 20:30-20:40, crowd clips by title (shorts, montages, NPC brawls in traffic, armed shoves): cut per victim, edited, dark or no crowd. Three rounds; next is the long-video method above.
- 30 Nov 19:10-19:24, RDR2 cadence: leg sheets by eye contradict each other; the ankle-spread signal breaks on dark backgrounds; city footstep audio scatters; quiet country audio worked.
- 30 Nov 18:15-18:50: title-picked KCD2 shorts mostly fail as being-seen samples; compilations of short failures with the interface kept work. Spree and manhunt clips give no settle.
- 30 Nov 17:50: Tom after the motion module's clean-up, two tries, both lean him backwards (the module's FBX carries its own rest pose). Blender's FBX import resets the frame rate to 25: set 30 again before exporting.

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

