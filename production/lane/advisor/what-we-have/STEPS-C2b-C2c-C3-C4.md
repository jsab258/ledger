# STEPS: what C2b, C2c, C3 and C4 already have (22 December 2026)

Read from origin/stage-1-build at ba8b3ca9c, stage-1-wip/C2b at fb2146199, pc2/radio-fold at 0ac7048f9, pc-inbox, pc-results and lane-2026-11 at 606f53483. "Checked" means somebody other than the maker checked it, or a script did; each line says which. "Reads" and "Builds" are the lines of a step's block in production/lane/build-plan/STAGE-1-PROMPT.md, heading 5.

Landed: the four texts and one decision line, commit 6d38402a6 on stage-1-build, 22 December 19:42, under the lease advisor-20261222-1942-steps (held nine seconds, stopped). Commit guard clean; preflight's harness check passes for all four steps; the branch holds exactly the texts below and nothing else changed.

## The short answer

1. The build knew more than we thought. All four steps were swept for earlier work on 14 and 15 December (production/lane/build-plan/reuse-sweeps/J31-sweep.md, landed in 27e684de2), and C2b's and C2c's Reads have named the cloud-week sound scripts since then. preflight.py refuses a step that is not swept.
2. What was missing is a road. No sound file has ever reached the browser build. C2b made its sounds by code because it had to.
3. Truly unknown to the build: the 223 radio items (C2c), his 1 October rules for suggested lines and the evening paper (C3), the study of thirteen games' record books and the notebook's common rules (C4).
4. C2b's first attempt did not fail for want of recordings. It failed because the old street sounds played over the new ones and sounds were struck or held wrongly (failure note on stage-1-wip/C2b, 18:33).

## What a session really reads of a step

- heartbeat.py reads the entry's id, status, slices, builder, need and minutes. It prints no note.
- build/briefs/build.md: the session reads the step's entry in STATE.json, its block, and the hand-off. The builder reads only the slice brief the session writes, which holds the block, its parts and the files it names.
- build/briefs/verify.md: the verifier reads the entry's status, attempts and red commit, then the block and the step's sources.
- So a note in the entry reaches the session, and reaches the builder only if the session copies it into the brief. That is why each text opens with "Facts for the slice brief". No key of a step is read for notes by name; for_the_check, once used on B4f, was read the same way. The surest place is the block itself, with an entry in EARLIER-WORK.json: preflight then refuses a step whose block does not name it. That is the advisor's to add, and is not done here.

## C2b, The Hook's sound

State: attempt 1 (DeepSeek Flash) failed at 18:33; attempt 2 (Flash again) was built from 18:44 to 19:40, before the note landed, and is ready to be checked. It kept every row's file_ids (23 rows) and plays no recording.

| What exists | Where | Since | State |
|---|---|---|---|
| 97 recorded sounds: 21 beds of 60 to 75 s, 40 footsteps, 36 doors, bells and phone box, from 46 CC0 recordings | scripts, sources.json, manifest.json, checks: stage-1-build production/cloud-week/sound/. The audio is in no branch | 12 Oct | checked by script (1,235 of 1,235 rows) and by one reviewer who could not hear; heard by nobody |
| The same 97 as data rows with checksums, and sound rows pointing at them | stage-1-build data/sounds.json, "files" and "file_ids" | 24 Nov | in the build |
| 16 recorded footsteps, CC0, trainers | stage-1-build production/assets/steps/ | 30 Sep | in git; Frank has worn boots since 30 Oct |
| Room and wall figures | stage-1-build ledger/Assets/Scripts/Core/Acoustics.cs | before Oct | named in Reads |
| 53 of Sheila's lines, made on his PC | pc-results media/pc/voice/sheila_dunn/, build/pc/MANIFEST.json | 8 Dec | made to the brief, 3 more held for length; never folded in |
| Attempt 1's work: the horn, televisions, room reverb, ducking, date words, sound shown | stage-1-wip/C2b | 22 Dec | kept by the verifier for attempt 2 |

What the entry gets wrong:
- "no sound recording is in the repository": 16 footsteps are, and the 97 are one script away.
- The oracles' README: "none can be fetched". fetch_sources.py was run today into a new folder with its first two sources: both came (8,409,072 and 3,036,000 bytes), both pages still say CC0, both checksums equal October's. It took 2 minutes 38 seconds for the two. Limit: this was the advisor's cloud machine; an hourly build machine was not tried, and its rules forbid it to fetch.

Overview line to correct (B-place-and-machine.md, subject 8): the rain bed measures -33.5 LUFS, not -33.0 (check_v1.json).

Text to add, key we_already_have:

> Advisor, 22 Dec 2026. Facts for the slice brief, whole; no test changes. (1) The opening's 'no sound recording is in the repository' and the README's 'none can be fetched' are wrong. 97 recorded sounds for the Hook exist since 12 Oct: 21 street beds, 40 footsteps, 36 doors, bells and phone box, from 46 CC0 recordings. Their scripts, sources and checksums are in production/cloud-week/sound/ (in this step's Reads since 15 Dec), only their audio is outside git, and data/sounds.json 'files' lists all 97, its rows pointing at them by file_ids. On 22 Dec fetch_sources.py got its first two sources again, the same bytes as in October. In git today: 16 recorded footsteps, production/assets/steps/, but trainers, and Frank wears boots. (2) They have no finished road into the build: BUILD-METHOD 4.13 gives the rule (files under 500 KB in media/pc/, folded in by a verify session, build/pc/MEDIA.json), but nothing was ever folded, build.mjs copies no sound beside the page and src/ loads none. That is the advisor's to settle; no session fetches (STAGE-1-PROMPT heading 2). (3) Until then a sound made by code stands in for its recording. Keep every row's file_ids when a recipe is added: by 4.13 the game plays a file when it is there, and O6 already takes DIST/sounds/NAME.ogg.

## C2c, The radio station

State: not started. Next after C2b.

| What exists | Where | Since | State |
|---|---|---|---|
| 223 radio items: 210 spoken (5 idents, 36 links, 53 news, 30 weather and sea, 61 ferry, 15 adverts, 10 dedications), 11 tunes, 2 jingle beds | pc2/radio-fold 0ac7048f9, build/pc/BRIEF.json version 2 | 8 Dec | word gates and the fold's own check clean; its open points decided by the advisor 8 Dec 16:45; never moved to pc-inbox, unmerged |
| When each item plays | same branch, build/pc/RADIO-PLAY.json | 8 Dec | unmerged |
| Notes and data lines still to change | same branch, build/pc/RADIO-FOLD-NOTE.md | 8 Dec | not done on stage-1-build |
| The music tool, chosen; its sign-ups done | lane-2026-11 production/research/lane/MUSIC-TOOL-2026-12-08.md | 8 Dec | no piece made |
| The small-speaker filter and three radio-through-a-window loops | production/cloud-week/sound/make_sound.py, build_radio | 12 Oct | filter in git, loops not; nobody has listened for a stray word |

What the entry and block leave out:
- The branch is named nowhere on stage-1-build. A builder would write a second station.
- Reads names build/pc/MEDIA.json, which does not exist. Absent means nothing has arrived.
- The data is behind the decisions of 8 December: no station name, "no real news", and a grid and presenters that belong to the later pirate station.
- The Finish asks that every {to} and {from} in a dedication resolves to an adult; the ten written dedications name nobody.
- Small fault in the items: two sea lines mix words and figures ("three or 4").

Text to add:

> Advisor, 22 Dec 2026. Facts for the oracles and the slice brief, whole; no test changes. (1) The station's words and music briefs are written: 223 items (210 spoken: idents, links, news, weather and sea, ferry, adverts, dedications; 11 tunes, 2 jingle beds), made from this branch's data on 8 Dec, word gates clean, never merged: branch pc2/radio-fold, commit 0ac7048f9, build/pc/BRIEF.json (the words), RADIO-PLAY.json (when each plays), RADIO-FOLD-NOTE.md. The session puts the three beside the brief with git show; nobody writes a second set. (2) Decided 8 Dec 16:45 (DECISIONS.md on lane-2026-11): Lodestar Radio, 102.6 FM; dedications name nobody; a few real national headlines of those days, in bulletins only; music as Ogg Vorbis. (3) The data here is behind that: sounds.json radio.stage_1.station.name is null, its grid and presenters are the later pirate station's, timetables.json radio_lines says no real news. The ten dedications hold no {to} or {from}; timetables.json's templates do. Two sea lines say 'three or 4' and 'five or 6' where the table has figures. (4) No audio exists: the two voices wait for his casting, the music for a run on his PC, so every item is owed, silence for its length. build/pc/MEDIA.json does not exist: nothing has arrived.

## C3, The act menu

State: not started.

| What exists | Where | Since | State |
|---|---|---|---|
| Typed-line router, validator, content guard, AI notice, brain harness, the 300-line test set | paths in the block's Reads | swept 14 Dec | known to the step |
| Typed lines, suggested lines and the notice in the game | stage-1-build src/talk.js, src/talk_lines.js, src/ui.js | A5 green 9 Dec | in the build; eight kinds of line, not ten |
| How suggested lines and the typing box behave and look | stage-1-build production/design/ui/ (STYLE-GUIDE.md, step2/), production/research/ui-design/SUGGESTED-LINES.md | 1 Oct | his picks; no blueprint chapter or step names the folder |
| The evening paper's typefaces and six interface sounds (made by code) | stage-1-build production/fonts/evening-paper/, production/audio/ui/ | Oct | used in Unreal only |
| Readers measured on 299 typed lines: small model 216, with worked examples 271 to 274; paid 259, then 286. Word matching alone: 18 of 42 | production/research/local-models/, production/research/conversation-model-capability/PAID-ROUTER-TEST.md | 23 to 24 Sep | measured on the game's verbs, not the ten acts |

What the entry gets wrong: nothing; it is bare. Risk to know: the Finish asks 95% on the 300 lines and heading 3 allows no model call in the cloud, while our only figure for reading without a model is 18 of 42. The two sets differ, so this is a warning, not a forecast.

Text to add:

> Advisor, 22 Dec 2026. Facts for the slice brief; no test changes. The Reads leave out: (1) his picks of 1 Oct on how suggested lines behave (his exact words, never ranked, never twice in a talk, no timers): production/design/ui/STYLE-GUIDE.md, 'Suggested lines' and 'Typing box', drawn in step2/pictures/. Where a number differs the blueprint wins: on a pad four lines and Leave (3.6.6, 7 Dec). (2) That guide's look, the evening paper, was his pick for the screens, but no step asks for it and the page has the prototype's typewriter look; which one the browser takes is open until the reassessment. Restyle nothing here and invent no third look. (3) src/talk.js already has typed lines, suggested lines and the AI notice, but knows eight kinds of line, not RT-14's ten: extend it. (4) Measured in September on picking the game's verbs, not these ten acts: word matching alone 18 of 42 right; a small model 216 of 299, with the nearest worked examples 271 to 274 (production/research/local-models/SUMMARY.md).

## C4, The Ledger

State: not started.

| What exists | Where | Since | State |
|---|---|---|---|
| The book, its four pages, money in words, the walk drivers | src/ledger.js, src/ledger_screen.js, src/money.js, test/drivers/S01/ | in the build | named in Reads |
| The notebook's common rules: ink, pencil, struck lines, handwriting, three inputs, no search box | head of blueprint 6.2 | 30 Nov | adopted; Builds names 6.2.1 to 6.2.3, not 6.2 (part.py prints it as a neighbour of 6.2.2 and 6.2.3) |
| Thirteen games' record books, 24 sources | stage-1-build production/lane/helper/LEDGER-INTERFACE-RESEARCH-2026-11-28.md | 28 Nov | used by the Ledger's design drafts; not named in the step |
| Every line's wording | data/ledger-texts.json | 24 Nov | named in Reads |
| A handwriting typeface | production/fonts/patrick-hand/ | 4 Oct | in git; not carried onto the page |
| The evening paper | production/design/ui/ | 1 Oct | never had a Ledger page drawn |

What the entry gets wrong: nothing; it is bare.

Text to add:

> Advisor, 22 Dec 2026. Facts for the slice brief; no test changes. src/ledger_screen.js already draws People, Day book, Open and Money: extend it, as the Reads say. They leave out: (1) the notebook's common rules in the head of blueprint 6.2 (part.py 6.2): ink for sure, pencil for told or guessed, a wrong line struck through and legible, handwriting with a plain-print switch, any answer within three inputs, no search box, the town goes on while he reads. (2) production/lane/helper/LEDGER-INTERFACE-RESEARCH-2026-11-28.md: thirteen games' record books, praised and hated. (3) A handwriting face is in production/fonts/patrick-hand/ but not on the page: build.mjs ships only letters-and-print.json's world_faces. (4) The evening paper, his pick of 1 Oct for the menus, never had a Ledger page drawn, and the menus' look is open until the reassessment: restyle nothing outside the book.

## How sound files reach the browser build

They do not. Checked in the build's own files:

- Is there a place for voices or music? On paper, yes. BUILD-METHOD 4.13: pc-inbox asks, pc-results answers, and a verify session folds files under 500 KB into stage-1-build under media/pc/ with build/pc/MEDIA.json. In use, no: neither exists on stage-1-build. build/briefs/verify.md never mentions 4.13 or pc-results, so no session looks, and Sheila's 53 files have waited since 8 December.
- Does git refuse audio there? No. The build branch's guard (tools/lane/build/commit_guard.sh) refuses files over 500 KB and pictures outside two folders. The guard that refuses audio, tools/git-size-guard.py, is the one the PC sessions' hook runs; the build does not run it. It carries his words of 3 October that audio lives on the drives. 4.13, written after his decision of 2 December, puts sound files under 500 KB in git, and 53 of Sheila's already are, on pc-results. The two do not agree in words, so it is worth one line to him.
- Does a session rebuild files by script? No. Fetching is forbidden to build sessions. The one thing brought in from outside git is the ready-made start: 13 art files read from a published page, checked against harness/ready-start.json.
- Does the page carry files beside it? Yes, art and lettering. build.mjs copies both into the built folder; the lettering comes straight out of git. It copies no sound, and src/ has no code that loads one.
- Do the tests take files? Yes. C2b's O6 accepts sounds/NAME.ogg in the built folder.

The smallest road the build's own rules allow (not built):
1. A helper runs fetch_sources.py and make_sound.py once (105 MB of sources, about 12 minutes to make) and saves the 97 as Ogg, each under 500 KB. A 75 s bed must stay under about 54 kbit a second. Trial on two raw sources, not on the finished beds: a filtered 75 s stereo bed came to 447 KB in Ogg Vorbis, an unfiltered one to 569 KB, and to 383 KB in Opus. So most should pass and the rain beds may need Opus.
2. They are named in a brief first (4.13 takes only files a brief names; today's brief names voices only). Then they land under the lease in one commit, media/pc/ plus build/pc/MEDIA.json, as 4.13 describes. Perhaps 10 MB in all (estimate). The six voice and radio loops wait until somebody has listened to them: SOUND-PLAN step 0 asks for a content check first.
3. A builder adds two things in its own files: build.mjs copies media/pc/ into sounds/, as it does the lettering, and src/audio.js plays a row's file when it is there, else its recipe.
4. One line in build/briefs/verify.md, so that a verifier looks at pc-results. That also frees Sheila's lines, if they are wanted.

## Found on the way

- build/STATE.json is 497,348 bytes with these texts (4.5 KB of it) and commit_guard.sh refuses it above 512,000. The sessions add about 2.8 KB an hour (480,273 at 15:06, 492,801 at 19:41), so their commits will be refused from about 01:00 tonight, sooner with two roles an hour (estimate). 259 KB of the file is session lines, back to 7 December. The advisor needs to move old session lines out, as was done with DECISIONS.md, after checking which ones heartbeat.py still counts.
