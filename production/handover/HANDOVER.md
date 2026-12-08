# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-08 09:38 (hourly run; gate GO, last Stopped 09:22)

**Next due:** PC STOPPED by advisor 437 (his words 8 Dec 09:1x: the PC runs only while stage 1 has work for it). Every item of the running order waits (records, sources, efficiency, audits, nightly builds and morning pictures included) until stage 1 sends new work: the radio, the music (his item music-tool-signup-2026-12-08), Ron's and Darren's voices (acted-reference answer owed by the advisor), or the advisor's word on Sheila's 3 held lines. A run that finds new work on pc-inbox or the advisor channel does it, then stops again. Allowance readings come from him at his morning and evening summaries while the PC is off.
**Row due:** none while the PC is stopped (advisor 437); a reading row (45%, Fable 36%) written 09:39. Page read 09:38: verdicts nothing after 07:43 UTC; advisor 438 acted on, acked 09:41 (READINGS-TASK.md written: the reading-only task's text, Haiku 5.5, every 2 h at minute 7, from an empty folder ledger-readings). Open items: music-tool-signup-2026-12-08, switch-to-readings-task-2026-12-08 (added 09:39, replacing hourly-task-off, closed; when Done, check the saved task matches READINGS-TASK.md, then --close).
**Uncommitted:** nothing of this session's after the 09:41 commit (READINGS-TASK.md, items.json and page, DECISIONS, this handover). The office-print PNGs, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-08 09:40 (advisor 438 done: reading-only task text written, page item switched, acked; PC stays stopped)

(At each item's end `python tools/history_check.py`: OVER means rewrite this file, set Stopped, stop.)

**The goal:** his order of 7 December (production/orders/2026-12-07.md), adopted by his tap at 17:02 (yes, Dropbox backup dropped); n07-1 first, then n07-2 to n07-6, then its waiting list. Full pace; all work stops at 85% until Mon 14 Dec 13:00; `python tools/pace_line.py`.

## Standing ways of working (carry across every rewrite)
- **The night (advisor 42 and 44, 9 Nov):** round the clock; during the night's build and walk only work touching Unreal and heavy local jobs pause; never stop for the night. Space checked before the night build by 23:30.
- The hourly start round the clock, nothing touching Unreal 01:15 to 04:30, stopping before 01:40.
- A short row to 'reports' at least once an hour while working, leading 'v1: N of 6' (4 of 6 at 20:30), ending 'Allowance: N% at HH:MM; Fable: M% at HH:MM (advisor 436, 8 Dec: both meters from get_usage; his Fable line 95%); my spend US$Y since HH:MM' and the model (get_usage Weekly all models; `python tools/pace_line.py <percent>`; `python tools/token_measures.py --spend HH:MM`). "at" is +01:00. Each row: helper count and rate, F:'s free room and the next 12 h's need, what fills each helper place.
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

## Done (8 Dec, 08:07 to 08:44; pushed a3cf0dcf5)
- Advisor 435 (first PC brief, 343 lines): pc_media.py fixed to the brief's README (speaker ids, whole paths, files/held manifest, mono, ends trimmed, 24/16 kHz under 500,000 bytes, Darren's pocket-voices recast passed); route line pushed bb507b3e3; Sheila 48 of 56 pushed dfb1d6e78; acks 08:10, 08:40. DECISIONS 08:10, NOTEBOOK 08:15.
- Advisor 436: Fable meter in every row; acked 08:46.
- His page: music-tool-signup-2026-12-08 (ACTION, sign-in) published and in "items"; NEEDS YOU sent.
- DAILY-2026-12-08.md begun (starts and handovers 63% of the day's dollars to 08:20). Row 08:12.

## In flight

- 8 Dec 09:09-09:17 (advisor 437): Sheila's 8 held lines re-voiced: Pocket is deterministic (identical lengths, try 1); try 2, a capped pitch-kept slow-down in pc_media.py shape() (at most 10%), passed 5 (pushed ebb310f14); held: s1.l04.sheila_dunn.04 (needs 20%), s1.the_count.sheila_dunn.03 and s1.stf.blow_downed.sheila_dunn.01 (just over 10%). Two tries used on these three; the advisor decides (wider cap, rewritten words, or leave them subtitle-only).

- Nothing running; no helpers; worktree pc-results removed by the tool. Sheila's brief subset was in the scratchpad (rebuild from origin/pc-inbox: speaker == sheila_dunn).
- Advisor asked (08:10): how 5.6.2's acted reference applies to Pocket (no feeling per line in the brief). When answered, make the references and run `python tools/pc_media.py run --brief <ron+darren subset>`; done lines are skipped.
- His items: hourly-task-text (when Done: check the live task's cron 1,16,31,46 and the 85% line, then --close); music-tool-signup (when Done: download Stable Audio Open 1.0 with the PC's Hugging Face token, install stable-audio-tools on F:, one test piece on the card through ComfyUI first, else the processor, time it; licence line per MUSIC-TOOL-2026-12-08.md on lane-2026-11).

## Next, in order

0. `python tools/timelog.py start n07-5`; read verdicts after 2026-12-08T07:43 UTC and advisor after 08:45+01:00 (slug 1VZHkCBAHdw8HBdNHrByL8).
1. Hourly row due about 09:12 with both meters.
2. n07-5: act on the advisor's answer (acted reference; the 8 short lines); his sign-ups; readings again tonight (both pairs).
3. n07-6: DAILY update and close by 19:00.
4. n07-3: nothing owed (F7 only if a clean clip turns up).
5. Then the order's waiting list (next order's, per CLAUDE.md).

## Footage tools
Page scripts in the built-in browser (tools/drills/frame_sheet.js; sheet, big and fscan are in READINGS-GUNS/FISTS' method lines); re-paste after each navigation, one script at a time, polls under 40 s; the canvas at width 100vw. Frame rates from the player's format list, tested for repeated frames. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 7 Dec 22:05-22:10: brawl clips with several men (RDR2 Saint Denis, GTA IV passers-by) cannot give F7: the camera jumps and the player cannot be told apart; want a fixed third-person view behind the player.
- 7 Dec 21:30-22:00: a whole-frame sheet cannot read tutorial prompt text (crop one frame wide); GTA V's fight clip cuts views every 0.2-0.6 s, no reel; a DECISIONS time typed ahead of the clock (21:58 for 21:52, corrected).
- 7 Dec 20:00-20:45, footage: a brightness flash scan fails in desert sun again (use the change test outdoors); edge seeks (t += 1/fps) fake every third frame repeated; long rifle fights (Zv_D8dGJBH8) show no readable hit; a javascript call over 45 s times out (run scans in the background and poll); bash commands joining sed or `powershell -c` with ci-checks were refused by a safety check (run them as separate calls).
- 7 Dec 20:48-21:24: Sleeping Dogs club fights give strings and throws, no lone blow; RDR2 l0RO0PoRZ4w figures too small; Perth needs a pkg_resources stand-in (in watermark_wav.py); the size guard refused audio outside its places; a changed ruling opening broke its enforcer match; times typed without Get-Date (two notebook headings, corrected).

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

