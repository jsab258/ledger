# GATE2-SIZING-1: how big stages 2 and 3 are, for his gate 2 decision

Written 8 December 2026 by the second account's fifth run (ACCT2-NIGHT-4, job J), on branch pc2/gate2-sizing from lane-2026-11 at 8c578232f. Facts and figures only, with no recommendation: the advisor brings them to him at gate 2 (after C16; production/lane/advisor/RUNWAY.md, gate 2 row).

The decision at gate 2: stages 2 and 3 built in the browser in full (option A), or only what is new there, the deepened systems and key story scenes judged in play, with the rest going straight into Unreal (option B). RULINGS.md, 25 November, sets the three stages in playing order and says each ends playable from the ferry, judged by its stories, moments and guards.

Every figure is taken from a record named beside it, or worked out from one and marked ESTIMATE. Sources: BUILD-PLAN.md (30 November; every hour in it is itself an estimate), STAGES.csv (806 rows), BUILD-METHOD.md sections 4.1, 4.7, 4.8 and 5, COVERAGE-1.csv (641 lines), EFFICIENCY-1.md (branch pc2/efficiency, 8 December, from STATE.json as fetched at about 17:00), stage-1-build's build/STATE.json at 2b0984cb5, the story lane's scene headers (production/lane/story/paper/scenes/HEADERS.md) and RULINGS.md.

## Shortfalls first

1. Stages 2 and 3 have not been cut into steps, so they have no shares. Shares exist only for stage 1 (100, over 60 steps). Every share figure below for stages 2 and 3 is an ESTIMATE, made by one stated rule.
2. The cost per green share rests on one green step and one night's rate (EFFICIENCY-1 section 2 says so itself). By 2b0984cb5, two steps are green (A1 and A2, 2.9 shares).
3. From A4a the builder may be DeepSeek V4.1 Flash (his pick A of 8 December 20:33). Its cost is in dollars, outside the Claude allowance, so a figure in allowance points per share will stop measuring the whole cost of a share once Flash builds. No Flash slice has run.
4. Option B is not defined in a record beyond the gate 2 row's words. The sizing of it below rests on one reading of "only what is new", stated with it.

## 1. Stages 2 and 3 against stage 1, in the plan's own units

| | Stage 1 | Stage 2 | Stage 3 |
|---|---|---|---|
| Span of play (BUILD-PLAN sections 2 to 4) | the ferry on Monday evening to Wednesday night of week one | Wednesday night of week one to the end of week two | week two to the close, about 20 hours of play |
| Stories (STAGES.csv, kind play story and new play story) | 15: S01 to S09, N01 to N06 | 24: S10 to S24, N07 to N15 | 17: S25 to S36, N16 to N20, plus S13's third run |
| Guards S37 to S41 (stage "1,2,3") | run over every stage's stories | the same | the same |
| STAGES.csv rows of that stage alone | 474 | 162 | 125 |
| Rows built light in stage 1 and deepened later ("1,2" and "1,3") | built in stage 1 | 31 (27 blueprint parts, 4 combat parts) | 6 (5 blueprint parts, 1 combat part) |
| Blueprint parts (STAGES.csv) | 276 | 83 | 86 |
| Combat parts (STAGES.csv) | 20 | 9 | 3 |
| His decisions placed in the stage | 9 | 16 | 13 |
| Signature moments | 3 | 5 | 2 |
| Data files | 35 | 10 | 0 |
| Systems built or deepened (BUILD-PLAN's lists) | the foundation and the first-week systems | 15 | 10 |
| Steps and shares | 60 steps, 100 shares (BUILD-METHOD section 5) | not cut | not cut |
| First of its kind against volume | 42 steps, 74.1 shares first; 18 steps, 25.9 shares volume (2.5 of them the A2 and A3 trial) | not marked | not marked |
| Builder hours, estimate | 33 to 50 (BUILD-PLAN, stories, plumbing and the foundation); 52 to 81 once cut into steps with the labs, the look, the gunfight rules and the radio (BUILD-METHOD section 1 point 2) | 41 to 68 (BUILD-PLAN: 24 stories at 90 to 150 minutes, 36 to 60, and plumbing 5 to 8) | 30 to 50 (BUILD-PLAN: 18 runs at 90 to 150 minutes, 27 to 45, and plumbing 3 to 5) |
| Finish-line runs, re-runs and fixes, estimate (BUILD-PLAN) | 8 to 14 hours | 10 to 16 hours, with stage 1's 15 stories re-run twice | 10 to 15 hours, with stages 1 and 2's 39 stories re-run twice |
| Rows with an Unreal need (STAGES.csv, stage field naming the stage) | 60 of 516 (7 expensive) | 11 of 198 (3 expensive) | 2 of 136 (none expensive) |

The 15 systems stage 2 deepens (BUILD-PLAN section 3): the reaction chain in full; police and custody; the combat system; break-ins, lifts and the fence; tails; injury and mending; hiding and being seen; car chases and car harm; holding a person (G17); fire (G18); courting (G06); the town's reading in price and greeting (G26); the brain switch; outside bodies acting on their own (R13); town-wide states (R16).

The 10 stage 3 deepens (BUILD-PLAN section 4): crew and orders; the firm, fronts, purchase and the wash per front; three rivals and their ladders; reputation heard in names; guns and the dial; hold-ups; the Act II beats and the sit-down; the inspection week; the three endings and the walk-out; the rules running on after the close (G27).

Stage 1 grew when it was cut into steps: STAGES.csv gives it 516 rows (474 alone, 42 shared); COVERAGE-1.csv has 641 lines (46 "added after STAGES", 29 lab drills and the 50 core verbs among them); its builder estimate went from 33 to 50 hours to 52 to 81.

### What stage 1 builds that stages 2 and 3 reuse

- The foundation, with the whole game's data shape (BUILD-METHOD 4.1, records just in time): the save with content versions and the seed (A6); the sight and sound map, G12 (B6); the deed record (C3); cash as a thing, R10 (C8); things with owners, G13 (C11); the ledger of obligations, G04 (C17); ties, G08 (C18); the town's reading per person, G26, and the seven memory slots (C19).
- BUILD-PLAN section 11: stage 2 needs from stage 1 the foundation data (things, ties, reading, the sight and sound map, the deed record), the saves S08, S09 and S09 day, the talk reader with every act, the Ledger's pages and one seed in the save. Stage 3 needs from stage 2 the reaction chain and police in full, the combat system, holding, the town's reading in prices and greetings, the saves S21 to S24 and courting's steps.
- The 37 rows built light in stage 1 and deepened later (31 for stage 2, 6 for stage 3), among them the 28 parts under 24 of the 50 core verbs (his ruling of 3 December; COVERAGE-1-NOTES section 4).
- The labs (phase B, 19.5 shares): the fight ring's knife is "lab only, town in stage 2" (LAB-RING-KNIFE, CS-06, 1.3.6, at B5); the gun range's firearms are "lab only, town in stage 3" (CS-23, RT-10, 1.3.10, at B8). The gunfight rules of B8 to B8c (armed men, cover, crews, flanks, the hunt) are built in stage 1, in the game's own code.
- The harness, the build tools and the ready-made start, built once.

## 2. Each option's cost in weeks

### The rule used for shares (ESTIMATE)

Stage 1's builder work in BUILD-PLAN (33 to 50 hours) became 100 shares when it was cut into steps. Stages 2 and 3 are taken to grow the same way, low end with low end and high end with high end, since the same estimate made all three:
- stage 2: 41 / 33 x 100 = 124 shares, to 68 / 50 x 100 = 136;
- stage 3: 30 / 33 x 100 = 91 shares, to 50 / 50 x 100 = 100.

### The cost per share used

EFFICIENCY-1 section 2: about 12 allowance points a green share on the overall meter (A1's 450 session minutes at 2.7 points a session hour, for 1.7 shares), and about 6 without the minutes lost to the missing ready-made start. Both are ESTIMATES resting on one step. Weeks are points over 85 a week, the most the build has (BUILD-METHOD 4.7). BUILD-METHOD 4.7 adds a quarter for fix rounds; the weeks are given without it and, in the last column, with it.

### Option A: stages 2 and 3 in the browser in full

| | Shares (ESTIMATE) | Weeks at 6 a share | Weeks at 12 a share | With the fix-round quarter, lowest to highest |
|---|---|---|---|---|
| Stage 2 | 124 to 136 | 8.8 to 9.6 | 17.5 to 19.2 | 11.0 to 24.0 |
| Stage 3 | 91 to 100 | 6.4 to 7.1 | 12.8 to 14.1 | 8.0 to 17.6 |
| Both | 215 to 236 | 15.2 to 16.7 | 30.4 to 33.3 | 19.0 to 41.6 |

For scale, stage 1's 97.1 shares not yet green at 2b0984cb5 come to 6.9 weeks at 6 a share and 13.7 at 12, before the fix-round quarter (worked the same way).

### Option B: only what is new in the browser, the rest straight into Unreal

The reading used: the browser builds each deepened system with one story that proves it, plus the plumbing; the other stories are built first in Unreal. Two ends, both ESTIMATES:
- low: the share of stories that carry a deepened system, one story a system: 15 of 24 for stage 2 (62.5%), 10 of 18 runs for stage 3 (55.6%);
- high: stage 1's own share of first-of-its-kind work, 74.1% (BUILD-METHOD section 5's marks).

The key scenes judged in play are inside these figures only where a proving story carries them (see section 3).

| | Shares (ESTIMATE) | Weeks at 6 a share | Weeks at 12 a share | With the fix-round quarter, lowest to highest |
|---|---|---|---|---|
| Stage 2 | 78 to 101 | 5.5 to 7.1 | 11.0 to 14.2 | 6.9 to 17.8 |
| Stage 3 | 51 to 74 | 3.6 to 5.2 | 7.1 to 10.5 | 4.5 to 13.1 |
| Both | 129 to 175 | 9.1 to 12.3 | 18.1 to 24.7 | 11.4 to 30.9 |

Option B's browser weeks are 26% (high ends) to 40% (low ends) fewer than option A's on these figures. The stories it leaves out are not removed: their building moves to Unreal, whose cost per story no record measures.

### What each option leaves untested before Unreal

Option A:
- The 13 rows of stages 2 and 3 with an Unreal need (STAGES.csv): 11 in stage 2, 3 of them expensive; 2 in stage 3. BUILD-PLAN's top names the expensive kinds as two-body contact, layered clothing, crowds and fire.
- Speech: voices are his casting and later (BUILD-PLAN's top; BUILD-METHOD 4.13).
- Play by people other than him and the bots: RULINGS 21 November, his friends play once the browser evening meets the measured bar.

Option B, in addition:
- The stories left out of the browser: on the low reading, 9 of stage 2's 24 stories and 8 of stage 3's 18 runs; on the high reading, about a quarter of each stage's work.
- The finish line as BUILD-PLAN fixes it, which needs every story of the stage built: each story run twice; the earlier stages' stories re-run twice on the new build; chaos play (140 schemes in stage 2, 175 in stage 3); the experience measures for weeks one and two; the blind questions plus 40 fresh; the style bots N15 and N18 by pad alone; stage 3's six style playthroughs to the end by pad alone and his two combination tests, N19 and N20.
- The chain of saves: most stage 2 stories start from "S09 day", but S11 starts from S10, S13 from S12, S22 from S21 and S23 from S22, and stage 3 starts from S21 to S24 and "S23 take it over" (BUILD-PLAN sections 3, 4 and 11). A story built only in Unreal leaves the browser without the saves that later stories start from.
- RULINGS 25 November: each stage ends playable from the ferry. Under option B, stages 2 and 3 would not end playable from the ferry in the browser.

## 3. What cannot be sized yet, and what stage 1's next weeks will tell

Cannot be sized yet:
- Stages 2 and 3 in steps, shares and marks: they are not cut, and have no coverage file. Stage 1 grew by about a quarter in rows (516 to 641) and by about 1.6 times in builder hours when it was cut.
- The first-of-its-kind share of stages 2 and 3: no step of theirs is marked.
- Which of the story lane's key scenes fall in which stage. HEADERS.md has the 23 key scenes (35 scene files with the rounds' additions), each with a "Ready when" line; BUILD-PLAN gives stage 1 the first-hour scenes 01 to 06, and no record places the others by stage.
- The cost per share under the Flash builder (shortfall 3), and how the allowance's points and DeepSeek's dollars are to be added up.
- Unreal's cost per story, which option B moves work to.
- The real size of fix rounds: none has run.

What the next weeks of stage 1 will tell (BUILD-METHOD 4.7's rows):
- The Opus trial (A2 and A3 against A1 and A4): whether volume steps go to Opus, which changes the cost of volume work.
- Points per green share over more steps, and the overhead multiplier m from gate 1.
- The first full story at C4 (S01 whole): BUILD-METHOD gives the first real forecast there, before gate 2.
- The first stories of phase C, the nearest thing stage 1 has to stage 2's story-by-story work: C1 to C34 are 59.8 shares.
- The Flash week (pick A): dollars per green share beside points per green share.
- Gate 1's cost, and what the labs (B1 to B9) cost, since the knife and the guns built there are reused in stages 2 and 3.
