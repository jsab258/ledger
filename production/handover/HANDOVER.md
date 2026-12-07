# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-07 18:06 (the hourly run; the gate said GO, last Stopped 18:02; a background job of the last session still runs: leave the card alone until it ends)

**Next due:** n07-3 (gun and, since advisor 430, fist feel from footage; fists by Thu 10 Dec, guns by Fri 11 Dec), then n07-4's rest (displaced first if the week runs short, advisor 430), n07-5, n07-6 (DAILY by 19:00 each day; 7 Dec's written and updated 17:52). Allowance 19% at 17:24, stop at 85%.
**Row due:** hourly; last row 2026-12-07-1725-hourly (plus 2026-12-07-1726-audit). Page read 17:55: verdicts nothing after 16:03 UTC; advisor nothing after 18:30+01:00 (431 the last, acked 2026-12-07-1737-431). Open items: none. Space 17:24: C 95 GB, F 25 GB.
**Uncommitted:** nothing of this session's (committed with this handover). The office-print PNGs, needs-you/files.json, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-07 18:02 (history check 242k of 250k after n07-3's RDR2 piece; stopped at the piece's end, as the next sheet would cross it; n07-2 done, advisors 430 and 431 acted on, n07-3 in progress)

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

## Done (7 Dec, 17:17 to the stop)
- Advisor 430 (his pick: fist fights added to n07-3 this week, by Thu 10 Dec; displaces n07-4 if short) recorded in the order's ledger and DECISIONS; acked. No verdict row for that pick exists in verdicts; taken from the advisor message (said in the ack).
- n07-2 DONE: production/research/token-audit/MONDAY-AUDIT-2026-12-07.md (fresh review passed with fixes, all taken); summary row on his page (2026-12-07-1726-audit). Its three changes for 14 Dec: cheaper steps at full pace (stop not before Thu 10 Dec 18:00), timelog start as each run's first step, at least US$20 of credit on n07-3 by Fri 11 Dec.
- Advisor 431 (story bar judged in play, aspects at least 7.0, paper rounds stop) written into RULINGS' 1-7 Dec line (4,899 of 4,900); acked.
- n07-3 begun: QUESTIONS.md; two readers' notes (no published gun or fist timings anywhere; clip lists unverified); READINGS-GUNS.md (GTA V heavy revolver: about 2 shots a second, muzzle back in under 0.1 s, leads); READINGS-FISTS.md (Sleeping Dogs club clip is 40 fps content; no whole-screen hit-stop of 50 ms or more; about 0.95 s from first contact to recovery under a string of blows). NOTEBOOK lesson; DAILY updated.

## In flight
- Nothing running; no helpers. RDR2 sawn-off scan finished (60-120 s, ten candidates in READINGS-GUNS.md, none checked by eye).

## Next, in order
0. `python tools/timelog.py start n07-3` before the first read (audit change 2). Read his page and the advisor channel (verdicts after 2026-12-07T16:55 UTC; advisor after 18:30+01:00); act at once.
1. n07-3 guns: RDR2 sawn-off (HmRCUHcsHuY, 30 fps): ten flash candidates found, 66.300 confirmed, 63.233 a camera cut; eye-check 76.1 to 85.9 s for the two-shot gap and reload; then draw and aim settle (G1, G2) from a clip showing the holster; second game for the revolver (RDR2 or Sleeping Dogs). Clip lists: GUNS-SOURCES-2026-12-07.md.
2. n07-3 fists: a box scan or eye count of single blows (F1 jab/hook/heavy to contact, F3 light and heavy reel) in Sleeping Dogs (zXBdiGVFKtQ, 40 fps content), then KCD2 and RDR2 from FISTS-SOURCES-2026-12-07.md; F5 by Sleeping Dogs' red warning. Then rows into tune.json (lane-2026-11 copy of the fight and gun rows, first values marked) and FEEL-TARGETS-MELEE; a fresh reviewer.
3. Spend credit where it helps (audit change 3): the readers' clip triage or caption reads on api_batch.py, within the day's ceiling (about US$46).
4. n07-4's rest (medical and gun reader rerun, Europe PMC), n07-5 (readings from Tue 8 Dec), n07-6 (DAILY 8 Dec by 19:00).

## Footage tools
All in tools/drills/frame_sheet.js, plus the seek-and-diff scans written 7 Dec (READINGS-GUNS.md's method; re-paste after each navigation, one script at a time) (paste after each navigation; the pane is about 800 px wide, so draw the canvas at width 100vw). YouTube's results page renders only after a screenshot brings the pane forward; javascript alone sees it empty. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 7 Dec 17:40-17:58, footage by page scripts: a colour test for muzzle flash failed on a sunlit pier (sky and planks pass it), the change spike works; a contact sheet run while a scan ran fought it for the video (rows 275.7-295 s void); the hidden pane plays nothing, so frame rates come from the player's format list and must be tested for repeated frames (Sleeping Dogs' '60 fps' is 40).
- 30 Nov 21:24-21:40, details ranking on Sonnet 5.5: tries 1-2 (max_tokens 9,000 then 24,000) came back empty, every token spent thinking (US$0.48); tries 3-4 guessed thinking settings ('disabled', 'enabled' with a budget) and were refused by the service at no cost; the right setting was in the tool's comment, missed because the tool was not searched first; a fifth run with it was refused by the permission guard.
- 30 Nov 20:40, RDR2 cadence by 1/30 s leg sheet (49tod2eEQBA 900 s): the walker drifts out of the fixed crop in half a second and the legs merge from behind at 720p; the leg sheet's known fault, not a new method; no more frame reading here without a tracked crop or a larger source.

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

