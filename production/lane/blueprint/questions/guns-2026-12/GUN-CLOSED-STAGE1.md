# Gun gaps closed for stage 1, 7 December 2026

Superseded on bindings, 7 December 2026 (STORY-ADOPT-1, its fresh review, REVIEW-ADOPT-1.md must-fix 5): data/verbs.json, with his yes of 7 Dec 18:03 ("Controls ok"), is the one home of every binding. A gun in hand, not aiming, RT reloads (R on keys); RT throws only while aiming a thing (G on keys), never a gun; LT held aims and RT fires while aiming. The binding lines in section 1 below are kept as the record of 7 Dec's afternoon, and the closing "Not settled" is closed: ui-text.json's key table is rebuilt from verbs.json and matches it. The rules content (sway, loose guns, missed shots, cover, menace, rounds) stands.

GUN-GAPS.md topics 1 to 5; 6 to 11 wait. New numbers are first values. "Added": new text, no line changed.

## 1. Aim, sway and the controls

- One home for bindings: the verb book's pad paragraph (verbs/BOOK-HEAD.md, rendered into VERB-BOOK.md) with verbs.json's rows. Old: "LT draws a carried weapon or aims a gun, RT fires or throws". New: LT draws; held, it aims a gun; let go, the gun stays out held low, shown; "RT fires only while LT is held ... otherwise throws a thing in hand, never a gun"; X strikes with it as a cosh. CS-02, CS-46, 6.6 (added), 6.11.4, 6.11.6 and ui-text.json cite it.
- CS-02: bracketed keys removed. Old "Guard (held right mouse / LB)", "draw (held semicolon / hold RB, ...)"; new "Guard (held)", "draw (cannot be undrawn unseen; ...)"; likewise six more.
- Sway (CS-46, tune.json): half again while the worst injury is hurt, twice when serious, twice in the other hand with no snap shot; factors multiply, for every shooter. CS-31: the other hand may pick up and fire a gun (added).
- Hip fire settled: RT alone does nothing; LT and RT together snap-shoot.
- Owed: aim and reload from the other hand. Stage 3: the shot arm's days.
- Not designed: aiming crouched behind low cover; the barrel against a close wall; turning fast while aimed; reloading one-handed.

## 2. Downed armed men and loose guns

- CS-42 follow-up (added): a man knocked down keeps his gun unless out, dying, arm-hit or yielded, and fires from the ground only snap shots (townsmen only at press). A loose gun goes to the nearest fighter at hold or above, armed or not (widened from "armed man", as CS-09 allows); Frank's crew take it only on his order; passers-by never. The last bare hand leaves prints.
- CS-08: "where anyone may take it" gains "(a gun ...: never a passer-by)". CS-42's test: old "a dropped gun is a thing anyone may take", new "Frank or any fighter may take, never a passer-by". BLUEPRINT-01 likewise.
- Owed: firing from the ground.
- Not designed: kicking a gun away; throwing one; emptying a taken revolver mid-fight.

## 3. Where a missed shot goes, and the range car

- CS-23 (added): the shot travels its line to the first thing, the ground or a person, out to 400 m, never ricochets, every deed the shooter's. One length for both guns (not each far band): birdshot carries less far than a bullet.
- cover.json: a tyre (heavy metal, dull thud, stays up) and the fuel tank (car body; no shot makes it leak, burn or explode) join the car zones; the gap under a car is listed apart (no cover; CS-37 gives every zone a class). CS-37 follow-up added; 6.11.6's cover drill names them.
- Owed: the tyre's thud sound. Stage 3: the moving car.
- Not designed: headlamps; the door lock; men in cover keeping their feet behind a wheel.

## 4. Menace with a gun

- Shown: CS-46 old "Drawing: held LT ... draws from under the coat, a shown act"; new "held, he aims; let go, the gun stays in his hand held low and pointed at nobody, which is showing it: rung 6, weighed 0.9". 6.11.6 old "LT, which is L2, held, aims; RT, which is R2, fires", new "LT ... draws; held, it aims; let go, ... shown; RT ... fires only while LT is held". The hold-up drill gains it and the warning shot; verbs.json matches.
- Putting it away comes first on the drop button: unrecommended, but showing needs it.
- Warning shot: CS-39 follow-up (added), the close near-miss fear (0.25) once; the held man chooses by CS-36, not CS-45's flight.
- Tells: CS-36 follow-up and four tune rows; stance shows the real band, only words bluff.
- A gun strikes as a cosh: CS-06 (added).
- Owed: the gun held low, shared with the keep-down tell.
- Not designed: thumbing the hammer back; the barrel to a man's head; aiming into a crowd; bluffing with an empty gun; showing it holstered.

## 5. Rounds and cartridges

- G13 rule 5 (added): the sawn-off's cartridges, one kind, 25 to a box (first value), two in the gun, counted in the lab from stage 1. Three tune rows.
- CS-46 (added): the revolver keeps its spent cases until opened to reload, when they fall at the shooter's feet; the sawn-off's two drop as it breaks open. Pocketing them is a later take. No gun jams or misfires (G52 said later; range players meet it).
- Stage 3: the cartridges' seller and price; prints on loaded rounds.
- Owed: the cases as small props.
- Not designed: unloading live rounds by hand; loose rounds in a pocket; loading one cartridge on purpose.

## Fresh-eyes pass

Citing parts searched. Fixed: CS-08 and CS-42's test against passers-by; the gap against CS-37's classes; the fuel tank against G18's car fires; RT's throw against a gun in hand; the warning shot against CS-45. BLUEPRINT-01's summaries updated. GUNFIGHT-RULES and COVER-PENETRATION stay dated records, agreeing, without the additions. Data validator unchanged.

Settled, 7 Dec: ui-text.json's key table is rebuilt from data/verbs.json by verbs/build_keys.py (controls/APPLIED-2026-12-07.md); STORY-ADOPT-1 checked it again (72 actions from 72 bindings, no fault) and pointed the hints' Coat and Manners tokens at their bindings. Was: "Not settled: ui-text.json's key table (24 Nov) disagrees with the verb book on the fight keys and on run being RT. Its open point now defers to the verb book; regeneration is owed."
