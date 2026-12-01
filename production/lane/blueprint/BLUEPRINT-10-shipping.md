# BLUEPRINT 10: Shipping

Part of the LEDGER blueprint; the index, the rules of reading and the conflicts are in BLUEPRINT.md. Getting the game out: one full release late in 2027.

Each entry: how it works; its standard and test; the source of the standard; its status; its coverage row. Conflicts are numbered C-nnn and listed in BLUEPRINT-11-conflicts-and-gaps.md.


## 10.1 Release build

The packaged release build and installer.
- Prior research: research/shipping-build: Shipping removes logging and the console; each friend's evening needs the ladder settings checked in the launch.

### 10.1 Release build

- How it works: Done means in the packaged release build, walked by the AI tester. The package is cooked from main or from wip's nightly build; packaged builds are made only for a step's evidence, nightly if wip moved, or main, with no second cook and a rest on Monday, and two Unreal builds never overlap. The release is one full release late in 2027, not early access. On 5 Oct the Shipping package launched through a copy of the desktop shortcut with its own talk program and voice inside.
- Standard: Done means in the packaged release build, walked by the AI tester (CLAUDE.md) Test: nightly packaged walk
- Source: CLAUDE.md (Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames). Designed in: CLAUDE.md (Done means); RULINGS 28 Oct, 6 Oct; friends-build MAP; tools/nightly_package.py, tools/p1-packaged.ps1
- Status: outside. Coverage row: 10.1.

## 10.2 Store, rating and disclosure

Store page, age rating, Steam's AI disclosure, price and length statement.
- Prior research: research/ethics-and-reception: 508,192 Steam reviews, games disclosing generative AI recommended 68.4% against 86.3% (17.9 points lower), the penalty attaching to AI as a substitute for craft; research/steam-ai-disclosure: form rewritten 16 Jan 2026.
- Studies: aaa-studies/WHERE-PLAYERS-QUIT.md: WQ-06 main plus side stories inside 15 to 20 hours (ruled, 28 Oct), no act over 14 (decided by the study); the 15 to 20 is replaced by about 20 hours for the main story (his ruling of 24 Nov, R2). None measured.

### 10.2 Store, rating and disclosure

- How it works: Steam runs its own content survey and rating (unrated games are hidden in Germany since 15 Nov 2024); the target is PEGI 18 (his ruling of 24 Nov, Q15, replacing the PEGI 16 target), within canon's limits, live talk too; what once would have pushed a PEGI 16 game to 18 (beating a downed or pleading person) now stays, fully animated with no cut-away, while canon's limits (no torture or cruelty as spectacle, light gore) still hold (the matching ESRB rating is not stated: gap). The AI disclosure is drafted: live-generated yes (townspeople's replies by Claude, voices made on the player's own computer), pre-generated yes for shipped AI art, voices and text, no for coding help, with seven guardrails described. The store fee is 100 US dollars per game, 30 days between paying and release, the Coming Soon page public at least two weeks before, and his name search comes before Coming Soon opens (his ruling of 24 Nov, 10.10). The price is decided after the prototype (his ruling of 24 Nov, 10.12). The length statement is about 20 hours for the main story (his ruling of 24 Nov, R2, replacing 15 to 20; measured in the first loops).
- Standard: Steam's AI disclosure as drafted (24 Sep); PEGI 18 target (24 Nov); the main story about 20 hours (24 Nov, replacing 15 to 20 of 28 Oct) Test: rating questionnaire; disclosure matches the build
- Source: his ruling of 24 Nov (RULINGS on wip, his decisions page) (Q15, R2); RULINGS 24 Sep, 28 Oct; G4-RATING-AND-STORE (Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames). Designed in: G4-RATING-AND-STORE-2026-11-17 s1 to s4; production/store/steam-ai-disclosure.md; RULINGS 24 Sep, 28 Oct
- Status: ruled (his ruling or canon). Coverage row: 10.2. Conflicts settled: C-179, C-302, C-309.
- Follow-up (item 10b, 1 Dec 2026), who rates the game in Britain (B3-A6-03): since July 2012 games in the United Kingdom are classified by one authority, the Video Standards Council, under PEGI, whose 12, 16 and 18 marks have legal backing; the BBFC no longer rates games (the dual system ended). So the target is PEGI 18 alone and no BBFC certificate is sought. The ceiling is canon's, never a rating's: what is shown is RT2-11's follow-up, what is said 8.8's R21 line, and the rating questionnaire is answered from them. The ESRB rating stays a stated gap (unread). Law 8. Rules: R21. No build work. Source: gov.uk, "New rules on video game classification", 27 July 2012 (read 1 Dec 2026).

## 10.3 Friends' builds

A friends' build at the end of every phase from phase 4, on his PC.
- Prior research: research/meridian-test-administration: ask open, unprompted, maker silent; separate roles across time and medium.

### 10.3 Friends' builds

- How it works: A friends' build is made at the end of every phase from phase 4 on, on his PC and his own account, through the shortcut, with his key capped at 5 dollars an evening and no relay. It passes the Meridian Test: friends do not bounce off, the town visibly knows them, talk feels live and he would rather play it, and nothing unfinished is in sight, checked against the twenty basics. The friends' evening comes after the whole street, and before Unreal, real players meet the browser evening once it meets the measured bar, with verdicts beside his and the AI panel's.
- Standard: Meridian Test (3 Oct): they do not bounce off, the town knows them, talk feels live, he would rather play it Test: the Meridian Test
- Source: RULINGS 3 Oct, 28 Oct, 1 Nov (Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames). Designed in: RULINGS 3 Oct, 4 Oct, 28 Oct, 1 Nov, 21 Nov; production/friends-build/MAP.md
- Status: outside. Coverage row: 10.3. Conflicts settled: C-180.

## 10.4 Credits and notices

Third-party notices, credits for CC-BY makers, allowlist notices kept.
- Prior research: research/engine-notices: Ogg/Vorbis, MsQuic, oneTBB, ONNX Runtime, DirectML, DirectX Agility SDK, Aftermath, XAudio2 and DbgHelp each ask a notice; research/terms-2026-10-03: UE EULA 6(e), MetaHuman content Unreal-only.

### 10.4 Credits and notices

- How it works: Third-party notices and credits are an obligation: tools/attribution-check.py fails the build when any third-party asset directory lacks a row in THIRD-PARTY.md. The shipped credits must carry the VCTK corpus credit (the creators, the licence link, the source link and a note that recordings were modified; speakers by number only) and credit CC BY makers of clothes and accessories with brand marks painted out. The credits play after the ending, before play returns in the town; whether they can be opened again from the title is not stated.
- Standard: Every CC-BY maker credited; notices kept (allowlist) Test: script: every shipped licensed file has its notice
- Source: RULINGS 3 Oct, 30 Oct; allowlist (Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames). Designed in: THIRD-PARTY.md; RULINGS 3 Oct, 30 Oct; ledger-v2/research/license-allowlist.md; friends-build MAP; GAME-DESCRIPTION-COPY-2 §33
- Status: outside. Coverage row: 10.4.
- Data (run 5): exact values in production/lane/blueprint/data/ui-text.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class C.

## 10.5 Release testing

Final passes over the whole game: every ending, every job outcome, long sessions.
- Studies: aaa-studies/WHERE-PLAYERS-QUIT.md: WQ-03 a planned job with two ways within Act II's first 2 hours; 4 of 8 panel players name a scene; decided; WQ-04 check order: first hour, rest of Act I, Act II stage one; decided. None measured.
- Studies: aaa-studies/WHERE-PLAYERS-QUIT.md: WQ-07 the panel writes each tester's last stage and reason; decided. None measured.

### 10.5 Release testing

- How it works: Final passes over the whole game: every ending reached by a scripted route including from a hunted state, every outcome of every job (failures included) reached by a script and leaving a Ledger line, and long sessions. The panel passes at 6 of 8 on a whole playthrough, from the first hour to the ending (BUILD-ORDER M1). The ten signature moments of 7.6 (SM-01 to SM-10) are run in the release build as part of this pass, each ten times on different seeds, and the release is not called ready while any fails at fewer than 9 of 10. The nights' loops run them as well, and a failed one is a finding, not a page item.
- Standard: ER-END-01, ER-JOB-05 across the whole game; the panel at 6 of 8; SM-01 to SM-10 each at 9 of 10 seeds Test: all scripted routes in the release build; the SM scripts
- Source: DESIGN §16, §4; BUILD-ORDER (Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames). Designed in: DESIGN §16 (ER-END-01), §4 (ER-JOB-05); BUILD-ORDER M1; DESIGN §19. SM tests: DECIDED by the hype-video job (hype/SIGNATURE-MOMENTS.md, 25 Nov) for him to overturn.
- Status: outside. Coverage row: 10.5. Conflicts settled: C-181.

## 10.6 After release

Patches, new districts in updates, a stated position on mods.


### 10.6 After release

- How it works: More districts (Copper Row, the Exchange, the Parade, Fairview, Ironside, Gullwing) come in updates after release, free or paid; there are no paid outfit or car packs and one edition only. There are no mods at release. What a patch changes in a save is 8.11's follow-up line (item 10b: terms agreed kept, rules acting forward, the stand-in table, scenes walked again after each version); a position on mods after release is not designed.
- Standard: More districts in updates after release (28 Oct) Test: none until release
- Source: RULINGS 28 Oct (his ruling or canon). Designed in: RULINGS 28 Oct, 23 Sep; canon.md (seven districts); MECHANICS-MAP M10.4, M10.5; DECISIONS-PENDING 20 Nov
- Status: ruled (his ruling or canon). Coverage row: 10.6.
- His ruling of 24 Nov (Q15 to Q17): updates are decided after the prototype (their price and form with them).

### GD-06 Mods and community content

- How it works: There are no mods and no community content at release; the part is left out. KCD2 reviews mention mods in 3.8% of reviews, praise and complaint together.
- Standard: left out Test: tester count or rule check
- Source: ST mods theme (KCD2, 3.8 percent of reviews) (left out by his ruling or canon). Designed in: DEFINITIONS GD-06; RULINGS 23 Sep (no mods at release); themes-steam.json ST-184
- Status: out. Coverage row: GD-06. Conflicts settled: C-182.

## 10.7 Platform account, cloud saves and achievements

Steam integration: cloud saves, no achievements at release (his ruling of 24 Nov), overlay, account handling.
- Studies: aaa-studies/WHERE-PLAYERS-QUIT.md: WQ-07 the panel writes each tester's last stage and reason; decided. None measured.

### 10.7 Platform account, cloud saves and achievements

- How it works: Steam first and no other account. Every save slot and the settings file sync through Steam Cloud; a clash shows both saves with day, hour and place and lets the player pick. No achievements (his ruling of 24 Nov, shipping set Q15 to Q17), because a pop-up in play is a marker and the vision has none. Pass: a save made on one PC loads on another on the same account (10 trials), 5 forced clashes lose nothing, and no achievement or pop-up appears in play.
- Standard: (1) Two PCs, same account: a save made on one loads on the other; (2) a forced clash shows both and loses neither; (3) no achievement or pop-up appears in play. Test: Two-machine sync test x 10; clash test x 5.
- Source: his ruling of 24 Nov (RULINGS on wip, his decisions page) (no achievements); The description, section 3 (no meters); VISION (no stats or counts); Steamworks Cloud as commonly used [I]. Designed in: DEFINITIONS 10.7; GAME-DESCRIPTION-COPY-2 §36; G4-RATING-AND-STORE
- Status: ruled (his ruling or canon). Coverage row: 10.7.

## 10.8 Trailer, key art and store capsule

The pictures and film that sell it.


### 10.8 Trailer, key art and store capsule

- How it works: Named only; not designed beyond: every picture is judged against the Hook sheet and KCD2 frames, photographs winning on shape and material and measured values and the Hook sheet on colour (his ruling of 24 Nov, R7), and a yes only for 2026-grade work. The capsule is made from a packaged frame, and money is paid only for 2026-grade frames (his ruling of 24 Nov, Q15 to Q17; how far the payment rule reaches is not stated: gap). The store needs a header capsule 920 by 430, small 462 by 174, main 1232 by 706, vertical 748 by 896, screenshots at least 1920 by 1080 (at least five), library capsule 600 by 900, hero 3840 by 1240, a logo and icons, and a trailer is advised. G4 estimates 12 hours for capsules and five screenshots from the packaged build and 16 for a trailer. Before anything is filmed (the pitch study, hype/PITCH.md): the three must-show moments (SM-01 the coat, SM-02 the phone box, SM-03 "Nobody saw." struck through) pass their tests in the packaged build; frames pass the gate; the subtitles and the belief line stay legible in a 9:16 crop; nothing shows drink, gambling or children, every brand is fictional and no real public figure appears. The line is "the town remembers": one street in 1990 that remembers everything and knows only what it saw. The pitch never says "GTA killer", "bigger than", a map-size number, "most realistic chases" or "AI-powered" as a headline, and Mafia is never a reference; talk is shown working, not named. A long uncut evening on Quay Street is preferred to a cut trailer.
- Standard: Every visual judged against the Hook sheet and KCD2 frames, photographs on shape and material, measured values and the Hook sheet on colour (24 Nov); yes only for 2026-grade work; capsule from a packaged frame; pay only for 2026-grade frames (24 Nov); no trailer until SM-01 to SM-03 pass in the packaged build and 9:16 legibility is checked Test: his eye; SM scripts; a 9:16 crop of the clips
- Source: his ruling of 24 Nov (RULINGS on wip, his decisions page); RULINGS 21 Sep, 1 Oct (the look); CLAUDE.md gate (Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames). Designed in: RULINGS 21 Sep, 1 Oct; CLAUDE.md (gate); G4-RATING-AND-STORE s3, s4. Pitch conditions: DECIDED by the hype-video job (hype/PITCH.md, hype/SCEPTICS.md, 25 Nov) for him to overturn; they cost nothing and set no price or date.
- Status: outside (trailer and key art are made from packaged Unreal frames; his rulings of 24 Nov, noted above, set the judging, the capsule's source and the payment rule). Coverage row: 10.8. Conflicts settled: C-303.

## 10.9 Player support and community

Where players report problems and get answers after release.


### 10.9 Player support and community

- How it works: Routes: 'Report a problem' in the pause menu (with 8.2.1's consent), one support address in the menus and on the store page, and the Steam forum as the community place; any live line can be reported from the pause menu or by a key, and Steam gives players an overlay button for illegal live AI content. Pass: every route present, and a test report reaches the support inbox with its build and the player's words within 5 minutes (ten test reports from the pause menu).
- Standard: Every route present; a test report reaches the support inbox with its build and the player's words within 5 minutes. Test: Ten test reports from the pause menu.
- Source: The description, section 34 (line report); sources/a11y-pc.json (PC expectations). (DECIDED by the design proof, for him to overturn). Designed in: DEFINITIONS 10.9; GAME-DESCRIPTION-COPY-2 §28, §36; G4-RATING-AND-STORE s2
- Status: decided. Coverage row: 10.9.

## 10.10 Legal and company admin

Name search, the company's admin, tax and contracts for selling the game.
- Prior research: research/ui-design BRANDING: the LEDGER name sits near Ledger SAS in class 9, unchecked.

### 10.10 Legal and company admin

- How it works: Named only; not designed beyond: name search, company admin, tax and contracts for selling the game are money and accounts matters that are his alone; sessions only record the gap. His name search comes before the Coming Soon page opens (his ruling of 24 Nov, Q15 to Q17). Licences are decided by the allowlist, which is law; a licence it does not cover is his own answer (RULINGS 4 Nov), and money stays his.
- Standard: none; money matters are his; his name search before Coming Soon (24 Nov) Test: his yes
- Source: his ruling of 24 Nov (RULINGS on wip, his decisions page); map-departments; RULINGS 16 Sep (Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames). Designed in: RULINGS 16 Sep, 19 Nov; map-departments gap 7
- Status: ruled (his ruling or canon). Coverage row: 10.10.

## 10.11 Player data and privacy

Consent and data protection for what players type that is sent to the talk service.
- Prior research: research/player-data-notice (July to Aug 2026 terms): Anthropic API deletes inputs and outputs within 30 days, flagged ones up to 2 years, no training by default, storage in the US, DPA with SCCs; GDPR Article 13 duties.

### 10.11 Player data and privacy

- How it works: The AI notice is its own screen shown before the first typed line and answered before anything typed is sent: it says replies are made by a named AI service over the internet, what he types is sent to it, why, and for how long, and it offers offline play (written lines only) as an equal choice; it can be read again from the pause menu. A privacy page in Settings repeats it and offers deletion of anything held off the PC. Offline mode plays the whole first hour; no copy of typed text is kept beyond the story's memory of what was said unless the player reports a line; EU AI Act Article 50(1) has applied since 2 Aug 2026.
- Standard: (1) The AI notice, its own screen before the first typed line, says replies are made by a named AI service over the internet, what is sent, why and for how long, and offers offline play as an equal choice; readable again from pause; (2) nothing typed is sent before it is answered; (3) offline mode plays the whole first hour; (4) no copy of typed text kept beyond the story's memory unless reported; (5) the service's retention and the deletion route are as stated. Test: B: first-hour run offline; S: note present before first talk.
- Source: PRIVACY-CHECK-2026-11-21.md: ICO guidance; EU AI Act Article 50(1), in force 2 Aug 2026 (Commission FAQ 24 Jul 2026) (real-world figure or published standard). Designed in: DEFINITIONS 10.11; PRIVACY-CHECK-2026-11-21; GAME-DESCRIPTION-COPY-2 §28, §36
- Status: sourced (dated real-world figure or published standard; not a five-sample measurement). Coverage row: 10.11. Conflicts settled: C-183, C-184.
- Data (run 5): exact values in production/lane/blueprint/data/ui-text.json (data build wave 1, 24 Nov, checked by tools/validate_data.py and reviewed; open points in the file and DATA-BUILD-STATUS.md). Data sweep class B.

## 10.12 Demo, price and wishlists

A demo of the first hour, the price, the wishlist plan.


### 10.12 Demo, price and wishlists

- How it works: Not part of play. A store page with wishlists opens when the Unreal build has the first street frame he approves; a demo, if any, is the first evening only; the price, updates and demo are decided after the prototype (his ruling of 24 Nov, Q15 to Q17), and the price stays his money decision.
- Standard: Price, updates and demo are decided after the prototype (24 Nov). Test: his yes on price
- Source: his ruling of 24 Nov (RULINGS on wip, his decisions page); CLAUDE.md (money is his); the shipping rows 10.1 to 10.5 already OUTSIDE. (Unreal-only; judged in Unreal against the Hook sheet and KCD2 frames). Designed in: DEFINITIONS 10.12; CLAUDE.md (money is his)
- Status: ruled (his ruling or canon). Coverage row: 10.12.
