# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-11-30 16:52 (the hourly run; the gate said GO, last Stopped 30 Nov 16:08)

**Next due:** the hourly start. Last row 16:59 (12% at 16:55, line 2.2%: over 6, the whole account's); page read 16:55: verdicts after 2026-11-30T13:48 UTC, advisor after 2026-11-30T16:30:00+01:00 (412, 413 acknowledged).
**Uncommitted:** nothing of this session's; the office-print PNGs and the untracked voice files are not this session's, left alone.
**Stopped:** 2026-11-30 16:59 (the allowance over 6 ahead of the line; page read, advisors 412-413 recorded, hourly row written; work commit on wip)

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
- 13:52 run: order of 30 Nov raised; advisors 396-410 acknowledged; KCD2 being seen three clean samples of five (a lead).
- 14:18 run: his adoption tap read (n30-6 kept). n30-1 DONE (RULINGS, canon, CLAUDE.md, RECIPE.md; six enforced lines moved to RULINGS-ENFORCED.md); five ci failures cleared; wip ce16a4118.

- 14:48 run: n30-4 DONE (production/research/token-audit/MONDAY-AUDIT-2026-11-30.md, fresh review pass with fixes, corrected for advisor 411; reports row 14:55). n30-6 DONE (production/research/voice-latency/N30-6-STAGE1-TALK-MODEL-2026-11-30.md). n30-3 stage A: card RX 6700 10 GB, driver 32.0.21045.29003 (17 Nov); kimodo.cpp built from source with Vulkan (P1-P4 pass, production/research/motion-amd/RESULT-STAGE-A-2026-11-30.md). Advisor 411 in RULINGS (no freeze date) and RULINGS-ENFORCED (allowance is the whole account's; cap 1,175). ci 110/110; wip 6280faea4.

## In flight
- Being seen candidates: production/research/lane/measurements/kcd2-being-seen-clip-candidates-2026-11-30.md (15 rows, none watched; best by title XSnIwzwYnnw 38 s vertical, uWHLPbs9a_0, wSOpgl3TSgQ, then MZFFTPF68z8, XLw-KDTKEFk, C4jtPFpZgqE, b8qYOqM0LwA). Shorts open as watch?v=<id> in the pane (the shorts URL hits the consent page). 14:42: an inline 1 s contact sheet of XSnIwzwYnnw broke after eight frames (the pane dropped the 1600x900 viewport and the long await closed the target): use frame_sheet.js's sheet() in batches of 12, viewport set again before each screenshot.
- The nightly page read-back task is switched off (DECISIONS 19 Nov): the session reads back once a day (done 30 Nov 14:33); nothing for his page.
- His FPS page (advisor 410, https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA): reading needs an attended session or the advisor's copy; a look note before stage 1's look work.

## Next, in order
0. Read his page and the advisor channel (filters as above). Check pace first: over 6 ahead means no new token-heavy work or helpers; the reading is the whole account's (advisor 411).
1. n30-3 stage B (advisor 413: the three clips as films on his page, stick figure now, Tom after P5, P6's numbers before and after, faults by eye, what hundreds would take), P5 and P6 of production/research/motion-amd/PASS-LINE-2026-11-30.md: the clips are GLBs on SOMA's 30-joint skeleton in F:/LedgerTools/tool-dev/runs/kimodo-amd-2026-11-30/ (folders p3, p2, p1b; p1 is the failed wording; bones Hips, Spine1, Spine2, Chest, Neck1, Neck2, Head, Jaw ...; Z-up after Blender's glTF import, 1.55 m tall). Retarget onto F:/LedgerTools/bodies/standard-2026-11-16/tom/tom_standard_body.fbx (MetaHuman skeleton) in headless Blender (portable 5.2 under F:/LedgerTools/blender52) by a bone map, export FBX, then a Kiln motion module fix job (F:/LedgerTools/tool-dev/motionsmith/README.md; checks.json; raw bars foot slide 3 cm, floor 2 cm). No ready AMD-friendly retargeter found (motion-amd/KIMODO-CPP-NOTES, question 6). Then the money item on his page (the his-page skill): per tool one line from motion-amd/NVIDIA-ONLY-CLAIMS-NOTES (Altercode and MotionSmith Pro V2 truly need CUDA; MIA MotionForge says Vulkan; HY-Motion too big locally, Lite unverified on AMD; Audio2Face CUDA; UE 5.8 DX12 freeze on 9070 XT still open, -d3d11 the workaround; ROCm 10.2 lists the RX 9070 on Windows), the verdict, and the day-one test (advisor 404 point 5). Run kmd-generate with ggml's DLL folder (build/kimodo/bin/Release) on PATH, else 0xC0000135.
2. n30-2 being seen (due Wed 2 Dec 12:00): from the candidate file, scan each likely-uncut clip whole at 0.5 s (frame_sheet.js scanHare), frame the step before the alarm, time alarm to first spoken challenge; two more clean samples make five; a fresh small-reviewer checks; STATUS.md; then crowd reactions, chases on foot, on foot. API credit (month 12 Nov to 12 Dec, about US$13 used): spend on n30-2's captions (audit change 3: at least US$60 by 7 Dec).
3. Daily: DAILY-2026-11-30 by 19:00 (production/research/token-audit/, the 25 Nov form, credit left shown); morning pictures tomorrow 07:30; hourly rows; each run opens its item in the time log before its first step (audit change 2).
4. n30-5, then the waiting list. If he types "RDR2 drill starting" or "done": tools/drills/rdr2_record.py start or stop. Marvelous stays open. History rewrite HELD for his word.

## Footage tools
All in tools/drills/frame_sheet.js (sheet, SAVED EVIDENCE to F:/LedgerTools/game-inputs/footage/<id>/, RED SCAN for RDR2, HARE BOX SCAN for KCD2), each with its known faults. Stamp every time from Get-Date. Storyboard sprites for colour cues only; leg crops every 0.1 s read cadence.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 25 Nov 17:25-18:22: one PC thief playthrough (ibyJamin Parts 3-5, about 5.6 h) gave one being-seen sample: its time goes to quests, fights and travel. Red or orange runs are mostly fights (enemy marks on the compass) and lamp or fire light; look at each. A 1 s alarm can fall between 4 s steps: use 2 s. Part 3 streamed at about 1 frame a second (Parts 4-5 at 3-5).

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

