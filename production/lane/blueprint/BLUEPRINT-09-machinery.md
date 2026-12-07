# BLUEPRINT 09: The machinery

Part of the LEDGER blueprint; the index, the rules of reading and the conflicts are in BLUEPRINT.md. How the game is made: Kiln, the art pipeline, one simulation, the port, tests, records.

Each entry: how it works; its standard and test; the source of the standard; its status; its coverage row. Conflicts are numbered C-nnn and listed in BLUEPRINT-11-conflicts-and-gaps.md.


## 9.1 Kiln

His clothing pipeline, then props, vehicles, buildings and people modules.
- Prior research: research/fabric-targets: measured KES values exist for only nine mixed fabrics (PMC8584912), e.g. wool 161.8 g/m2, Cusick drape 0.319; research/game-clothing-pipeline: Epic's outfit route wipes hand weights (tears at armpit and upper thigh).

### 9.1 Kiln

- How it works: His clothing pipeline, then props, vehicles, buildings and people modules. Paused now: after the Marvelous export, Kiln, hair and the crowd wait for the browser prototype's evening, and no Unreal work runs until the prototype is done (RULINGS 20 and 21 Nov).
- Standard: Three proofs before any other module (18 Nov): held-back garments pass; Ron walks the packaged game in a Kiln outfit; a garment costs a fraction of the old route Test: Kiln v1 checklist; held-back jobs
- Source: RULINGS 13, 14, 18 Nov (machinery: not met by the player; no coverage row). Designed in: Kiln design note; KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.1.1 Drape

- How it works: A stage of the Kiln-to-game chain (KILN-TO-GAME-PLAN-2026-11-17).
- Standard: The plan's stage check Test: the plan's stage check
- Source: KILN-TO-GAME-PLAN-2026-11-17 (machinery: not met by the player; no coverage row). Designed in: KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.1.2 Kiln-to-game adapter

- How it works: A stage of the Kiln-to-game chain (KILN-TO-GAME-PLAN-2026-11-17).
- Standard: The plan's stage check Test: the plan's stage check
- Source: KILN-TO-GAME-PLAN-2026-11-17 (machinery: not met by the player; no coverage row). Designed in: KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.1.3 Garment mesh chain (weld, retopology, layout, bake)

- How it works: A stage of the Kiln-to-game chain (KILN-TO-GAME-PLAN-2026-11-17).
- Standard: The plan's stage check Test: the plan's stage check
- Source: KILN-TO-GAME-PLAN-2026-11-17 (machinery: not met by the player; no coverage row). Designed in: KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.1.4 Skinning and pose tests

- How it works: A stage of the Kiln-to-game chain (KILN-TO-GAME-PLAN-2026-11-17).
- Standard: The plan's stage check Test: the plan's stage check
- Source: KILN-TO-GAME-PLAN-2026-11-17 (machinery: not met by the player; no coverage row). Designed in: KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.1.5 Import to Unreal

- How it works: A stage of the Kiln-to-game chain (KILN-TO-GAME-PLAN-2026-11-17).
- Standard: The plan's stage check Test: the plan's stage check
- Source: KILN-TO-GAME-PLAN-2026-11-17 (machinery: not met by the player; no coverage row). Designed in: KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.1.6 Packaged wear film and gate

- How it works: A stage of the Kiln-to-game chain (KILN-TO-GAME-PLAN-2026-11-17).
- Standard: The plan's stage check Test: the plan's stage check
- Source: KILN-TO-GAME-PLAN-2026-11-17 (machinery: not met by the player; no coverage row). Designed in: KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.1.7 Bend-back for posed bodies

- How it works: A stage of the Kiln-to-game chain (KILN-TO-GAME-PLAN-2026-11-17).
- Standard: The plan's stage check Test: the plan's stage check
- Source: KILN-TO-GAME-PLAN-2026-11-17 (machinery: not met by the player; no coverage row). Designed in: KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.1.8 Cloth hand-off in game (Chaos, for skirts)

- How it works: A stage of the Kiln-to-game chain (KILN-TO-GAME-PLAN-2026-11-17).
- Standard: The plan's stage check Test: the plan's stage check
- Source: KILN-TO-GAME-PLAN-2026-11-17 (machinery: not met by the player; no coverage row). Designed in: KILN-TO-GAME-PLAN
- Status: machinery. Coverage row: none (group 9 is not met by the player).

## 9.2 Art pipeline

MetaHuman casting, Blender kits, the asset plan, the catalogue.
- Prior research: research/faster-builds: last five packaged builds mean 39.7 min (compile 5.0, imports 6.8, cook, stage, pak and archive 15.6, copy 1.3, tests 10.3); research/asset-checks: before-counts for 10 pieces, 72 gate rounds, 257 reviews, 64 FAILs.

### 9.2 Art pipeline

- How it works: MetaHuman casting, Blender kits, the asset plan, the catalogue.
- Standard: Every asset family follows the asset plan (3 Oct); reuse first Test: catalogue line per asset
- Source: RULINGS 3 Oct; CLAUDE.md (machinery: not met by the player; no coverage row). Designed in: asset plan; CATALOGUE
- Status: machinery. Coverage row: none (group 9 is not met by the player).
- His ruling of 24 Nov: printed things read close (map, fare book, letters, paper, signs, boards) get a final 2026 look as 2D before Unreal, the paper map first (his sample after Monday; the rest only if it passes).

## 9.3 One simulation

The C# Core as source of truth, its C++ port in Unreal, its browser build in the prototype; one set of goldens.


### 9.3 One simulation

- How it works: The C# Core as source of truth, its C++ port in Unreal, its browser build in the prototype; one set of goldens.
- Standard: The port matches the C# goldens; 102,949 browser rows matched (19 Nov); town simulation frozen until C#'s replaces the prototype's Test: CoreTests, Soak, SaveChaos, PerceptionGolden, StrangerTest; goldens identical
- Source: canon OPEN 1; RULINGS 18-19 Nov; advisor 249 (machinery: not met by the player; no coverage row). Designed in: ONE-SIM-METHOD-2026-11-19
- Status: machinery. Coverage row: none (group 9 is not met by the player).

## 9.4 Prototype to Unreal port

Each system proved in the prototype ported under the same tests (money, debts, jobs, fights, talk).


### 9.4 Prototype to Unreal port

- How it works: Each system proved in the prototype ported under the same tests (money, debts, jobs, fights, talk).
- Standard: Unreal ports its money, debts, jobs, fights and talk under the same tests (ruling 18-19 Nov; ONE-SHOT-PORTING.md) Test: same tests pass in both
- Source: RULINGS prototype line; advisor 254 (machinery: not met by the player; no coverage row). Designed in: ONE-SHOT-PORTING.md (to be written)
- Status: machinery. Coverage row: none (group 9 is not met by the player).

## 9.5 Testing and gates

The clumsy-player bot, scripted tests, the AI hands-on session, the panel of eight, the nightly packaged walk, the publish gate.
- Prior research: research/qa-practice and research/packaged-game-testing: a pass is the packaged build the player launches; start-up check after every package, scripted golden path with real key presses, long runs, AI free play, free tools only.

### 9.5 Testing and gates

- How it works: The clumsy-player bot, scripted tests, the AI hands-on session, the panel of eight, the nightly packaged walk, the publish gate. Monday after the reset, first, AI players play the blueprint on paper, briefed by the advisor, with no PC work (his ruling of 24 Nov, advisor 371). The style bots play one whole run per style by pad alone as a stage test (his pad ruling of 25 Nov 22:21, RULINGS on wip advisor 399 and the 25-27 Nov finish-line line): no typed line, every act from suggested lines and the act menu (3.6.6), offline as well as online (3.6.6's written-floor bar, 2b.8); a style that cannot reach its endings by pad fails the stage (the finish lines' all-must-pass rule, BUILD-PLAN section 2). Stage 1 runs the ghost (N06) and N02 (every act by pad); stage 2 the talker (N15); stage 3 the schemer (N18) and all six style playthroughs to the end, each by pad alone (BUILD-PLAN sections 2 to 4).
- Standard: DESIGN §19; a play build reaches him only with a publish-gate pass and a known-issues note Test: gate.py passes; nightly walk report
- Source: DESIGN §19; RULINGS 18 Nov; 24 Nov (advisor 371, the paper playthrough) (machinery: not met by the player; no coverage row). Designed in: DESIGN §19; tools/lane/gate
- Status: machinery. Coverage row: none (group 9 is not met by the player).
- Checkers proven (production/lane/checkers/CHECKERS-PROVEN.md, 23 Nov): mended checkers caught 11 of 17 planted faults, and on 14 fresh faults 4 for certain (29%), so plan on about a third. What slips: faults off the scripted path, checks that read the game's records instead of what is drawn or heard, repeated lines, a talk nobody reaches, half-solid props, a camera fault in an unvisited room. Rule carried to the giant prompt: a check counts only when it passes twice and off its path; the list of what already fails comes from two runs; a go also needs no new blocker from the other checkers.
- Checkers proven, for the giant prompt: every menu, the title screen and every box worked by keys alone (today's title screen takes none after Save and quit); the test hook kept by name; sounds recorded only when they play and the drawn head's turn readable; hidden twins replay each playthrough check a second time, by another route, after Save and Continue, and at night (the twin column for S01 to S41); and the faults the AI players found in today's build (CHECKERS-PROVEN section 'Faults the AI players found').
- Landscape lessons (production/research/lane/ai-games-landscape/LESSONS-2026-11-24.md, 23 Nov): copy now, best first: a feature census after every loop (every part's test re-run, dropped features shown); a reviewer reading a played evening's transcript against the casting sheets; many scripted playthroughs per loop (they catch soft locks, not quality); outside players on the first playable. Costs unpriced. His loop ruling of 23 Nov already names the census and the played evening read.
- Story needs (measure): the checker that logs every choice point, replays the other option from a snapshot and counts full moments and near misses per evening over five seeded evenings (EMERGENT-MEASURE sections 4 and 5). Partly covered: the bot, tester and panel exist; the replay checker and the moment report are missing.

## 9.6 The tuning table

One home for every number the browser, the Core and Unreal are tuned from.


### 9.6 The tuning table

- How it works: One home for every number the browser, the Core and Unreal are tuned from.
- Standard: Every rule's number in one table (DESIGN §19; Study 13) Test: S: no magic number outside the table
- Source: DESIGN §19 (machinery: not met by the player; no coverage row). Designed in: prototype rules.js
- Status: machinery. Coverage row: none (group 9 is not met by the player).
- Clock, 24 Nov: the clock's row in this table is 120 real seconds a game hour (48 real minutes a day), his ruling, replacing 60; the value lives here once and every system reads it (7.13). Conflicts settled: C-307.
- Data (run 5): exact values in production/lane/blueprint/data/tune.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 9.7 Records and guards

Doc caps, approvals, retention, git size guard, content and canon gates.
- Prior research: research/disk (16 to 17 Nov): F: 119.5 GB with 22.4 GB free against the 20 GB floor, held by the MetaHuman project 21.2 GB, gate pictures 14.3 GB, garments 7.1 GB.

### 9.7 Records and guards

- How it works: Doc caps, approvals, retention, git size guard, content and canon gates.
- Standard: CLAUDE.md Records and Builds Test: guards run on every commit
- Source: CLAUDE.md (machinery: not met by the player; no coverage row). Designed in: tools/
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.7.1 Licence and terms record

- How it works: The allowlist and THIRD-PARTY.md: every source's licence recorded; decided by the sessions (19 Nov).
- Standard: The allowlist is law; licences never go to him (19 Nov) Test: every shipped file on the allowlist
- Source: CLAUDE.md; advisor 252 (machinery: not met by the player; no coverage row). Designed in: license-allowlist.md
- Status: machinery. Coverage row: none (group 9 is not met by the player).

### 9.7.2 Recipe and handover

- How it works: RECIPE.md and the handovers, so the method survives without the history.
- Standard: RECIPE rewritten each phase; monthly cold re-run (18 Nov) Test: monthly cold re-run judged by the gate
- Source: RULINGS 9, 18 Nov (machinery: not met by the player; no coverage row). Designed in: RECIPE.md
- Status: machinery. Coverage row: none (group 9 is not met by the player).

## 9.8 Talk bench

Choosing talk and voice models by the kind of moment, re-checked monthly.


### 9.8 Talk bench

- How it works: Choosing talk and voice models by the kind of moment, re-checked monthly.
- Standard: D48; monthly from 7 Dec, three candidates at most Test: bench scores
- Source: RULINGS 1 Oct, 12 Nov (machinery: not met by the player; no coverage row). Designed in: RULINGS
- Status: machinery. Coverage row: none (group 9 is not met by the player).

## 9.9 Feel measurement

Measuring sheets for driving and the other felt verbs and activity shares, from footage, outside only.


### 9.9 Feel measurement

- How it works: Measuring sheets for driving and the other felt verbs and activity shares, from footage, outside only.
- Standard: DRIVING-MEASUREMENT-METHOD: five samples a number, two independent measurers, clips played never downloaded Test: two measurers agree within the sheet's tolerance
- Source: DRIVING-MEASUREMENT-METHOD-2026-11-19; advisors 255 to 257 (machinery: not met by the player; no coverage row). Designed in: DRIVING-MEASUREMENT-METHOD; FEEL-MEASUREMENT-METHOD-2026-11-20 (pending)
- Status: machinery. Coverage row: none (group 9 is not met by the player).

## 9.10 Plan, forecast and spend

The dated plan, forecasts, hour coding, allowances and caps; a new system placed in PLAN.md first.


### 9.10 Plan, forecast and spend

- How it works: The dated plan, forecasts, hour coding, allowances and caps; a new system placed in PLAN.md first.
- Standard: No new system before its place in PLAN.md (29 Sep); re-plan from measured pace (19 Nov H3 A) Test: Monday audit
- Source: RULINGS; advisor 241 point 2 (machinery: not met by the player; no coverage row). Designed in: PLAN.md; order ledgers
- Status: machinery. Coverage row: none (group 9 is not met by the player).

## 9.11 Reference studies and re-checks

The 18 studies, unreached sources, re-checks (Study 17 review, GTA VI after a month).
- Prior research: research/egress-allowlist: the cloud container reached few sites (gateway 403 to CONNECT); the lesson is the rule 'what the cloud cannot reach is researched from this PC'.

### 9.11 Reference studies and re-checks

- How it works: The 18 studies, unreached sources, re-checks (Study 17 review, GTA VI after a month).
- Standard: Research method (13 Oct): primary sources, dated, unreached listed Test: a fresh reviewer per study
- Source: CLAUDE.md research method (machinery: not met by the player; no coverage row). Designed in: aaa-reference studies
- Status: machinery. Coverage row: none (group 9 is not met by the player).
- Story judge (production/lane/story/judge/JUDGE-PROVEN.md, 23 Nov): passed its pre-set mark as a screen, not as proof of taste: on 40 disguised pairs in both orders Opus 94.7% of decided, Sonnet 91.9%, mark 85%; only 18 scenes went unrecognised; longer text was chosen about 60% of the time, so scenes must match the shelf's length. Writing approach (production/research/writing-approach/APPROACH-2026-11-24.md): recommended (A): measure first, slice first, one heavy scene staged early (his pick on it pending); odds of the RDR2 bar low and unknown. Both inform the story loops; no part's status changes.

## 9.12 Design records

canon, VISION, DESIGN and its addendum, BUILD-ORDER, this parts tree.


### 9.12 Design records

- How it works: canon, VISION, DESIGN and its addendum, BUILD-ORDER, this parts tree. Before the one-shot only gaps that change how the game is built are closed (data structures and systems: relationships as data, social moves, the brain, police response); content gaps (an animation, a number, a line, a prop) go to the loops, and the design gate counts only the first kind (his ruling of 24 Nov, advisor 373). Every system pass and gap hunt lists the can-yous it adds and checks each (his ruling of 25 Nov, advisors 376, 377).
- Standard: canon outranks; DESIGN approved 19 Nov; every part has a standard (RULINGS line proposed in advisor 257), but a part whose figure is missing is a content gap for the loops, not a design-gate failure (advisor 373) Test: tools/lane/parts-tree/check.py
- Source: canon OPEN 3; advisor 257; 24 Nov (advisor 373); 25 Nov (advisors 376, 377) (machinery: not met by the player; no coverage row). Designed in: production/lane/synthesis/
- Status: machinery. Coverage row: none (group 9 is not met by the player). Conflicts settled: C-506.


## 9.13 The browser build's modules, data and test door

Added 23 Nov (keeper run 2) from TECH-PLAN.md sections 2, 3, 7, 8 and 9 (not yet through its fresh reviewer).

### 9.13.1 Layers and boundaries
- How it works: five layers (data, rule pieces, the town, systems, presentation), each calling only the layers below; systems talk by events or exported reads and never write another system's state; presentation reads state and writes only its own view state; input passes through one place that turns keys into intents. The real town is the C++ one-simulation built to WebAssembly (35 bridge calls); the prototype's own script town keeps only what it does not cover, and a fact lives in one town, never both. No teleports (people move only along the street graph or through a door), no pinned people, one clock (120 s a game hour, his ruling of 24 Nov, recomputed from 60; the prototype still has 45 and its goldens are re-recorded), every random draw takes the run's seed, faults stay in their system. Pure rule pieces port to Unreal.
- Standard: no layer calls upward; no fact in both towns; a person jumping over 3 m in one tick on screen is a fault. Test: S: import check; the position-jump guard; same seed, same week. Source: TECH-PLAN section 2; 9.3. Status: decided. Conflicts settled: C-307.

### 9.13.2 Data formats
- How it works: plain JSON records in the game's data folder: people (with a voice id and the live-talk card; can_die false for Frank), places, jobs (kind, giver, act and rung minimum, steps each with a place, a verb, three keys and a failure step, pay to pocket, tin or book, a Ledger line), lines (who, situation, text, a once field of day, week or game), scenes and happenings (fired on a state, never a clock time alone; a cool-down in real minutes), the Ledger (only what Frank saw, heard, was told or read) and the numbers (one tuning table, about 2,415 numbers today, none written outside it). Every record carries an id and a src naming its design row.
- Standard: every record has a src; no number or player-facing string in code. Test: S: data check; the numbers check fails the build. Source: TECH-PLAN section 3; 8.9; 9.6. Status: decided.
- Data (run 5): exact values in production/lane/blueprint/data/schemas.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.
- Depth audit (30 Nov, 2b.1; law 2; Rules: G21, R23; stage 1): every placed record (plots, doors, places, posts, boxes, beats, lamps, routines' stops, people's home and work, businesses and their boards, things and containers, deeds, obligations, Ledger lines) carries a district id from map.json's districts list (canon's seven: the_hook walked, six soft_edge, each with its name, canon's words for it, its edges and landmark). The data's one default, map.json's district_default (the_hook), stands for every record that names none, so the 187 plots and 201 doors are the Hook's by rule and are not edited by hand; a record elsewhere names its district, as off_map and places.json's off-map places already do. police.json's beat and car are the Hook's by the same default. No districts.json: one home per fact. Test: the data check (FOUNDATION TESTS D6.3).

### 9.13.3 The test door and the one-shot's plumbing hour
- How it works: the page exposes a test door (window.LEDGER): screen() (subtitles, prompts, panel text, people drawn with screen position and facing), mix() (sounds by name with loudness at the listener), perf() (logic median, 99th and worst over 600 ticks), talk, seeded launch, a stepped clock, saves as hand-overs. The one-shot's first hour does plumbing before any story: check the ready-made start (wasm, art and packages made the day before, checked by size and hash), the fixed step and job queue until the 99.9th percentile is under 4 ms, the clock to 120 (his ruling of 24 Nov; was 60) and the goldens re-recorded, the jump guard, faults on screen, the three probes, and the 650 to 800 written strings and 14 fares moved into data with their src. Throughput the plan needs: about 45 builder hours in the week; at the first one-shot's 45 to 55 minutes a story, 41 stories take about 34 hours, leaving about 11 for faults, content and the gate.
- Standard: plumbing done on day one; tests speak to the door by intent; no story changes its own check. Test: the hidden and staging checks (planned, not built: premortem way 29). Source: TECH-PLAN sections 7 to 9. Status: decided. Conflicts settled: C-307.
- Depth audit (30 Nov, 2b.1): the test door carries one stub second district behind a flag, the one FOUNDATION TESTS R6.4 and R8.1 build (40 level 1 people, its places and one road), so 8.11.3's save rules and the Hook's unchanged behaviour are proved before any real second district is made. Law 2, with law 5. Rules: G21, R23. Stage 1.
- Experience pass (item 5, 30 Nov), the door for the experience bots (CHECK3-EXPERIENCE X-15, X-07, X-24; experience/EXPERIENCE-BOTS-v2-2026-12.md section 2): the door gains places() (every place sign, name plate, door number and landmark drawn this frame, with its written name, screen position, distance band and whether lit), road() (in a car the drawn road ahead to the next junction, its branches as screen directions and obstacles on it; on foot the pavement edge and doorways in view), control() (whether input moves Frank or picks a line, and whether a cut scene runs) and a screen log of all of them with screen() and mix() at four frames a second. It never gives the Core's records, holdings, card states, windows, scores or world positions. The experience bots press real keys and a stubbed pad through the one input layer (9.13.1), never intents; 'tests speak to the door by intent' stays for the story tests and is superseded for these bots. Law 8. Stage 1. Building it is PC work (DESIGN-QUEUE notes).

## 9.14 Building in three stages

### 9.14 Building in three stages

- How it works: His pick of 25 Nov (advisor 395), replacing the one-shot: the game is built in three stages in playing order: stage 1, the foundation, the first hour and the first evening (S01 to S09); stage 2, a week that holds (S10 to S24); stage 3, the rise and the end (S25 to S36); guards S37 to S41 throughout. Each stage ends playable from the ferry, is judged by its stories, moments and guards (fresh checks two-hourly), then go or no-go. Each has its own small prompt written from this blueprint alone, with the data in files; the foundation is built for the whole game; the first hour is repolished last; the design is complete for a stage before it starts. Plan (DECISIONS 25 Nov 17:26): from Monday 30 Nov 07:00 the build plan and the foundation pass if 4% or more of the week is left; stage 1 from Thursday 3 Dec if its check passes.
- Standard: a stage starts only when its part of the blueprint has no build-class gap left (advisor 373) and its prompt is written from the blueprint alone; a stage passes only when it plays from the ferry and its stories, moments and guards pass. Test: the stage checks
- Source: his pick of 25 Nov (advisor 395; RULINGS on wip, the prototype line; DECISIONS 25 Nov 17:26) (machinery: not met by the player; no coverage row)
- Status: machinery. Coverage row: none (group 9 is not met by the player). Conflicts settled: C-547.
- Gap (closed in run 9: build-plan/STAGES.csv): the stage list S01 to S41 (which stories, moments and guards each stage holds) is not on lane-2026-11 or wip; until it lands the blueprint cannot tag its parts by stage.
- The build method and stage 1 (1 to 7 Dec 2026; keeper run 10): build-plan/BUILD-METHOD.md (design queue 13d: first version 1 Dec, revised after two fresh reviews and a recheck, finished 7 Dec) sets how a stage is built from the blueprint: phases, per-step briefs that cite parts and never paste them, the coverage table, frozen tests and hidden twins, attempt caps and the hourly heartbeat. build-plan/STAGES.csv holds 806 rows, 516 of them in stage 1 alone or shared (the 15 rows of 13c joined on 7 Dec); build-plan/COVERAGE-1.csv holds 641 lines: those 516, the 50 core verbs, 29 lab drills and 46 parts the chapters place in stage 1 that STAGES did not hold (kind 'added after STAGES', 13 of them on 7 Dec). STAGE-1-PROMPT.md and FINISH-1.md are item 14 (written by Fable; fresh review PASS WITH FIXES, its six must-fixes applied, committed 7 Dec 14:14; the advisor's register, 14:20); PHASE0-GO.md started the groundwork at 14:42 on 7 Dec; LAUNCH-EXCLUDE.txt names what the launch commit leaves out. His decision 58: the 24 core verbs that rest on later parts are built simply in stage 1 and to full depth in their later stage. The stage 3 halves of CS-36 to CS-46 and the stage 3 parts CS-43 and CS-44 have no STAGES row yet (gap, keeper run 10).
- His rulings of 7 Dec (RULINGS, the release line; the advisor's register, 16:16 and 16:20): one full release by the end of 2027, efficiency and method adjusting first and scope last, detail planned stage by stage, so stages 2 and 3 get no further design until each comes; his timeline: the browser prototype by the end of 2026 and all of 2027 for Unreal. The efficiency plan (build-plan/EFFICIENCY-PLAN-2026-12.md, version 2, after its fresh review failed version 1) finds the prototype by 31 Dec out of reach on the priors by about ten times, and stage 1 by about four, unless the first measured step costs come in far below them; its levers 4 (more capacity) and 5 (a smaller prototype, not a smaller game) are his (gap, keeper run 10).
