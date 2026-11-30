# Fresh review of the foundation pass

Reviewer: a fresh Opus session that wrote none of the files, 30 November 2026, on lane-2026-11. Read in full: FOUNDATION.md, TESTS.md, RANKING.md. Checked against: the helper's research (FOUNDATION-RESEARCH-2026-11-28.md), BLUEPRINT-02, -04 (4.1.1), -07 (7.7), -12, RULES-R01-R23, data/map.json, ties.json, light-weather.json, schemas.json, the C# Core (Perception.cs, Gossip.cs, MemoryStore.cs), the perception golden table (ue-probe/perception-golden), tools/lane/one-sim/PROGRESS.md, canon.md and RULINGS.md on wip, JAFAR-DECISIONS-28-29-NOV.md, his picks of 25 Nov, and the brief (BRIEF-BUILDPLAN-2026-11-30, Part B and the decisions of 27 Nov).

## Verdict

Not a pass yet. The design is sound in shape and close: the laws are as the brief states them, depth follows play stands beside them, the five data items are buildable and growth-ready, sources are real and honestly marked, and nothing breaks canon outright. Six faults must be mended first; each is a small edit, not a redesign.

### Must fix

1. One rule, one law. FOUNDATION A.3 and RANKING place seven rules under different laws: G05 (1 against 4), G15 (3 against 1), G23 (3 against 5), G27 (3 against 5), G29 (8 against 7), G32 (6 against 3), R22 (1 against 5). The pick says each rule sits under exactly one law. Choose one and make both files agree.
2. Law 2 says chance appears "only at the violent end", but B.7 also draws for G30's run variation and for build-time passes (role kits, residents), and B.6 computes crowd kit from a place-and-hour seed. Either widen law 2's wording ("chance in play only at the violent end; the run's variation and the build's seeded passes are draws from a seed, never in a rule's outcome") or drop those draws. Name the two seeds too: a fixed build seed in the content (same town every run, as B.1 says) and the run seed in the save (law 5). Today "the seed" means both.
3. Sound through walls changes goldens the file says hold. B.4 adopts WI-P09's "a wall passes a quarter of the reach". The Core subtracts 22 dB for a wall (Perception.WallAttenuation), and with r = 1.5 x 2^((L-A)/8) that cuts the reach to about 0.15, not 0.25. C.4 lists what holds and what is new, but not this: 50 occluded AudibleRadius rows and the occluded Heard rows would change. Say which model wins and list those rows as changing, or keep the Core's decibels as the meaning of "quarter".
4. Two rule tests expect what the Core's sight bands forbid. Perception.cs scales every band by LightFactor (0.786 at light 0.7), so under a lamp a stranger reads a face at most 6.3 m away. R4.1 expects a face at 8 m under the lamp; R4.3 expects a face at 20 m after a 1.2 s look (impossible for a stranger; recognition reaches 19.7 m only for a familiar watcher). Fix both figures. B.1 and R1.3 also scale the mark band by the light value itself (18 x 0.7 = 12.6 m) where the Core gives 14.2 m; R1.3's result still holds, but the rule text should say "scaled by the Core's light factor".
5. Cash has no amount. R10 (cash is a thing as well as a sum) is ranked full in stage 1, his decision of 27 Nov uses "a purse holds an amount" as the very example of a simple fact, and Darren's 22 pounds is in stage 1; yet the Thing record has no amount field and no rule for splitting or joining a sum. Add the field and the split rule. (The re-answer file that appeared during this review says the same: "R10 stated", six questions.)
6. The memory budget contradicts itself. B.5 estimates 200,000 holdings by week 7 (about 4 MB). B.6 caps holdings at 8 kB per level 1 person and 0.8 kB per level 2 person, which is about 1.2 MB for 119 and 300 people. Spread over 419 people the estimate is about 480 holdings each, about 9.5 kB, and most will sit with the 119. As written, R8.1 and R8.2 fail by the design's own figures. Reconcile: raise the per-person cap, count holdings only under deeds, or say what keeps holdings below it (the company deed below is the likely flood).

### Should fix

- Ties: the cap of 24 non-kin rows drops whole rows, and the cap of 8 causes drops causes. Canon says per-person memory is permanent and "nothing is ever wiped". Say that dropped rows and causes can always be rebuilt from holdings (they are derived from held deeds), so nothing is lost; or keep heavy causes outside the cap.
- Names: section D says "Greetings and names read the five words". Canon says the name ladder's gate is "knowing, not liking". Greetings may read the words; names must not. Reword.
- R02's "duty of silence" stays a holding term in B.5 with no word on what it covers, while RANKING amends the confessional seal (a priest's silence is his own terms, never a rule of religion). Put the same sentence in B.5 so the canon fix lives in the data.
- A.2 cites "D33, D34" for no reputation numbers. RULINGS gives D27 and D30; decisions 33 and 34 are the go-between and the solo crew.
- B.4 says his ruling of 24 Nov sets Quay Street at "two" columns. The ruling says "about 34 m apart, checked by photo count"; "two" is 4.1.1's reading of it on a 48 m street. Cite 4.1.1. The road table also leaves out back_parade's one column (it sums to 92 of 93), and the ginnel has three columns, not "one at each end".
- Lamp records: B.4 reads district, state and owner from map.json's lamp columns, and D4.2 tests them, but the columns carry none of these. List them in section D's new fields.
- Containers have no place of their own. A boot moves with its car, a tin sits in a drawer, a holdall is carried. Give a container a `where` (or make it a thing that holds), so the one chain a search reads stays one chain.
- The Core's gossip states are not mapped: Rumor.Sensitive, the person's Suppressed topics and Leashed flag, and DiscreditFactor. Say where each lives (holding terms, the obligations ledger, G05's hooks) and which golden rows they pin.
- Forming and fading run inside the golden weeks. Six idle hours in two weeks can form a regular tie inside week 1, which could change TownWeekHour, GossipFuzz or CastTie rows. State a flag for the golden runs, or list the rows that move.
- "About 950 rows today": ties.json has 147 pairs, so 294 directed rows. Show the count or correct it.
- The company deed ("two people seen together") has no rate. With 119 people meeting all day it could swamp the 200 deeds a day in B.5. Say when one is written (a viewer who can name both, once per pair per place per day, or similar).
- His decision of 27 Nov (every business its own board) is in law 4 and in G20, but no shared data item holds a price board. G20 is stage 1 (the fare tariff is the starting price), so give the board its whole-game shape now: per business, per item, a price and the date set.
- P7.1 expects "the same lines said to Frank's face" while B.7 says a live line may be worded afresh on replay. Expect the same acts and facts, or say the replay plays the talk cassette.
- P1.1's "finds are exactly his role kit" cannot be judged by what a player sees. Keep it as a rule test and judge the played test by what is shown (each find named with its owner, nothing out of place for a docker).
- RANKING gives each rule one state and a prose line for later stages. Add stage 2 and stage 3 columns so the totals can be checked; this reviewer's count from the prose gives 37 full by the end of stage 2 against the stated 36 (52 by stage 3 agrees).
- R2.2: say when the first weekly fade falls (0.55 after three weeks needs a loss in the first week, which the rule text does not give). R4.7: at light 0.25 and 16 m the Core gives no silhouette (14.6 m), so "held as dark" needs a nearer distance or a word on how colour is caught without a rung.
- Words the content gate reads: R3.4's "a shop girl" (say "a shop assistant") and the tie sub-kind "child" (say "son or daughter"); both mean adults, but canon's no-children rule is policed by words.
- REANSWER.md and REANSWER.csv appeared untracked in this folder during the review and were not in its scope. One line in them lists fog as an open ruling; his pick of 25 Nov struck fog.

## 1. The laws as the brief states them

- Law 1 carries "words make nothing true" with the brief's meaning (a fact the speaker does not hold builds nothing), plus the Ledger's struck line. Matches canon's "LLMs classify, never adjudicate" and the reply-check ruling. Pass.
- Law 5 carries "one seed, so the same save and the same acts give the same world" word for word, with the fixed same-step order and no reroll on reload. Pass, but see must-fix 2: law 2's "only at the violent end" is contradicted by B.7.
- Law 6 carries fail forward in the brief's words (his pick A of 25 Nov 23:26) and the floor and way back (his ruling that nothing ends a playthrough halfway). Pass.
- Law 8 carries the pad rule (his ruling of 25 Nov 22:21) both in the law and as A.2's rule under it, with the style bots by pad as a stage test. The recipe had it under law 4; the brief moves it to law 8, and the file follows the brief. Pass.
- Depth follows play is stated beside the laws (decision 16) and is used in B.1 (scenery against tracked kinds). Pass.
- Law 4 takes the 28 Nov money decisions (grows with the empire, outright purchase, clean money as the gate) and the 27 Nov decision (every business its own board) and drops the recipe's older "no one rich by the third week". Pass.

## 2. The data shapes

Strong: one coordinate frame, a district on every placed record, one writer per field, delta saves, stated life per record, a cost and a growth line for every item, and the three-level detail model with promotion by contact and nothing removed that anyone holds. The deed and holding tables keep the accused apart from the actor, keep claimed deeds apart from true ones, carry origins for R03 and make records holders (R05). That is enough to build stage 1 with the whole game's shape, with the gaps listed above: cash amount (must 5), containers' place, the price board, the lamp fields, the unmapped gossip states.

Checked against the files:
- map.json: 93 columns, all 5.0 m, all 35 W low-pressure sodium; per road counts and nearest spacings match the table (Quay Street 4 at 12.5 m, Quay Road 18 at 30.0 m, North Road 11 and Coldstore Road 13 at 31.8 m, Chapel Lane 8 at 31.2 m, the dock side roads 40 to 41.6 m), except back_parade's single column, which the table omits.
- light-weather.json: sight factors 1.0, 0.916, 0.82 and the 0.07 night floor are as stated.
- ties.json: 147 undirected pairs with the routine meetings in the fourth field, as stated; kind, sub, direction and compat are new fields, as section D says.
- Gossip: the passing rule (confidence x tie x (0.5 + 0.9 x mouth) at 0.2; 0.8 a hop) is BLUEPRINT 2.4.1's and Gossip.cs's (HopDecay 0.8, MinConfidenceToShare 0.2).
- MemoryStore's 112 bytes plus text is measured in MemoryStore.cs (.NET 8, stated series). True.
- Goldens: 102,960 rows over 267 rules and the port's 102,949 checked rows match PROGRESS.md. Findings 6 and 7 are carried into C.4; finding 3 (the swapped nine o'clock calls pinned by nothing) is answered by R7.4. What changes is stated for light at Quay Street but not for walls (must 3) or for forming ties in the golden weeks (should).

Scale: costs per person and per deed are stated, the spatial index keeps a watcher's cost flat, and R8.1 is a real ten-times test with a pass line. The figures disagree with each other (must 6).

## 3. Sources

The five new sources are real and dated (read 30 Nov). Three spot-checked by search and fetch today:
- S3, GamesRadar+ (Issy van der Velde, 17 Feb 2025): Patrik Papšo of Warhorse, post of 14 Feb 2025, "They choose what they pick based on the value of the item and their social status"; "nobles might ignore cheap items, but beggars will pick them up". Says what is claimed.
- S4, The Sims Wiki, "Love": one bar from -100 to 100; Hot Date's daily and lifetime bars; scores "return towards a baseline of zero"; Sims not on the lot lose 2 daily points a day with no lifetime gain; The Sims 4's friendship and romance bars. Says what is claimed ("lifetime scores hold" is a fair reading of "no increase in lifetime relationship").
- S5, CK2 dev diary 18, page 7 (Magne Skjæran): "the game more aggressively eliminates unnecessary characters"; the eight protecting conditions listed exactly as claimed; "400 years into an old 769 save ... 30 000 living characters". Says what is claimed.

Carried research findings checked: F2.14 (Dwarf Fortress's 50-tie cap, grudges never forgotten), F4.11 to F4.15 (BS 5489-3 groups, the 1989 classes, TD 30/87, the 35 W SOX calculation) and F6.02 (2 ms for 300 simple NPCs) are carried faithfully, with the research's own unverified marks kept (the 1989 table's ambiguous row, BS 5489's dates by search extract, the lux table's middle anchors, the 15 lux anchor from an abstract). Section E lists what is unverified. Nothing is claimed from memory unmarked. Pass.

## 4. Canon and his rulings

No outright contradiction found. Checked and holding: no reputation numbers on screen (D3.3 tests it by text search, P3.1 by what is seen); he sees his position, never other minds (law 1, B.3's Frank's guesses); the identification ladder and recognition gated by relationship (B.1 recognition by ties); permanent memory (holdings never deleted; see the tie-cap point); fists and cars never kill (BF08 kept within it); no vigilantes (decision 37 in the killer-of-kin rule); hospital days never money (R12); no fog (R16's new-kinds note); speech by microphone later (C13); every business its own board (law 4); his 28 and 29 Nov decisions (BF20 rightly rejected under decision 4; NF05 corrected to add the bank loan under decision 3; decision 10 kept for the walk-out). Religion never a mechanic: RANKING caught R02's confessional seal; B.5 should say so too. Points to tidy: names against the knowing gate, the D33/D34 citation, Quay Street's "two", and two words the content gate reads (all in should-fix). No alcohol, gambling or children appear; Rita's back room is the knife seller of 7.7, not drink.

## 5. Ten rules drawn at random (random.seed(301126) over G01 to G32 and R01 to R23)

Drawn: G02, G04, G09, G19, G20, G31, R02, R10, R11, R20.

| Rule | Ranking says | Judgement |
|---|---|---|
| G02 overheard talk from holdings | law 1, stage 1, full | Sound. SM-04 and SM-05 rest on it and the deed record makes it cheap. Law agrees in both files. |
| G04 one ledger of obligations | law 4, stage 1, full | Sound. Darren's 22 pounds and Lee's 15 are stage 1; the fold rule is the base of the no-dead-end floor in B.3. |
| G09 a past and a routine each | law 3, light for good (content) | Sound. BLUEPRINT-12 itself says content, not a system; 12 content questions, none build. |
| G19 one body and deed table | law 2, stage 1, light | Sound. Stage 1 has a fight and a search of the downed (S08, N04); light means the whole shape with stage 1 cases. BF08 adoption traced to the blind check and the justice draft. |
| G20 the firm and every business | law 4, stage 1, light | Reasoning sound, but "every business its own board" is placed at stage 2 while its data shape has no home in the foundation (should-fix). |
| G31 every run accounted for | law 7, first stage 3, full | Sound for the close itself; the ranking notes the people page carries each person's state from stage 1, which depends on R12's condition field (C.2 owes it). |
| R02 every telling the teller's choice | law 1, stage 1, light | Sound, and the canon catch on the confessional seal is right. B.5 should carry the same wording. |
| R10 cash is a thing as well as a sum | law 2, stage 1, full | Sound ranking; the data does not yet deliver it (must 5). |
| R11 every search has a scope | law 2, stage 1, light | Sound. N04 needs it in stage 1; the expensive Unreal band comes from UNREAL-NEEDS (search animation), which is a fair reason to keep it light. |
| R20 every typed line at most one act | law 8, stage 1, full | Sound. Small, and it guards law 8's "free wording adds colour, never power". |

Ten of ten are reasoned soundly; one (R10) is not yet delivered by the data, one (G20) leaves a shape unbuilt. The law placements for these ten agree between the files; seven others do not (must 1).

Candidate fixes: 38 judged, 18 adopted, 19 held, 1 rejected; the tally reproduces. Each adoption names what it was checked against (a law, a decision or a ruling) and its source fix file; none found adopted blind, and none against his decisions. Holding the property and money fixes for the economy pass because decisions 1 to 5 and 17 outrank the drafts is the right call. NF06 (a lie forgiven when she accepts an amends) is a settlement under decision 7 and is marked as his to overturn.

The new-kinds re-check is reasoned against the 32 rules one by one and lands where the brief's hunt result does: no new law, all 14 absorbed.

## 6. The tests

Data and rule tests are real: almost every rule test names its inputs and its expected result, and most are numeric (R3.2's 0.8 cubed, R3.3's heaviest plus a third, R3.7's 1.5 and 0.5, R6.2's fold count, R7.4's planted swap that must fail). Arithmetic checked and correct for R1.3's outcome, R3.2, R3.3, R3.7 and R6.2; wrong against the Core for R4.1 and R4.3 (must 4) and doubtful for R4.7 and R2.2 (should).

Played tests follow the one-shot prompt's form (a named save, real key or pad input, played twice, a named save left) and are judged by what a player sees or hears: people crossing the road, a line said to Frank's face, a window lighting, the Ledger in pencil, no number or icon. Two lapses: P1.1 judges by the role kit, which a player cannot see, and P7.1 expects identical wording against B.7. Levels of detail and scale have no played test; for scale that is right, and R6.1's promoted witness met again could be a played test cheaply.

Sources: [GamesRadar+, KCD2 NPCs scavenging](https://gamesradar.com/games/rpg/kingdom-come-deliverance-2-just-got-even-better-to-me-after-watching-this-video-showing-npcs-scavenging-and-a-dev-explaining-nobles-might-ignore-cheap-items-but-beggars-will-pick-them-up); [The Sims Wiki, Love](https://www.thesimswiki.com/wiki/Love); [CK2 dev diary 18, page 7](https://admin-forum.paradoxplaza.com/forum/developer-diary/ck2-dev-diary-18-optimization-and-modding.962057/page-7). All read 30 Nov 2026.

## Re-check after amendment, 30 Nov

Only the six must-fixes were re-checked, against the amended FOUNDATION.md, TESTS.md and RANKING.md.

1. One rule, one law: settled. A script comparing A.3 with RANKING's law column finds all 56 rules (C13 included) under the same single law in both files.
2. Law 2 and the seeds: settled. Law 2 now limits chance in play to the violent end and puts the town's variety on the fixed build seed; law 5 and B.7 name the two seeds (build seed in the content, run seed in the save). A small wording gap remains: law 2 leaves out G30's new-game draw, which B.7 allows. It does no harm because that draw is made once at a new game and is never part of a rule's outcome.
3. Sound through walls: settled. B.4 keeps the Core's 22 dB for a wall (about 0.15 of reach) and 8 dB for an open door, which really is half the reach. WI-P09's quarter is marked superseded, so the AudibleRadius and Heard goldens hold.
4. Sight tests against the Core: settled. B.4 now scales by the Core's light factor. R1.3 (14.2 m), R4.1 (face at 6 m, not at 7 m; recognition at 19 m, not at 20 m), R4.3 (a familiar constable at 15 m, a stranger at 6 m) and R4.7 (12 m) all fall inside the Core's bands as recomputed here.
5. Cash amount: settled. The thing record now has amount in pence, form and noted serials, written by the exchange and act rules, with split, join and mix rules and the purse (B.1, Cash).
6. Memory budget: settled. 80,000 holdings at 20 bytes is 1.6 MB packed. That fits the new budgets: 119 level 1 people at about 11.4 kB of holdings each plus 500 level 2 people at 0.8 kB each. R8.1 and R8.2 now test the same figures, the company deed has a rate rule, and the budgets are checked by measurement rather than by caps that delete.

Should-fix items not re-checked here, except one the amendment itself lists as not done: RANKING has no stage 2 and stage 3 columns.

Final verdict: pass.
