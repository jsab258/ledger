# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-07 17:17 (the hourly run; the gate said GO, last Stopped 17:07; a background job of the last session still ran)

**Next due:** n07-2 (the weekly audit of 30 Nov to 6 Dec, on his page today), then n07-3 (gun feel, the API credit's lapse date checked first), n07-4's rest, n07-5, n07-6 (DAILY by 19:00 each day). Allowance 15% at 16:40, stop at 85%.
**Row due:** hourly; last row 2026-12-07-1705-hourly (at 16:50). Page read 17:00: verdict adopt-order-2026-12-07 'yes-drop' at 16:02 UTC (17:02) acted on; advisor nothing after 16:20+01:00; ack 2026-12-07-1700-427-429 (at 16:48). Open items: none. Space 16:45: C 89 GB, F 23 GB.
**Uncommitted:** nothing of this session's (committed with this handover). The office-print PNGs, needs-you/files.json, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-07 17:07 (history check OVER after n07-1; order of 7 Dec adopted 17:02 and n07-1 done; n07-4's law reading written, its medical and gun reader stopped before writing)

(At each item's end `python tools/history_check.py`: OVER means rewrite this file, set Stopped, stop.)

**The goal:** his order of 7 December (production/orders/2026-12-07.md), adopted by his tap at 17:02 (yes, Dropbox backup dropped); n07-1 first, then n07-2 to n07-6, then its waiting list. Full pace; all work stops at 85% until Mon 14 Dec 13:00; `python tools/pace_line.py`.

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

## Done (7 Dec, 16:38 to 17:07)
- The weekly order task's order of 7 Dec saved word for word with its ledger (archive/2026-12-07.md carries n30-2, n30-5 and the old carried items and studies); adoption item raised, his tap 17:02 'yes-drop': adopted, the Dropbox online-only backup dropped (DECISIONS 17:04).
- Advisors 427-429 recorded: RULINGS.md and canon.md taken whole from lane-2026-11 (release by end of 2027; Frank's past; eleven tags dropped); five enforcer entries repointed; HOURLY-TASK.md stop 85% (DECISIONS 16:48).
- n07-1 DONE (DECISIONS 17:06): the 1-7 Dec line in RULINGS (4,898 words); the computer-use line moved word for word to RULINGS-ENFORCED (cap 1,290 in doc-caps.py); n30-2 closed on its finish line.
- Page read-back caught up (INDEX 328 answers); progress.json published 16:48 (the page now shows the advisor's tracker.json, said in the ack); DAILY-2026-12-07 written (gate-only runs 1, US$0.43).

## In flight
- Nothing running: the medical and gun reader (n07-4) was stopped at 17:07 before writing any file; its last words: try the Europe PMC render URL and PMC itself.

## Next, in order
0. Read his page and the advisor channel (verdicts after 2026-12-07T16:03 UTC; advisor after 16:20+01:00, the last ack 2026-12-07-1700-427-429); act at once.
1. n07-2: the weekly audit of 30 Nov to 6 Dec in the new form (judgement first; last audit's three changes judged; LEDGER's share from session figures; his taps; at most three changes), on his page today. Tools: token_audit.py, the DAILY files (only 30 Nov, 1 Dec and 7 Dec exist: 2-6 Dec were the stop).
2. n07-3: gun feel from footage; check the API credit's lapse date first (about US$186 left, about 11-12 Dec); code scans and the cheap reader on the credit; fresh reviewer; by Fri 11 Dec.
3. n07-4: law sources done as far as reachable (production/research/unread-sources-2026-12/INDEX-LAW.md: four of five refused with 403, CPS 1994 in part). Rerun the medical and gun reader (group B full texts via Europe PMC, the 2020 chokes study, gun audibility primary sources, Lessons Learnt beyond 400,000 characters); then one line per source in SOURCES-READ terms; never bypass captchas or paywalls.
4. n07-5 (stage 1's PC side; readings from Tue 8 Dec) and n07-6 (DAILY by 19:00; the ACTION item text ready to paste, Dropbox no longer in it).
5. Queue items 11 and 13b are the lane's DESIGN-QUEUE.md: the advisor ticks them (11 stays unticked).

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

