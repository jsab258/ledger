# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-07 21:30 (hourly run; gate GO, last Stopped 21:28)

**Next due:** n07-5 (route done; allowance readings from Tue 8 Dec: night and morning, build-only), n07-6 (DAILY 8 Dec by 19:00), n07-3 (fists by Thu 10 Dec, guns by Fri 11 Dec: rows written and reviewed; only a charged heavy blow left, optional). Allowance 27% at 20:59, stop at 85%.
**Row due:** hourly; last rows 2026-12-07-2100-hourly and 2026-12-07-2126-pc-route (next by about 22:00). Page read 21:16: verdicts nothing after 19:44 UTC; advisor nothing after 433 (acked 21:00). Open items: none. Space 20:59: C 94 GB, F 24.6 GB.
**Uncommitted:** this handover only. The office-print PNGs, needs-you/files.json, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-07 21:28 (history check 217k of 250k at the end of n07-5's route; the next item would cross it)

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

## Done (7 Dec, 20:48 to the stop; all pushed, checks 110/110, last on wip 34d3d4e3a)
- **Advisor 433** done: his 7 Dec story line in RULINGS word for word; room made with meaning unchanged (three cuts, Kiln's 20 and 30 Nov waits merged, fifteen wordings shortened; a ruling's opening must not change, the commit guard matches enforcers by it); enforcer monday-audit added; acked 21:00; DECISIONS 20:51.
- n07-3 fists: F7 hand-off timed (Sleeping Dogs 273.9-274.95: about 1.0 s, the player closing, the waiting man passive); F3 single-blow reel, Kingdom Come II l7B5xog9SwU 1,196.96-1,197.5: about 0.45-0.55 s to guard (one game, no row); RDR2 field fight gave no lone blow. ROWS-FISTS updated.
- **n07-5 route:** tools/pc_media.py (brief from pc-inbox, Pocket voices, Perth watermark via tools/voice-live/watermark_wav.py, checks, pushes files and build/pc/MANIFEST.json to pc-results); git-size-guard gains media/pc/ (500 KB). Test: tests/pc-media/BRIEF-TEST.json, one Ron line 3.15 s, mark 1.0, hash equal after the round trip (RESULT-TEST.json); the test branch deleted. DECISIONS 21:24.
- Rows 21:00 and 21:26; NOTEBOOK lessons 21:01, 21:07, 21:24.

## In flight
- Nothing running; no helpers. The browser tab is on RDR2 clip l0RO0PoRZ4w with a sheet canvas over it.
- No brief on pc-inbox yet: `python tools/pc_media.py status` says so; when the advisor pushes one, `python tools/pc_media.py run` makes and pushes every owed voice line (one Pocket job a line, about 10 s each).
- The page's build row (20:08) says the hourly task may run a stage 1 prompt from 20:42; if the next run's prompt is that, follow it, not this file.

## Next, in order
0. `python tools/timelog.py start n07-5`; read verdicts after 2026-12-07T20:16 UTC and advisor after 20:45+01:00 with slug 1VZHkCBAHdw8HBdNHrByL8.
1. Hourly row due about 22:00 (get_usage; token_measures --spend 21:00).
2. n07-5: `python tools/pc_media.py status` each hour; run it when a brief lands. Night and morning build-only allowance readings from Tue 8 Dec (method in the order's 4.13 text). The radio instrumental waits for the music tool the advisor names; the two radio voices for his casting yes need the writing-lane's lines: a page item only when they exist.
3. n07-6: DAILY 8 Dec by 19:00; the ACTION item text (Monday 13:01 start, start within 2 minutes of a hand-over stop, lighter waiting prompt, the 85% line in the task).
4. n07-3 optional: a charged heavy blow (Sleeping Dogs held attack, KCD2 heavy) for fight.heavy_lands_s; a second game's single-blow reel (first-person KCD2-style footage works best; GTA V JRpfOfqLDNw not yet tried for it).
5. Then the order's waiting list.
## Footage tools
Page scripts in the built-in browser (tools/drills/frame_sheet.js; sheet, big and fscan are in READINGS-GUNS/FISTS' method lines); re-paste after each navigation, one script at a time, polls under 40 s; the canvas at width 100vw. Frame rates from the player's format list, tested for repeated frames. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 7 Dec 20:00-20:45, footage: a brightness flash scan fails in desert sun again (use the change test outdoors); edge seeks (t += 1/fps) fake every third frame repeated; long rifle fights (Zv_D8dGJBH8) show no readable hit; a javascript call over 45 s times out (run scans in the background and poll); bash commands joining sed or `powershell -c` with ci-checks were refused by a safety check (run them as separate calls).
- 7 Dec 20:48-21:24: Sleeping Dogs club fights give strings and throws, no lone blow; RDR2 l0RO0PoRZ4w figures too small; Perth needs a pkg_resources stand-in (in watermark_wav.py); the size guard refused audio outside its places; a changed ruling opening broke its enforcer match; times typed without Get-Date (two notebook headings, corrected).

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

