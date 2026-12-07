# Handover: where the production session stands

The one file a fresh session starts from. Rewritten at each stop; cap 1,800 words. Holds what is in flight, what failed, the next steps and the tries used.

**Started:** 2026-12-07 20:00 (hourly run; gate GO, last Stopped 19:58)

**Next due:** n07-3 (fists by Thu 10 Dec, guns by Fri 11 Dec), n07-5 (readings from Tue 8 Dec), n07-6 (DAILY by 19:00 each day; 7 Dec's updated 19:10). n07-4 done. Allowance 25% at 19:23, stop at 85%.
**Row due:** hourly; last row 2026-12-07-1935-hourly (next by about 20:35). Page read 19:56: verdicts nothing after 17:50 UTC; advisor nothing after 18:30+01:00 (431 the last, acked). Open items: none. Space 19:35: C 94 GB, F 25 GB.
**Uncommitted:** this handover only (no notes-only commit; it goes in with the next work commit). The office-print PNGs, needs-you/files.json, TRIED-ARCHIVE and the untracked voice, approval and shop-room files are not this session's, left alone.
**Stopped:** 2026-12-07 19:58 (history check 239k of 250k after n07-3's fight rows and three gun readings; stopped at the piece's end; n07-3 in progress)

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

## Done (7 Dec, 19:21 to the stop; all pushed, checks 110/110, last 37b7912b2)
- n07-3 fists: The Last of Us Part II (uQChl6MqJ2g, Abby, 30 fps) blow 0.24-0.27 s draw-back to contact, reel 0.85-0.9 s; Kingdom Come II (TJeDZyIeB30, 60 fps) green counter cue 0.70 s to the frame twice, nine runs 0.6-0.8 s, wind-up readable about the last 0.3-0.35 s (lead).
- **production/research/feel-footage-2026-12/ROWS-FISTS.md:** proposed fight rows for tune.json (jab 0.22, band 0.16-0.27; heavy kept as a design value; new reel 0.9, warning 0.55, wind-up 0.3 lead, blow-to-ground 0.6 lead, down-to-standing 1.5 lead). Fresh review (research-synthesis) pass with fixes, all taken (F:/LedgerTools/gate/new/rows-fists-2026-12-07-review.json). tune.json is on lane-2026-11: the advisor applies them; not yet told on the page.
- n07-3 guns (READINGS-GUNS.md): G1 RDR2 quick draw 0.13-0.16 s aim press to hip shot (t80m6wkc0IQ); G8 GTA IV sawn-off close body hits, ground in 0.35-0.5 s, stays down (FOFZ-n1Uj6Q 86.6, 88.8); G6 GTA V revolver reloads about 2.25 s (RfuEJzT2JhE, heavy and double-action). Each one game: leads.
- Hourly row 19:35; NOW state 19:52; NOTEBOOK lesson 19:52.

## In flight
- Nothing running; no helpers; no page scan running. The browser tab is on RfuEJzT2JhE.

## Next, in order
0. `python tools/timelog.py start n07-3` first. Read his page and the advisor channel (verdicts after 2026-12-07T18:56 UTC; advisor after 18:30+01:00); act at once. Hourly row due about 20:35.
1. Tell the advisor on the page (its channel's usual way) that ROWS-FISTS.md is ready for tune.json on lane, with the review file; the fist part of n07-3 is then done but for F2 hit-stop and F7 (not reachable so far).
2. n07-3 guns (by Fri): second games for draw (G1), reload (G6 revolver: RDR2, e.g. the short VMfAzZ7LP1M or C0dFF-QJzWo 'GTA 6 vs RDR2 revolver reload', check for slowed replay) and hit reactions (G8: GTA V or Sleeping Dogs; RDR2 Saint Denis is too dark); G7 empty click (GTA V and RDR2 reload by themselves: say so if footage shows it); then ROWS-GUNS.md beside ROWS-FISTS.md for gun.draw_s, gun.rate_of_fire_per_s, gun.reload_s, gun.empty_click_cue_s (owed rows in tune.json group gun) and one fresh reviewer.
3. Optional fists: F3 a clean single-blow reel; a charged heavy blow (Sleeping Dogs held attack, KCD2 heavy) for fight.heavy_lands_s.
4. Audit change 3 (US$20 credit on n07-3 by Fri): no use found yet.
5. n07-5 (from Tue 8 Dec), n07-6 (DAILY 8 Dec by 19:00).
## Footage tools
Page scripts in the built-in browser (tools/drills/frame_sheet.js; sheet, big and fscan are in READINGS-GUNS/FISTS' method lines); re-paste after each navigation, one script at a time, polls under 40 s; the canvas at width 100vw. Frame rates from the player's format list, tested for repeated frames. Stamp every time from Get-Date.

## Tried and failed, and why (newest; older in TRIED-ARCHIVE.md)
- 7 Dec 19:21-19:58, footage: zz3HupHkc2k (Ellie, 60 fps) is weapon melee, not fists; YouTube search rows now come as yt-lockup-view-model (pick links by a[href*="watch?v="] and closest lockup); RDR2 Saint Denis HmRCUHcsHuY too dark and far to read a hit; t80m6wkc0IQ's flame at the hand could not be split into shots; a scan of 1/60 s over 3 s takes about 2 min, poll in 40 s steps; a promise loop longer than 45 s times the tool out (the page keeps running).
- 7 Dec 18:40-19:15, footage: KCD2 l7B5xog9SwU (95 min, no chapters) gave no fight on two 12-frame sweeps; GTA IV VkHNeHbOb18 a dark 480p chase; 3MPYHv0gg_Q is a brick animation, not the game; U_Ugcts2INQ's reload is likely a slowed replay (repeated frames), so its 2.1 s is void; a 1/30 s scan over 100 s of 60 fps video takes about 10 minutes (stop it by reloading the page; save rows first).
- 7 Dec 18:15-18:40, sawn-off reload and two-shot gap from RDR2 films: Saint Denis shows two sawn-offs in first person; Rm_L4CUm_A0 is cut every few seconds by the weapon wheel, so a change scan finds cuts not shots; tries on RDR2 sawn-off reading: 2, no third. YouTube captions return empty to a page fetch (needs a token): not a route.
- 7 Dec 17:40-17:58, page scripts: a muzzle-flash colour test fails in sunlight (the change spike works); never run a sheet while a scan runs; the hidden pane plays nothing, so test frame rates for repeated frames (Sleeping Dogs' '60 fps' is 40).
- 30 Nov 21:24-21:40, details ranking on Sonnet 5.5: four tries failed (all tokens spent thinking, then guessed settings refused); the right setting was in the tool's comment: search the tool first.

## Kept as they are
- Waiting list for the next order: production/orders/2026-11-16.md section 3.
- Tries used: the full list moved 22 Nov 12:55 to TRIED-ARCHIVE.md, "Moved from the handover".
- API spend: about US$7.11 this month (production/api-spend.jsonl).
**Do not:** start local Unreal 01:15 to 04:30; run two Unreal jobs at once; run drapes or builds beside a timed Kiln gate; edit retention.py during a Kiln gate; run more helpers than RULINGS allows; tail Saved/route-checks.jsonl; print or copy any key; click anything outside Marvelous; run a tool with --help; let a helper stop a process; work while another main LEDGER session works; write a time without Get-Date; write judge/ from a fixer; name a held-back job to a fixer; write into his folders under C:/Game Dev Tools; delete a job file from md-jobs/inbox while the bridge runs (it crashed the bridge's tick at 19:17).

