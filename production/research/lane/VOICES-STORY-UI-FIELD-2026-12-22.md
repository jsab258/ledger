# Voices, live speech, faces, story and UI: what people really have (22 Dec 2026)

Read on 22 December 2026, X first in his Chrome, then makers' pages, Steam, papers. Raw notes with every source: NOTES.md. No recommendations here; they belong to the reassessment. A second helper opened the links behind the ten main claims at 17:00 and its corrections are worked in below; nothing was wrong outright.

How far to trust it: **I cannot hear. Nothing below was heard**, so every word on sound is someone else's. Looked at myself: COMMITTED (title, credits, hero page, first talk), Mimic (turned the head), RUPTURE (title screen). Store pages were read as stored copies, some weeks old. "Own figure" means the maker measured it. Left out: at least 25 posts on X (repo lists, courses, sellers, paid partnerships).

Opus 5.6 by name (one day old): opinions on its writing and two that disagree on its game UI, below. Nothing found on voices, live talk or faces.

## 1. Voices

**Possible today.** Clear, natural speech runs on any home processor. Real acting with a chosen northern accent is offered only by paid services on their own machines, and only they say so.

| Voice | Where it runs | Feeling | British accent | In a sold game |
|---|---|---|---|---|
| Pocket TTS (ours) | processor, about 0.2 s to first sound | little | from the clip | already ruled |
| Phonon 31M (22 Oct) | processor, 64.5 MB, 30 times real time on a MacBook Air (own figure) | no control named | none named | yes, Apache 2.0 |
| Ming-3.0 0.5B (Oct) | 3 GB of files; no home card figure | moods, laughs, voice from a description | none named | yes, MIT |
| Fish Drama 3 (13 Oct) | 20.8 to 37 GB: not on 10 GB | directed line by line | none named | free under $500,000 a year |
| ElevenLabs Voice Design v4 (16 Dec) | their servers, paid | yes, by description | Yorkshire shown, Scouse named by the maker | terms not found |

**Best three**
- ElevenLabs' Yorkshire innkeeper, made from a three-sentence description (maker's own film, 2:09, 16 Dec): https://x.com/ElevenLabsDevs/status/2133306410897469488.
- Phonon, a very small free voice that listeners rate above Kokoro and Chatterbox (1105, 1060, 1021 points): https://gradium.ai/blog/release-phonon-open-weight, votes: https://artificialanalysis.ai/text-to-speech/leaderboard/open-weights (22 Dec)
- Pocket TTS retrained in four hours on one card towards anything a machine can score; word errors fell from 5.9 to 4.0% (4 Dec, own figure): https://alphasignal.ai/news/kyutai-s-gaussian-z-rl-cuts-speech-errors-32-in-four-gpu-hours

**Still fails**
- Epic's COO (17 Dec): voices are much better, Epic builds its own on top of ElevenLabs, but they are "not at the level of great human performers yet": https://x.com/EpicVogel/status/2133658694986657957
- Free voices retrained on Lancashire speech either swallowed sounds or drifted towards Geordie (9 May): https://netlinux-ai.github.io/2026/05/09/f5-vs-styletts2-tradeoff/. They used named broadcasters without consent, so they are proof only.
- A Skyrim talk mod chose Pocket for live talk and says it is weak at "complex emotional delivery": https://goncalo22.github.io/SkyrimNet-GamePlugin/Text%20to%20Speech/pocket
- ARC Raiders is replacing its AI voices with people (3 Nov): https://kotaku.com/?p=2000752744

**Different from what we knew.** Making a Yorkshire voice from a description is new since 16 December; ElevenLabs has offered ready Yorkshire voices since August 2024 (https://elevenlabs.io/blog/create-realistic-yorkshire-accent-text-to-speech). No independent judgement of its accents was found. For free voices the evidence is weak: 25 listeners, 21 of them North American, gave copied voices 4.1 to 4.5 of 5 against 4.68 for real recordings, averaged over ten accents (https://arxiv.org/html/2603.14328v1). In a later Edinburgh study with listeners from the accent's own region, MaskGCT got only about 2.5 on two Scottish voices (https://arxiv.org/pdf/2610.37912; other method, not to be set side by side). Neither tested Pocket or a Yorkshire voice.

## 2. Live speech

**Possible today.** A spoken answer in about 1.6 seconds, wholly on a player's PC, has been measured by its maker on ordinary gaming PCs. The newest models listen while they talk and can be cut off, but run on servers or cards of 32 GB and more.

| Service or model | First sound | Price per connected hour | Interrupting |
|---|---|---|---|
| GPT-Live-1.2 (18 Dec) | not stated | $3.00, idle $1.20 | yes; 40 preset voices |
| Gemini Live Duplex 1 (16 Dec) | 0.58 s | $5.40 | yes; no own voices |
| Soniox Omnio (15 Dec) | not stated | $2.40 | yes; own voice possible |
| Fish Realtime1-Mini (14 Dec) | 1.07 s (own figure) | $1.20 | yes |
| Sophon v2, free to run (8 Dec) | 0.25 s on a data centre card | none; 32 GB needed | yes |

Sources: https://www.i-scoop.eu/gpt-live-1-2/, https://www.voiceaispace.com/articles/google-gemini-live-duplex-1-full-duplex-voice-model, https://soniox.com/blog/introducing-soniox-omnio, https://www.voiceaispace.com/articles/fish-audio-realtime1-mini-open-weight-voice-agent, https://rits.shanghai.nyu.edu/ai/sophon-realtime-v2-tries-to-think-while-it-talks/. Our own talk costs $0.12 to 0.16 per hour of play; the two are not the same measure, since a game connects only while people talk.

**Best three**
- PUBG Ally (Krafton, 25 and 29 Sep), all Krafton's own figures: one plain exchange took 1.62 s on an RTX 4060-class PC and 3.36 s from the cloud; six rounds of the model took under 5 s against over 10. In a blind test with 154 people, on the first version, the small model on the PC beat the cloud model 69.5 to 18.8%; with equal delay the cloud won 52.4 to 31.1%. Speed decided. The 39,000 sessions came from 1,046 paid adults. Push to talk, no interrupting. https://www.alphaxiv.org/abs/2609.29837, https://www.invenglobal.com/articles/26592/built-a-teammate-got-a-chat-partner-kraftons-first-scorecard-for-pubg-ally
- Eruin, a fantasy RPG demo (17 Nov): microphone or keyboard; hearing, reply and voice run on the player's PC, by the maker's word; lip sync is promised on the unreleased full game's page. 12 GB recommended (RX 6700 XT), 6 GB minimum. No player reviews and no speed figure; not played by me. https://store.steampowered.com/app/5369680
- Detective Sherlock (21 Aug, 87% of 468 reviews on 18 Nov; last 30 days 57% of 14): talk praised as alive "rather than scripted", voices called "a total miss because they cannot convey any emotion". https://store.steampowered.com/app/3561740, https://steamcommunity.com/app/3561740/reviews

**Keeping them truthful.** A study with 33 players let a tree of written clues decide what a suspect may say. Serious inventions fell from 17.8 to 6.3% of answers, early confessions from 10 players to none. Fun did not measurably rise, and some preferred the free version (19 Sep): https://arxiv.org/pdf/2609.23043

**Still fails**
- Whispers from the Star, our example of live talk that works, goes off for good on Wednesday 23 December at 17:00 Zurich time (00:00 on the 24th in Beijing; makers' post: https://x.com/WFTS_Game/status/2132758254921122031). It sold once for $9.99; its makers named "a few dollars" per hour for cloud pictures and the live model together, during the free demo. Queues reached 6 to 8 hours. No offline version: https://technode.com/2026/12/16/mihoyos-first-ai-game-whispers-from-the-star-closes-after-16-months-as-ai-gaming-faces-challenges/, https://eu.36kr.com/en/p/4114273468663297. A player of 158 hours: "a new Stella in every scene".
- Teach My Little Sister How to Drive: over $1,000 a day for a free demo, paid with a bank loan (PC Gamer's headline says a month, its text and the studio say a day): https://vgtimes.com/articles/172297-teach-your-sister-to-drive-ai-costs.html
- Detective Sherlock's people give facts away early and the game does not notice.
- A maker of phone agents says the newest Gemini's British accent "doesn't sound british" (@thebowlboy, 3 Dec).

**Different from what we knew.** Real numbers from a shipped test, though the maker's own; a game that says it does all of it on a home card (12 GB recommended, his has 10); and the example we leaned on goes off tomorrow at 17:00.

## 3. Mouths and faces

**Possible today.** Prepared lines: very good on MetaHumans; photo-like in a browser for one head. Live lines: working in Unreal, thinly proven in a browser.

**Best three**
- Mimic (20 Dec): a photo-like woman speaks for 15 seconds in the browser and can be turned about 45 degrees to each side, no further. Seen by me: convincing from the front and at about 40 degrees; hair edges frayed. It is a moving picture laid on a 3D head, so prepared lines only, with the light baked in. More replies praise it than criticise it; one says "the mouth is moving really badly". https://mimic-face-studio.al3d.chatgpt.site, post: https://x.com/alexfredo87/status/2134777203925917820
- MetaHuman's own voice-driven faces won a test with 30 raters a round on lips, realism and expression, ahead of NVIDIA's Audio2Face and two research models; feeling recognised 71 against 55% (9 June, tested on MetaHuman heads only, read as a digest): https://www.emergentmind.com/papers/2606.10753. Whether it was the live or the offline form is not said there.
- OpenANI-1: free (Apache 2.0), turns a voice into 52 face shapes and body gestures, 5.3 ms a picture on a processor (own figure, film not seen): https://huggingface.co/howdeploy/OpenANI-1

**Still fails**
- Live faces in a browser: gsplat-talkinghead (2 Oct) moves a 3D head's lips live without a server, no speed figures, not tried (https://radiancefields.com/gsplat-talkinghead-brings-lip-synced-gaussian-splat-avatars-to-ai-voice-agents). One demo on NVIDIA's servers needs 1.9 to 3.2 s from text to voice and face (22 Sep): https://forums.developer.nvidia.com/t/a-digital-human-in-a-browser-tab-streaming-audio2face-3d-onto-whatever-rig-the-visitor-brought/383953
- Another developer's new model looks right while its "facial animations are way worse" (@josepho, 18 Dec).
- Nobody publishes what live MetaHuman mouths cost per frame.
- Humanoit lists voice to face; no speaking face was found.

**Different from what we knew.** Today's earlier note (OPUS-5-6-FIELD) had nobody showing a speaking lifelike face in a browser; one now does, for prepared lines. A maker on Epic's forum says the hidden live solver we found works in finished builds (August): https://forums.unrealengine.com/t/odysseyzjh-metahuman-audio-to-face-runtime/2725235. Since 10 December an agent can run every step of Epic's face animation in batches: https://www.gaming.net/metahuman-5-9-opens-animator-to-ai-agents-and-python-scripts/

## 4. Story and dialogue

**Possible today.** Long, branching, fully voiced text by one person with AI. No AI-written story was found that many players praise.

**Best three**
- COMMITTED (8 to 19 Dec, free, browser): one man; about 144,000 words, 2,600 choices, about 500 recalled later, all voiced (own figures, his posts on X). Credits in the game: story and design by him; writing and code with Claude, Codex and Gemini. The opening I read is short, concrete and not machine-like. Only 177 plays, so no verdict from players. https://opengame.io/g/m8eufycpft
- One crime scene written by seven models (21 Nov, one person's test): Fable 5.2 best at leaving a threat unsaid, Opus 5.5 best built, GPT-6.2 Sol flat in cold talk, Gemini 4 Argon sent an outline: https://pub.towardsai.net/did-claude-get-worse-at-writing-opus-4-6-vs-5-5-vs-fable-5-2-c87c69d46c95
- Stock phrases measured in talking characters: one appeared in 59% of replies. Limits per phrase, a list of gestures per mood and the rules placed last cut repeats by 20 to 30%; a full ban made "robots" (22 Feb, own figures): https://phasespace-co.pages.dev/blog/why-your-llm-npcs-sound-the-same

**Opus 5.6.** Ethan Mollick (22 Dec): a script "quite good but has definite Claudisms", such as an ending where everything works out: https://x.com/emollick/status/2135215799455383837. Chase Brower (21 Dec): its prose is "a literal war crime". Rankings disagree: people put Opus 5 tenth, model judges first (31 Aug): https://www.digitalapplied.com/blog/which-ai-model-writes-best-leaderboards-disagree

**Still fails**
- Two praised story games were punished this month for small amounts of unchecked AI text. Crusader Kings III's expansion stands at "Overwhelmingly Negative" (17% of 1,598 English reviews, Steam copy of 21 Dec), Suzerain's at "Mostly Negative" (29% of 648). Both directors admitted it; players also blame that it was not disclosed: https://www.gamingonlinux.com/2026/12/trouble-in-paradox-land-as-ai-slop-text-makes-its-way-into-crusader-kings-iii-silk-silver/, https://www.gamingonlinux.com/2026/12/after-complaints-about-ai-the-game-director-for-suzerain-apologises-and-confirms-its-use/
- What gave it away was repetition, such as "coin is coin" too often: https://www.tweaktown.com/news/115130/crusader-kings-3-director-admits-using-ai-to-write-dlc-events-after-players-spot-suspicious-wording/index.html
- Epic's COO: AI writing comes out "polished and safe, but also potentially boring", though "the raw writing capabilities are there" beside a great writer.

**Different from what we knew.** Players now recognise the style within weeks, and in both cases the fault named was the missing second reader.

## 5. UI

**Possible today.** Menus that look professional, when the maker brings a strong look of their own. Left alone, each model repeats its house style.

**Best three**
- COMMITTED: title menu, a pop-up book for the story, a hero sheet on parchment, talk log, text size and font choices. Seen by me: the best AI-made game UI found. The method for the UI is not told; pictures came from a model tuned to his own painting style.
- RUPTURE (19 Dec): a sharp title screen over a rainy courtyard, seen by me: https://rupture.al3d.chatgpt.site
- One More Take (16 Nov): a picture model draws mock-ups first, then every piece of menu and HUD; Claude builds it in Unreal 5.9: https://x.com/chongdashu/status/2122150154316988471

**Methods that recur:** many real examples gathered first, one whole-screen picture before any part, letters set by the engine and not drawn.
- Bero (22 Dec) gave Opus 5.6 hundreds of references and a written list; it did the HUD in one go after days of polishing with Astra: https://x.com/meunomeebero/status/2135153345459294492
- NAAG Studio (13 Dec) turned 2,315 screens into 722 packs, because the UIs "all looks the same with curved corners": https://x.com/NAAGStudio/status/2132231700981940230

**Still fails**
- Opus 5.6 in its hidden test was called "terrible at video game UI design" (3 Dec, no pictures given): https://x.com/follistatindev/status/2128455025181532523. Bero says the opposite.
- No good AI-made town map, notebook or phone screen was found, apart from COMMITTED's book.

**Different from what we knew.** Little. Correction 17:45: the first version said we had nothing on UI. Wrong: the reader was not given it. We have the interface research of 1 October (production/research/ui-design), the look he picked that day, the evening paper, with its style guide and screens (production/design/ui), the study of thirteen games' record books of 28 November (production/lane/helper/LEDGER-INTERFACE-RESEARCH-2026-11-28.md) and BLUEPRINT-06-interface. New here is only how makers get a model to draw good screens.

## Weak spots

About half an hour of reading, not the three hours asked for. Claims on Mimic, Eruin and COMMITTED rest on their makers alone; PUBG Ally on Krafton's own paper. Three pages the reading tool refused were read by another route (ElevenLabs' blog under its Swedish address, removed above; the PUBG and MetaHuman papers through digest pages, kept and marked). Reddit was not read.
