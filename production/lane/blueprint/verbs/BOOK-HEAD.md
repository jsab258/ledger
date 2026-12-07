# LEDGER: the verb book

Written 1 Dec 2026 for design queue item 10c (his catch of 1 Dec 07:16; his decision of 07:23, "Yes, go"). The build reads data/verbs.json; this file is the same list in words, made from it by verbs/render_book.py.

## What it is

Every act Frank can take, one row each. Law 8: Frank acts only through what he can do and say, so a question, a story beat or a rule whose premise needs an act not in this book cannot happen in play until the act is added. His direction, in his words: decide what can be done in the game; "maybe we start with the minimum and then add more and more possible actions". His decision 16 (depth follows play) binds it: a verb is added when play needs it, never for completeness.

## How it is built

1. From what the blueprint already designs: the act menu (3.6.6, 6.7, RT-14's ten acts), the hands chapter (1.1 to 1.7), the fight chapter, driving, the phone (RT2-19), the board, the sends, and the thing-acts table (1.6.8's follow-up of 1 Dec: what a thing in hand can do is a row of the kinds table, offered by the prompt). Nothing here is new design except rows marked candidate.
2. General verbs over special ones. One verb takes many objects: take, drop, put, give, search, force, break, use. A new use of an old verb is a new row of data (the kinds table, a price board, a fare wrinkle), never new code and never a new animation family.
3. One animation family a verb, props swapped. The cost band is UNREAL-NEEDS.md's: none, cheap (a prop, a sound, a state swap), medium (a few clips), expensive (two-body contact, layered clothing). KIM is the Kimodo two-body test; Kimodo is not on the licence allowlist, so no clip ships from it until it is (fallbacks: motion warping, Epic samples, Mixamo, CMU).
4. Every verb writes what law 1 needs: a deed kind on the one record (FOUNDATION B.5) where it is a deed, the facts it changes, and who can see or hear it by the one sight and sound map (B.4).
5. Past the book the world answers in character, never a break: an act not offered is simply not on the prompt or the menu; a typed line asking for one is read as talk (R20) and answered by the speaker's temper ("You what?"), and a thing-act the kinds table does not name gets Frank's own line, "That won't do it" (1.6.8).

## The pad, first values

Under 6.6 (every key rebindable; holds can be toggles; keyboard alone and the two one-hand presets reach every verb). This paragraph and each row's pad and keys below (data/verbs.json) are the one home of every binding on both devices (settled 7 Dec 2026, GUN-CLOSE-1, replacing the keys once written in CS-02): CS-02, CS-46, 6.6, 6.11.4, 6.11.6 and ui-text.json's key table cite it, and where any of them differs, this wins. Left stick move (light touch walks slowly, click runs); right stick camera, click re-centres; A use (the one use key: doors, things, people, the thing-acts table, getting in); X strike (tap jab, hold heavy, with the stick down a kick); Y grab (from a grab, Y and a direction); RB guard (with a direction, slip); LB manners, picked by the right stick (nod, greet, hard look, shove, 'Oi!'), and LB held with the D-pad gives orders; LT draws a carried weapon or a gun; with a gun, LT held aims, and LT let go leaves the gun in his hand held low and pointed at nobody, which shows it, so a short press shows a gun without aiming (with holds as taps, AX-05, the first tap draws and aims and the next lowers it to shown); RT fires only while LT is held (both pressed at once is a snap shot, CS-36) and otherwise throws a thing in hand, never a gun; X with a weapon drawn strikes with it, a gun as a cosh (CS-06); B crouch, held in a fight backs off, held longer yields; D-pad up the Ledger, down sit and smoke (held, wait), left torch, right drop (then pick the thing; with a weapon drawn, putting it away is offered first); View the map; Menu pauses. In talk the suggested lines and the act menu show at once on a pad (Tab on keys). Driving: RT drive, LT brake, B handbrake, left stick click horn.

## The stage 1 core

The smallest set that plays S01 to S09 and N01 to N06 with every style by pad alone (50 rows, ten of them the talk acts): walk, crouch, vault, sit, smoke, wait, hide, follow, flee, chase; manners; horn; the ten talk acts; ring; order; use; lock; force; search; take; drop; put; carry; give (money); give a thing (candidate C01, adopted: S05's carry hands over the envelope, and G07 names a cigarette offered as a kindness); knock at a door (candidate C03, adopted after the premise pass: stage 1's lines stand Frank at three women's doors; WI-P09's knock follow-up answers it and comes into stage 1 with it); enter a line in a book (the fare book's line on Tuesday; SYSTEMS-THE-STORY-NEEDS S18); buy and sell; read; coat; break; the thing-acts table (the rows S01 to S05 use); throw; strike; guard; grab; yield; help up; drive; get in and out; the boot.

Story by story (what each needs from the book):

| Story | Verbs it needs |
|---|---|
| S01 Off the ferry | walk, use (doors, the kettle), read, talk acts, sit, smoke |
| S02 The first fare | drive, get in, horn, talk acts (fare by landmark), take (the fare's money), give (change) |
| S04 Ron's ask, getting ready | talk acts (agree, refuse, leave), coat (the dark coat), take and put (two coat things), order (Ron with me) |
| N05 Every failure opens something | flee, yield, talk acts, the boot, search (the fail paths of S04 and S05) |
| S05 The carry past the constable | carry, give a thing (the envelope at the landing), hide, crouch, follow, manners, talk acts (claim to the constable), drop (getting rid) |
| S03 The debt book, Darren's £22 | read (the book), knock (a debtor's door), talk acts (ask, threaten, promise, offer), take (what he pays), manners (hard look), grab (rung 4 branch) |
| N01 The wash at Sheila's count | give (money), put (the tin), take, read and enter (the fare book), talk acts |
| N02 Every act by pad alone | every core verb once, by pad |
| S06 It comes back, and the count | talk acts, give, put, read |
| S07 The day shift | drive, get in, the boot, talk acts, ring (the office), wait |
| N03 Lee's £15 three ways | talk acts, strike, guard, grab, flee, give, take |
| S08 Lee stands, the first fight | strike, guard, grab, yield, help up, flee, manners, throw (things to hand light), break |
| N04 Searching a downed man | search (a person down), take, drop, put |
| S09 An evening that holds | everything above, by choice |
| N06 The ghost (style bot, pad alone) | walk slowly, crouch, hide, follow, throw (a stone to draw a watcher), lock, force (quietly), use, talk acts |

Styles by pad alone (item 10's six, measure step 3): the ghost (walk slowly, crouch, hide, follow, throw a stone, lock, use, talk acts through a go-between); the talker (the ten talk acts from suggested lines and the menu, give, ring, order; never strikes, runs or draws); the schemer (claim marked invented, offer, promise, put as a plant, read, enter a false line in the fare book, order); the brute (strike, guard, grab, break, force, search a man down, take); the clean firm (refuse, leave, buy, give, drive, read, the boot); the patient long-game player (wait, sit, buy, put in the tin, talk acts). Each style's acts in stage 1's span are in the core; its later acts (sends, plants of things, carried weapons) come with stage 2.

Left for later stages, each when its stage's stories first need it: drag, lift from a pocket, hold a person, burn, mark, the street as a weapon, carried weapons (stage 2), guns (stage 3), the send (from Act II, stage 2), write a letter (stage 2), the board and riding with his driver (stage 1 rows but not core: Pauline runs the board, and the ride skip is a convenience), the torch (stage 1, not core), disposal of bodies (stage 2), show a thing (candidate C02, stage 2).

## Growth

A new verb enters the book only with: the questions or stories that need it (the shopping list, VERB-CANDIDATES.md), its one animation family and cost band, its deed and facts, and its stage. A verb a later stage adds never changes an earlier verb's input, so stage 1's pad layout holds (G24). The premise test (BUILD-PLAN.md section 1) reads this book first in every question pass.

## Counts

65 rows: 53 designed in stage 1, 8 designed in stage 2, 1 designed in stage 3, and 3 candidates (C01 give a thing and C03 knock at a door, adopted for stage 1; C02 show, stage 2). Stage 1 core: 50. The premise pass and its review (questions/PREMISE-PASS-2026-12.md) found designed acts missing from the first draft (sleep and 'wait until', 7.11; outings asked in talk, 3.2.8; burial, CS-16; planting as half of the lift, G13 decision 12; the line in the book, SYSTEMS-THE-STORY-NEEDS S18; a forger as the only route to a forgery, G13; a posed body, CS-16's 10b follow-up; the knock's answer, WI-P09) and put them in their rows; the other missing acts are ranked in VERB-CANDIDATES.md. Unreal bands: see each row; the expensive families are the fight set, grabs and the two-body sets (search a person, help up, drag, lift, hold) and the coat change (CLO layers), which stage 1 builds light in the browser.

## The verbs
