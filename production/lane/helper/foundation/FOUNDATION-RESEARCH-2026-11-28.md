# LEDGER foundation research: how shipped games build the shared data

Helper job 11. Written 29 November 2026 (file name keeps the job's date, 28 Nov). Self-graded: every part ends with a re-check of 15 of its own findings drawn at random, and the whole file will be checked by a fresh session. Nothing here is decided; it is the research a later design pass works from.

## How this was done, and what it can and cannot be trusted for

- Questions first. The list below was written before any search.
- Sources were opened one by one through a web fetch tool. That tool reads the whole page but hands back an extract written by a small model, not the raw page. So "read" in this file means "the whole page was fetched and its extract read", which is weaker than reading it in a browser. Where a figure came only from a search result's snippet and the page itself could not be opened, it is marked unverified.
- Every claim carries its link and the date read. All links were read on 29 Nov 2026 unless marked otherwise.
- Many wikis (UESP's main site, the KCD fandom wiki, Nexus mod pages, the Nexus modding wiki) refused the fetch tool; mirrors were used where they existed and are named. What could not be reached is listed at the end of each part.
- The shell here cannot reach most websites (a proxy allowlist), so nothing was measured by downloading game files. Measuring is left as named tests.
- LEDGER terms used: the eight laws (1 knowing, 2 things, 3 people, 4 exchange, 5 time, 6 recovery, 7 story reads the world, 8 the player acts only through what he can do and say); "depth follows play"; the general rules G01 to G32 (BLUEPRINT-12); the town parts already written (BLUEPRINT-02: 2.1.1 schedules, 2.1.3 off-screen life, 2.2.1 seven slots, 2.2.3 sight, 2.2.4 sound, 2.3.1 memory store, 2.4.1 gossip, 2.4.2 cooling, GV-02 shedding slots, RT2-10 crowd extras kept, 2.14 tempers); the things draft v2 (T1 to T9) and the Ledger draft v2 (L1 to L7).

## Questions written before any search

Part 1, objects (G13)
- Q1.1 Where does each game store an owner: on the object, on the place, on a container, or in a separate table?
- Q1.2 How is "stolen" stored: a flag, an owner id kept after it moves, or a fact in the owner's memory?
- Q1.3 Does the stolen mark ever clear, and by what (time, a fence, a craftsman, the owner's death)?
- Q1.4 Does any game keep an object's history (who made it, who held it, what happened to it)? How many fields, and for which objects?
- Q1.5 How are carried, worn, stored at home, stored at work and in a vehicle told apart?
- Q1.6 What do players praise and what do they call a chore?

Part 2, ties (G08)
- Q2.1 What kinds of tie exist and are they typed records or numbers?
- Q2.2 How is opinion stored: one number, or a sum of causes each with a size and a decay?
- Q2.3 How do ties change: by events, by time, by meeting?
- Q2.4 What are the caps (how many friends, rivals) and why?
- Q2.5 What do players praise and what breaks?

Part 3, reputation (G26)
- Q3.1 Is reputation one global number, per place or faction, or per person?
- Q3.2 How does a deed become known: seen, reported, spread?
- Q3.3 How does it fade, and is there a floor?
- Q3.4 What can the player do about it (bribe, kill a witness, disguise, time)?
- Q3.5 What do players praise and what do they call unfair?

Part 4, sight and sound (G12)
- Q4.1 How is sight computed: cone, distance bands, light level, motion, posture?
- Q4.2 Is light sampled at the player, at the watcher, or both?
- Q4.3 How does sound travel: straight-line radius, through rooms and doors, by surface?
- Q4.4 What are the stages of awareness and their timings?
- Q4.5 How do crowds hide or expose?
- Q4.6 What did a 1990 British residential and main road actually have: lamp type, wattage, mounting height, spacing, average and minimum lux, and which standard set it?

Part 5, deeds (one record)
- Q5.1 What fields does an event record hold?
- Q5.2 Who reads it: the story, opinion, police, the player's journal?
- Q5.3 Is knowledge of an event stored on the event, on each knower, or both?
- Q5.4 How do events spread and how is the log kept small?

Part 6, levels of detail
- Q6.1 How many full-detail people against crowd, and what does each level keep?
- Q6.2 When is a crowd member promoted to a full person, and demoted?
- Q6.3 What runs off-screen and at what rate?
- Q6.4 What does a person or a deed cost in memory and time, where public?

## Part 1. Objects with owners and facts (G13)

What G13 asks: objects carry their owner and the facts of how they moved; owners know their things anywhere; anyone may find what is left in sight; evidence keeps a chain; lifting and planting is one verb; forgeries only through a person; each trace kind has a life that weather and time shorten. What LEDGER already has: carrying (1.6.9: two things under the coat, one in the hand or a holdall, one box in the cab boot, ruled), the office drawer, the yard shed and the tin; places that state how much they hold (things draft T1), putting down and hiding (T2), destroyed as the top damage step (T3), books as objects and records (T7), what change stops an owner knowing his thing (T8). Missing: one record shape for a thing that every system writes onto.

### 1.1 The Bethesda games (Oblivion, Skyrim): owner on the thing, falling back to the place

How it works, end to end:
- F1.01. Every placed thing has two ids: a shared base id for its kind and its own reference id. Oblivion and Skyrim attach "stolen" to the reference, so only the sword actually taken is marked; Morrowind had one shared editor id per kind, so stealing one Imperial broadsword marked every broadsword, including ones bought honestly, and guards confiscated them. Source: UESP blog, "Editor ID vs. Base/Ref ID (i.e. Why Thieving in Morrowind Sucks)", <https://blog.uesp.net/?p=1988> (read 29 Nov 2026).
- F1.02. Ownership is checked first on the thing's own reference; if none is set, the game falls back to the owner of the cell (room or building) it sits in, so a thing with no owner of its own still counts as owned in someone's house. The check lives in the executable, not in script. Source: Nexus Mods forum thread "Detecting item ownership (steal/trespass code)", <https://forums.nexusmods.com/topic/6191404-detecting-item-ownership-stealtrespass-code> (read 29 Nov 2026, re-read the same day; a modders' forum, not official; the thread names the GECK, the Fallout 3 and New Vegas editor, so it describes that engine; that Skyrim falls back the same way is inferred from the Creation Kit's faction page, F1.03, which lets a faction own interior cells, and from a search extract of the GetFactionOwner page that speaks of an "inherited owner"; unverified for Skyrim).
- F1.03. An owner can be one person or a faction. A faction must carry the "Can be Owner" flag to own interior cells or containers. A faction flagged "Track Crime" has its members "remember crimes against it". Arrested players' stolen things go to a set "Stolen Goods Container". Source: Creation Kit wiki, "Faction", <https://ck.uesp.net/wiki/Faction> (read 29 Nov 2026). The script call GetFactionOwner returns only an owner set directly on the thing, not one inherited from the cell: <https://ck.uesp.net/wiki/GetFactionOwner_-_ObjectReference> (seen in a search extract only; unverified).
- F1.04. In Skyrim a stolen thing is marked permanently in red in the inventory "even if you weren't detected"; the mark survives arrest and reclaiming from the evidence chest; smithing or enchanting a stolen weapon does not clear it; selling to a fence and buying it back clears it for some things but not all; gold can be marked stolen. Ordinary merchants refuse stolen things; fences (Thieves Guild) and a speech perk allow selling. Source: UESP, "Skyrim:Crime", mirror <https://app.uesp.net/wiki/Skyrim:Crime> (read 29 Nov 2026; the main en.uesp.net page refused the fetch tool).
- F1.05. Crime is per hold (nine holds, each its own bounty); most living creatures, animals included, count as witnesses; killing every witness before they report clears the bounty; covering an NPC's head stops them reporting; stealing costs half the thing's value in bounty (rounded down), pickpocketing 25, murder 1,000. Same source as F1.04.
- F1.06. A dead owner does not hand his things on: a modder's ownership-changing spell exists because "when you kill the cell owner ... items still count as stolen". Source: Nexus Mods, Skyrim SE mod 62266 description, <https://www.nexusmods.com/skyrimspecialedition/mods/62266> (seen in a search extract only; unverified).

Numbers: bounty table as F1.05; no public count of owned references.

What players praise and what they call broken:
- Praise is mostly for the clean split of F1.01 over Morrowind's shared mark (UESP blog above).
- Complaints: the mark is a flag the thing carries forever, not a fact anyone holds, so a stolen leek is as "hot" as a jewelled sword; a modder in 2012 asked "who's gonna recognize a stolen Leek" (Nexus forum topic 692296, seen in a search extract only; unverified). Witness rules count chickens (F1.05), which players mock. A dead owner's things stay stolen (F1.06).

### 1.2 Kingdom Come: Deliverance 1 and 2: owner kept on the thing, suspicion fades by price, fame and distance

How it works, end to end:
- F1.07. A stolen thing keeps a link to its owner, and how suspicious it looks is computed from tuned constants in the game's own table (Libs/Tables/rpg/rpg_param.xml, defaults in the binary). Published defaults for patch 1.4 of KCD1: ItemOwnerFadeConspicuousnessToHours 10, ItemOwnerFadePriceToHours 1, ItemOwnerIsShopkeeperToSuspiciency 8, ItemOwnerNeverFadesToSuspiciency 10, ItemOwnerRelationshipToSuspiciencyMin 0.1. Source: Nexus Mods wiki, "RPG params in KCD", <https://wiki.nexusmods.com/index.php/RPG_params_in_KCD> (the page refused the fetch tool; the five values were read from a search extract of that page; unverified).
- F1.08. Further keys exist for distance from the owner's faction: ItemOwnerFactionDistanceCoef1, ItemOwnerFactionDistanceCoef2, ItemOwnerFactionDistanceToSuspiciencyMax and ...Min. Setting all four to 0 and the four fade keys near 0 makes stolen things carry no mark; one modder says he does not know how the game turns the values into hours. Source: Nexus Mods, KCD mod 1454 "Stolen Tag Instant Fade", posts tab, <https://www.nexusmods.com/kingdomcomedeliverance/mods/1454/?tab=posts> (read 29 Nov 2026).
- F1.09. KCD2 keeps the same family and adds ItemOwnerSpatialFadeThreshold; a KCD2 mod that makes the stolen tag fade at once does it by changing ItemOwnerFadePriceToHours alone. Sources: Nexus Mods KCD2 mod 3001 "No stolen tag (PTF)" (page refused the fetch tool; seen in a search extract; unverified); kingdomcome2mods.com modding hub key list (refused; search extract; unverified). A Chinese modding forum gives the KCD2 value of ItemOwnerFadePriceToHours as 0.015 (bbs.3dmgame.com thread 6568353; search extract only; unverified).
- F1.10. Players and guides agree that the KCD2 mark fades with time and that dearer things take longer; one perk makes stolen weapons, armour and clothing lose the mark 20% faster, another shows whether a thing counts as stolen "at your current location". Sources: MeinMMO thief guide, <https://mein-mmo.de/en/kingdom-come-deliverance-2-picking-locks-sneaking-pickpocketing-a-big-guide-for-thieves,1223739/> (search extract only; unverified); Deltia's Gaming guide (search extract only; unverified). Both fit F1.07 to F1.09: the fade is a function of price, fame of the thing and place.
- F1.11. The owner's people recognise the thing on Henry: in KCD2 a carpenter's widow recognised her dead husband's gear on the player and had him arrested; a player was accused of stealing an instrument because he had asked its owner for it earlier; a horse thief was arrested three days later because a stable girl glimpsed him. Source: TheGamer, Joshua Robertson, 9 Feb 2025, <https://www.thegamer.com/kingdom-come-deliverance-2-npcs-keep-ratting-out-players-for-theft/> (read 29 Nov 2026). The relationship constant in F1.07 is the likely lever (inference, not confirmed).
- F1.12. KCD1: stolen things can be fenced (millers), or sold to a miller and bought back to wash the mark at a cost; guards confiscate stolen things on arrest or a gate search into a set chest. Source: KCD wiki, "Stolen goods", <https://kingdomcomedeliverance.wiki.gg/wiki/Stolen_goods> (read 29 Nov 2026).

What players praise and what they call broken:
- Praise: owners and their kin knowing their things is called clever and memorable (F1.11).
- Complaints: theft found with no witness feels like "the game magically knows" (Steam discussion "Criminality system for stealing is bad", app 1771300, thread 601896014188674927; the thread page itself would not load through the fetch tool; its title and two replies seen in a search extract; unverified). The fade is a hidden timer players cannot read; KCD2 sells a perk just to see the mark by place (F1.10).

### 1.3 Dwarf Fortress: a full history only for the things that matter

How it works, end to end:
- F1.13. An ordinary item records a value, an item type, a material and a volume (weight follows), some a quality, and a location: on the ground, in a creature's inventory, in a container, in a workshop, cabinet or chest, or built into something. The page names no history for ordinary items. Source: Dwarf Fortress wiki, "Item", <https://dwarffortresswiki.org/index.php/Item> (read 29 Nov 2026).
- F1.14. An item becomes "named" and gains a history only for a cause: a legendary artefact, a named kill, a symbol of office, or written content. Source: same page.
- F1.15. An artefact records its maker (each dwarf makes at most one in a life), its name, form and holders, and events: made, claimed, stolen, lost in the wilds, destroyed. It can be kept, given to the maker's civilisation, claimed as a family heirloom or as a personal treasure; heirlooms pass to descendants by importance or at random; a dispossessed claimant sends questers or agents, which can lead to war. Legends mode shows its history and where it was kept. Source: Dwarf Fortress wiki, "Artifact", <https://dwarffortresswiki.org/index.php/Artifact> (read 29 Nov 2026; the page covers v50 and tags one claim [Verify]).
- F1.16. Known faults: artefacts "lost in the wilds" cannot be got back and squads sent for them never return (a bug); artefacts vanish from the list when a fortress is abandoned. Same source.

### 1.4 Red Dead Redemption 2: ownership by kind of thing, sold through a fence per kind

- F1.17. Horses and wagons belong to someone; a stolen horse cannot be sold at a stable ("you can only bring your own owned horses"); stolen horses and wagons go to separate fences unlocked by the story. Sources: Steam discussion app 1174180 thread 5011908545182198942 and Red Dead wiki page on Seamus (both search extracts only; unverified). Theft of horses and wagons is a witnessed crime in the wanted loop (Part 3). Read in full: rdr2.org "Wanted System", <https://www.rdr2.org/wiki/wanted-system/> (29 Nov 2026).

### 1.5 What fits LEDGER, and what does not

Fits:
- Each thing its own id, never a shared kind id (F1.01). Morrowind's fault is exactly the fault LEDGER must not make with, say, "a carton of Benson and Hedges".
- Owner on the thing, falling back to the place (F1.02). LEDGER's places already state who owns them (2.1.1 places with an owner; G14 every door belongs to someone). A tea cup in Grace's caff needs no owner of its own.
- Owners and those tied to them know the thing (F1.11, and F1.07's relationship constant). This is G13's "owners know their things anywhere" and runs on LEDGER's ties (Part 2) and sight bands (2.2.3: a mark at 18 m).
- History only for things that matter (F1.13 to F1.15). This is "depth follows play" applied to things, the same move as RT2-10 for crowd extras.
- Suspicion that depends on how dear and how recognisable a thing is (F1.07 to F1.10).

Does not fit:
- "Stolen" as a flag on the thing (F1.04) breaks law 1: the thing cannot know it was stolen; only people can. In LEDGER, stolen is a fact somebody holds ("my coat is gone", "Frank was wearing Ron's coat"), stored in their memory (2.3.1) and passed by gossip (2.4.1).
- A hidden timer that clears the mark (F1.07 to F1.10) breaks 2.3.1 (memory is permanent) and is the thing KCD2 players could not read. LEDGER's version: the owner never forgets, but whether anyone can tie a thing to its owner depends on its marks (G11's mark slots) and on who sees it, which the player can read.
- Every creature a witness and bounties per hold (F1.05): LEDGER already has its own witness and police rules (2.5, 2.6); per-hold bounty is a spreadsheet number (his "no spreadsheet game").
- A dead owner keeping the claim forever (F1.06): LEDGER's estate passes by ties (kin), as Dwarf Fortress heirlooms do (F1.15).

### 1.6 Proposed data shape

Two levels, one record. Every thing gets the plain record; a thing that a deed has touched (seen taken, used in a deed, found by the police, given as a gift that matters) is promoted to a kept thing and gains a history, as Dwarf Fortress does for artefacts and LEDGER already does for crowd extras (RT2-10).

Plain thing (every thing the player can pick up, place or be searched for):
- thing_id: unique, stable across saves (F1.01).
- kind: from a kinds table (coat, wallet, carton, crowbar, letter, body).
- owner: a person, the firm, a business, a public body (British Telecom for a kiosk, as the things draft already says), the estate of a dead person, or none. Empty means "the owner of the place it is in" (F1.02).
- where: exactly one of: carried by a person in a slot (hand, coat one, coat two, worn, holdall), in a container (drawer, shed, tin, lock-up, cab boot, a car's cab), at a spot on the map, in the water, destroyed. One field, so a search reads one chain (1.6.9, T1).
- marks: zero to three mark slots (G11): a colour, initials, a dent, a serial, a monogram. Zero marks means a plain thing: nobody can tie it to an owner once it has left the deed's sight.
- value band: low, middling, dear (from the price book).
- state: whole, damaged, destroyed (T3).

Kept thing (promoted): the plain record plus
- history: a list of deed ids from the one record of deeds (Part 5), never free text.
- keepers: nothing. Who knows the thing is stored in each person's memory (2.3.1), not on the thing, so law 1 holds.

What "stolen" is: not a field. A thing is stolen when owner differs from holder without an exchange in the deeds record (law 4). A person can say "that's Ron's coat" only if he holds the thing (saw it with Ron, or is tied to Ron and the thing has marks) and sees it at the mark band (18 m by 2.2.3, scaled by light). Recognition writes a held fact into his memory: "Frank had Ron's coat, Tuesday, Quay Street". From there the existing gossip, claim and police rules carry it (2.4.1, G03, G15).

### 1.7 Three tests that would prove it works

1. Ron's coat. Frank lifts a coat with one mark (a torn pocket) from Ron's hook, wears it down Quay Street at noon. Ron's sister (tie: kin) passes at 15 m: she holds the fact. A stranger passes at 5 m: he holds nothing about the coat. At night under a lamp at 15 m (light 0.7 scales the 18 m mark band to about 12.6 m) she does not. Pass when all three hold on a seeded week.
2. A plain carton. Frank takes a carton (no marks) from the cash-and-carry unseen and sells it in the caff. Nobody ever ties it to the shop; the shop's stock count shows a loss (law 2). If one person saw him take it, that person holds the deed and the police chain runs from her, not from the carton. Pass when no system marks the carton.
3. A dead owner. Mick's watch (two marks) is kept by his widow; Frank takes it after the funeral; the widow and Mick's brother both recognise it on Frank; it is owned by the estate, passed to the widow by the kin tie. Save and reload at random in the middle: the thing keeps its id, owner and where. Pass when all hold.

### 1.8 Cost to build

- Data: one table of things. A plain thing is about 40 bytes (id, kind, owner, where, three marks, two small fields); 2,000 things in the Hook is about 80 kB. A kept thing adds a list of deed ids; 200 kept things at 20 deeds each is about 16 kB. Negligible against the 6 GB card line.
- Time per frame: recognition is checked only when a watcher's sight already reaches the mark band and the thing has marks, so it adds nothing to the sight pass in 2.2.3 for plain things.
- Build: stage 1 for the plain record, owner fallback and the where chain (it underlies 1.6.9, T1 and T2); stage 2 for recognition by ties and kept things; the price book already gives value bands. Reuse: 1.6.9, T1 to T8, G11 mark slots, 2.2.3 bands, 2.3.1 memory, 2.4.1 gossip.

### 1.9 What could not be reached

- UESP's main site (en.uesp.net), the KCD fandom wiki (Crime/KCD2), the Nexus Mods wiki page of KCD parameters, Nexus KCD2 mod pages, the kingdomcome2mods.com hub: refused the fetch tool. Their values are marked unverified above.
- No Warhorse or Bethesda developer talk on ownership was found in the time given.
- The Sims (object ownership by household) was not researched: it adds nothing a crime town needs beyond F1.02.

### 1.10 Re-check of 15 findings (seed 1101)

Drawn with Python random.Random(1101).sample over F1.01 to F1.17: F1.01, 02, 03, 04, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 17. Sources re-opened: the Nexus ownership thread, the UESP Skyrim:Crime mirror (exact sentences quoted back), the KCD settings mod page (refused again).

| Finding | Result | Fix |
|---|---|---|
| F1.01 | holds (UESP blog) | none |
| F1.02 | wrong scope: the thread is about the GECK (Fallout 3 or New Vegas), not Skyrim | rewritten: GECK engine read; Skyrim fallback inferred and marked unverified |
| F1.03 | holds; GetFactionOwner part already marked unverified | none |
| F1.04 | holds; exact words "even if you were able to steal the item without being detected" and "will not clear its stolen flag, nor will enchanting" confirmed | none |
| F1.06 | still only a search extract | stays unverified |
| F1.07 | page still refused; values only from a search extract | stays unverified; a test owed (open the game's own table) |
| F1.08 | holds (mod posts tab) | none |
| F1.09 | all three sources still search extracts | stays unverified |
| F1.10 | guides only, search extracts | stays unverified |
| F1.11 | holds (TheGamer, dated) | none |
| F1.12 | holds for KCD1 only, as written | none |
| F1.13 | holds | none |
| F1.14 | holds | none |
| F1.15 | holds; the page itself tags one claim [Verify] | none |
| F1.17 | stolen-horse rule rests on extracts; the wanted loop part was read in full | stays unverified for the fence part |

Result: 1 finding corrected, 5 remain unverified and are marked so, 9 hold.

## Part 2. Ties typed as data (G08)

What G08 asks: ties between people are data (kin, friendship, crew pairings, grudges, rival factions' relations to each other) and decide who gathers, who steps in or chases a snatcher, who avenges, and what happens when two people Frank wronged meet; factions hold ladders toward each other. What LEDGER already has: ties.json, generated from tools/wave2/build_ties.py, 147 rows of a pair and one strength, each meeting either by routine or "by message", used by gossip (2.4.1: talk passes if confidence x tie x (0.5 + 0.9 x mouth) reaches 0.2); regard, one state per person toward Frank (2.14); five temper dials, grudge among them; rival ladders (2.10.1); crew loyalty as a reading (crew draft R12). Missing: what kind a tie is, why it is as strong as it is, and ties that change in play. Source for the 147 rows: story-lane/paper/CAST-CHANGES.md in the zip.

### 2.1 RimWorld: opinion is a sum of dated causes; friend and rival are just ranges

How it works, end to end:
- F2.01. One pawn's opinion of another is built from separate sources that add up: beauty (plus or minus 20 a level, capped at 40), traits (annoying voice minus 25, and so on), random talk, deeds ("Harmed me" minus 15 for 10 days, "Rescued me" plus 15 to 25, "Recruited me" plus 20 for 120 days), social fights (cathartic plus 38 or angering minus 22, 20 days) and relations. Source: RimWorld wiki, "Social", <https://rimworldwiki.com/wiki/Social> (read 29 Nov 2026; the page gives no single formula and no explicit clamp).
- F2.02. Talk happens when pawns are near each other. Chitchat plus 0.66; deep talk plus 15 for 20 days, stacking up to 10 times at 0.9 each; slight minus 5 and insult minus 15, 20 days each. The chance of an insult is weighted by current opinion (x6 at minus 100, x1 at 0, x0 at plus 100) and by a hidden compatibility value. Each insult has a 4% chance of starting a fight, each slight 0.5%. Same source.
- F2.03. Friend, rival and acquaintance are not stored kinds: rival is opinion minus 100 to minus 20, acquaintance minus 20 to 20, friend 20 to 100. Friendship need not be mutual. Same source.
- F2.04. Family and romance are stored kinds with a base opinion, and the same table gives the opinion of whoever killed that relative: parent or child plus 30, their killer minus 80; sibling plus 20, killer minus 80; cousin, uncle or aunt plus 10, killer minus 15; spouse plus 30, lover plus 35, ex minus 15. Same source.
- F2.05. Each remembered cause is a "thought" with a size, an expiry in days, a stack limit and a stacking multiplier: "Insulted" minus 5 mood, 2 days, 10 stacks, x0.9; "Divorced by" minus 20, 30 days, 2 stacks, x0.75. Source: RimWorld wiki, "Thoughts/Memory Social", <https://rimworldwiki.com/wiki/Thoughts/Memory_Social> (read 29 Nov 2026; marked verified for version 1.6.4871). Insults are also capped per other pawn by a field stackLimitForSameOtherPawn (Steam discussion, app 294100, thread 3388420307319087481; search extract only; unverified).
- F2.06. In vanilla a timed memory keeps its full weight to the end of its timer and then vanishes; since version 1.3 the engine has an optional fade property; the mod "All Memories Fade" only turns it on for every memory. Source: Steam Workshop item 2800155563, <https://steamcommunity.com/sharedfiles/filedetails/?id=2800155563> (read 29 Nov 2026; the abrupt end is the mod author's description, not Ludeon's).

Players: the mod in F2.06 had 1,097 ratings when read (seen on its page through the search extract; unverified count), a sign that the cliff-edge end of a memory bothers players.

### 2.2 Crusader Kings III: typed relations with fixed weight, one lifelong slot, and decaying modifiers

How it works, end to end:
- F2.07. Every character holds an opinion of every other character, made of separate modifiers by category; most decay towards 0, some grow or stay. Examples: Murderer minus 15; Attacked an Ally minus 25 for 3 years; Broke Truce minus 50 for 3 years. Source: CK3 wiki, "Opinion", <https://ck3.paradoxwikis.com/Opinion> (read 29 Nov 2026; first 100,000 of 317,608 characters read; no general decay rate given).
- F2.08. Three typed relation families, three levels each: friendship (friend plus 60, best friend plus 120), love (crush or lover plus 60, soulmate plus 120), conflict (bully-victim minus 20, rival minus 60, nemesis minus 120). Friendship and conflict exclude each other; love can sit with either. Lifelong relations need an existing adult relation and each character holds only one of each. Friend and rival cannot be ended by hand; love can. A friend's or lover's death adds 10 stress; a rival's death takes 35 off. Source: CK3 wiki, "Relations", <https://ck3.paradoxwikis.com/Relations> (read 29 Nov 2026; first 100,000 characters of the page).
- F2.09. Since the free 1.7 "Bastion" update a character keeps memories: births, important battles, deaths of close ones, succession, smaller childhood interactions, each with a date and the other characters involved. Some fade, some stay; player characters and likely heirs keep theirs longer. The player sees his own and others' non-private memories. Content can read them: an assassin can cite a slight against his employer; writers can test "has this memory type" or "shares a memory with". Source: CK3 Development Diary 105, Paradox forum, <https://admin-forum.paradoxplaza.com/forum/developer-diary/development-diary-105-1-7-bastion-update.1540182/> (read 29 Nov 2026; the extract gave no date or author).
- F2.10. A memory type in the game's files has a list of participants and a duration; a missing duration means one day. Source: the CK3 script checker "tiger-lib", file src/ck3/data/memories.rs, <https://docs.rs/crate/tiger-lib/1.19.0/source/src/ck3/data/memories.rs> (search extract only; unverified).
- F2.11. Cost warning from a mod: "Dynastic relations" wrote an opinion modifier per pair; one player found it 7,673,236 times in a save of almost a gigabyte and a one-minute autosave. Source: Steam Workshop comments, item 2799368260 (search extract only; unverified; a mod, not vanilla).

### 2.3 Dwarf Fortress: typed ties with numbers, a cap, and grudges that never go

How it works, end to end:
- F2.12. Kinds: kin (spouse, lover, child, parent, sibling and so on, kept even when the relative is not in the fortress, and not tracked by the social numbers), professional (master, apprentice), animal (pet, bonded), and non-kin personal from strongest to weakest: kindred spirit, companion, close friend, friend, friendly terms, grudge, long-term acquaintance (at least 30 conversations), passing acquaintance. Source: Dwarf Fortress wiki, "Relationship", <https://dwarffortresswiki.org/index.php/Relationship> (read 29 Nov 2026; current version, v50 onwards; one rule tagged v53.11).
- F2.13. Ties form only when a unit is idle or socialising next to another; dwarves eating, drinking or working do not chat, so coworkers may barely know each other. Each chat moves a love value by compatibility, about plus 5 early, slowing later. Rank 15 makes a friendship or a grudge; about 40 lovers; 50 marriage. Love 50 to 74 friend, 75 close friend, 100 kindred spirit; minus 50 disliked, minus 75 hated, minus 100 pure hate. Trust sits on tiers (minus 50 to 50) set at the first meeting and not changed by later chat. Same source.
- F2.14. Decay and caps: dwarves who stop chatting lose acquaintances and friends over time; with 50 or more non-kin ties a dwarf drops passing acquaintances (only ties made in fortress mode can be lost) not seen in the last year, checked at new year; grudges, disliked and hated are never forgotten; pruning is one-sided, so one dwarf may still call the other a close friend. Same source.
- F2.15. Faults the wiki lists: pets and bonded animals fill the 50 slots and are never removed, so animal trainers struggle to make friends; arguments do not count as social contact; lover ties stop updating once formed. Same source.

### 2.4 Shadow of Mordor and Shadow of War: the nemesis system

How it works, end to end:
- F2.16. Each orc keeps its own history with the player and can say it ("You ran away last time"); an orc that kills the player is promoted; a "Player Interaction Score" measures the player's relationship with every orc, and a high one makes an orc more likely to cheat death; about 6% of orcs get the "Humiliator" perk; unique archetypes (an orc whose arm was cut off returns with a metal one; "the Uncatchable" after three escapes) appear once a run. Source: Tim Clark, PC Gamer, 23 Mar 2018, report of Chris Hoge's GDC 2018 talk "Helping Players Hate (or Love) Their Nemesis", <https://www.pcgamer.com/the-guy-who-designed-shadow-of-wars-orcs-is-super-proud-that-theyre-such-dicks> (read 29 Nov 2026). The talk itself is on GDC Vault (https://www.gdcvault.com/play/1025150/) and the GDC YouTube channel; not watched (video).
- F2.17. Critique: warchiefs are coded to remember isolated combat events, routs, deaths, betrayals, beasts and fires, so "What I do with my sword is remembered; what I do with my time is not", and non-violent play goes unrecorded. Source: Waypoint (Vice), "What it means when algorithms start telling stories for us", <https://waypoint.vice.com/en_us/article/what-it-means-when-algorithims-start-telling-stories-for-us> (read 29 Nov 2026; no author or date in the extract).
- F2.18. The system is the game's most praised feature: most praise in reviews went to combat, the open world and the Nemesis system. Source: Wikipedia, "Middle-earth: Shadow of Mordor" (search extract only; unverified). Warner Bros holds a US patent on the nemesis system (well known; not read here; unverified), which matters only if LEDGER copied its exact method; LEDGER's ties are a different, older idea (Dwarf Fortress, The Sims).

### 2.5 What fits LEDGER, and what does not

Fits:
- A tie has a kind and a weight, and the kind sets the base (F2.04, F2.08, F2.12). LEDGER's ties.json has the weight but not the kind; G08's questions (who gathers at a wake, who avenges) need the kind.
- Feeling as a sum of causes, each a remembered deed with a size and a way of cooling (F2.01, F2.05, F2.07). LEDGER's memory already holds the deeds (2.3.1); the feeling is read from them, so amends move it and never erase the memory (G07).
- The killer of a relative carries a fixed hatred from every kin of the dead (F2.04). That is G08's "who avenges" in one rule, and fits decision 37 (the town answers a brute by dials and ties, no vigilantes).
- Grudges never forgotten, small ties fade with no contact (F2.14). Matches 2.3.1 and 2.4.2.
- Ties form where people are idle together, not at work (F2.13). LEDGER's routines (2.1.1) already put people in the same place and hour; the caff and the bench make friends, the dock shift makes workmates.
- One-sided ties (F2.03, F2.14). Ron can count Frank a friend while Frank's regard of Ron is low; ties are directed.
- Memories shared by two people, readable by story content (F2.09). That is law 7: story reads the world.

Does not fit:
- Friend and rival as nothing but number ranges (F2.03): G08 needs crew, kin and workmate as kinds that do not come from liking.
- Fixed weights of 60 and 120 and one best friend per life (F2.08): CK3 is a dynasty game over decades; LEDGER runs about seven game weeks, so lifelong tiers add nothing the player can feel.
- Remembering only violent events (F2.17): breaks G25 (three routes, each with its own traces) and decision 28 (every ending reachable by a non-violent Frank). Talk, kindness and favours must write causes as much as blows do.
- Per-pair modifiers for everyone (F2.11): the cost blows up. LEDGER keeps causes only on ties that exist, and the town has 119 people, not millions.
- Random insults and fights from a hidden compatibility roll (F2.02): LEDGER's town code uses no chance (2.1.1). Compatibility can stay as a fixed value per pair, set at build.

### 2.6 Proposed data shape

One directed row per tie, an extension of ties.json, never a second table.

- from, to: person ids (Frank and Mickey included, as CAST-CHANGES already does).
- kind: one of kin (with a sub-kind: parent, child, sibling, spouse, cousin, in-law), courting (G06 rules apply), friend, workmate, crew (with the head's id), neighbour, regular (same place at the same hour), rival (personal), and for factions a faction row (head to head, see below).
- strength: 0 to 1, how close and how often they meet. This is today's ties.json number and still drives gossip (2.4.1).
- met: by routine (place and hour) or by message (today's BY_MESSAGE).
- causes: a short list of deed ids from the one record (Part 5), each with a sign and a size band (small, middling, heavy) and its cooling kind from 2.4.2 (a lift a day or two, a wounding a week, a killing never).
- feeling: not stored. Read as base by kind (kin warm, crew middling, rival cold) plus the sum of causes still warm. Never shown as a number (G26).
- compatibility: optional fixed value set at build, for who drifts together over weeks; no chance.

Factions: a faction is a head person with ties of kind crew. A faction row is a tie between two heads, kind faction, with a ladder state (2.10.1 rival ladders: at peace, wary, truce, feud) and causes like any tie. A truce brokered, a leak that sets two gangs on each other, a peace talk used as a trap (decision 3) are causes on that row.

Regard (2.14) is the feeling of the tie from a person to Frank. Keeping it as a tie row, rather than a separate state, means one rule set reads both "how Ada feels about Frank" and "how Ada feels about Darren".

Two read rules G08 needs, both from fields above:
- Gathering. For a wake, a funeral, a month's mind or a street collection: everyone with a kin, friend, workmate, crew or neighbour tie of strength 0.5 or more to the dead or the family, whose routine allows the hour.
- Stepping in and avenging. A watcher steps in for a victim if his tie to the victim is kin, friend or crew and his nerve beats the attacker's menace (2.5.2's existing nerve sums); kin and crew of a killed man take a heavy cause against the killer that never cools (F2.04's minus 80, LEDGER's "those he hurt never forget"), and act on it by their temper's grudge and nerve, never as town-wide vigilantes (decision 37).

### 2.7 Three tests that would prove it works

1. The wake. Kill Lee Drewery off-screen in a seeded week. Pass if the mourners at the month's mind are exactly the people with kin, friend, workmate or crew ties of 0.5 or more whose routine allows the hour, and Frank's presence there is a deed the town tells.
2. Two men Frank wronged meet. Frank cheats Darren and beats Ian. They are regulars at the same caff hour. Pass if, after they meet and talk (2.4.1), each holds the other's deed and their tie gains a "shared grievance" cause (a cause written by talk, not a roll), and a later ask from one to the other against Frank is weighed by that tie.
3. The leak. Frank tells one of Garbutt's men a true thing about Agar's load. Pass if the faction row between the two heads moves a ladder step only when Garbutt himself holds the fact (law 1), and the step is undone by a brokered truce that both heads hear.

### 2.8 Cost to build

- Data: today 147 rows. With kinds and causes, about 119 people x 8 ties is about 950 directed rows; each row about 24 bytes plus up to 8 causes at 8 bytes, so about 85 bytes; under 100 kB in all.
- Time: gossip already walks ties every 6 game minutes (2.4.1); reading feeling adds a short sum over at most 8 causes per hop.
- Build: stage 1 adds kind and direction to ties.json (a change to build_ties.py and people_fix.py, which CAST-CHANGES says are the only places to edit); stage 2 adds causes written by deeds and the two read rules; faction rows with the rival ladders in stage 2. Reuse: ties.json, 2.4.1, 2.4.2, 2.10.1, 2.14, G07.

### 2.9 What could not be reached

- The CK3 modding wiki's opinion page (refused the fetch tool); CK3 decay rates are therefore not given.
- Chris Hoge's GDC 2018 talk and Michael de Plater's DICE 2015 talk are video only; read through reports.
- The Sims' relationship model was not researched in the time given; RimWorld and Dwarf Fortress cover the same ground with public numbers.

### 2.10 Re-check of 15 findings (seed 1102)

Drawn with Python random.Random(1102).sample over F2.01 to F2.18: F2.01, 03, 04, 05, 06, 07, 08, 10, 11, 12, 13, 14, 16, 17, 18. Sources re-opened with exact-quote requests: RimWorld "Social", Dwarf Fortress "Relationship", CK3 "Opinion".

| Finding | Result | Fix |
|---|---|---|
| F2.01 | holds ("Harmed me" minus 15, 10 days; "Recruited me" plus 20, 120 days, quoted back) | none |
| F2.03 | holds (the three ranges quoted back word for word) | none |
| F2.04 | holds (parent 30 and minus 80, sibling 20 and minus 80, cousin 10 and minus 15) | none |
| F2.05 | holds against the thoughts page; the per-pawn cap remains a search extract | that part stays unverified |
| F2.06 | holds as the mod author's words | none |
| F2.07 | holds ("most decay to 0"; Murderer has no duration listed) | none |
| F2.08 | holds | none |
| F2.10 | still a search extract of a third-party checker | stays unverified |
| F2.11 | a mod and a search extract | stays unverified |
| F2.12 | holds ("at least 30 conversations ... but aren't friends") | none |
| F2.13 | holds ("busy eating, drinking, or doing any job, will not chat") | none |
| F2.14 | incomplete: the 50-tie rule applies only to ties made in fortress mode | scope added |
| F2.16 | holds (PC Gamer, dated) | none |
| F2.17 | holds | none |
| F2.18 | search extract and general knowledge | stays unverified |

Result: 1 finding narrowed, 4 remain unverified and are marked, 10 hold.

## Part 3. Reputation as each person's reading of Frank (G26)

What G26 asks: each person holds a reading of Frank on five words (feared, trusted, quiet, cruel, generous), built only from deeds that person holds, seen or told, and from what the firm visibly does; never shown as a number; per person, so he can be feared on the docks and trusted on his street; fading to neutral after two game weeks with nothing new, never for those who hold a deed first hand; no floor and no ceiling. What LEDGER already has: G26 itself (his decision 36: lines by reading in the five heaviest scenes only), 2.3.1 memory, 2.4.1 gossip, GV-06 (the telling carries restraint and cruelty), 2.12.1 the name ladder, regard (2.14). Missing: how a deed is turned into a reading, the shape that stores it, and how it is kept cheap.

### 3.1 Kingdom Come: Deliverance: a value per person, summed into groups and places

- F3.01. KCD1 tracks reputation per settlement, with a separate tally per group in it (soldiers, villagers, quarrymen, monks; Rattay also traders). Each NPC has his own value; a group's standing is "the sum of how each individual in that group feels towards Henry"; a settlement's is derived from its groups. Traders start at a neutral 50; a group can reach 100 with majority support; values can go negative. Source: KCD wiki, "Reputation", <https://kingdomcomedeliverance.wiki.gg/wiki/Reputation> (read 29 Nov 2026; KCD1 and its DLC only).
- F3.02. What moves it: passing or failing speech and intimidation checks on a person, helping soldiers against bandits, rude talk, attacking people, being caught stealing; a crime in view of Rattay soldiers costs far more than an ordinary one; each closed deal with a trader adds to that trader's standing. What it changes: a trader in the negative haggles less; low standing with soldiers makes guards far more likely to stop and search; a perk gives stat bonuses near a village that likes Henry. The page names no time-based decay. Same source.
- F3.03. A faction's anger has its own decay constant in KCD2's table, FactionAngrinessDecayRate, 0.000008 (bbs.3dmgame.com thread 6568353; search extract only; unverified).

### 3.2 Red Dead Redemption 2: one honour slider and a witness loop

- F3.04. Honour is one slider for Arthur, white to red, with ranks 1 to 8 giving perks: 10%, 25% and 50% shop discounts at ranks 2, 5 and 7, outfits, one optional mission. Honourable: people friendlier, lenient, may overlook minor crimes. Outlaw: people report crimes faster, the law is harsher. Source: RDR2.org, "Honor System Guide", <https://www.rdr2.org/guides/honor-system-guide/> (read 29 Nov 2026; the page gives no numbers for the slider and does not say whether honour needs witnesses).
- F3.05. A deed becomes known through a witness: an eye on the map, white if he cannot identify Arthur (face covered), red if he can; he goes to report; the player can intimidate (draw, threaten, warning shot), chase or kill him; killing in front of a crowd makes more witnesses. A crime in the same outfit and mask as an earlier one skips the "unknown suspect" stage. Bounties are per state; unpaid, bounty hunters come after 12 in-game hours; 12 offences in a row within 60 minutes lock a town down for about 6 in-game hours. Source: RDR2.org, "Wanted System", <https://www.rdr2.org/wiki/wanted-system/> (read 29 Nov 2026). A second guide adds that a lasso stops a fleeing witness and that silencing fails in crowded places: Gamepressure, "Wanted System guide", <https://www.gamepressure.com/red-dead-redemption-2/wanted-system/z2b7e4> (read 29 Nov 2026; updated 3 Oct 2022).

### 3.3 Dishonored 1 and 2: a hidden total, then weighted by who was hurt

- F3.06. Chaos in Dishonored is hidden during play and shown only at a mission's end; the basic rule is that killing under 20% of the characters in a mission keeps it low; unconscious people who later die from falls, drowning, fire or rats count as kills; it changes the ending, the numbers of guards and rats, and some scenes. Source: Omri Petitte, PC Gamer, 26 Oct 2012, quoting Bethesda's forum post, <https://www.pcgamer.com/dishonored-chaos-guide-stealth-no-detection-explanation> (read 29 Nov 2026).
- F3.07. Arkane's own view of the fault: "There was this critique that to get low Chaos, you just had to kill less than 20 percent of the people in the game", so for Dishonored 2 "we weighted everyone differently. People can be sympathetic, guilty, or murderous." Source: Harvey Smith, interviewed by Rolling Stone (Glixel), <https://www.rollingstone.com/culture/culture-news/why-making-dishonored-2-was-so-hard-121280/> (read 29 Nov 2026; the extract gave no date or author). Game Informer's review of the first game called chaos "never adequately explained" and said it sets a right and wrong way to play (search extract only; unverified).

### 3.4 Watch Dogs: Legion: a permanent memory per person, spread to friends and enemies

- F3.08. Characters keep permanent memories of what the player did for or against them, and those memories spread to their friends and enemies. People can dislike the organisation or one operative. The team does not turn a whole area hostile for what happened there; instead it generates a reason for a person's opinion after the fact (for example, that he heard DedSec hacks smartphones). Some who hate DedSec can never be recruited, and a system can start revenge missions. Source: Tommy Thompson, Game Developer, 9 Dec 2020, "How Watch Dogs: Legion's 'Play as Anyone' Simulation Works", interviews with Liz England, Jurie Horneman and Martin Walsh of Ubisoft Toronto, <https://www.gamedeveloper.com/design/how-watch-dogs-legion-s-play-as-anyone-simulation-works> (read 29 Nov 2026).
- F3.09. Reviewers noticed it: one scanned a guard as a recruit and found an operative had put him in hospital on an earlier mission. Source: Attack of the Fanboy review (search extract only; unverified). Reviews also found the people interchangeable; the same review calls play-as-anyone the game's greatest strength and greatest weakness (same extract; unverified).

### 3.5 Shadow of War: a score per orc

- F3.10. Monolith keeps a "Player Interaction Score" per orc, measuring the player's relationship with each one; a high score makes the orc more likely to cheat death. Source: PC Gamer report of Chris Hoge's GDC 2018 talk, as F2.16 (read 29 Nov 2026).

### 3.6 The research systems: Prom Week (Comme il Faut) and Versu

- F3.11. Comme il Faut records every social exchange in a Social Facts Database with its time, a line that can be told from any character's point of view, and one or more labels (Prom Week uses 13, among them cool, lame, romantic, mean, nice, taboo); rules ask whether a labelled event happened within a window ("cruel" by i to r in the last 7 turns). Backstory is loaded as events with negative time stamps, so old and new history look the same. All events are known to all characters: no hidden information. Prom Week: 18 characters, 44 traits, 34 statuses, 3 relationships, 3 networks (buddy, romance, cool; each direction its own value), over 5,000 influence rules. Source: McCoy, Treanor, Samuel, Reed, Mateas, Wardrip-Fruin, "Social Story Worlds With Comme il Faut", IEEE TCIAIG 6(2), June 2014, pp. 97 to 112, PDF at <https://cs.uky.edu/~sgware/reading/papers/mccoy2014cif.pdf> (read 29 Nov 2026).
- F3.12. Versu stores each agent's evaluations of others by role (well bred, proper, attractive as a partner, a good spouse), each with a value and an explanation, written like brown.relationship.lucy.evaluation.attractive!40; evaluations are one-sided, several at once, remember their reason ("a bad suitor because he was rude at the dance"), can be passed on and believed or disputed, and change only when an agent sees an action and interprets it. The world state is shared for memory's sake, so misunderstandings cannot be fully built; per-issue beliefs are the exception. Over 1,000 parameterised actions; a 20-minute episode took about two months. Source: Richard Evans and Emily Short, "Versu: A Simulationist Storytelling System", IEEE TCIAIG 6(2), June 2014, pp. 113 to 130, PDF at <https://www.cs.uky.edu/~sgware/reading/papers/evans2014versu.pdf> (read 29 Nov 2026; first 100,000 of 107,258 characters).

### 3.7 What players praise and what they call unfair

- Praised: people who remember you personally (Legion's hospitalised guard, F3.09; Mordor's orcs, F2.16; KCD2's widow, F1.11).
- Called unfair or a chore: a hidden global total with a threshold (Dishonored's 20%, F3.06 and F3.07); a global slider that buys discounts (RDR2, F3.04) reads as a shop perk, not as people; KCD2 arrests with no visible witness (F1.10 and its sources).

### 3.8 What fits LEDGER, and what does not

Fits:
- A value per person, never a town-wide score (F3.01, F3.08, F3.10). G26 already says per person; KCD1 shows it ships and stays readable when summed into groups for a place.
- A reading with its reasons (F3.12). Versu's value plus explanation is G26's five words, each with the deeds behind it. It lets a key scene's line say why ("you left Kevin on the quay").
- Labels on deeds, read through a window (F3.11). LEDGER's deeds already carry restraint and cruelty in the telling (GV-06); labels are the way a deed moves the five words.
- Weighting by who was hurt (F3.07). Cruelty to a widow and to a man who beat his wife do not read the same; LEDGER's people already carry roles and standing.
- Witnesses as people with a route to the law that the player can see and interrupt (F3.05). LEDGER has this in 2.5.1 and 2.5.2.

Does not fit:
- A hidden global total with a threshold (F3.06): no spreadsheet game, and G26 says no number.
- Honour as one slider bought down with discounts (F3.04): breaks per person and law 1.
- All events known to all characters (F3.11) and one shared world state (F3.12): break law 1, knowing. LEDGER keeps the record of deeds in one place (Part 5) but who knows each deed stays per person.
- Reasons generated after the fact (F3.08): cheap, but it invents knowledge a person does not hold. In LEDGER a reading has only reasons the person holds.
- KCD1's lack of decay (F3.02) and RDR2's permanent per-state bounty: G26 asks fading for those with nothing new and no fading for first-hand witnesses; LEDGER's version is stricter and better.

### 3.9 Proposed data shape

Two pieces, one stored and one computed.

1. On each deed record (Part 5), a small label set fixed when the deed is written: for each of the five words a weight from minus 2 to plus 2. Set by rule from the deed's own fields, never by hand per deed:
- feared: plus for force used or threatened in front of the watcher, plus for a threat carried out, minus for a threat never carried out, for running from a fight, for refusing one in front of watchers, for silence to a rival's visit (all named in G26).
- trusted: plus for a promise kept, a debt paid on the day, a confidence kept; minus for a lie found out (G03), a promise broken, a man given up.
- quiet: plus for a deed done with no fuss and no witness who saw Frank's face; minus for a scene in public.
- cruel: plus for harm beyond need (the telling's cruelty, GV-06), weighted by the victim's standing (F3.07): plus more for the weak or well liked, less for a known brute.
- generous: plus for money, goods or help given with nothing asked.
2. In each person's memory, a reading cache: the five sums, built only from deeds that person holds, each deed counted by how the person holds it (first hand at full weight; told at the told version's strength from 2.4.1), plus the date of the newest deed. When nothing new has come for two game weeks, told deeds fade towards neutral; deeds held first hand do not (G26). The cache is a convenience; the deeds and the person's memory are the truth, so a reload or a fix rebuilds it.

Groups and places: like KCD1 (F3.01), a group's reading is computed when needed by summing its members (the dockers, the street, the station), for the director's choice of beats and a crewman's report in words ("the quay thinks you're soft"). Never stored, never a number on screen.

### 3.10 Three tests that would prove it works

1. Feared on the docks, trusted on the street. In one seeded week Frank beats a docker on the quay in front of three dockers and pays a widow's coal on his street. Pass if the three dockers read him feared and not generous, the widow's neighbours read him generous and trusted, and a docker who lives on the street holds both and reads both.
2. Fading. A shop girl who heard of the beating only by a third-hand telling hears nothing new for two game weeks: her reading returns to neutral. The beaten docker's never does. Pass on a seeded run, and after save and load at random points.
3. A threat not kept. Frank tells Darren to pay by Friday or else and does nothing on Friday. Pass if Darren's feared reading falls, and falls for anyone Darren tells, and only for them (law 1).

### 3.11 Cost to build

- Data: five small numbers and a date per person, about 8 bytes; 119 people is under 1 kB. Labels: five small numbers per deed record, 5 bytes.
- Time: a reading is updated only when a person gains a deed in memory (a sighting or a telling), a sum of five numbers; the two-week fade is checked once a game day per person.
- Build: stage 1 for labels on the deed record and the cache; stage 2 for groups and the director's preference (G26 already names it); the five heaviest scenes' line variants are content (decision 36). Reuse: G26, GV-06, 2.3.1, 2.4.1, G03.

### 3.12 What could not be reached

- KCD2's own reputation page and its fandom crime page (refused the fetch tool); KCD2's reputation therefore rests on KCD1's wiki and KCD2's table names.
- The Red Dead wiki's honour page (refused); RDR2.org was used.
- No developer source on how RDR2's witnesses choose whether to report.

### 3.13 Re-check of 15 findings (seed 1103)

Part 3 has 12 numbered findings, so all 12 were re-checked, and three more were drawn with the same seed from the LEDGER-side claims the part leans on (G03, 2.5.1 and 2.5.2, GV-06). Sources re-opened: KCD "Reputation" and RDR2.org "Wanted System" with exact-quote requests; the blueprint files in the zip.

| Finding | Result | Fix |
|---|---|---|
| F3.01 | holds; the wiki's own words are "the sum of how each individual in that group feels" | wording tightened to the quote |
| F3.02 | holds ("will fall in great bounds"; "much more likely to stop and search") | none |
| F3.03 | search extract only | stays unverified |
| F3.04 | holds | none |
| F3.05 | holds (12 in-game hours; 12 offences in 60 minutes; about 6 hours; white and red eye; same outfit and mask) | none |
| F3.06 | holds (dated, Bethesda quoted) | none |
| F3.07 | holds for Smith's words; the Game Informer line is a search extract | that line stays unverified |
| F3.08 | holds | none |
| F3.09 | search extract only | stays unverified |
| F3.10 | holds | none |
| F3.11 | holds against the paper extract | none |
| F3.12 | holds (first 100,000 of 107,258 characters read) | none |
| G03 (lie found out is a held fact) | holds in BLUEPRINT-12 | none |
| 2.5.1 and 2.5.2 (walk to tell; stopping a witness) | hold in BLUEPRINT-02 | none |
| GV-06 (how a deed is told: restraint and cruelty) | holds, but it lives in BLUEPRINT-05, not the town chapter | location noted here |

Result: 1 wording fixed to the source, 3 remain unverified and are marked, 11 hold.

## Part 4. One sight and sound map (G12), and the real 1990 street

What G12 asks: one sight and sound map serves every watcher, covering light (lamps, a power cut, the light states by hour), his three weathers, windows and net curtains, walls, crowds and noise as cover, footwear on each surface, alarms and lures by reach; each witness's account built from his own slots, with errors in poor conditions. What LEDGER already has: 2.2.1 seven slots per act; 2.2.2 the identification ladder; 2.2.3 sight by distance and light (a shape at 35 m, a mark at 18 m, a face at 8 m; light: daylight 1, a lamp 0.7, an unlit street 0.25, a doorway 0.12; a glance 0.35 s, knowing who 1.2 s; 0.7 s among three or more people); 2.2.4 sound reach by act, hour and rain (a footstep at 3 am about 3.6 m, a car 44 m by day, a shot 177 m by day); WI-P09 walls, doors and a sleeping house; 5.4.2 night as pools of lamp light (BS 5489-3:1989 classes); 4.1.1 two concrete columns about 34 m apart on Quay Street (his ruling of 24 Nov). The blueprint itself says these watcher numbers are first values never measured in a game (BLUEPRINT-11, gaps on 1.4.1, 2.2.3, 1.4.2). Missing: one map that both sight and sound read, and how sound gets through walls and doors.

### 4.1 Thief: The Dark Project: light at the target, several cones, awareness that rises fast and falls slowly

- F4.01. Each object has one visibility value from 0 to 1, independent of who looks, built from lighting, movement and how noticeable it is (size, distance from other objects). The player's light is taken from the light on the floor beneath him, which the player can read. Each guard has several view cones, each with a horizontal angle, a vertical angle, a distance, a sharpness and its own sensitivity to movement and to light; only the first cone that contains the object counts, and each gives a constant value wherever the object is inside it. The worked example has five cones; the fifth faces backwards and senses only movement, so a guard notices someone silently following close. Line of sight is usually one ray; for the player, several rays weighted by noticeability. Source: Tom Leonard, "Building an AI Sensory System: Examining the Design of Thief: The Dark Project", Gamasutra, 2003 (GDC 2003 talk); read through the Russian translation by @PatientZero on Habr, 30 Sep 2017, <https://habr.com/en/articles/338978> (read 29 Nov 2026; the original on gamedeveloper.com could not be found at its old address).
- F4.02. Awareness is a set of discrete states (how well the guard knows something is there, where, and what it is). Rising awareness passes a time filter that models reaction delay and forgives the player; falling awareness drains slowly through the middle states, like a capacitor; when the thing stops giving signals, the guard gets a little "free knowledge" so he seems to reason where it went. Awareness is stored in links that hold time, place and line of sight, act as memory, and spread between guards by speech and by seeing each other. Sound carries semantic tags and reaches a guard from the direction it would in the real world, with weaker awareness. Senses used a large share of the AI's processor time; how often each is updated scales with game state and object kind. Same source.
- F4.03. The light gem on screen (bright or dim with how hidden the player is, with a sound cue) was added because playtesters could not tell when they were hidden, after a year and a half of development. Source: Game Developer news item on Ars Technica's video interview with Paul Neurath, <https://gamedeveloper.com/design/building-the-original-i-thief-s-i-revolutionary-stealth-system> (search extract only; unverified; the video was not watched).

### 4.2 Splinter Cell: Blacklist: a shaped view, a timer, and sound by path through rooms

- F4.04. Vision shapes: a cone widens with distance and so sees people far off to the side who should be out of reach; Conviction used a box; Blacklist a "coffin" that widens and then narrows with distance. The game casts rays to eight bones on the player; the stance sets how many must be visible; then a timer starts whose length scales linearly with distance and with the player's lightness and the guard's state; a growing marker shows the player his window. The shape's edge is a hard line: 1 cm outside may never be seen, 1 cm inside is seen within seconds. Source: Martin Walsh, "Modeling Perception and Awareness in Tom Clancy's Splinter Cell Blacklist", Game AI Pro 2 (2015), chapter 28, <http://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter28_Modeling_Perception_and_Awareness_in_Tom_Clancy's_Splinter_Cell_Blacklist.pdf> (read 29 Nov 2026; no timer lengths or light values given).
- F4.05. Sound: each sound event has a radius and a priority. Straight-line distance was rejected because players were heard through walls; the sound engine was rejected as too costly and wrong where its data was not built. The kept method: in the same room, straight distance; in different rooms, the sum of distances from the source to the nearest choke (door or window), choke to choke along the area path, and the last choke to the listener; "accurate enough". The world is cut into areas joined by chokes; each area stores its size and kind (open balcony, closed room). Same source.
- F4.06. Changed things: a door, window or light that changes state makes a timed event; the first guard to see it claims it and investigates by his state, with visible looks and lines ("Did I leave that door open?"); reviewers noticed. A guard who stays within earshot of another for 10 s, and for 5 s after the other stops making noise, starts an investigation (the "disappearing guard"), which is cheaper than tracking each guard's perception history. Off-screen guards far enough away have their hearing halved for some events, for fairness. Same source.

### 4.3 The Last of Us: a cone that narrows with distance, one point on the body, a shared last-known position

- F4.07. A simple frustum failed in playtests (close players unseen, distant ones seen too easily); the fix is a cone whose angle is inversely proportional to distance. Seeing the player adds to a timer every frame and not seeing him takes from it; he is perceived when it reaches about 1 to 2 seconds for a typical enemy, less in combat, more when hidden. One point is tested, the chest in stealth (in the player's favour) and the top of the head in combat; a multi-joint test with a 60% threshold was tried and dropped because players could not predict whether cover was safe. Source: Travis McIntosh, "Human Enemy AI in The Last of Us", Game AI Pro 2 (2015), chapter 34, <http://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter34_Human_Enemy_AI_in_The_Last_of_Us.pdf> (read 29 Nov 2026).
- F4.08. When one enemy perceives the player, it writes his position and a time stamp and signals all the others; if nobody sees him, the stored position stays at the last known one; a search map spreads out from it over time and clears cells any enemy can see. Sending one enemy to check after 10 s without sight, or at once if the player has moved more than 5 m, cut the average combat cycle from about 2 minutes to about 30 seconds. Same source.

### 4.4 Hitman: who should know the wearer, and crowds

- F4.09. In the World of Assassination games, "enforcers" see through certain disguises: supervisors, bodyguards, people who know the staff of an area or a work team, or spot small uniform errors; a few see through 47's own suit. Security uniforms let him carry weapons openly. Source: Hitman wiki, "Disguise", <https://hitman.fandom.com/wiki/Disguise> (read 29 Nov 2026). In Absolution, IO said "The NPCs see through disguises from a distance, but it takes time for them to find out." Source: Chris Thursten, PC Gamer, 28 Dec 2011, <https://www.pcgamer.com/hitman-absolution-preview/> (read 29 Nov 2026).
- F4.10. Hitman (2016)'s Paris level has over 300 unique NPCs active at once, against IO's estimate of 40 to 50 at most in Absolution's busiest checkpoints. Source: PC Invasion report of a PAX panel, <https://www.pcinvasion.com/?p=116359> (read 29 Nov 2026; no date or author in the extract).

### 4.5 The real 1990 British street

- F4.11. Residential roads before 1989 were lit by recipe: BS 5489-3:1977 had two groups for subsidiary roads, B8 (district roads) and B5/6 (residential roads), the numeral being the mounting height in metres; each height had a minimum downward lantern flux; group B5/6 spacing was 34 m with a 10% tolerance; B8 spacing varied with road width. From BS 5489-3:1989 the code specified results instead: class 3/1 average 10.0 lux and minimum 5.0; 3/2 average 6.0 and minimum 2.5; 3/3 average 3.5 and minimum 1.0; measured on a grid of eleven equally spaced points along the road and no more than 1 m across. The 1992 edition kept the three classes; six classes came in 2003. Source: S. Fotios and C. Robbins, "Research note: Describing average illuminance for P-class roads", Lighting Research and Technology 52(8), 2020, pp. 1057 to 1062, accepted version <https://eprints.whiterose.ac.uk/id/eprint/158459/10/1477153520911193.pdf> (read 29 Nov 2026 and re-read the same day; the table layout comes through flattened, and one extraction puts a row "S1 15.0 5.0" at the top of the 1989 and 1992 column; the paper's text says 1989 had three classes, so S1 is read as belonging to the 2003 code, as the blueprint's own reality check also concluded (C-394); the PDF should be opened by eye to settle it). BS 5489-3:1989 was published 31 Aug 1989 and replaced by the 1992 edition on 15 Aug 1992 (BSI shop listing, <https://shop.bsigroup.com/ProductDetail/?pid=000000000010470837>; search extract only; unverified).
- F4.12. Main roads in 1990 followed BS 5489 Parts 1 and 2 as revised in 1987: the Department of Transport's TD 30/87 (November 1987) required trunk road schemes to be designed for both high pressure sodium and low pressure sodium, choosing by whole-life cost; it refers to mounting heights "between or above 8, 10 and 12 metres" and to luminance categories 1 and 2 of BS 5489-2's Table 1 (values not in the extract). Source: TD 30/87, Standards for Highways archive, <https://www.standardsforhighways.co.uk/tses/attachments/e38dbefb-2271-46c1-a27f-0b1a1be3027c> (read 29 Nov 2026; marked superseded). A council specification of 2003 gives typical heights of 5 and 6 m for residential and 8, 10 and 12 m for traffic routes (BS 5489-1:2003 note, search extract only; later than 1990; unverified for 1990).
- F4.13. Lamp history: high pressure sodium was first installed in the UK in 1967 (Southend's ring road, 54 lamps), the City of London starting an HPS relighting the same year; 135 W low pressure sodium lit the M8 at Renfrew in 1968; 180 W SOX lit high masts at Brent Cross in 1966; Philips brought out the MA50, MA60 and MA90 low pressure sodium lanterns in 1974. Source: Simon Cornwell, street lighting timeline, <https://www.simoncornwell.com/lighting/timeline/index.htm> (read 29 Nov 2026 in three parts; an enthusiast's history, not a standard; it never names SON for residential use).
- F4.14. Low pressure sodium lamps (Philips SOX, leaflet of 19 Nov 2018): 35 W 4,550 lm (129 lm/W); 90 W 13,600 lm; 135 W 22,600 lm; 180 W 32,000 lm; lumen maintenance 95% at 2,000 h and 90% at 5,000 h; life 18,000 h to 50% failures. Source: <https://www.assets.lighting.philips.com/is/content/PhilipsLighting/comf1613-pss-nl_be> (read 29 Nov 2026). The 55 W lamp gives 7,800 lm (Philips leaflet comf1458, 17 Jan 2018, search extract only; unverified). These are 2018 figures; a 1990 lamp of the same rating gave somewhat less (not confirmed; unverified).
- F4.15. Measured by calculation here, not trusted: one 35 W SOX lamp (4,550 lm), an assumed lantern sending 70% of it evenly over the lower half-sphere (about 507 cd), columns 34 m apart, the point formula E = I cos³γ / H². At 6 m mounting: about 14 lux under the lamp, about 1.0 lux midway, about 4.9 lux mean along the line, a pool-to-gap ratio of about 14 to 1 (3.8 stops). At 5 m: about 20 lux, 0.9 lux, 5.9 lux, 4.5 stops. A 55 W lamp at 6 m: about 24 lux, 1.8 lux, 8.4 lux. These sit inside the 1989 classes 3/2 and 3/3 (F4.11) and inside the 3.0 to 5.2 stops the blueprint measured on real night photographs (5.4.2). The lantern's real light distribution is assumed, so the figures are a check, not a source (Python, run 29 Nov 2026).

### 4.6 What fits LEDGER, and what does not

Fits:
- Light sampled at the target, from the ground under him, readable by the player (F4.01). LEDGER's 2.2.3 already scales by light at Frank and rules symmetry (if he can see a face turned to him while he is lit, it sees him). A light field built from real lamp positions and the 1990 numbers (F4.11, F4.15) gives that value per spot.
- A view that narrows with distance (F4.04, F4.07), and a rear sense for movement only (F4.01's fifth cone). LEDGER's bands (35, 18, 8 m) read as rings; adding an angle that narrows with distance removes the side-of-the-eye cheat both studios hit.
- One point on the body, not many (F4.07). Predictable, and it suits a typed-and-chosen game where the player must read cover at a glance.
- A timer that rises when seen and falls when not (F4.02, F4.07). LEDGER's 0.35 s and 1.2 s are rises; the fall stops a string of half-glimpses from adding up to a face.
- Sound by path through rooms and openings, never straight through walls (F4.05). This is WI-P09 made general: a door, a window, a net curtain, a party wall each a choke.
- Changed things as traces a passer-by claims (F4.06). LEDGER's G13, G14 and G19 already say a forced door or a broken lamp is a fact in the world; the map should read the lamp's state (things draft T4: public lamps mended in 3 days).
- Who should know the wearer (F4.09). This is G11 as ruled: a uniform is taken at face value by strangers and checked by those who should know the wearer.

Does not fit:
- Telepathic sharing of the player's position among all enemies (F4.08): breaks law 1. LEDGER's watchers share only by talk, a shout heard, a whistle, the phone box, or the police radio of 1990.
- Halving the hearing of watchers off screen (F4.06): breaks 2.1.3 (unseen people keep the same rules). Fairness in LEDGER comes from the at-least-0.8 s warning already ruled, not from deaf watchers.
- A hard-edged shape (F4.04): LEDGER should grade the edge (the 2.2.2 ladder: shape, mark, face) rather than switch at one line.
- A light gem showing how hidden Frank is (F4.03): helpful, but G24 says assists change input or pace, never the rules, and nothing shows what others know. A gem shows only Frank's own light, which the player can already see in the street's pools. Left as an open question, not proposed.
- Lamp spacing set from game feel: already ruled out (C-390); the real 34 m comes from the 1977 code (F4.11).

### 4.7 Proposed data shape

One map with three layers, read by every watcher (constable, rival's man, old woman at her window).

1. Places and openings (the graph). Every room, yard, ginnel, shop floor and street segment (about 10 m of pavement) is a node with its kind (indoor, yard, street), size and floor surface (flags, cobbles, lino, gravel; for footwear, G12). Nodes join by openings: door (open, shut, locked, forced), window (open, shut, broken, net curtain, lit behind), gap (gate, arch), and party wall. Each opening has two factors, how much sight passes and how much sound passes, by its state. This reuses G14's doors and locks; it is the same data, not a second door list.
2. Light. A list of light sources: street lamps (position from the map, column height 5 or 6 m on side streets, 8 to 10 m on the dock road, lamp SOX 35 or 55 W, state lit, out, broken, warming), lit windows (from routines: a lit window means someone is home, 2.1.1), shop fronts by opening hours, car headlamps moving. From them a light value per metre of ground for each of the light states by hour (5.4.2), computed at build by the formula in F4.15 and corrected per lamp state at run time. Weather scales it (his three weathers). A power cut or a broken lamp changes only the lamps affected.
3. Sound events. Each deed or noise writes an event: where, what (the act, from 2.2.4's table), how loud (its reach in metres in an open street at noon), when. Reach at night and in rain follows 2.2.4. A listener hears it if the path distance through the graph, with each opening's sound factor applied, is within the reach.

A watcher's look: is the target inside the view (an angle that narrows with distance, plus a short rear sense for movement), is the one test point in line of sight through open air or a sight-passing opening, what is the light at the target's feet, is he moving, how many people are within 2 m (the crowd rule of 2.2.3). Then a timer per watcher and target rises and falls; crossing 0.35 s gives the shape, 1.2 s the face (2.2.3, 2.2.2), and each crossing writes a slot into the watcher's memory (2.2.1), with errors drawn deterministically from poor light and distance (no chance, 2.1.1).

### 4.8 Three tests that would prove it works

1. Two lamps on Quay Street. Place two 35 W columns 34 m apart at 5 m. Pass if the computed light under a lamp, midway and on average falls inside class 3/3 to 3/2 (F4.11) and within 3.0 to 5.2 stops pool to gap (5.4.2), and if a watcher at the lamp names Frank's face at 8 m under the lamp but only his shape midway.
2. A shout through a wall. Frank breaks a drawer in a back room with the door shut; the neighbour is in the next house through a party wall. Pass if she hears it only when the path through the graph, with the wall's factor, is within the 10 m forced-cupboard reach at night (2.2.4), never by straight line, and if opening the door to the yard makes the yard's watcher hear it.
3. A glimpse that does not add up. A constable glances at Frank three times for 0.3 s each, a few seconds apart, at 20 m under a lamp. Pass if he never gets the face (the timer falls between glimpses), and if he gets it when one look lasts 1.2 s.

### 4.9 Cost to build

- Data: the place graph for the Hook is perhaps a few hundred nodes and openings, a few kilobytes. The light field at 1 m over an area of roughly 300 m by 200 m is 60,000 cells; four light states at one byte each is about 240 kB; trivial against 6 GB. Sound events live only as long as their reach takes to cross the graph.
- Time: each watcher tests targets only inside his narrowing view and only within 35 m; one ray per target; the light is a table read. Study 12's proposed caps (people unseen beyond 70 m frozen, 3.5 ms people update) still apply (8.1.1).
- Build: stage 1 for the graph (it is G14's door data) and the light field from lamp positions; stage 2 for sound through openings, the narrowing view and the falling timer; footwear by surface in stage 3. The measuring owed by BLUEPRINT-11 (how fast and how far KCD2 and RDR2 watchers see under known light) still sets the final numbers.

### 4.10 What could not be reached

- BS 5489-2 (traffic routes) and BS 5489-3 themselves: paid documents; their values came through Fotios and Robbins and TD 30/87.
- No source gave the exact 1990 lumens of a SOX lamp or a lantern's light distribution; F4.15 assumes one.
- KCD2's sight and hearing values: no public table was found in the time given; the measuring in KCD2 and RDR2 stays owed (BLUEPRINT-11).
- The original Gamasutra text of Leonard's article and Walsh's GDC 2014 video; read through the translation and the book chapter.

### 4.11 Re-check of 15 findings (seed 1104)

Drawn with Python random.Random(1104).sample over F4.01 to F4.15: all fifteen. Sources re-opened with exact-quote requests: the Blacklist chapter, The Last of Us chapter, Fotios and Robbins; F4.15 was re-run.

| Finding | Result | Fix |
|---|---|---|
| F4.01 | holds against the translation; original not reached | noted in 4.10 |
| F4.02 | holds against the translation | none |
| F4.03 | search extract only | stays unverified |
| F4.04 | holds ("we raycast to eight different bones"; "scaling linearly inside that range based on the current distance") | none |
| F4.05 | holds ("the player would be heard through walls"; the sound engine "not optimized ... some calls were insanely expensive") | wording kept |
| F4.06 | holds (10 s, 5 s; hearing "reduced for certain events by ½") | none |
| F4.07 | holds ("inversely proportional to distance"; "around 1 or 2 seconds"; "typically 60%") | none |
| F4.08 | holds ("nearly 2 min", "about 30 s", 5 m, 10 s) | none |
| F4.09 | holds | none |
| F4.10 | holds; undated | none |
| F4.11 | the 1977 groups and 34 m hold word for word; the 1989 table is ambiguous on one row (S1) | ambiguity written into F4.11; reading kept with the blueprint's C-394 |
| F4.12 | holds | none |
| F4.13 | holds as an enthusiast's timeline | none |
| F4.14 | holds for 35, 90, 135, 180 W; 55 W from a search extract | 55 W stays unverified |
| F4.15 | re-run gives the same figures | none |

Result: 1 finding given a stated ambiguity, 2 parts remain unverified and are marked, 12 hold.

## Part 5. The one record of deeds (who, what, where, when, who saw, who was told)

What this item asks: one record that every system writes a deed onto and reads from: memory, gossip, police, the Ledger, readings, the story director. What LEDGER already has: 2.2.1 (every act exposes seven slots a watcher may catch or miss: precursor, draw, act, victim, actor, flight, aftermath; talk acts too); 2.3.1 (every person's memory of what they saw, heard and were told, permanent, saved); 2.4.1 (talk along ties); 2.5.1 (the walk to tell; no mobiles in 1990); 2.6.3 statements; RT-13 Ellis's case model; G15 the police case ladder; G22 story beats read what already happened; the Ledger draft's L1 (the book holds only what Frank could know). Missing: the shared record those systems point to, and its fields.

### 5.1 Dwarf Fortress: one world history, incidents with witnesses, crimes with an accused who may be wrong

Read here from the game's own structure definitions as described by the DFHack modders (df-structures, cloned from <https://github.com/DFHack/df-structures>, last commit 611369f, 9 Nov 2026; files df.incident.xml, df.crime.xml, df.d_basics.xml, df.unit.xml, df.history.xml; read 29 Nov 2026). These are reverse-engineered names, not Bay 12's documentation.

- F5.01. An incident record holds: an id; a type (death, crime, attack, escalation, reunion, yield demand, performance, artifact, writing, gave identification, refused to identify); a list of witnesses (unit ids) and the time of the last witness; the victim (unit, and an identity block), the victim's race, entity and any item; the criminal (unit and identity block), race and entity; a facilitator; a crime id; the site, region and layer; the entity; the year and time; flags (missing announced, discovered, stale); the cause of death; a conflict level; an activity; world x, y, z; the event collection it belongs to; and an "implied incident". Source: df.incident.xml, struct "incident".
- F5.02. Each person in an incident is stored three ways: the true historical figure ("true hf of incident"), a "basic visual id", and a "historical_hfid" filled "if any witness knew actual name", plus the identities the witnesses saw. Source: df.incident.xml, struct "incident_hfid" (comments quoted as written there, attributed to Bay 12).
- F5.03. A crime record holds the real criminal and, separately, the accused; the victim; the incident; when it happened and when it was discovered; the site, entity and item; a list of witness reports (DFHack's field "witnesses"); an interrogation queue (Bay 12's name interrogation_queue_ihf, which DFHack labels "reports") and a list of those already interviewed (already_interviewed_ihf, labelled "counterintelligence", since v0.47.01); a punishment (beating, exile, death, prison months, hammer strikes) and flags (sentenced, discovered, needs trial). Each witness report holds the incident, the crime, a report type, when it happened, the witness, whom that witness accuses, and when it was reported. Report types: saw the actual incident; found the body; saw that an object was missing; saw a disturbed object; somebody admired the object; confessed; co-conspirator implicated. Sources: df.crime.xml, structs "crime" and "witness_reportst"; df.d_basics.xml, enum "witness_type" (line 1350). Crime types include murder, attempted murder, fistfight, vandalism, theft, attempted theft, robbery, kidnapping, embezzlement, treason, espionage and bribery (enum "crime_type").
- F5.04. Units carry a rumour list that points at shared world events rather than copying them (df.unit.xml, struct "rumor_infost": a vector of pointers to entity events); historical figures keep a list of secret event ids (df.history.xml, "secret_heid").
- F5.05. The world history export lists historical events, each with an id, a year, a time within the year (seconds72: 403,200 a year, 1,200 a day) and a type, with fields that depend on the type (for example hfid and site_id). Sources: Dwarf Fortress wiki, "XML dump", <https://dwarffortresswiki.org/index.php/XML_dump>, and a Russian mirror of the v0.31 page, <https://dfwk.ru/XML_dump> (both search extracts only; unverified). The wiki warns the file "can be quite large, even a gigabyte or more, especially for long-lived worlds": <https://dwarffortresswiki.org/index.php/DF2014:XML_dump> (read 29 Nov 2026). Bug reports show events with missing fields and malformed XML (dwarffortressbugtracker.com issues 3791, 11298, 13512; search extracts; unverified).

### 5.2 Crusader Kings III: memories per character, with participants, some fading

- F5.06. Since update 1.7 characters "will remember things that happened to them", from births of their children to childhood interactions; "over time some memories will fade away, while others will remain"; "For player characters and characters likely to become player characters we err on the side of keeping memories longer"; content can cite a memory ("an assassin might now actually cite a specific slight you committed against their employer") or test for a memory type; some memories are private. Source: CK3 Development Diary 105, <https://admin-forum.paradoxplaza.com/forum/developer-diary/development-diary-105-1-7-bastion-update.1540182/> (read twice 29 Nov 2026). Fields (type, participants, duration) as F2.10, unverified.

### 5.3 Comme il Faut (Prom Week): one database of social facts, queried by window

- F5.07. Every social exchange is written to the Social Facts Database with its time, a line that can be narrated from any character's point of view, and labels; rules ask whether a labelled event happened in the last N turns or ever; backstory is preloaded with negative time stamps; newer events take precedence; all events are known to all characters. Source: McCoy et al. 2014, as F3.11 (read 29 Nov 2026).

### 5.4 Red Dead Redemption 2 and Grand Theft Auto VI: a witness who must reach the law, and what the police know

- F5.08. RDR2: a witness must report; while he is on his way he shows as an eye (white if he cannot identify Arthur, red if he can); the player can stop him by threat, chase or killing; lawmen can also find a scene with no witness and investigate; the same outfit and mask as an earlier crime identifies Arthur at once. Source: RDR2.org, "Wanted System", as F3.05 (read 29 Nov 2026).
- F5.09. GTA VI (gameplay only): crimes must be witnessed and reported before police respond; people can phone the police, robbery alarms and vehicle trackers report too; a "Heat" display shows what the police hold (CCTV footage, descriptions of the characters, clothing, weapons, the getaway vehicle), and each can be countered (destroy the footage, change clothes, hide weapons, switch vehicles, split the pair); a hollow star means a crime was reported but there is no description yet. Source: Joshua Duckworth, GameRant, 8 Sep 2026, reporting Rockstar's demonstration as reported by Vice, <https://gamerant.com/gta-6-features-police-wanted-heat-systems-how-work/> (read 29 Nov 2026; secondary; the game itself was not examined).

### 5.5 Watch Dogs: Legion: memories that spread

- F5.10. Permanent memories of what the player did for or against a person, spread to that person's friends and enemies (F3.08). Source as F3.08.

### 5.6 What fits LEDGER, and what does not

Fits:
- One shared record, with each knower holding a pointer to it, not a copy (F5.04, F5.06). LEDGER's memory store (2.3.1) then holds "which deed, how I hold it", and a telling (2.4.1) passes the pointer with the teller's version.
- Who really did it, kept apart from what each witness saw and from whom the police accuse (F5.02, F5.03). This is LEDGER's 2.2.2 ladder (shape, mark, face, known) and his decision 24 (an innocent man charged for Frank's deed) in shipped data.
- Report kinds that include "saw a thing missing" and "saw a thing disturbed" (F5.03). They tie Part 1 (G13: owners notice their things) to the police case without anyone seeing the act.
- An investigation queue and an "already interviewed" list (F5.03). G15 and LH-03 (door to door) need exactly that and nothing more.
- Witnesses who must physically reach the law, visible to the player while they go (F5.08, F5.09). LEDGER already rules the walk as the timer (2.5.1).
- What the police hold, as separate description pieces the player can undo (F5.09). This is G11's mark slots held by the station (2.3.1 says the station keeps every description).
- Labels and windows for queries (F5.07): "a cruel deed against Kevin in the last week" is how readings and the story director ask.

Does not fit:
- All facts known to all (F5.07): breaks law 1.
- A Heat display that shows the player what the police know (F5.09): G24 says nothing shows what others know or think. In LEDGER the player learns what the police hold only through what Frank could learn (a bought man, a solicitor, the paper, a constable's question), written into the Ledger (L1).
- A history so large it runs to a gigabyte (F5.05): LEDGER records only deeds somebody holds (see below), for about seven game weeks.
- Memories that fade by type for everyone (F5.06): LEDGER's memory is permanent (2.3.1); what fades is talk (2.4.2) and readings for those with nothing new (G26).

### 5.7 Proposed data shape

Three tables, the first one shared.

1. Deeds (append only; never edited, so a replay or a save cannot disagree with itself).
- deed_id; kind (from one list of acts: a blow, a theft, a lift, a plant, a threat, a promise, a lie, a payment, a gift, a fire, a killing, a telling, an arrest; talk acts are deeds, G01, G25); when (game day and minute); where (a node of the place graph, Part 4, and a spot); actor (the true person); helpers (who carried it out on whose order: R10, anything Frank can do he can order); targets (people); things (thing ids, Part 1); outcome (who won, yielded or ran, G19; damage done); manner (restraint and cruelty, GV-06; the five reading labels, Part 3); part of (a job or story beat id, like Dwarf Fortress's event collections); caused by (an earlier deed, for chains such as a leak and the beating it brings).
- first_hand: the people who caught any slot at the time, written once by the sight and sound map (Part 4). It is an index for the police and the director; it is never shown and never used by a person who is not on it.

2. Holdings (one row per person per deed they hold; this is the memory store of 2.3.1).
- person, deed_id; how (saw, with which of the seven slots; heard, with what; told, by whom; read, in the paper; found, a body or a missing thing); the actor as this person holds him (the 2.2.2 ladder: a shape, a man in a donkey jacket, a face, Frank by name; or wrong: Darren); the version (which slots it carries, and any wrong or borrowed details, G12); confidence (2.4.1's strength); when learned.

3. Cases (the police; G15, RT-13).
- case_id, deed_id; accused (may differ from the actor, decision 24); reports (person, kind: saw it, found the body, saw a thing missing, saw a thing disturbed, confessed, named by another; whom they name; when reported, which is when the walk of 2.5.1 ended); to be asked and already asked (LH-03); stage on the ladder (G15).

How it stays small: a deed is written only if someone holds it (a kept person, Frank, or a crowd extra who then becomes kept by RT2-10). Deeds of the unkept crowd among themselves are not recorded, as Dwarf Fortress does not record ordinary items (Part 1). Every other system writes a pointer: a thing's history (Part 1), a tie's causes (Part 2), a reading's sums (Part 3), the Ledger's notes (L1, from Frank's own holdings only), a story beat's conditions (G22).

### 5.8 Three tests that would prove it works

1. The wrong man. Frank robs a till in a donkey jacket at dusk; Mrs Agar sees a man in a donkey jacket at 15 m (a mark, not a face) and has seen Darren in one. Pass if her holding names a donkey jacket, her report to the station names Darren, the case's accused is Darren while the deed's actor stays Frank, and Frank's Ledger shows only what Frank could know of it.
2. The missing thing. Nobody sees Frank take the office cash box. Pass if Sheila's holding is "found: the box is missing", her report kind is "saw a thing missing" with nobody named, the case opens with no accused, and gossip carries "Mickey's box went" with no actor.
3. The story reads the world. The beat "Ellis reads the line back" asks whether Ellis holds the yard deed in any form. Pass if the director answers from Ellis's holdings alone, a seeded week gives the same answer watched or unwatched (2.1.3), and the answer survives save and load at random moments (2.3.1's SaveChaos).

### 5.9 Cost to build

- Data: a deed row about 64 bytes with a few helpers and targets; if Frank and the kept town make 200 recorded deeds a game day, seven weeks is about 10,000 deeds, about 640 kB. A holding row about 16 bytes; at 20 holders per deed on average, 200,000 rows, about 3.2 MB. Both far inside the budget; both save as plain tables.
- Time: writing a deed is one append; writing holdings happens when sight, sound or talk already runs; queries by window (Part 3, the director) scan a person's holdings, a few thousand rows at most.
- Build: stage 1, because memory, gossip, police, the Ledger and the readings all point at it; it replaces any per-system log. Reuse: 2.2.1, 2.3.1, 2.4.1, 2.5.1, G15, RT-13, L1, G22.

### 5.10 What could not be reached

- The Dwarf Fortress wiki's Legends page (refused by its robots rule); the export's fields come from the structure files and search extracts.
- No primary source on how RDR2 or GTA VI store a witness's knowledge internally; only the behaviour as described by Rockstar's demonstration and guides.
- GTA VI was not played or measured; nothing of its story is used.

### 5.11 Re-check of 15 findings (seed 1105)

Part 5 has 10 numbered findings, so all 10 were re-checked, and five more were drawn with the same seed from the LEDGER claims it leans on. The Dwarf Fortress structure files were grepped again (a measurement, not a reading); the LEDGER claims were checked in the zip.

| Finding | Result | Fix |
|---|---|---|
| F5.01 | holds (struct "incident" fields re-listed) | none |
| F5.02 | holds (comments "true hf of incident", "basic visual id", "if any witness knew actual name") | none |
| F5.03 | holds in substance; the field labels were loose: DFHack calls the interrogation queue "reports" and the interviewed list "counterintelligence" | both names written in |
| F5.04 | holds ("rumor_infost", "secret_heid") | none |
| F5.05 | the field list rests on search extracts; the size warning was read | field list stays unverified |
| F5.06 | holds (quotes re-read) | none |
| F5.07 | holds (paper) | none |
| F5.08 | holds | none |
| F5.09 | holds as GameRant's report of Rockstar's demonstration | none |
| F5.10 | holds (as F3.08) | none |
| 2.3.1 (the station keeps every description) | holds in BLUEPRINT-02 2.3.1 | none |
| G24 (nothing shows what others know) | holds in BLUEPRINT-12 | none |
| RT2-10 (a crowd extra who catches a slot becomes kept) | holds | none |
| L1 (the book holds only what Frank could know) | holds in the Ledger draft v2 | none |
| 2.2.1 (seven slots) | holds | none |

Result: 1 finding's labels corrected, 1 remains partly unverified and is marked, 13 hold.

## Part 6. Levels of detail for a growing world

What this item asks: full memory and routines for the people who matter, a lighter level for the crowd, the cost per person and per deed, and nothing tied to the Hook's size (the game grows to more districts later). What LEDGER already has: 119 people files, of which the story uses 55 (CAST-CHANGES); about thirty regulars (2.11.1); 2.1.1 routines (places within about 200 m, a 120 s game hour, no chance); 2.1.2 the unnamed crowd by clock windows (Quay Street's parade 12 to 20 at busy hours, 0 to 2 in the small hours); 2.1.3 unseen people keep the same rules and a seeded week plays the same watched or unwatched; RT2-10 a crowd extra who catches a slot becomes kept, and after seven game days with no open matter lives at the soft edge; 8.1.1 Study 12's proposed caps (freeze people unseen for 3 s beyond 70 m, never within 10 m; 3 ms for animation; a people update near 3.5 ms; none adopted). Missing: named levels, what each keeps, when people move between them, and the cost.

### 6.1 Kingdom Come: Deliverance 1 and 2: thousands of routines, a level of detail the scripts do not see

- F6.01. KCD2 "quadruples the number of NPCs on the map to nearly 2400" and puts about half in one city; NPCs keep daily routines and react to the player's deeds "even when the player is long gone"; the talk covered the level of detail of the AI simulation from KCD1 to KCD2, keeping frame time and memory low "while keeping the scripting interface as unaware of LODs as possible", threads, moving standard logic into code and knowing what can be stripped in each case. Source: GDC 2026 session page, Petr Smrcek (Warhorse), "Supporting Thousands of NPCs in Kingdom Come: Deliverance and Kingdom Come: Deliverance II", 10 Mar 2026, <https://schedule.gdconf.com/session/supporting-thousands-of-npcs-in-kingdom-come-deliverance-kingdom-come-deliverance-ii/915120> (read 29 Nov 2026; the abstract only; the talk is on GDC Vault, not watched). KCD1 had about 550 persistent characters (GamesRadar report of a GDC interview with Matej Marko; search extract only; unverified).
- F6.02. Warhorse's own paper on its AI system: NPCs follow a "daycycle" that quests may change but keep basic (sleep at night); behaviours are specific (a fixed workplace) or general (pastimes anywhere in the area); "smart areas" (a pub, a field, a city) form a hierarchy and send NPCs to places without hard-coded spots; most "smart objects" (benches, doors) have no brain of their own. The AI budget was up to 5 ms a frame on one core for all NPCs, path-finding included; measured under 1 ms with 30 complex NPCs and under 2 ms with 300 simple ones; smart objects with brains were the bottleneck, so fewer got brains and those updated less often; the paper treats simulating only the NPCs in the player's direct sight ("might be a few dozen") as a case it had to go beyond. Source: Černý, Plch, Marko, Gemrot, Ondráček, Brom, "Using Behavior Objects to Manage Complexity in Virtual Worlds", IEEE TCIAIG 2017, arXiv 1508.00377, <https://arxiv.org/pdf/1508.00377.pdf> (read 29 Nov 2026; the paper calls the game "an upcoming AAA open-world game" with Warhorse and never names it; it describes no LOD system).

### 6.2 Watch Dogs: Legion: three tiers, promotion by interaction, cycling out

- F6.03. Three tiers: people spawned and animated on screen ("hundreds" in the active set); a "fully uprezzed" layer for everyone the player has added to his database or cast in a mission; and a lighter stored layer for people met only in passing and relatives of uprezzed people. Most citizens are deleted once the player moves away and ignores them; a citizen is uprezzed when the player interacts with him or does something that catches his attention, and his involved friends and family come up with him; older ones the player has not engaged eventually cycle out. Schedules fill a 24-hour day and repeat until something changes; a hospital stay changes a person's schedule and his circle's; the game day is not 24 hours, so the team had to make sure people could physically reach their scheduled places. Source: Tommy Thompson, Game Developer, 9 Dec 2020, as F3.08 (read 29 Nov 2026).
- F6.04. The background knowledge base "Census" fills in a plausible life from a few tags (job sets a workplace, income a home, then hobbies, ties and activities), and can start from what a person is doing now rather than from his job, to avoid stereotypes. Same source.

### 6.3 Dwarf Fortress: historical figures against everyone else

- F6.05. A creature is a historical figure if it has a figure id; "Everything else is abstracted, forgotten, or generated on demand." In world generation only a small share of each site's people (mainly nobles and their entourage, villains, megabeasts) are tracked; the limit is a world setting that also culls unimportant figures. In fortress mode every citizen becomes one on arrival; wildlife only when named (by killing a dwarf); in adventure mode any named person the player meets. Ordinary units keep nothing: generated when explored and gone when the player leaves; an unnamed person "knows nothing of your deeds unless you tell them". Figures off the local map are kept as history and re-created as units when the map loads. Source: Dwarf Fortress wiki, "Historical figure", <https://dwarffortresswiki.org/index.php/Historical_figure> (read 29 Nov 2026; no performance figures on the page).

### 6.4 Red Dead Redemption 2, Hitman, Cyberpunk 2077: scale and crowds

- F6.06. RDR2: "over 1,000" NPCs and "around 1,000 unique actors", each NPC with "his own unique personality and mood state"; those who witnessed the player's good or bad deeds greet him accordingly. Source: RDR2.org, "Nonplayable Characters", <https://www.rdr2.org/wiki/nonplayable-characters-npcs/> (read 29 Nov 2026; a fan site). Dan Houser to Vulture: a 60-hour story, 500,000 lines of dialogue, 300,000 animations, 1,200 actors (500 motion capture, 700 voice). Source: GamesRadar, 15 Oct 2018, <https://www.gamesradar.com/red-dead-redemption-2-has-a-60-hour-story-500000-lines-of-dialogue> (read 29 Nov 2026).
- F6.07. Hitman's Paris level: over 300 unique NPCs active at once, against 40 to 50 at most in Absolution's busiest checkpoints (F4.10).
- F6.08. Cyberpunk 2077's crowds respond to time of day, events, danger and weather, and the studio wanted crowds "wherever it makes sense" rather than everywhere (eip.gg, reporting a community interview with Philipp Weber; search extract only; unverified). A hidden "Astonishing" traffic density setting exists in the game's files and is unlocked by a mod (Shazoo, 25 Jun 2026; search extract only; unverified). No CD Projekt technical talk on its crowd was found.

### 6.5 What players praise and what they call broken

- Praise: people with lives that go on unwatched (KCD2, F6.01; RDR2's NPCs who "lead interesting lives", PC Gamer, search extract only; unverified); a recruit whose history includes the player (F3.09).
- Complaints: Legion's people feel interchangeable (F3.09, unverified); Cyberpunk's early streets looked empty (Steam thread on population density, app 1091500; search extract only; unverified); Dwarf Fortress worlds slow and swell as history grows (F5.05's gigabyte export).

### 6.6 What fits LEDGER, and what does not

Fits:
- Levels the rules do not see (F6.01). LEDGER's 2.1.3 already demands that a week plays the same watched or not; the only way levels can exist is if they change cost, never outcome.
- Promotion by contact, with the people tied to the promoted one coming along (F6.03, F6.05). This is RT2-10, extended: a crowd extra who catches a slot becomes kept; his household and workmates become kept only when a deed or a question reaches them.
- Places that send people, rather than people who carry every place (F6.02). LEDGER's routine places with caps and owners (2.1.1) are the same idea; the caff, the dock gate and the launderette are places that hold a pastime.
- Ordinary people who know nothing unless told (F6.05). Law 1 as a cost saving: the crowd holds nothing, so it costs nothing until it sees.
- A budget stated in milliseconds per frame on one core (F6.02). It matches the shape of Study 12's proposed 3.5 ms people update.

Does not fit:
- Deleting people the player has dealt with (F6.03's cycling out): breaks 2.3.1 and RT2-10; LEDGER moves them to the soft edge and keeps them.
- Lives filled in from stereotypes by job (F6.04): Legion's own team worked against it; LEDGER writes its named people by hand (G09) and gives kept extras only a face, a coat, a home and a routine.
- Thousands of people in one city (F6.01): LEDGER's Hook is small by ruling (decision 19, no new places); the levels matter for growth to more districts, not for the Hook today.

### 6.7 Proposed data shape

Three levels, one rule set, chosen per person by what that person holds and who holds him, never by where the camera is.

- Level 1, the cast. Everyone named in people data (119 today, whatever number later). Keeps: routine (2.1.1), temper (2.14), ties (Part 2), holdings (Part 5), reading of Frank (Part 3), things carried and owned (Part 1). Ticked by the town code in every district at the routine's resolution (a place per game hour), whether seen or not (2.1.3); walked and animated only when within sight of Frank.
- Level 2, the kept. A crowd extra who caught a slot (RT2-10), and anyone a deed or a question reaches later (a household member asked by the police, a workmate told). Keeps: a fixed face, coat and marks (G11), a home, a routine drawn from the clock windows, holdings of only what he holds, a temper drawn once from a fixed seed so replays agree, ties only to home and work. Ticked like level 1, at the place-per-hour resolution. After seven game days with no open matter he lives at the soft edge (RT2-10, already ruled) and still answers the police.
- Level 3, the crowd. Unnamed, by clock windows per place (2.1.2), made from a seed per place and hour, present only within sight of Frank, never saved, holding nothing. Any slot caught moves him to level 2 on the spot.

Growth. A new district brings its own level 1 people, its own clock windows and its own places; nothing in the rules counts the Hook. A level 1 person whose routine crosses districts is ticked in whichever district his routine names for that hour. The cost grows with the number of kept people and deeds, not with the map's area.

### 6.8 Three tests that would prove it works

1. Watched or not. Run a seeded week twice, once with Frank in the office all week and once with Frank walking the Hook. Pass if every level 1 and level 2 person ends the week in the same place with the same holdings, ties and readings (2.1.3's standard), and the frame budget holds on the walk.
2. Promotion and the soft edge. A woman in the crowd sees Frank lift a wallet at 10 m. Pass if she becomes level 2 at once with a fixed face and home, is found at her routine place the next day, can be asked by the constable on day 3 and, after seven game days with no open matter, lives at the soft edge and is still found by the police.
3. A second district. Add a test district of 40 level 1 people and its crowd windows. Pass if memory and town-tick time rise in proportion to people and deeds, the Hook's behaviour is unchanged deed for deed, and a level 1 person who works in one district and drinks tea in the other keeps one set of holdings.

### 6.9 Cost per person and per deed

Figures computed from the shapes in Parts 1 to 5 (sizes are estimates of a packed table, to be measured on the C# Core):

| Item | Each | Today (Hook) | Notes |
|---|---|---|---|
| Level 1 person | about 9 kB (routine 0.1 kB, temper and reading 0.02 kB, 8 ties with causes 0.7 kB, 500 holdings at 16 B 8 kB) | 119 people, about 1.1 MB | holdings dominate |
| Level 2 person | about 0.4 kB (face, coat, home, routine 0.1 kB; 20 holdings 0.3 kB) | a few hundred by week 7, under 0.2 MB | grows with Frank's public deeds |
| Level 3 person | nothing saved; on-screen animation only | 4 to 10 in frame at busy hours (GD-02) | Study 12's 3 ms animation cap |
| Deed | about 64 B plus 16 B per holder | about 10,000 deeds, about 3.8 MB with holders | Part 5 |
| Thing | about 40 B; kept things more | about 2,000, about 0.1 MB | Part 1 |
| Light field | 1 B per m² per light state | about 0.25 MB | Part 4 |

Time: the town tick runs every 6 game minutes, which under the 120 s game hour is every 12 real seconds (2.4.1, 2.1.1); level 1 and 2 people are moved one routine step and talk passes among those in the same place; at 119 plus a few hundred people that is a few thousand pair checks per tick, far below KCD's measured 2 ms for 300 simple NPCs per frame (F6.02), since LEDGER does it once per 12 s, not per frame. Build: stage 1 names the three levels and the promotion rule (RT2-10 is already ruled); stage 2 the district boundary; the measured cost goes into the budget table (8.1.1) at the first PC build.

### 6.10 What could not be reached

- Warhorse's GDC 2026 talk itself (video on GDC Vault) and Ubisoft's Legion talks; read through the abstract and an interview.
- Any CD Projekt or Rockstar technical source on crowd levels of detail; Cyberpunk and RDR2 figures are from fan sites and press.

### 6.11 Re-check of 15 findings (seed 1106)

Part 6 has 8 numbered findings, so all 8 were re-checked, and seven more were drawn with the same seed from the figures it leans on. Sources re-opened with exact-quote requests: the Warhorse paper and the Legion interview; LEDGER figures checked in the zip.

| Finding | Result | Fix |
|---|---|---|
| F6.01 | holds against the abstract; KCD1's 550 is a search extract | 550 stays unverified |
| F6.02 | budget and timings hold word for word ("up to 5 ms per frame (100 - 150 ms per second) on a single core"; "less than 1 ms ... 30 complex NPCs"; "less than 2 ms with 300 simple NPCs"); the "few dozen" sentence is hypothetical in the paper, not a statement that only they choose actions | rewritten to the paper's meaning |
| F6.03 | holds (three layers, "will also promote their personal connections", "eventually cycle out older characters") | none |
| F6.04 | holds | none |
| F6.05 | holds | none |
| F6.06 | holds (fan site and dated press) | none |
| F6.07 | holds (as F4.10) | none |
| F6.08 | search extracts only | stays unverified |
| RT2-10 (seven days, soft edge) | holds | none |
| F4.10 (Hitman 300) | holds | none |
| 8.1.1 (Study 12: unseen 3 s beyond 70 m) | holds | none |
| decision 19 (no new places) | holds (G21) | none |
| 2.1.2 (Quay Street 12 to 20 at busy hours) | holds | none |
| 2.4.1 (talk every 6 game minutes) | holds | none |
| 2.11.1 (thirty regulars) | holds | none |

Result: 1 finding corrected to its source's meaning, 2 remain unverified and are marked, 12 hold. A wording slip in 6.6 (a place named that the content rule bans) was also removed.

## Cross-cutting findings

- Five of the six items rest on the same two tables: things and deeds. Ties' causes, readings, things' histories and police cases are all pointers into the deed record; the sight and sound map is what writes holdings. Building the deed record first (stage 1) removes the need for per-system logs.
- Every shipped game that showed the player what others know (RDR2's eye, GTA VI's Heat icons, Blacklist's growing marker) did it for fairness. LEDGER's G24 forbids showing what others know; its fairness instead comes from the 0.8 s warning, the visible walk to tell (2.5.1), the light the player can see, and the Ledger's notes of what Frank could know. This is a real difference and worth stating to the design pass.
- The recurring fault in shipped systems is a hidden number that players cannot read and cannot argue with (Skyrim's permanent stolen flag, KCD2's fade timer, Dishonored's 20%, RDR2's honour slider). LEDGER's shapes keep the truth in people's holdings, which the player can reach through talk.

## What could not be reached across the job

- Wikis that refused the fetch tool: UESP's main site, the KCD and Red Dead fandom wikis, the Nexus modding wiki, Nexus KCD2 mod pages, the CK3 modding pages, the Dwarf Fortress Legends page, kingdomcome2mods.com.
- Video talks (GDC Vault, YouTube): Hoge 2018, de Plater 2015, Walsh 2014, Smrcek 2026, Neurath's interview; read through reports, abstracts and book chapters.
- Paid standards: BS 5489-2 and -3 themselves.
- No game was played or measured; the light figures in F4.15 and the costs in 6.9 are calculations, not measurements.

## Summary table

| Item | Best method found | Games and sources it rests on | Proposed shape in one line | Open questions |
|---|---|---|---|---|
| 1. Objects with owners and facts (G13) | Each thing its own id; owner on the thing, falling back to the place; history kept only for things a deed has touched; "stolen" never a flag, always a fact people hold | Oblivion and Skyrim (reference id, cell owner); KCD1 and 2 (suspicion by price, fame, distance, owner's kin); Dwarf Fortress (artefacts only keep histories) | thing: id, kind, owner, where (one chain: worn, carried slot, container, car boot, spot, water, destroyed), up to three marks, value band, state; kept things add a list of deed ids | How many marks a plain thing may carry before every carton becomes traceable; whether the estate of the dead is a person in the data or a rule on kin ties |
| 2. Ties typed as data (G08) | A directed tie with a kind and a strength; feeling read as a base by kind plus a sum of remembered causes; grudges never fade; the killer of kin carries fixed hatred from all kin | RimWorld (opinion as dated causes; killer minus 80); CK3 (typed relations, memories with participants); Dwarf Fortress (typed ties, 50-tie cap, grudges kept, one-sided); Shadow of Mordor and War (per-orc memory; criticised for remembering only violence) | tie: from, to, kind (kin with sub-kind, courting, friend, workmate, crew, neighbour, regular, rival, faction), strength, met (routine or message), causes (deed ids with sign, size, cooling) | Whether regard should move into ties.json as the tie to Frank (proposed) or stay its own state; how many ties per person before gossip cost matters |
| 3. Reputation per person (G26) | A value per person built only from deeds that person holds, each deed carrying labels; groups and places summed on demand; reasons kept with the reading | KCD1 (per NPC, summed by group and settlement); Versu (evaluations with value and explanation); Comme il Faut (labelled deeds queried by window); Legion and Mordor (per-person memory); Dishonored and RDR2 as what not to do (hidden global totals) | each deed: five labels (feared, trusted, quiet, cruel, generous) from minus 2 to plus 2, set by rule; each person: a cached five-word reading and the date of the newest deed, rebuilt from holdings | The exact label rules per deed kind, weighted by the victim's standing; whether the director may read group sums |
| 4. One sight and sound map (G12) | Light sampled at the target from real lamp positions; a view that narrows with distance plus a short rear sense; one test point; a timer that rises and falls; sound by path through rooms and openings, never straight through walls | Thief (target visibility, several cones, capacitor decay); Splinter Cell: Blacklist (coffin shape, distance-scaled timer, sound by choke path); The Last of Us (angle inverse to distance, one point, 1 to 2 s); Hitman (those who should know the wearer); BS 5489-3:1977 and 1989, TD 30/87, Philips SOX data | place graph (nodes with surface; openings with state and sight and sound factors), a light field per metre per light state from lamps, windows, shop fronts, headlamps; sound events with reach, heard by path distance | Final watcher numbers still owe the KCD2 and RDR2 measuring; main-road lamp (low or high pressure sodium) for the dock road; 1990 lamp lumens and a real lantern distribution |
| 5. One record of deeds | One append-only deed table that every system points to; each person holds pointers with his own version; the police case keeps the accused apart from the actor | Dwarf Fortress (incidents with witnesses and a true, visual and named identity; crimes with accused, witness reports of seven kinds, interrogation queue); CK3 memories; Comme il Faut's social facts database; RDR2 and GTA VI witnesses who must reach the law | deed: id, kind, when, where, actor, helpers, targets, things, outcome, manner and labels, part of, caused by, first-hand index; holding: person, deed, how, actor as held, version, confidence, when; case: deed, accused, reports, to ask, asked, stage | How much of a told version's error is stored against computed at telling; whether first_hand is needed or the holdings suffice |
| 6. Levels of detail for a growing world | Levels the rules do not see: full cast, kept people promoted by contact, a crowd that holds nothing; nothing deleted that someone holds; cost grows with people and deeds, not map area | KCD1 and 2 (thousands of routines, LOD hidden from scripts, 5 ms budget, measured 1 to 2 ms); Watch Dogs: Legion (three tiers, promotion with family and friends); Dwarf Fortress (historical figures against generated units) | level 1 cast (routine, temper, ties, holdings, reading, things), level 2 kept (face, coat, home, routine, holdings, seeded temper), level 3 crowd (seeded by place and hour, never saved); districts as containers | Whether level 2 people need any ties beyond home and work; the measured per-person cost on the C# Core; the soft edge's place once a second district exists |
