# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-11-30 18:12 (the hourly run; the gate said GO, last Stopped 30 Nov 18:06)

**Next due:** the hourly start. Last row 18:41 (24% at 18:41, line 3.2%: +20.8; 25% at about 18:45, +21.7: close to +25, above which no new token-heavy work, and footage reading is token-heavy); page read about 18:45: verdicts after 2026-11-30T17:00 UTC (none), advisor after 2026-11-30T17:45:00+01:00 (none).
**Uncommitted:** nothing of this session's (all in the work commit); the office-print PNGs and the untracked voice and approval files are not this session's, left alone.
**Stopped:** 2026-11-30 18:49 (end of a piece: being seen and chase length solid, crowd first reads, backup online-only held; history past its point with the next run due; work commit on wip)

(At each item's end `python tools/history_check.py`: OVER means rewrite this file, set Stopped, stop.)

**The goal:** his order of 30 November (production/orders/2026-11-30.md), adopted by his tap at 14:09 (n30-6 kept, as recommended); section 1 first (n30-1), then n30-2 to n30-6, then its waiting list. Line 0 to 90% from Mon 30 Nov 13:00 to Mon 7 Dec 07:00; `python tools/pace_line.py`.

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
- Earlier runs: order of 30 Nov adopted 14:09 (n30-6 kept); n30-1, n30-3, n30-4, n30-6 DONE (evidence in the order's ledger); advisors 411 and 414 in RULINGS-ENFORCED (line +25, stop at 88%); motion card item on his page.

## Done this run (18:12-18:50)
- n30-5: DAILY-2026-11-30 written before 19:00 (four missed days 26-29 Nov named). Backup online-only HELD, no third try (DECISIONS 18:58; production/research/disk/DROPBOX-DEHYDRATE-ROUTES-2026-11-30.md): CfSetPinState UNPINNED is the flag Dropbox undid twice; the other routes are his hands or a Windows setting; C: 81.5 GB free; his 17 Nov withdrawal stands. The gate's 88% stop was done by advisor 414's tool change. Left in n30-5: the API credit (US$12.98 of about US$200 used; at least US$60 by 7 Dec; ceiling about US$14 a day).
- n30-2 being seen: KCD2 SOLID WITH NOTES (kcd2-being-seen-samples-4-5-2026-11-30.md; review F:/LedgerTools/gate/new/kcd2-being-seen-samples-4-5-review.json): alarm to the first spoken challenge about 1 s, seven uncut incidents. Chases on foot: Sleeping Dogs length SOLID WITH NOTES (86-90, 66, 14, 66, 72 s, median 66, all endings scripted; review sleeping-dogs-chase-edges-review.json). STATUS.md rows updated. frame_sheet.js has vsheet and quad (paste after each navigation).
- Crowd reactions: first reads (crowd-reactions-first-reads-2026-11-30.md): one RDR2 lead (saloon gunshot, the room empty in about 7-10 s); three clips set aside. Candidates: crowd-reaction-clip-candidates-2026-11-30.md (titles only).

## In flight
- Nothing running. His page's card-motion-2026-11-30 item still open for his pick.
- The nightly page read-back task is off (DECISIONS 19 Nov); read back once a day (done 30 Nov 14:33).
- His FPS page (advisor 410, https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA): a look note before stage 1's look work.

## Next, in order
0. Read his page and the advisor channel (filters as above). Pace: up to the line plus 25 full work; above it no new token-heavy work; stop at 88% before Mon 07:00. If he picked on card-motion-2026-11-30: close it, DECISIONS, publish, items state done.
1. n30-2 (due Wed 2 Dec 12:00), the remaining leads on two games:
   a. Crowd reactions (spread and settle): YL0yNKx9Mpo (KCD2 harassment, commentary: find an uncut shove and what follows), then nI8fUSg7LJY, s7V-8J_ruho, bqGQ9kJpBBI (the settle after killings), and RDR2 EVqoYv4U2IA (90 min, scan). Wanted: one small deed in a busy place with the camera staying after it. A lead on two games is the bar.
   b. On foot: a second game's walk (KCD2 cadence from behind, 0.1 s leg sheets) and step length. sLU3UQlw62o at 600-1,260 s is horse riding and menus: look later in the longplay (towns).
   c. Then the measure's tick in the design queue (DESIGN-QUEUE.md on lane-2026-11).
2. n30-5: the API credit. api_batch.py takes text batches (frames reach disk only through the session, no downloads), so plan its use on the details catalogue from Tue 1 Dec.
3. Daily: morning pictures 07:30; DAILY-2026-12-01 by 19:00; hourly rows; time log per item.
4. Waiting list as before (motion module FBX on Tom, crouch clip).

## Footage tools
All in tools/drills/frame_sheet.js (sheet, SAVED EVIDENCE to F:/LedgerTools/game-inputs/footage/<id>/, RED SCAN for RDR2, HARE BOX SCAN for KCD2), each with its known faults. Stamp every time from Get-Date. Storyboard sprites for colour cues only; leg crops every 0.1 s read cadence.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 30 Nov 18:15-18:50: title-picked KCD2 shorts mostly fail as being-seen samples (XSnIwzwYnnw cut and mid-act; uWHLPbs9a_0 dialogue; wSOpgl3TSgQ a face camera over the hare). Compilations of short failures with the interface kept work (b8qYOqM0LwA gave four). Screenshot coordinates are half the 1600x900 canvas's: crop from the canvas, not the screenshot. Spree and manhunt clips (2tWFt39W_KE, A3pDP1DHpbE after 50 s) give no settle.
- 30 Nov 18:55: the backup's online-only: no third method found (research above); held.
- 30 Nov 17:50: Tom after the motion module's clean-up as a film, two tries (the action put straight on Tom; then moved by rest offsets in world rotations): both lean him backwards, because the module's FBX carries its own rest pose. Not tried a third time. Also: Blender's FBX import resets the scene to the file's frame rate (25), so set 30 again after each import before exporting.
- 25 Nov 17:25-18:22: one PC thief playthrough (ibyJamin Parts 3-5, about 5.6 h) gave one being-seen sample: its time goes to quests, fights and travel. Red or orange runs are mostly fights (enemy marks on the compass) and lamp or fire light; look at each. A 1 s alarm can fall between 4 s steps: use 2 s. Part 3 streamed at about 1 frame a second (Parts 4-5 at 3-5).

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

