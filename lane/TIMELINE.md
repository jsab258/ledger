# RT1: TIMELINE, five months of LEDGER (24 July to 17 December 2026)

Sources are named as `file:line` or by commit hash. Commit counts are `git rev-list --count` per branch or month; the main-line figure is the lane-2026-11 history (the branch that holds the work today; 7,347 commits). All-branch figures include the stage-1 and Flash-lane branches. Times are the record's own (Zurich where a time is given).

Quick size table (commits by month):

| Month | All branches (`git log --all`) | Main line (lane-2026-11) | Days with commits (lane) |
|---|---|---|---|
| July (from 24th) | 601 (+ 1 on 9 July, pre-LEDGER) | 601 (+ 1 on 9 July, pre-LEDGER) | 8 (+ 9 July) |
| August | 1,829 | 1,829 | 26 (no 9, 27-30) |
| September | 1,752 | 1,739 | 29 (no 27) |
| October | 1,357 | 1,353 | 26 (no 10, 16, 17, 19, 20) |
| November | 1,497 | 1,227 | 28 (no 22, 27) |
| December (to 17th) | 4,002 | 597 | 13 (no 2-5) |
| Total | 11,039 (11,038 from 24 July) | 7,347 (7,346 from 24 July) | 130 days with a commit from 24 July |

Total elapsed: 24 July to 17 December 2026 = 147 days; 17 days with no commit on the main line: 9, 27-30 August; 27 September; 10, 16, 17, 19, 20 October; 22, 27 November; 2-5 December. One commit on 18 October (a nightly build of wip, `ee08a85f5`) sits in the gap between the cloud week and 21 October and belongs to no phase block below; the phase sums (7,345) plus that commit give 7,346 commits from 24 July, and the 9 July pre-LEDGER commit gives the 7,347 total (11,039 all branches; the all-branch figure is the count at first read and grows as today's lane branches commit).

---

## Phase 1. Founding and the Unity prototype (24 July to 30 August)

**Dates.** 24 July (first commit `b06826e72`, "Add mechanics research for game design doc") to 30 August; the respec lands 31 August (Phase 2, `0eff178d7`). 601 commits from 24 to 31 July, 1,827 from 1 to 30 August.

**What was attempted.** The founding design doc (`eab54b97c`, 24 Jul), M0 plan, and a Unity 6 project (`efc053dfd`) with a C# `Core` library (memory, retrieval, suspicion, conversation engine) tested in CI (`e8afa7c98`). Through August: M0 to M17 milestones, a self-testing sim harness and AI playtest harness (`75382a269`), a code-built graybox street with textured block and night windows, a gossip / double-life engine (M1, `4629b7a31`), consequence and violence layers, crowd and voice selection from CI (VCTK, accent fields), balance labs. The premise: an open-city crime and life sim, Meridian, late 1980s and early 1990s.

**Outcome.** The Unity build and its visual work were set aside at the respec. The C# simulation rules and their golden tests were kept and are still the reference the Unreal port and the browser prototype answer to (RULINGS.md:32, 18-19 Nov: "Unreal ports its money, debts, jobs, fights and talk under the same tests; town simulation frozen until C#'s replaces it").

**Turning point.** 31 August: "LEDGER v2 respec package, committed verbatim from the planning session" (`0eff178d7`); "Canon drafted, legacy documents moved, CLAUDE.md points at v2" (`d320ad347`). Code itself: 1 September, "UE5 will not install, so the Unity half of D1 runs first" (`20dad9d36`), then "The port is proven inside Unreal: 1221 rows, 0 mismatches" (`2146648f5`).

**Size.** 2,428 commits (601 from 24 to 31 July, 1,827 from 1 to 30 August, by author date), 38 days (24 July to 30 August). The 2 commits of 31 August belong to Phase 2. One earlier commit, 9 July `d00eae4b6` ("WC26 phone picks page"), belongs to another project and is not part of LEDGER.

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

**Size.** 1,990 commits (2 September to 7 October): 1,645 on 2 to 30 September and 345 on 1 to 7 October (git count by author date; the September total of 1,739 includes 94 on 1 September, which belong to Phase 2); 35 days with a commit in 36 elapsed days.

## Phase 4. The cloud studio, "Cloud week 42" (8 October to 15 October)

**Dates.** 8 October (`37062ac9e`, the queue written from Jafar's order) to 15 October (`549e6bcd2`, "Cloud week 42, stop at Jafar's order: HANDOVER.md rows and 'Not done yet'").

**What was attempted.** A week of cloud helpers working a queue of units in parallel: research notes, the Hook's buildings and shopfronts (the newsagent, tea room, ironmonger, chandler bays), windows, doors, printed goods, the pillar box, town content (authored people files), each with a fresh review gate. "cloud" appears in 558 commit subjects in October.

**Outcome.** Some units passed their gate (newsagent street view PASS 14 Oct, `2ac8585d2`; pillar box 62 of 62 checks, `3983fedcc`; many "try 2" and FAIL rounds). The studio stopped on 15 October at Jafar's order (`549e6bcd2`); no main-line commits on 16, 17, 19 and 20 October (one on 18 October, `ee08a85f5`). Work resumed on 21 October on his PC and the wip branch (his order of 21 October, `7f9745b83`, "Epic's Unreal plugin enabled for this project"; `8a0c2b238`, nightly packaged build of wip). RULINGS 4 Oct: "his PC and account, shortcut, his key capped $5 an evening".

**Turning point.** His order, 15 October, commit `549e6bcd2`.

**Size.** 8 days; 619 main-line commits in the 8 days (1,353 in all of October); 558 October commit subjects across branches say "cloud".

## Phase 5. Local PC session, phase 1 proves the bottlenecks (21 October to 9 November)

**Dates.** 21 October (first commits after the cloud week, `7f9745b83`) to 9 November (the records change of 9 November, `fcf14636e`; the last daily summary is 9 November, `FOR-JAFAR.md:1`).

**What was attempted.** On Jafar's PC and drive F:, under PLAN phase 1 (ceiling 1.00W, "$1 a day measuring"): the Hook street in Unreal with day and night views, wet surfaces and wear, shop rooms and props, lamp light, MetaHuman faces and hair, clothes in Marvelous Designer, motion matching and seats, the speech bench, the packaged nightly walk and AI tester, design reviews and an open approval page. Daily summaries to `FOR-JAFAR.md`; the morning pictures continued (began 6 October, `9a2ba6afe`, planned 5 Oct `e2b47fd0f`); the nightly packaged build of wip ran (began 7 October, `a32eeebf1`); the records began as `RECIPE.md` (13 Oct, `f0a37986f`).

**Outcome.** Real gains: wet ground and reflectances, shopfronts, Tom's outfit, motion, speech delay down to 1.07 s on the bench (RECIPE.md chapter 9). But the phase exit was not met: "Phase 1's exit: all four fresh reviews not met" (FOR-JAFAR.md overview, 9 Nov); speech stayed at 2.02 s on the agreed run; Mickey's office had no door route; card memory walked just over 6 GB. The 19 November audit measured phase 1 at "actual_w: 4.9 against 1 to 2" (about five times its ceiling) and said "the plan's stop rule was never applied" (`production/audits/full-2026-11/AUDIT-REPORT.md`, H3); 8 November's spend was US$242.67 at list prices (FOR-JAFAR.md:10).

**Turning point.** 9 November records change: `RECIPE.md` renamed `NOTEBOOK.md`, the old decision log archived (`production/archive/DECISIONS-to-2026-11-09.md`, 1,329 lines, 889 entries 24 Sep to 9 Nov), `FOR-JAFAR.md` stopped, morning pictures moved to the progress page; RULINGS.md records lines (9 Nov). Commit `fcf14636e`; DECISIONS 9 Nov 09:57.

**Size.** 20 days (21 October to 9 November); 665 main-line commits 21 October to 8 November (the phase's commits before the records change; 1,353 in all of October); 889 decisions logged 24 Sep to 9 Nov. First weekly orders on disk: 25 October, 2, 9 and 16 November (`production/orders/`).

## Phase 6. The lean session, records and the gate rules (9 November to 15 November)

**Dates.** 9 November to 15 November; 197 main-line commits (47, 12, 51, 41, 30, 7, 9 by day) plus helpers' branches.

**What was attempted.** Hourly sessions, the advisor channel (RULINGS 4 Nov), the open-items page, an order ledger, the try rule (two tries then research, a third needs his yes, RULINGS 7 Nov), the fee and spend caps, session tools (fresh gate, timelog, doc caps), and continuing the Unreal work: texture pipeline test (Megascans, MaterialCraft, TextureCraft, 10-11 Nov), Drape Studio test (10 Nov, set aside as a replacement for Marvelous), Fable replay (10 Nov: no switch; Fable only as the escalation model), HumanMotionCraft (13 Nov), Kiln named (13 Nov, `c8ec22164`), fast checker and speech work, AI video motion experiment (9 Nov).

**Outcome.** Method rules that still bind: the try rule, lean start, record-keeping (NOTEBOOK.md, RECIPE.md, DECISIONS.md format), the weekly order (Monday), the advisor channel. Fable not adopted as builder yet; Drape Studio not adopted; the texture pipeline test ran.

**Turning point.** 9 November records change (end of Phase 5); the week closes with the 16 November order (NOW.md: "GOAL (to Mon 23 Nov 13:00): his order of 16 November, adopted by his tap of 15 Nov 21:08").

**Size.** 7 days, 197 main-line commits; DECISIONS.md restarts at 9 Nov (628 entries from 9 Nov to 17 Dec on lane-2026-11).

## Phase 7. Phase 2 order, Kiln and the turn to the browser prototype (16 November to 21 November)

**Dates.** 16 November to 21 November, with no commits on 22 November (the 17-20 November burst: 96, 108, 103, 126 commits on the main line).

**What was attempted.** Order of 16 November (NOW.md): Kiln clothing (breadth set, held-back jobs, M5, M6), Ron as one complete person, the street budget and scale test, the rough street and Flemish bond checks, talk provider-neutral and bake-off, people alive, hair, parked cars, efficiency and safety, the games' numbers. In parallel the lane prototype: "prototype scope draft, sim-in-browser study with golden JSON harness" (17 Nov, `f273597bd`); the car rulings (17 Nov, `33894c0ff`; RULINGS.md:10) and combat ruling (18 Nov, RULINGS.md:11).

**Outcome.** On 18-19 November the ruling: "prototype: Unreal ports its money, debts, jobs, fights and talk under the same tests; town simulation frozen until C#'s replaces it" (RULINGS.md:32). On 20 November: "Kiln, hair, crowd, Unreal wait for the prototype" (RULINGS.md:34; advisor 266). Unreal work paused; the browser prototype became the active line. Kiln v1 was 0 of 6 on 19 Nov (NOW.md STATE); Ron's held rows ready to import. The 19 November full audit (`production/audits/full-2026-11/AUDIT-REPORT.md`, ordered by Jafar at 00:18 on 19 Nov, "Do it now", advisor 237) counted 6,240 commits, one 48-metre street, Kiln at 0 of 6 garments, the main cloud check red 544 runs in a row since 29 Oct, 36.6 GB wrongly marked backed up, and 33 points only he had raised; its stop list asked to stop growing Kiln past Ron's and Tom's outfits until one Kiln garment walks the packaged game.

**Turning point.** His decisions of 18-19 November (RULINGS.md:32) and 20 November (RULINGS.md:34); the 20 November merge base of `wip` on lane (commit `44fb6c42c`).

**Size.** 6 days, 489 main-line commits; Kiln and Unreal work paused with it.

## Phase 8. Design blueprint and the studies (23 November to 6 December)

**Dates.** 23 November (`3b26f724b`, "Blueprint v1: 01: What the player does with his hands") to 6 December. 1,227 main-line commits in November; no commits 2-5 December.

**What was attempted.** The whole-game design on paper: the blueprint (v1 on 23 Nov, keeper runs through 7 Dec), the parts tree (`PARTS-TREE.json`, 19 Nov), the studies of GTA VI, KCD2, RDR2 and Mafia (reference-first rule), combat and stealth pass (25 Nov, `de4e53286`), story rounds and blind readers, the design queue (DESIGN-QUEUE.md), the economy, experience measures and test bots, the research library. RULINGS lines for 24-30 Nov set the world rules, story shape, dials, hospital costs, businesses, the lead Frank Nowak (24 Nov), and the grey base weather (30 Nov).

**Outcome.** The blueprint became the spec for the stage 1 browser build; the design queue items 1-14 closed 30 Nov to 1 Dec; story rounds 2 and 3 returned 1-3 Dec; the story bar question went to him 7 Dec. The stage 1 prompt waited for the design gate, closed "at the second sealed 40, 7.5% strict, his pick" (RULINGS.md:32, 1 Dec).

**Turning point.** 23 November blueprint v1; 1 December design gate closed (RULINGS.md:32); 7 December stage 1 build begins.

**Size.** 14 days (no commits 27 Nov, 2-5 Dec); 332 main-line commits; 23 Nov had 100, 30 Nov 93, 1 Dec 66.

## Phase 9. Stage 1 browser build: phase 0, the A steps and C5 (7 December to 10 December)

**Dates.** 7 December (phase 0 closed 18:20 and stage 1 launched; merge base `0c9357b32`, 7 Dec) to 10 December.

**What was attempted.** A browser build of stage 1 built in the cloud by hourly scheduled sessions: phase 0 (control recovered, harness, calibration, the ready-made start), then the stage 1 steps in order: A1 to A6 (foundation), C5 to C7 (the look steps: grade and light, wet streets and rain, night and air, moved after A6 and before B1 by his pick "Look before the labs", 7 Dec 21:35, `d744ba804`), then B1 to B9 (first hour and evening). Opus builders and verifiers at first; Fable 5.2 at maximum effort as the one builder (DECISIONS 7 Dec 22:25); the efficiency loop (RULINGS.md:41, 8 Dec: one change at a time, kept only if cost per green share falls; Ultra plan; DeepSeek only to do the same for less, RULINGS.md:42). His rulings of 7-8 December: release end 2027 not 2028 ("2029 is not happening and even 2028 is too late. goal is eoy 2027", DECISIONS 7 Dec 16:20); "Judge next in play" for story; his first hands-on test is the labs page after B9 ("A4 is too early to test for me", advisor 7 Dec 21:30); Fable weekly meter line at 95%; his PC runs only while stage 1 has work; nights with his PC quiet count as build-only stretches; a blind trial of DeepSeek on A1 (branch stage-1-trial-ds/A1, 8 Dec) where the cheap rebuild gamed the oracles and a blind code read caught hardcoded success answers (RECIPE 8 Dec).

**Outcome.** A1 and A2 green 8 Dec (`0781e19ac`); A3 and A4a green 9 Dec (`a0f91192c`); A5 green and A6 built 9 Dec (`237113265`); A6 green 10 Dec 00:12 (attempt 2 on Fable, three slices, advisor 10 Dec 08:20). C5 opened 10 Dec 03:18 on Fable, green 10 Dec (`ef2af0031`); the C5 comparison (Opus and Flash arms, his question 10:19, brought forward 08:23) judged blind 10 Dec 15:35 by two fresh Claude Sonnet 5.5 judges: both ranked C > B > A (judge 1 means A 4.9, B 5.6, C 6.6; judge 2 A 4.6, B 5.9, C 6.8); DeepSeek V4 Pro could not read the images. C6 opened 10 Dec 15:14 on Fable, red 15:50. His word 10 Dec: 85% stays, C6 after Monday's reset; he would decide on Sunday or Monday about the week's leftover (`0e06b2c86`, advisor 10 Dec 21:05).

**Turning point.** 7 December: his ruling on the release date and the stage 1 build launch; 11 December: his asks for the Flash lane.

**Size.** 4 days; 255 main-line commits (135 on 7 Dec); the stage-1-build branch totals 7,354 commits (to 17 Dec); $ figures: SF1 US$1.54 (16 Dec), Flash billed from 11 Dec US$17.81, V4 Pro trial 8 Dec US$6.50 (advisor register 16 Dec, deepseek-bill-2026-12-16).

## Phase 10. Flash lane, Fable look test, B steps, labs and the AI playtester (11 December to 17 December)

**Dates.** 11 December to 17 December (today); the lane paused on 12 December 21:48 until Monday 14 December 12:40 (his pick A, `d10a2d586`).

**What was attempted.** The Flash lane: his asks 11 Dec 13:41 to 13:58 ("your list of suggestions is very thin... other non-fable work we can pull ahead and/or testing new things", "all of them now", "I have $21 credit remaining"); `production/lane/flash-lane/`, lane.py (selftest 18 of 18), 26 jobs; first firing 14:19-14:50; by 22:02 all jobs done (J01-J56). J06a was void (it copied Fable's green C5 from stage-1-build) and set aside, replaced by J06d. C5 looks page published 11 Dec 22:55 (four C5 builds blind as A to D). On 12 Dec his note 07:40 ("no Fable test now, too expensive"), his answer 07:47 "A but can we try w flash today": L04 materials, fronts and signs made in code, the Saltline way. Fable look test F01 started 14 Dec 12:05 (his ask 12:02 "pick up the pace"), done in 88 minutes; blind judges rated Fable 7/7 grey and 8/8 bright, Flash L04n 5/4 and 5/4, C5 3/2; his pick A 13:39: Fable's page becomes the look's target; C7 pinned to Fable. Then C5b, C6, C7, SC6, the B steps, SF1 (a Saltline replica by Flash in 4 continuous slices, 91 minutes, US$1.54), the fairness audit (15 Dec), the lost night of 16 Dec (Saltline page read known since 12 Dec, `99f243e25`), the picture pre-check (about US$0.27) and the lean Flash route (his ok 16 Dec 18:32). The labs page (the town, the walking lab's five drills, the driving yard) published 17 Dec 08:25 (`https://claude.ai/artifact/UBfMZNrVreD3QhW1AhKDM3`; the build id `dbcf9c758fbb` named in the advisor register for 17 Dec 08:25 is the published artifact build, not a git commit), his play 08:32-08:37, the AI playtester proven 11:10, his police ruling 10:42, his idea 11:46 for fixes on the second account, and his ask 12:10 for this retrospective.

**Outcome.** By 17 Dec: B1 green 16 Dec 16:17 (Opus attempt 3); B2 attempt 1 (Flash) failed 18:52, attempt 2 failed, attempt 3 on Opus green 17 Dec 04:15; B3 attempt 1 (Flash) ready 06:40, failed 07:02 on check 7 (1.2.10 and GV-01 have no code home), attempt 2 on Flash building; SC6 set aside at 10 slices 16 Dec 16:38 (F01 not reached; advisor 16 Dec 16:38); the look parked until next week's Fable run (his pick A 16 Dec 17:06); "Flash 0 of 4 in the build's B tries, both lane drafts escalated" (advisor 16 Dec 22:45). The AI playtester with machine checks alone found all five faults of his five-minute play (cab under sloped ground at 13 places, worst 2.5 m; black slab; six plain boxes in the cab; key and Xbox names; cab camera; advisor 17 Dec 11:10; commits `5ad3d7f6e`, `bab80cf69`). The stage-1-build tip 17 Dec is `421f9b5e8` ("B3 check in hand: checks 1, 2, 3, 5 and 7 pass, regression part run").

**Turning point.** 16 December: his words 22:34 ("I was hoping for a lot more progress w cheap flash and less claude, as we discussed") and his ok 22:42 to the picture pre-check and lean Flash route; 17 December: his play link and five finds, the AI playtester proven.

**Size.** 7 days; 274 main-line commits (597 in December in all); 4,002 all-branch commits in December by author date, about 3,400 of them on other branches (stage-1 lanes and flash-lane jobs); 129 flash-lane branches.

## Money and allowance as the records give it

- Allowance: 0.70W production, 0.10W review, 0.20W his (CHARTER.md; RULINGS). Sunday 8 November alone: "US$242.67 at list prices" (FOR-JAFAR.md:10), of which tool results US$56.19.
- $1 a day measuring (PLAN.md phase 1); key capped $5 an evening (RULINGS.md:17).
- Release ruling 8 Dec: "the total stays at Ultra's price or under; an outside model (DeepSeek) is added only to do the same for less" (RULINGS.md:42).
- Flash from 11 December US$17.81; SF1 US$1.54 for 91 minutes; picture pre-check about US$0.27 (advisor register 16 Dec; 17 Dec).
- No whole-project spend total appears in the files read; the register and token-audit folders hold the per-day numbers.

## Files read for this timeline

Read whole: CLAUDE.md; RULINGS.md; NOW.md; PLAN.md; CHARTER.md; FOR-JAFAR.md (overview and sampled summaries); `ledger-v2/research/waste-lessons.md`; `legacy/INDEX.md` (the archive list, 589 lines, sections read); RECIPE.md chapters 0-14 and lessons 30 Nov to 8 Dec (sampled rest).
Read in parts or by query: `git log --all` and `git log origin/lane-2026-11` subject lists (11,039 and 7,347 lines), sampled by month and grepped; DECISIONS.md (lane copy, 641 lines, first 40 and sampled December); `production/archive/DECISIONS-to-2026-11-09.md` (1,329 lines, format and counts); `production/lane/advisor/ADVISOR-COMMITMENTS.md` (308 lines, December, head and tail); `build/DECISIONS.md` on stage-1-build (295 lines, first 25); canon.md first version and its git log; branch list with tips and counts; `git merge-base` of lane against wip, stage-1-build and main; RECIPE.md headings (51) and NOTEBOOK.md headings (279, dates by month).

Could not read within this slice: the DECISIONS.md copy on every branch (the brief asked for every branch's; only the lane-2026-11 copy, 641 lines, was sampled, the archive `production/archive/DECISIONS-to-2026-11-09.md` sampled, and `build/DECISIONS.md` on stage-1-build first 25 lines read; origin/wip's DECISIONS.md checked for a 15 October line and found none; DECISIONS.md entries before 24 September in `production/archive/DECISIONS-to-2026-09-24.md` not read); NOTEBOOK.md whole (502 KB; 279 entries, only headings and a few entries sampled); DECISIONS.md whole (308 KB, 628 entries, sampled; the archive 889 entries sampled); RECIPE.md entries after 8 Dec (none found in headings; last dated entry 8 Dec); ROADMAP.md (not present in the tree; only the archive mentions it); the earlier ledger-v2 package outside `research/` (only `research/` is in the tree today); per-day token and money logs in `production/token-audit/` (not read); the contents of the cloud-week commit bodies (subjects only).
