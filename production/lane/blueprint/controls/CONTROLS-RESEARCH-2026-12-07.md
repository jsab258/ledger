# LEDGER controls: research

Written 7 Dec 2026 for the advisor's job CONTROLS-1. It holds the questions, the sources, the reference layouts side by side, the conventions they share and where they split, and LEDGER's current layout with its faults. The layout proposed from it is CONTROLS-PROPOSAL-2026-12-07.md.

Method (his rules of 13 Oct): questions first; web search first, and only addresses that came back from these searches were fetched; each page was read whole through the fetch tool's reader (which returns the page's content as an answer to a question, not raw text), never from search snippets; every claim below carries its source number, and every source its link and the date read. Several pages were served from the tool's stored copy; where the tool gave that copy's date it is noted. Mafia is not a reference. No video was downloaded. GTA VI appears for its controls only; nothing of its story is in this file.

PlayStation names come first, Xbox in brackets. Where a source gives one name set only, the other is by position (Cross is A, Circle B, Square X, Triangle Y, L1 LB, R1 RB, L2 LT, R2 RT, L3 and R3 the stick clicks), and the cell says "by position".

## 1. The questions

1. What is each reference game's default pad layout on foot, in a fist fight, with a gun, in a car, and in talk or interaction with people?
2. What is each one's default keyboard and mouse layout, where it has one?
3. Which inputs do nearly all of them agree on?
4. Where do they split, and is any reason published?
5. Which actions are holds, which are taps or toggles, and which ask for repeated presses?
6. What do the Xbox Accessibility Guidelines (XAG 107) and the Game Accessibility Guidelines say about holds, toggles, repeated presses, simultaneous presses, stick clicks and remapping?
7. What remapping, presets and one-hand options do the newest of them ship (GTA VI, The Last of Us Part II)?
8. What is LEDGER's current layout in the verb book, data/verbs.json and blueprint 6.6, and where does the fight-ring scout differ?
9. Which of LEDGER's verbs have no counterpart in any reference?
10. Where does LEDGER's current layout break a convention, leave a verb unbound, or ask for a claw grip?

## 2. Sources

All read 7 Dec 2026. "Official" means the publisher, developer or platform holder; "guide" a reputable guide site or wiki, used only where no official page was found or reached.

| No. | Source | Kind | Date of the page | Used for |
|---|---|---|---|---|
| S1 | StrategyWiki, Grand Theft Auto V/Controls, <https://strategywiki.org/wiki/Grand_Theft_Auto_V/Controls> | guide (wiki) | undated (stored copy) | GTA V pad and keys |
| S2 | GTA BOOM, GTA 5 controls, <https://www.gtaboom.com/gta-5-controls-pc-keyboard-playstation-and-xbox/> | guide | 26 Apr 2015 | GTA V melee |
| S3 | Rockstar Support, How to change vehicle controls in GTA V, <https://support.rockstargames.com/articles/4b6n5wYVseQhdCo2bNpVY5/how-to-change-vehicle-controls-in-grand-theft-auto-v> | official | updated 29 Feb 2024 | no layout given; on-foot and vehicle settings are linked |
| S4 | Rockstar, GTA IV Xbox 360 manual, <https://media.rockstargames.com/rockstargames-newsite/img/manuals/en_uk/GTAIV_360_MANUAL_CRED18_ENG.pdf> | official | 2008 manual (stored copy of 1 Dec 2026) | GTA IV pad; the first 100,000 of 129,803 characters were read, which hold the controls pages |
| S5 | Gamepressure, GTA 4 basics part 1, <https://gamepressure.com/grandtheftautoiv/basics-part-1/za123d> | guide | 11 May 2016 | GTA IV crouch and sprint cross-check |
| S6 | Shacknews, PlayStation 4 controls, Red Dead Redemption 2, <https://shacknews.com/article/108116/playstation-4-controls-red-dead-redemption-2> | guide | 25 Oct 2018 | RDR2 pad |
| S7 | Prima Games, Red Dead Redemption 2 controls, <https://primagames.com/tips/red-dead-redemption-2-controls> | guide | undated | RDR2 pad, both name sets |
| S8 | StrategyWiki, Red Dead Redemption 2/Controls, <https://strategywiki.org/wiki/Red_Dead_Redemption_2/Controls> | guide (wiki) | undated (stored copy) | RDR2 interaction keys and PC keys |
| S9 | Twinfinite, RDR2 how to talk to NPCs and start a fight, <https://twinfinite.net/guides/red-dead-redemption-2-talk-to-npcs-start-fight-how/?amp=1> | guide | undated | RDR2 greet and antagonize buttons |
| S10 | SteamAH, RDR2 default keyboard commands, <https://steamah.com/red-dead-redemption-2-default-keyboard-commands/> | guide (copied from the game's own menu, its author says) | 11 Dec 2019 | RDR2 keys |
| S11 | Prima Games, Kingdom Come Deliverance 2 complete controls, <https://primagames.com/tips/kingdom-come-deliverance-2-complete-controls-pc-controller> | guide | undated | KCD2 pad and keys |
| S12 | Dot Esports, all KCD2 controls, <https://dotesports.com/kingdom-come/news/all-kingdom-come-deliverance-2-controls-pc-and-console-keybinds> | guide | undated (stored copy) | KCD2 cross-check; G throws a stone; the torch on a held D-pad down (R on keys) |
| S13 | Beebom, KCD2 block, parry, dodge and riposte, <https://beebom.com/how-to-block-parry-dodge-riposte-in-kingdom-come-deliverance-2> | guide | 4 Feb 2025 | KCD2 keys for block and dodge |
| S14 | Square Enix, Sleeping Dogs Xbox 360 manual, <https://support.jp.square-enix.com/document/manual/5441/Manual.pdf> | official | 2012 manual | Sleeping Dogs pad; the button pictures did not survive the reader, which matched them from the table labels |
| S15 | Feral Interactive, Sleeping Dogs Definitive Edition manual, <https://www.feralinteractive.com/en/manual/sleepingdogs/latest/steam> | official (the port's publisher) | current | Sleeping Dogs keys; its numbered pad diagram agrees with S14 |
| S16 | SEGA, Yakuza Kiwami online manual (Switch), <https://manual.sega.jp/switch/ryu-kiwami/en/index.html> | official | stored copy of 27 Nov 2026 | Yakuza brawler pad, Switch names converted by position |
| S17 | RGG Studio, Like a Dragon Gaiden battle page, <https://ryu-ga-gotoku.com/gaiden/asia_en/battle/> | official | current | no buttons given; styles only |
| S18 | Prima Games, Like a Dragon: Pirate Yakuza in Hawaii controls, <https://primagames.com/?p=305210> | guide | undated | Yakuza brawler pad and keys |
| S19 | Naughty Dog, The Last of Us Part II accessibility features detailed, <https://naughtydog.com/blog/THE_LAST_OF_US_PART_II_ACCESSIBILITY_FEATURES_DETAILED> | official | 9 Jun 2020 (stored copy of 6 Dec 2026) | TLOU2 defaults, holds and toggles, reasons |
| S20 | PlayStation, accessibility options for The Last of Us Part II, <https://www.playstation.com/en-gb/games/the-last-of-us-part-ii/accessibility/> | official | stored copy of 29 Sep 2026 | TLOU2 option list |
| S21 | Samurai Gamers, The Last of Us 2 game controls, <https://samurai-gamers.com/the-last-of-us-2/game-controls-13/> | guide | 1 Jun 2020, changed 3 Jul 2020 | TLOU2 full pad |
| S22 | Shacknews, GTA 6 PS5 controls, <https://www.shacknews.com/article/151396/gta6-ps5-controls> | guide | 18 Nov 2026 | GTA VI pad |
| S23 | Shacknews, GTA 6 Xbox controls, <https://www.shacknews.com/article/151419/gta-6-xbox-controls> | guide | 18 Nov 2026 (stored copy of 7 Dec 2026) | GTA VI pad, Xbox names, the three schemes |
| S24 | Rockstar Support, Grand Theft Auto VI accessibility features, <https://support.rockstargames.com/articles/5g5CmDTne3WcpK7nsWsMR8/grand-theft-auto-vi-accessibility-features> | official | updated 23 Nov 2026 | GTA VI schemes, holds and taps |
| S25 | Kotaku, Rockstar is finally ditching tap X to sprint in GTA 6, <https://kotaku.com/rockstar-is-finally-ditching-tap-x-to-sprint-in-gta-6-but-not-everyone-is-happy-im-honestly-a-little-disappointed-2000730560> | news | 2 Sep 2026 | the sprint change; source is a preview, no reason from Rockstar |
| S26 | PC Gamer, the first thing I did in GTA 6 was try a mouse and keyboard, <https://www.pcgamer.com/hardware/as-a-pc-gamer-of-course-the-first-thing-i-did-in-gta-6-was-try-a-mouse-and-keyboard/> | news | 19 Nov 2026 | GTA VI has no mouse and keyboard play on Xbox |
| S27 | Microsoft, Xbox Accessibility Guideline 107: Input, <https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/107> | official | footer 13 Nov 2026 (stored copy of 6 Dec 2026) | holds, repeats, simultaneous presses, stick clicks, remapping |
| S28 | Game Accessibility Guidelines, avoid or provide alternatives to requiring buttons to be held down, <https://gameaccessibilityguidelines.com/avoid-provide-alternatives-to-requiring-buttons-to-be-held-down/> | guideline | undated | holds and toggles |
| S29 | Game Accessibility Guidelines, allow controls to be remapped, <https://gameaccessibilityguidelines.com/allow-controls-to-be-remapped-reconfigured> | guideline | undated | remapping and presets |
| S30 | Josh Bycer, How control schemes standardized gameplay, Game Developer, <https://gamedeveloper.com/business/how-control-schemes-standardized-gameplay> | published opinion | 15 Aug 2014 | why conventions form |
| S31 | GTA BOOM, GTA 5 PC keyboard controls guide, <https://www.gtaboom.com/gta-5-pc-keyboard-controls-guide/> | guide | 26 Apr 2015 | GTA V keys: G throws grenades and sticky bombs, O heavy melee, Space dodge (added after the review) |
| S32 | GamesRadar+, Kingdom Come Deliverance 2 torch, <https://gamesradar.com/games/action-rpg/kingdom-come-deliverance-2-torch> | guide | updated 11 Mar 2025 | KCD2's torch: hold D-pad down (added after the review) |

LEDGER's own files read: production/lane/blueprint/VERB-BOOK.md (the whole file), data/verbs.json (every row's pad and keys), BLUEPRINT-06-interface.md 6.1.5, 6.2, 6.4, 6.6, 6.7 and 6.11, combat/COMBAT-SYSTEM.md CS-02, CS-03, CS-29, CS-36, CS-37 and CS-46, design-proof/DEFINITIONS-2026-11-21.md AX-05, data/ui-text.json's key table, RULINGS.md, and production/lane/scouts/fight-ring/fight-ring.html with its NOTE.md.

## 3. The reference pad layouts

### 3.1 On foot

| Game | Run | Crouch | Jump or climb | Use, interact | Get in a car | Map | Phone or book |
|---|---|---|---|---|---|---|---|
| GTA V (S1) | tap Cross (A) | L3 | Square (X) | D-pad right | Triangle (Y) | not listed (the touchpad switches camera) | D-pad up |
| GTA IV (S4) | tap A sprints, hold A runs (Cross, by position) | L3 | X (Square) | LB (L1) pick up and context | Y (Triangle) | none listed | D-pad up |
| RDR2 (S6, S7) | Cross (A), hold run, tap sprint | L3 | Square (X) | Triangle (Y) | Triangle mounts | Options held (S7) | D-pad left log, held journal |
| KCD2 (S11, S12, S32) | L3 | R3, toggle | Circle (B) | Cross (A), also talk and pick up | not applicable | D-pad up | D-pad down inventory; held, the torch (S12, S32) |
| Sleeping Dogs (S14, S15) | hold A (Cross) | none listed | tap A vaults | Y (Triangle), also social and enter car | Y (Triangle) | Back (Create) | D-pad up (S14, inferred by its reader) |
| Yakuza Kiwami (S16) | Cross and stick, by position | none | none | Circle, by position (Switch A) | not applicable | Switch minus (Create) | pause menu |
| TLOU2 (S19 to S21) | L1 held | Circle, held for prone | Cross | Triangle | not applicable | none | D-pad weapon and item cross |
| GTA VI (S22, S23) | L3 (LS) | Circle (B), held rests | Cross (A) | Triangle (Y); L2 (LT) held also interacts | Triangle (Y) | touchpad (View) | D-pad up phone |

### 3.2 Fist fight

| Game | Strike | Heavy | Grab | Guard or block | Dodge or evade | Counter | Target |
|---|---|---|---|---|---|---|---|
| GTA V (S1, S2) | Circle (B) light | R2 (RT) | none listed | none listed | Square (X) | none listed | L2 (LT) lock-on |
| GTA IV (S4) | B (Circle) punch and counter; Y (Triangle) other punch | none | none | A (Cross) block and dodge | A (Cross) | B or Y, timed | LT (L2) lock-on |
| RDR2 (S7, S8) | Circle (B) | none | Triangle (Y) | Square (X) | L2 and Square dives | none listed | L2 (LT) lock-on |
| KCD2 (S11, S12) | R2 (RT) | none listed | none listed | L2 (LT) held | unverified on pad (Space on keys, S13) | riposte after a perfect block | R3 lock-on (S12); R1 frees it; right stick picks the attack direction |
| Sleeping Dogs (S14, S15) | Square (X) tap | Square (X) held | Circle (B) | none | none | Triangle (Y), timed | L2 (LT) held to focus |
| Yakuza (S16, S18) | Square (X) | Triangle (Y) | Circle (B) | L1 (LB) held | Cross (A) | style actions | R1 (RB) takes a stance |
| TLOU2 (S21) | Square | none (combos tap or hold, S19) | Triangle grab | none | L1 | none | none (camera) |
| GTA VI (S22, S23) | Square (X) punch and kick | none | R2 (RT) | Cross (A) block and dodge | Cross (A) | none listed | L2 (LT) held, lock-on and strafe |

### 3.3 With a gun

| Game | Draw or holster | Aim | Fire | Reload | Cover | Throw |
|---|---|---|---|---|---|---|
| GTA V (S1) | L1 (LB) weapon wheel | L2 (LT) | R2 (RT) | Circle (B) | R1 (RB) | L2 and D-pad left |
| GTA IV (S4) | D-pad left and right | LT (L2), half press free aim | RT (R2) | B (Circle) | RB (R1) | RT |
| RDR2 (S6, S7) | L1 (LB) tap; held wheel | L2 (LT) held | R2 (RT); also draws | Circle (B) | R1 (RB) | wheel |
| Sleeping Dogs (S14) | D-pad down tap; held drops | LT (L2) held | RT (R2) | RB (R1) | LB (L1) | RT |
| TLOU2 (S19 to S21) | D-pad | L2 held (toggle in settings) | R2 | R2 while not aiming | contextual | R2 held, quick throw |
| GTA VI (S22, S23) | L1 (LB); held loadout | L2 (LT) held | R2 (RT) | not listed | R1 (RB); held while aiming, quick throw | R1 held |

KCD2 and the Yakuza games have no guns (KCD2's bow: L2 draws, R2 releases, S11).

### 3.4 In a car

| Game | Drive | Brake, reverse | Handbrake | Horn | Get out | Look behind |
|---|---|---|---|---|---|---|
| GTA V (S1) | R2 (RT) | L2 (LT) | R1 (RB) | L3 | Triangle (Y) | R3 |
| GTA IV (S4) | RT (R2) | LT (L2) | RB or A (R1 or Cross) | L3 | Y (Triangle) | R3 |
| Sleeping Dogs (S14) | RT (R2) | LT (L2) | B (Circle) | R3 | Y (Triangle) | not listed on pad (V on keys) |
| GTA VI (S22, S23) | R2 (RT) | L2 (LT) | Cross (A) | L3 | Triangle (Y) | R3 held |

RDR2 drives wagons and horses (Cross speeds up, R1 slows, S7, S8); TLOU2's boat steers and speeds on the left stick and reverses on L2, with an alternate R2 throttle (S20).

### 3.5 Talk and interaction with people

| Game | How a person is addressed | Picking and saying | Back or leave |
|---|---|---|---|
| RDR2 (S7 to S9) | hold L2 (LT) on a person | Square (X) greet, the kind act; Circle (B) antagonize, the hostile act; Triangle (Y) rob | let go of L2 |
| KCD2 (S11, S12) | Cross (A) talks | stick and Cross (A) | Circle (B) skips a line and backs out |
| Sleeping Dogs (S14, S15) | Y (Triangle) social; E or right mouse on keys | as prompted | none listed |
| Yakuza Kiwami (S16) | Circle, by position, talks and examines | Circle; holding R speeds the talk | Cross, by position, cancels in menus |
| TLOU2 (S21) | Triangle | as prompted | none |
| GTA VI (S22, S23) | Triangle (Y), or L2 (LT) held | not described | not described |
| GTA V, GTA IV | no talk choices | phone on D-pad up: Cross (A) answers, Circle (B) hangs up (S1, S4) | Circle (B) |

## 4. The reference keyboard and mouse layouts

| Game | Move, run, crouch | Use | Strike, heavy | Block, dodge | Grab | Aim, fire, reload | Car |
|---|---|---|---|---|---|---|---|
| GTA V (S1, S2) | WASD, Left Shift sprint, Left Ctrl stealth, Space jump | E interact, F enter car | R light; O heavy (S2, S31) | Space dodge | none | right mouse, left mouse, R; Q cover; Tab wheel | W, S, A D, Space handbrake, E horn; C looks behind on foot |
| RDR2 (S8, S10) | WASD, Left Shift, Left Ctrl stealth, Space jump | E interact and mount | F melee attack (left mouse attack) | R block | E grapple and rob | right mouse, left mouse, R; Q cover; Tab wheel | Left Shift faster, Left Ctrl brake |
| KCD2 (S11 to S13) | WASD, Left Shift sprint, Caps Lock walk toggle, C crouch toggle | E use and talk | left mouse | right mouse block, Space dodge | none listed | bow on left mouse | not applicable |
| Sleeping Dogs (S15) | WASD, Shift sprint, Space free-run | E use, talk, counter, enter car; right mouse talks | left mouse tap, left mouse held | right mouse counters | F | right mouse, left mouse, R; Ctrl cover | W, S, A D, Space handbrake, H horn, V look back, E out |
| Pirate Yakuza (S18) | WASD, Shift run, Space jump | not listed | left mouse light, right mouse heavy | Shift guard | E | not applicable | not applicable |

Throwing on keys: G in KCD2, a stone (S12), and in GTA V, grenades and sticky bombs (S31). Menus on keys: KCD2 I inventory, M map, J journal, Esc pause (S11, S12); Sleeping Dogs Tab map, Up arrow phone (S15). GTA IV's PC manual and the TLOU2 PC keys could not be reached (section 7). GTA VI has no PC version and no mouse and keyboard play on Xbox (S26).

## 5. The conventions

### 5.1 What nearly all agree on

- Left stick moves, right stick turns the camera (every source).
- With a gun: L2 (LT) held aims and R2 (RT) fires, in all six games that have guns (GTA IV, GTA V, RDR2, Sleeping Dogs, TLOU2, GTA VI); KCD2's bow keeps the same pair. On keys: right mouse aims, left mouse fires, R reloads (GTA V, RDR2, Sleeping Dogs).
- Releasing the aim does not put the gun away: holstering is its own input (L1 in RDR2 and GTA VI, D-pad down in Sleeping Dogs, the wheel in GTA V).
- In a car: R2 (RT) drives, L2 (LT) brakes and reverses, L3 sounds the horn (GTA IV, V and VI; Sleeping Dogs puts the horn on R3), R3 looks behind (GTA IV, V and VI), Triangle (Y) gets out (GTA IV, V, VI and Sleeping Dogs).
- Fist fights live on the face buttons, with the main blow on one face button: Square (X) in Sleeping Dogs, the Yakuza games, TLOU2 and GTA VI; Circle (B) in GTA IV, GTA V and RDR2. KCD2 is the exception, attacking on R2 with the direction on the right stick.
- The D-pad holds quick things: the phone on D-pad up in all three GTAs, items or weapons on D-pad left and right in KCD2, TLOU2 and RDR2.
- Pause on Options (Menu) everywhere; the map on the touchpad (View) in GTA VI, on Back (Create) in Sleeping Dogs.
- In menus and phones, Cross (A) confirms and Circle (B) goes back in the Western releases (KCD2's Circle backs out, S12; the GTA phone answers on Cross and hangs up on Circle, S1, S4); the Japanese convention swaps them (S16, by position); L1 and R1 change tabs (S16).
- On keys: WASD, Shift to run or sprint, Space to jump or dodge, left mouse to strike or fire (all five keyboard games); E to use (GTA V, RDR2, KCD2, Sleeping Dogs); right mouse to aim, block or counter (four of the five; Pirate Yakuza puts its heavy blow there).

### 5.2 Where they split

| Action | The split |
|---|---|
| Run | tapped Cross in GTA IV, GTA V, RDR2 and GTA VI's Classic scheme; held Cross in Sleeping Dogs; L3 in GTA VI's default and KCD2; L1 held in TLOU2; R2 in Pirate Yakuza |
| Use | Triangle in GTA VI, RDR2, TLOU2 and Sleeping Dogs; Cross in KCD2; Circle (by position) in Yakuza; D-pad right in GTA V; L1 in GTA IV |
| Crouch | Circle in GTA VI and TLOU2; L3 in GTA IV, GTA V and RDR2; R3 in KCD2 |
| Guard | L1 held in Yakuza; L2 held in KCD2; Square in RDR2; Cross in GTA IV and GTA VI (block and dodge together); none in Sleeping Dogs, which counters on Triangle |
| Grab | Circle in Sleeping Dogs and Yakuza; Triangle in RDR2 and TLOU2; R2 in GTA VI |
| Heavy blow | Square held in Sleeping Dogs; Triangle in Yakuza; R2 in GTA V |
| Handbrake | R1 in GTA V; Cross in GTA VI; R1 or Cross in GTA IV; Circle in Sleeping Dogs |
| Reload | Circle in GTA IV, GTA V and RDR2; R1 in Sleeping Dogs; R2 while not aiming in TLOU2 |
| Target | every reference has a lock-on or focus (L2 in GTA IV, GTA V, RDR2, Sleeping Dogs and GTA VI; R1 in Yakuza; R3 in KCD2) except TLOU2, which aims by camera |
| Talk | RDR2 holds L2 on a person and puts the kind act on Square, the hostile act on Circle; KCD2 talks on Cross and picks from a list; the rest use their use button |

### 5.3 Why, where a reason is published

- Familiarity: "Familiar control schemes help the learning period of the game by making it easier to grasp the controls"; players bring the last game's habits, so the most used actions go on the triggers, sticks and the easiest face button, and the two main actions are split between the hands (S30). This is a published opinion, not a measured result.
- Holds: holding needs more motor ability than pressing, worst on the stick clicks; offer a toggle for run, crouch and aim, automate where it fits, keep a hold only where it is the point (an automatic weapon) (S28, intermediate level). Naughty Dog: "holding or rapidly tapping buttons can be challenging for some players", so each hold in TLOU2 can be a toggle and each rapid press a hold (S19).
- Repeated presses, long holds and two buttons at once: avoid them, or offer a less demanding alternative (S27 items 6 to 9).
- Stick clicks and the D-pad: do not require two sticks, or a stick and the D-pad together; stick clicks must be remappable (S27 item 14).
- Remapping: every control, per device, with prompts updating after a remap, and presets plus a custom layout; console-level remapping is a safety net, not a substitute (S27 items 3 and 4; S29, basic level).
- What the newest games ship: TLOU2 has Default, Right Hand Only, Left Hand Only and three custom schemes, full remapping, and hold or toggle for aim, listen, sprint and crafting (S19, S20). GTA VI has Default, Classic and Left-Handed schemes, holds turned to taps for aiming, a multiplier that shortens holds, and multiple taps turned to a hold (S24); S24 does not mention full remapping.
- GTA VI dropped tapping Cross to run for L3 (S22, S23); the change was reported from a preview, with no reason given by Rockstar (S25). The direction (away from mashing) matches S19 and S27; that this was Rockstar's reason is unverified.

## 6. LEDGER's current layout

### 6.1 The verb book (the one home of every binding)

From "The pad, first values" and data/verbs.json; PlayStation names by 6.6's position rule.

| Act | Pad (Xbox / PlayStation) | Keys |
|---|---|---|
| Move; light touch walks slowly; run | left stick; LS click / L3 runs | WASD; Z slow; Shift run |
| Camera; re-centre | right stick; RS click / R3 | mouse |
| Use (doors, things, people, thing-acts, get in, vault) | A / Cross; held: force, search, lift, drag | E; E held |
| Strike: tap jab, hold heavy, stick down kick | X / Square | left mouse |
| Grab, then a direction | Y / Triangle | F |
| Guard; with a direction, slip | RB / R1 held | right mouse held |
| Crouch; in a fight held backs off, held longer yields | B / Circle | C; the back-off key is not named |
| Manners | LB / L1, right stick picks | M, then mouse or keys |
| Orders | LB / L1 held, D-pad | digit keys |
| Draw a weapon or gun; with a gun held aims; let go shows | LT / L2 | semicolon |
| Fire (only while aiming; both at once a snap shot); else throw a thing in hand | RT / R2 | left mouse while semicolon is held; right mouse throws |
| Ledger; sit, smoke, wait; torch; drop | D-pad up, down, left, right | Full stop reads; B; I; G |
| Map; pause | View / Create; Menu / Options | Comma; Esc |
| Car | RT drive, LT brake, B handbrake, LS click horn; A at the door gets in and out | W A S D, Space handbrake, H horn, E |
| Talk | lines and act menu shown at once | Tab |

6.6 also names fixed keys N for the watch and O for a stone, which have no pad button in the verb book.

### 6.2 Faults and gaps found in it

1. The gun on keys cannot be used as written: semicolon must be held to aim while the mouse aims and left mouse fires, so the right hand would hold the mouse and the semicolon at once. Every keyboard reference read that has guns (GTA V, RDR2, Sleeping Dogs) aims on right mouse (section 4).
2. On keys, right mouse both guards and throws a thing in hand, so a player guarding with a bottle in hand throws it.
3. On keys, frequent acts sit far from WASD while the right hand is on the mouse: M manners, N watch, O stone, I torch, semicolon draw. References keep play keys near WASD and use far keys only for menus (KCD2's I, M, J).
4. Reloading has no input on either device, though CS-46 designs it round by round.
5. The watch (6.1.5, the only way to read the hour outside the town's clocks) has no pad button.
6. The back-off key and the Ledger key are not named on keys (ui-text.json has L for the Ledger).
7. Speaking mid-fight (CS-10: threaten, demand, offer, name himself, call his men) has no input on either device.
8. LT draws "a carried weapon or a gun" with no way to choose which when he carries both.
9. "With the stick down a kick": which stick is not said. CS-02 says the height is chosen "by the stick or mouse held up, down"; if it is the right stick, the right thumb must leave the face buttons to strike, a claw grip.
10. With no lock-on (his rulings, CS-03), the verb book does not say whether the left stick or the camera picks the man struck; on a pad only the left stick leaves the right thumb free.
11. Getting out of the car is on A only; every GTA uses Triangle (Y), and talk with a fare while driving needs A to pick lines.
12. The run click does not say whether it is a hold or a toggle; holding a stick click is the hardest hold (S28).
13. With holds as taps (AX-05), the heavy blow has no input, since its tap is the jab.
14. The look-behind in the car has no input (ui-text.json had LB held; the verb book has none).

### 6.3 The fight-ring scout

From fight-ring.html's pollPad and keydown handlers and its menu text. The scout notes it was never tried with a real pad.

| Act | Scout pad (Xbox / PlayStation) | Scout keys | Verb book |
|---|---|---|---|
| Jab, hold for heavy | X / Square or RT / R2 | J or left mouse | X / Square |
| Heavy on its own | Y / Triangle | K | none |
| Grab; with guard held, shove | B / Circle | F; G shove; middle mouse | Y / Triangle |
| Guard | LB, RB or LT (any) | L, Shift or right mouse | RB / R1 |
| Slip | guard and a stick flick | Q or E; A or D while guarding | RB and a direction |
| Back off | A / Cross | Space | B / Circle held |
| Restart; drills | Menu; View | R; Esc or M | none |

So the scout differs from the verb book on grab, back off and guard, adds a separate heavy button, and uses RT for the jab where the verb book keeps RT for throwing and firing.

### 6.4 data/ui-text.json's key table

Older than the verb book and different in many rows (for example the fight on X, Y, B held and A, the map on R3, the Ledger on View). 6.6 says the verb book wins wherever they differ; the table is noted here only so nobody reads it as current.

## 7. What could not be reached or confirmed

- Not reached: GTA IV's PC manual (https://rockstargames.com:443/img/manuals/en_us/GTAIV_PC_Manual_M01.pdf, site error); StrategyWiki's GTA IV, TLOU2 and Yakuza 0 control pages (site errors); games.gg's GTA VI Classic scheme page (site error); gtabase's GTA VI controls page (site error). So GTA IV's keyboard layout and the Classic and Left-Handed GTA VI layouts are not in this file.
- No official control page found: GTA V, RDR2, KCD2, GTA VI (Rockstar's support article lists schemes and assists, not buttons), Pirate Yakuza, and TLOU2's PC keys. Their rows come from guides and are unverified against the publisher.
- Unverified: Sleeping Dogs' button names (S14's pictures were matched by the reader from labels; S15's numbered diagram agrees); the Yakuza layout in PlayStation names (converted by position from a Switch manual; Western PlayStation releases may swap Cross and Circle in menus); KCD2's dodge on a pad; the D-pad up phone in Sleeping Dogs; S22 lists GTA VI's pause as "Select", which a PS5 pad does not have (S23 gives Menu on Xbox).
- Unverified in LEDGER: whether Chrome reports a DualSense's touchpad press as a button (6.6 shortfall 8 already holds this until his pad is plugged in).
- Not found: any published reason for the trigger convention beyond S30's opinion, and any reason from Rockstar for GTA VI's run change.
