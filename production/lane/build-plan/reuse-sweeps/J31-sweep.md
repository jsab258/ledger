# Reuse sweep: C1, C1b, C2, C2b, C2c, C3, C4, C7b, C8, C8b

Read-only sweep of HEAD (origin/stage-1-build plus the lane's own commit). Every repository path named as earlier work in this sweep and every path in the entries file exists in HEAD and was checked with `git cat-file -e HEAD:<path>`; quoted Reads lines keep the blocks' own short forms. Steps swept: 10. Steps with findings: 10 (sure or likely in 10, worth a look in 5 steps: C1, C1b, C2b, C4, C7b). Entries written: `production/lane/build-plan/reuse-sweeps/J31-entries.json`.

## Summary (most costly miss first)

1. C7b (traffic): the traffic stage 1 reference model and its eight golden traces (`tools/lane/traffic/`) and the driving study's traffic and signals (`production/lane/blueprint/quay-run/source/src/traffic.js`, `signals.js`), which already brake for people and horn at 3 and 10 s, are named by no block. Sure.
2. C3 (act menu): the town code's typed-text router, response validator, content rule and AI notice (`ledger/Assets/Scripts/Core/IntentRouter.cs`, `ContentRule.cs`, `ContentWords.cs`, `AiNotice.cs`), the content gate tool and the brain harness with its RT-14 reader tags are named by no block. Sure.
3. C2b, C2c, C8b (sound and telephone): the cloud week's 97-file sound build with its small-speaker radio filter, through-wall voices and phone box set (`production/cloud-week/sound/`) and the town code's acoustics and phone rules (`ledger/Assets/Scripts/Core/Acoustics.cs`, `Phones.cs`) are named by no block. Likely.
4. C1, C1b (crowd, bodies and faces): the ambient line cooldown rules and 30-minute walk check (`production/cloud-week/lines/`), the population and occupancy rules (`Population.cs`, `Occupancy.cs`), the body and wardrobe rules (`Physique.cs`, `Wardrobe.cs`, `BodyArchetype.cs`) and the idle and clone-perception research notes are not named. Likely.
5. C2, C4, C8 (walk-round, Ledger, fares): Sheila's walk-round in `DayOne.cs` and paper scene 01, the frozen S01 drivers, the game's existing Ledger screen and fares code and the economy run's weekly flow audit are not named. Likely.

---

## C1 The crowd

Finding C1-1 (likely)
- Must make: no line repeated by the same speaker within 30 real minutes, no shared street line heard twice in one real hour, and a crowd that talks without repeats.
- Earlier work: production/cloud-week/lines/rules.json, production/cloud-week/lines/check_lines.py, production/cloud-week/lines/walk_sim.py, production/cloud-week/lines/lines.json, production/cloud-week/lines/checks/walk_v1.json, production/cloud-week/lines/NOTES.md.
- Holds: the ambient line bank (1,626 lines, 13 kinds, 14 situations, 34 places) with cooldowns, variety, priority and silence as data, each number carrying its reason and source; `check_lines.py` passes 2,500 of 2,500 rows and catches 62 of 62 seeded faults, and `walk_sim.py` plays a thirty-minute walk through the rules.
- Named by the block? No. Reads line: "4.1.1 4.2.1; build/notes/SCOUT-crowd.md; data/routines.json, crowd.json, people/, timetables.json, places.json." The converted data/lines/shared-street.json keeps the bank's cooldown groups, and src/talk_lines.js already holds once-a-week and once-a-day rules.
- Add to block: reuse rules.json's cooldown groups and walk_sim.py's thirty-minute walk as the model for C1's repeat test, and name data/lines/shared-street.json and src/talk_lines.js as where the lines and rules already live.

Finding C1-2 (likely)
- Must make: the people drawn at Quay Street's parade front in the hour bands and weather cuts, at least three places open with people at 23:00, and the crowd counts by zone.
- Earlier work: ledger/Assets/Scripts/Core/Population.cs, ledger/Assets/Scripts/Core/Occupancy.cs, ledger/Assets/Scripts/Core/TownRounds.cs, game-design/research/inhabited-street.md.
- Holds: `Population.cs` sets three bands (Near walker with a full brain, Mid in the gossip mill, Far as a statistical record) with caps and a deterministic promotion rule; `Occupancy.cs` answers who is in at an hour from authored work and circle hours, measures the home fraction over the real population each hour, and drives which windows are lit; `TownRounds.cs` runs six-minute talk rounds; `inhabited-street.md` audits the town's built people systems, including per-name physique, wardrobe, scenario points, bench seats, LOD budget and 4,188 window occupancy entries.
- Named by the block? No. Reads line: "4.1.1 4.2.1; build/notes/SCOUT-crowd.md; data/routines.json, crowd.json, people/, timetables.json, places.json." The body rules are listed again under C1b.
- Add to block: name Population.cs's three bands and Occupancy.cs's who-is-in hour rule as the model for crowd counts, open places at night and window light, and point at inhabited-street.md for the measured costs.

Finding C1-3 (worth a look)
- Must make: every named person keeps his schedule rows and the street's facts and answers.
- Earlier work: production/cloud-week/town/people.json, production/cloud-week/town/check_town.py, production/cloud-week/town/NOTES.md, production/cloud-week/town/authored/.
- Holds: 44 people (14 principals, 30 regulars) with 1,162 authored facts, a schedule, who they talk to, five rumours and ten answers; `check_town.py` passes 619 of 619 rows.
- Named by the block? No (data/people and data/routines.json are named and already converted from it; data/crowd.json's sources cite production/cloud-week/town/people.json for kept extras). Add to block: a note that the cloud-week town set is the older source of schedules and answers, kept only where data/people or routines.json lacks a row.

## C1b Bodies, faces and clothes

Finding C1b-1 (sure)
- Must make: the quay crowd shows no stiff idle and nobody frozen stiff (5.2.5).
- Earlier work: production/research/natural-idles/NOTE.md.
- Holds: the studio method for natural idles: a base idle loop of 8 to 12 s with a weight shift; idle breaks every 30 to 60 s; additive breathing of 1 to 2 cm at about 15 to 20 breaths a minute; head and eye look-at as its own layer; and no two people in step, with a random start point, play rate 0.9 to 1.1, different blend times and a different base idle from the neighbour.
- Named by the block? No. Reads line: "5.11.1 5.11.2; data/people/, crowd.json." The note prescribes at least 4 base idles per sex, 8 to 12 breaks, 2 speaker and 2 listener loops and 6 to 10 talk gestures, and says why.
- Add to block: cite the note's variation counts and layer order as the method for 5.2.5, and check Fable's drawn figures against the same list.

Finding C1b-2 (sure)
- Must make: no identical pair of people in one frame (5.1.5), and height, build and age differing as the people data holds them (GV2).
- Earlier work: production/research/casting/notes/crowd.md.
- Holds: measured perception results from Clone Attack and others: appearance clones are spotted in seconds, motion clones take about twice as long; spending variety on head, hair, headwear and upper-body colour or pattern reads best; playing cloned walks out of step hides appearance clones, and a random walk is no better than a characteristic one; clothing silhouette and pattern read before face; body shape does not hide repeated walks.
- Named by the block? No. Reads line: "5.11.1 5.11.2; data/people/, crowd.json." Add to block: use the note's variety rules for 5.1.5 and GV2, especially head, upper body, out-of-step motion and a per-person scale of about 5 percent.

Finding C1b-3 (likely)
- Must make: a body per person from height, build and age (GV2) and 1990 clothes that vary across the crowd.
- Earlier work: ledger/Assets/Scripts/Core/Physique.cs, ledger/Assets/Scripts/Core/Wardrobe.cs, ledger/Assets/Scripts/Core/BodyArchetype.cs, ledger/Assets/Scripts/Core/Proportion.cs.
- Holds: `Physique.cs` derives height, breadth, head scale, gait and idle phase from the name, never rolled, so the same person keeps the same body across sessions and saves; `Wardrobe.cs` holds eight authored 1990 colour bands with a crowd ceiling so passers-by never outshine the cast; `BodyArchetype.cs` assigns female and old walk clips from the model name; `Proportion.cs` measures the ratio rather than using a caricature list.
- Named by the block? No. Reads line: "5.11.1 5.11.2; data/people/, crowd.json." data/people look already holds h, b and skin, and src/render/rig.js and tailor.js already dress the game's figures.
- Add to block: extend the game's existing figures, rig and tailor; take the wardrobe variation bands and gait and archetype rules from these Core files rather than inventing new ones.

Finding C1b-4 (worth a look)
- Must make: the clothes and bodies the crowd and the cab's paint layer add carry C5's grime and period lettering, C6's wet rows and C7's night standards (5.11.4).
- Earlier work: production/research/plain-1990-clothes/NOTE.md, src/render/tailor.js, src/render/rig.js, src/render/figures.js, src/render/actors.js.
- Holds: the 1990 clothes research note, and the game's tailor that cuts each garment as a shell from the body with the body's bone weights, the rig that loads the Quaternius people and falls back to the drawn figures, and the actor door that picks between them.
- Named by the block? No (game files are visible under src/). Add to block: name tailor.js and rig.js as the existing clothes path, so C1b adjusts the shell material and wet rows there instead of writing a second dresser.

## C2 Sheila's walk-round

Finding C2-1 (likely)
- Must make: Sheila walks her round on her own routine and says her lines at the thing itself; the walk-round ends at the first talk and the flat is up the stair.
- Earlier work: ledger/Assets/Scripts/Core/DayOne.cs, ledger/Assets/Scripts/Core/FirstMoments.cs, ledger/Assets/Scripts/Core/Waiting.cs.
- Holds: `DayOne.cs` holds Sheila's earlier walk-round as five fixed stops in her voice (door, office, drivers, Mickey's locked door, the flat over the office), ending at the talk hint `CanTalk`, and records the arrival story told to those about Mickey's and Ada at her window; `FirstMoments.cs` holds the hint moments and hesitation rules; `Waiting.cs` refuses a wait during the walk-round.
- Named by the block? No. Reads line: "3.6.1 6.7; data/lines/story.json, letters-and-print.json." The five stops differ from C2's six lines, but the stops, the end state and the no-wait rule carry straight over.
- Add to block: name DayOne.cs for the earlier stops and end state, and FirstMoments.cs and Waiting.cs for the talk hint and the wait refusal.

Finding C2-2 (likely)
- Must make: Sheila's six walk-round lines at the things themselves, with the office, fare book, rent book and hooks board staged.
- Earlier work: production/lane/story/paper/scenes/01-the-ferry-and-the-office.md, production/lane/story/paper/frank-written/scenes/01-the-ferry-and-the-office.md.
- Holds: the paper scene 01 (202 lines) stages the arrival, office, Pauline on radio and phone, the cash book and rent book, and has Sheila walk Frank round "a line a stop"; the Frank-written scene 01 (214 lines) is the written-of-record version and cuts the walk-round (data/ledger-texts.json notes this), so the paper scene is where the stop lines still live.
- Named by the block? No. Reads line: "3.6.1 6.7; data/lines/story.json, letters-and-print.json." Add to block: read paper scene 01's staging and stop lines and note which version is of record before writing the six lines.

## C2b The Hook's sound

Finding C2b-1 (likely)
- Must make: every loop and timed sound of the Hook, a television murmuring through lived-in walls at night, and the room reverb's wet level changing over at least 0.5 s with no audible jump across a door (5.5.4, SND-16).
- Earlier work: production/cloud-week/sound/make_sound.py, production/cloud-week/sound/sndlib.py, production/cloud-week/sound/check_sound.py, production/cloud-week/sound/manifest.json, production/cloud-week/sound/NOTES.md, production/cloud-week/sound/BRIEF.md.
- Holds: 97 deterministic WAV recipes (48 kHz, 16 bit) rebuilt from 46 CC0 recordings: 21 seamless 60 to 75 s ambience loops including radio and voices through a window, 40 footsteps in five surfaces, and 36 one-shots including shop and house doors, shop bell and phone box; loudness is measured to BS.1770 targets and `check_sound.py` checks the set. The WAVs themselves are on the PC and rebuilt by one command, not in git.
- Named by the block? No. Reads line: "blueprint/SOUND-PLAN.md; the played key scenes; data/sounds.json, timetables.json." data/sounds.json cites the manifest and make_sound.py in its sources, so the builder can reach them through data, but the block does not name them.
- Add to block: reuse the cloud-week beds and one-shots that data/sounds.json already lists, and make_sound.py's `room_ir` and circular filters for the room sound; do not synthesise a second street bed.

Finding C2b-2 (likely)
- Must make: occlusion and room space (a television through a wall, a door closing the room's reverb) and the voice bed dropping at least 6 dB during a line (5.5.7).
- Earlier work: ledger/Assets/Scripts/Core/Acoustics.cs.
- Holds: the town code's acoustic rules: four space kinds (outdoors, room, alley, hall), distance gain, a hard occlusion ceiling at 700 Hz through a wall, intelligibility against a words threshold, the 300 to 3400 Hz telephone passband with its low-mid peak, line kinds worst to best and a clarity ceiling per line.
- Named by the block? No. Reads line: "blueprint/SOUND-PLAN.md; the played key scenes; data/sounds.json, timetables.json." Add to block: cite Acoustics.cs for the wall and room filtering numbers behind 5.5.4, and data/rooms.json's reverb rows for the per-room wet and 0.5 s crossfade.

Finding C2b-3 (worth a look)
- Must make: with the sound-shown assist on, each of four cues (Frank's loud noise, a street gone quiet, a shout, a car heard) shows its word at the screen's edge, and none shows with the assist off (8.4.1, SND-26).
- Earlier work: src/game/feel.js, src/main.js, src/ax_options.js, src/audio.js, test/builder/a6_sound_and_reading_check.mjs.
- Holds: `soundShown` already shows words for loud deeds and a quiet street, with the assist switch in the settings rows and meters and buses in `audio.js`; `a6_sound_and_reading_check.mjs` drives the settings by keys and checks sliders, mono, voices clear and loud-noise softening.
- Named by the block? No (game files are visible under src/). Add to block: extend the existing `soundShown` switch and its audio options; the four cues are additions to it, not a new assist.

## C2c The radio station

Finding C2c-1 (likely)
- Must make: every radio item through the small-speaker filter, and the radio heard on the caff's and office's sets over the street bed.
- Earlier work: production/cloud-week/sound/make_sound.py (build_radio, build_voices), production/cloud-week/sound/manifest.json, production/cloud-week/sound/NOTES.md.
- Holds: `build_radio` makes a small speaker in a room next door: a 300 to 3000 Hz band-pass for the speaker cone, cone drive and body colour, a faint hiss, speech in bursts with gaps and grain babble so no word survives, then a low-pass through the window; `amb_radio_day`, `amb_radio_night` and `amb_radio_rain` are built loops and `build_voices` uses the same through-a-wall cut for voices.
- Named by the block? No. Reads line: "5.5.7; data/sounds.json, light-weather.json, timetables.json; build/pc/MEDIA.json." data/sounds.json's radio rules name the small-speaker filter but the block never names the code or its numbers, nor the loop files.
- Add to block: apply the same 300 to 3000 Hz band, hiss and cone colour from `build_radio` to the station's speech and music items, and reuse the three `amb_radio_*` loops for sets heard from outside or in another room.

## C3 The act menu

Finding C3-1 (sure)
- Must make: a typed line is read into at most one of RT-14's ten acts and answered in character, two conflicting acts are answered as not understood, and the reader meets 95 percent of lines and 90 percent of hard lines on RT14-SET-2026-11-21.jsonl with every amount exact (RT-14, R20).
- Earlier work: ledger/Assets/Scripts/Core/IntentRouter.cs, ledger/Assets/Scripts/Core/RouterExamples.cs, ledger/Assets/Scripts/Core/ResponseValidator.cs, ledger/Assets/Resources/router-examples.json, production/research/conversation-model-capability/PAID-ROUTER-TEST.md.
- Holds: `IntentRouter.cs` (766 lines) classifies typed text against the verbs actually available live and returns mechanical, novel or speech, insisting it classifies and never decides; `RouterExamples.cs` and `router-examples.json` hold the worked examples; `ResponseValidator.cs` checks replies; `PAID-ROUTER-TEST.md` records a 42-line test on claude-haiku-4-5 where the lexical path alone got 18 of 42 and the shipped prompt got 41 of 42, with tokens, cost and timings.
- Named by the block? No. Reads line: "6.7 3.6.1; FOUNDATION B.5; data/line-situations.json, lines/frank.json; production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl." The town router classifies verbs, not talk acts, but its closed-set rule, example set and validator are the same pattern and the paid test is the measurement method.
- Add to block: use the closed-set classifier and response validator as the structure of the RT-14 act reader, read PAID-ROUTER-TEST.md for the accuracy and cost method, and say whether the reader is lexical, model-backed or both.

Finding C3-2 (sure)
- Must make: the AI notice once before the first talk, and the runtime content guard screening every suggested and typed line before it is heard (8.8, R21).
- Earlier work: ledger/Assets/Scripts/Core/ContentRule.cs, ledger/Assets/Scripts/Core/ContentWords.cs, ledger/Assets/Scripts/Core/AiNotice.cs, tools/content-gate.py, data/content-words.json.
- Holds: `ContentRule.cs` holds the speech rules and `ContentWords.cs` is generated from `tools/content-gate.py --emit-core` (one word list, 88 patterns, checked equal to data/content-words.json); `AiNotice.cs` holds the notice's title, text and relay wording, shown once before the first talk; `content-gate.py` carries the allowlist, self-test and enforceable-limits report.
- Named by the block? No. Reads line: "6.7 3.6.1; FOUNDATION B.5; data/line-situations.json, lines/frank.json; production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl." data/content-words.json is not named either; src/talk.js's own regex and `talkNotice` flag are in the game.
- Add to block: use tools/content-gate.py and data/content-words.json as the one content list for the guard, and AiNotice.cs for the notice's words and once-only rule; keep the guard on the browser side as well as the gate.

Finding C3-3 (likely)
- Must make: the reader's tests and the runtime guard's red-team proof, with a record of what was carried out.
- Earlier work: production/lane/blueprint/ai-brain/brain_harness.py, production/lane/blueprint/ai-brain/rerun-2026-12/rerun_harness.py, production/lane/blueprint/ai-brain/rerun-2026-12/PLAN.md.
- Holds: the harnesses hold the fifteen encounter moments, the `allowed_set` and `rules_outcome` functions, the classifier tags, breaker lines written to slip past the reader, the guarded money, freedom and life moments, and a deterministic re-run on the adopted rules with full transcripts and metrics.
- Named by the block? Only BRAIN-SWITCH.md is named in Builds, not the harness. Reads line: "6.7 3.6.1; FOUNDATION B.5; data/line-situations.json, lines/frank.json; production/lane/design-proof/typed-talk/RT14-SET-2026-11-21.jsonl." Add to block: reuse the harness's red-team lines and allowed-set checks as C3's guard and reader test, and its record of each decision.

## C4 The Ledger

Finding C4-1 (likely)
- Must make: S01 whole twice and the 7.1 bar log on every run from New game, with control within 1.5 minutes and the ferry shot skippable.
- Earlier work: test/drivers/S01/walk.mjs, test/drivers/S01/to-sheila.mjs.
- Holds: the frozen S01 drivers walk Frank from the title to Mickey's door by keys and cues alone, then press the use key, enter the office and walk to Sheila, steering only by what the game draws and stops on; the run is reload-safe and works by pad in place of keys.
- Named by the block? No. Reads line: "6.1.1 6.1.2 6.2.4 R22; data/ledger-texts.json." Add to block: reuse the S01 drivers for the S01 whole runs and the bar log, and name them as the existing opening route.

Finding C4-2 (likely)
- Must make: the Ledger's four stage 1 pages (Open, People, Day book, Money in words), every line traced to a deed Frank saw, heard, did or was told of with the cause said (6.2.1 to 6.2.4).
- Earlier work: src/ledger.js, src/ledger_screen.js, src/game/ledgerx.js, src/money.js, src/game/pieces/money.js.
- Holds: `src/ledger.js` books each act by basis (saw, heard, did, was told), tracks names and beliefs and opens entries; `src/ledger_screen.js` already draws the four parts People, Day book, Open and Money, with page keys and a letter jump; `src/game/ledgerx.js` opens letters and papers and records signs he was shown; `src/money.js` and `src/game/pieces/money.js` record every pound as a flow and render money in words.
- Named by the block? No. Reads line: "6.1.1 6.1.2 6.2.4 R22; data/ledger-texts.json." The files are in the game, visible to the builder; the block should stop a second Ledger being built.
- Add to block: extend the existing src/ledger.js and src/ledger_screen.js for the four stage 1 pages rather than building a second Ledger, and use src/money.js's flows and words for the Money page; add the ledger-line trace against the existing basis fields.

Finding C4-3 (worth a look)
- Must make: every line traces to what Frank saw, heard, did or was told of, the cause said.
- Earlier work: ledger/Assets/Scripts/Core/Observation.cs, ledger/Assets/Scripts/Core/PlayerKnowledge.cs.
- Holds: `Observation.cs` (526 lines) fills seven witness slots independently from what senses reached a witness; `PlayerKnowledge.cs` holds a player belief-state snapshot with source and confidence, never ground truth.
- Named by the block? No. Reads line: "6.1.1 6.1.2 6.2.4 R22; data/ledger-texts.json." Add to block: use Observation.cs's slot names as the cause vocabulary behind a traced line, where stage 1 needs more than saw, heard, did, was told.

## C7b The rest of the Hook and its traffic

Finding C7b-1 (sure)
- Must make: the way from the office to the chapel driven among traffic, with other drivers always braking for people and a timer against GD-01's provisional crossing bands.
- Earlier work: tools/lane/traffic/traffic_model.py, tools/lane/traffic/rates.json, tools/lane/traffic/cars.json, tools/lane/traffic/lanes.json, tools/lane/traffic/make_goldens.py, tools/lane/traffic/test_traffic_model.py, tools/lane/traffic/goldens/G1-free-road.csv, tools/lane/traffic/goldens/G8-blocked-rush.csv, production/lane/TRAFFIC-STAGE1-REFERENCE-MODEL-2026-11-18.md.
- Holds: the behaviour of record for background cars: a clock-seeded timetable by hour band (50 s rush to 450 s night, two lanes), a pool of three, the Intelligent Driver Model with published city values, a 20 mph cap at the street mouth, a person in the road 30 m ahead is a standing obstacle stopped 2 m behind with horns at 3 and 10 s, an emergency stop at 0.3 m short, brake lamps and wheel radius; 59 checks pass and eight golden traces G1 to G8 pin the numbers.
- Named by the block? No. Reads line: "4.1.1 4.1.5 4.2.1; data/map.json (its road graph; crossing lengths recomputed from it at C7b), vehicles.json, data/line-situations.json." Nothing in the block names the model, the goldens or the README.
- Add to block: port or match tools/lane/traffic's model and its eight goldens for other drivers, especially the give-way-to-people and horn rules, and measure the lane lengths in lanes.json from data/map.json before regenerating goldens.

Finding C7b-2 (sure)
- Must make: traffic across the rest of the Hook's junctions and lanes, with signals and other drivers, and parked cars that do not block people.
- Earlier work: production/lane/blueprint/quay-run/source/src/traffic.js, production/lane/blueprint/quay-run/source/src/signals.js.
- Holds: `traffic.js` (553 lines) has lanes that keep to the left, junction connectors and give-way arms, a roundabout node, parked cars placed mid-block, AI drivers, loose crates and pedestrians; `signals.js` is the British sequence (red, red and amber, green, amber) with cycle time and the `mayGo` rule for amber. It is in EARLIER-WORK as QR-CHASE for B3 only; C7b needs the same files for its ordinary traffic.
- Named by the block? No. Reads line: "4.1.1 4.1.5 4.2.1; data/map.json (its road graph; crossing lengths recomputed from it at C7b), vehicles.json, data/line-situations.json." Add to block: read traffic.js and signals.js for the junction and signal rules before writing new traffic, and say which parts the road graph at C7b changes.

Finding C7b-3 (likely)
- Must make: other drivers always brake for people, and no car overlaps or drives through a red or through a person.
- Earlier work: ledger/Assets/Scripts/Core/Traffic.cs.
- Holds: the town code's deterministic engine-free traffic model (1,406 lines): vehicle kinds as data (car, van, bus, taxi, bike), and the four properties its tests hold, that nobody overlaps, nobody drives through a red, nobody drives through a person, and the grid never wedges; a knock-down hurts but never kills, and a witness names the vehicle kind.
- Named by the block? No. Reads line: "4.1.1 4.1.5 4.2.1; data/map.json (its road graph; crossing lengths recomputed from it at C7b), vehicles.json, data/line-situations.json." Add to block: use Traffic.cs's properties as extra C7b checks beside the stage 1 goldens, and its witness-naming rule if a car event must reach a witness.

Finding C7b-4 (worth a look)
- Must make: crossings timed against GD-01's provisional bands (ferry landing to the north road: 60 to 100 s by car, 3 to 5 real minutes on foot).
- Earlier work: production/lane/design-proof/DEFINITIONS-2026-11-21.md, production/lane/blueprint/BLUEPRINT-04-place.md.
- Holds: the definition and the arithmetic: a crossing of 548 m with three corners, about 66 s for the ordinary-driving bot at 20 mph on straights and 10 mph through corners, and 44 s at 28 mph throughout, which keeps the 60 to 100 s band pending measurement.
- Named by the block? No, though Proves names GD-01. Add to block: read DEFINITIONS GD-01 for how the bands were worked out and recompute the route lengths from data/map.json as the block says.

## C8 Fares by landmark

Finding C8-1 (likely)
- Must make: every fare priced inside the £2.50 to £3.50 band with data/fares.json rules.pay changed to the ruling, and money changing only by recorded flows, each with a source deed.
- Earlier work: production/lane/blueprint/economy/economy_run.py, production/lane/blueprint/economy/ECONOMY-DESIGN-2026-11-26.md, production/lane/blueprint/economy/PRICES-WAGES-1990.md, production/lane/blueprint/economy/pass-2026-12/economy_pass.py, production/lane/blueprint/economy/pass-2026-12/money-figures.json, production/lane/blueprint/economy/pass-2026-12/run_checks.py.
- Holds: a 13-week weekly money model with four play styles, 300 seeded runs each, and a flows audit at each week's end (book plus tin plus pocket plus loans out); the pass 4b files apply the 24 Nov tariff (60p plus 80p a mile, a quarter more at night and on Sunday) and hold the corrected figures; the deterministic run records "the flows balance every week in every run". Note that `economy_run.py` still carries the older 80p plus 1.10 a mile constants at its top, while pass 4b and data/fares.json hold the ruling.
- Named by the block? No. Reads line: "1.2.1 3.4.3 6.2.1; data/fares.json, places.json." Add to block: use the economy pass 4b figures for the fare band check and the weekly flows audit as the model for C8's money invariant; take the tariff from data/fares.json, not economy_run.py's old constants.

Finding C8-2 (likely)
- Must make: the fare taken by landmark, driven, paid and booked, with the wrinkles and no ride repeated (FIT-G7), and the paper map read.
- Earlier work: src/fares.js, src/game/fares.js, src/money.js, data/lines/directions.json, production/lane/writing/stage1/drafts/routes-stage1.json.
- Holds: `src/game/fares.js` already implements fares with stories, seven wrinkles, the offer log with no repeat in a week, Pauline's landmark way and the pickup, carrying and drop-off states; `src/fares.js` holds the prototype cab's radio offer, pickup spots and destinations; data/lines/directions.json holds 163 landmark direction lines; the writing draft holds the stage 1 route lines.
- Named by the block? No. Reads line: "1.2.1 3.4.3 6.2.1; data/fares.json, places.json." Add to block: extend src/game/fares.js and src/fares.js, and read data/lines/directions.json for the landmark words.

## C8b The radio set and the telephone

Finding C8b-1 (likely)
- Must make: each call opens with squelch on a band-limited voice, reception worsens where the data marks, and the hiss stops with the set off (3.4.3, SND-PHONE, SND-29).
- Earlier work: ledger/Assets/Scripts/Core/Acoustics.cs, ledger/Assets/Scripts/Core/Phones.cs.
- Holds: `Acoustics.cs` sets the telephone passband at 300 to 3400 Hz, a low-mid peak so the voice reads as a telephone rather than a wall, line kinds from worst to best with a clarity ceiling per line, and occlusion rules; `Phones.cs` (304 lines) makes a phone a place rather than a pocket, so the line rings where the person is, at the hours that line is live, and a poor line makes the voice unfaithful, a message passes as talk with an extra hop, and a call can fail on schedule.
- Named by the block? No. Reads line: "3.4.1 5.5.7; data/sounds.json." data/sounds.json holds the SND-PHONE and SND-29 rows, but the block does not name the town code's acoustic and phone rules.
- Add to block: apply the 300 to 3400 Hz band, peak and line clarity ceilings from Acoustics.cs and the place-and-hours reach rules from Phones.cs, so reception worsens by line and place as the data marks.

Finding C8b-2 (likely)
- Must make: the set's sounds and the telephone's sounds, including ring and squelch.
- Earlier work: production/cloud-week/sound/make_sound.py, production/cloud-week/sound/manifest.json, production/cloud-week/sound/NOTES.md (same entry as C2b-1).
- Holds: the 36 one-shots include the phone box door creak, door shut and a telephone ringing, and the 21 loops include radio and voices through glass; all are deterministic recipes with sha256 in manifest.json and measured loudness targets.
- Named by the block? No. Reads line: "3.4.1 5.5.7; data/sounds.json." Add to block: use the cloud-week phone box and radio loops and one-shots where data/sounds.json's file ids point to them, and make only the squelch and line filters new.

---

## Nothing found

None: all ten steps had at least one finding.
