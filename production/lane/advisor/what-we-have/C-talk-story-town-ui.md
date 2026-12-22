# C. Talk, story, town, screens, testing, ways of working: what LEDGER already has (22 December 2026, checked)

How to read this:
- "Unreal" and "browser" say where a thing was really shown. "The hourly build" is the browser game on stage-1-build; "the 20 November version" is the older browser one-shot; "the driving run" is the rebuild on his PC of 21 and 22 December.
- His rule of 22 December: all work happens in the browser until the prototype is done.
- PR/ means production/research/, LANE/ production/lane/, BP/ production/lane/blueprint/. Files are on branch lane-2026-11 unless marked: [S] stage-1-build, [W] wip; other branches by name.
- "Fresh checker" means a separate AI session that had not built the thing. "Look due" means our own files name a newer version or tool after our date.

## 1. AI voices
- Works today in: Unreal only; the browser buzzes instead.
- Tried: four free engines, 19 voices cast (July); Sopro, VoxCPM2 (September); paid services only priced; Pocket, in Unreal (26 October).
- Came out: first sound fell from 2.2 to 3.1 s to 0.2 s. His ear: "very flat" (25, 30 September); Darren "very robotic and unemotional" (26 October); later (25 November) "okay, not really convincing".
- Stands: Pocket. Sheila p267, Ron p227, Darren p286, dispatcher p280, Agar p226 (aged 22, for a man of 62). No paid service (29 September). Frank unvoiced, nine uncast.
- Do not repeat: hotter settings, recut clips; Common Voice (no consent); hunting a free acted British man (8 December).
- Never tested: ZONOS3-Mini, top of our shortlist (25 November); Chatterbox mood clips fed to Pocket. 53 Sheila lines wait, 287 others unmade.
- Last looked: 25 November; look due: yes, Pocket can be retrained (4 December).
- Where: PR/voice-latency/POCKET-SWITCH-2026-10-26.md; [W] PR/voice-scan/SHORTLIST-2026-11-25.md

## 2. Live talk
- Works today in: Unreal only.
- Tried: typed questions, September to 25 November.
- Came out: first sound on the models chosen for real questions: 2.40 s (Sonnet 5, 2 November), 2.63 s (Sonnet 5.5, 25 November). The 2 s bar was never met: 2.02 and 1.78 s (4 and 7 November) ran on small-talk Haiku, a routing fault still unmended. About $0.13 an hour. Free Qwen guessing meaning: 216 of 299, paid 259; with examples 271 to 274, paid 286 (September).
- Stands: Sonnet 5.5 for real questions, Haiku 4.5 for small talk (30 November); late, a written line; $5 an evening.
- Do not repeat: a small model starting, a big one continuing; always-listening models (speak before the check).
- Never tested: Google, OpenAI, Groq as speaker; microphone.
- Last looked: 30 November; look due: yes, no record of the monthly check (from 7 December).
- Where: [W] PR/voice-latency/N23-3-RECOMMENDATION-2026-11-25.md, N30-6-STAGE1-TALK-MODEL-2026-11-30.md; PR/player-data-notice/ (before outsiders talk)

## 3. Keeping characters from inventing
- Works today in: Unreal only.
- Tried: 28 September to 28 October: a second model checks each sentence; a small local checker; numbered facts; a hard rule on names. Google as checker (22 October).
- Came out: answers with an invented detail fell from 30 to 7% (28 September); on other questions 4 and 3 of 120 (bench, 16 November). Listing the facts cut invented first sentences written from 28.5 to 7 to 10 per 300. The small checker takes 0.1 s and clears about half. Google Flash-Lite: 0.60 s, 3 of 42 inventions passed; our Haiku 0.97 s, 1 passed.
- Stands: name rule, small checker, then Haiku; replies cite facts (28 October). Refused sentences are rewritten: the slow tail.
- Do not repeat: a repair model (invents again); a bigger small checker (slower).
- Never tested: false denials; claims about the listener.
- Last looked: 25 November; look due: no.
- Where: PR/invented-claims/; PR/talk-providers/BAKEOFF-SONNET55-2026-11-16.md; PR/voice-latency/GEMINI-CHECK-2026-10-22.md

## 4. Mouths and faces while speaking
- Works today in: Unreal only. The driving run's browser faces do not speak (22 December).
- Tried: 30 September: jaw and lips driven by the voice's loudness; Epic's offline maker, faces from recorded sounds. Both filmed.
- Came out: 1 October, blind, he picked loudness twice. The same day he refused the speaking films: "the mouths only open and close"; Sheila's twisted. Cause: her idle animation's own mouth; mended, a fresh reviewer agreed.
- Stands: his later word of 1 October: live lines follow loudness, prepared lines use Epic's audio-driven faces (on since 2 October).
- Do not repeat: letting the idle keep the mouth; NVIDIA's tool (needs an NVIDIA card).
- Never tested: Epic's hidden live version (cost unknown); any speaking face in the browser.
- Last looked: 2 October; look due: yes: Unreal 5.9 makes Epic's faces in batches (10 December); a free voice-to-face tool, OpenANI-1 (found 22 December).
- Where: PR/lip-sync/NOTE-2026-09-30.md; PR/talking-face-faults/NOTE.md

## 5. Story
- Works today in: browser: the first walk (hourly build), S01 to S06 (20 November version). The rest is paper only.
- Tried: outline approved 28 September. 20 November: ruler from Steam reviews of eight games, eight rewrites, a contest of three. 23 November: three more. December: two rounds.
- Came out: readers never gave a rewrite 9. Blind marks, 7 December: 7.90, 7.47, 7.57; the fifteen-aspect average 7.91 was the best of nine, pacing 6.67.
- Stands: a living town where Frank builds an empire, a light spine above it (24 November). Rounds 2 and 3 adopted 7 December; paper rounds stopped, "judge next in play", 7.0 floor per aspect.
- Do not repeat: readers who know LEDGER: 8.23 against 7.90 blind.
- Never tested: in play by him.
- Last looked: 7 December; look due: no.
- Where: LANE/story/round-3-2026-12/ROUND-3.md; LANE/story/STORY-LOG.md; BP/BLUEPRINT-03-story.md; PR/lane/aaa-studies/WHERE-PLAYERS-QUIT.md

## 6. Written dialogue and ambient lines
- Works today in: browser (as text) and Unreal (own street lines).
- Tried: own street lines (30 September); 1,626 ambient lines (13 October); 1,698 stage 1 lines (1 December). The last two are in the hourly build.
- Came out: he approved Ron's tone, then 58 lines of three others. Blind reader: 3.7 of 5 against 3.1, then 3.93 against 1.87; both comparison sets were weak. No verdict of his on December's lines found.
- Stands: Fable writes named people, Opus passers-by; a 1990 check; the content gate. 17 December: no dots or dashes between words, no stock AI words, checked on screen.
- Do not repeat: lines written per situation, not per place: three failed reviews. Stock answers: Ada said one line ten times (18 November).
- Never tested: by ear; against good dialogue fairly.
- Last looked: 1 December; look due: yes, Opus 5.6 (21 December), opinions on its writing disagree.
- Where: LANE/writing/stage1/WRITING-STAGE1-2026-12.md; production/cloud-week/lines/NOTES.md

## 7. The town's people: memory, gossip, routines, temper
- Works today in: browser and Unreal. Temper: paper only.
- Tried: the town code in Unity, Unreal, then the browser (20 November). Temper: a paper week, 118 people (24 November). AI deciding: five ways (24 November, again 1 December).
- Came out: Unreal's copy passes 102,997 checks, but 11 of 30 planted faults slip through. Browser: a deed reaches about five of nine people on day one. Temper: 56 kinds of behaviour, before 3. AI proposing within rules: steady, rewards clever talk, about 2.8 s a reply (estimate).
- Stands: rules carry gossip (24 November): 0.8 a telling, floor 0.2, fading in 1 to 7 days. Five dials: nerve, greed, mouth, law, grudge.
- Do not repeat: lives AI wrote beforehand (worst of five); AI-run gossip: 10 tellings, then 36.
- Never tested: temper in play. How far AI decides is his, open.
- Last looked: 1 December; look due: no.
- Where: BP/BLUEPRINT-02-town.md; BP/temper/SUMMARY.md; BP/ai-brain/RERUN-2026-12.md

## 8. Crime, witnesses and police
- Works today in: browser (20 November version; not in the hourly build) and Unreal (one broken window).
- Tried: Unreal: witness, statement, arrest. Browser: beat constable, search, chases, break-ins, hold-ups.
- Came out: checker: the beat is real; "A word" with him is a dead answer. Paper week: 24% of witnesses report, Britain 29%. Other games on film (November): challenge 1 s after being seen (KCD2), foot chases 66 s (Sleeping Dogs), police heat 47 s (GTA VI).
- Stands: arrest needs a signed statement, an officer who saw, or a find. Agreed 18 December, not merged (pc2/generalise): neighbours usually report damage on their street; officers weigh offers by their traits. The build holds the old window rule.
- Do not repeat: special cases (43 found).
- Never tested: by him; arrest interview (designed on pc2/stage2-design, not adopted), long heat, bribing.
- Last looked: 18 December; look due: no.
- Where: BP/BLUEPRINT-02-town.md 2.5, 2.6; [W] PR/lane/measurements/STATUS.md; BP/what-if/LONG-HEAT.md

## 9. Money, empire, crew and rival gangs
- Works today in: browser (20 November version only; unstarted in the hourly build).
- Tried: browser: money, debts, crew, rivals and firm, passing the builder's own test. Money curve on paper: 300 runs a play style.
- Came out: a fresh checker: Sheila's count "real in play"; crew and rivals unchecked, the rivals had no bodies. Paper, rent £45: the first outright buy falls inside Act II in 278 of 300 runs; four or five fares a week go broke in week 6.
- Stands: real 1990 prices, bought outright; papered buys need clean money (28 November). Rent £45, not £18 (2 December). Fares 60p plus 80p a mile. Ellis £800, then £100 weekly.
- Do not repeat: searching for a 1990 cab firm's takings: none found.
- Never tested: by him. Buyback is designed on pc2/stage2-design, not adopted.
- Last looked: 7 December; look due: no.
- Where: BP/economy/ECONOMY-PASS-2026-12.md; LANE/helper/JAFAR-DECISIONS-28-29-NOV.md; BP/BLUEPRINT-02-town.md 2.7 to 2.11

## 10. Screens: menus, Ledger, map, subtitles, prompts
- Works today in: browser (its own typewriter look; Ledger and map steps unstarted) and Unreal (the evening paper).
- Tried: three looks, every screen drawn (1 October), menus built in Unreal. Thirteen games' record books (28 November). Browser menus by pad (20 December).
- Came out: he picked C, the evening paper, against the advice for A, and liked the set "as drawn". It never reached the blueprint or build prompt: no browser step asks for it.
- Stands: the Ledger holds only what Frank saw or heard; no minimap, no markers; paper map; subtitles with audio, or as text while unvoiced (7 December); prompts name his pad's buttons; fight controls shown (22 December; built on stage-1-wip/B4f, not merged).
- Do not repeat: dashes and stock words on screen; Xbox names on his pad.
- Never tested: the evening paper in the browser.
- Last looked: 22 December; look due: no.
- Where: production/design/ui/README.md, STYLE-GUIDE.md; BP/BLUEPRINT-06-interface.md; LANE/helper/LEDGER-INTERFACE-RESEARCH-2026-11-28.md

## 11. Testing by AI players and by him
- Works today in: browser and Unreal (autumn's nightly walk).
- Tried: planted faults (20 November); a pad tester (17 December); two AI players told nothing, and video judges (21, 22 December).
- Came out: planted: 7 of 7 caught. 21 December: he found ten faults, the tester's last report held none, two AI players found six. Repeated 22 December: 2.5, not passed; machine measures found eight, written after he named them. Video: Astra 21, Claude 22 of 27.
- Stands: nothing reaches him before an AI tester rates it good (17 December); no lab passes on an AI player's word alone (22 December). Astra dropped as judge.
- Do not repeat: checking only against the book; feet judged on film from before 22 December (true speed since).
- Never tested: the measures on unknown faults; his friends playing.
- Last looked: 22 December; look due: no.
- Where: [S] harness/playtest/proof/SCORING-2026-12-22.md; LANE/premortem/HIS-CATCHES.md; PR/lane/ASTRA-TRIAL-2026-12-21.md

## 12. Ways of working
- Works today in: browser: hourly steps (cloud), long runs (his PC).
- Tried: hourly steps (from 7 December): the old driving took 63 sessions, 48 hours, half checking; he quit in five minutes. Long run, Opus 5.6 at max (21 December): his favourite, unplayed. Look, blind: Fable 7 to 8, Flash 4 to 5, the hourly step 2 to 3. Flash passed 2 of 10 build tries (17 December).
- Stands: long runs "probably the right way for us to work", if the result is good (22 December). Opus first on labs, Flash on plain logic. No new labs until he has played. Usage counts half until 4 January: double sizes measured since 21 December.
- Do not repeat: unattended steps needing approval (15 December).
- Never tested: what made the long run good.
- Last looked: 9 November (effort: Opus 5.5 high 7.5, max 8.5); look due: yes, Opus 5.6.
- Where: RECIPE.md; PR/lane/REASSESSMENT-PREP-2026-12-22.md; LANE/advisor/ADVISOR-COMMITMENTS.md

## Finished work lying unmerged
Branches the main plans do not see. "Agreed" names who.
- pc2/generalise: 43 special rules made general, 18 December. Agreed by him (18 December); waits with 19 clashes in built code.
- pc2/special-cases: the sweep behind it, 18 December. He picked from it.
- pc2/stage2-design: 14 stage 2 designs (arrest interview, police station, remand, masks, courting, buyback), reviewed, 10 December. Agreed by nobody yet.
- pc2/stage2-readiness, pc2/gate2-sizing: what stage 2 lacks; stages 2 and 3 at 15 to 33 weeks (estimate), 8 December. Facts only.
- look-1-exp: rain, night, brighter day, 15 December. Brightness agreed by him; held by his pick of 16 December until it equals Fable's street.
- stage-1-wip/B4f: mends on foot, 22 December. Passes its own tests, no fresh check; parked with his ok.
- pc2/radio-fold: 223 radio items, 8 December. Radio agreed by him (2 December); its voices await his casting.
- pc2/ron-darren-voice: feelings for 287 lines, voice options, 8 December. Awaits his ear.
- pc2/d25: data for two people and a van, 8 December. Awaits the advisor.
- pc2/crowd-scout: a crowd on a wet street, draft, 8 December.
- pc2/playtest-feel: notes behind the 17 December camera numbers.
- pc2/audit-1: audit of plan and forecast, 9 December. Read by the advisor.
- wip: other games measured (30 November), talk and voice notes (25 to 30 November), Kimodo trial (30 November), small details (23 November), 1990 law readings (December). Reply models decided there; the rest is reference.
