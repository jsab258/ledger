# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-07 16:38 (the hourly run; the gate said GO, last Stopped 15:27 on 1 Dec)

**Next due:** his tap on adopt-order-2026-12-07 (then the goal line names the order of 7 Dec and n07-1 starts); meanwhile the 30 Nov order's leftovers (n30-2's finish line, n30-5's DAILY) within the 85% stop (15% at 16:40).
**Row due:** hourly. Row 2026-12-07-1705-hourly (at 16:50; 15% at 16:40). Page read 16:40: verdicts after 2026-12-01T13:10 UTC none; advisors 427-429 and the order row acted on, ack 2026-12-07-1700-427-429 at 16:48+01:00; open items: adopt-order-2026-12-07. Space 16:45: C 89 GB, F 23 GB.
**Uncommitted:** nothing of this session's (advisor 426's records committed with this handover). The office-print PNGs, needs-you/files.json, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-01 15:27 (run 15:22: advisor 426 recorded: design closed at the second sealed 40, Gemini's story reading for Monday's story round; allowance 90%, past the 85% stop, so no other work until the 7 Dec 13:00 reset)

(At each item's end `python tools/history_check.py`: OVER means rewrite this file, set Stopped, stop.)

**The goal:** his order of 30 November (production/orders/2026-11-30.md), ended Mon 7 Dec 13:00; the order of 7 December (production/orders/2026-12-07.md) is raised for his tap (item adopt-order-2026-12-07). Until then: the 30 Nov order's leftovers and its waiting list. On his tap this line names the 7 Dec order.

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

## Done (30 Nov to 1 Dec)
- 30 Nov: n30-1, n30-3, n30-4, n30-6 and n30-5 job 2 DONE; n30-2's rows written (DECISIONS 18:58 to 22:23).
- 1 Dec: advisors 418 (DECISIONS 07:12) and 420 (DECISIONS 12:30; stage 1's one-shot after the Mon 7 Dec 13:00 reset, in NOW) acted on.
- 1 Dec 13:32-13:42: n30-5 DAILY for 1 Dec (production/research/token-audit/DAILY-2026-12-01.md), the order's waiting list item 12 (cheaper waiting runs), row 13:38; pushed 19d6b4bfd.
- 1 Dec 14:22-14:26: advisors 424 and 425: the schedule change was refused in a scheduled run (needs a person), so the hourly pace is held by the quiet-spell Next due line; keep writing a dated "quiet" Next due line at every stop while nothing is due sooner. Gun range lab (on stage 1's code) and the unread-source list are waiting items 14 and 15.
- 1 Dec 11:40-11:55: advisor 419: stop raised to 85% (RULINGS, RULINGS-ENFORCED, pace_line, fresh_gate; self-tests pass); FPS page read refused again (error passed on, 419 says stop there); research re-reads written, ten notes and two indexes in production/research/lane-rereads-2026-12-01/ (fetch digests only; SI 1985/1800, Code C 1985 and pre-1991 texts still unreached); NOW.md lists every open item. Ack 2026-12-01-1150-419.

- 1 Dec 15:22-15:32: advisor 426: design closed (his pick '2'), RULINGS line replaced; Gemini story reading recorded; allowance 90%, the 85% stop reached.

## In flight
- Nothing running of this session's; no helpers; no background jobs.

## Next, in order
0. Advisor 421's FPS code read: tried 13:00-13:30 by the run of 12:52, refused every minute ('needs a person's approval, and nobody has opened this scheduled run'); row 2026-12-01-1330-fps-code, ack 2026-12-01-1330-421 at 13:30+01:00. The advisor tells him. Try again only if the advisor writes a new time or he opens a run himself; then the code note as 421 lists (full HTML of https://claude.ai/artifact/BGY1SztrAYcJQHSsnHHGmp and https://claude.ai/artifact/2UXyB49DrVHFfhTMdNDFTA to F:/LedgerTools, production/research/saltline-look/SALTLINE-CODE-NOTE-2026-12-01.md).
0b. Read his page and the advisor channel (filters as above; verdicts read to 2026-11-30T21:08 UTC); act on anything new at once. Past 70%: say so in the row; at 85% all work stops until Mon 13:00.
1. Night: nothing touching Unreal 01:15 to 04:30. Morning pictures by 07:30 (the three views, beside yesterday's).
2. n30-5: DAILY-2026-12-01 DONE 13:37 (day so far; gate-only runs US$22.69 vs working US$12.64, waiting-list item 12). DAILY-2026-12-02 by 19:00 tomorrow (same tools; tools/handover_cost.py for the start's cost). Credit job 3 only when the story pass asks; job 4 from Thu 3 Dec (claim check and talk bench on stage 1's build). Job 1 stays held (no texts). Spare allowance: keep it for Wed/Thu items; no fallback work while over 75%.
3. n30-2: on Wed 2 Dec by 12:00 mark the ledger line done-short or carried, as the order's ledger allows, from the state line already written; no fourth search method.
4. The waiting list stays for the next order (DECISIONS 22:20) unless spare allowance before the 7 Dec reset funds it (RULINGS 21 Nov) or the advisor writes 'now'.

## Footage tools
All in tools/drills/frame_sheet.js (paste after each navigation; the pane is about 800 px wide, so draw the canvas at width 100vw). YouTube's results page renders only after a screenshot brings the pane forward; javascript alone sees it empty. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 30 Nov 21:24-21:40, details ranking on Sonnet 5.5: tries 1-2 (max_tokens 9,000 then 24,000) came back empty, every token spent thinking (US$0.48); tries 3-4 guessed thinking settings ('disabled', 'enabled' with a budget) and were refused by the service at no cost; the right setting was in the tool's comment, missed because the tool was not searched first; a fifth run with it was refused by the permission guard.
- 30 Nov 21:00-21:12, written pointers (two readers): no timestamped crowd clip (Reddit unreachable to the fetch tool; articles show stills); no method-shown walk speed, no side-on walk, heights only community estimates.
- 30 Nov 20:40, RDR2 cadence by 1/30 s leg sheet (49tod2eEQBA 900 s): the walker drifts out of the fixed crop in half a second and the legs merge from behind at 720p; the leg sheet's known fault, not a new method; no more frame reading here without a tracked crop or a larger source.

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

