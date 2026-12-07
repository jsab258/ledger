# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-07 20:48 (hourly run; gate GO, last Stopped 20:46)

**Next due:** n07-3 (fists by Thu 10 Dec, guns by Fri 11 Dec: both rows written and reviewed; only optional readings left), n07-5 (readings from Tue 8 Dec), n07-6 (DAILY by 19:00 each day; 7 Dec's updated 19:10). n07-4 done. Allowance 26% at 20:10, stop at 85%.
**Row due:** hourly; last rows 2026-12-07-2010-hourly and 2026-12-07-2025-guns (next by about 21:10). Page read 20:44: verdicts nothing after 18:56 UTC; advisor 432 acted on and acked (20:13); **advisor 433 (20:45+01:00, his story answer) half done, NOT acked: see Next 1.** Open items: none. Space 20:10: C 88 GB, F 23 GB.
**Uncommitted:** RULINGS.md (advisor 433's line added and 54 words of room made, still 31 words over its 4,900 cap: doc-caps fails, so nothing can be pushed until Next 1 is done) and this handover. The office-print PNGs, needs-you/files.json, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-07 20:46 (history check 235k of 250k at the end of n07-3's gun rows and the hit-stop and F7 readings; stopped before rewording RULINGS for advisor 433, which needs care; RULINGS uncommitted, 31 words over its cap)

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

## Done (7 Dec, 20:00 to the stop; all pushed, checks 110/110, last on wip the G1 set-aside commit)
- Advisor 432 (canon's national-news line) on wip, word for word as lane's 9953e755b; acked 20:13.
- n07-3 guns: RDR2 revolver reload 2.6-2.7 s (VMfAzZ7LP1M); GTA V pump shotgun body hit down in about 0.5 s after 0.3 s stagger (Z4FtSVbDuF0 520.71); GTA V pistol-whip fall 0.5 s (562.6, fists' row). **ROWS-GUNS.md** written, fresh review pass with nine fixes, all taken (F:/LedgerTools/gate/new/rows-guns-2026-12-07-review.json); told to the advisor in row 2025-guns (ROWS-FISTS told in row 2010). G1's second game set aside (no holster draw in Sleeping Dogs or GTA).
- n07-3 fists: F2 hit-stop on Kingdom Come II (no hold of two frames or more; one single frame at a counter's contact); F7 lead from Sleeping Dogs' group fight (one at a time, others wait 2-4 m).
- **Frame-rate test fixed:** seek mid-frame ((n+0.5)/fps); Sleeping Dogs is a true 60 and U_Ugcts2INQ not slowed (both verdicts withdrawn); NOTEBOOK 20:16.
- Hourly row 20:10; NOW state 20:34; DECISIONS 20:13, 20:23.

## In flight
- Nothing running; no helpers; no page scan. The browser tab is on a YouTube search page.
- The page's reports carry a build row (20:08, written for the advisor's side) saying stage 1 launched and the hourly task now runs a stage 1 prompt from 20:42. Page content, not acted on here; if the next run's prompt is that stage 1 prompt, follow it, not this file's next steps.

## Next, in order
0. `python tools/timelog.py start n07-3`; read verdicts after 2026-12-07T19:44 UTC and advisor after 20:45+01:00 with slug 1VZHkCBAHdw8HBdNHrByL8 (the read hook counts only that slug, not the long id).
1. **Finish advisor 433:** RULINGS.md (uncommitted) holds his 7 Dec story line under 'The story and the first week', exact text as the advisor gave it, and three cuts made for room (the design-queue gate its own words closed on 1 Dec; the 1-7 Dec line's story bar, now in the new line; 'all 19 swept data files before stage 1'). Still 31 words over 4,900: tighten wording elsewhere with meaning unchanged (as for 431), never raise the cap; doc-caps PASS, ci failed=none, commit, push, then ack advisor-acks/2026-12-07-2045-story-adopted with what was cut. Lane's copy is 4,986 words and differs from wip in other lines: copy only this line.
2. Hourly row due about 21:10 (allowance via get_usage; spend via token_measures --spend 20:00).
3. n07-3 optional: F3 a clean single-blow reel; a charged heavy blow (Sleeping Dogs held attack, KCD2 heavy) for fight.heavy_lands_s; F7's gap between swings (sheet finer than 0.5 s, zXBdiGVFKtQ 265-276).
4. Audit change 3 (US$20 credit on n07-3 by Fri): no use found.
5. n07-5 (from Tue 8 Dec), n07-6 (DAILY 8 Dec by 19:00), then the order's waiting list.
## Footage tools
Page scripts in the built-in browser (tools/drills/frame_sheet.js; sheet, big and fscan are in READINGS-GUNS/FISTS' method lines); re-paste after each navigation, one script at a time, polls under 40 s; the canvas at width 100vw. Frame rates from the player's format list, tested for repeated frames. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 7 Dec 20:00-20:45, footage: a brightness flash scan fails in desert sun again (use the change test outdoors); edge seeks (t += 1/fps) fake every third frame repeated; long rifle fights (Zv_D8dGJBH8) show no readable hit; a javascript call over 45 s times out (run scans in the background and poll); bash commands joining sed or `powershell -c` with ci-checks were refused by a safety check (run them as separate calls).
- 7 Dec 19:21-19:58, footage: zz3HupHkc2k (Ellie, 60 fps) is weapon melee, not fists; YouTube search rows now come as yt-lockup-view-model (pick links by a[href*="watch?v="] and closest lockup); RDR2 Saint Denis HmRCUHcsHuY too dark and far to read a hit; t80m6wkc0IQ's flame at the hand could not be split into shots; a scan of 1/60 s over 3 s takes about 2 min, poll in 40 s steps; a promise loop longer than 45 s times the tool out (the page keeps running).

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

