# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-07 18:37 (the hourly run; the gate said GO, last Stopped 18:36; a background job of the last session still runs: leave the card alone until it ends)

**Next due:** n07-3 (fists by Thu 10 Dec, guns by Fri 11 Dec), n07-5 (readings from Tue 8 Dec), n07-6 (DAILY by 19:00 each day; 7 Dec's updated 18:21). n07-4 done. Allowance 22% at 18:13, stop at 85%.
**Row due:** hourly; last row 2026-12-07-1820-hourly. Page read 18:27: verdicts nothing after 16:55 UTC; advisor nothing after 18:30+01:00 (431 the last, acked 2026-12-07-1737-431). Open items: none. Space 18:13: C 94 GB, F 25 GB.
**Uncommitted:** this handover only. The office-print PNGs, needs-you/files.json, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-07 18:36 (history check 223k of 250k after n07-3's fist readings; stopped at the piece's end, as the next footage piece would cross it; n07-4 done, n07-3 in progress)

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

## Done (7 Dec, 18:06 to the stop)
- n07-4 DONE: the seven medical papers read through Europe PMC's open service (production/research/unread-sources-2026-12/INDEX-MED.md; six in full; two papers disagree with themselves; 2020 chokes paper and gunshot audibility unreachable); law sources stay named unreachable (INDEX-LAW.md). DECISIONS 18:22.
- n07-3 guns: RDR2 Saint Denis sawn-off unusable (two guns, first person); reload compilation d1qg-j5zYds gone; RDR Online test film Rm_L4CUm_A0 too cut to count, its maker's overlays taken as leads (LeMat 5 shots in 2.4 s; sawn-off 2 in 0.37 s). Revolver rate (G5) now two games, both leads (about 2 shots a second).
- n07-3 fists: F1 on two games, leads: RDR2 punch 0.17-0.25 s (tutorial 1X2k6UdJah4, 24 fps, 40.08-40.33 s), Sleeping Dogs overhead about 0.25 s (zXBdiGVFKtQ 368.0-368.275 s); both at or under FEEL-TARGETS-MELEE's jab band low end (0.25-0.40). Sleeping Dogs clinch-and-knee string recorded. READINGS-FISTS.md.
- tools/page_read_hook.py now counts db_query/db_list reads of the page (it only knew ArtifactData, so warned after every read). Two parallel reads can still race on the stamp file (one read lost): read verdicts and advisor one after the other.
- NOW.md moved to this week's order; DAILY 7 Dec updated 18:21; NOTEBOOK lesson (check one camera, one gun before scanning).

## In flight
- Nothing running; no helpers.

## Next, in order
0. `python tools/timelog.py start n07-3` first. Read his page and the advisor channel (verdicts after 2026-12-07T17:27 UTC; advisor after 18:30+01:00), one after the other; act at once. Hourly row due about 19:20.
1. DAILY 7 Dec: final line if anything changes before midnight (n07-6).
2. n07-3 fists (by Thu): hook and heavy blow to contact (F1), a clean single-blow reel (F3), the red warning in Sleeping Dogs (F5: TgiBiJoaQXo or w1FZfWG0KE0), knock-down and up (F6); games: GTA IV drawn-out fight VkHNeHbOb18 (likely uncut), RDR2 l0RO0PoRZ4w, KCD2 l7B5xog9SwU (first person). Always a coarse 12-frame sheet first; then `big` sheets (8 cells, 400x450, cropped to the fighters) at the content frame rate.
3. n07-3 guns (by Fri): G6 reload and G5 sawn-off on GTA IV TLAD (nLSCCCPvf2A is a 26-min let's-play, shotgun moments not found: try 3MPYHv0gg_Q "Sawed off shotgun reload" first, check it is the base game); draw and aim settle (G1, G2); then rows into tune.json (lane-2026-11 copy) and FEEL-TARGETS-MELEE; one fresh reviewer for both sheets.
4. Audit change 3 (US$20 credit on n07-3 by Fri): no use found yet (captions refuse page reads; frames cannot leave the page without the key in it). Consider a Sonnet reader over written analyses instead, within the day's ceiling.
5. n07-5 (from Tue 8 Dec), n07-6 (DAILY 8 Dec by 19:00; the ACTION item text).
## Footage tools
Page scripts in the built-in browser (tools/drills/frame_sheet.js; sheet, big and fscan are in READINGS-GUNS/FISTS' method lines); re-paste after each navigation, one script at a time, polls under 40 s; the canvas at width 100vw. Frame rates from the player's format list, tested for repeated frames. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 7 Dec 18:15-18:40, sawn-off reload and two-shot gap from RDR2 films: Saint Denis shows two sawn-offs in first person; Rm_L4CUm_A0 is cut every few seconds by the weapon wheel, so a change scan finds cuts not shots; tries on RDR2 sawn-off reading: 2, no third. YouTube captions return empty to a page fetch (needs a token): not a route.
- 7 Dec 17:40-17:58, footage by page scripts: a colour test for muzzle flash failed on a sunlit pier (sky and planks pass it), the change spike works; a contact sheet run while a scan ran fought it for the video (rows 275.7-295 s void); the hidden pane plays nothing, so frame rates come from the player's format list and must be tested for repeated frames (Sleeping Dogs' '60 fps' is 40).
- 30 Nov 21:24-21:40, details ranking on Sonnet 5.5: tries 1-2 (max_tokens 9,000 then 24,000) came back empty, every token spent thinking (US$0.48); tries 3-4 guessed thinking settings ('disabled', 'enabled' with a budget) and were refused by the service at no cost; the right setting was in the tool's comment, missed because the tool was not searched first; a fifth run with it was refused by the permission guard.

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

