# AUDIT-1-DEEP-forecast-money: the whole-path forecast and money (audit part 2, area 4)

Written on 9 December 2026 by the second account's audit session, on branch pc2/audit-1. The area is the one AUDIT-1-MAP.md section 4 sets. The question: on measured figures, when does each phase end, what does the path cost, and where does it cross the end-2027 and Ultra-price rulings? This file gives facts with their files. Where it recommends anything, it names only the kind of job that would close a gap.

Read whole:
- FABLE-PLAN-1.md, sections 2 to 3.5;
- B12-FORECASTING-METHOD-2026-11-17.md;
- EFFICIENCY-1.md (pc2/efficiency);
- GATE2-SIZING-1.md (pc2/gate2-sizing), section 2;
- EFFICIENCY-PLAN-2026-12.md and its review;
- stage-1-build ae57655bc's build/STATE.json (steps, sessions, fable, flash, readings_used).

Read in part:
- tools/lane/forecast.py (its head and inputs);
- BLUEPRINT-10 (10.1, 10.5, 10.6, 10.10, 10.12) and BLUEPRINT-08 8.12;
- RULINGS.md (the release, 5 to 6 Nov, 8 Nov and 8 Dec lines);
- DECISIONS.md (7 and 8 Dec);
- ADVISOR-COMMITMENTS.md (7 to 9 Dec);
- GUARDS.md (N21, D15);
- wip's order of 7 Dec (n07-3).

## Shortfalls first

1. Ultra's and Max's prices are in no file this session could read. The only record is "Ultra (twice Max, no 5-hour limit)" (ADVISOR-COMMITMENTS.md 8 Dec 10:00). So money is weighed here in allowance points and in the dollar figures the records give, not in his monthly bill.
2. Every forecast below rests on four finished steps and two night readings. forecast.py itself warns below 8 ratios. Each figure is an ESTIMATE unless marked measured.
3. The release plan document, which holds the 7 Dec re-forecast ("release about 2029"), is a claude.ai document. Its markdown copy was owed to production/lane/advisor/release-plan/ with each monthly re-forecast (ADVISOR-COMMITMENTS.md 7 Dec, D45). That folder does not exist on lane-2026-11, so the 2029 figure's working was not checked here.

## The measured figures

All are measured from STATE.json unless marked otherwise.

- Steps:
  - four green (A1, A2, A3, A4a), 5.9 of 100 shares;
  - one red (A4);
  - 56 steps and 94.1 shares left.
- Builder minutes against planned hours, by midpoint, each step's ratio:
  - A1: 341 minutes against 0.9 to 1.4 h, 4.94;
  - A2: 94 against 0.7 to 1.0, 1.84;
  - A3: 38.2 against 0.7 to 1.1, 0.71;
  - A4a: 141 against 0.9 to 1.4, 2.04.
  - Altogether: 614 builder minutes against about 243 planned, 2.5 times.
- Session minutes: 1,036.6, which is 1.69 times the builder minutes. That is m by minutes; 4.7's m is by points.
- Points per session hour, two night readings with only the build running:
  - 2.7, 22:41 to 07:24 on 7 to 8 Dec (EFFICIENCY-1 section 2);
  - 1.6, 22:14 to 06:14 on 8 to 9 Dec, 7 points over 4.4 session hours (ADVISOR-COMMITMENTS.md 9 Dec 07:45).
  - The two differ by about 70%. STATE.json's readings_used is empty, so the build keeps no list of the readings its own projections used.
- Points per green share, all sessions in:
  - 17.3 session hours for 5.9 shares, at 1.6 to 2.7 points an hour, is about 4.7 to 7.9.
  - The narrower check: the 8 to 9 Dec night's 7 points carried most of A4a (1.7 shares, both attempts and both verifications) and review 3, so about 4.4 a share.
  - GATE2-SIZING-1 used 6 to 12, from A1 alone.
- The Fable meter:
  - 50% at 08:14 on 9 Dec, against his line of 95.
  - The measured f is 4.5 to 4.7 Fable points a Fable builder hour (heartbeat.py's line for A4a; ADVISOR-COMMITMENTS.md 9 Dec 07:45), against the plan's 7.
  - It is not what limits the week. The overall meter is (FABLE-PLAN-1.md 3.5).
- Flash:
  - The flash block's cap is US$15 a week, his words of 8 Dec 22:16. slices is empty: no Flash slice had run at ae57655bc. The first was due at 10:42 on 9 Dec.
  - In trial 2, Flash cost US$0.42 outside and US$0.66 of Claude reading for each finished step. Opus cost US$6.32 of Claude, "about 2 Ultra points at most" (ADVISOR-COMMITMENTS.md 8 Dec 19:55).

## Stage 1's end on these figures

Method:
- Builder hours: the 56 open steps' planned midpoints, each times a ratio drawn from the four above, 20,000 runs, seeded (forecast.py's method). P50 154.5 builder hours, P80 166.2.
- Session hours: builder hours times 1.69.
- Points: at 1.6 to 2.7 points an hour, P50 417 to 704 and P80 449 to 758. Checked the other way, 94.1 shares at 4.4 to 8.1 points a share gives 414 to 762.
- With the fix-round quarter (BUILD-METHOD 4.7): P50 522 to 880 points.
- Weeks: the build's share is taken at 40, 55 or 70 points a week, counted from the 14 Dec reset. EFFICIENCY-PLAN estimates 40 to 55; 70 is the 85 stop line less about 15 for every other use.

| Build's points a week | P50, 1.6 an hour | P50, 2.7 an hour | P80, 2.7 an hour |
|---|---|---|---|
| 70 | 7.5 weeks, about 4 Feb 2027 | 12.6 weeks, about 12 Mar | 13.5 weeks, about 18 Mar |
| 55 | 9.5 weeks, about 18 Feb | 16.0 weeks, about 5 Apr | 17.2 weeks, about 13 Apr |
| 40 | 13.0 weeks, about 15 Mar | 22.0 weeks, about 17 May | 23.7 weeks, about 28 May |

- Stage 1 ends between about early February and late May 2027 (ESTIMATE). The middle of the table is mid-March. That agrees with FABLE-PLAN-1's mid-February to late April.
- Not in these figures:
  - the five gates' own sessions and the gate twins on the main account, both still to come;
  - reviews that play stories, rather than read code;
  - a Flash first attempt's effect. If Flash passes first time, it takes builder points off the allowance. If it fails, a Claude attempt follows, so it adds points.

## Findings, ranked by when they would hold the work up and how big they are

1. The Monday choice between Max with Flash and Ultra alone has no measure to stand on, and the records' own figures already lean against Max.
   - Size: one decision of his, from data the build does not log.
   - When: the reset of 14 Dec (DECISIONS.md 8 Dec 20:40, "after the mixed week").
   - His condition: Max plus Flash only "if Flash cuts Claude per step by more than half and Max's 5-hour limit would not stall the build". Ultra is twice Max.
   - What the records allow: the builder is 59% of session minutes (614 of 1,036.6). By the trial's price, an Opus-built step is about 2 points against about 7 to 13 points a step in all (4.4 to 8.1 a share times 1.67 shares a step), about 15 to 27%. Verify (33% of minutes), review and the session that hosts the builder stay on Claude (DECISIONS.md 8 Dec 20:33).
   - So the cut is at most about three fifths, and that is only if every Flash first attempt passes and the hosting session costs nothing. On the trial's price it is about a quarter. Either way it is near or under his line of a half before any failed Flash attempt is rebuilt by Claude.
   - The measure that would settle it is a session's own points, and every session line says "not reported" (AUDIT-1-EFFICIENCY-LESSONS item 9).
   - Max's 5-hour limit is untested against hourly firings round the clock.
   - Kind of job: data. Readings marked build only, split by role (build with Flash, verify, review) for the mixed week's Flash steps, against this week's Claude steps. Plus his decision on 14 Dec.
2. The Flash cap stands with no lapse, so from 14 Dec it sits on top of Ultra's price.
   - Size: up to US$15 a week, against his ruling.
   - When: 14 Dec.
   - Evidence:
     - RULINGS.md 8 Dec: "never on top".
     - The mixed week was priced as "about US$5 to 15 once" (DECISIONS.md 8 Dec 20:40).
     - The cap words say "for now but after the first week we'll decide" (STATE.json flash.cap_words).
     - The register records it as standing, with no week lapse (ADVISOR-COMMITMENTS.md 9 Dec 08:58).
     - At trial 2's US$0.42 a step, Flash for all 56 open steps would cost about US$24 at first-pass success (ESTIMATE). The money is small; it is the ruling it crosses.
   - Kind of job: his decision, already owed after the first week (finding 1).
3. Nothing joins stage 1's measured pace to the rest of the path, and the tool that would cannot read the build.
   - Size: small.
   - When: the 1 February check, and gate 2.
   - Evidence: forecast.py reads production/time-log.jsonl and a plan file of item codes (its head). STATE.json already holds what it needs for every step: planned_hours, builder_minutes, status.
   - No weekly points-per-green-share line exists as a tool output. EFFICIENCY-PLAN's "Weekly measure (on the tracker)" is prose.
   - The release plan document's 2029 figure predates every measured step.
   - Kind of job: tooling. forecast.py, or a sibling, reads STATE.json's steps and the build-only readings and writes P50 and P80 for stage 1 and for stages 2 and 3 at the measured cost per share, each Monday. Also data: the D45 markdown copy into production/lane/advisor/release-plan/.
4. The browser prototype ends, on measured cost, between about June 2027 and mid-2028. Unreal is meant to fill 2027 beside it, and nothing says which share of the week pays for Unreal.
   - Size: the largest open question on the path.
   - When: now, for the Monday re-plan.
   - Evidence:
     - Stages 2 and 3 in full are 215 to 236 shares (GATE2-SIZING-1 section 2). At the measured 4.4 to 8.1 points a share with the fix-round quarter, that is about 1,180 to 2,390 points: 17 to 60 weeks at 40 to 70 points a week, after stage 1 (ESTIMATE).
     - With stage 1's end above, the browser stages end between about June 2027 and mid-2028. The middle (55 a week, 6.2 a share) is about 30 to 33 weeks after mid-March, so about October 2027.
     - Option B (only what is new, 129 to 175 shares) takes off about a quarter to two fifths.
     - His words of 7 Dec 16:16 give "a full year for UE" in 2027 (DECISIONS.md). Unreal therefore runs beside the browser stages for most of 2027. The weekly allowance is one (EFFICIENCY-PLAN review finding 6, "say which share pays", still unanswered).
     - The Unreal year is unsized (AUDIT-1-DEEP-unreal.md).
     - Stage 2 cannot start at stage 1's end unless its design is ready (STAGE2-READINESS-1: eleven gaps).
   - Kind of job: data. A whole-path forecast in one unit, points a week, with stage 2's design, the loops, friends' play, the Unreal year and release work each priced as a range or marked unpriced, as the EFFICIENCY-PLAN review's finding 5 asked. Plus his decision on the share Unreal takes.
5. The 1 February rule has a measure now but no line that computes it, and it still disagrees with "scope last".
   - Size: small for the measure. His decision for the rule.
   - When: 1 February 2027.
   - Evidence:
     - RULINGS.md 5 to 6 Nov: "If cost per piece has not clearly fallen by 1 February, scope moves, never quality".
     - The release line of 7 Dec: "efficiency and method adjust first, scope last".
     - The cost per green share fell from about 12 (A1, EFFICIENCY-1, with its lost start) to about 4.4 (A4a, ESTIMATE). A1's cost includes the harness faults, so the fall is partly a one-off.
     - The map's section 3.2 already lists the rule's conflict among his owed decisions.
   - Kind of job: data (a weekly cost-per-share series from finding 3), and his decision on which rule stands.
6. The two night rates differ by 70%, and every date above moves with them.
   - Size: small.
   - When: this week's readings.
   - Evidence: 2.7 and 1.6 points a session hour, as above. readings_used is empty in STATE.json. The two-hourly reading task gives Fable and overall rows, but only the advisor's morning post marks a night as build only (ADVISOR-COMMITMENTS.md 8 Dec 09:40).
   - Kind of job: data. Each build-only stretch written into STATE.json with its session hours, so the rate is a series, not two points.
7. Other money on the path is small, but one item lapses this week and two have no owner.
   - Size: small.
   - When: 11 Dec, then the loops.
   - Evidence:
     - About US$190 of API credit lapses about 11 Dec. The PC finished the job meant to spend it (n07-3, gun and fist feel) on 7 Dec, and the PC stopped on 8 Dec 09:41. No record gives the balance left.
     - The monthly API credit's rule ("$200, lapsing about the 11th"; scripted checks and bulk text, never reviews or the gate) is in RULINGS-ENFORCED.md on wip only. The cloud build has no path to that credit, though its mechanical checks are the kind the rule names.
     - Live talk is built after stage 3 on his PC, with his key capped at US$5 an evening for friends (BLUEPRINT-08 8.12.1, RULINGS 4 Oct). At release it runs on the studio's server (8.12.1, ruling of 24 Sep), with no cost per copy in any record.
     - Price, demo and updates are decided after the prototype (BLUEPRINT-10 10.12). Company, tax and name search are his alone (10.10).
     - Whether the game's own talk calls count in the 8 Dec "total AI spend" is not said.
   - Kind of job: his decision on what the 8 Dec ruling covers, and research to price live talk per copy before the loops.

## What this means for the question

- On measured figures stage 1 ends about February to May 2027, and the three browser stages about June 2027 to mid-2028. The middle of both ranges is mid-March and about October 2027.
- That is before any Unreal work unless Unreal runs beside it on the same allowance, and the Unreal year has no size.
- It crosses his end-2027 ruling unless one of these happens:
  - the cost per share keeps falling well below 4.4;
  - the build's weekly share rises towards 70;
  - more capacity is added (his second account was "maybe later", 8 Dec 10:00);
  - option B or another scope lever is taken. Scope comes last by his ruling, and the docks are cut first by his map line.
- It crosses the Ultra-price ruling in one place now, the standing Flash cap after 14 Dec, and in one place possibly, Max with Flash chosen without the "more than half" measure.
- Nothing here needs him before Monday except the Flash and plan choice he already set for after the mixed week.
