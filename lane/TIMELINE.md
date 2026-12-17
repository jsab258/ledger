# RT1: TIMELINE, five months of LEDGER (24 July to 17 December 2026)

Sources are named as `file:line` or by commit hash. Commit counts are `git rev-list --count` per branch or month; the main-line figure is the lane-2026-11 history (the branch that holds the work today; 7,347 commits). All-branch figures include the stage-1 and Flash-lane branches. Times are the record's own (Zurich where a time is given).

Quick size table (commits by month):

| Month | All branches (`git log --all`) | Main line (lane-2026-11) | Days with commits (lane) |
|---|---|---|---|
| July (from 24th) | 602 | 602 | 9 (includes 9 July, a commit before LEDGER) |
| August | 1,829 | 1,829 | 26 (no 9, 27-30) |
| September | 1,752 | 1,739 | 29 (no 27) |
| October | 1,357 | 1,353 | 26 (no 10, 16, 17, 19, 20) |
| November | 1,497 | 1,227 | 28 (no 22, 27) |
| December (to 17th) | 4,002 | 597 | 13 (no 2-5) |
| Total | 11,039 | 7,347 | 130 days with a commit |

Total elapsed: 24 July to 17 December 2026 = 147 days; 17 days with no commit on the main line: 9, 27-30 August; 27 September; 10, 16, 17, 19, 20 October; 22, 27 November; 2-5 December. The longest quiet stretches are 30 August to 1 September (replan), 18-21 October (move to his PC), 2-5 December (no commits while story rounds 2 and 3 were read), each four days.

---

## Phase 1. Founding and the Unity prototype (24 July to 30 August)

**Dates.** 24 July (first commit `b06826e72`, "Add mechanics research for game design doc") to 30 August; the respec lands 31 August (Phase 2, `0eff178d7`). 602 commits in July, about 1,800 in August.

**What was attempted.** The founding design doc (`eab54b97c`, 24 Jul), M0 plan, and a Unity 6 project (`efc053dfd`) with a C# `Core` library (memory, retrieval, suspicion, conversation engine) tested in CI (`e8afa7c98`). Through August: M0 to M17 milestones, a self-testing sim harness and AI playtest harness (`75382a269`), a code-built graybox street with textured block and night windows, a gossip / double-life engine (M1, `4629b7a31`), consequence and violence layers, crowd and voice selection from CI (VCTK, accent fields), balance labs. The premise: an open-city crime and life sim, Meridian, late 1980s and early 1990s.

**Outcome.** The Unity build and its visual work were set aside at the respec. The C# simulation rules and their golden tests were kept and are still the reference the Unreal port and the browser prototype answer to (RULINGS.md:32, 18-19 Nov: "Unreal ports its money, debts, jobs, fights and talk under the same tests; town simulation frozen until C#'s replaces it").

**Turning point.** 31 August: "LEDGER v2 respec package, committed verbatim from the planning session" (`0eff178d7`); "Canon drafted, legacy documents moved, CLAUDE.md points at v2" (`d320ad347`). Code itself: 1 September, "UE5 will not install, so the Unity half of D1 runs first" (`20dad9d36`), then "The port is proven inside Unreal: 1221 rows, 0 mismatches" (`2146648f5`).

**Size.** About 2,430 commits (602 in July, about 1,800 in August plus 2 on 31 August), 38 days (24 July to 30 August). One earlier commit, 9 July `d00eae4b6` ("WC26 phone picks page"), belongs to another project and is not part of LEDGER.

## Phase 2. The August respec and canon (31 August to 1 September)

**Dates.** 31 August to 1 September; 96 commits on lane-2026-11 (2 on 31 August including `0eff178d7`, 94 on 1 September).

**What was attempted.** A written reset package: `ledger-v2/` with research (licence allowlist, `waste-lessons.md`, KCD2/RDR2 teardown, GTA VI triage, AI gamedev feasibility, `license-allowlist.md`), a fresh `canon.md` drafted 31 August (`d320ad347`), legacy documents moved into `legacy/`, and `CLAUDE.md` pointed at v2. `canon.md` was approved with Jafar's rulings on 1 September (`d1cb2a006`), naming Meridian, the Hook, Quay Street, the era 1988-1992, no alcohol or gambling, and the content rule. `licence-allowlist.md` became "law" (CLAUDE.md, and RULINGS 3 Oct NoAI line).

**Outcome.** `canon.md` is still the top authority today (CLAUDE.md: "canon.md outranks everything"). The allowlist is still used (`ledger-v2/research/license-allowlist.md` in the tree today). `waste-lessons.md` still holds checked negatives and process rules. Legacy week-plans were archived on 10 September (`89ca4975c`).

**Turning point.** No single event; the respec itself was the turn, and the canon approval on 1 September closed it.

**Size.** 2 days, small commit count, large effect: canon, licence law and the process rules all date from here.

## Phase 3. Unreal port, outside audits and the founding charter (2 September to 7 October)

**Dates.** 2 September to 5 October (PLAN.md and CHARTER.md adopted), with follow-through to 7 October. 1,739 commits in September, 1,353 on the main line in October. `ROADMAP.md` lived at the root from 22 September (`d2616504b`) and was retired on 5 October with the older lists (`6679e4a1b`: "every old list retired").

**What was attempted.** Getting the game into Unreal: UE machine probes, the C# port proven (1 Sep), the Hook street built and rendered in Unreal, MetaHuman people, Hook sheet frames, sky and lighting studies, outside audits (24 Sep audit shrank the way of working to "the audit's minimum", DECISIONS archive 2026-09-24), casting sheets, voice models, reference studies of Mafia, KCD2 and GTA. The 22-24 September burst alone (163, 349 and 159 commits) marks the audit and re-plan.

**Outcome.** Much of the Unreal street work was reused through October; canon, RULINGS and the reference studies still stand. On 5 October `PLAN.md` and `CHARTER.md` (`6679e4a1b`) replaced every earlier list with the five-phase plan to the friends' build and a 0.70/0.10/0.20 allowance split; `RECIPE.md` first lands 13 October (`f0a37986f`).

**Turning point.** 24 September outside audit (recorded at DECISIONS archive, 2026-09-24: "An outside audit found the premise's encounter untested while visual stages advanced"; `production/audits/2026-09-24-effort-audit.md`: repeated reporting and document rereading were the recoverable cost; 154 records-only commits). Then the 4 October adversarial audit (`production/audits/2026-10-04-adversarial-audit.md`: "The visual method remains unproved... seven shop windows were multiplied before their goods passed; all seven failed... wetness was set aside; the hill consumed three builds and remains failed"; orders replaced six times in four days; eleven empty minutes; first sound 4.6 s), whose disposition (`2026-10-04-disposition.md`) became 5 October's CHARTER.md and PLAN.md "replace every list" (RULINGS.md:18), with Monday-only orders and the 8 to 12 week friends estimate.

**Size.** 1,990 commits (2 September to 7 October); 1,739 in September, the rest in October's first week; 36 days.

## Phase 4. The cloud studio, "Cloud week 42" (8 October to 15 October)

**Dates.** 8 October (`37062ac9e`, the queue written from Jafar's order) to 15 October (`549e6bcd2`, "Cloud week 42, stop at Jafar's order: HANDOVER.md rows and 'Not done yet'").

**What was attempted.** A week of cloud helpers working a queue of units in parallel: research notes, the Hook's buildings and shopfronts (the newsagent, tea room, ironmonger, chandler bays), windows, doors, printed goods, the pillar box, town content (authored people files), each with a fresh review gate. "cloud" appears in 558 commit subjects in October.

**Outcome.** Some units passed their gate (newsagent street view PASS 14 Oct, `2ac8585d2`; pillar box 62 of 62 checks, `3983fedcc`; many "try 2" and FAIL rounds). The studio stopped on 15 October at Jafar's order (`549e6bcd2`); no main-line commits 16-20 October. Work resumed on 21 October on his PC and the wip branch (his order of 21 October, `7f9745b83`, "Epic's Unreal plugin enabled for this project"; `8a0c2b238`, nightly packaged build of wip). RULINGS 4 Oct: "his PC and account, shortcut, his key capped $5 an evening".

**Turning point.** His order, 15 October, commit `549e6bcd2`.

**Size.** 8 days; 619 main-line commits in the 8 days (1,353 in all of October); 558 October commit subjects across branches say "cloud".

## Phase 5. Local PC session, phase 1 proves the bottlenecks (21 October to 8 November)

**Dates.** 21 October (first commits after the cloud week, `7f9745b83`) to 9 November (the last daily summary is 9 November, `FOR-JAFAR.md:1`).

**What was attempted.** On Jafar's PC and drive F:, under PLAN phase 1 (ceiling 1.00W, "$1 a day measuring"): the Hook street in Unreal with day and night views, wet surfaces and wear, shop rooms and props, lamp light, MetaHuman faces and hair, clothes in Marvelous Designer, motion matching and seats, the speech bench, the packaged nightly walk and AI tester, design reviews and an open approval page. Daily summaries to `FOR-JAFAR.md`; the morning pictures started (31 Oct, `186eff3c6`); the records began as `RECIPE.md` (13 Oct).

**Outcome.** Real gains: wet ground and reflectances, shopfronts, Tom's outfit, motion, speech delay down to 1.07 s on the bench (RECIPE.md chapter 9). But the phase exit was not met: "Phase 1's exit: all four fresh reviews not met" (FOR-JAFAR.md overview, 9 Nov); speech stayed at 2.02 s on the agreed run; Mickey's office had no door route; card memory walked just over 6 GB. The 19 November audit measured phase 1 at "actual_w: 4.9 against 1 to 2" (about five times its ceiling) and said "the plan's stop rule was never applied" (`production/audits/full-2026-11/AUDIT-REPORT.md`, H3); 8 November's spend was US$242.67 at list prices (FOR-JAFAR.md:10).

**Turning point.** 9 November records change: `RECIPE.md` renamed `NOTEBOOK.md`, the old decision log archived (`production/archive/DECISIONS-to-2026-11-09.md`, 1,329 lines, 889 entries 24 Sep to 9 Nov), `FOR-JAFAR.md` stopped, morning pictures moved to the progress page; RULINGS.md records lines (9 Nov). Commit `fcf14636e`; DECISIONS 9 Nov 09:57.

**Size.** 20 days; 665 main-line commits in the phase (1,353 in all of October); 889 decisions logged 24 Sep to 9 Nov. First weekly orders on disk: 25 October, 2, 9 and 16 November (`production/orders/`).

## Phase 6. The lean session, records and the gate rules (9 November to 15 November)

**Dates.** 9 November to 15 November; 197 main-line commits (47, 12, 51, 41, 30, 7, 9 by day) plus helpers' branches.

**What was attempted.** Hourly sessions, the advisor channel (RULINGS 4 Nov), the open-items page, an order ledger, the try rule (two tries then research, a third needs his yes, RULINGS 7 Nov), the fee and spend caps, session tools (fresh gate, timelog, doc caps), and continuing the Unreal work: texture pipeline test (Megascans, MaterialCraft, TextureCraft, 10-11 Nov), Drape Studio test (10 Nov, set aside as a replacement for Marvelous), Fable replay (10 Nov: no switch; Fable only as the escalation model), HumanMotionCraft (13 Nov), Kiln named (13 Nov, `c8ec22164`), fast checker and speech work, AI video motion experiment (9 Nov).

**Outcome.** Method rules that still bind: the try rule, lean start, record-keeping (NOTEBOOK.md, RECIPE.md, DECISIONS.md format), the weekly order (Monday), the advisor channel. Fable not adopted as builder yet; Drape Studio not adopted; the texture pipeline test ran.

**Turning point.** 9 November records change (end of Phase 5); the week closes with the 16 November order (NOW.md: "GOAL (to Mon 23 Nov 13:00): his order of 16 November, adopted by his tap of 15 Nov 21:08").

**Size.** 7 days, 197 main-line commits; DECISIONS.md restarts at 9 Nov (628 entries from 9 Nov to 17 Dec on lane-2026-11).

## Phase 7. Phase 2 order, Kiln and the turn to the browser prototype (16 November to 22 November)

**Dates.** 16 November to 21 November (the 17-20 November burst: 96, 108, 103, 126 commits on the main line).

**What was attempted.** Order of 16 November (NOW.md): Kiln clothing (breadth set, held-back jobs, M5, M6), Ron as one complete person, the street budget and scale test, the rough street and Flemish bond checks, talk provider-neutral and bake-off, people alive, hair, parked cars, efficiency and safety, the games' numbers. In parallel the lane prototype: "prototype scope draft, sim-in-browser study with golden JSON harness" (17 Nov, `f273597bd`); the car rulings (17 Nov, `33894c0ff`; RULINGS.md:10) and combat ruling (18 Nov, RULINGS.md:11); story and canon rulings (24 Nov line prepared here).

**Outcome.** On 18-19 November the ruling: "prototype: Unreal ports its money, debts, jobs, fights and talk under the same tests; town simulation frozen until C#'s replaces it" (RULINGS.md:32). On 20 November: "Kiln, hair, crowd, Unreal wait for the prototype" (RULINGS.md:34; advisor 266). Unreal work paused; the browser prototype became the active line. Kiln v1 was 0 of 6 on 19 Nov (NOW.md STATE); Ron's held rows ready to import. The 19 November full audit (`production/audits/full-2026-11/AUDIT-REPORT.md`, ordered by Jafar at 00:18 on 19 Nov, "Do it now", advisor 237) counted 6,240 commits, one 48-metre street, Kiln at 0 of 6 garments, the main cloud check red 544 runs in a row since 29 Oct, 36.6 GB wrongly marked backed up, and 33 points only he had raised; its stop list asked to stop growing Kiln past Ron's and Tom's outfits until one Kiln garment walks the packaged game.

**Turning point.** His decisions of 18-19 November (RULINGS.md:32) and 20 November (RULINGS.md:34); the 20 November merge base of `wip` on lane (commit `44fb6c42c`).

**Size.** 6 days, 489 main-line commits; Kiln and Unreal work paused with it.

## Phase 8. Design blueprint and the studies (23 November to 6 December)

**Dates.** 23 November (`3b26f724b`, "Blueprint v1: 01: What the player does with his hands") to 6 December. 1,227 main-line commits in November; no commits 2-5 December.

**What was attempted.** The whole-game design on paper: the blueprint (v1 on 23 Nov, keeper runs through 7 Dec), the parts tree (`PARTS-TREE.json`, 19 Nov), the studies of GTA VI, KCD2, RDR2 and Mafia (reference-first rule), combat and stealth pass (25 Nov, `de4e53286`), story rounds and blind readers, the design queue (DESIGN-QUEUE.md), the economy, experience measures and test bots, the research library. RULINGS lines for 24-30 Nov set the world rules, story shape, dials, hospital costs, businesses, the lead Frank Nowak (24 Nov), and the grey base weather (30 Nov).

**Outcome.** The blueprint became the spec for the stage 1 browser build; the design queue items 1-14 closed 30 Nov to 1 Dec; story rounds 2 and 3 returned 1-3 Dec; the story bar question went to him 7 Dec. The stage 1 prompt waited for the design gate, closed "at the second sealed 40, 7.5% strict, his pick" (RULINGS.md:32, 1 Dec).

**Turning point.** 23 November blueprint v1; 1 December design gate closed (RULINGS.md:32); 7 December stage 1 build begins.

**Size.** 14 days (no commits 27 Nov, 2-5 Dec); 332 main-line commits; 23 Nov had 100, 30 Nov 93, 1 Dec 66.

## Phase 9. Stage 1 browser build, cloud build loop and Fable (7 December to 10 December)

**Dates.** 7 December (phase 0 and the stage-1-build branch launch; merge base `0c9357b32`, 7 Dec) to about 10 December.

**What was attempted.** A browser build of stage 1 built in the cloud by hourly scheduled sessions: phase 0 (control recovered, harness, calibration, the ready-made start), then stage 1 steps A1 to A6 (foundation), B1 to B9 (first hour and evening), C5 to C7 (the look steps: grade and light, wet streets and rain, night and air). Opus builders and verifiers, Fable at max effort as the single builder (DECISIONS 7 Dec 22:25), the efficiency loop (RULINGS.md:41, 8 Dec: one change at a time, kept only if cost per green share falls; planned with Ultra; DeepSeek candidate after the mixed week). His rulings of 7-8 December: release end 2027 not 2028; "Judge next in play" for story; "Look before the labs"; Fable weekly meter line at 95%; his PC runs only while stage 1 has work; nights with his PC quiet count as build-only stretches.

**Outcome.** B1 green 16 Dec 16:17 (Opus attempt 3), B2 green 16 Dec 04:15, B3 attempt 1 (Flash) failed 17 Dec 07:02; a playable green build through B2 was published 17 Dec 08:25 (`dbcf9c758fbb`). Steps were slow: many attempts failed verification and needed Opus rescue.

**Turning point.** 7 December: his ruling on the release date ("2029 is not happening and even 2028 is too late. goal is eoy 2027", DECISIONS 7 Dec 16:20) and the stage 1 build launch.

**Size.** 4 days; 255 main-line commits (135 on 7 Dec); the stage-1-build branch totals 7,354 commits (to 17 Dec); $ figures: SF1 US$1.54 (16 Dec), Flash billed from 11 Dec US$17.81, V4 Pro trial 8 Dec US$6.50 (advisor register 16 Dec, deepseek-bill-2026-12-16).

## Phase 10. Flash trials, look steps, labs and the AI playtester (11 December to 17 December)

**Dates.** 8 December (a V4 Pro trial, US$6.50, `DEEPSEEK-TRIAL-1`) and 11 December (Flash billed from this day, US$17.81) to 17 December (today).

**What was attempted.** The Flash test: cheaper DeepSeek models doing lane drafts and build tries (129 flash-lane branches; "Flash" appears in 872 commit messages in December). The look steps C5, C6, C7 ran after A6, before B1 (C5 comparison of Flash against Opus, 10 Dec; C5b, C6, C7 with their own machines and checks); C6 looked at by Fable (12-15 Dec); SC6 set aside at 10 slices 16 Dec 16:38 (F01 not reached). SF1: a Saltline replica by Flash in 4 slices, 91 minutes, US$1.54, judged 16 Dec 16:05: "Saltline by a wide margin from all three judges (Flash 3 to 6, Saltline 7 to 9 on every line); Saltline about 8 hours and US$550". The 16 December lost night (Saltline page read, `99f243e25` known since 12 Dec) and the flash/fairness audit (15 Dec). 16 Dec 22:45: "Flash 0 of 4 in the build's B tries, both lane drafts escalated". His pick 16 Dec 17:06: look parked until next week's Fable run. 17 Dec: the labs page built and published (`UBfMZNrVreD3QhW1AhKDM3`), his play 08:32 to 08:37 found five faults (cab sinking on slopes, black slab, grey boxes, key/button prompts, cab camera), the AI playtester proven 11:10 (`5ad3d7f6e`, `bab80cf69`) finding all five with machine checks alone, and his police ruling 10:42. His ask 12:10: this retrospective.

**Outcome.** Today: lane-2026-11 at `c9dc7a150`, stage-1-build at `421f9b5e8` (B3 check in hand, checks 1,2,3,5,7 pass, 17 Dec). Flash tested, verdict after B1 to B4's first Flash tries; a lean route (Flash in lane drafts for B steps, Opus fixes) agreed 16 Dec 18:32. The look and the labs wait on next steps.

**Turning point.** 16 December: his words 22:34 ("I was hoping for a lot more progress w cheap flash and less claude") and his ok 22:42 to the lean Flash route / cheap picture pre-check; 17 December: his play link and five finds, the AI playtester proven.

**Size.** 7 days; 274 main-line commits (597 in December in all); 4,002 all-branch commits in December by author date, about 3,400 of them on other branches (stage-1 lanes and flash-lane jobs).

---

## Money and allowance as the records give it

- Allowance: 0.70W production, 0.10W review, 0.20W his (CHARTER.md; RULINGS). Sunday 8 November alone: "US$242.67 at list prices" (FOR-JAFAR.md:10), of which tool results US$56.19.
- $1 a day measuring (PLAN.md phase 1); key capped $5 an evening (RULINGS.md:17).
- Release ruling 8 Dec: "the total stays at Ultra's price or under; an outside model (DeepSeek) is added only to do the same for less" (RULINGS.md:42).
- Flash from 11 December US$17.81; SF1 US$1.54 for 91 minutes; picture pre-check about US$0.27 (advisor register 16 Dec; 17 Dec).
- No whole-project spend total appears in the files read; the register and token-audit folders hold the per-day numbers.

## Files read for this timeline

Read whole: RULINGS.md; NOW.md; PLAN.md; CHARTER.md; FOR-JAFAR.md (overview and sampled summaries); `ledger-v2/research/waste-lessons.md`; RECIPE.md chapters 0-14 and lessons 30 Nov to 8 Dec (sampled rest).
Read in parts or by query: `git log --all` and `git log origin/lane-2026-11` subject lists (11,039 and 7,347 lines), sampled by month and grepped; DECISIONS.md (lane copy, 641 lines, first 40 and sampled December); `production/archive/DECISIONS-to-2026-11-09.md` (1,329 lines, format and counts); `production/lane/advisor/ADVISOR-COMMITMENTS.md` (308 lines, December, head and tail); `build/DECISIONS.md` on stage-1-build (295 lines, first 25); canon.md first version and its git log; branch list with tips and counts; `git merge-base` of lane against wip, stage-1-build and main; RECIPE.md headings (51) and NOTEBOOK.md headings (279, dates by month).

Could not read within this slice: NOTEBOOK.md whole (502 KB; 279 entries, only headings and a few entries sampled); DECISIONS.md whole (308 KB, 628 entries, sampled; the archive 889 entries sampled); RECIPE.md entries after 8 Dec (none found in headings; last dated entry 8 Dec); ROADMAP.md (not present in the tree; only the archive mentions it); the earlier ledger-v2 package outside `research/` (only `research/` is in the tree today); per-day token and money logs in `production/token-audit/` (not read); the contents of the cloud-week commit bodies (subjects only).
