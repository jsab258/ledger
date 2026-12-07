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

Under 6.6 (every key rebindable; every hold can be a tap; keyboard alone and the two one-hand presets reach every verb). This paragraph, each row's pad and keys below and the controls table in data/verbs.json (one row a binding, by context) are the one home of every binding on both devices (settled 7 Dec 2026, GUN-CLOSE-1; the layout is CONTROLS-1's, his yes of 7 Dec 18:03, with use on A and grab on Y): CS-02, CS-46, 6.6 and 6.11 cite it, ui-text.json's key table is built from it, and where anything differs, this wins. No input does two acts in one context, and every hold act is also in the pick, so with holds as taps (AX-05) each button keeps its tap act. Pad names are Xbox, read by position on a DualSense (6.6). Left stick move (a light touch walks slowly, a click toggles running); right stick camera, click re-centres; A use (the one use key: doors, things, people and talk, the thing-acts table, getting in, vault, help up, or carry a man who is out), held the one slower act (force, search, drag, lift, the coat at its peg), a short pick where several fit; B crouch and nothing else; Y grab (collar or arm, a runner within 1 m; from a grab, Y and a direction: shove, throw down, pin, disarm, choke, the street); X strike (tap a jab, hold a heavy); RT with hands empty a heavy without the hold, with the stick back the kick (the boot on a man down); the man faced is struck, and the left stick at the press gives only the height (back the body, toward his weapon side the arm, else the head); RB guard (with a direction tap, slip); a strike within 0.45 s of a guard or slip is a counter, which wins in that window, guarding or not, and outside it a strike while guarding pulls the blow; LB the pick: held, it shows while held, tapped, it stays until a choice or B; a right-stick flick does an act on its ring (manners on foot: nod, greet, hard look, shove, 'Oi!'; in a fight, speech: threaten, demand, offer, bluff, name himself, call his men, yield, beg), and D-pad up and down step its list, A giving the choice to the man or place faced (the held acts that fit, finishing a man down, asked twice, and orders); LT with hands empty draws the weapon or gun chosen in the hands pick; with something in hand, LT held aims it, a gun to fire and anything else to throw, and RT fires or throws (RT up to 0.1 s before LT is a snap shot, CS-36); let go, a gun stays in his hand held low and pointed at nobody, which shows it, so a short press shows a gun without aiming (with holds as taps, LT toggles the aim); not aiming, RT thrusts a weapon (the stick back, low) or reloads a gun a round a press, and X swings, a gun as a cosh (CS-06); aiming, a tap of LB puts speech on the list, A says, the aim held still (a hold-up); D-pad up the Ledger (its reading inside), down sit (held, smoke; held sitting, wait), left the watch (held, the torch), right the hands pick (drop, put away, offered first with a weapon drawn, what LT draws, scarf, hat); View (the touchpad) the map; Menu pauses. In talk the lines and acts show at once, the D-pad moving: A says or opens a builder, B steps back, then to Leave, Y types, X repeats the last line heard, LB and RB turn between lines, acts and the talk heard. In the Ledger LB and RB turn the pages, X finds, B or D-pad up closes; in menus A, B, LB and RB. Driving: RT drive, LT brake, left stick steer, B handbrake, left stick click horn, Y gets out, right stick click looks behind (a toggle); a fare's lines are picked with the right stick and said with A, and the pick's list is stepped with the right stick. Keys: W A S D move, Z held walks slowly, Shift held runs; the mouse looks, H re-centres; E use, held the slower act; C crouch; F grab (and a direction); left mouse strike (held, a heavy), middle mouse a heavy without the hold, with S the kick; right mouse held guards, Space and a direction slips; Tab the pick (a mouse flick for its ring, a number for its list); Q draws, Q again puts away; right mouse held aims a gun, left mouse fires, R reloads, G throws the thing in hand; L the Ledger, Full stop its reading; B sit (held, smoke; held sitting, wait); T the watch, V the torch; X the hands pick; M the map; Esc pauses. In talk Tab, arrows or typing, Enter, Backspace on an empty box, F2 repeats, Page Up and Down turn; in the Ledger Q E, F, L; in menus Enter, Backspace, Q E. Driving: W S A D, Space handbrake, H horn, F gets out, C held looks behind; a fare's lines Up, Down, Enter.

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

Left for later stages, each when its stage's stories first need it: drag, lift from a pocket, hold a person, burn, mark, the street as a weapon, carried weapons (stage 2), guns (stage 3), the send (from Act II, stage 2), write a letter (stage 2), the board and riding with his driver (stage 1 rows but not core: Pauline runs the board, and the ride skip is a convenience), the torch (stage 1, not core), disposal of bodies (stage 2), show a thing (candidate C02, stage 2), reloading a gun (stage 3, with guns). The pick, the watch, the paper map, the counter, pulling a blow, finishing a man down and the look behind from the car are stage 1 rows but not core (added 7 Dec 2026 by CONTROLS-1): the pick is the input that carries manners, orders and every held act, so it is built with them; the others are conveniences or fight finesse the stage 1 stories do not need.

## Growth

A new verb enters the book only with: the questions or stories that need it (the shopping list, VERB-CANDIDATES.md), its one animation family and cost band, its deed and facts, and its stage. A verb a later stage adds never changes an earlier verb's input, so stage 1's pad layout holds (G24). The premise test (BUILD-PLAN.md section 1) reads this book first in every question pass.

## Counts

73 rows: 60 designed in stage 1, 8 designed in stage 2, 2 designed in stage 3, and 3 candidates (C01 give a thing and C03 knock at a door, adopted for stage 1; C02 show, stage 2). Stage 1 core: 50. CONTROLS-1 (7 Dec 2026) added eight rows the approved layout binds and the book lacked: the pick, the watch, the paper map, the counter, pulling a blow, finishing a man down, reloading and the look behind. The premise pass and its review (questions/PREMISE-PASS-2026-12.md) found designed acts missing from the first draft (sleep and 'wait until', 7.11; outings asked in talk, 3.2.8; burial, CS-16; planting as half of the lift, G13 decision 12; the line in the book, SYSTEMS-THE-STORY-NEEDS S18; a forger as the only route to a forgery, G13; a posed body, CS-16's 10b follow-up; the knock's answer, WI-P09) and put them in their rows; the other missing acts are ranked in VERB-CANDIDATES.md. Unreal bands: see each row; the expensive families are the fight set, grabs and the two-body sets (search a person, help up, drag, lift, hold) and the coat change (CLO layers), which stage 1 builds light in the browser.

## The verbs

## Body and feet

### walk, run, walk slowly, turn (stage 1 core)

- Id: walk. Stage 1. Status: designed. Source: 1.1.1, FIT-G4.
- Input: pad left stick (a light touch walks slowly); a left stick click toggles running; keys W A S D; Shift held runs; Z held walks slowly; talk: none (never by talk: typing never moves Frank).
- Takes: a place. Needs: on foot, not held.
- Animation family: locomotion (Epic samples or Mixamo locomotion set; Unreal band cheap).
- On screen: footsteps at their reach; heads turn at run.
- Writes (law 1): deed none (running is a give-away, not a deed); facts his place each step (sight map). Seen or heard by: anyone facing within sight; footsteps by reach.

### crouch (stage 1 core)

- Id: crouch. Stage 1. Status: designed. Source: 1.1.1, 1.1.5, CS-12.
- Input: pad B (a tap; toggle or hold in settings); B does nothing else; keys C; talk: none.
- Takes: none. Needs: on foot.
- Animation family: locomotion (crouch set) (Epic samples or Mixamo locomotion set; Unreal band cheap).
- On screen: lower stance; footsteps halved.
- Writes (law 1): deed none; crouching where nobody crouches is odd to a watcher; facts shape harder to pick out beyond 4 m in dark. Seen or heard by: as walk.

### vault or climb at a set place (stage 1 core)

- Id: vault. Stage 1. Status: designed. Source: 1.1.8 (climb places: his ruling 24 Nov, places not yet written).
- Input: pad run at the place (A to commit); keys run at the place, E; talk: none.
- Takes: a place (set vault or climb places in map data). Needs: at a marked place under about 1.2 m, or a set climbing place.
- Animation family: locomotion (vault set; climb set) (Epic sample vault; climb set to make; Unreal band medium).
- On screen: 0.8 s over.
- Writes (law 1): deed none; facts place. Seen or heard by: as walk.

### sit, lean, stand about (stage 1 core)

- Id: sit. Stage 1. Status: designed. Source: 1.1.7, 1.6.5.
- Input: pad D-pad down; keys B; talk: none.
- Takes: a place (bench, wall, step, doorway). Needs: a sittable place in reach.
- Animation family: idle set (sit, lean) (EP plus authored lean; Unreal band cheap).
- On screen: he sits; no second look if he belongs.
- Writes (law 1): deed none (stopping is an alibi-maker: he is seen there); facts his place and hour. Seen or heard by: anyone facing.

### smoke (light a cigarette) (stage 1 core)

- Id: smoke. Stage 1. Status: designed. Source: 1.1.7, 1.4.2; canon allows tobacco.
- Input: pad D-pad down held; or the pick (LB tapped, then the act); keys B held; or Tab, then its number; talk: none.
- Takes: a thing: cigarettes and matches or lighter. Needs: holds cigarettes; not driving fast.
- Animation family: idle set (smoke) with prop swap (authored one-body clip (generated candidate, cost cheap); Unreal band cheap).
- On screen: a light point visible far in the dark.
- Writes (law 1): deed none; facts a lit cigarette is a light (1.4.2). Seen or heard by: anyone with sight of the light.

### wait or sleep (let time pass; 'wait until' a known appointment; sleep is a skip, never a need) (stage 1 core)

- Id: wait. Stage 1. Status: designed. Source: 1.1.7, 1.6.5, 7.11 (waiting and the sleep skip; found missing by the premise pass), 1.2.8 (no free skip).
- Input: pad hold D-pad down while sitting; or the pick (LB tapped, then the act); keys hold B while sitting; or Tab, then its number; talk: 'I'll wait' to a crewman is an order.
- Takes: none. Needs: not in a chase or fight; nobody about to act on him.
- Animation family: idle set (as sit; Unreal band none).
- On screen: the clock runs at 120 s a game hour; nothing skipped except his own driver's ride.
- Writes (law 1): deed none; facts his place over the span. Seen or heard by: as sit.

### look at the watch

- Id: watch. Stage 1. Status: designed. Source: 6.1.5; CONTROLS-PROPOSAL-2026-12-07 (KCD2's held D-pad torch beside it); CONTROLS-1 (7 Dec 2026, his yes 18:03).
- Input: pad D-pad left (held, the torch); keys T; talk: asking the time is a question in talk.
- Takes: none (his watch). Needs: always open.
- Animation family: gesture set (raises the wrist) (authored one-body; Unreal band cheap).
- On screen: the hour shows for 2 s; there is no screen clock.
- Writes (law 1): deed none; facts none. Seen or heard by: anyone facing (a man looking at his watch).

### hide (keep out of sight) (stage 1 core)

- Id: hide. Stage 1. Status: designed. Source: 1.1.5, 1.4.2, CS-28, 1.1.5 riding hidden (item 10b).
- Input: pad stand still in shadow, crouch; keys as walk and crouch; talk: none.
- Takes: a place: doorway, dark corner, boot or load space. Needs: a place of the right size class (G14 rule 1).
- Animation family: locomotion and idle (Epic samples or Mixamo locomotion set; Unreal band cheap).
- On screen: the picture darkens and lifts with the light the watchers use.
- Writes (law 1): deed none; found hiding is a mark; facts held only if a watcher catches him. Seen or heard by: by light, distance, facing.

### follow (tail on foot or by car; case a place) (stage 1 core)

- Id: follow. Stage 1. Status: designed. Source: 1.1.6, 1.2.6, 1.6.11.
- Input: pad walk or drive behind; no special input; keys as walk or drive; talk: 'follow him' to a crewman is an order.
- Takes: a person, a vehicle, a place. Needs: target in sight.
- Animation family: locomotion (Epic samples or Mixamo locomotion set; Unreal band none).
- On screen: target looks back every 20 to 40 s; doubt shows first.
- Writes (law 1): deed shadowing, once the target knows the follower's face; facts what was learned, as a Ledger line within a game minute. Seen or heard by: the target and anyone who sees the pair.

### run off, back off (stage 1 core)

- Id: flee. Stage 1. Status: designed. Source: 1.5.1, 1.3.9, CS-30.
- Input: pad left stick away; in a fight, left stick away while facing him backs off; keys S away; in a fight, S backs off facing him; talk: 'Leave' ends talk and is always offered.
- Takes: none. Needs: always open.
- Animation family: locomotion (Epic samples or Mixamo locomotion set; Unreal band cheap).
- On screen: chase with no timer; lost at 7 s unseen.
- Writes (law 1): deed running from an arrest is a new offence; backing down is remembered; facts who backed off from whom. Seen or heard by: everyone present.

### chase a runner, collar him (stage 1 core)

- Id: chase. Stage 1. Status: designed. Source: 1.5.2.
- Input: pad run after; Y within 1 m collars (a grab); keys run after; F within 1 m collars; talk: 'Oi!' (manners) stops him 2 s.
- Takes: a person. Needs: within 1 m from behind for the collar.
- Animation family: locomotion plus collar grab (two-body light) (EP plus KIM collar; Unreal band medium).
- On screen: hand on collar, then talk or rungs.
- Writes (law 1): deed as the rung it reaches; facts who chased whom. Seen or heard by: everyone present.


## Manners and signals

### the pick (one menu for manners, speech in a fight, orders and every held act by a tap)

- Id: pick. Stage 1. Status: designed (built with stage 1's manners and orders, which it carries; holds as taps reach every held act through it). Source: CONTROLS-PROPOSAL-2026-12-07 (the pick; fixes 5 to 7); RDR2's hold-then-pick; AX-05; 1.4.7, 1.7.1, CS-10; CONTROLS-1 (7 Dec 2026, his yes 18:03).
- Input: pad LB: held, it shows while held; tapped, it stays until a choice or B; a right-stick flick does an act on its ring (manners on foot; speech in a fight); D-pad up and down step its list and A gives the choice to the man or place faced; aiming, a tap puts speech on the list, the aim held still; driving, the right stick steps the list; keys Tab, held or tapped as on the pad; a mouse flick does a ring act; a number key gives a line of the list; Tab again or Backspace closes it; talk: none (the acts it gives are their own rows).
- Takes: the man or place faced. Needs: on foot, in a fight, aiming or driving; it lists only the acts that fit the moment.
- Animation family: none (a menu; each act it gives has its own family) (none; Unreal band none).
- On screen: its ring and list shown; only acts that fit.
- Writes (law 1): deed none (each act it gives writes its own); facts none. Seen or heard by: nobody (each act it gives is seen by its own row).

### nod, greet, hard look, shove, call ('Oi!') (stage 1 core)

- Id: manners. Stage 1. Status: designed. Source: 1.4.7.
- Input: pad the pick (LB, held or tapped), then a right-stick flick on its ring; keys Tab, then a mouse flick; talk: the same five as written lines are small talk or threats in talk.
- Takes: a person. Needs: a person within reach of sight (shove: 1 m).
- Animation family: gesture set (one body; shove two-body light) (authored gesture set; shove KIM; Unreal band cheap).
- On screen: answered in body or voice within 1 s.
- Writes (law 1): deed hard look rung 1, shove rung 4; greet and nod none; facts each is an act with the seven slots. Seen or heard by: anyone facing.

### sound the horn (stage 1 core)

- Id: horn. Stage 1. Status: designed. Source: 1.2.11.
- Input: pad left stick click while driving; keys H; talk: none.
- Takes: none (draws a person waiting within 15 m). Needs: in a vehicle with a horn.
- Animation family: none (car sound) (none; Unreal band none).
- On screen: a noise about 60 m by day.
- Writes (law 1): deed none; a long blast at night draws looks; facts a noise at its reach. Seen or heard by: anyone in reach.


## Talk, the phone, orders and sends

### question about a person, place, deed or thing; an ask for a thing or an act (a favour, an outing or walking out by 3.2.8, an appointment by 2b.12) (stage 1 core)

- Id: talk-ask. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; in a fight, on the pick's ring (as demand); keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; in a fight, Tab, then a mouse flick; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (ask); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### agree, yes (stage 1 core)

- Id: talk-agree. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (agree); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### refuse, no (stage 1 core)

- Id: talk-refuse. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (refuse); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### offer money he carries, for a thing or an act (stage 1 core)

- Id: talk-offer. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; in a fight, on the pick's ring (as offer); keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; in a fight, Tab, then a mouse flick; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (offer); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### threaten a deed against a person or thing, unless (stage 1 core)

- Id: talk-threaten. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; in a fight, on the pick's ring (as threaten); keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; in a fight, Tab, then a mouse flick; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (threaten); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### promise a deed by when (stage 1 core)

- Id: talk-promise. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (promise); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### claim a person did a deed, is a role or relation, or a place or thing is a kind, state or someone's (true or invented; lie, bluff, rumour) (stage 1 core)

- Id: talk-claim. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; in a fight, on the pick's ring (as bluff, name himself); keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; in a fight, Tab, then a mouse flick; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (claim); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### insult (stage 1 core)

- Id: talk-insult. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (insult); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### small talk (stage 1 core)

- Id: talk-smalltalk. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad in a talk the lines and the act menu show at once: the D-pad moves, A says it or opens the act's builder, Y types; keys Tab for suggested lines and acts, arrows or the number keys to choose, Enter says; or type; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (smalltalk); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### leave (always offered; walking or driving off is the leave act) (stage 1 core)

- Id: talk-leave. Stage 1. Status: designed. Source: 6.7, 3.6.6, RT-14, R20.
- Input: pad B steps back, then to Leave; or walk or drive away; keys Backspace on an empty box; or walk or drive away; talk: typed line read into this one act by RT-14.
- Takes: a person present (plus the act's nouns: person, place, deed, thing Frank holds). Needs: in talk; 'fits the moment' by the same conditions a typed line is read.
- Animation family: talk set (face and gesture by act) (FACE plus gesture set (5.2.3); Unreal band medium).
- On screen: answer in character; Ledger line where state changes.
- Writes (law 1): deed the talk act of RT-14 (leave); facts the act with its nouns on the hearer's holdings. Seen or heard by: the hearer, and anyone in speech range.

### ring (phone a number he holds; 999) (stage 1 core)

- Id: ring. Stage 1. Status: designed. Source: RT2-19.
- Input: pad A at a phone, then pick the number from the Ledger; keys E at a phone; talk: then talk as any talk.
- Takes: a person or business whose number he holds; 999. Needs: at a phone (office, box, home); 10p at a box.
- Animation family: use set (phone held) (authored one-body; Unreal band cheap).
- On screen: the call is talk and stops the clock.
- Writes (law 1): deed telling (if he reports), ask, threat etc. by act; facts a call made from that phone at that hour. Seen or heard by: anyone who sees him at the box.

### order a man at his side (with me, wait here, watch that, fetch him, take this there, drive, lean on him) (stage 1 core)

- Id: order. Stage 1. Status: designed. Source: 1.7.1, 1.7.4.
- Input: pad the pick (LB): D-pad up and down step to the order, A gives it to the man or place faced; driving, the right stick steps it; in a fight, call his men on the pick's ring; keys Tab, then the order's number, given to the man or place faced; talk: said in talk ('Wait here') is the same order.
- Takes: a crewman at his side; a target person, place or thing. Needs: a man at his side (from S04 Ron).
- Animation family: gesture set (point, wave on) (authored gesture; Unreal band cheap).
- On screen: answered in voice or body within 1 s; a man who cannot says why.
- Writes (law 1): deed ask (the one ask rule); facts the order on the man's holdings. Seen or heard by: anyone present.

### send a named man to do any act (eight ruled verbs first)

- Id: send. Stage 2. Status: designed. Source: 1.7.2, RT-08, system pass 'any verb ordered'.
- Input: pad in talk with the man: the verb then a Ledger target; keys as pad, or typed; talk: typed 'Go and lean on Darren' reads as the send.
- Takes: a crewman; a target person or place from the Ledger. Needs: from Act II (stage 2); the man reachable.
- Animation family: none (offstage; result by the man's line) (none; Unreal band none).
- On screen: the morning after, the man's own line.
- Writes (law 1): deed the act done, by the man, on its own deed kind; facts the chain the town can trace. Seen or heard by: by the act's own seers.

### place a car on the board

- Id: board. Stage 1. Status: designed. Source: 1.7.3.
- Input: pad A at the chalkboard, then pick; keys E at the board; talk: telling Pauline is the same.
- Takes: a car and driver; a rank or shift. Needs: in the office.
- Animation family: use set (authored; Unreal band cheap).
- On screen: the line on the board; Pauline runs it if he never does.
- Writes (law 1): deed none; facts which car is where (an alibi or witness). Seen or heard by: anyone in the office.

### write a line in a book he keeps or is handed (the fare book, the debt book): true, false or blank (stage 1 core)

- Id: enter. Stage 1. Status: designed. Source: BLUEPRINT-03 the line in the book (Tuesday), its story needs line (SYSTEMS-THE-STORY-NEEDS S18); R05; found missing by the review.
- Input: pad A at the open book with the pen; the line built from the act menu (a fare: who, where, how much); keys E at the book; talk: typed words read as the line's content, never as power.
- Takes: a book (a record, R05); the nouns of the line. Needs: the book in reach and open.
- Animation family: read set (writing) (authored one-body; Unreal band cheap).
- On screen: the line in the book in his hand.
- Writes (law 1): deed a claim on a record (a planted entry when false); facts the line stored word for word, classed true, false or blank (R05). Seen or heard by: whoever reads the book later.

### write a letter, a note or a tip (the claim builder on paper)

- Id: write. Stage 2. Status: designed. Source: 3.6.6 (letters use the same builder), 6.10, BF13.
- Input: pad A at paper and pen; the act menu builds the content; keys E; content built or typed; talk: typed words read into acts as talk.
- Takes: a person (addressee); the nouns Frank holds. Needs: holds paper and pen; posted or handed.
- Animation family: read set (writing) (authored one-body; Unreal band cheap).
- On screen: the letter as a thing that carries text.
- Writes (law 1): deed the talk act the letter carries (claim, threat, promise, offer); facts a letter: a thing with owner and text (B.1). Seen or heard by: anyone who reads it.


## Hands on things and people

### use (the one use key: open or close a door, switch a light, work a kettle, radio, fare book, tin; the thing-acts table) (stage 1 core)

- Id: use. Stage 1. Status: designed. Source: 1.1.3, 1.6.8, 1.6.8 follow-up (thing acts by the kinds table).
- Input: pad A; keys E; talk: none.
- Takes: a thing or an opening in reach. Needs: in reach; prompt names it; one prompt asks which when two fit.
- Animation family: use set (reach, push, pull) with prop swap (EP door set plus authored reach; Unreal band cheap).
- On screen: the prompt names it; the state changes on screen.
- Writes (law 1): deed none for ordinary use; the thing-act's own deed where the kinds table names one (fasten, wipe, burn, mark, photograph); facts state of the thing (law 2 ladder). Seen or heard by: anyone with sight or sound reach.

### lock or unlock with a key (stage 1 core)

- Id: lock. Stage 1. Status: designed. Source: 1.6.1, B.4 opening states.
- Input: pad A with the key held; keys E; talk: none.
- Takes: an opening, a container, a vehicle. Needs: holds its key.
- Animation family: use set (as use; Unreal band cheap).
- On screen: click; 'it is locked' said.
- Writes (law 1): deed none; facts opening state. Seen or heard by: by sound reach.

### force (a door, a lock, a car, a safe, a drawer) (stage 1 core)

- Id: force. Stage 1. Status: designed. Source: 1.6.1, 1.2.10, 1.3.5.
- Input: pad A held with a tool or bare (kicks); a short pick where several held acts fit; or the pick (LB tapped, then the act); keys E held; or Tab, then its number; talk: none.
- Takes: an opening, a container, a vehicle. Needs: a tool the kinds table names, or kicks for a door; about 6 s for a car.
- Animation family: force set (shoulder, kick, bar) (authored set; kick from fight set; Unreal band medium).
- On screen: loud at the force reach; marks stay a day.
- Writes (law 1): deed theft or damage by what follows; a forced door is a crime; facts opening forced; marks. Seen or heard by: anyone in force reach.

### search (a container, a room, a vehicle, a person down) (stage 1 core)

- Id: search. Stage 1. Status: designed. Source: 1.6.2, CS-33, N04.
- Input: pad A held at the container or the body; or the pick (LB tapped, then the act); keys E held; or Tab, then its number; talk: none.
- Takes: a container, a vehicle, a person down or held. Needs: in reach; times by container (drawer 2 s, desk 4 s, wardrobe 5 s, person 4 s, constable's belt 6 s).
- Animation family: search set (kneel and go through; drawer rummage) (authored one-body; person searched two-body light (KIM); Unreal band medium).
- On screen: what is found shows; each thing taken or left.
- Writes (law 1): deed search; theft if he takes; facts what was found (found holdings). Seen or heard by: by sight; searching makes noise.

### take (pick up, take from a container, a person down, a counter, an offer) (stage 1 core)

- Id: take. Stage 1. Status: designed. Source: 1.6.2, 1.6.9, SM-01 counter lift.
- Input: pad A; keys E; talk: agree to an offer takes what is handed.
- Takes: a thing (pocket, coat, one hand, two hands size). Needs: room in the coat, pockets or hand (two under the coat, one in hand).
- Animation family: pick-up set (high, low, counter) (EP pick-up plus authored counter; Unreal band cheap).
- On screen: the thing on him; the Open list says what he carries.
- Writes (law 1): deed theft where not his; lift from a counter; facts the thing's place and holder (B.1). Seen or heard by: anyone with sight.

### drop or put down (anywhere, down a drain, in the water) (stage 1 core)

- Id: drop. Stage 1. Status: designed. Source: 1.6.7, B.1 water place.
- Input: pad D-pad right, then pick the thing; with a weapon drawn, put it away is offered first; keys X, then pick the thing (put a drawn weapon away offered first); talk: none.
- Takes: a thing he holds; a place (floor, drain, the dock). Needs: holds it.
- Animation family: put-down set (Epic samples or Mixamo locomotion set; Unreal band cheap).
- On screen: the thing lies where it fell (water place for the dock).
- Writes (law 1): deed none, or getting rid of evidence (a deed someone may see); facts the thing's new place. Seen or heard by: anyone with sight.

### put in or stash (a container: the tin, a drawer, the boot, the shed) (stage 1 core)

- Id: put. Stage 1. Status: designed. Source: 1.6.9, GV-01, plant deed.
- Input: pad A at the container with the thing held; keys E; talk: none.
- Takes: a thing; a container. Needs: in reach of the container; room in it.
- Animation family: put-down set (as drop; Unreal band cheap).
- On screen: the thing is stored; survives saves.
- Writes (law 1): deed plant if the container is another's and meant to be found; facts the thing's place. Seen or heard by: anyone with sight.

### carry (a holdall, suitcase, envelope, box; a body over the shoulder) (stage 1 core)

- Id: carry. Stage 1. Status: designed. Source: 1.1.4, CS-16.
- Input: pad automatic once taken; a body by A on a man down; keys as pad; talk: none.
- Takes: a thing of hand or two-hand size; a person down. Needs: the load's size class.
- Animation family: carry set (one-hand load; two-hand box; body carry two-body) (EP carry; body carry KIM; Unreal band medium).
- On screen: slower run with a holdall; a body slows to a walk.
- Writes (law 1): deed none for goods; moving a body is a deed; facts what he carries raises what a witness catches. Seen or heard by: anyone with sight.

### drag a person down

- Id: drag. Stage 2. Status: designed. Source: CS-16, 1.6.7.
- Input: pad A held on a man down, then move; or the pick (LB tapped, then the act); keys E held; or Tab, then its number; talk: none.
- Takes: a person down or out. Needs: a man down, out or dead.
- Animation family: drag set (two-body) (KIM; Unreal band expensive).
- On screen: 0.9 m/s.
- Writes (law 1): deed moving a body; facts the body's place. Seen or heard by: anyone with sight.

### give or hand over money (pay, settle a debt, a fare's change, a bribe) (stage 1 core)

- Id: give. Stage 1. Status: designed. Source: RT-14 offer, G04, B.8.
- Input: pad the offer act in talk; A at a counter or till; keys as pad; talk: offer act 'a tenner' read exactly.
- Takes: a person; money he carries. Needs: carries the sum.
- Animation family: hand-over set (two-body hand to hand) (authored hand-over (cheap if not close; KIM if close); Unreal band cheap).
- On screen: notes and coins shown; Money lines in the Ledger.
- Writes (law 1): deed payment, bribe, gift, amends by purpose (ledger of obligations); facts the obligation row and both purses. Seen or heard by: anyone with sight.

### buy at a counter, sell or fence (stage 1 core)

- Id: buy. Stage 1. Status: designed. Source: law 4, 1.6.3, CS-32.
- Input: pad A at the counter, then pick from the board; haggle by offers; keys E at the counter; talk: ask and offer acts.
- Takes: a person with a price board; a thing. Needs: the shop open; he carries the price.
- Animation family: hand-over set (as give; Unreal band cheap).
- On screen: price from the board; the seller may remember.
- Writes (law 1): deed payment; sale of hot goods; facts the thing changes owner; the seller holds the buyer. Seen or heard by: the seller and anyone in the shop.

### read a letter, a paper, a timetable, the Ledger (stage 1 core)

- Id: read. Stage 1. Status: designed. Source: 6.10, 6.2.
- Input: pad D-pad up opens the Ledger (Frank's reading is in it); A on a paper; keys L the Ledger, Full stop the reading; E on a paper; talk: none.
- Takes: a thing with text; the Ledger. Needs: holds or faces the paper.
- Animation family: read set (paper held) (authored one-body; Unreal band cheap).
- On screen: the text shown; facts go to the Ledger.
- Writes (law 1): deed none; facts held as read (law 1). Seen or heard by: anyone with sight (a man reading is caught as reading).

### look at the paper map

- Id: map. Stage 1. Status: designed. Source: 6.3; CONTROLS-PROPOSAL-2026-12-07 (GTA VI, KCD2); CONTROLS-1 (7 Dec 2026, his yes 18:03).
- Input: pad View (the touchpad or Create on a DualSense); keys M; talk: asking the way is a question in talk (6.9).
- Takes: the paper map. Needs: anywhere; in a live chase or fight it needs a short hold (6.6, stray keys).
- Animation family: read set (map held) (authored one-body; Unreal band cheap).
- On screen: a drawn map of the places he has been or been told of; it stops Frank and pauses nothing (6.3).
- Writes (law 1): deed none; facts none. Seen or heard by: anyone with sight (a man reading a map).

### switch a torch on or off

- Id: torch. Stage 1. Status: designed. Source: 1.6.12.
- Input: pad D-pad left held; or the pick (LB tapped, then the act); keys V; talk: none.
- Takes: a thing: torch. Needs: carries a torch (one of two coat things).
- Animation family: use set (torch held) (authored; Unreal band cheap).
- On screen: a short cone; he counts as lit at 0.7.
- Writes (law 1): deed none; facts a beam behind a window is a precursor. Seen or heard by: anyone with sight of beam.

### change the coat (dark coat on, outfits, a scarf up and hat down) (stage 1 core)

- Id: coat. Stage 1. Status: designed. Source: 1.6.6, 1.6.10, 1.4.4, SM-01.
- Input: pad A held at the peg or wardrobe where the coat hangs, or the pick; a scarf or hat in hand by the D-pad right pick; keys E held at the peg or wardrobe; a scarf or hat by X, then pick; talk: none.
- Takes: a thing: a coat, scarf, hat he holds. Needs: holds the garment; outfit changes where he keeps them.
- Animation family: coat on and off set (CLO layer change (expensive in Unreal; light in stage 1); Unreal band expensive).
- On screen: the look changes; a second coat breaks the coat rung.
- Writes (law 1): deed none; facts his look (G13 rule 4). Seen or heard by: anyone with sight.

### lift from or plant into a pocket or bag (one verb, G13, decision 12)

- Id: lift. Stage 2. Status: designed. Source: 1.6.13, G13 (decision 12).
- Input: pad A held 2 s beside or behind; or the pick (LB tapped, then the act); keys E held; or Tab, then its number; talk: none.
- Takes: a person in a crowd, queue or caff; the one thing worth taking. Needs: beside or behind; felt by fixed limits.
- Animation family: pocket set (two-body) (KIM; Unreal band expensive).
- On screen: his head turns before he feels it.
- Writes (law 1): deed lift or plant; facts the thing's holder. Seen or heard by: the mark if felt; anyone with sight.

### break by hand (a window, windscreen, lamp, sign, bulb) (stage 1 core)

- Id: break. Stage 1. Status: designed. Source: 1.6.14, 1.3.5 light.
- Input: pad X at the thing; keys left mouse at the thing; talk: none.
- Takes: a thing or a surface. Needs: in reach; a thing to strike with or bare.
- Animation family: strike set on objects (fight set reused; Unreal band cheap).
- On screen: loud; damage stays until mended.
- Writes (law 1): deed damage (a message to the owner); facts the thing's ladder state. Seen or heard by: anyone in force reach.

### burn or set fire (with a lighter)

- Id: burn. Stage 2. Status: designed. Source: CS-22, 1.6.14, G18.
- Input: pad A with lighter in hand, prompt 'Set it alight'; keys E; talk: none.
- Takes: a thing, a building. Needs: holds a lighter or matches.
- Animation family: use set (crouch and light) (authored one-body; Unreal band medium).
- On screen: fire spreads by G18.
- Writes (law 1): deed fire; a killing if anyone dies; facts the seat and its traces. Seen or heard by: anyone who sees or smells it.

### mark a surface (chalk or paint)

- Id: mark. Stage 2. Status: designed. Source: 1.6.14 follow-up C5-16.
- Input: pad A with chalk or paint, then pick the words; keys E; talk: none (words picked, never typed).
- Takes: a surface: wall, shutter, door, pavement, car. Needs: holds chalk or paint.
- Animation family: use set (write on wall) (authored; Unreal band cheap).
- On screen: the mark stays until cleaned.
- Writes (law 1): deed a mark on a surface; facts marked step on that thing. Seen or heard by: whoever's look reaches it.

### the thing-acts table (fasten, cut, wipe, let a tyre down, photograph, and every row the kinds table gives) (stage 1 core)

- Id: thingact. Stage 1. Status: designed (rows for S01 to S05 in stage 1, the rest stage 2). Source: 1.6.8 follow-up, FOUNDATION B.1.
- Input: pad A with the tool held; prompt names the act; keys E; talk: none.
- Takes: by the kinds table row: an opening, a surface, a vehicle's part, a person, a container, a loose thing. Needs: holds the kind in hand or under the coat.
- Animation family: use set with prop swap (authored set per action class; Unreal band medium).
- On screen: the act named in his words; 'That won't do it' past the table.
- Writes (law 1): deed by the row (damage, theft, plant, none); facts state written on the ladder. Seen or heard by: by the row's noise and sight.

### throw a thing (a stone to draw a watcher; a thing at a man) (stage 1 core)

- Id: throw. Stage 1. Status: designed. Source: 1.4.8, CS-35, CS-30.
- Input: pad with a thing in hand (never a gun): LT held aims, RT throws; keys G with a thing in hand (never a gun); talk: none.
- Takes: a thing; a place or a person. Needs: holds a throwable thing.
- Animation family: throw set (EP throw; Unreal band cheap).
- On screen: a noise at its reach; a hit by weight.
- Writes (law 1): deed none (a noise); assault if at a man; facts a noise; a hit. Seen or heard by: anyone in reach.

### get rid of (weapon down a drain, bag in the dock, wash blood, a body off the quay, into a boot, or buried in diggable ground)

- Id: dispose. Stage 1. Status: designed (weapon and wash stage 1; bodies stage 2). Source: 1.6.7, CS-16.
- Input: pad A at the drain, quay edge, sink or boot; keys E; talk: none.
- Takes: a thing, a person down. Needs: the place in reach; privacy for washing.
- Animation family: put-down and body sets (as drop and drag; Unreal band medium).
- On screen: the thing gone where it went.
- Writes (law 1): deed getting rid of evidence (seen or not); facts the thing's new place. Seen or heard by: anyone with sight.

### knock at a door (a home, an office, a back door) to bring the occupant to it (stage 1 core)

- Id: knock. Stage 1. Status: candidate (C03), adopted for stage 1: stage 1's lines stand Frank at Julie's, Rita's and Sylvia's doors; the answer is WI-P09's knock follow-up (item 10b), whose rows come into stage 1 with it. Source: premise pass, VERB-CANDIDATES rank 1; WI-P09 follow-up (a knock at the door).
- Input: pad A at a shut door that is not his; keys E at a shut door that is not his; talk: then talk as any talk; calling through the door is talk.
- Takes: an opening: a door with someone behind it. Needs: the door shut; someone home by his routine.
- Animation family: one-body knock (the use set's reach) and a sound (authored one-body; Unreal band cheap).
- On screen: a knock at its reach; the occupant answers through the door first and opens or not by WI-P09's knock follow-up (item 10b: a voice he knows, a role he believes, nerve 0.4; after 23:00 only a known voice).
- Writes (law 1): deed none (an act with the seven slots, seen like any act; repeated at night it is a nuisance read by temper); facts the occupant holds that Frank called; neighbours who see. Seen or heard by: the occupant by sound; anyone facing the door.

### give a thing he carries to a person (a cigarette, a tea set down, a coat, a photograph, the envelope) (stage 1 core)

- Id: give-thing. Stage 1. Status: candidate (C01), adopted for stage 1: S05's carry hands over the envelope and G07 names a cigarette as a kindness. Source: his catch of 1 Dec 07:16; G04, G07, RT-14 offer.
- Input: pad the offer act widened to things: 'Give him [thing]'; A beside a person with a thing in hand; keys E beside a person with a thing in hand; or typed 'have a fag'; talk: offer act with a thing noun; typed 'have a cigarette' reads as offer of that thing.
- Takes: a person; a thing he carries. Needs: the thing is his to give (or he carries it for a job); the person present.
- Animation family: hand-over set (as give money), props swapped (authored hand-over (cheap; KIM only if close); Unreal band cheap).
- On screen: the thing changes hands; the person takes, refuses or pockets it by temper.
- Writes (law 1): deed gift (a kindness on G07's list), or hand-over on a job (the carry), plant if meant to be found on him; facts the thing's holder (B.1); a gift deed. Seen or heard by: anyone with sight.

### show a thing or paper to a person (a warrant card, a photograph, a letter, goods, a weapon as menace)

- Id: show. Stage 2. Status: candidate (C02); a gun is shown by the shoot row's short press of LT instead (GUN-CLOSE-1, 7 Dec 2026). Source: RT-14 claim (papers if he asks), 1.3.6 menace shown.
- Input: pad the act menu in talk only: 'Show him [thing]'; keys as pad; talk: claim act with a thing as proof; typed 'look at this'.
- Takes: a person; a thing he carries. Needs: carries it; the person present and facing.
- Animation family: hand-held show set (one body), props swapped (authored one-body; Unreal band cheap).
- On screen: the person looks and answers by what he reads.
- Writes (law 1): deed claim with evidence (G03 weighs it); a threat if a weapon; facts the person holds what the thing shows (read or saw). Seen or heard by: anyone with sight.


## Fighting

### strike (jab tap, heavy hold; kick; the boot on a man down) (stage 1 core)

- Id: strike. Stage 1. Status: designed. Source: 1.3.1, RT2-11.
- Input: pad X: tap a jab, hold a heavy; RT a heavy without the hold (hands empty); RT with the left stick back kicks (the boot on a man down); the man faced is struck, and the left stick at the press gives the height (back the body, toward his weapon side the arm, else the head); keys left mouse: tap a jab, hold a heavy; middle mouse a heavy without the hold; S with middle mouse kicks; W A S D at the press give the height; talk: none.
- Takes: a person; a thing. Needs: in reach (about 1 m; slides 1 m in the wind-up).
- Animation family: fight set (jab, heavy by angle, kick) (authored fight set; motion warping; Unreal band expensive).
- On screen: hit-stop, close-in, four sound layers.
- Writes (law 1): deed blow (rung 5); manner labels; facts injury by the body rule. Seen or heard by: anyone in sight or sound reach.

### guard and slip (stage 1 core)

- Id: guard. Stage 1. Status: designed. Source: 1.3.2.
- Input: pad RB held; RB and a direction tap slips; keys right mouse held; Space and a direction slips; talk: none.
- Takes: none. Needs: in a fight.
- Animation family: fight set (authored; Unreal band expensive).
- On screen: blocked blows do little.
- Writes (law 1): deed none; facts none. Seen or heard by: as strike.

### counter (a blow within 0.45 s of a good guard or slip)

- Id: counter. Stage 1. Status: designed. Source: CS-02, 1.3.2; KCD2's riposte; CONTROLS-1 (7 Dec 2026, his yes 18:03).
- Input: pad X within 0.45 s of a guard or slip; in that window the counter wins, guarding or not; keys left mouse within 0.45 s of a guard or slip; talk: none.
- Takes: a person. Needs: a guard or slip met a blow in the last 0.45 s.
- Animation family: fight set (authored fight set; motion warping; Unreal band expensive).
- On screen: 0.6 of the wind-up, half again the force, hard to defend.
- Writes (law 1): deed blow (rung 5); facts injury by the body rule. Seen or heard by: as strike.

### pull a blow (a third of the force: a lesson, sparring or a fright)

- Id: pull. Stage 1. Status: designed. Source: CS-02, 1.3.1; CONTROLS-1 (7 Dec 2026, his yes 18:03).
- Input: pad X with RB held, outside the counter window; keys left mouse with right mouse held, outside the counter window; talk: none.
- Takes: a person. Needs: guarding, and not within a counter's 0.45 s.
- Animation family: fight set (authored fight set; motion warping; Unreal band expensive).
- On screen: a third of the force; no knock-out past a count.
- Writes (law 1): deed blow (rung 5), pulled; facts injury by the body rule, at a third. Seen or heard by: as strike.

### grab (collar or arm), then shove, throw down, pin, disarm, choke from behind (stage 1 core)

- Id: grab. Stage 1. Status: designed. Source: CS-08, CS-13, CS-35.
- Input: pad Y; from a grab, Y and a direction (shove, throw down, pin, disarm, choke); keys F; from a grab, F and a direction; talk: a collar grab in calm talk keeps the talk going with him held.
- Takes: a person. Needs: within 1 m; choke only from behind on an unaware or busy man.
- Animation family: two-body grab set (KIM; Unreal band expensive).
- On screen: he is held; a pin opens live talk.
- Writes (law 1): deed shove or grab (rung 4); takedown; facts held state. Seen or heard by: anyone in sight.

### yield (hands up), beg (stage 1 core)

- Id: yield. Stage 1. Status: designed. Source: 1.3.9.
- Input: pad in a fight, the pick (LB), then a right-stick flick on its ring: yield, or beg; keys Tab, then a mouse flick; talk: 'All right, all right' in talk is the same.
- Takes: none. Needs: in a confrontation.
- Animation family: fight set (hands up) (authored; Unreal band cheap).
- On screen: the other side answers by purpose.
- Writes (law 1): deed none (yielding is remembered); facts who yielded. Seen or heard by: everyone present.

### help up a downed man, or leave him (stage 1 core)

- Id: helpup. Stage 1. Status: designed. Source: 1.3.9, CS-08.
- Input: pad A on a man down; keys E; talk: none.
- Takes: a person down. Needs: a man down.
- Animation family: two-body help-up (KIM; Unreal band expensive).
- On screen: he stands.
- Writes (law 1): deed amends or gift (merciful label); facts the merciful act. Seen or heard by: everyone present.

### finish a man down (asked twice)

- Id: finish. Stage 1. Status: designed. Source: CS-14, RT2-11; CONTROLS-1 (7 Dec 2026, his yes 18:03).
- Input: pad with nobody else standing, X or the kick (RT with the left stick back) held 2 s, or the pick; asked twice; keys left mouse, or S with middle mouse, held 2 s; or Tab, then its number; asked twice; talk: none.
- Takes: a man down. Needs: nobody else standing (CS-14).
- Animation family: fight set (the blow on a man down) (authored fight set; Unreal band expensive).
- On screen: the second ask names the cue ('He's not moving. Again?'); fully animated, no cut-away, gore light.
- Writes (law 1): deed blow on a man down (manner label); a killing if it kills; facts injury by the body rule. Seen or heard by: as strike.

### hold a person (one night, no tying shown)

- Id: hold. Stage 2. Status: designed. Source: 1.3.9, 2b.10.
- Input: pad from a grab or a yield: A, then where; keys E; talk: then talk.
- Takes: a person yielded or down. Needs: a place he can be kept.
- Animation family: two-body escort (KIM; Unreal band expensive).
- On screen: he is held.
- Writes (law 1): deed holding a person (a state, 2b.10); facts held state. Seen or heard by: anyone in sight.

### draw and use a carried weapon (cosh, knife, bat, knuckleduster; a thing to hand)

- Id: weapon. Stage 1. Status: designed (things to hand stage 1 light; carried weapons stage 2). Source: 1.3.6.
- Input: pad LT draws (hands empty; which weapon, by the D-pad right pick); X swings, held or RT thrusts (the stick back, low); D-pad right puts it away (offered first); keys Q draws; left mouse swings, held or middle mouse thrusts; Q again, or X then pick, puts it away; talk: shown as a threat in talk.
- Takes: a person; a weapon he carries or one in 1.5 m. Needs: carries it; it is a prop-listed thing.
- Animation family: fight set with prop swap (authored; Unreal band expensive).
- On screen: menace shown by the other man.
- Writes (law 1): deed weapon out (rung 6), weapon used (rung 7); facts as strike, with the weapon's evidence. Seen or heard by: as strike.

### draw, aim and fire a gun

- Id: shoot. Stage 3. Status: designed. Source: 1.3.10, RT-10, CS-46; GUN-CLOSE-1 (7 Dec 2026: the short press shows).
- Input: pad LT draws; LT held aims; let go, the gun stays out held low, shown (a short press shows without aiming); RT fires only while aiming (both at once, RT up to 0.1 s before LT, a snap shot); not aiming, RT reloads (the reload row); X strikes with it as a cosh; D-pad right puts it away; keys Q draws; right mouse held aims; let go, shown; left mouse fires only while aiming, otherwise strikes with it as a cosh; R reloads; Q again puts it away; talk: none.
- Takes: a person; a place. Needs: holds a gun (late, rare: stage 3; the range lab from stage 1, 6.11.6).
- Animation family: aim set from one shoulder (authored; Unreal band expensive).
- On screen: the gun shown, held low; or a shot by place.
- Writes (law 1): deed gun shown (rung 6); weapon used (rung 7); killing; facts the gun's history. Seen or heard by: anyone with sight when shown; a shot by its bands (CS-45).

### reload a gun round by round

- Id: reload. Stage 3. Status: designed. Source: CS-46, G13 rule 5; TLOU2's press, R in GTA V and RDR2; the shoot row's hand-over; CONTROLS-1 (7 Dec 2026, his yes 18:03).
- Input: pad RT pressed, not aiming, with a gun in hand (each press a round; stoppable); keys R; talk: none.
- Takes: a gun; rounds of its kind he carries. Needs: holds a gun and rounds for it (G13 rule 5; stage 3; the range lab from stage 1, 6.11.6).
- Animation family: aim set (reload by round) (authored; Unreal band medium).
- On screen: the cylinder showing spent and live; spent cases fall at his feet; the sawn-off breaks and takes two.
- Writes (law 1): deed none; facts the counts in the gun and the box (G13 rule 5). Seen or heard by: anyone with sight (a gun shown).

### use the street (shove into a wall, rail, bonnet; slam a car door; hold a door)

- Id: street. Stage 2. Status: designed. Source: 1.3.5.
- Input: pad from a grab, Y and a direction toward the surface; keys F and a direction toward the surface; talk: none.
- Takes: a person; a surface. Needs: a surface within reach.
- Animation family: paired moves by height (KIM; Unreal band expensive).
- On screen: force 2.0; out 4 s.
- Writes (law 1): deed blow; facts injury. Seen or heard by: as strike.


## Vehicles

### drive (and stop for a fare by landmark) (stage 1 core)

- Id: drive. Stage 1. Status: designed. Source: 1.2.1 to 1.2.7.
- Input: pad left stick steers, RT drives, LT brakes, B handbrake; keys W A S D, Space handbrake; talk: fares tell the way in talk.
- Takes: a vehicle he may open. Needs: in the driving seat.
- Animation family: driving set (hands on wheel) (authored in-car; Unreal band medium).
- On screen: sound, sway, relative speed.
- Writes (law 1): deed none; a hit-and-run, reckless act by its own rule; facts the car's place; a noted plate. Seen or heard by: anyone in sight.

### look behind from the car (the rear window)

- Id: lookbehind. Stage 1. Status: designed. Source: 1.2.2, 1.2.6; GTA IV, V and VI; CONTROLS-1 (7 Dec 2026, his yes 18:03).
- Input: pad right stick click while driving, a toggle; keys C held; talk: none.
- Takes: none. Needs: in a car.
- Animation family: none (the camera) (none; Unreal band none).
- On screen: the camera turns to the rear window for the car in the mirror.
- Writes (law 1): deed none; facts a car behind him seen (a tail). Seen or heard by: nobody.

### get in or out (driver or passenger; boot and load space to hide) (stage 1 core)

- Id: getin. Stage 1. Status: designed. Source: 1.2.3, 1.2.10, GV-01.
- Input: pad A at the door; Y gets out; keys E at the door; F gets out; talk: 'Get in' to a passenger is an ask.
- Takes: a vehicle; a seat. Needs: a car he may open, or forced.
- Animation family: enter and exit set (Epic sample vehicle set; Unreal band medium).
- On screen: 1.5 to 2.5 s door to seated.
- Writes (law 1): deed none; pulling a driver out is a deed (taking a vehicle); facts who was in which car. Seen or heard by: anyone in sight.

### open or shut the boot; put in or take out (stage 1 core)

- Id: boot. Stage 1. Status: designed. Source: GV-01.
- Input: pad A at the boot; keys E; talk: none.
- Takes: a vehicle's boot; a thing; a body. Needs: he has its key, or it is forced.
- Animation family: use set (boot) (authored; Unreal band cheap).
- On screen: the boot opens.
- Writes (law 1): deed an act with the seven slots, seen like any act; facts what is in it. Seen or heard by: anyone in sight.

### ride as a passenger and skip the ride

- Id: ride. Stage 1. Status: designed. Source: 1.2.8.
- Input: pad A by a car his driver holds; Ledger landmark; keys as pad; talk: say where by landmark.
- Takes: a driver (Kevin, Terry, a crewman); a landmark. Needs: his driver present.
- Animation family: sit-in-car set (as getin; Unreal band cheap).
- On screen: the clock passes its drive time.
- Writes (law 1): deed none; facts where he went. Seen or heard by: anyone in sight.
