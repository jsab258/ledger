# canon.md: world facts that outrank everything

STATUS: APPROVED 2026-08-31 by Jafar, with rulings recorded in
ledger-v2/respec/decision-register/D8 and D9. This outranks every document and
agent; violating it in content is a gate failure (`tools/canon-gate.py
--corpus`, era and brands, over content/, ledger/Assets/Scripts and
production/specs).

A ruling that changes canon edits canon in the same batch (Jafar,
2026-09-16). A DECIDED record whose subject is a world fact names the
canon lines it changes, and canon cites the record at those lines.

## Game
- LEDGER: open-town crime sim and social RPG. Single player, PC first.
- Third-person, never first-person. PC only, on Windows. (Jafar, 2026-09-24,
  after an audit prompt wrongly called it first-person.)
- Town: Meridian, a fictional port town at the mouth of the Medway in Kent, across from
  Sheerness, on the south-east coast of England (Jafar, 1 January 2027;
  31 December 2026: "A but do it properly and thoroughly"; before that only "British",
  and northern in the blueprint). One map, seven districts:
  the Hook (old port, Mickey's, the player's minicab office), Copper Row (market quarter), the Exchange
  (offices, lawyers), the Parade (nightlife), Fairview (residential hills), Ironside
  (industrial), Gullwing (faded resort waterfront).
- The docks are the Hook's working waterfront (Jafar, 19 November 2026,
  his ruling on the audit, L1).
- Streets minted: Quay Street, Weighhouse Lane, Tannery Row.
- Street districts, minted 2026-09-02 by the director on delegated authority,
  struck on sight if Jafar disagrees: Quay Street is in the Hook, Weighhouse
  Lane in Copper Row, Tannery Row in Ironside.
- THE BUILT STREET IS QUAY STREET, IN THE HOOK, and Mickey's stands on it.
  Ruled by Jafar 2026-09-08, option C, after a director briefly moved Mickey's
  to the Parade and canon contradicted itself for one commit. The 593 pieces
  keep their `east_parade_*` identifiers: those are ASSET NAMES minted before
  the street had a district and they carry no claim about where it is. Renaming
  them would break the bill of materials, the golden rows and every verdict key
  that has ever named a piece, for nothing. Canon and the atlas agree: one
  street, Quay Street, the Hook, the player's minicab office on it.
- QUAY STREET'S THREE SIDES, ruled by Jafar 2026-09-22 so nobody has to ask again:
  the east side is the six-bay parade; the WEST BLOCK ACROSS FROM THE NORTH HALF
  OF THE PARADE carries shops; the WEST BLOCK ACROSS FROM MICKEY'S, at the
  quay end of the street, is plain terraces. REWORDED 2026-09-23 by Jafar's
  decision 8 (a), to say where the shop block actually is; nothing was
  rebuilt. The words of 22 September called the shop block "the near west
  block, by the cab office", which pointed at the other block once the hook
  camera moved to the quay end.
- MICKEY'S IS A MINICAB OFFICE (D19, decided 2026-09-14, supersedes
  D15's pub; D15's siting on Quay Street stands). Its information room
  is the business: a book of every fare, a radio nobody can help
  overhearing, a yard with two escapes, a rank outside. Other pubs
  remain as buildings on the street, boarded or serving food, never
  entered for drink.
- Graffiti tags, minted 2026-09-02 (Jafar delegated the naming to the studio
  on 2 September): TANNER (Ironside), SNIDE (Copper Row), GULL (Gullwing),
  QUAY FIRM (the Hook), PARADE RATS (the Parade). Wall names, not any of the
  three rival organisations; reasoning in
  game-design/canon-proposal-graffiti-crews.md.

## Era
- Late 1980s to early 1990s. Working window 1988 to 1992.
- Late-analog: landlines, phone boxes, answering machines, pagers for dealers and
  fixers, cash and paper. CCTV rare: the bank, and a second site that is
  Jafar's to name (the off-licence was struck 2026-09-10 under D18 and
  nothing was minted in its place), tape recycled weekly. One camcorder in
  town, a rare witness type. No internet, no mobiles in ordinary pockets.
- Any 1950s or 1970s framing is wrong, corrected on sight. Both drifts have happened.

## Tone
- Grounded noir. Comedy: dry British wit plus seaside-postcard smut, sparingly, so
  the noir holds. Tabloid and Viz-adjacent flavour. Never GTA-style American satire.
- Visual target (Jafar, 22 December 2026, in place of "wet, overcast, grimy
  Britain" with grime as the strategy): photoreal Britain, October 1990,
  beautifully photographed: cold, wet and often grey, with light you can see,
  strong contrast and rich, quiet colours. Old and worn, never filthy.
  References for the look alone: Fargo and Peaky Blinders. The bar is the Meridian Test (D8, D9); GTA V PS3 is
  retired as a reference bar.

## Premise and cast (the baseline: Jafar, 2026-09-28, OPEN 2)
- Player: Frank Nowak, 32, son of a Polish post-war settler and a British
  mother, Mickey's sister (renamed from Tom by Jafar, 24 November 2026, his pick
  relayed by advisor 348: Tom and Tommy echoed another crime game's hero; the
  internal id may stay tom, never seen or heard),
  arriving with one suitcase and a letter. His uncle Mickey (Michael Suddaby)
  has died and left him Mickey's, a minicab office in the Hook (D19), plus a half-dead criminal
  outfit and a book of uncollectable debts. Frank has never been to the Hook: he is a stranger
  to everyone there, known only as Mickey's nephew by name (Jafar, 2026-09-23).
  His life before the Hook is left unsaid: he never tells (Jafar, 2026-09-28).
  Two or three people may ask (DS Ellis, Alison Sedman and Ada Vane), and he
  turns it aside: spells his name, turns the question back, or counts
  something (Jafar, 1 December 2026, his decision 2 for the story round,
  replacing "nobody in the game asks"; production/lane/story/STORY-ROUND-2026-12.md).
- Inherited loyalists: Ron Kirby (old muscle, 58, a docker until 1989, kept on
  by Mickey for the door and the rank), Sheila Dunn (the bookkeeper, 53, at
  Mickey's since she was 22).
- Three rival organisations: the old-money machine (corruption and lawyers, head
  Geoffrey Agar), the dockside syndicate (muscle and smuggling, head Maureen Jensen,
  called the Widow), the new crew (flashy and reckless, head Danny Cammack).
- Detective: DS Carol Ellis. Day-life ring: Darren Milner (25, the street hustler),
  Ada, June Suddaby (Mickey's estranged daughter), Father Brendan Walsh (the
  Irish-born parish priest), Alison Sedman (journalist love interest), Philip
  Danby (teacher, a friend, never a love interest: Jafar, 30 November 2026), the Fixer, Keith Garbutt (broker between all
  three rivals). Ada was never a teacher (Jafar, 2026-09-28).
- The story frame (Jafar, 24 November 2026, advisor 348): the main opponent is
  Danny Cammack, who once drove Mickey's own car (car two, the key he never
  gave back); the big loss: Ron walks in at the night between only if the bond
  holds (Frank kept faith: lessons, no betrayal), else, or with Ron dead, the
  line falls on Frank himself, no stand-in (Jafar, 29 November 2026); Ron goes
  quiet after it on every path, and if Frank took the pen for him, an amends
  lets him name the buildings again in the last week; the Landing's first gun
  fires on every path, who is hit following the night, and the old man still
  dies of his chest before Grace's, if play has not killed him first
  (29 November; advisor 416, 30 November);
  the ending counts Ron and Sheila as friends too; Mickey's envelope holds a
  copy of the night's fares.
- What the town calls you reads out your standing: the new owner, then Nowak, then
  Frank, then Frankie (Jafar, 24 November 2026; was Tom, then Tommy). The gate is knowing, not liking. Sheila is the one exception
  (Jafar, 2026-09-29): she withholds his name until she trusts him, as she
  promised Mickey she would size up whoever inherited.
- NAMES, ruled by Jafar 2026-09-24 (DECISIONS, the casting research's renames):
  Lena became Sheila Dunn, Rocco Ron Kirby, Sam Darren Milner, Mara Carol Ellis,
  Aldous Vane Geoffrey Agar, Sera Kest Maureen Jensen, Noor Alison Sedman, Elias
  Philip Danby, Danny Ro Danny Cammack, Tom Novak Tom Nowak, and the last rung
  Toma Tommy. Mickey's, Ada and June are kept. Ruled 2026-09-28 on the town
  page: Father Emil became Father Brendan Walsh (Father Walsh to the street),
  the Fixer is Keith Garbutt, and June's surname is her father's, Suddaby.
  Ruled 2026-11-24 (advisor 348): Tom Nowak became Frank Nowak and the last
  rung Tommy became Frankie; Tom and Tommy are gone everywhere players see or
  hear. The old names survive only as
  internal ids (lena, rocco, sam and the rest), like the east_parade_* asset
  names: identifiers, never what the player sees or hears.

## The content rule (D18, permanent)

APPROVED 2026-09-10 by Jafar, recorded at
ledger-v2/respec/decision-register/D18-content-rule.md, which extends D17.
This is a RULE, not a note: it governs what may exist in this work at all, in
image and in speech, and it voids decisions already taken.

- Alcohol and gambling are out ENTIRELY: never shown, served, drunk or spoken
  of, in image or speech. PUBS MAY EXIST AS PLACES. What the pub is for
  without drink is a design task, not a subtraction.
- Tobacco stays.
- Violence stays, including blood and light gore. No torture and no cruelty
  as spectacle.
- Killing is possible, rare, permanent, and the town remembers it forever.
- Cars (his pick, 18 Nov 2026, 22:07, keeping his July answer): a car can knock
  a person down and hurt them badly, and never kills; only the player's car can
  strike anybody, AI drivers always brake for people. Then the choice: stop and
  help, or drive off and be chased as a hit-and-run.
- Full period swearing is allowed. NO SLURS OF ANY KIND.
- Drugs exist as an off-screen economy other people run: never shown, never
  used, never a player verb.
- No prostitution and no sexual content. Seaside-postcard innuendo under Tone
  is not sexual content and stays.
- NO CHILDREN ANYWHERE: none rendered, none in the crowd, none in dialogue or
  image prompts. THE SCHOOL STANDS CLOSED for the game's window; the building
  is there and nobody is in it.
- Racism and sectarianism may exist as FACTS ABOUT CHARACTERS, never voiced
  as slurs, never rewarded.
- Religion is present as part of life, never mocked, never a mechanic.
- Police are corruptible as individuals, never as a thesis.

Enforced at six sites: this rule; every image spec's content clause; the
word-list gate `tools/content-gate.py` over dialogue and spoken lines; crowd
generation, which is the one site that is code; the brand bible; and the
ANIMATION LIBRARY, walked by clip name and slot name by that same gate. The
sixth was added 2026-09-21 after a drinking clip and a bartending clip were
found live under D17, having survived because all five earlier sites read
TEXT and a clip is a file name. This count is a D43 correction applied on
landing, not a change to the rule itself. Half of
this rule permits a FACT and forbids the DEPICTION or the REWARD, and no word
list can read intent: `python3 tools/content-gate.py --enforceable` prints
which clauses the gate checks and which it does not claim to.

## The moat (unchangeable)
- Every act exposes seven perceivable slots.
- Five-rung identification ladder; the top rung, recognition, is gated by
  relationship, never by distance and light alone.
- Permanent per-NPC memory. Nothing is ever wiped; remediation is behavioral.
- Gossip spreads through schedule intersections.
- Live LLM conversations with per-character memory and local voice.
- Deterministic Core decides every outcome the player feels. LLMs classify, never
  adjudicate.

## Pillar: verbs first, talk as the consequence (Jafar, 18 November 2026)
- The player mostly acts: jobs done with the hands, break-ins, fights,
  driving, working the street. The living town watches and reacts. Talk is
  where the consequences surface and how they are dealt with; the Ledger
  keeps track. Talk stays the moat, never the main thing the player does.
- Targets (Study 2 and the player study): about ten distinct activities per
  thirty minutes; nothing new for at most about five minutes; talk well
  under half of play time.
- Enforced by the prototype's AI playtester, which measures the activity
  mix and empty minutes against these targets every round, and by P4 in
  the real game (advisor 224; his words 18 Nov 15:19).
- His words, 18 November 2026 (16:02, advisor 226): "we don't want a gossip
  simulator. We want an exciting, immersive, novel game." The town's memory
  and gossip are the engine under the hood, not the show; what the player
  feels is tension, risk and a rise to power, and every job is tense because
  the town is watching.

## Pillar: real-world agency (Jafar, 25 November 2026)
- Real-world agency: what a person could plausibly do in Britain in 1990,
  the game answers by general rules, consistently, and the town remembers.
  (His words 25 Nov 15:02, advisor 394: since July and August he has said
  the player should have real-world agency; the general rules are that.)

## What LEDGER is not (D24 of 2026-09-14, rewritten to the pillar: Jafar, 19 November 2026)
- NOT a gossip simulator, NOT a taxi simulator, NOT an economy simulation,
  NOT a story-first narrative game. His words: "we don't want a gossip
  simulator. We want an exciting, immersive, novel game" (18 November 2026);
  "This is not a taxi sim game" (19 November 2026).
- The verbs get the full budget: jobs done with the hands, break-ins,
  fights, driving and working the street must look and feel AAA (fighting:
  Jafar, 12 October 2026; driving at AAA quality as its end state: 17
  November 2026). The town's memory and gossip are the engine under them,
  not the show; anything feeding neither the verbs nor that engine gets the
  smallest budget that keeps it from looking wrong.
- The bar is KCD2 (Kingdom Come II): immersion and finish are judged against
  it.

## Brands and law
- Every brand, band, club, product, weapon and vehicle is fictional. No real people,
  voices, logos, lyrics, car models. The license allowlist is law.
- One exception, national news only (Jafar, 7 December 2026): real 1990 national
  events may be named in the radio's bulletins and the paper's headlines, and real
  public figures may be named there and nowhere else. No real person is ever seen,
  voiced or quoted; live talk names none; townspeople answer the news with a line
  of their own temper and never give an opinion on a real person. No real
  programme or paper is named.
- Minted: Mickey's (the minicab office; a pub until D19), the Tivoli (cinema), Meridian Harbour Board, Meridian
  Ferry. The brand bible still owes: the football club, the local paper, the pirate
  radio station, the regional TV channel, the telephone operator (the kiosk's
  mark and lettering) and the postal cypher (the pillar box); the last two were
  found owed by the vignette bill of materials on 2026-09-02.

## OPEN
1. Engine: DECIDED, Unreal (D16, 2026-09-10; closes D1). Unity is the
   legacy reference build; the C# Core stays the source of truth the C++
   port is checked against. Kept as item 1 so that "OPEN 2" above keeps
   its meaning; it is not open.
2. Narrative survival: DECIDED 2026-09-28 by Jafar. Tom Nowak (Frank Nowak since 2026-11-24), the three acts,
   the three rivals and the empire roster are the baseline, as the story outline
   he approved that day tells them (game-design/story-outline-2026-09-28.md).
   Kept as item 2 so that "OPEN 2" above keeps its meaning. What stays open of
   it is the cast-sketch-versus-built-cards mismatch (Sam and Ada, written at
   one-street scale), which the cards settle as they are written.
3. Whole-game design: APPROVED 2026-11-19 by Jafar (his tap, relayed as
   advisor 242): "LEDGER: the vision" (https://claude.ai/artifact/RpXGpHEG32nJwkZXF3Vtax)
   and the whole game (https://claude.ai/artifact/1NJwscSew2VWCVo4BMVhkJ) are
   the approved design; the prototype rounds build it in its build order, and
   the order of 23 November re-plans against it. Cab fares: few and chosen,
   each a person with something going on, feeding the crime; no taxi-sim parts.
