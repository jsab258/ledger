# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-08 03:52 (hourly run; gate GO, last Stopped 03:39)

**Next due:** n07-5 (route done; allowance readings from Tue 8 Dec: night and morning, build-only; pc_media status hourly), n07-6 (DAILY 8 Dec by 19:00; his page item hourly-task-text-2026-12-07 open), n07-3 (fists by Thu 10 Dec, guns by Fri 11 Dec: rows written and reviewed; optional readings done or tried). allowance 33% at 00:23, stop at 85%.
**Row due:** hourly; last row 2026-12-08-0426-hourly (at 04:26). Page read 04:24: verdicts nothing after 22:40 UTC; advisor nothing after 434 (acked 21:36). Open items: hourly-task-text-2026-12-07 (live task still */15 at 04:00, not yet applied). Space 23:38: C 93 GB, F 24 GB.
**Uncommitted:** none of this session's (readings, DECISIONS 03:38, NOW, time log committed with this stop). The office-print PNGs, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-08 04:25 (morning reading 2 taken after the pictures: 35%, 22% Fable; n07-5's 8 Dec readings done; hourly row 04:26; nothing else actionable before the day: no PC brief, his tap pending, DAILY due by 19:00; history UNDER)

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

## Done (7 Dec, 22:04 to 22:12)
- n07-3 F7 second game tried twice, neither readable, both recorded in READINGS-FISTS (RDR2 W8Nmt_qaJxc Saint Denis brawl: view jumps, player not told apart; GTA IV 4dwnLhKfe04: edited, passers-by fight the attackers). F7 stays two leads on Sleeping Dogs. Row 22:11; space check done.
- Stopped early with nothing actionable left: no PC brief, his tap pending, DAILY due tomorrow; the next hourly run resumes.

## Done (7 Dec, 21:30 to 22:03; all pushed, checks 110/110, last on wip after 05d4487b0)
- **Advisor 434** done: his 7 Dec build-order line in RULINGS word for word after the story line; room by moving the '17, 23 Nov: other games are studied from outside' line word for word to RULINGS-ENFORCED (cap 1,390, set by the session); enforcer monday-audit; acked 21:36; DECISIONS 21:33.
- n07-3: charged heavy blow, Sleeping Dogs tutorial UvXYFveO6cY (30 fps): glow to contact 0.77-0.80 s, release to contact 0.10-0.15 s; one game, heavy_lands_s stays a design value (ROWS-FISTS note). GTA V JRpfOfqLDNw single-blow reel: camera cuts, none readable (recorded).
- n07-6: production/handover/HOURLY-TASK.md = live task text + the 85% line, description naming minutes 1/16/31/46 (13:01 Mondays); the 2-minute start and lighter waiting already hold (held firing, prompt hook); DECISIONS 21:52; his page item hourly-task-text-2026-12-07 (ACTION) published and in "items".
- Row 21:46; NOTEBOOK 21:42.

## In flight

- Nothing running; no helpers. Browser tab on GTA V JRpfOfqLDNw with a sheet canvas over it.
- No brief on pc-inbox yet (pc_media.py status at 21:31). When one lands, `python tools/pc_media.py run`.
- His page item hourly-task-text-2026-12-07: when he taps Done, check the live task (list_scheduled_tasks: cron 1,16,31,46 and the 85% line in its SKILL.md), then close it (needs_you_page.py --close) and set "items" done.

## Next, in order

- Done 04:25: morning reading 2 (35%, 22% Fable, after the pictures ended 04:24:41); all four 8 Dec build-only readings taken, 0 points over build and pictures. Morning pictures filmed and pushed by their job at 04:24.
0. `python tools/timelog.py start n07-6`; read verdicts after 2026-12-08T03:24 UTC and advisor after 21:36+01:00 (slug 1VZHkCBAHdw8HBdNHrByL8).
1. Hourly row due about 05:26.
2. n07-5: pc_media status each hour (none at 03:55); readings for 8 Dec done; repeat both pairs nightly. Radio instrumental waits for the advisor's music tool; the two radio voices need the writing lane's lines.
3. n07-6: DAILY 8 Dec by 19:00; act on his tap on the hourly-task item.
4. n07-3: nothing owed; a second game's single-blow reel or F7 group count only if a clean clip turns up (tried: RDR2 field fight, GTA V JRpfOfqLDNw, RDR2 W8Nmt_qaJxc, GTA IV 4dwnLhKfe04).
5. Then the order's waiting list.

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

