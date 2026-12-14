# J18: the plans of B5 to B9, mended before they are built

Written 14 December 2026 by the Flash lane (job J18; slice 1's read, slice 2's fix round after Claude's check 1 and
slice 3's fix round after Claude's check 2, both of 14 December), from a read of stage-1-build's tree at commit
fcf703bac, from stage-1-build. Nothing in this file
changes a plan, a part, data or a test. Every mend below is a proposal, quoted against the words it replaces or
naming the exact test or data change, with the file and the step. Every question is for the advisor, with a
recommendation marked; where a mend would need a design decision it is a question instead. The two fix rounds
answered every MUST point of both checks: the counts follow one rule, the bot-gap carve-outs are gone, the invented
sound records and data shapes are questions, each block whose items overlap is given one merged Finish line at the
end with every question-dependent clause marked, and the Standards, simulator figures and wet-row wording are
quoted from their homes.

Sources read: the seven blocks B5, B6, B7, B8, B8b, B8c and B9 in production/lane/build-plan/STAGE-1-PROMPT.md;
COVERAGE-1.csv rows for those steps; part.py's blueprint texts (BLUEPRINT-01, 02, 06, 09); the combat blueprint
(COMBAT-SYSTEM.md, GUNFIGHT-RULES-2026-12.md, COVER-PENETRATION-2026-12.md, SIM/results.json and SIM/README.md);
the combat simulator's code (production/lane/blueprint/combat/SIM/combat_sim.py); BUILD-METHOD
(production/lane/build-plan/BUILD-METHOD.md); the his-page skill (.claude/skills/his-page/SKILL.md) and the
approval page's items home (production/approvals/needs-you/items.json); the C5 oracles (test/oracles/C5/, among
them o4-no-black-frame-s01.mjs and c5lib.mjs) and src/render/grime.js; data/verbs.json, data/sounds.json,
data/tune.json, data/cover.json, data/map.json, data/schemas.json and data/ui-text.json; the frozen harness
(harness/reads/reads.js); J08a's pre-check (origin/flash-lane/J08a lane/PRECHECK.md and .csv); and J13's FIXES.md
with R11's review for the method. There are no test/oracles/B5 to B9 folders on this tree (test/oracles holds A1 to
A6, C5 and C6), so none of these mends is already covered by an oracle.

## Counts

| Step | Problems | Mends proposed | Questions for the advisor | From J08a |
|---|---|---|---|---|
| B5 The fight ring | 3 | 1 | 2 | 2 |
| B6 Sight and sound | 2 | 1 | 1 | 1 |
| B7 The stealth yard | 3 | 2 | 1 | 1 |
| B8 The player's gun | 6 | 2 | 4 | 4 |
| B8b Armed men and cover | 4 | 2 | 2 | 1 |
| B8c Crews, flanks and the hunt | 1 | 1 | 0 | 0 |
| B9 The labs page | 6 | 3 | 3 | 2 |
| All seven | 25 | 12 | 13 | 11 |

One rule: each numbered problem is counted once, as a mend when its answer is exact replacement text or a named test
or data change, and as a question when it needs the advisor's decision. In every row mends plus questions equal
problems. One question can bind three steps (the 5-point bar and 6.11.1's bot gap, written once as B5 item 3) and the
B6 and B8 problems it answers are not separate entries. "From J08a" counts the pre-check rows that still stand on
this tree: B5 two (the win basis and the roster), B6 one (the drills), B7 one (the car tail), B8 four (the reload
stage, the shot bands, the 15 m rows and the case list), B8b one (2,000 against 200), B9 two (9.9 and the cross-lab
sweep), B8c none. The CS-12 half of B6 item 2 is new on this tree. The remaining problems are the numeric drift of the
8 December simulator remake or are new here.

---

## B5 The fight ring

The block: STAGE-1-PROMPT heading 5, "B5 The fight ring" (Builds 1.3.8 1.3.12 CS-29 CS-30 RT-11 FIT-P17 FIT-P18
CS-04 CS-09 CS-11 6.11.4 LAB-RING-1V1 LAB-RING-2V1 LAB-RING-RON LAB-RING-KNIFE LAB-RING-TAKEDOWN
LAB-RING-TEMPERS CS-06 1.3.6; Reads CS-03, build/notes/SCOUT-fight-ring.md, blueprint/combat/SIM; Proves lab-fight).
The scout note is missing, which heading 4 allows ("read the named note if it has come, else build from the blueprint
alone"), so that is not counted.

### 1. B5's parts still quote the simulator before its 8 December remake, and 6.11.4's Ron row waits on a share results.json holds

**Problem.** The simulator was remade on 8 December (SIM/README.md: "the careful two on one now wins about 40% of
decided fights (was 43%); the masher two on one still wins none; the careful choke is out 87%"), and results.json
(seed 1990, n 2000, revision 1) is the home every part's "simulated" figure must match. Five places named by B5 still
quote older numbers; 6.11.4 computes 43% from them and says the Ron row waits for a stopped share that results.json
already holds (stepped_in and police_arrived).

**Evidence.** results.json, scenarios: `2v1 fists patient` win 27.4% of all fights, `frank_win_of_decided_pct` 39.6,
lost 41.9%, stepped_in 24.3% + police 6.5% (printed as stopped 30.8%), no_result 30.6%; `2v1 fists masher` win 0.0%
(lost 89.8%, stepped_in 10.2% + police 0.1%); `2v2 with Ron patient` win 73.8%, decided 94.7%, lost 4.2%, stepped_in
19.4% + police 3.4% (printed as stopped 22.8%), no_result 22.0%; `3v1 fists patient` win 0.4%, decided 0.5, lost
81.7%, no_result 17.9%; `1v1 fists patient` win 74.3%, decided 95.4, foe yield 27%, flee 12%; `1v1 fists masher`
win 10.9%, decided 13.4; `takedowns choke|careful` out 86.9%; `threats` at menace 0.3 revolver 1 man 0.673, 2 man
0.123. The row has no `stopped` field: the simulator's print line prints `stepped_in_pct + police_arrived_pct` as
"stopped" (SIM/combat_sim.py lines 1025 to 1026), and that sum can overlap won or lost, so it is not a third
exclusive share (2v2 with Ron patient: 73.8 + 4.2 + 22.8 = 100.8 while `no_result_pct` is 22.0).
SIM/README.md's 8 December note says results.json and results-print.txt were remade and match byte for byte.

Against those, the tree reads:
- BLUEPRINT-06-interface.md, 6.11.4 Standard (lines 408): "CS-11's careful 2 on 1 (won 29%, lost 39%, stopped by a
  bystander or the police 32%) becomes won about 43% of decided fights, and the masher's 0% stays 0%. CS-11 gives
  2 on 2 with Ron only as won 73%; that row is compared once its stopped share is read from results.json."
- COMBAT-SYSTEM.md, CS-11 Test: "a careful Frank wins 2 v 1 29% (39% lost, 32% stopped by a bystander or the
  police), a masher 0%; 3 v 1 1% (79% lost); with Ron (2 v 2) 73%."
- BLUEPRINT-01-hands.md, FIT-P18 How it works: "Simulated (44,000 fights, seed 1990): careful Frank 29% (43% lost,
  28% stopped by a bystander or the police), masher 0.1%; three against one 1% (84% lost); with Ron at his side
  (2 v 2) 78%."
- BLUEPRINT-01-hands.md, 1.3.8 How it works: "(simulator: careful 79%, masher 19%)"; Standard: "fair two against
  one: skilled about 1 in 4 (simulated 29%), masher under 1 in 10 (0.1%); three against one 1%; with Ron (2 v 2)
  78%. About 2 in 5 men yield and 1 in 7 run against a careful Frank."

**Mend, in BLUEPRINT-06-interface.md 6.11.4 Standard,** replace:

> CS-11's careful 2 on 1 (won 29%, lost 39%, stopped by a bystander or the police 32%) becomes won about 43% of
> decided fights, and the masher's 0% stays 0%. CS-11 gives 2 on 2 with Ron only as won 73%; that row is compared
> once its stopped share is read from results.json.

with:

> CS-11's careful 2 on 1 (results.json, 2v1 fists patient: won 27.4%, lost 41.9%, stepped_in 24.3% and
> police_arrived 6.5%, printed as stopped 30.8%, which can overlap won or lost; no_result 30.6%) becomes won 39.6%
> of decided fights (about 40%), and the masher's 0% stays 0%. With Ron, results.json's 2v2 with Ron patient is
> won 73.8% of all fights, 94.7% of decided fights (4.2% lost, stepped_in 19.4% and police_arrived 3.4%, printed
> as stopped 22.8%, which can overlap won or lost; no_result 22.0%), and is compared on its decided share.

**Mend, in COMBAT-SYSTEM.md CS-11 Test,** replace:

> a careful Frank wins 2 v 1 29% (39% lost, 32% stopped by a bystander or the police), a masher 0%; 3 v 1 1% (79%
> lost); with Ron (2 v 2) 73%.

with:

> a careful Frank wins 2 v 1 27.4% of all fights (39.6% of decided: 41.9% lost, stepped_in 24.3% and
> police_arrived 6.5%, printed as stopped 30.8%, which can overlap won or lost), a masher 0%; 3 v 1 0.4% won (0.5%
> of decided, 81.7% lost); with Ron (2 v 2) 73.8% won (94.7% of decided).

**Mend, in BLUEPRINT-01-hands.md FIT-P18 How it works,** replace:

> Simulated (44,000 fights, seed 1990): careful Frank 29% (43% lost, 28% stopped by a bystander or the police),
> masher 0.1%; three against one 1% (84% lost); with Ron at his side (2 v 2) 78%.

with:

> Simulated (combat/SIM/results.json, revision 1, seed 1990, 2,000 fights a scenario): careful Frank 27.4% of all
> fights won (39.6% of decided: 41.9% lost, stepped_in 24.3% and police_arrived 6.5%, printed as stopped 30.8%,
> which can overlap won or lost), masher 0%; three against one 0.4% won (81.7% lost); with Ron at his side (2 v 2)
> 73.8% won, 94.7% of decided.

**Mend, in the same FIT-P18 Standard,** replace:

> Skilled bot wins 15 to 35% of fair two against one, masher under 10% (the earlier text's one in twenty is inside
> it).

with:

> Skilled bot wins 15 to 35% of all fair two-against-one fights (results.json: 27.4% of all fights; 39.6% of
> decided fights), masher under 10% (results.json: 0% won; the earlier text's one in twenty is inside it).

**Mend, in BLUEPRINT-01-hands.md 1.3.8,** replace in How it works:

> (simulator: careful 79%, masher 19%)

with:

> (results.json: careful 74.3% of one-on-one fist fights, 95.4% of decided; masher 10.9%, 13.4% of decided)

and replace in its Standard:

> fair two against one: skilled about 1 in 4 (simulated 29%), masher under 1 in 10 (0.1%); three against one 1%;
> with Ron (2 v 2) 78%. About 2 in 5 men yield and 1 in 7 run against a careful Frank.

with:

> fair two against one: skilled about 1 in 4 (results.json: 27.4% of all fights, 39.6% of decided), masher under 1
> in 10 (results.json: 0% won); three against one 0.4% won (81.7% lost); with Ron (2 v 2) 73.8% won, 94.7% of
> decided. In results.json 27% of foes yield and 12% flee in one-on-one fist fights against a careful Frank.

**Why.** results.json is the simulator's one home (COMBAT-SYSTEM CS-11 and every B5 part cite it); a builder or
oracle reading 29%, 43% or 78% will check the build against numbers the simulator no longer gives, exactly the C6
dispute J13 mended. Stating both bases (27.4% of all fights, 39.6% of decided) also answers J08a's "won 29%" and
"about 43%" clash without changing any band: 27.4% lies inside FIT-P18's 15 to 35% and B5's decided bar is 39.6%.

### 2. The six-drill roster and the drill-to-results.json mapping disagree (question for the advisor; J08a row 2)

**Problem.** B5 Builds and B5 Finish name six ring ids; 6.11.4 lists six drills with different names and no ids, and
TEMPERS is an opponent style, not a drill. Separately, 6.11.4 Standard says "where a drill holds the simulator's scene,
the results are set beside results.json's", but neither 6.11.4 nor B5 says which results.json scenario belongs to
which drill, and results.json has no opponent-temper axis: its rows are player styles (`1v1 fists patient`,
`1v1 fists masher`, `2v1 fists patient`, `2v1 fists street`, ...) against default foes. B5 Finish asks for "careful
and masher bots, 2,000 runs a drill and temper"; read with 6.11.4's "careful or a wild opponent, read from temper",
that is two bot styles and two tempers, four runs of 2,000 at each of six drills (24 runs), but the plan states
neither the pairing nor the count, while results.json has one row a scenario. An oracle cannot pick the bar from the
plan as written.

**Evidence.** STAGE-1-PROMPT B5 Builds: "LAB-RING-1V1 LAB-RING-2V1 LAB-RING-RON LAB-RING-KNIFE LAB-RING-TAKEDOWN
LAB-RING-TEMPERS". BLUEPRINT-06 6.11.4 Drills: "Fists, guard, slip and counter. / One on one. / Two on one. / Two on
two, with Ron. / A knife. / A takedown from behind." 6.11.4 also says "Each drill is played against a careful or a
wild opponent, read from temper as in the town (CS-09)". COVERAGE-1.csv line 528 gives LAB-RING-TEMPERS parts "6.11.4
CS-09" and note "careful or wild opponents"; line 511 gives 6.11.4 built at B5. results.json `scenarios` has 25
rows: `1v1 fists patient`, `1v1 fists masher`, `1v1 fists street`, `1v1 fists runner`, `1v1 fists menace`,
`1v1 kerbside patient`, `1v1 yard at night, nobody about`, `1v1 Frank bat masher`, `1v1 Frank knife patient`,
`1v1 vs knife man patient`, `1v1 Frank cosh patient`, `1v1 Frank bat vs knife man patient`, `1v1 menace with knife
shown`, `1v1 fists, Frank finishes`, `1v1 fists, Frank finishes but heeds the cue`, `1v1 cosh, Frank finishes`,
`1v1 cosh, Frank finishes but heeds the cue`, `2v1 fists patient`, `2v1 fists masher`, `2v1 fists street`,
`2v1 fists runner`, `2v1 fists menace`, `2v1 Frank knife patient`, `2v2 with Ron patient` and `3v1 fists patient`.
None is named "careful" or "wild" except patient/masher styles; `takedowns` holds `choke|careful` for the takedown.

**Question for the advisor (recommended option first).** Which six drills and ids does B5 build, and which
results.json row does each bot-and-temper run compare with?
- Recommended: name the first drill LAB-RING-FISTS, keep the other five ids, and let LAB-RING-TEMPERS be the
  careful/wild temper switch on every drill (not a seventh drill). In STAGE-1-PROMPT B5 Builds, replace
  "LAB-RING-1V1 LAB-RING-2V1 LAB-RING-RON LAB-RING-KNIFE LAB-RING-TAKEDOWN LAB-RING-TEMPERS" with
  "LAB-RING-FISTS LAB-RING-1V1 LAB-RING-2V1 LAB-RING-RON LAB-RING-KNIFE LAB-RING-TAKEDOWN", and add a COVERAGE-1.csv
  row "LAB-RING-FISTS,lab drill,B5,...,6.11.4 CS-03," for the fists, guard, slip and counter drill. In 6.11.4
  Standard, after "Where a drill holds the simulator's scene, the results are set beside results.json's", add: "The
  rows: LAB-RING-FISTS and LAB-RING-1V1 stand beside 1v1 fists patient (careful) and 1v1 fists masher (masher);
  LAB-RING-2V1 beside 2v1 fists patient and 2v1 fists masher; LAB-RING-RON beside 2v2 with Ron patient; LAB-RING-KNIFE
  beside 1v1 vs knife man patient; LAB-RING-TAKEDOWN beside takedowns choke|careful. Where only one player style was
  simulated, the other temper is logged against the simulator row for that drill with the gap named as the temper's."
- Alternative: make LAB-RING-TEMPERS one of the six (a drill that cycles tempers) and drop "Fists, guard, slip and
  counter" from 6.11.4's drill list, which changes 6.11.4's text.

**Why.** The builder names files and drivers from Builds and 6.11.4; with two rosters the oracle for LAB-RING-FISTS
has no coverage row and LAB-RING-TEMPERS has no definition in 6.11.4. With no mapping, each of the 24 bot-and-temper
runs has no stated bar. J08a's B5 row 2 names the roster; its row 1 names the win basis.

### 3. The 5-point bar and 6.11.1's bot gap: one rule or an allowance (question for the advisor; binds B5, B6 and B8)

**Problem.** Three steps' Finish lines and three chapter Standards make any gap of more than 5 points a finding, while
6.11.1 says a gap caused by the lab bot's reaction time or aim error, where the simulator's bot had none, "is logged
as the bot's and not a fault in the rule." The two rules cannot bind the same run: a by-design bot gap under 6.11.1
is a finding under 6.11.4, 6.11.5 or 6.11.6 and fails the step's Finish. The three places are:
- B5 Finish: "decided fights within 5 points of results.json"; 6.11.4 Standard: "A gap of more than 5 points (chosen
  13c) is logged as a finding."
- B6 Finish: "over 2,000 runs a scene the careful bot is within 5 points of CS-12"; 6.11.5 Standard: "A gap of more
  than 5 points (chosen 13c) is a finding."
- B8 Finish: "2,000 aimed shots a case within 5 points of the simulator"; 6.11.6 Standard: "Its hit shares sit within
  5 points of the simulator's (chosen 13c), or the sway rows are retuned and logged."

**Evidence.** BLUEPRINT-06 6.11.1, Lab bots bullet (lines 359 to 360): "Reaction time, first values (chosen
7 Dec): 0.25 s for the careful and steady-aim bots and 0.20 s for the masher ... Aim error ... 0.5 degrees ... 1.5
degrees", then "Where the simulator's bots had none, the lab's shares will run below results.json's by design, and
that gap is logged as the bot's and not a fault in the rule." 6.11.4 Standard: "A gap of more than 5 points (chosen
13c) is logged as a finding." 6.11.5 Standard: "A gap of more than 5 points (chosen 13c) is a finding." 6.11.6
Standard: "Its hit shares sit within 5 points of the simulator's (chosen 13c), or the sway rows are retuned and
logged." STAGE-1-PROMPT B5 Finish: "decided fights within 5 points of results.json"; B6 Finish: "over 2,000 runs a
scene the careful bot is within 5 points of CS-12"; B8 Finish: "2,000 aimed shots a case within 5 points of the
simulator". The simulator's stealth approach has no reaction-time draw or aim error (combat_sim.py `approach`, lines
720 to 794) and its gun table is a Gaussian aim spread with no reaction-time term (`gun_hit`, lines 852 to 865); the
fight model does carry a reaction time for the struck man (`react`, line 310), so whether 6.11.1's "had none" holds
for a fight row is the advisor's reading.

**Question for the advisor (recommended option first).** Which allowance, if any, does 6.11.1 give a lab bot whose
simulator counterpart had no reaction time or aim error? The figure is the advisor's; this pre-read proposes none.
- Recommended: one stated allowance, written once in 6.11.1's Lab bots bullet (for example in data/tune.json as a
  single `lab.bot_gap_max_pct`, a first value). Where the simulator's bot had a reaction time or aim error, the
  window stays 5 points; where it had none, the gap is logged and passes only up to that one figure. 6.11.4, 6.11.5
  and 6.11.6 then read "within 5 points, or within 6.11.1's stated allowance where the simulator's bot had none", and
  the three Finish lines keep 5 points with the same pointer. Cost: one number and one data row, and the oracle can
  measure both cases.
- Alternative: a wider window everywhere. Raise the bar to one stated wider percentage for every run and delete
  6.11.1's exemption sentence. Simpler to write, but it weakens the check on the fight rows, where the simulator's
  bot did carry reaction time and aim error.
- Alternative: no allowance. Delete 6.11.1's "logged as the bot's and not a fault in the rule" sentence and keep 5
  points everywhere; the lab bot's 0.25 s and 0.5 degrees must then be tuned until its shares meet the simulator's,
  which may make the lab bot better than 6.11.1's chosen values.

**Why.** One rule and one home for the allowance; without it the oracle must fail a build that follows 6.11.1's own
bot values, or the builder must ignore 6.11.1's Reaction time bullet to pass. Until the advisor answers, no Finish
line changes: the carve-out wording that the first draft proposed is withdrawn, and B6 and B8 carry no separate mend.

---

## B6 Sight and sound

The block: STAGE-1-PROMPT heading 5, "B6 Sight and sound" (Builds 1.4.2 1.4.3 2.2.3 2.2.4 G12
LAB-STEALTH-LIGHTDARK LAB-STEALTH-NOISYFLOOR; Reads FOUNDATION B.4, CS-12, data/light-weather.json, map.json; Proves
lab-stealth; Finish both drills, 2,000 runs a scene within 5 points of CS-12, AX-11 light cue; Records the sight and
sound map). No B6 oracle exists yet.

### 1. 6.11.5 and CS-12 are built at B7, while B6 builds the chapter's two drills and tests CS-12's shares (question for the advisor; J08a row 1)

**Problem.** B6 builds LAB-STEALTH-LIGHTDARK and LAB-STEALTH-NOISYFLOOR, both under blueprint part 6.11.5, and its
Finish requires "both drills whole" and a run "within 5 points of CS-12". 6.11.5 and CS-12 are built at B7 by both
CS-12 coverage rows and by 6.11.5's row, and B7 Builds names both. B6 cannot run a chapter or a rule that does not
exist until the next step; heading 4 says "a part built later is read for its standard only". The builder either
builds 6.11.5 and CS-12 early (taking B7's parts) or stops.

**Evidence.** STAGE-1-PROMPT B6 Builds: "1.4.2 1.4.3 2.2.3 2.2.4 G12 LAB-STEALTH-LIGHTDARK
LAB-STEALTH-NOISYFLOOR." COVERAGE-1.csv line 529: "LAB-STEALTH-LIGHTDARK,lab drill,B6,...,6.11.5 1.4.2 2.2.3"; line
530: "LAB-STEALTH-NOISYFLOOR,lab drill,B6,...,6.11.5 1.4.3 2.2.4"; line 512: "6.11.5,blueprint part,B7,lab-stealth,
...,6.11.5,BLUEPRINT-06-interface"; line 79: "CS-12,blueprint part,B7,lab-stealth,..."; line 338: "CS-12,combat
part,B7,lab-stealth,...". STAGE-1-PROMPT B7 Builds: "1.1.5 1.1.6 1.2.6 CS-28 1.4.1 CS-12 1.6.11 6.11.5
LAB-STEALTH-GLANCE LAB-STEALTH-FOOTTAIL ...". B6 Reads: "FOUNDATION B.4; CS-12; ...".

**Question for the advisor (recommended option first).** Which way does the roster move?
- Recommended: move 6.11.5 and CS-12 to B6, so B6 builds what its Finish already tests. Cost: B6 also builds the
  stealth yard chapter and CS-12, so its share and hours (1.7; 0.9 to 1.4 h in the step table) must rise; B7 keeps
  1.1.5, 1.1.6, 1.2.6, CS-28, 1.4.1 and 1.6.11 and adds its glance and foot-tail drills to the lab B6 built, so its
  share and hours (1.3; 0.7 to 1.1 h) fall; the build order is unchanged (B6 before B7); coverage rows 512, 79 and
  338 move to B6; no Finish or Proves line changes. The Builds and Reads texts under this option are in the final
  merged texts section.
- Alternative: move the two B6 drills to B7, leaving 6.11.5 and CS-12 where both coverage rows put them. Cost: B6
  keeps 1.4.2, 1.4.3, 2.2.3, 2.2.4, G12 and the AX-11 light cue, but loses both drills and the CS-12 share bar, so
  its Finish needs the model's own check (2.2.3's and 2.2.4's tests) and its Proves line must stop naming the two
  drills; B7 grows from two drills to four, so its share and hours (1.3; 0.7 to 1.1 h) rise and B6's (1.7; 0.9 to
  1.4 h) fall; coverage rows 529 and 530 move to B7.

**Why.** Heading 4: "Builds lists ids from COVERAGE-1.csv's built_in_step". One roster and one home per part; as
written B6 cannot pass its own Finish without taking B7's parts. J08a row 1 names the same gap; its B6 and B7
paragraphs both point at the move.

### 2. CS-12's careful shares in B6 Finish, 6.11.5 and CS-12 disagree with results.json

**Problem.** B6 Finish and 6.11.5 quote five careful out shares; CS-12's revision line quotes the same five, and two
of the five and several of its supporting shares do not match results.json (the simulator's home, revision 1, 2,000
runs a stealth cell). As written an oracle taking the figures from the block fails a build that matches results.json.

**Evidence.** results.json `stealth_approach`, careful rows on wet_cobbles (and metal_deck for the unlit street):
`doorway_dark|careful|wet_cobbles` out 0.998, held_back 0.003; `unlit_street|careful|wet_cobbles` out 0.868,
held_back 0.132; `unlit_street|walk|wet_cobbles` out absent (0%), heard_turned 0.636, spotted 0.363;
`lamp|careful|wet_cobbles` out 0.187, held_back 0.558, spotted 0.255; `day|careful|wet_cobbles` out 0.064;
`unlit_street|careful|metal_deck` out 0.252, heard_turned 0.562, held_back 0.186. (`day|walk|wet_cobbles` is a
different row: out absent, spotted 0.588, heard_turned 0.412; `day|walk|dry_flags` is the row with out 0.107.)
The tree reads:
- STAGE-1-PROMPT B6 Finish: "(dark doorway 99.6%, unlit street 86%, under a lamp 19%, by day 7%, metal deck 25%)".
- BLUEPRINT-06 6.11.5 Standard: "a dark doorway on wet cobbles 99.6%; an unlit street on wet cobbles 86%; under a
  lamp 19%; by day 7%; a metal deck in the dark 25% (the noisy-floor drill)".
- COMBAT-SYSTEM.md CS-12 Test: "Doorway dark, wet cobbles: careful 99.6% out (0.4% held back because the gap never
  came) ... unlit street, wet cobbles: careful 86% out, 14% held back ... under a lamp: careful 19% out, 54% held
  back, 27% seen; by day careful 7% out; on a metal deck in the dark careful 25% out, 57% heard".

**Mend, in STAGE-1-PROMPT B6 Finish,** replace:

> (dark doorway 99.6%, unlit street 86%, under a lamp 19%, by day 7%, metal deck 25%)

with:

> (dark doorway 99.8%, unlit street 86.8%, under a lamp 18.7%, by day 6.4%, metal deck 25.2%)

**Mend, in BLUEPRINT-06 6.11.5 Standard,** replace:

> a dark doorway on wet cobbles 99.6%; an unlit street on wet cobbles 86%; under a lamp 19%; by day 7%; a metal
> deck in the dark 25% (the noisy-floor drill)

with:

> a dark doorway on wet cobbles 99.8%; an unlit street on wet cobbles 86.8%; under a lamp 18.7%; by day 6.4%; a
> metal deck in the dark 25.2% (the noisy-floor drill)

**Mend, in COMBAT-SYSTEM.md CS-12 Test,** replace:

> Doorway dark, wet cobbles: careful 99.6% out (0.4% held back because the gap never came), crouch-and-go 24% out;
> unlit street, wet cobbles: careful 86% out, 14% held back; walking straight in 0% (63% heard, 37% seen); under a
> lamp: careful 19% out, 54% held back, 27% seen; by day careful 7% out; on a metal deck in the dark careful 25%
> out, 57% heard

with:

> Doorway dark, wet cobbles: careful 99.8% out (0.3% held back because the gap never came), crouch-and-go 22.6%
> out; unlit street, wet cobbles: careful 86.8% out, 13.2% held back; walking straight in 0% (63.6% heard, 36.3%
> seen); under a lamp: careful 18.7% out, 55.8% held back, 25.5% seen; by day careful 6.4% out; on a metal deck in
> the dark careful 25.2% out, 56.2% heard

**Why.** results.json is the home of every CS-12 share; the block, the chapter and CS-12 must quote the numbers the
5-point check compares against. The walking-straight-in figures now come from `unlit_street|walk|wet_cobbles`
(63.6/36.3), not from the `day|walk|wet_cobbles` row (41.2/58.8) that the first draft misquoted; the other three supporting
shares also follow results.json's rows.

---

## B7 The stealth yard

The block: STAGE-1-PROMPT heading 5, "B7 The stealth yard" (Builds 1.1.5 1.1.6 1.2.6 CS-28 1.4.1 CS-12 1.6.11 6.11.5
LAB-STEALTH-GLANCE LAB-STEALTH-FOOTTAIL verb:crouch verb:hide verb:follow; Reads G12 1.4.2 1.4.3; data/verbs.json;
Proves lab-stealth; Finish both drills whole by pad, 100 foot-tail runs look back at 20 to 40 s, B6's shares still
hold). No B7 oracle exists yet.

### 1. 1.2.6 (the car tail) is built and given a check id, but B7's Finish names no car, and stage 1 has no traffic until C7b (question for the advisor; J08a row 1)

**Problem.** B7 Builds 1.2.6 and COVERAGE-1.csv gives it proved_by lab-stealth and an oracle at
test/oracles/B7/, but B7's Finish checks only the two stealth drills (the glance and the foot tail) and B6's shares.
No line names a car, a target car's route, or how "keeping one car in sight from the cab at a distance, with no tail
of Frank's own car" is measured. The town's other traffic is built at C7b ("The rest of the Hook and its traffic",
after C4), so at B7 there is no AI traffic on the roads; only the cab exists (B2, B3). The builder must either invent
a car-tail scene and measure it at B7 or skip 1.2.6 and leave its coverage row unproved.

**Evidence.** COVERAGE-1.csv line 42: "1.2.6,blueprint part,B7,lab-stealth,test/oracles/B7/,test/drivers/
lab-stealth/,...,proved_by lab-stealth, check_id B7:lab-stealth:1.2.6", note "keeping one car in sight from the cab
at a distance, with no tail of Frank's own car. Built here for verb:follow (B7)". STAGE-1-PROMPT B7 Finish: "both
drills whole by pad; in 100 foot-tail runs the target looks back at gaps of 20 to 40 s; B6's shares still hold."
BLUEPRINT-01 1.2.6 Standard: "none yet: following distance and the 'made' rule to be measured", Test "S: scripted
car tail". STAGE-1-PROMPT C7b: "The rest of the Hook and its traffic ... Finish: the way from the office to the
chapel driven among traffic". G12's car follow-up (item 10b, watchers in moving cars and tails by car) gives the
rule: "a car held behind him at two junctions of one leg ... is a doubt ... at three ... he is made".

**Question for the advisor (recommended option first).** Keep 1.2.6 at B7 or move it to C7b?
- Recommended: move 1.2.6's row and check to C7b, where traffic exists, because a car tail needs a driven car and
  stands at stage 2 in its own Source line ("Stage 2 (S15)"); in COVERAGE-1.csv line 42 change built_in_step B7 to
  C7b, proved_by lab-driving (its driver test/drivers/lab-driving/), oracle_folder test/oracles/C7b/, check_id
  C7b:lab-driving:1.2.6; in STAGE-1-PROMPT B7 Builds remove 1.2.6; in C7b Builds add 1.2.6 and in C7b Finish add
  "the car tail whole by pad: a target car held at two junctions is a doubt and at three is made, on G12's car line".
- Alternative: keep it at B7 with a scripted target car in the driving yard (no traffic AI): in B7 Finish replace
  "both drills whole by pad;" with "both drills whole by pad; the car tail whole by pad in the driving yard, a target
  car on a scripted route, made at three junctions and not at two;".

**Why.** A check id with no scene or measure cannot be written as an oracle, and "both drills" names only the two
stealth drills; J08a's B7 row names the same gap. Traffic is C7b's, so the alternative needs a new scripted scene.

### 2. 1.1.5's simulated figures are the first pass's, superseded by results.json revision 1

**Problem.** 1.1.5 is built at B7 and its Standard quotes the simulator's first-pass numbers (58% put out, 13%
spotted; day walking 15% out, 77% spotted). results.json revision 1 has different numbers, and CS-12 itself calls 58%
the first pass ("Was (the first pass): dark doorway crouched 58% out with 23% broken free and 7% turned for no
cause"). An oracle reading 1.1.5's Standard checks against values the simulator no longer gives.

**Evidence.** BLUEPRINT-01-hands.md 1.1.5 Standard: "Simulated: approach from 12 m behind an unaware man in a dark
doorway, crouched, wet cobbles: 58% put out, 13% spotted; by day walking 15% out, 77% spotted (leads, judgement)."
results.json `stealth_approach`: `doorway_dark|crouch|wet_cobbles` out 0.226, spotted 0.213, heard_turned 0.560;
`day|walk|wet_cobbles` out absent (0%), spotted 0.588, heard_turned 0.412; the out 0.107 quoted in the first draft
belongs to a different row, `day|walk|dry_flags` (out 0.107, spotted 0.625, heard_turned 0.268). COMBAT-SYSTEM.md CS-12
Test: "Was (the first pass): dark doorway crouched 58% out with 23% broken free and 7% turned for no cause."

**Mend, in BLUEPRINT-01-hands.md 1.1.5 Standard,** replace:

> Simulated: approach from 12 m behind an unaware man in a dark doorway, crouched, wet cobbles: 58% put out, 13%
> spotted; by day walking 15% out, 77% spotted (leads, judgement).

with:

> Simulated (results.json, revision 1): approach from 12 m behind an unaware man in a dark doorway, crouched, wet
> cobbles: 22.6% put out, 21.3% spotted, 56% heard and turned; by day walking, wet cobbles: 0% out, 58.8%
> spotted, 41.2% heard and turned.

**Why.** The home is results.json, revision 1 (revision 1 was made 25 November; the first-pass figures are kept
only as the record in CS-12).

### 3. 1.1.6 and 1.2.6 Standards still say "none yet" although G12's follow-up now states the made rule

**Problem.** 1.1.6's Standard reads "none yet: distance bands and the 'made' rule to be measured", and 1.2.6's the
same, while both parts' How it works already state the made rule from G12's follow-up of item 10d, 1.1.6's own
follow-up says "'to be measured' here now means only their tuning in play", and 1.2.6's follow-up points at G12's
car line. A Standard that says none yet gives the
oracle nothing to test for the part's own made rule (two fresh sightings at mark rung in one leg is a doubt, shown
first; three is made; by car, two junctions a doubt, three made).

**Evidence.** BLUEPRINT-01-hands.md 1.1.6 How: "a mark caught twice in fresh places in one leg is a doubt ... three
is made"; Standard: "none yet: distance bands and the 'made' rule to be measured". 1.2.6 How: "a cab behind him twice
is a doubt, and the roof sign makes it worse; the doubt always shows first." 1.2.6 Follow-up (item 10b): "how a car
tail is seen and lost, lamps off included, is BLUEPRINT-12 G12's car line (D-M06)". BLUEPRINT-12 G12 follow-up item
10d: "two sightings is a doubt, always shown first and never hidden ... three is made"; its across-days item (3):
"a mark he held seen near him on an earlier day counts as one sighting already when it is caught again within four
game days (first value), so the first catch on a later day is a doubt"; its car line: "a car held behind him at two
junctions of one leg, at mark rung ..., is a doubt, shown first ...; at three, or a car he knows ..., he is made".
2.2.3 gives the distance bands (shape 35 m, mark 18 m, face 8 m, scaled by light).

**Mend, in BLUEPRINT-01-hands.md 1.1.6 Standard,** replace:

> Standard: none yet: distance bands and the 'made' rule to be measured Test:

with:

> Standard: G12's item 10d on 2.2.3's distance bands scaled by light: two sightings in one leg is a doubt, always
> shown first and never hidden, and three is made; across days, a mark he held seen near him on an earlier day
> counts as one sighting already when it is caught again within four game days (first value), so the first catch on
> a later day is a doubt. Test:

**Mend, in BLUEPRINT-01-hands.md 1.2.6 Standard,** replace:

> Standard: none yet: following distance and the 'made' rule to be measured Test:

with:

> Standard: G12's car line: a car held behind him at two junctions of one leg, at mark rung, is a doubt, shown first;
> at three, or a car he knows, he is made. Test:

**Why.** The rules already exist in the same part and G12's follow-up; the Standard's "none yet" contradicts them
and leaves the part's only oracle test ("scripted tail ... at the addendum's rule") citing a rule the plan does not
name.

---

## B8 The player's gun

The block: STAGE-1-PROMPT heading 5, "B8 The player's gun" (Builds 6.11.6 LAB-RANGE-TARGETS LAB-RANGE-MOVING
LAB-RANGE-REVOLVER-SAWNOFF LAB-RANGE-HEARD-AFAR CS-23 RT-10 CS-46 CS-45 GF-RELOAD GF-SHOT-BANDS 1.3.10; Reads CS-31
AX-05, blueprint/combat/GUNFIGHT-RULES-2026-12.md, data/verbs.json, sounds.json, tune.json; Proves lab-range). No B8
oracle exists yet.

### 1. The reload and shoot verbs are stage 3, but B8 builds the range lab at stage 1 and its oracle must find them there (question for the advisor; J08a row 1)

**Problem.** data/verbs.json gives both `shoot` and `reload` "stage": 3, though their preconditions say "the range
lab from stage 1, 6.11.6". COVERAGE-1.csv builds GF-RELOAD at B8 (lab-range, stage 1). Any stage filter that keeps
stage 3 verbs out of stage 1 hides both verbs in the range lab, and an oracle that reads the row's stage finds 3
where B8 says stage 1. The verbs schema requires an integer stage (data/schemas.json's `verbs.json` entry,
`properties.verbs.items.properties.stage`: `{"type":"integer","minimum":1}`), so J08a's suggested "1 lab, 3 town"
string would fail the data schema. GF-RELOAD's coverage note ("owed data, phase 0 item 1") is also stale: the reload
row exists, added with CONTROLS-1 on 7 December.

**Evidence.** data/verbs.json `shoot` and `reload` rows: `"stage": 3`, `"preconditions": "... stage 3; the range lab
from stage 1, 6.11.6)"`. COVERAGE-1.csv line 556: "GF-RELOAD,added after STAGES,B8,lab-range,...,RT-10 CS-46,
data/verbs.json,lab-range,...,owed data, phase 0 item 1". BLUEPRINT-06 6.11.6: "Stage 1 for the range; stage 3 for
guns in the town."

**Question for the advisor (recommended option first).** How does the range lab see `shoot` and `reload` from stage
1 while the town keeps them at stage 3? The schema's one integer `stage` cannot carry both.
- Recommended: a second integer field `lab_stage`. Add to data/schemas.json's verbs item properties
  `"lab_stage": { "type": "integer", "minimum": 1 }` (the item schema has no `additionalProperties: false`, so no
  required list changes), and add `"lab_stage": 1` to the `shoot` and `reload` rows, keeping `"stage": 3`. Cost: one
  schema field and two data lines; every other verb keeps the one `stage`; the oracle reads the field and the lab
  offers the verbs from stage 1.
- Alternative: a lab stage filter in the range lab's code, admitting a verb from stage 1 when its preconditions name
  the range lab. Cost: no data change, but a code exception and no field for the oracle to read; the oracle must
  check the lab's offered verb list instead.
- Alternative: lower both rows' `stage` to 1. Cost: no schema change, but the town's stage gate then admits guns at
  stage 1 unless another gate stops them, against 6.11.6's "Stage 1 for the range; stage 3 for guns in the town".

**Mend, in COVERAGE-1.csv line 556,** replace the note "GUNFIGHT-RULES hand-over: data/verbs.json's reload row (owed
data, phase 0 item 1)." with "GUNFIGHT-RULES hand-over: data/verbs.json's reload row (added by CONTROLS-1, 7 Dec
2026); stage 3 in the town, from stage 1 in the range lab."

**Mend, in STAGE-1-PROMPT B8 Finish,** after "six shots then the click", add: "; the range lab offers shoot and
reload from stage 1, and the town keeps them at stage 3".

**Why.** The design already says guns are stage 1 in the range and stage 3 in the town; the schema speaks only of one
integer stage, so the shape of the second reading is the advisor's call, with `lab_stage` the smallest that keeps
both true and passes the data check.

### 2. GF-SHOT-BANDS: sounds.json has no band rows for a shot, and the plan names neither their names nor their values (question for the advisor; J08a row 2)

**Problem.** B8 builds GF-SHOT-BANDS ("sounds.json's three band keys for the shot in place of sound.reach.shot")
and its Finish asks for "CS-45's golden band rows; every shot heard by mix()". data/sounds.json still has one
reach key for every shot, `tune:sound.reach.shot` (177 m), carried by the three rows `revolver_shot`,
`shotgun_shot` and `shot_echo`; it has no band records for near, middle and far. GUNFIGHT-RULES shortfall 8 and
CS-45's hand-over say sounds.json owes the three band keys, but neither names the keys or the sound names the oracle
reads in mix(). The six band figures exist in tune.json (`gun.sound.near_day_m.revolver` 60, `middle_day_m.revolver`
180, `far_day_m.revolver` 400, and sawn_off 85, 250, 560), and CS-45's table turns them by night x2, rain 0.6,
drizzle 0.8, busy x0.7 and openings.

**Evidence.** data/sounds.json: `sound_list` rows revolver_shot, shotgun_shot and shot_echo each have `"reach_key":
"tune:sound.reach.shot"`; `reach_keys` has only `tune:sound.reach.shot` among shot keys; a search for
"cover.impact" and "band key" finds none. tune.json rows gun.sound.near_day_m.revolver etc exist (group gun.sound).
harness/reads/reads.js line 368 to 369: mix() reads each source's `ledgerSound` name lowercased, characters other
than a-z 0-9 _ . - replaced; door-contract name pattern `^[A-Za-z0-9_.-]{1,64}$`.

**Readers checked.** `revolver_shot` is read outside sounds.json by data/ui-text.json's sound cue (the word "a
shot", `"sound_id": "revolver_shot"`); `shotgun_shot` and `shot_echo` have no reader elsewhere in the tree (searched
.js, .json and .md files; src/game/spine_files.js only packs sounds.json, and harness/reads/reads.js names a source
by its `ledgerSound`). Any replacement of the shot rows must keep `revolver_shot` or update that cue; `shotgun_shot`
may be retired without another file changing.

**Mend, in STAGE-1-PROMPT B8 Finish,** replace:

> CS-45's golden band rows; every shot heard by mix().

with:

> CS-45's golden band rows; every shot heard by mix() under the name of the data/sounds.json row the builder adds as
> its first value.

**Mend, in COMBAT-SYSTEM.md CS-45 Hand-over line,** replace "Hand-over: sounds.json's shot record to read the three
band keys." with "Hand-over: sounds.json's shot records to read the six tune:gun.sound.* band keys (near, middle and
far for the revolver and the sawn-off)."

**Question for the advisor (recommended option first).** Who gives the band records their names and values?
- Recommended: the builder adds the band rows to data/sounds.json as its first values, one row for each shot and
  band, reading the six `tune:gun.sound.*` keys, and logs the names, recipes and levels in DECISIONS.md. Cost: the
  oracle reads the names from the rows the builder added (through mix()'s `ledgerSound`, harness/reads/reads.js) and
  the plan fixes none.
- Alternative: fix the six sound ids in the plan so that the oracle can name them, taking the names the first draft
  invented. Cost: six names and their recipes enter the plan as if designed, outside the builder's first values.

**Why.** An oracle reading mix() needs a name, and the plan names none; the tune figures and CS-45's tables already
exist, so the rows are the only missing part, and their names and values are the builder's first values, not this
pre-read's.

### 3. The empty click has no sound row and no name in mix() (question for the advisor)

**Problem.** B8 Finish asks for "six shots then the click"; CS-46 says "the sixth is followed by the click" and
tune.json holds `gun.empty_click_cue_s` 0.3 s. data/sounds.json has no empty-click or dry-fire row (searched ids and
names for click, empty, dry, hammer, trigger, gun: only lighter_click, kettle and answering_machine mention a
click), and B8 Finish does not say whether the click is a sound mix() must hear. An oracle checking "the click" can
only check a state or cannot find a sound name.

**Evidence.** data/sounds.json sound_list ids include revolver_shot, shotgun_shot, shot_echo and no click row.
tune.json gun.empty_click_cue_s value 0.3, status working, src "design value, none found ... was RT-10, 1.3.10".
CS-46 How: "The six shots: no count on screen; the player counts, the sixth is followed by the click (his ruling of
24 Nov)".

**Mend, in STAGE-1-PROMPT B8 Finish,** replace "six shots then the click;" with "six shots then the click heard by
mix() as the empty-click row the builder adds as its first value;".

**Question for the advisor (recommended option first).** Does the empty click need a data/sounds.json row?
- Recommended: yes. The builder adds one one_shot row to data/sounds.json as its first values (its name, recipe,
  level and reach key, logged in DECISIONS.md), because a cue with no row cannot be heard or named in mix(); the
  oracle checks the row and the name mix() reports. Cost: one sound row to make and one name for the builder to
  choose.
- Alternative: no row. The click stays a state and a timing value (tune.json's `gun.empty_click_cue_s` 0.3 s), and
  the Finish checks the click at the sixth shot against the tune value, not by a mix() name. Cost: the oracle checks
  a state, not a sound, and "heard by mix()" is dropped from the Finish.

**Why.** Sounds live in sounds.json (BLUEPRINT-05 data lines); the plan names no row, so either the builder adds one
and the oracle reads it, or the check is a state check. The row's name, recipe and level are the builder's first
values, not this pre-read's.

### 4. 6.11.6 says the simulator has no revolver row at 15 m; results.json has four (J08a row 3)

**Problem.** BLUEPRINT-06 6.11.6 says "At 15 m the table gives no revolver row." results.json's gun table has four
revolver 15 m rows (`revolver 15 m aimed arms`, head, legs, torso). A builder following 6.11.6 treats 15 m as a design
value to invent, and an oracle is told a case is missing that the simulator holds.

**Evidence.** results.json `guns`: "revolver 15 m aimed arms" hit_arms 0.207, hit_torso 0.468, miss 0.325;
"revolver 15 m aimed head" hit_head 0.256, hit_torso 0.420, miss 0.324; "revolver 15 m aimed legs" hit_legs 0.301,
hit_torso 0.373, miss 0.326; "revolver 15 m aimed torso" hit_torso 0.521, hit_arms 0.069, hit_legs 0.080, miss
0.330. There are 24 gun rows in all (revolver 3, 8, 15 m and sawn-off 3, 10, 20 m, four zones each).

**Mend, in BLUEPRINT-06 6.11.6 How it works,** replace:

> At 15 m the table gives no revolver row. Moving targets have no simulator value either. Both take design values
> set at build and logged.

with:

> At 15 m the table gives four revolver rows (aimed at arms 20.7%, head 25.6%, legs 30.1%, torso 52.1% hit), as
> well as the 3 m and 8 m rows; whether B8 checks them is set in its case list. Moving targets have no simulator
> value and take design values set at build and logged.

**Why.** The plan must describe the simulator's table as results.json prints it; J08a row 3.

### 5. The shot count and case list disagree: CS-46 says 200 a case, 6.11.6 says 2,000 a case "of CS-23's cases", B8 names three cases, and results.json has 24 (question for the advisor; J08a row 4)

**Problem.** Three case lists and two counts are in play:
- B8 Finish: "2,000 aimed shots a case within 5 points of the simulator (revolver: arm at 3 m 63%, legs at 8 m 47%,
  body at 8 m 79%)", three cases, all revolver, no sawn-off case though LAB-RANGE-REVOLVER-SAWNOFF is built.
- BLUEPRINT-06 6.11.6 Standard: "fires 2,000 steady aimed shots in each of CS-23's cases". CS-23's Test names six
  rows (revolver 3 m arm, 8 m legs, 8 m body, sawn-off body at 3, 10, 20 m); results.json holds 24 rows.
- COMBAT-SYSTEM.md CS-46 Test: "200 steady aimed shots in each of CS-23's cases sit within 5 points of the
  simulator's table". 6.11.6 and 6.11.1 both say 2,000 (at 200 a 5-point gap comes by chance about one in six).
The count spread (200, 2,000) is a plain contradiction and the CS-46 200 is stale against 6.11.6's chosen 2,000;
the case list is the advisor's scope call (3 cases is 6,000 shots, 24 cases is 48,000).

**Evidence.** STAGE-1-PROMPT B8 Finish quoted above; BLUEPRINT-06 6.11.6 Standard quoted above; COMBAT-SYSTEM.md
CS-46 Test: "200 steady aimed shots in each of CS-23's cases sit within 5 points of the simulator's table, else the
sway rows are retuned and logged (6.11.6)"; results.json `guns` has 24 keys; COVERAGE-1.csv line 511 builds 6.11.6
at B8; BLUEPRINT-06 6.11.1: "at 200 runs a 5-point gap comes by chance alone up to about one time in six". The
sawn-off case's hit share is from results.json's `sawn_off 3 m aimed torso` row, `hit_torso` 1.0, `dead` 0.495; the
revolver cases' amended shares are item 6's.

**Mend, in COMBAT-SYSTEM.md CS-46 Test,** replace:

> 200 steady aimed shots in each of CS-23's cases sit within 5 points of the simulator's table, else the sway rows
> are retuned and logged (6.11.6)

with:

> 2,000 steady aimed shots in each of CS-23's cases sit within 5 points of the simulator's table, else the sway
> rows are retuned and logged (6.11.6)

**Question for the advisor (recommended option first).** Which cases does B8 check?
- Recommended: name the list once, four cases (3 m arm, 8 m legs, 8 m body revolver; 3 m body sawn-off), which is
  the three B8 already names plus one sawn-off case. In STAGE-1-PROMPT B8 Finish, replace "2,000 aimed shots a case
  within 5 points of the simulator (revolver: arm at 3 m 63%, legs at 8 m 47%, body at 8 m 79%)" with "2,000 aimed
  shots a case within 5 points of the simulator (revolver: arm at 3 m 64.1%, legs at 8 m 47.2%, body at 8 m 76.5%;
  sawn-off: body at 3 m hit 100.0%, kills 49.5%)"; in 6.11.6 Standard, replace "in each of CS-23's cases" with "in
  each of B8's four listed cases (B8's Finish names them; the other 20 rows of results.json are recorded for later
  steps and not checked here)". (The percentages in that text are the amended ones from item 6.)
- Alternative: check all 24 rows of results.json at 2,000 shots each (48,000 shots); then state that in B8 Finish
  and 6.11.6 ("each of results.json's 24 gun rows") and name the count in one place.

**Why.** One count and one case list for the builder and oracle; J08a row 4 says the run count and the noise budget
change eight-fold. CS-46's 200 contradicts 6.11.6's 2,000 already chosen by queue item 13c.

### 6. The simulator figures quoted in B8's Finish, 6.11.6, CS-23 and RT-10 disagree with results.json

**Problem.** results.json (the simulator's home, revision 1) gives 64.1% for the revolver at 3 m aimed at the arm,
47.2% at 8 m aimed at the legs, 76.5% at 8 m aimed at the torso and a 16.2% death share for the sawn-off at 10 m. The
plan and parts quote 63%, 47%, 79% and 18%. The 5-point window hides most of this, but an oracle taking the quoted
bar from the block tests against a value the simulator does not hold, and 79% versus 76.5% moves the edge of the
window.

**Evidence.** results.json `guns`: "revolver 3 m aimed arms" hit_arms 0.641, dropped_weapon 0.541, hit_torso 0.358,
dead 0.106; "revolver 8 m aimed legs" hit_legs 0.472, hit_torso 0.445, miss 0.083, dead 0.147, cannot_run 0.424;
"revolver 8 m aimed torso" hit_torso 0.765, dead 0.221; "sawn_off 10 m aimed torso" dead 0.162; "sawn_off 3 m aimed
torso" dead 0.495; "sawn_off 20 m aimed torso" dead 0.009.
The tree reads:
- STAGE-1-PROMPT B8 Finish: "revolver: arm at 3 m 63%, legs at 8 m 47%, body at 8 m 79%".
- BLUEPRINT-06 6.11.6 first values: "Revolver at 3 m aimed at the arm: hits it 63% (54% drop the weapon); strays
  into the body 37%." / "Revolver at 8 m aimed at the legs: hits them 47%; the body 44%; misses 9%." / "Revolver at
  8 m aimed at the body: hits 79%." / "Sawn-off at the body: kills 50% at 3 m, 18% at 10 m and 1% at 20 m."
- COMBAT-SYSTEM.md CS-23 Test: "revolver at 3 m aimed at the arm hits it 63% (54% drop the weapon), strays into the
  body 37%, kills 10%; at 8 m aimed at the legs hits them 47% (42% cannot run), the body 44%, misses 9%, kills 15%;
  at 8 m aimed at the body hits 79%, kills 21%; sawn-off at the body: 3 m kills 50%, 10 m 18%, 20 m 1%".
- BLUEPRINT-01 RT-10 How: "a revolver body shot at 8 m hits 79% and kills 21%, the sawn-off kills 50%, 18% and 1%
  at 3, 10 and 20 m (leads, combat/SIM revision 1)".

**Mend.** Quote results.json's own figures in each line:
- In STAGE-1-PROMPT B8 Finish, replace "(revolver: arm at 3 m 63%, legs at 8 m 47%, body at 8 m 79%)" with
  "(revolver: arm at 3 m 64.1%, legs at 8 m 47.2%, body at 8 m 76.5%)".
- In BLUEPRINT-06 6.11.6 first values, replace "hits it 63%" with "hits it 64.1%"; "hits them 47%; the body 44%;
  misses 9%" with "hits them 47.2%; the body 44.5%; misses 8.3%"; "hits 79%." with "hits 76.5%."; "kills 50% at
  3 m, 18% at 10 m and 1% at 20 m." with "kills 49.5% at 3 m, 16.2% at 10 m and 0.9% at 20 m.".
- In COMBAT-SYSTEM.md CS-23 Test, replace "hits it 63% (54% drop the weapon), strays into the body 37%, kills 10%;
  at 8 m aimed at the legs hits them 47% (42% cannot run), the body 44%, misses 9%, kills 15%; at 8 m aimed at the
  body hits 79%, kills 21%; sawn-off at the body: 3 m kills 50%, 10 m 18%, 20 m 1%" with "hits it 64.1% (54.1% drop
  the weapon), strays into the body 35.8%, kills 10.6%; at 8 m aimed at the legs hits them 47.2% (42.4% cannot
  run), the body 44.5%, misses 8.3%, kills 14.7%; at 8 m aimed at the body hits 76.5%, kills 22.1%; sawn-off at the
  body: 3 m kills 49.5%, 10 m 16.2%, 20 m 0.9%".
- In BLUEPRINT-01 RT-10 How, replace "a revolver body shot at 8 m hits 79% and kills 21%, the sawn-off kills 50%,
  18% and 1% at 3, 10 and 20 m" with "a revolver body shot at 8 m hits 76.5% and kills 22.1%, the sawn-off kills
  49.5%, 16.2% and 0.9% at 3, 10 and 20 m".

**Why.** One home for simulator figures; the parts say they come from combat/SIM revision 1.

*The bot-gap clash that the first draft listed as B8 item 7 is the same problem as B5 item 3, where the single
question is asked for B5, B6 and B8; no B8 Finish change is made until it is answered.*

---

## B8b Armed men and cover

The block: STAGE-1-PROMPT heading 5, "B8b Armed men and cover" (Builds LAB-RANGE-COVER-HARDSOFT LAB-RANGE-ARMED-MEN
LAB-RANGE-HOLDUP CS-36 CS-37 CS-39 CS-42; Reads CS-23 CS-46 CS-10, data/cover.json; Proves lab-range; Finish the lab
tests of CS-36, CS-37, CS-39 and CS-42 pass, CS-37's car-door share at 2,000 shots, every listed prop has a cover
kind). No B8b oracle exists yet.

### 1. CS-37's test count and B8b's bar disagree: 200 shots a class in the part, "at 2,000 shots" in the Finish, and the old car-door share (J08a row 1)

**Problem.** CS-37's current replacement text (COVER-PENETRATION-2026-12.md section 6) tests "200 revolver shots at
90 degrees into each class ... pass within 5 points of the table", and the table's car door is `car_body,
revolver_through 0.75` in data/cover.json; the old CS-37 text ("200 steady revolver shots at a target behind a car
door pass 68%") is superseded on 3 December. B8b Finish asks for "CS-37's car-door share at 2,000 shots". The count
contradicts the part's own test tenfold, and "car-door share" is the superseded number, not cover.json's class row.
B8 item 5 and 6.11.1 give the reason the count must be 2,000: at 200 runs a 5-point gap comes by chance about one
time in six, and across eleven classes that false-fails often.

**Evidence.** COMBAT-SYSTEM.md CS-37: "Superseded on 3 Dec 2026: COVER-PENETRATION-2026-12.md section 6 (cover by
material class) replaces this part". COVER-PENETRATION-2026-12.md section 6 Standard: "B (range lab, one each of
the eleven classes and a car): 200 revolver shots at 90 degrees into each class (packed at 20 cm and 45 cm deep,
partition one wall and three) pass within 5 points of the table; 0 of 200 through masonry, heavy metal or the car's
engine end; through a car door at 20 degrees, half the 90-degree rate within 5 points; at 5 degrees none through
any class; birdshot through a 2 cm board at 2 m in 10 of 10 and at 6 m in 0 of 10". data/cover.json `rows` class
car_body: `revolver_through: 0.75`. STAGE-1-PROMPT B8b Finish: "the lab tests of CS-36, CS-37, CS-39 and CS-42
pass, CS-37's car-door share at 2,000 shots;". BLUEPRINT-06 6.11.1: "at 200 runs a 5-point gap comes by chance alone
up to about one time in six".

**Mend, in COVER-PENETRATION-2026-12.md section 6 Standard,** replace "200 revolver shots" with "2,000 revolver
shots" and "0 of 200 through masonry" with "0 of 2,000 through masonry". The count then lives once, in the part's
Standard, at the same 2,000 as B8 item 5.

**Mend, in STAGE-1-PROMPT B8b Finish,** replace:

> CS-37's car-door share at 2,000 shots;

with:

> CS-37's test passes at its Standard's counts and angles, within 5 points of data/cover.json's table;

**Why.** One count and one table in the part and the block; J08a row 1. The table is data/cover.json, the build's
home for the class rows, and the part's Standard is the count's home; the Finish names the test rather than repeating
a number.

### 2. B8b does not read the file that now holds CS-37's text (new)

**Problem.** B8b Builds CS-37, but CS-37's text in COMBAT-SYSTEM.md is marked superseded and points to
COVER-PENETRATION-2026-12.md section 6; B8b Reads lists only "CS-23 CS-46 CS-10; data/cover.json." and never names
COVER-PENETRATION-2026-12.md or section 8 (the shows and sounds CS-37 builds). COVERAGE-1.csv's CS-37 row also
names combat/COMBAT-SYSTEM.md as its blueprint_home.

**Evidence.** STAGE-1-PROMPT B8b Reads: "Reads: CS-23 CS-46 CS-10; data/cover.json." COMBAT-SYSTEM.md CS-37 line:
"the text below is kept as the record of 2 Dec and is not carried into the blueprint." COVER-PENETRATION-2026-12.md
has "## 6. Replacement text for CS-37" and "## 8. What the player sees and hears". COVERAGE-1.csv line 550:
"CS-37,added after STAGES,B8b,lab-range,...,CS-37,combat/COMBAT-SYSTEM.md,...".

**Mend, in STAGE-1-PROMPT B8b Reads,** replace:

> Reads: CS-23 CS-46 CS-10; data/cover.json.

with:

> Reads: CS-23 CS-46 CS-10; blueprint/combat/COVER-PENETRATION-2026-12.md; data/cover.json.

**Mend, in COVERAGE-1.csv line 550,** change the blueprint_home cell `combat/COMBAT-SYSTEM.md` to
`combat/COVER-PENETRATION-2026-12.md`.

**Why.** Heading 4: "Read every part with part.py"; the part's current text lives in the replacement file, and a
builder told only COMBAT-SYSTEM.md reads a section that says it is not carried into the blueprint.

### 3. "Every listed prop has a cover kind" has no list, no home, and uses the superseded hard/soft wording (question for the advisor)

**Problem.** B8b Finish asks "every listed prop has a cover kind", which echoes old CS-37's "every prop in the props
list carries a cover kind (hard, soft or none)". The current CS-37 Standard says "every prop in the props list
carries a class (and a thickness where the class has a band)". In the data, data/map.json's `props` holds 1,596
items of 9 kinds (`bench, bicycle, crates, dustbin, fish_boxes, grit_bin, litter, sign, tub`) with no class or
thickness field; data/cover.json holds the eleven class rows, `car_zones` and `car_gaps`, and no prop rows or
prop-kind map. So the Finish cannot be measured: there is no list in the tree that gives a prop a cover class, and
"cover kind" is the old vocabulary while the rule is by material class. Some kinds (litter) plainly have no cover
class at all, and cover.json has no row meaning "no cover".

**Evidence.** STAGE-1-PROMPT B8b Finish: "every listed prop has a cover kind." COVER-PENETRATION section 6 Standard:
"S: every prop in the props list carries a class (and a thickness where the class has a band)". data/map.json
`props.items` records have keys `id, kind, x, y, road, src` (9 kinds counted above; 1,596 items). data/cover.json
`rows`: 11 classes (masonry, heavy_metal, plate_steel, car_body, sheet_metal, glass, windscreen, board,
heavy_timber, partition, packed), no `props`.

**Mend, in STAGE-1-PROMPT B8b Finish,** replace:

> every listed prop has a cover kind.

with:

> every prop in data/map.json's props list carries a class from data/cover.json (and a thickness where the class
> has a band), or is marked no cover.

**Question for the advisor.** Where should the prop-to-class rows live, and is "no cover" allowed for a kind such
as litter? The recommended option: add a `prop_kinds` block to data/cover.json keyed by the nine kinds in
data/map.json's `props.kinds`, each `{ "class": "<one of the eleven>", "band_unit": "...", "thickness": ... }` or
`{ "class": "none" }` for litter, with the class choices and thicknesses as the builder's first values logged in
DECISIONS.md (data/cover.json already says "One row per material class (CS-37)" and holds car zones, so it is the
cover home).

**Why.** Without a list and a home the "every prop" test has nothing to read; the change from "cover kind" to
"class and thickness where the class has a band" is CS-37's own current text.

### 4. Cover impact and punch-through sound keys are owed by data/cover.json, absent from sounds.json, and named by no B8b finish line (question for the advisor; new)

**Problem.** data/cover.json's `how_to_read` says "impact_sound and through_sound are keys sounds.json owes
(hand-over)" and "cover.impact.tyre is a key sounds.json owes". Each of the eleven class rows carries an
`impact_sound` key (`cover.impact.masonry`, `cover.impact.heavy_metal`, `cover.impact.plate_steel`,
`cover.impact.car_body`, `cover.impact.sheet_metal`, `cover.impact.glass`, `cover.impact.windscreen`,
`cover.impact.board`, `cover.impact.heavy_timber`, `cover.impact.partition`, `cover.impact.packed`), the car tyre
zone adds `cover.impact.tyre`, and the nine soft classes' `through_sound` is `cover.through`. data/sounds.json has
none of these keys (searched both data/sounds.json and production/lane/blueprint/data/sounds.json: 0 matches), and
CS-37's How it works requires "Each class has its own impact sound, and a shot through cover adds a punch-through
sound on the far side, heard by the man behind it". B8b's Finish has no line for them and no other step owns them.

**Evidence.** data/cover.json `how_to_read`, `rows[*].impact_sound`, `rows[*].through_sound`, `car_zones[tyre].
impact_sound`; COVER-PENETRATION-2026-12.md section 8 Hearing; STAGE-1-PROMPT B8b Builds and Finish (no sound).

**Mend, in STAGE-1-PROMPT B8b Finish,** with item 3's replacement in place, append:

> ; each class's impact sound and the punch-through sound are heard by mix() under the names data/cover.json gives
> (cover.impact.<class>, cover.impact.tyre, cover.through), named by data/sounds.json rows the builder adds as its
> first values.

**Question for the advisor (recommended option first).** Who adds the cover sound rows, and are they B8b's work?
- Recommended: the builder adds one one_shot row per key (the twelve impact keys and `cover.through`) to
  data/sounds.json as its first values, with names, recipes and levels logged in DECISIONS.md, because the keys are
  already referenced by data/cover.json and CS-37's How it works requires them. Cost: 13 rows inside B8b's 1.2 to
  1.8 h; if the step's cap cannot hold them, the advisor splits them out.
- Alternative: a separate sound item makes the 13 rows before B8b, and B8b's Finish checks only that each key is
  present and heard. Cost: one more item and a dependency for B8b, in exchange for a smaller B8b.

**Why.** The keys are already referenced by data/cover.json and the rule requires them; with no step or finish line
they are a silent hole at the range lab's hard-and-soft drill. The names are data/cover.json's own; their recipes and
levels are the builder's first values, not this pre-read's.

---

## B8c Crews, flanks and the hunt

The block: STAGE-1-PROMPT heading 5, "B8c Crews, flanks and the hunt" (Builds LAB-RANGE-PINNED-FLANKER
LAB-RANGE-COUNTING-SHOTS LAB-RANGE-HUNTED-MAN CS-38 CS-40 CS-41; Reads CS-36 CS-37 CS-39, data/cover.json; Proves
lab-range; Finish the lab tests of CS-38, CS-40 and CS-41 pass, the three drills whole by pad twice from one seed).
No B8c oracle exists yet.

### 1. CS-40's four gun orders are owed data missing from data/verbs.json, and B8c does not read data/verbs.json

**Problem.** B8c builds CS-40, whose orders are speech ("Cover me", "Go round", "Hold", "Go!", "Out!") and whose
test needs them heard ("the leader's 'Go round' is heard by Frank's position at 30 m by day") and obeyed. CS-40's
Hand-over says "data/verbs.json owes the four gun orders (cover me, go round, hold, out) as order words under the
order verb"; BLUEPRINT-01 and GUNFIGHT-RULES shortfall 8 repeat it. data/verbs.json's `order` row still lists only
the seven non-gun orders ("with me, wait here, watch that, fetch him, take this there, drive, lean on him"), and
B8c's Reads names only "CS-36 CS-37 CS-39; data/cover.json." The builder has to invent the order words or cannot
prove CS-40's test.

**Evidence.** data/verbs.json `order` row `verb`: "order a man at his side (with me, wait here, watch that, fetch
him, take this there, drive, lean on him)"; no string "cover me" or "go round" appears in data/verbs.json.
COMBAT-SYSTEM.md CS-40 Status: "Hand-over: data/verbs.json owes the four gun orders (cover me, go round, hold, out)
as order words under the order verb." GUNFIGHT-RULES-2026-12.md shortfall 8; BLUEPRINT-01 CS-40 Hand-over:
"verbs.json owes the four gun orders". STAGE-1-PROMPT B8c Reads: "Reads: CS-36 CS-37 CS-39; data/cover.json."

**Mend.**
- In data/verbs.json, the `order` row, replace `"verb": "order a man at his side (with me, wait here, watch that,
  fetch him, take this there, drive, lean on him)"` with `"verb": "order a man at his side (with me, wait here,
  watch that, fetch him, take this there, drive, lean on him; with a gun, the four gun orders: cover me, go round,
  hold, out)"`, and append to `"source"` and `"src"`: "; CS-40, GUNFIGHT-RULES-2026-12.md (the four gun orders)".
  The verb book is rendered from this file, so the book is not edited by hand.
- In STAGE-1-PROMPT B8c Reads, replace:

  > Reads: CS-36 CS-37 CS-39; data/cover.json.

  with:

  > Reads: CS-36 CS-37 CS-39; data/cover.json, verbs.json.

**Why.** CS-40's own hand-over names verbs.json as the home; without the four order words the lab's leader cannot
give them and the part's test ("Go round" heard, a flanker refuses, rush on the sixth shot) has no row to read. J08a
found B8c otherwise ready.

---

## B9 The labs page

The block: STAGE-1-PROMPT heading 5, "B9 The labs page" (Builds 9.9; Reads 6.11.1 to 6.11.6; Proves the labs page;
Finish the published page opens to Labs and every drill starts, the row asking for his notes is written, and from C5
and C6 every lab's materials and props carry C5's grime and C6's wet rows, and no lab shows a black frame; Routes P).
No B9 oracle exists yet. The labs themselves are not built on this tree yet (no lab code in src/), so these mends are
against the plan and parts only.

### 1. B9 builds 9.9, a measuring sheet marked machinery with no coverage row, while its Finish is the labs page's (question for the advisor; J08a row 1)

**Problem.** B9's Builds is "9.9" alone. 9.9 "Feel measurement" is "Measuring sheets for driving and the other felt
verbs and activity shares, from footage, outside only", Status "machinery. Coverage row: none (group 9 is not met by
the player)", Standard "DRIVING-MEASUREMENT-METHOD: five samples a number, two independent measurers, clips played
never downloaded". It contains no page, no menu and no notes. COVERAGE-1.csv's only B9 row is 9.9 (blueprint_home
BLUEPRINT-09-machinery) with note "Feel measurement: the labs page and his notes (first values replaced by measured
rows)", which contradicts 9.9's own text and coverage status. Meanwhile the page, the menu and the notes box are
6.11.1's, built at B1 (COVERAGE-1.csv line 508: "6.11.1,blueprint part,B1,lab-walking"), and BUILD-METHOD section 4.5
and the step table (line 538) place "the labs published as a playable page; the row asking for his notes" at B9. B9
has no part of its own that produces its Finish.

**Evidence.** BLUEPRINT-09-machinery.md 9.9: "Measuring sheets for driving and the other felt verbs and activity
shares, from footage, outside only." and "Status: machinery. Coverage row: none (group 9 is not met by the player)."
STAGE-1-PROMPT B9: "Builds: 9.9." and "Proves: the labs page. Finish: the published page opens to Labs and every
drill starts; the row asking for his notes is written." COVERAGE-1.csv line 310: "9.9,blueprint part,B9,labs-page,
test/oracles/B9/,test/drivers/labs-page/,...,Feel measurement: the labs page and his notes...". B1 Builds 6.11.1.

**Question for the advisor (recommended option first).** What is B9's built part?
- Recommended: make B9 the final publishing and cross-lab check of the page 6.11.1 describes, not 9.9. Replace B9
  "Builds: 9.9." with "Builds: 6.11.1's labs page (published at B9; a COVERAGE-1.csv row 'labs-page' under part
  6.11.1, built_in_step B9, oracle folder test/oracles/B9/, driver test/drivers/labs-page/). 9.9 is machinery with
  no coverage row and is not built here." and in COVERAGE-1.csv line 310 either mark 9.9 as machinery with no
  coverage row (remove the B9 row) or move 9.9 to a measurement item outside the step marks.
- Alternative: make B9's Finish 9.9's measuring sheet (the driving and felt-verb measurement sheets) and move the
  page Finish ("the published page opens to Labs and every drill starts", the notes row) to B1, which builds 6.11.1.

**Why.** Heading 4: "Builds lists ids from COVERAGE-1.csv's built_in_step"; a machinery sheet with no coverage row
cannot be a build id, and as written B9 has nothing that produces its own Finish. J08a row 1 names the same.

### 2. 6.11.1 says the labs are published "right after the foundation", while the look (C5 to C7) now comes between the foundation and B1, and B9 publishes (new)

**Problem.** 6.11.1's How it works (a line B1 builds) says the labs are "published as a playable page when ready,
early in stage 1, right after the foundation". After LOOK-FIRST-1 (7 December) the order is A1 to A6, then C5, C6,
C7 (the look), then B1 to B8c, then B9; the labs are built "under the look" (STAGE-1-PROMPT heading 6) and the page
is published at B9 (BUILD-METHOD 4.5 and step table line 538; STAGE-1-PROMPT B9 Finish; B1's Finish has no page
clause). The line is stale and contradicts both the order and who publishes.

**Evidence.** BLUEPRINT-06-interface.md line 356: "The labs are published as a playable page when ready, early in
stage 1, right after the foundation, so he can try them before stage 1 ends (DESIGN-QUEUE item 14; BUILD-METHOD
phase B)." STAGE-1-PROMPT heading 5: "C5 to C7, the look, keep their ids and run after A6 and before B1"; heading 6:
"The labs are parts 6.11.1 to 6.11.6, built at B1 to B8c on the game's own code and tuning data, under the look";
B1 Finish has "Labs on the title screen ..." and no publishing sentence; BUILD-METHOD line 318: "B9 publishes the
labs page"; line 538 table: "B9 The labs page ... the labs published as a playable page; the row asking for his
notes".

**Mend, in BLUEPRINT-06-interface.md 6.11.1 (line 356),** replace:

> The labs are published as a playable page when ready, early in stage 1, right after the foundation, so he can try
> them before stage 1 ends (DESIGN-QUEUE item 14; BUILD-METHOD phase B).

with:

> The labs are published as a playable page when the five labs are built, at B9, after the look (C5 to C7) and the
> labs' steps (B1 to B8c), so he can try them before stage 1 ends (DESIGN-QUEUE item 14; BUILD-METHOD phase B).

**Why.** One order sentence matching LOOK-FIRST-1 and BUILD-METHOD; without it B1's builder may publish early or
watch for a page step it does not have.

### 3. The cross-lab grime and wet-row check is over-scoped for 0.9 share and cannot be measured as written (question for the advisor; J08a row 2)

**Problem.** B9's Finish asks that "every lab's materials and props carry C5's grime (5.12.5) and C6's wet rows, and
no lab shows a black frame". Four things make that unmeasurable at B9 as written:
- The five labs' materials and props are built at B1 to B8c (walking, driving, fight ring, stealth yard, gun range,
  with their drills' cars, targets, knives and cover props). A miss is a fix in those steps' files, not B9's, and
  0.9 share (0.5 to 0.8 hours) cannot absorb five labs of fixes. J08a row 2 says the same.
- C6's wet definition (C6-O1, quoted in J13 FIXES.md) is "every lit material ... in the scene drawn at A4a's four
  outdoor stands and the game's camera, outdoor when the mesh's centre lies inside data/map.json's footprint grown
  by 20 m". Labs are small built places that may stand outside that footprint (C6's own note: "this build's rooms
  are drawn far off the map"), and their props only appear in particular drills, so C6-O1's walk neither reaches nor
  classes them.
- C5's list function `surfacesWithout(mapTown.root, gfx().scene)` (src/render/grime.js line 136, src/main.js line
  480) reads only `mapTown.root`; anything drawn outside that root is counted by group name in `elsewhere`, not
  checked. Labs' own meshes and props are therefore not tested by the existing S-line.
- Nothing in B9 names the scenes, drills or stands at which the labs' materials are read, nor how a lab frame is
  tested for grime and wet rows.

**Evidence.** STAGE-1-PROMPT B9 Finish; C5 README ("grime over the labs at B9 ... 5.12.5's grime script ('a script
lists any building piece or prop without vertex grime or a macro row') is in Builds but not in C5's Finish");
C6's wet() schema (C6 README: `wetRow` is "5.12.1's four numbers [darkening, roughness multiplier, vertical
wetness, beads] (null only where outdoor is false)"); 5.12.1 (BLUEPRINT-05-looks-sound.md line 572: "Each material
carries four numbers, its wet row: darkening, roughness multiplier when wet, wetness on vertical faces, and rain
bead amount."); C6-O1's row check (four finite numbers, darkening, vertical wetness and beads in 0 to 1, roughness
multiplier in (0, 1], glass 0, 1, 0, 0; outdoor when the mesh centre lies inside data/map.json's footprint grown by
20 m); C6-o1's definition quoted in J13 FIXES.md C6 item 1; src/render/grime.js line 136 to 155; src/main.js line
476 to 480; J08a row 2.

**Question for the advisor (recommended option first).** Move each lab's grime and wet-row check to the step that
builds the lab, and leave B9 a read-only cross-lab regression?
- Recommended: in B1, B3, B5, B6 (with 6.11.5), B7 and B8 (and B8b, B8c where they add props) add to each Finish
  "its lab's materials and props carry C5's grime (5.12.5) and C6's wet rows, checked over every drill start's drawn
  scene"; in B9's Finish replace "every lab's materials and props carry C5's grime (5.12.5) and C6's wet rows" with
  "a read-only sweep re-runs each lab's grime and wet-row check at every lab's first drill start (no fixes at B9)".
  For the measure, define it once: "a lab's grime check calls surfacesWithout on the lab's own root with the drawn
  scene (the same function C5's S line uses); its wet check lists every lit material drawn in the drill and requires
  each to carry 5.12.1's wet row of four finite numbers (darkening, roughness multiplier when wet, wetness on
  vertical faces, rain bead amount) within C6-O1's ranges (darkening, vertical wetness and beads in 0 to 1,
  roughness multiplier in (0, 1], glass 0, 1, 0, 0). For this check every lit material drawn in a lab is treated
  as outdoor, because the labs are separate places away from the town map and C6-O1's outdoor test (mesh centre
  inside data/map.json's footprint grown by 20 m) does not reach them, so each lab material needs its 5.12.1 wet
  row."
- Alternative: keep the sweep at B9 as written, giving B9 a larger share (about 1.5 to 2.0, not 0.9), and add to
  B9's Finish the same definition and the list of lab drill starts to walk.

**Why.** The existing C5 and C6 checks are tied to the map town's root and footprint; the labs are separate places.
Moving the check to the step that builds each lab lets a miss be fixed there and keeps B9 inside its 0.9 share, as
J08a recommends.

### 4. "No lab shows a black frame" states no bar, no resolution and no frames

**Problem.** B9 Finish says "no lab shows a black frame" and nothing more. C5-O4's regression guard reads a
near-black share at or under 0.9 from a 160 by 90 screenshot at A4a's five stands, every 60 steps of the walk and
every 30 of 300 ticks inside the office; C7's night bar is at most 0.45 at 320 by 180. Without a stated threshold,
resolution, sample or which frames of a lab, an oracle cannot write the check; at night or in a dark drill a lab
legitimately has more dark pixels than a day frame, so "black frame" must reuse a stated bar.

**Evidence.** STAGE-1-PROMPT B9 Finish: "and no lab shows a black frame." test/oracles/C5/o4-no-black-frame-s01.mjs
and C5 README O4: "near-black share at or under 0.9 at A4a's five stands, every 60 steps of the S01 walk from New
game (the ferry shot included) and every 30 of 300 ticks inside the office"; test/oracles/C5/c5lib.mjs line 64
(decodes the screenshot at 160 by 90); STAGE-1-PROMPT C7 Finish "near-black share at most 0.45" at night.

**Mend, in STAGE-1-PROMPT B9 Finish,** replace:

> and no lab shows a black frame.

with:

> and no lab frame is black: at each lab's drill start and every 30 ticks of its first 300, a screenshot decoded at
> 160 by 90 has a near-black share at or under 0.9 at black_level 24 (C5-O4's bar).

**Why.** The bar and the sampling are C5-O4's own, already written and calibrated in the tree; stating them makes
the oracle possible without a new threshold.

### 5. B9 Reads omits 5.12.5 and 5.12.1, the parts its Finish cites (new)

**Problem.** B9 Finish cites "C5's grime (5.12.5) and C6's wet rows", but B9 Reads is only "6.11.1 to 6.11.6".
Heading 4: "Reads adds parts and files beyond those"; a step held to 5.12.5 and 5.12.1's standards must read them.
(The wet rows are 5.12.1; 6.11.1 to 6.11.6 do not carry them.)

**Evidence.** STAGE-1-PROMPT B9 Reads: "Reads: 6.11.1 to 6.11.6." B9 Finish: "every lab's materials and props carry
C5's grime (5.12.5) and C6's wet rows". C6 builds 5.12.1 (COVERAGE-1.csv line 499); C5 builds 5.12.5 (line 503).

**Mend, in STAGE-1-PROMPT B9 Reads,** replace:

> Reads: 6.11.1 to 6.11.6.

with:

> Reads: 6.11.1 to 6.11.6; 5.12.5 5.12.1.

**Why.** The step's check would rest on two standards it does not list; adding them follows the Reads rule.

### 6. "The row asking for his notes is written" names no file, no writer and no marker for an oracle to check (question for the advisor; new)

**Problem.** B9 Finish says "the row asking for his notes is written." His page's items live in
production/approvals/needs-you/items.json, written by tools/needs_you_page.py and published to the one page with the
Artifact tool (the his-page skill), and BUILD-METHOD 4.5 says the B9 row asks "for about 20 minutes on his pad and his
notes". The block names neither the file, the writer, nor a marker. An oracle at test/oracles/B9/ cannot read a live
page, and the builder and the door-only drivers cannot write or read the page; BUILD-METHOD 382 also moves anything
that asks for approval to a daytime advisor job, with B9's page as the stated exception. Who writes the row, when it
is written and what the oracle reads are all unstated.

**Evidence.** STAGE-1-PROMPT B9 Finish: "the row asking for his notes is written." BUILD-METHOD line 318: "B9
publishes the labs page and writes a row to his page asking for about 20 minutes on his pad and his notes." BUILD-
METHOD line 382: "publishing: a 'ready to publish' row; the build does not wait for it, except at B9, where his
notes need the page". .claude/skills/his-page/SKILL.md: items' home is production/approvals/needs-you/items.json,
written by tools/needs_you_page.py, each item carrying id, added, text, links, recommendation, state and tag; the
page is published with the Artifact tool, which a build session does not hold.

**Question for the advisor (recommended option first).** Who writes B9's notes row, and what does the oracle read?
- Recommended: the production session (the advisor's daytime job) writes the row into items.json and publishes it by
  the his-page method, using the text B9's builder returns in its step report; B9's oracle checks the row's fields in
  items.json (id, added, text naming the labs page link, state open), which is in the tree, not the live page. Cost:
  the oracle runs after the session writes the row, and the row's publication is the session's routine page check.
- Alternative: the builder writes the row into items.json itself and the session only publishes it. Cost: the builder
  is trusted with the page's items file, in exchange for an oracle that can read the row directly at the step.
- Alternative: drop the row from B9's Finish and leave the ask to the session's page routine. Cost: B9's Finish no
  longer covers the ask BUILD-METHOD 4.5 requires.

**Mend (the recommended option's Finish text), in STAGE-1-PROMPT B9 Finish,** replace:

> the row asking for his notes is written.

with:

> the row asking for about 20 minutes on his pad and his notes is open in production/approvals/needs-you/items.json
> (BUILD-METHOD 4.5), its text naming the labs page link.

**Why.** Naming the home file, the writer and the ask's content gives the oracle and the builder one measurable place,
and ties the row to BUILD-METHOD 4.5's wording. The row itself must still be published to his page by the his-page
method; who does that is the advisor's call.

---

## Final merged Finish and Builds texts

Where several items in one block touch the same Finish line or Builds line, the parts read together would break
their own quoted old strings if applied one by one. These are the final lines, with the mends applied and every
question-dependent clause marked [item N, recommended: ...]; an unmarked clause is a mend only and is not a
recommendation. Each line replaces the block's current Finish or Builds line in one edit, and the individual Finish
substitutions above are its working, not a second application. Nothing here decides a question.

**B8 Finish** (items 1, 2, 3, 5 and 6; items 1, 2, 3 and 5 marked):

> the four drills whole; 2,000 aimed shots a case within 5 points of the simulator [item 5, recommended: (revolver:
> arm at 3 m 64.1%, legs at 8 m 47.2%, body at 8 m 76.5%; sawn-off: body at 3 m hit 100.0%, kills 49.5%);
> alternative: each of results.json's 24 gun rows at 2,000 shots a case]; six shots then the click [item 3,
> recommended: heard by mix() as the empty-click row the builder adds as its first value; no-row alternative:
> checked at the sixth shot against tune.json's gun.empty_click_cue_s (0.3 s), not by a mix() name]; [item 1,
> recommended: the range lab offers shoot and reload from stage 1, and the town keeps them at stage 3]; CS-45's
> golden band rows; every shot heard by mix() [item 2, recommended: under the name of the data/sounds.json row the
> builder adds as its first value; alternative: under the six band names the plan fixes].

**B8b Finish** (items 1, 3 and 4; items 3 and 4 marked):

> the lab tests of CS-36, CS-37, CS-39 and CS-42 pass; CS-37's test passes at its Standard's counts and angles,
> within 5 points of data/cover.json's table; every prop in data/map.json's props list carries [item 3,
> recommended: a class from data/cover.json (and a thickness where the class has a band), or is marked no cover;
> no-cover alternative: a class from data/cover.json (and a thickness where the class has a band), with no prop
> marked no cover]; each class's impact sound and the punch-through sound are heard by mix() under the names
> data/cover.json gives (cover.impact.<class>, cover.impact.tyre, cover.through) [item 4, recommended: named by
> data/sounds.json rows the builder adds as its first values (13 rows); alternative: named by data/sounds.json rows
> a separate sound item adds before B8b].

**B9 Finish** (items 3, 4 and 6; items 3 and 6 marked):

> the published page opens to Labs and every drill starts; [item 6, recommended: the row asking for about 20 minutes
> on his pad and his notes is open in production/approvals/needs-you/items.json (BUILD-METHOD 4.5), its text naming
> the labs page link]. From C5 and C6 (LOOK-FIRST-1): [item 3, recommended: a read-only sweep re-runs each lab's
> grime and wet-row check at every lab's first drill start, with no fixes at B9], and no lab frame is black: at each
> lab's drill start and every 30 ticks of its first 300, a screenshot decoded at 160 by 90 has a near-black share at
> or under 0.9 at black_level 24 (C5-O4's bar).

**B6 and B7 Builds and Reads** (B6 item 1 and B7 item 1; the two questions interact: B6 item 1 decides where 6.11.5
and CS-12 sit, and B7 item 1 recommends moving 1.2.6 out of B7 to C7b. For each B6 option the B7 Builds line is given
both with 1.2.6 kept (B7 item 1's alternative) and without it (B7 item 1's recommendation); if 1.2.6 moves, C7b
Builds adds 1.2.6 and C7b Finish adds "the car tail whole by pad: a target car held at two junctions is a doubt and
at three is made, on G12's car line" (B7 item 1)):

B6 item 1, recommended option (move 6.11.5 and CS-12 to B6):

> Builds: 1.4.2 1.4.3 2.2.3 2.2.4 G12 6.11.5 CS-12 LAB-STEALTH-LIGHTDARK LAB-STEALTH-NOISYFLOOR.
>
> Builds (B7, 1.2.6 kept): 1.1.5 1.1.6 1.2.6 CS-28 1.4.1 1.6.11 LAB-STEALTH-GLANCE LAB-STEALTH-FOOTTAIL verb:crouch verb:hide verb:follow.
>
> Builds (B7, 1.2.6 moved to C7b): 1.1.5 1.1.6 CS-28 1.4.1 1.6.11 LAB-STEALTH-GLANCE LAB-STEALTH-FOOTTAIL verb:crouch verb:hide verb:follow.
>
> Reads: 6.11.5 CS-12 G12 1.4.2 1.4.3; data/verbs.json.

(the first line is B6's, the next two are B7's Builds with and without 1.2.6, the last is B7's Reads; B6's Reads
keeps "FOUNDATION B.4; CS-12; ...").

B6 item 1, alternative (move the two drills to B7):

> Builds: 1.4.2 1.4.3 2.2.3 2.2.4 G12.
>
> Builds (B7, 1.2.6 kept): 1.1.5 1.1.6 1.2.6 CS-28 1.4.1 CS-12 1.6.11 6.11.5 LAB-STEALTH-GLANCE LAB-STEALTH-FOOTTAIL LAB-STEALTH-LIGHTDARK LAB-STEALTH-NOISYFLOOR verb:crouch verb:hide verb:follow.
>
> Builds (B7, 1.2.6 moved to C7b): 1.1.5 1.1.6 CS-28 1.4.1 CS-12 1.6.11 6.11.5 LAB-STEALTH-GLANCE LAB-STEALTH-FOOTTAIL LAB-STEALTH-LIGHTDARK LAB-STEALTH-NOISYFLOOR verb:crouch verb:hide verb:follow.
>
> Reads: G12 1.4.2 1.4.3; data/verbs.json.

(the first line is B6's, the next two are B7's Builds with and without 1.2.6, the last is B7's Reads, unchanged;
B6's Reads keeps "FOUNDATION B.4; CS-12; ...").

---

Written by the Flash lane for the advisor; nothing here is applied to any plan, part, data or test.
