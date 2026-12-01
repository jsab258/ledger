# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-01 14:07 (the hourly run; the gate said GO, last Stopped 13:53)

**Next due:** the hourly start. Row 2026-12-01-1338-hourly (76% at 13:35, stop at 85%); next row due by 14:40. Page read 13:34: verdicts after 2026-11-30T21:08 UTC none; Page read 14:10: verdicts none new; advisor 423 (gunfight pass, his yes 13:56) recorded as the order's waiting-list item 13 and in DECISIONS 14:12, ack 2026-12-01-1412-423 at 14:12+01:00; open items none. Space 13:37: C 73.2 GB, F 22.1 GB. Morning pictures for 1 Dec are in.
**Uncommitted:** nothing of this session's (advisor 423's record committed with this handover). The office-print PNGs, needs-you/files.json, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-01 14:14 (run 14:07: advisor 423 recorded to the waiting list; verdicts none new; nothing on the order can move before Wed 2 Dec and no fallback work over 75%, so stopped with history UNDER; next row due by 14:40)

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

## Done (30 Nov to 1 Dec)
- 30 Nov: order adopted 14:09; n30-1, n30-3, n30-4, n30-6 DONE; n30-5 job 2 DONE (ranking US$0.11, thirteen new details in CATALOGUE's next tier); n30-2's deciding rows written at the finish line (advisor 417; step length about 0.78 m). Details in DECISIONS 18:58 to 22:23.
- 1 Dec 07:09-07:15: advisor 418 acted on: his four picks of 30 Nov into RULINGS, canon's Danby a friend, enforcer keys repointed (DECISIONS 07:12).
- 1 Dec 12:23-12:33: advisor 420: his pass-mark pick (strict under 5% on fresh blind questions, lenient beside) and verb book into RULINGS (cap held: 21 Nov story-bar line, stopped drape methods, parts tree's enforcer words dropped); his overnight picks, 10b's points, Frank Stathers kept (replaces 408/416(3)) in DECISIONS; stage 1's one-shot after the Mon 7 Dec 13:00 reset in NOW; enforcer notes added. 419(2) closed by the advisor.
- 1 Dec 13:32-13:42: n30-5 DAILY for 1 Dec (production/research/token-audit/DAILY-2026-12-01.md), the order's waiting list item 12 (cheaper waiting runs), row 13:38; pushed 19d6b4bfd.
- 1 Dec 11:40-11:55: advisor 419: stop raised to 85% (RULINGS, RULINGS-ENFORCED, pace_line, fresh_gate; self-tests pass); FPS page read refused again (error passed on, 419 says stop there); research re-reads written, ten notes and two indexes in production/research/lane-rereads-2026-12-01/ (fetch digests only; SI 1985/1800, Code C 1985 and pre-1991 texts still unreached); NOW.md lists every open item. Ack 2026-12-01-1150-419.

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

