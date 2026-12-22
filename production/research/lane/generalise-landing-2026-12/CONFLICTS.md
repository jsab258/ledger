# Every conflict settled for the landing, with both texts (22 Dec 2026)

Git itself found none: since 18 Dec the build's blueprint changed only in parts 05 (wear, no fog) and 06 (the fight's controls on screen), at other lines than the general rules; both sides are kept. The conflicts below are of meaning. Rule: his newest word wins.

## In the design (done on this branch)

| Where | One text | The other text | Settled by |
|---|---|---|---|
| BLUEPRINT-02 2.6.4, the station inside; 2.6.11; BLUEPRINT-04 4.3.7; BLUEPRINT-12 G16 and decision 14's row | Build and the pass of 18 Dec: "a front counter, one interview room and one cell, nothing more"; its other doors "barred inside like any shut door, so it is met at its counter" | "from the stage 2 police work also a back door and a records room"; "ordinary premises that can be got into at night" | His pick of 17 Dec 10:42; his ok of 18 Dec 10:19, which overrules the pass's own proposal |
| 2.6.4, the files | "a locked cabinet behind the counter", lost "only through" a bought officer | the cabinet in the records room (behind the counter until stage 2), reached by an officer who takes the ask or by whoever breaks in | The same. That the files move into the records room is read from its name; he did not say it |
| 2.6.4, "Nobody screws a nick" | said as a rule of the world | what people believe | The same |
| 2.5.2, neighbours | "A neighbour who sees him put a window in reports him unless on his side or talked round" | the general report term with 0.25 x closeness; 71% of neighbours report | His 1A of 18 Dec 08:02; 71% kept, 18 Dec 10:19 |
| LH-03, the squad's pairs | "a Frank out after 20:00 in days 1 and 2 meets a squad pair and is stopped" | only on routes the case points to; he "may not be stopped at all" where nothing names him | 18 Dec 10:19 |
| BLUEPRINT-11 C-435, BLUEPRINT-01 CS-27 | "a missing officer is searched for, a docker is not" | anyone reported missing gets an inquiry; no county inquiry for a townsman | 18 Dec 10:19 |
| combat/COMBAT-SYSTEM.md CS-29 and CS-32, combat/GUNFIGHT-RULES War stops | "Garbutt's" truce; "rung 2 and up"; "the two fixed points" | any broker's truce; Rita's own reading of him; where the records place the stops | The chapters outrank these files |

## In RULINGS.md (done on this branch; every line in RULINGS-CONDENSED.csv)

| Build's copy says | His later word | Date |
|---|---|---|
| 1 Oct: a neighbour who sees Frank put a window in reports him, unless on his side or talked round | damage on a witness's own street weighs almost as if done to him; read through the general term, never a line for windows | 18 Dec 08:02 |
| 17, 23 Nov: never download videos | gameplay videos may be downloaded for study, deleted once measured, no drive filled | 18 Dec 20:13 |
| nothing | efficiency changes one at a time, each kept only if it saves | 8 Dec, amended 9 Dec 23:10 |
| nothing on officers and offers | every officer answers an offer by his own traits; one haggle for every offer; the station ordinary premises; no county inquiry; the squad where its case points | 17 Dec 10:42, 18 Dec 10:19 |
| 28 Oct: an 86 degree lens | 79 walking; about 78 in the car at rest | 18 Dec 15:10 |
| 29 Oct: the day one stop darker, "never brightened again" | half a stop brighter, no visible grain (his "Ok" after two open questions, taken as yes to both and told to him so) | 15 Dec 21:18 |
| 30 Nov: "rare short bright spells" | bright spells more often, grey still the base | 2 Dec 20:10 |
| 18 Nov: cars at game-band speeds | slower cars, "this is not gta, there are real consequences for crashing and hitting people/stuff" | 21 Dec 22:04 |
| 6-7 Nov: 99% done before it reaches him | nothing to playtest until an AI tester has played each lab as he would and rated it good | 17 Dec 08:36 |
| nothing | sprint only while L3 is held; a fight's controls shown on screen | 21 Dec 22:04; 22 Dec 07:37 |

The first and the third come from lane-2026-11 (shortened by their history), the second stands word for word in RULINGS-ENFORCED.md. The rest are missing on lane-2026-11 too, and so is that whole file. His decisions of 1 to 7 December stood only on wip and are in now as well. Three of these the build does not follow yet, because the work is parked: slower cars, sprint while held with the fight's controls (B4f), and the brighter day (look-1-exp; BLUEPRINT-04 and 05 and C5's tests still say one stop darker, and STAGE-1-PROMPT leaves them until the look step). Left out on purpose, because they are plans and not rulings, or RULINGS says nothing they change: no new labs until he has played, no Unreal work now (already in the look lines), no artifact page needed for a big build, no dashes or stock words on screen (step B3b holds it).

## In the game's data (done on this branch)

| File | Old | New |
|---|---|---|
| data/tune.json rise.holdup_from_rung | 2 | 1 (his ruling of 25 Nov: robbery from the start) |
| data/tune.json law.bought.harker.uses | 99 | 1 (police.json already said once) |
| data/police.json bought_officers | an honest officer offered a note: a crime he saw | an ask he weighs; refused, a crime he saw |
| data/police.json war_posts | two fixed stops | the same two as first values, placed by the records |
| data/people/douglas_fenwick.json, cast.json, places.json, jobs/officer_trade.json | "never reports, by trade" | his low law dial keeps him from reporting |
| data/rooms.json, 51 places | Ian Megginson "knows every lock on the street" | cuts only from a key he holds |
