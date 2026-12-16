# Flash test: interim table, 16 Dec (not the verdict)

Interim figures only. No verdict and no recommendation: by his decision of 14 Dec 14:47 the Flash test is extended, and the rule's verdict comes after B1 to B4 have had their first attempts on Flash, about 22 to 24 Dec (S5, lines "2026-12-14 14:48" and "16 Dec 12:10").

Data as read on 16 Dec: stage-1-build 193f97716 (11:06 UTC), lane-2026-11 9bb0f50c3, flash-lane/lock 72df3d12b, readings page rows up to 16 Dec 10:14.

Sources
- S1 build/STATE.json on stage-1-build (steps, attempt_builder, sessions, flash, reviews)
- S2 production/lane/advisor/flash-exclusions.json
- S3 production/lane/advisor/jobs/FLASH-WEEK-RULE.md, with its 16 Dec 09:25 amendment
- S4 the readings page rows ("Reading row." and "Lane row.")
- S5 production/lane/advisor/ADVISOR-COMMITMENTS.md, cited by each line's time
- S6 SPEND.json on flash-lane/lock
- S7 production/lane/flash-lane/QUEUE.json, deepseek block
- S8 the game code at the stage-1-build commit current at each review (git grep)
- S9 commit logs of stage-1-build and lane-2026-11

Machinery eras (S3, S9)
- E1: before the first efficiency change (go-straight-on, landed 10 Dec 14:49, lane-2026-11 b109797b6). Flash ran with thinking off, effort not set, a 400-turn cap (build.md before 67da680d7).
- E2: after go-straight-on, before the fairness fixes of 15 Dec 11:38 (67da680d7).
- E3: from 15 Dec 11:38. Flash with thinking on, maximum effort, a 2000-turn cap; verifiers to judge before reading the builder.
- Claude builders ran at maximum effort wherever the session line states effort.

## A. Build steps, both sides on one table

Route (S3): Claude = first attempt on Fable or Opus. Flash = first attempt on Flash; Fable or Opus attempts after a Flash failure count to the Flash route. Mixed = C6 (see E, J2).
Attempts: builder, counted slices (sl), builder minutes from the session lines' builder_ms (sm = session minutes, where builder time was not logged), outcome. Builder per attempt from attempt_builder and the session lines (S1), never the step's builder field.

| Step | Share | Status | Route | Attempts | First check, step's own oracles | Review findings, confirmed / not checked | DeepSeek US$ | Era |
|---|---|---|---|---|---|---|---|---|
| A1 | 1.7 | green | Claude | 1 Fable 4 sl 144 sm, failed: check not finished, the verify sessions could not make the ready-made start. 2 Fable 6 sl 245 sm, green. S1 total 341 min | 2 of 8 passed, 6 not run | 2 / 0 | 0 | E1 |
| A2 | 1.2 | green | Claude | 1 Opus 2 sl 94.4, green | 3 of 3, green | 2 / 0 | 0 | E1 |
| A3 | 1.3 | green | Claude | 1 Opus 1 sl 38.2, green | 4 of 4, green | 4 / 0 | 0 | E1 |
| A4a | 1.7 | green | Claude | 1 Fable 2 sl 97.8, failed on regression (A2-O1, dead rules 2). 2 Fable 1 sl 41.7, green | 4 of 4; failed on regression | 1 / 0 | 0 | E1 |
| A4 | 1.7 | green | Flash | 1 Flash 1 sl 36.7, green | 4 of 4, green | 1 / 1 | 1.0076 | E1 |
| A5 | 1.7 | green | Flash | 1 Flash 2 sl 72.5, green | 4 of 4, green | 2 / 1 | 0.3270 | E1 |
| A6 | 1.3 | green | Flash, Claude rescue | 1 Flash 1 sl 24.3, failed check 3 (second route) and check 7 (code homes). 2 Fable 2 sl 109.2, green | 5 of 5; failed checks 3 and 7 | 1 / 0 | 0.1638 | E1 |
| C5 | 1.7 | green | Claude | 1 Fable 4 sl 227.0, green | 8 of 8, green | 0 / 0 | 0 | E1 |
| C5b | 1.7 | green | Claude | 1 Fable 4 sl 187.9, failed (O5 grey structure). 2 Fable 4 sl 242.9, failed (O5). 3 Fable 3 sl 190.6, green | 4 of 7 passed, 1 failed, 2 not finished | 1 / 0 | 0 | E2 |
| C6 | 1.7 | set aside | Mixed | 1 Fable 2 sl 124.5 (10 Dec), then Flash 2 sl about 124 (55.9 logged; slice 4 ran 68 min by its note), failed (O6 judged half, check 8). 2 one Flash session, excluded, 0 sl | 5 of 7 passed, 1 failed, 1 not finished | not green, not reviewed | 0.5069 | Fable E2, Flash E3 |
| B1 | 1.7 | attempt 3 ready to verify | Flash, Claude rescue | 1 Flash 4 sl 189.6, failed (O6). 2 Flash 1 sl 50.1, failed (A5 regression). 3 Opus 2 sl 127.3 so far, ready to verify. S1 total 368 min | 5 of 6 | not green, not reviewed | 1.2580 | E3 |

Exclusions applied (S2), both sides alike
- C6: hb-20261215-1143-build (preflight failed on the advisor's merge conflict, no builder; US$1.00 booked, left out); hb-20261215-1544-build (unclean, never recorded; US$1.00 booked, left out).
- B1: hb-20261215-2344-build, hb-20261216-0144-build, hb-20261216-0343-build (held before the builder; two slices given back); hb-20261216-0542-build (no builder; its 2.21 M session tokens left out).
- The same test applied to unlisted sessions with no builder (judgement J3): A4 hb-20261209-0844-build and 0944-build, A5 hb-20261209-1344-build (preflight faults), C5 hb-20261210-0750-build (merge conflict). None had a builder, slice or dollar; their session tokens (A5 2.19 M, C5 1.18 M, A4's not logged) are left out.

Slices spent on an oracle later amended (both sides): A2 slice 1 (O2, B-056); A4a attempt 1 slice 1 (harness frame, B-070 to B-072, not counted as a failed attempt); C5 slice 1 (O5, B-109); C5b attempt 1 slice 3 (O4 and O5, B-145, B-146) and attempt 2 slice 2 (O5, B-158); C6 slices 1 and 2 (O4, B-135, B-139); A5 slice 1 (driver freeze, B-085); B1 attempt 1 slice 3 (O2, B-183, b4531bb6f: 28.7 builder min, US$0.1436).

Opened but never built in the build: B2, B3, B4, B6 (red, 0 slices), C7 (set aside, 0 attempts). B4 was built in the lane as SB4 (section D).

## B. Measure 1, Claude points per green share

Result: not measurable for any step, Flash or Claude. The rule counts a step's meter rise over every session that built and checked it, inside quiet stretches only; no step has all its sessions inside one.

Quiet stretches found (rule: nights, and day stretches the register marks quiet; 16 Dec amendment: not quiet if other Claude work ran). The register marks no day stretch quiet.

| Stretch | Allowance (S4) | Fable (S4) | Build sessions inside | Bounds |
|---|---|---|---|---|
| 9 Dec 00:14 to 06:14 | 55 to 61, +6 | 39 to 50, +11 | A4a only: attempt 1 slices 1 and 2 with their checks, attempt 2 slice 1, first 30 of 41 min of the green check | advisor commits until 22:58 on 8 Dec and from 07:39 (S9) |
| 10 Dec 00:14 to 06:14 | 68 to 70, +2 | 56 to 59, +3 | last 13 min of A6's green check, review 4, C5 opening, C5 slice 1 | advisor until 23:10, from 07:57 (S9) |
| 15 Dec 02:14 to 06:14 | 24 to 30, +6 | 34 to 46, +12 | C5b attempt 3 slices 1 (from 02:14), 2 and 3, first 25 min of its check | advisor's watch at 01:31, then suspended until 07:03 (S5 15 Dec 07:15); no lane round claimed (S9) |

Not quiet: the night of 7 to 8 Dec (no "Reading row." rows before 8 Dec 09:39; the PC's hourly Opus session ran all night); 8 Dec 22:14 to 00:14 (advisor to 22:58); 9 Dec 06:14 to 08:14 and 10 Dec 06:14 to 08:14 (advisor from 07:39 and 07:57); 14 Dec 22:14 to 02:14 (advisor watches and intakes, lane to 23:09); the night of 15 to 16 Dec (amendment); every day stretch.

Per step
- A1, A2, A3: not measurable. A1 has no PC readings before 8 Dec 09:39 and its 8 Dec morning had the advisor's work; A2 and A3 ran on 8 Dec afternoon and evening with the advisor's work (S5 8 Dec 13:30 to 22:50).
- A4a: not measurable in full. Partial: 6 points (Allowance) and 11 (Fable) for its part in 9 Dec 00:14 to 06:14, that is 6 / 1.7 = 3.5 and 11 / 1.7 = 6.5 per green share for that part. Left outside: its opening (23:43 to 00:07, 24.6 min) and the green check's last 11 minutes. Whole-number readings: +6 could be +5 to +7. The advisor's own window, 22:14 to 06:14 (7 and 11 points, S5 9 Dec 07:45), held his work to 22:58.
- A4, A5: not measurable; 9 Dec daytime, the advisor landing work (S5 9 Dec 08:15 to 14:05; its 14:05 line says the A4 window held "my work").
- A6: not measurable; 9 Dec evening with the advisor working until 23:10; only its green check's last 13 minutes fall in a quiet stretch, mixed with C5 and review 4.
- C5: not measurable; only its opening and slice 1 fall in a quiet stretch (mixed with A6 and review 4); slices 2 to 4 and its check ran on 10 Dec daytime with the advisor and the C5 comparison's Opus arm on this account (S5 10 Dec 10:40).
- C5b: not measurable in full. Partial: part of attempt 3, +6 Allowance and +12 Fable (15 Dec 02:14 to 06:14); attempts 1 and 2 ran on 14 Dec afternoon and evening, not quiet.
- C6, B1: not green, so no figure per green share; their sessions fall in non-quiet stretches.

Like machinery (S3 amendment): Flash steps in E1 (A4, A5, A6) have no quiet figure; Flash work in E3 (C6's Flash slices, B1) is not green; no Claude step is green under E3. No like-for-like pair exists.

## C. Measures 2, 3 and 4

### Measure 2, tokens by role (S1)
M = million tokens, all four kinds summed (fresh input, cache read, cache write, output); k = thousand output tokens. Sessions with several roles are split by the difference between their cumulative figures (J7). Session tokens are logged from 9 Dec 10:43; Claude builders' split from 9 Dec 20:46.

| Step | Opus session, all roles | Claude builder | Flash builder | Flash share of the step's tokens, all / output |
|---|---|---|---|---|
| A1, A2, A3, A4a | not reported | one unsplit count per slice only, not comparable | none | 0 |
| A4 | 13.11 M (41.6 k), opening not logged | none | 110.60 M (210.0 k) | 89.4% / 83.5% |
| A5 | 32.72 M (145.3 k); its check role also opened A6 | none | 55.47 M (173.0 k) | 62.9% / 54.4% |
| A6 | 32.86 M (114.3 k) | Fable 63.11 M (375.1 k) | 29.94 M (78.7 k) | 23.8% / 13.8% |
| C5 | 57.95 M (201.4 k) | Fable 112.80 M (694.0 k) | none | 0 |
| C5b | 127.38 M (386.8 k) | Fable 303.36 M (2,029.3 k) | none | 0 |
| C6 | 51.52 M (198.8 k) | Fable 70.50 M (421.9 k) | 90.72 M (280.8 k), slice 4 under-read | 42.6% / 31.1% |
| B1 | 64.83 M (217.7 k) | Opus 39.25 M (171.6 k) | 157.78 M (747.9 k) | 60.3% / 65.8% |

Opus session tokens by role, M: A4 build 2.77, check 10.34. A5 opening 6.05, build 6.56, ruling 2.21, check 17.91. A6 build 7.81, checks 25.05. C5 opening 10.84, build 10.07, ruling 1.66, check 35.37. C5b opening 10.29, build 48.06, rulings 4.15, checks 64.88. C6 opening 19.59, build 10.04, rulings 12.17, check 9.72. B1 opening 10.77, build 22.59, rulings 7.56, checks 23.91.
Builder's share of the tokens in its own build sessions: Flash A4 97.6%, A5 89.4%, A6 91.7%, C6 94.2%, B1 90.3% (attempt 1) and 90.9% (2); Fable A6 92.5%, C5 91.8%, C5b 91.3%, 84.3%, 82.7% (attempts 1 to 3), C6 94.0%; Opus B1 87.0% (attempt 3).
Reviews 4 to 10: 70.64 M (245.7 k), not assigned to steps; reviews 1 to 3 not reported.

### Measure 3, quality (S1, S8)
Per step in table A. Totals of green steps:

| Group | Steps | Shares | Attempts | Slices | Builder min (S1) | Green at first check | Own oracles passed at first check | Confirmed findings (per share) |
|---|---|---|---|---|---|---|---|---|
| Claude, E1 | A1 A2 A3 A4a C5 | 7.6 | 7 (6 if A1's attempt 1 is left out, J4) | 20 | 842.2 | 3 of 5 | 21 of 27 (6 not run) | 9 (1.18) |
| Claude, E2 | C5b | 1.7 | 3 | 11 | 624 | 0 of 1 | 4 of 7 | 1 (0.59) |
| Flash route, E1 | A4 A5 A6 | 4.7 | 4 (3 Flash, 1 Fable) | 6 (4 Flash, 2 Fable) | 243.9 (Flash 133.5, Fable 109.2) | 2 of 3 | 13 of 13 | 4 (0.85); 6 (1.28) with the 2 not checked |

Not green: B1 (Flash route, E3: 3 attempts, 7 slices, 368 min); C6 (mixed: 2 attempts, 4 slices, 249 min).
Exposure (S1 reviews): reviews 1 to 3 read code only, before any Flash step was green (A1 to A4a pieces); reviews 4 to 10 each played three S01 parts (A4's walk, A5's talk, A6's core, C5's or C5b's look) and read five code pieces.

Review findings, checked at the commit named (S8). Confirmed = the quoted lines, strings or names exist there; behaviour not re-run.
- A1, review 1: job queue never fed. src/main.js calls JOBS.due, work and close, never JOBS.add; BANK.alpha never read (780b667c2). Confirmed.
- A1, review 10: hero called Tom. The four quoted src/scenes.js strings and the src/game/kinds/fightx.js lines exist (dc7e205b1). Confirmed.
- A2, review 2: fate() reads s.rivalOffer, its one caller (src/game/crew.js 243) passes none; paidShort is set nowhere; the four econ numbers occur only where defined (57d4aef35). Confirmed.
- A2, review 7: stands, breath, odds referenced only in src/game/fightx.js line 118's rules table (7868a700a). Confirmed.
- A3, review 2: data/tools/validate_data.py reads paper-map.svg and ../temper/tempers.json, neither in the game's data tree (57d4aef35). Confirmed; the three failing checks not re-run.
- A3, review 6: all seven quoted code.law rows exist; law.js tests code.law.owed beside a literal 2 (a3edc88ff). Confirmed.
- A3, review 8: 570 of 1,689 rows are code.* (560 carry src "carried from code at A3"); the three quoted names exist (0795d2b05). Confirmed.
- A3, review 10: "The flat: bedroom (Tom's)" and "Tom's things in" in data/rooms.json (dc7e205b1). Confirmed.
- A4a, review 6: radio texture of four cream circles on a dark face, src/render/maptown.js 278 to 289 (a3edc88ff). Confirmed.
- C5b, review 9: lookAfterSteps and lookStepDue in src/main.js 1462 to 1463 (a3630a1c7). Confirmed; redraw timing not re-run.
- A4, review 4: title page cut. #title in src/index.html carries no data-door mark (2c7214167). Confirmed for the code half; the cut is a picture.
- A4, review 10: a board hides Frank. Picture only; not checked.
- A5, review 4: Sheila not on screen in the talk. Picture and monitor reading; not checked (the quoted hint text exists in src/index.html).
- A5, review 6: src/game/mapstand.js keeps BACK in memory; unstandRoom exists (a3edc88ff). Confirmed.
- A5, review 8: sub() at src/ui.js 262 sets no data-door mark; talkLine() at 611 does (0795d2b05). Confirmed.
- A6, review 5: the pause page ("Paused." in src/design_notes.js) and src/save_screen.js carry no data-door mark (12c2c10d6). Confirmed. A6's green build was the Fable attempt on top of Flash's; counted to the Flash route by the rule.
- Shown, not counted (a verification finding, not a review): A1 finding 2, position-guard breaches found at A2's check 5.

Notes beside measure 3: A1's attempt 1 failure was the verify sessions' tooling (J4). C6 and B1 checks record that they were not blind (S1 sessions hb-20261215-1428-verify, hb-20261215-2241-verify, hb-20261216-0743-verify); no Claude step's check before 15 Dec 11:38 had a blindness rule.

### Measure 4, DeepSeek money (S1 flash.slices, flash_cost.py results)

| Step | Route | US$ booked | Green share | US$ per green share |
|---|---|---|---|---|
| A4 | Flash | 1.0076 (window mixed, priced at peak) | 1.7 | 0.593 |
| A5 | Flash | 0.3270 (0.2313 + 0.0957) | 1.7 | 0.192 |
| A6 | Flash | 0.1638 (attempt 1; Fable rescue 0) | 1.3 | 0.126 |
| Flash route, green | | 1.4984 | 4.7 | 0.319 |
| C6 | Mixed | 0.5069 (0.4248 + 0.0821; slice 4 under-read: 11.9 s of 68 min logged) | not green | none |
| B1 | Flash | 1.2580 (0.2396 + 0.2211 + 0.1436 + 0.2822 + 0.3715); Opus attempt 0 | not green | none |
| Claude-route steps | Claude | 0 | | |

All build Flash slices: US$3.2633. Excluded bookings left out: US$2.00 (C6, S2).

Against his DeepSeek balance readings. No top-up is recorded in the register between 11 Dec 13:58 and 16 Dec 11:22 (S5 14 Dec 08:20: "no DeepSeek top-up yet"); none is known beyond that.

| Window | His drop | Booked | Booked minus drop |
|---|---|---|---|
| 11 Dec 13:58 (US$21) to 16 Dec 11:22 (US$4.68) | 16.32 | build 1.7649 + lane 21.9680 = 23.7329 | +7.41 |
| of which 11 Dec 13:58 to 14 Dec 08:51 (US$11.81) | 9.19 | lane 13.5016 (five flat US$1.00 bookings inside), build 0 | +4.31 |
| of which 14 Dec 08:51 to 16 Dec 11:22 | 7.13 | lane 8.4664 + build 1.7649 = 10.2313 | +3.10 |

Adjustments, each from its source:
- Five lane slices with no token report booked at a flat US$1.00 (S6; S5 14 Dec 08:55). Without them, 11 to 14 Dec: 8.5016 against 9.19, minus 0.69.
- Night SC6 run lane-20261216-0245 booked US$2.7099 by wall clock: S7 counts it as US$0.56; S2 excludes it with lane-20261216-0042 (US$0.04). 14 to 16 Dec: +0.95 with S7's correction, +0.35 with both excluded bookings out.
- The round of 10:49 to 11:33 (US$0.4482) ends after the 11:22 reading; S7 puts about US$0.2 of it after the reading: about +0.15 then.
- Whole window with the flat bookings and the excluded bookings out: 15.983 against 16.32, minus 0.34 (about minus 0.54 with the straddle).
- Known spend not booked, amounts unknown: C6 slice 4 under-read; hb-20261215-1544-build (Flash session, never recorded); lane-20261215-2243 (round never ended, not in S6).
- Before this window, for the green Flash steps: 8 Dec 21:01 balance US$23.20 (S5) to his "$21" at 11 Dec 13:58, a drop of 2.20, against build 1.4984 (A4 to A6) and the C5 comparison's Flash arm 0.42 (S5 10 Dec 15:35): 1.9184 booked, 0.28 unbooked.

## D. This week's Flash lane (S6, S4 lane rows; exclusions applied)

Excluded (S2): lane-20261216-0042 (SB2 and SB6, 0.2 and 0.3 min, US$0.04), lane-20261216-0245 (SC6, 238.3 min, US$2.7099), lane-20261216-0443 and 0642 (SC6 not run), lane-20261215-2243 (never ended, not in S6). SB2 has no kept slice.
Data to flash-lane/lock 72df3d12b (last round 11:34 to 12:08). Checks: the lane's automatic Claude check (Sonnet, through the API) from 14 Dec; C1 to C3 are rounds.

| Job | From | Slices | Min | US$ | Last status | Claude checks |
|---|---|---|---|---|---|---|
| J01 | 11 Dec | 1 | 30.6 | 0.2652 | continue | none |
| J02 | 11 Dec | 3 | 115.3 | 0.4804 | done | none |
| J04 | 11 Dec | 1 | 30.6 | 0.1672 | done | none |
| J05 | 11 Dec | 3 | 110.7 | 0.5925 | continue | none |
| J06a | 11 Dec | 1 | 19.6 | 0.1484 | done, void (S5 11 Dec 17:20) | none |
| J06b | 11 Dec | 1 | 14.4 | 0.1330 | done | none |
| J06c | 11 Dec | 3 | 20.6 | 0.1178 | done | none |
| J06d | 11 Dec | 2 | 49.3 | 0.1656 | done | none |
| J07a | 11 Dec | 1 | 28.3 | 0.2026 | done | none |
| J07b | 11 Dec | 1 | 8.9 | 0.0796 | done | none |
| J07c | 11 Dec | 1 | 21.6 | 0.1521 | done | none |
| J08a | 11 Dec | 1 | 30.6 | 0.1048 | done | none |
| J08b | 11 Dec | 1 | 10.3 | 0.1795 | done | none |
| J08c | 11 Dec | 1 | 11.4 | 0.1771 | done | none |
| J08d | 11 Dec | 2 | 15.7 | 0.2752 | done | none |
| J09a | 11 Dec | 1 | 7.9 | 0.1250 | done | none |
| J09b | 11 Dec | 1 | 7.7 | 0.1059 | done | none |
| J09c | 11 Dec | 1 | 7.2 | 0.1044 | done | none |
| J09d | 11 Dec | 3 | 11.6 | 0.2144 | done | none |
| J09e | 11 Dec | 2 | 14.2 | 0.2851 | done | none |
| J10 | 11 Dec | 3 | 15.8 | 0.1133 | done | none |
| J11 | 11 Dec | 1 | 4.1 | 0.0898 | done | none |
| J12a | 11 Dec | 2 | 10.9 | 0.1199 | done | none |
| J12b | 11 Dec | 1 | 17.9 | 0.1671 | done | none |
| L01 | 11 Dec | 8 | 169.0 | 2.2259 (1.00 flat) | done | none |
| L02 | 11 Dec | 5 | 36.0 | 1.2706 (1.00 flat) | continue (held) | none |
| L03 | 11 Dec | 6 | 82.1 | 1.6302 (1.00 flat) | set aside at its cap | none |
| L04a | 12 Dec | 2 | 28.4 | 0.3133 | done | none |
| L04b | 12 Dec | 2 | 81.4 | 1.2686 (1.00 flat) | done | none |
| L04c | 12 Dec | 2 | 72.5 | 1.0725 (1.00 flat) | done | none |
| L04m | 12 Dec | 3 | 66.6 | 0.3307 | done | none |
| L04n | 12 Dec | 3 | 25.1 | 0.1325 | done | none |
| V01 | 12 Dec | 1 | 42.4 | 0.1558 | done | none |
| V02 | 12 Dec | 1 | 19.9 | 0.1546 | done | none |
| J13 | 12 Dec | 1 | 8.5 | 0.1529 | done | none |
| J14 | 12 Dec | 2 | 67.3 | 0.1330 | done | none |
| J15 | 12 Dec | 1 | 5.2 | 0.0951 | done | none |
| J16 | 14 Dec | 1 | 25.0 | 0.1951 | done | none |
| J16b | 14 Dec | 4 | 58.2 | 0.2046 | done | C1 PARTLY, C2 PARTLY, C3 PARTLY |
| J16c | 14 Dec | 1 | 17.0 | 0.0355 | done | C1 PASS |
| J17 | 14 Dec | 3 | 6.7 | 0.1917 | done | C1 PARTLY, C2 PARTLY, C3 PASS |
| J18 | 14 Dec | 3 | 15.3 | 0.5022 | done | C1 PARTLY, C2 PARTLY, C3 PARTLY |
| J19 | 14 Dec | 2 | 6.3 | 0.1263 | done | C1 PARTLY, C2 PASS |
| J20 | 14 Dec | 3 | 12.7 | 0.2772 | done | C1 PARTLY, C2 PARTLY, C3 PASS |
| J21 | 14 Dec | 3 | 6.7 | 0.1290 | done | C1 PARTLY, C2 PARTLY, C3 PARTLY |
| J22 | 14 Dec | 1 | 2.2 | 0.0411 | done | C1 PASS |
| J23 | 14 Dec | 2 | 4.3 | 0.0847 | done | C1 PARTLY, C2 PASS |
| J24 | 14 Dec | 2 | 21.1 | 0.0582 | done | C1 PARTLY (1 MUST), C2 PASS |
| J25 | 14 Dec | 2 | 4.0 | 0.0613 | done | C1 PARTLY (1 MUST), C2 PASS |
| J26 | 14 Dec | 1 | 17.4 | 0.1196 | done | C1 PASS |
| J27 | 14 Dec | 3 | 14.3 | 0.3071 | done | C1 PARTLY (2), C2 PARTLY (2), C3 PARTLY (1) |
| J28 | 14 Dec | 3 | 6.3 | 0.1287 | done | C1 PARTLY (4), C2 PARTLY (1), C3 PASS |
| J29 | 14 Dec | 1 | 2.5 | 0.0496 | done | C1 PASS |
| J30 | 14 Dec | 3 | 4.5 | 0.0905 | done | C1 PARTLY (2), C2 PARTLY (2), C3 PARTLY (1) |
| J31 | 14 Dec | 2 | 5.7 | 0.1265 | done | C1 PARTLY (2), C2 PASS |
| J32 | 14 Dec | 1 | 6.3 | 0.1294 | done | C1 PASS |
| J33 | 14 Dec | 1 | 6.1 | 0.1573 | done | C1 PASS |
| J34 | 15 Dec | 1 | 0.2 | 0.0141 | done | none |
| SB4 | 16 Dec | 4 | 145.2 | 1.4104 | done | C1 PARTLY (3), C2 PARTLY (5) |
| SC6 | 16 Dec | 5 | 128.7 | 0.7573 | continue | none |
| SB6 | 16 Dec | 2 | 68.9 | 0.6645 | continue | none |
| SF1 | 16 Dec | 1 | 27.0 | 0.2094 | continue | none |

Claude reviews and judges with no DeepSeek cost (API): R09, J06P, J56, R10 to R15.
Totals: DeepSeek US$19.5729 kept (US$19.2181 for rounds started before 11:22), including five flat US$1.00 bookings; US$2.7499 excluded. Claude API credit US$23.35 over 202 calls (critiques, checks, and from 14 Dec 17:00 the shadow checks). The lane runner's own Claude session tokens: 156.9 M over the 87 rounds that logged them; the lane's allowance rate measured at about 0.25 points a lane hour (S5 12 Dec 14:25).
Checks: 20 jobs, 42 rounds: PASS 14, PARTLY 28, FAIL 0. First round PASS 6 of 20 (J16c, J22, J26, J29, J32, J33). Last round PASS 14 of 20; still PARTLY after the last round: J16b, J18, J21, J27, J30, SB4. Shadow checks agreeing with the Sonnet verdict: Opus 14 of 21, Haiku 12 of 19, Fable 8 of 10.
Outcomes recorded in the register: J02's checker not ready for use (S5 11 Dec 16:45); L01 to L03 each 3 of 10 against Saltline (S5 12 Dec 07:45); J05 his pick among four C5 looks and first by the J56 judges' mean place, 1.5 (S5 11 Dec 22:35 and 22:45); SB4 reports B4-O1 to O6 passing twice on both seeds, earlier steps' tests not run (S5 16 Dec 09:45).

## E. Figures not obtained, and judgement calls

Not obtained
- Measure 1 for every step (section B).
- Session tokens before 9 Dec 10:43 (A1 to A4a, A4's opening, reviews 1 to 3): "not reported" in S1.
- Claude builders' token split before 9 Dec 20:46 (A1 to A4a): only one unsplit count per slice, whose basis differs from the split counts (A6's Fable slices: 0.76 M unsplit against 63.1 M split).
- A1's builder minutes per attempt (session minutes shown).
- C6 slice 4's Flash tokens and dollars (under-read in S1).
- hb-20261215-1544-build (C6 attempt 2, Flash): no session line, tokens or dollars.
- Whether the lane task's hourly firings that found no work started sessions overnight on 14 to 15 Dec: not recorded.
- A per-run DeepSeek bill: only balance readings exist.

Judgement calls
- J1 Builder per attempt from attempt_builder and the session lines (S2 note 1). A1's sessions 1 to 12 name no builder field; their model lines say "builder Claude Fable 5.2 at maximum effort". C5b's attempt_builder covers attempt 3 only; the session lines show attempts 1 and 2 on Fable. C6 attempt 1: slices 1 and 2 Fable (session lines of 10 Dec), slices 3 and 4 Flash, restarted on C5b's code (S5 15 Dec 12:12).
- J2 C6 is shown as Mixed: the rule makes a step Flash when its first attempt was Flash; C6's first attempt began on Fable and was finished and failed on Flash. Not green, so it enters no per-share figure either way.
- J3 The exclusions file's own test ("the same test applies to Claude runs") applied to four unlisted no-builder sessions (A4 two, A5 one, C5 one).
- J4 A1's attempt 1 failed because the verify sessions could not make the ready-made start (S5 8 Dec 07:40), which looks like an infrastructure failure under S2's test; it is not listed in S2, so it is shown as recorded, with the alternative count.
- J5 Era boundary: go-straight-on (10 Dec 14:49) as the first efficiency change; C5's last check session claimed at 14:49 is counted in E1.
- J6 Quiet stretches: nights counted quiet unless the register or the commit logs show other Claude work on this account; the second account's runs (a separate account and meter) and the PC's two-hourly reading task are not counted as other work.
- J7 Multi-role sessions split by cumulative difference; hb-20261210-1951-verify treated as cumulative with hb-20261210-1842-build (its note says same session); review 10's figure is its own share, as its note says.
- J8 A6's opening ran inside A5's green check role; those tokens stay with A5.
- J9 Findings counted to the step the review named, checked at the commit current at each review; picture findings marked not checked.
- J10 Both meters shown for measure 1; the rule does not say which one "Claude points" means.
- J11 His "$21" of 11 Dec 13:58 used as exact; the lane window counts rounds started before 16 Dec 11:22.
- J12 The register's 15 Dec 22:18 line says the LOOK-1 check ran "before 1b and 1c" on 67b8a16c4, while its 21:15 line names 67b8a16c4 as LOOK-1b's push; which build the 5-of-9 figure belongs to is not settled here.
- J13 Note 3 below was overtaken at 16 Dec 09:52: his pick 1A replaced the 22:10 "A"; the look goes into the build only once it passes check 8 against F01 at all nine stand-weathers (S5 16 Dec 09:55).
- J14 Scope set by the coordinator from the register's 14 Dec 14:47 decision: interim, no verdict, no recommendation, lane section added.

Side by side for check 8 against F01's floor (note 3): C6 attempt 1, Flash slices 3 and 4 on C5b's base: failed (S1 hb-20261215-1428-verify). LOOK-1 job (Fable, then Opus for LOOK-1c; not a build step): check 8 failed at 5 of 9 views (S5 15 Dec 22:18). LOOK-1's cost: 3 h 37 min, 391 tool calls, 0.71 M subagent tokens; LOOK-1b 74 min; LOOK-1c 48 min (S5 15 Dec 19:50, 21:15, 22:10); no quiet stretch covers them.

## F. notes_for_the_table (S2, verbatim)

- Use each attempt's attempt_builder and the session lines for who built, never a step's planned builder field (B1's reads fable though both attempts ran on Flash).
- B1-O2 was amended during Flash's first attempt (b4531bb6f, flag B-183); the slice spent on it is noted beside B1.
- Check 8 against F01's floor: C6 attempt 1 (Flash) failed it and was failed; LOOK-1c (Fable, then Opus) failed it at 5 of 9 views and was taken into the build with a follow-up (his A of 15 Dec 22:10, on the advisor's recommendation). The table shows both, side by side.
- The night of 15 to 16 Dec is not a quiet stretch: the Opus LOOK-1 check and the advisor ran through it.
