# Generalising the 43 special cases (18 Dec 2026)

The sweep of 18 Dec (SPECIAL-CASES-2026-12.md on pc2/special-cases) found 43 rules that give one named person, place or situation its own behaviour. His decisions of 18 Dec 08:02: rewrite them all into their general rules, in the design text only; and for SC10 his new ruling on damage seen on a witness's own street. This pass did that on branch pc2/generalise, started from stage-1-build, whose blueprint is the one the build reads. No code, step plan, oracle, data file, canon.md, RULINGS.md or build/STATE.json was changed.

## Result

- 43 of 43 rewritten. None skipped: every line the sweep quoted was still on this branch, with small wording differences only. None held back for going against a ruling or canon: where a ruling names a person (Ellis's price, Mickey's people, the honest firm's rung 2, Garbutt's truce, decision 14's station), the ruling is kept word for word as the general rule's first case.
- Four new general rules, G33 to G36, in BLUEPRINT-12; the other 39 point at general laws that already existed.
- Entry numbers and headings unchanged (the only new headings are G33 to G36). Each change has a line in BLUEPRINT-CHANGELOG.md, dated 2026-12-18 and marked GENERALISE.
- Four questions only Jafar can answer, at the end.

## One line per finding (impact order)

| Id | What changed, where |
|---|---|
| SC01 | Any officer can be bought: he weighs an offer by the one ask rule (1.7.2). 2.6.8 (how it works, standard, economy line), 2.6.2, WI-P08, LH-05, 4.3.7. Garton's £50 and Wardell's £200 are their own prices, held as data until 4b sets dials the ask rule gives them at; Ellis's ruled yes and LH-05's "bought constables drop him" kept. |
| SC02 | 2.6.4: the station is met at its counter and its other doors by the general door kinds (1.6.1, G14), the cabinet reached through any officer who takes the ask. Not made enterable from the back: decision 14 fixes the inside (listed for Jafar). |
| SC03 | New G33, one haggle for every offer of money. 2.7.5, 2.7.6 (twice), 1.6.3 and 1.7.2 point to it. Decisions 16 and 17 and the buyback kept; Ellis is not haggled (ruling). |
| SC04 | 2.5.2 (how it works and system pass), RT2-08, 1.7.2, G10, 2.11.2 (twice): any owner's people (a firm, a family, a gang) keep quiet for their own by CR-12's stance. His 1 Oct ruling on Mickey's people kept word for word as the first case; LH-04, 2.6.9, 2.11.2, WI-P01 keep their Mickey's-people lines as that case. |
| SC05 | RT-13's justice line: every suspect the case table names has his own stage by the same rules and signs (G15); 2.6.9 and 2.6.5 follow. The four stages, the hour's warning before an arrest and the justice line kept. |
| SC06 | 2.13: "Fired" no longer lifts Ellis by itself; the shot is a recorded deed read by RT-13. WI-P12 and WI-P05: robberies move her only through records. His 25 Nov robbery ruling kept. |
| SC07 | A rung is a record, not a key: each door is opened by its keeper's own reading of Frank. 2.12.2 (with its standard), 2.7.6, 2.7.9, WI-P06, CS-32, RT2-14, RT2-05, 1.6.3, 3.5.4, 3.5.2 (twice), 3.5.8, RT-03, 4.2.3, 4.3.3, 6.5, 7.7 (twice), G25, 2.10.1, RT2-07, 2.15.2. Kept: the rung table, the honest firm stopping at rung 2, Sheila's trust, side stories "not before rung 2". Guns stay rare and late through Rita's vouching, first value "usually by rung 3". |
| SC08 | New G34, a man down is helped, fetched or left by those who find him and those who hear. 1.3.9, WI-P15, 2.16, 4.3.8, 7.9 and G08 point to it; Grace and Ron are first cases (Ron comes by his regard, 0.7). Kept: Frank cannot die, WI-P15's floor, the doctor's £20. Changed: Ron comes when he hears, not on the third beating. |
| SC09 | New G35, every named vehicle keeps a driving name. DRV-REP rule 3, its standard and test, and 2.6.7 point to it, Mickey's cars the first case. His yes of 6 Dec (a note never a stop, 50 mph) and the fade numbers kept. |
| SC10 | 2.5.2's report term gains 0.25 x closeness (his ruling of 18 Dec, below). The fixed window line is gone. |
| SC11 | 2.5.3 in place: stepping in covers any seen deed against a person of weight 0.5 or more, indoors or out, the bar 0.1 higher when a weapon is shown (first value). The 0.75, the bystander's -0.05 and at most four kept. |
| SC12 | G13 rule 3 is now the one book-rebuild rule for any loyal keeper with sources; the fare book and Sheila are its first case. 2.17.4 points to it. |
| SC13 | RT2-13: anyone beaten can be robbed by whoever beat him, weighed by G10's own acts and the ask rule. C-014's list (paper money, coins left, never the Ledger, coat or keys) kept word for word. |
| SC14 | 1.4.1, 4.3.4, 5.3.4: any window with someone at it is a watcher by G12; a dark one sees unseen and is learned once. Ada is the first case; canon's Ada watching the street kept. |
| SC15 | RT2-03: a face seen twice can be known anywhere; the counter and Mickey's door are where it usually happens. 8 m, light 0.7 and canon's knowing gate kept. |
| SC16 | 2.6.6 and RT2-17: an officer stops wherever he has grounds (PACE s.1); posted stops 18:00 to 02:00 are placed by the records, first values the dock gate and the north road junction. |
| SC17 | RT-13: the day world is whoever holds a tie row to Frank at the time; his named list kept as the start. |
| SC18 | LH-10: a constable holds a cause against Frank's men only if he was told (the squad's word, station talk), per officer. |
| SC19 | 2.13 and RT-12: more than two of any one firm's men seen carrying moves Fired to War. C-566 left open for stage 3. |
| SC20 | 2.10.4 (how it works, standard, system pass), RT-06, WI-P13, RT2-05, CS-29, 3.5.5, 2.10.5: a truce is a settlement term (B.8) through any broker. Garbutt's two weeks and once a game kept as his own term, so story frame S9 still holds. |
| SC21 | 2.10.3 in place: heads press by their means, wants and holdings (RT2-08, G10); each head's style is data giving first pressures; paying is a hold whose terms say what it buys. RT2-18 left as Agar's own procedure. |
| SC22 | LH-08: any officer on a case weighs an offer by the ask rule within his post; refused asks raise the bar; any go-between who knows him. His 24 Nov ruling (rare, costly, risky) and LH-06 kept. |
| SC23 | WI-P14: Ron and Sheila can be sent away at any time; their Act I roles pass to stand-ins by G22, WI-P02, RT2-05. Decision 11's Act I needs met through the stand-ins. |
| SC24 | 2.1.4: the failing lamp is a thing like any (G13 rule 2): seen and talked of, noted by the beat constable, mended three game days later, or on 24 Oct if nobody notices. His pick of 2 Dec kept. |
| SC25 | 2.18 follow-up: the ward sister and the retired doctor both weigh a wound by G16's treater term; her practice is data (law 0.9 at her post). A fist injury goes unreported; the doctor never reports a stab but reports an unasked gunshot. 4.3.4 points to it. |
| SC26 | 1.6.1 and 3.5.3: keys by G14 rule 5 (cut only from a key held) and law 1. Megginson stays the town's key cutter. |
| SC27 | BLUEPRINT-11 C-435's stale "a docker is not" replaced by pointers to CS-27 and CS-16. The county question listed for Jafar. |
| SC28 | LH-05: rival heads weigh the squad's cost against what they hold; day 3, day 5 and £200 kept as first values; his 24 Nov ruling kept. |
| SC29 | LH-03: the squad's pairs stand on routes to the case table's addresses, not Mickey's by name. 20:00 and days 1 and 2 kept. One effect listed for Jafar. |
| SC30 | G10 follow-up in place: any head who holds that a man of hers was held and let go weighs whether he talked (thresholds first values). The Widow's grudge 0.7 still drops him, so story beat S34b stands. |
| SC31 | G11: any watcher's crowd glance (2.2.3); the dock gate is one case. |
| SC32 | G13 rule 4: anything put in water, by CS-16's sinking rule; a weapon in the dock is the common case. |
| SC33 | RT-16: the lease ladder for every tenant and landlord (B.8); 2.7.4 points to it. "The office is never lost" kept. |
| SC34 | RT-17: anyone searched is measured against his own known means; 2.6.2 and WI-P03 point to it. £20 and the wash limit kept. |
| SC35 | 2.9.2: each rival learns the arrangement has ended through his people (law 1) and climbs a rung the day he holds it. |
| SC36 | 6.10: the paper prints what its reporters hold; Alison is its reporter (canon), her role two deep. |
| SC37 | 2.17.2: Askew tells Agar by the disclosure rule and his want; no fixed same-day channel. |
| SC38 | New G36, a public body or firm answers harm and loss through its head by what he holds. 3.1.3's "second officer harmed" is now G36's first value. Act III's beats kept. |
| SC39 | 4.2.3: the harbour master answers losses as he holds them (G36); "the third in a month" a first value. |
| SC40 | 4.2.3 (twice) and RT-03: Fenwick's silence is his law dial through 2.5.2 (a seen killing scores 0.4 against 0.5), not a flag. |
| SC41 | WI-P03: anyone held who has a retained solicitor gets the quarter off; £50 a week a first value. |
| SC42 | WI-P03 and RT2-13: the envelope is goods held for the landing men (B.8); its loss a missed term read by their temper. |
| SC43 | RT2-06: Pauline's leaving is 2.11.4's pay rule; her role two deep by G22; the office phone only with nobody on it. |

## The new general rules (BLUEPRINT-12)

- G33 One haggle for every offer of money (law 4): every offer of money for goods, a deed, a silence, a man's time or a fact runs the same haggle, three offers at most and a walk-out remembered; the last price is decided by the rule for its kind (shop, ask rule, bribe line, join rule), each refusal raising the bar.
- G34 A man down is helped, fetched or left by those who find him and those who hear (law 3): whoever finds him helps if he holds a warm tie (0.3) or regard (0.5, for Frank), rings for an ambulance if he has law 0.5 or is on duty, else walks on and tells it; those who hear later come by their own ties or, for Frank, their regard.
- G35 Every named vehicle keeps a driving name (law 1): any car a witness can name collects talk of how it is driven, by DRV-REP's points and fades; fewer bookings, its owner hears, and a patrol notes the plates (a note, never a stop).
- G36 A public body or firm answers harm and loss through its head, by what he holds (law 3): its head learns harm only as told and acts within its powers by his temper; thresholds are his first values.

They are placed in FOUNDATION A.3's table under their laws and are not yet ranked in RANKING.md. G34 is built in stage 1 through 1.3.9's existing coverage line (step C25, proved by S08), so it has no coverage line of its own; the build may add it there.

## SC10: damage on a witness's own street

His ruling of 18 Dec is now part of 2.5.2's one report term, read for every deed and every witness:

report if law + 0.05 + 0.6 x (seriousness - 0.5) - fear - 1.0 x (regard - 0.5, when above 0) + 0.25 x closeness reaches 0.5.

Closeness is 1 when the deed is done to the witness or his own things (the old "a victim adds 0.25"), 0.8 for damage on his own street (the road his home is on, within 40 m of it; first value), 0 otherwise. A neighbour on the doer's side (regard above the middle, Ada's tea, a friend, kin or household tie, read by his keeps-quiet stance) or talked round (asked to keep quiet, or threatened, read as fear) does not report.

Numbers, from temper/tempers.json, damage seriousness 0.3, regard at or under the middle:
- On his own street a neighbour reports when law + 0.05 - 0.12 + 0.2 reaches 0.5, that is law 0.37 or more (0.4 as the dials are authored).
- The 86 named townspeople at the default or honest stance (keeps quiet for a friend, or for nobody): 61 report, 71%. The 68 ordinary residents among them: 47, 69%.
- The same damage off his street: 30 of 86, 35%. Threatened at menace 0.5 on his own street: 45 of 86, 52%.
- The old check still holds: 14% of the whole town report damage off their street at menace 0.5.
- The script: production/research/lane/generalise-2026-12/sc10_check.py.

"About three in four" lands at 71%. The dials cluster at 0.1 steps, so the next value up is 81% (law 0.3 and over), which needs a weight above a victim's own 0.25. 71% is kept; see the question for Jafar.

## Checks (all run on this branch)

- npm ci: passed.
- npm test: fails at once, the same way on stage-1-build: the root package.json still lists the old prototype's test files (tools/numbers.mjs and others), which are not on stage-1-build. Not caused by this pass; no code changed. The harness's own tests were run instead, on this branch and on stage-1-build, with the same results: door_record, door_tick and perturb pass; determinism (7 of 27 hold), dead_rules (acorn module not found) and monitors (collect.create missing) fail identically on both; keyframes needs a built game and was not run.
- cover_check.py: 0 failures (648 lines, 63 steps, shares 100). It first flagged G34 as a stage 1 rule with no coverage line; G34's stage line now says it is built through 1.3.9's line (above).
- order_check.py: 0 failures.
- checklist-check/ and reality-check/: these are helper-run reviews with no script of their own. Their mechanical part was run: every blueprint id their CSVs cite still has its heading, exactly as on stage-1-build (G33 to G36 in those files are gap numbers from gaps-index, not these rules).
- PerceptionGolden (C#): not run, dotnet is not installed on this machine.

## What the built game must now change

Found by one helper reading src/, data/, the town code and test/oracles/ (read only; spot-checked: src/game/tune/law.js, src/work.js, PoliceFile.h). 19 findings disagree with code that exists today; 9 have nothing in code or plan yet. The built game here means:

- src/ (the prototype layer: src/police.js, talk.js, work.js and the rest; and src/game/ with tune/ and pieces/).
- data/ (the data spine A3 made green; the game imports it through src/game/spine_files.js and data.js). Data hits are marked (data).
- The town brain: C++ in ue-probe/Source/LedgerProbe/Public, compiled to harness/ready-start/one-sim.wasm and loaded by src/game/sim/one-sim.mjs with the cast src/game/sim/hook-cast.txt. It sits outside src/ but it is the running town (src/game/law.js line 3 says the real town code decides who goes to the police). Marked (town C++).
- Names: the code's bought men are the prototype's "PC Harker" and "DC Pollitt"; the data calls the same two posts Garton and Wardell.

The biggest: SC01 (only two named officers can be bought, at fixed prices, and a note to any other is a crime by rule), SC10 and SC04 (who goes to the police is decided in the town code by the 1 Oct window rule and by 'Mickey's own' by name, and the A2 golden oracle pins both), SC08 and SC13 (a beaten Frank always wakes in Grace's kitchen and loses half the office tin whoever beat him), SC07 (about ten rung gates on other people's yes).

### SC01 (any officer weighs an offer by the ask rule)
- src/game/tune/law.js:23-27: two fixed bought men, each with a set price and limit (harker £50 "looks away from a car", pollitt £150 "loses a statement"). Must be: each officer's dials (law, greed, nerve, purse) decide by the one ask rule; the £50 and £200 stay only as Garton's and Wardell's first prices, held as data on them. Note the £150 is already stale against the design's £200.
- src/game/law.js:422-432 buy(id): only those two ids can be bought, at the fixed price. Must be: an offer to any officer, decided by the ask.
- src/game/law.js:204-206 and 381-382: "bought" read by name (x.bought.harker) at the beat challenge and the traffic stop. Must be: whichever officer stands there, by his own state.
- src/game/pieces/law.js:50-51: a note to a man not on the bought list is "a crime he saw: bribery" by rule. Must be: the note is an ask the officer weighs; only a refusal is a crime he saw (new 2.6.2). Also law.js:206 always passes noteOffered false, so "a word" never offers a note at all.
- src/talk.js:505 and 519-521: in live talk no officer ever takes money (`!d.police`), and any offer to police sets flags.bribePolice. Must be: the same ask as anyone, refusal a crime seen.
- (data) data/police.json bought_officers (two roles, uses 1, "honest_officer_offered_a_note: a crime he saw"); data/tune.json law.bought.harker.uses 99 (the prototype figure the data itself overrules). Must be: per-officer dials plus the two first prices.
- (data, display) data/people/trevor_garton.json and graham_wardell.json role and card text read "bought: ... once". No change, a first value, but the card feeds the talk model as if each were already bought.

### SC03 (G33, one haggle for every offer of money)
- src/game/pieces/talk.js:24-36 and src/game/crime.js:130-153: the three-offer haggle exists only for selling goods to Rita's back room. Must be: the same haggle for every offer of money.
- Take-it-or-leave-it offers that must become haggles: src/talk.js:498-524 (a bribe in talk, fixed amount, yes or no); src/game/pieces/eyes.js:124-128 and src/game/walks.js:144-158 (paying a witness, a fixed price by the crime's grade); src/game/law.js:423-431 (an officer's fixed price); src/game/pieces/rivals.js:38-41 (paying a rival, fixed cost); src/game/rivals.js:158-185 and tune/rivals.js:15 (Garbutt's fixed prices). Shop prices on the board stay (decision 17).

### SC04 (keeps quiet for owner: any firm, family or gang, about its own people)
- (town C++) ue-probe/.../CastDay.h:449-465 MickeysOwn and NeverToPolice: the word "owner" is read as Mickey's own people keeping quiet about him (the player), by name in the function. Must be: anyone whose keeps-quiet-for is his firm, family or gang does not go to the police about its people, whichever firm. Data today: only Mickey's six carry "owner" (no change, a first value; naming rivals' sworn men is a data pass item).
- src/police.js:318 with src/cast.js nostmt flags (Sheila, Ron, Darren, Rita, Wayne, Lee, Hal, Dennis, plus Ellis and the constable): a per-person "never gives a statement" flag that decides statements about violence. Must be: the keeps-quiet-for word and 2.5.2's report term, not a flag. Same pattern in hook-cast.txt "police": "never" (rita, victor, hal, tibor, drago, filip, outfit_man) read by CastDay.h NeverToPolice.

### SC05 (a stage ladder for every suspect the case table names)
- src/game/law.js:79-86 and 455, src/game/pieces/law.js:29-40, src/game/tune/law.js:11-15: one DS Ellis file (x.law.ellis) for Frank alone. Must be: a stage, sign and manhunt per named suspect, read by the same rules (G15). Readers that assume one file: src/game/endings.js:59, src/game/acts.js:139 and 184, src/game/pieces/story.js:21.
- (data) data/police.json ellis block: one file "on the warehouse fire", comes for Frank only.

### SC06 (Ellis's stage moves only on records)
- src/game/dial.js:35: the dial reaching Fired or War calls ellisEvent('detective crime reported') by itself. Must be: the shot is a recorded deed; her stage moves only if RT-13 reads a record naming him.
- src/game/law.js:529-536: a reported hold-up always lifts her stage, whoever the report names. Must be: only through a report or statement that names him (it usually will: witnesses at face distance). Light.

### SC07 (rungs are a record; each door is its keeper's reading)
- src/game/rise.js:64-68 DOORS: dock gate, Harbour Board counter and solicitor open by "rung 3", Rita's back room by "rung 2", the sit-down by "rung 4"; Sheila's trust key also needs rung 2. Must be: each keeper decides by what he holds (regard, trust, introduction, dress); the Harbour Board counter by 2.12.3 alone.
- src/game/tune/rise.js:6-12 rungs[].opens, written to the Ledger by src/game/rise.js:42 ("What opens: ..."): display text stating the old gates.
- Other rung gates on another person's yes: src/game/rise.js:132 (buying into a front from rung 2); src/game/firm.js:132 with tune/firm.js:5 (the Harbour account from rung 2); src/game/cars.js:264 (Shaun's respray from rung 2); src/game/tune/fares.js:69 and 72 (Susan's and Kevin's fares from rung 2); src/game/tune/crime.js:48 with crime.js:90 (the Harbour Board back office break-in only from rung 2).
- src/game/pieces/rise.js:114 with data/tune.json rise.holdup_from_rung 2: hold-ups only from rung 2. WI-P05 now says robbery at any rung, and his ruling of 25 Nov had robbery from the start.
- src/game/dial.js:75 (dial.mickeys_gun_from_rung 2) and tune/dial.js:7 (dial.gun_from_rung 3, unused in code): guns gated on the rung. Guns rare and late now rest on Rita's trust to vouch (first value usually rung 3); stage 3 still holds guns.
- Kept, check only: src/game/jobsx.js:33 and tune/jobsx.js:26, 34 ("rung2" jobs from Sheila and Ron) stand only if they are story cards (side stories not before rung 2).

### SC08 (G34: whoever finds a man down helps, fetches or leaves him)
- src/work.js:97-155 with src/rules.js:390-395 (RULES.beaten): a beaten Frank always comes round in Grace Rinaldi's kitchen, pays for plasters, whoever found him and wherever. Must be: pavement if nobody helped, a neighbour's kitchen by her ties and regard (Grace the first case), hospital if someone rang (days, never money); Ron comes when he hears, not on a count. Display strings stating the old fixed place: src/kinds.js:214-215, src/ledger_screen.js:126, src/talk_lines.js:114-115, src/design_notes_text.js:118.

### SC10 (a neighbour's window report goes by the report term with closeness)
- (town C++) ue-probe/.../PoliceFile.h:403-424 WouldReport: a witness reports damage unless on his side (nerve 0.4 or more, loyalty under OnHisSide), the 1 Oct line; a victim always reports damage. Must be: 2.5.2's report term with 0.25 x closeness (1 own things, 0.8 own street, 0 otherwise), law 0.37 or so as the bar. Called by TownWeek.h:134-135 for the week's damage. Pinned by the goldens (see the oracle list in B).

### SC13 (anyone beaten can be robbed, by whoever beat him, by his dials and the place)
- src/work.js:111-113 with src/rules.js:391 shareOfTheTinTaken 0.5: every beating takes half the tin (the night money at the office), whoever beat him and wherever, a constable or the gym included. Must be: the man who beat him takes only paper money Frank carries, coins left, never the Ledger, coat or keys, and only if his dials and the place allow (WI-P15's floor: the tin and the office are never stripped). This was already wrong against the old RT2-13.

### SC16 (War stops wherever an officer has grounds; posted stops placed by the records)
- (data) data/police.json patrol_car.posts.war_posts (around 1150-1175): two fixed War stops, manned 18:00 to 02:00, every car within 12 m waved down. Must be: those two as first values of the posted stops, placed by where the records put shots and carrying, plus stops anywhere an officer has grounds (PACE s.1), most where shots were heard. No src code builds War stops yet (dialMeans stopAndSearch in pieces/rise.js:63 is read by nothing).

### SC17 (a man's day world is his tie rows at the time)
- (data) data/police.json ellis.day_world_people (around 1920-1929): the fixed list Ada, Alison, Danby, Walsh, June, Darren, plus regulars. Must be: anyone's tie rows (neighbour, regular, friend, workmate) at the time.
- (town C++) PoliceFile.h:515-530 and 745-755 read a fixed cast field circle "day", which hook-cast.txt leaves at "day" for everyone but outfit_man. Disagrees with old and new alike. src/game/tune/law.js:14 ellisTalkNeedsDayPeople 3 is unused.

### SC19 (more than two of any firm's men seen carrying moves Fired to War)
- src/game/pieces/rise.js:59 and src/game/dial.js:89-92: "crew armed" (Frank arming Ron and Lee, two men) jumps the dial toward War; src/game/dial.js:104-106: a rival's men armed after a defied sit-down only count as "gun seen" (Shown). Must be: any firm's men, more than two, each seen carrying, read the same way for every side.

### SC20 (a truce is a B.8 settlement term through any broker)
- src/game/pieces/rivals.js:47-51, src/game/rivals.js:158-185, tune/rivals.js:15 (truces 1, two weeks): only Garbutt sells a truce, once a game, as a timer on the rival; "There will not be another". Must be: any two sides can agree a truce through anyone both trust; Garbutt's once a game and two weeks stay as his own trade terms (his data); breaking it is a missed term read by each side's temper; Garbutt gone passes the broker role to a fallback (RT2-05, law 7). Nothing in code models a truce being broken.

### SC21 (heads press by means, wants and holdings; paying is a B.8 hold)
- src/game/tune/rivals.js:7-9 and src/game/rivals.js:79-112: one fixed pressure, cost and second move per head. Styles may stay as first pressures (data), but the head must choose by what he holds and wants.
- src/game/pieces/rivals.js:41: paying buys nothing lasting ("it will be asked again"). Must be: a protection row whose terms say what it buys (two weeks first value).
- src/game/rivals.js:103: the Widow's poaching skips Sheila, Ron and Pauline by name. Must be: whoever her reading of loyalty and price makes poachable.

### SC25 (ward sister and doctor weigh a report by G16's treater term)
- src/game/shops.js:33-36 with tune/shops.js:11: stitches at the retired doctor never make a report. Must be: he reports an unasked gunshot (law 0.2), never a stab; no gun in stage 1, so light now. No hospital report path exists at all (src/game/cars.js:90-95 sends hurt people to hospital silently).
- Display: src/game/tune/fares.js:65 and src/game/shops.js:3 "stitches without asking". Side note: tune/econ.js:40 stitches 1500 (£15) against the kept £20.

### SC26 (a key is cut only from a key the cutter holds)
- src/game/shops.js:38: buying "a key cut" at the ironmonger's hands over the hut key once the hut is cased, with no key held. Must be: cut only from a key lent or lifted.
- src/game/tune/crime.js:34 ("cut by Ian Megginson from a look at it") and :40 ("cut by Ian Megginson" for Rita's room): data text stating the old rule. src/game/crew.js:288 and tune/crew.js:26 ("knows every lock on the street"): display.

### SC35 (the ended road: each rival learns the end through his people and reads it as an opening)
- src/game/rivals.js:45-47 with tune/rivals.js:16 (rivalsComeSooner 7 days): a fixed head start for every rival when the arrangement ends. src/game/rivals.js:256-265 (openGround beat): every rival's first man is handed the news at once, twice over. Must be: each rival learns it by what his own people hold, at his own time, and climbs a rung the day he holds it. Display: src/game/tune/acts.js:19 "all three come sooner".

### SC36 (the paper prints what its reporters hold; Alison, two deep)
- src/ui.js:321 news() fed by src/scenes.js:1453 and 1962 and src/police.js custody: fixed or random headlines tied to no reporter. Disagrees with old and new alike. Must be: printed lines traceable to what Alison (or her fallback) holds.

### SC40 (Fenwick's silence is his law dial, not a flag)
- (data, display) data/people/douglas_fenwick.json role and temper_why "never reports, by trade". His law 0.05 already gives the silence; the words should say so. Related flags of the same kind, not in the sweep: src/game/tune/rise.js:44 holdupNeverReports ['rita'] read at pieces/rise.js:125; hook-cast.txt "police": "never" (see SC04).

## Steps to come: blocks and oracles to re-read

Oracles first:

Oracle files that test the old special behaviour:
- test/oracles/A2/o3-town-goldens.mjs: holds hook-cast.txt, the C# golden table (ue-probe/perception-golden/part-0*.txt) and harness/ready-start/one-sim.wasm byte for byte and runs the town's checks against the C# rows. Those rows include PoliceWouldReport, PoliceOnHisSide and ThreatSilences (CoreGolden.h:3002-3039, the 1 Oct window line, SC10) and KeepsHisDeeds with MickeysOwn (CoreGolden.h:2211, SC04); the cast's circle field (SC17) is in the held cast. Any town-side change to SC04, SC10 or SC17 turns it red until the goldens are regenerated by decision. C12 reruns this oracle by name.
- test/oracles/A6/fixtures/save-v4.json: not a behaviour test, but it holds x.law.ellis as one file, x.law.bought keyed by officer and x.rivals.truces. A per-suspect ladder (SC05) or per-officer asks (SC01) need a save bump and src/save_convert.js to keep A6 green.
- No oracle folder exists yet for any C or D step; the red steps' oracles (B2f, B4, B6) and the set-aside C6's test none of the 43.

Per finding (steps from cov_map.txt and the prompt's own words):
- SC01: C13 (builds 2.6.2: the note is now an ask; G16); C14 and C16 (read 2.6.2). LH-05, 2.6.8, WI-P08 and 4.3.7 have no step.
- SC03: C8 (builds 1.6.3: G33 now). 2.7.5 and 2.7.6 have no step, yet the code already runs the fence haggle.
- SC04: C10 (builds G10, the general owner tie). 2.5.2, RT2-08 and 1.7.2 have no step; C26 (the named witness) reads who reports.
- SC05: C13 (builds G15 and G16, "one visible ladder for every crime"). RT-13, 2.6.5 and 2.6.9 have no step.
- SC06: C27 (builds WI-P05: robbery at any rung, stage by records); C32 (builds WI-P12).
- SC07: C1 (4.3.3, Rita's back room), C8 (CS-32, the gun sold to whom Rita trusts; 1.6.3), C17 (3.5.2), C18 (reads 3.5.2), C31 (3.5.4: Rita fences by her reading). 2.12.2, WI-P06, RT2-14, RT-03, 7.7 have no step; the green A3 data spine carries 4.3.3's text.
- SC08: C25 (builds 1.3.9 and 4.3.8; its Finish "the fight lost costs hospital days, never money" now reads G34's three places, robbed by men who rob); C14 and C26 (cov 1.3.9); C15, C16, C34 and D1 (7.9's waking places).
- SC09: C8 (builds DRV-REP: G35, any named vehicle).
- SC10: C12 (reruns A2 O3, which pins the old rule); C26 (the named witness). 2.5.2 has no step.
- SC11: C18 (builds 2.5.3, G08), C25 (Finish "bystanders may step in"), C26 and C27 (cov 2.5.3), C32 (a hold-up indoors: those inside may now step in; the code has no step-in at all, src/game/crime.js:300-320).
- SC12: C11 (builds G13: rule 3 is now the general book rebuild).
- SC13: C27 (builds 1.6.2 and WI-P05: a downed man searched, robbed by whoever beat him); C25. RT2-13 has no step.
- SC14: B7 (builds 1.4.1), C16 (4.3.4, Ada), C33 (prompt names 1.4.1), C6 set aside (5.3.4). The code is already general (src/seeing.js:82-95 and 174, src/routines.js:365-498: anyone at a dark window watches; scenes.js:494 says "There are others the same"); keep it.
- SC15: C3 (builds RT2-03: face twice anywhere). The JS is already general (familiarity per plain sighting, src/rules.js:61-66).
- SC16: C13 (G15's finite officers, G16's grounds). 2.6.6 and RT2-17 have no step; data/police.json is in C13's and C14's Reads.
- SC17: no step names RT-13; C13 reads data/police.json (the fixed list).
- SC18: C13 (G16: cause from what an officer holds). LH-10 has no step. Related: src/gossip.js:74 shuts officers out of all talk, so station talk cannot exist yet.
- SC20: B5 (builds CS-29: breaking a truce is a missed term read by temper, not "Garbutt's truce read grave").
- SC21: C17 (builds G04: the protection row a payment now is). 2.10.3 has no step.
- SC23: C10 (builds G22 and 2.9.1: Act I's beats need tested fallbacks for Ron's door and rank). WI-P14 has no step; no dismiss verb exists in code.
- SC24: C28 (builds 2.1.4: the lamp is seen, noted by the beat, mended by the council's man); C32 (cov); C5 (green) reads 2.1.4 for its standard only. No failing lamp in code or data yet.
- SC25: C16 (builds 4.3.4: the doctor reports an unasked gunshot). 2.18 has no step.
- SC26: C33 (builds 1.6.1: G14 rule 5).
- SC30: C10 (builds G10: any head weighs a man held and let go).
- SC31: C11 (builds G11: the barrier is one case of the crowd glance).
- SC32: C11 (builds G13: rule 4). The code is already general (src/game/crime.js:262-268: what goes in the water is gone, any watcher keeps it).
- SC34: C20 (builds RT-17: cash against known means); C13 (2.6.2's search keeps cash past what the book explains); C15 (WI-P03). Today the searches never look at cash (pieces/law.js:47-53).
- SC36: C2 (builds 6.10); C10 (G22, the paper's role two deep).
- SC41: C15 and C34 (WI-P03: anyone held with a retained solicitor gets the quarter off). Today only Frank can buy a retainer (src/game/shops.js:37), it never cuts hours, its door is rung 3 (SC07), and it costs a one-off £120 (tune/econ.js:40) against £50 a week.
- SC42: C15 (builds WI-P03), C13 and C16 (the envelope lost to a search; the landing men's count, src/game/back.js:158-161, already reads close to a missed term).
- SC43: C20 (builds 2.11.4: Pauline's leaving by the pay rule); C10 (G22, a stand-in on the board). No Pauline leaving code yet.

### Nothing in code or plan yet

- SC02: none in code (data/places.json police_station is off the map, doors [], reached only by custody; stays so while the station is off the map); no step names 2.6.4.
- SC22: none in code; no step names LH-08 (C17's G04 only).
- SC27: none in code (src/game/life.js:111-120 asks after any missing man alike); no step names C-435.
- SC28: none in code; no step names LH-05.
- SC29: none in code; no step names LH-03.
- SC33: none in code (no arrears ladder; src/game/pieces/money.js:21 only says the rent is late); no step names 2.7.4 or RT-16.
- SC37: none in code; no step names 2.17.2.
- SC38: none in code (src/game/acts.js:82-128 has no harmed-officer count); no step names 3.1.3.
- SC39: none in code; no step names 4.2.3.

## The fresh helper's check

One fresh helper, not the one that made the lists above, checked ten rewrites against their findings (SC01, SC04, SC07, SC08, SC11, SC20, SC22, SC25, SC33, SC40) and recomputed SC10 from the data itself. All of what it found was corrected on this branch, with a change log line ("GENERALISE (fresh check)").

- Clean: SC11, SC25, SC33, SC40 (SC40's data still calls Fenwick "the officer who never reports"; added to the data pass list).
- SC01: the text said Garton's and Wardell's dials give a yes at £50 and £200; worked by the ask rule they refuse. Now said plainly: the two prices are data on each man until 4b sets dials the ask rule gives them at, with a worked check. WI-P08's "a third reported" count replaced by the wear of an ask taken and a refusal being a crime seen.
- SC04: two Mickey-only lines were left in 2.11.2; both now read the owner stance, Mickey's people the first case.
- SC07: rung gates the first pass missed, now each the keeper's own reading, usually by a rung: 2.7.6's economy line, 2.7.9's solicitor, RT2-05, RT2-14, 3.5.8, G25, 6.5's first-use rows. A wider search then found the same in 2.10.1 and RT2-07 (a rival climbs on Frank's rung as he holds it) and 2.15.2 (accounts), also corrected.
- SC08: G34's fetch test read only tie rows, so Ron (regard 0.7, no row) would not come; it now reads regard 0.5 for Frank too, Ron the first case. A wrong pointer to R15 dropped.
- SC20: 2.10.5 still said a truce came only through Garbutt; now any broker, Garbutt the first case.
- SC22: LH-08 stated that only the exhibits officer's ask passes, but no squad detective has dials yet; now said as data owed with a check.
- SC10: numbers confirmed (61 of 86, 71%; 47 of 68, 69%; 35% off his street; 52% threatened; the 81% step needs a weight above a victim's own). No window-only line is left. One wording fault fixed: regard above the middle lowers a report and stops it only for a lower-law neighbour (Ada, law 0.9, still reports a stranger's damage).

After the fixes: cover_check and order_check still 0 failures; headings unchanged but for G33 to G36.

## For Jafar

Answered 18 Dec 2026, 10:19 (his ok, lane-2026-11, ADVISOR-COMMITMENTS): 1 keep 71%; 2 not as recommended below: the station gains a back door and a records room in the stage 2 police work, so it can be got into at night; 3 no county inquiry, coroner and CID as CS-27; 4 accepted. Written into the blueprint on 22 Dec (GENERALISE-LANDING-2026-12-22.md).

1. SC10: your ruling says a neighbour usually reports. With the town's dials as they are, the closest the term gives is 71% (about seven in ten), not 75%. The next step up is 81%, which would weigh street damage more than damage to the man's own things. Recommended: keep 71%.
2. SC02: the station can be got into only at the counter and by its doors as any building; breaking into the back needs back rooms beyond your decision 14 (counter, one interview room, one cell). Recommended: leave decision 14 as it is.
3. SC27 (the sweep's question): should a townsman's murder bring a county inquiry as well, as a dead constable brings the squad? Recommended: no, the coroner and CID as CS-27 says.
4. SC29: with the squad's pairs placed by the case table, on a road where Frank is not yet known he may not be stopped at all in days 1 and 2; the squad's week was written around that stop. Recommended: accept it (the stop comes when the case names him).

## For the build and the advisor (no decision needed)

- RULINGS.md on stage-1-build still has 1 Oct's window line; lane-2026-11 has his 18 Dec line. The advisor changes it on landing.
- Data pass items (no data was changed here): rival firms' sworn men to carry the "owner" stance (SC04); Fenwick's role text "never reports, by trade" to go (SC40); a week's means for each band (SC34); a routine flag for people who sit at dark windows (SC14); Garton's and Wardell's dials to give yes at £50 and £200, which today they refuse (SC01); Fenwick's "called" and role text and tempers.json's note (SC40); squad detectives' dials, none in data/people yet (SC22); stand-ins for Ron's door and rank in Act I (SC23).
- Balance runs to re-do: robbery (SC11, indoor robberies harder), case speed (SC17), repeated truces through other brokers (SC20), fare flow with Pauline's stand-in (SC43).
- G33 to G36 to be ranked in RANKING.md; G34 may be added to 1.3.9's coverage line.
