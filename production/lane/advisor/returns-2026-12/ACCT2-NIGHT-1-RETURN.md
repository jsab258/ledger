# ACCT2-NIGHT-1: the return

One local Claude Code session (Opus 5.5) on his work Mac, second account, from 8 December 2026 at about 15:55. Clone in ~/ledger-acct2, blob-filtered and sparse; lane-2026-11, stage-1-build, pc-inbox and pc-results fetched. A dry-run push of a pc2/test branch worked with the Mac's own GitHub sign-in, so every job is pushed to its own pc2/ branch and no zip was needed. No sudo, nothing installed system-wide, no subagents, no sign-in, no key or token printed or stored. caffeinate ran for the session.

Job A, the radio's words and music briefs: done, as a draft for the advisor (branch pc2/radio-writing). build/pc/RADIO-DRAFT.json holds 217 items in BRIEF.json's shape (id, kind, speaker, words or music, length_s, path), with when each plays in a separate "play" map so the items keep that shape: 5 idents, 36 presenter links (11 of them back-announce a tune), 10 dedications, 47 news pieces (43 items from the Pilot's fixed items, each with a date window, and 4 frame lines), 30 weather pieces (15 for today, 6 for tomorrow, 4 sea-area rows, 4 for the weather now, 1 lead-in), 61 ferry pieces made from timetables.json by the script, 15 adverts, 11 period instrumentals and 2 jingle beds. build/pc/RADIO-DRAFT.md is the readable copy; build/pc/radio_draft.py writes both from stage-1-build's data and refuses to write if a fact it states disagrees with that data. Content gate (its scan, as speech): 0 hits over 3,463 words, proved live on a bad sentence; canon gate: clean over 4,107 lines, after the low-register instrument's usual name (also a real brand name, on the gate's token list) was reworded out of the music briefs. Nothing voiced. For the advisor: the station name "Lodestar Radio" on 102.6 is proposed, not minted (one web search found no such UK station); no person in data/people is flagged for the air, so the dedications name nobody; four Pilot items were left out where the data disagrees with itself (market days, the Washeteria's last wash, Rovers' 1 December venue) or hints at a story (who paid for the glass); no real national news is read (timetables.json says none, canon of 7 Dec allows it); the data's act "The Hallam Trio" is not said on air (Radio Hallam was a real station); three new tunes are titled after canon places and have no act; music cannot fit 500 KB as WAV, so the briefs propose 45 to 75 s Ogg Vorbis loops, a format the advisor must accept or change.

Job B, Ron's and Darren's acted voice: part done (branch pc2/ron-darren-voice). Step 1, the research, is done: production/research/lane/ACTED-REFERENCE-2026-12-08.md, questions first, every source with its link and date read. No acted recording of a British man with an open licence and consent to cloning was found (EmoV-DB, EARS and Expresso are non-commercial, EU-Emotion is for scientific use, EMNS is one woman). Step 2, the samples: not done, by the brief's own condition: Pocket's weights on Hugging Face are gated behind a signed-in account, and the brief forbids signing in; the ungated Pocket cannot take a reference; Chatterbox's weight files (1.06 and 2.13 GB) are over the Mac's 1 GB limit. His PC renders them; the eight lines (four feelings each) are named in the options file. Step 3 is done: production/lane/build-plan/RON-DARREN-VOICE-OPTIONS.md, shortfalls first, four options costed in PC hours for all 287 lines (about 18 minutes of speech). Recommended first: a Chatterbox-made feeling reference fed to Pocket (both on the allowlist, keeps Pocket as the one voice, about 2.5 to 4 PC hours, untried whether Pocket carries the feeling); then Chatterbox direct; VoxCPM2 only on his yes to an allowlist entry; subtitles until a file passes. Owed: a feeling label per line (a cloud writing job) and his yes on the listening page.

Job C, the crowd scout: done as a draft for the advisor (branch pc2/crowd-scout, from stage-1-build). build/notes/SCOUT-crowd.md is the code note for step C1, in the Saltline note's shape: what was read, how each part is made in setting-free words, its numbers, what works, what does not and the points it does not settle. It says how, never what, and the blueprint and FIT-G9 win. It is not the scout 4.8 describes: that is run in his own Fable chat, while this one was built on Opus 5.5 in this session, after the session had read crowd.json's bands, so it was not isolated. The prompt for his own run is production/lane/scouts/crowd/SCOUT-PROMPT.md, and the page this session built is crowd.html beside it (36 KB, one file, three.js from a CDN, nothing else loaded). It was checked in a browser on localhost: the console was clean and nobody appeared in view in any run. After two fixes made during the checks, the count in view fell from 6 to 0 in about 15 s on a jump to late night and rose from 0 to 7 in about 30 s on a jump to the teatime rush. Frame cost and a moving camera were not tested. The canon gate is clean over the note, the prompt and the page, after an ordinary word that is also a real crisps brand on the gate's list was reworded. For him: run the prompt in his own Fable chat if he wants the real scout, or let the advisor accept this note as it stands.

What needs him (gathered from the jobs): mint or refuse the station name; flag the people who may be named in dedications; whether bulletins carry real 1990 national news; the Ogg format for music; the listening page for Ron and Darren, and whether VoxCPM2 joins the allowlist; casting the station's two new voices; the crowd scout, his own Fable run or this draft.

## Second run

ACCT2-NIGHT-2, run on 8 December 2026 from about 16:40 in the same session, under the same rules, after the advisor's decisions of 16:45.

Job D, a feeling for each of Ron's and Darren's lines: done as a draft (branch pc2/ron-darren-voice). build/pc/FEELINGS-DRAFT.json holds a closed set of eight feelings, each with a line for a voice director (calm, joke, upset, threat, wary, nervous, stern, alarm), and one entry for every one of the 287 lines in pc-inbox's BRIEF.json (Ron 153, Darren 134). Each was judged from the scene it plays in, using stage-1-build's data/lines records (situation, conditions, delivery, and the story records' "for" and "when" notes). "Why" is filled for 22 lines, where the words alone would mislead. The counts are calm 94, joke 94, wary 54, stern 15, nervous 11, upset 7, threat 6 and alarm 6. Ron is mostly calm and Darren mostly joke, which fits their parts. build/pc/feelings_draft.py writes both files, and refuses to if an id is missing or extra, a feeling is outside the set, or a line's words differ from data/lines. For the listening page: seven of the options file's eight sample lines keep their feeling, but Darren's upset sample (darren.in-rain.04) reads as joke in its scene. His one upset line, s1.stf.hard_look.darren_milner.01, would serve instead. The canon gate is clean.

Job E, the radio's national headlines and two fixes: done as a draft (branch pc2/radio-writing). Stage 1's days are Monday 15 to Wednesday 17 October 1990, from the calendar in light-weather.json and timetables.json. There are two headlines a day, six in all:
- Monday: Gorbachev's Nobel Peace Prize, and John Major's Commons statement on joining the ERM.
- Tuesday: the Prime Minister on the armoured brigade going to the Gulf, and Edward O'Hara taking his seat for Knowsley South.
- Wednesday: the proposed sale of Cammell Laird, and by-elections for Bootle and Bradford North.

Each headline is read from Hansard or the Nobel Committee's press release, with its link and the date read, in build/pc/RADIO-NATIONAL-SOURCES.md. radio_draft.py now refuses to write if a headline's words, link, date read or day disagree with that file. The canon gate flags the Prime Minister's surname as a brand token, so she is called "the Prime Minister". "Pub rock" became "blues-boogie rock", and every one of the 13 music briefs names Ogg Vorbis as its file format. The draft now holds 223 items. Content gate: 0 hits over 3,619 words; canon gate clean. The BBC's "On this day" pages were not used, and the 16 October press digest was not read because its link starts a download. The Kegworth report's publication date could not be confirmed, so it was left out. timetables.json's "no real news" line wants changing in the radio fold.

## Third run

ACCT2-NIGHT-3, run on 8 December 2026 in the same session, straight after the second run's jobs D and E, under the same rules.

Job F, the efficiency study: done (branch pc2/efficiency, from lane-2026-11, pushed at 16:52). production/lane/build-plan/EFFICIENCY-1.md, about 2,880 words, measures where the build's time and allowance went and ranks what to change.

Time. Of 1,223 minutes of wall clock, sessions ran 552 (45%): build 434, verify 115 and review 3. Six of A1's ten build sessions (210 of its 389 minutes) started without the ready-made start. A1 used 341 builder minutes against the 54 to 84 planned. From A1 green to A2 open took 183 minutes, with 63 minutes of sessions in them.

Allowance. The build made 2.7 points a build session hour. Fable has made about 3 points a builder hour since 08:31, against the plan's 7. A green share costs about 12 points, or about 6 without the waste; this is an estimate. So the allowance binds, not the clock.

The ranked changes:
1. calibrate the oracles before a step's first slice;
2. a preflight for every slice;
3. resume a stopped slice rather than restart it;
4. plan Fable from the measured rate;
5. scale effort down for volume steps, as a trial.

Each change has its sources and the date read. The last section lists what the logs do not record. The canon gate is clean.

Job G, TOOLS-B4: done as a draft (branch pc2/tools-b4, from stage-1-build at c0f8f0c9, pushed at 17:14). No lane-only file needed a change, so there is no pc2/tools-b4-lane. The four changes, each with its test:

1. FEEL-ROWS-1 brought up. The twelve files came whole from lane-2026-11. Each was first checked to be identical on stage-1-build to lane's version before the job. The build's own data/tune.json holds the blueprint's rows plus 11 of its own, so FEEL-ROWS-1's 19 changed and 9 new rows were merged into it rather than copied over it. Its 11 rows were kept, for 1,038 in all. Tests: validate_data passes (356 checks, 0 failed); cover_check and order_check give 641 lines over 60 steps with 0 failures; the merged file fits the harness's tune schema.
2. The simulator's jab. Its wind-up moved from 0.32 s to 0.22 s, inside the new band of 0.16 to 0.27. results.json and results-print.txt were remade and reproduce byte for byte. A new check_windups.py runs CS-03's test: it passes now and fails on the old value. B5's finish now quotes the careful two on one at about 40% won (was 43%).
3. B8's Reads line now includes data/tune.json.
4. A per-week ceiling. heartbeat.py honours STATE.json's week_ceiling in place of 85 for its own week only, and the ceiling lapses at the Monday 13:00 reset. It must quote his words, with the number in them; otherwise it is ignored and 85 holds. Tests: 17 new selftest cases, and heartbeat's selftest passes 109 of 109.

build/notes/TOOLS-B4-NOTE.md lists what the advisor must check before landing:
- selftest_all.sh must pass on the build's machine. On this Mac, macOS's touch fails one cleanup.sh case, and jsonschema could not be installed because PyPI timed out.
- Code copies of the old jab are left for B4 or the advisor, to change together: src/rules.js lightWindUpRealSeconds 0.28, src/game/tune/fightx.js jabLandsRealSeconds 0.3, and the gate's planted fault "jab-too-slow", which patches that exact rules.js text.
- Three texts quote the old simulator figures.
- The ceiling's two choices are his: a lower ceiling also lowers the fallback's 75, and the number must appear in his words.
- After landing, mirror the simulator and STAGE-1-PROMPT.md to lane-2026-11.

Job H, D25's owed data: done as a draft (branch pc2/d25, from lane-2026-11, pushed at 18:54, with its note at 18:55). This is ADOPT-1's point 1. It adds two people through tools/wave2/cast_src.py and build_people.py, each with a temper row.
- The shipping agent's watchman, an unnamed role. His routine has him in the grey van at the ship's ladder from 20:00 to 06:00. From 21:00 to 22:00 he is behind the captain's cab on the dock road, never overtaking.
- Juris Kalnins, 26. He is aboard, and over the side in the ship's boat for that hour, unseen.

The van is a row in vehicles.json: a silver-grey Stanbridge Carrier, plate D614 RVK. The card asks for a small van, but the data's only van model stands in, and the row's note says so.

The builder ran on a scratch copy, and only the two new people files and routines were taken. A full run would have rewritten dozens of hand-edited people files.

Checks:
- validate_data: 358 passed, 0 failed.
- build_people --check-only: 0 fails.
- cover_check and order_check: 0 failures.
- Content gate: 0 hits.
- Canon gate: clean on the added text.

production/lane/build-plan/D25-DATA-1.md lists what was chosen and what the advisor must decide:
- whether D25 now opens to C30, since five texts still say it does not;
- that routines have no date field, so the tow on Saturday 10 November 1990 is written in the acts and the van's "until";
- the harness whitelist, which a verifier must remake after a bring-up;
- the speaker kind both new people get;
- Juris's line set, owed for stage 3.

What needs him from this run: nothing new beyond the advisor's checks in TOOLS-B4-NOTE.md and D25-DATA-1.md. All three jobs F, G and H are done, so the allowance did not run out before the end.

## Fourth run

ACCT2-NIGHT-4's three jobs, done on 8 December 2026 in the same session as the fifth run (after its job M), as NIGHT-5 asks. None had a branch before.

### Job I: EFFICIENCY-1's changes 2 and 3 and the token split (pc2/tools-eff, from stage-1-build 2b0984cb5)

- Change 2, a preflight for every slice: tools/lane/build/preflight.py checks, before the builder starts, that the ready-made start still matches, the merge of stage-1-build is clean, the step's oracles run red on the builder's copy, and no harness piece due before the step is open. build.md's new step 1b runs it; on a failure the session exits as the start rule does, counting no slice or attempt, and step 1 no longer lets a slice go on without the merge. Selftests: 23 of 23 hold, with planted bad cases for each check.
- Change 3, resume rather than restart: the hand-off may carry a short working note (what is built, what is next, which files matter, which tests ran). The schema and handoff_check take it (18 of 18 hold); without one a hand-off stays valid and the check says so, so A2's live hand-off still passes. The slice brief now opens with the note and names the rest by path.
- Section 4's logging: tools/lane/build/token_split.py splits a builder's tokens into fresh input, cache reads, cache writes and output from the subagent's own transcript, found by the agentId the Agent tool returns (9 of 9 hold; it also read a real transcript on this Mac, counts only).
- build/notes/TOOLS-EFF-NOTE.md: each change, its test, what the advisor checks. Two points for him or the advisor: the hand-off files are harness files, so a verifier lands them with an audit line; and the preflight stops the oracles at 15 minutes, which the long browser oracle sets may need more of.

### Job J: how big stages 2 and 3 are (pc2/gate2-sizing, from lane-2026-11)

production/lane/build-plan/GATE2-SIZING-1.md, facts and figures only, no recommendation:
- The stages side by side: 15, 24 and 17 stories; 474, 162 and 125 rows of their own in STAGES.csv; 15 systems deepened in stage 2 and 10 in stage 3; stage 1's 100 shares split 74.1 first of its kind and 25.9 volume; what stage 1 builds that the later stages reuse.
- Shares for stages 2 and 3 are an estimate, by the rule that they grow as stage 1 grew when cut into steps: about 124 to 136 and 91 to 100.
- At EFFICIENCY-1's 6 and 12 points a share and 85 points a week: option A (both stages in full in the browser) about 15 to 33 weeks before the fix-round quarter; option B (only what is new) about 9 to 25 weeks, with the left-out stories moving to Unreal at a cost no record measures. What each leaves untested is listed, among it that under option B the later stages would not end playable from the ferry in the browser, as his ruling of 25 November says each stage does.
- What cannot be sized yet, and what stage 1's next weeks will tell (the trial, C4, gate 1, the Flash week).

### Job K: the radio fold (pc2/radio-fold, from pc-inbox 6c467cdfe)

build/pc/BRIEF.json is version 2: the 343 voice lines unchanged, plus the 223 radio items, folded by script (build/pc/radio_fold.py) under the advisor's decisions of 8 Dec 16:45. The station's 210 spoken items are marked owed his casting, so the PC makes no file for them. The 13 music items are Ogg Vorbis. The headline that named Birkenhead's MP now says "Birkenhead's MP". When each item plays went to build/pc/RADIO-PLAY.json, and the PC README says what version 2 adds. Both gates are clean over all 566 items, and the fold's check caught five planted faults.

build/pc/RADIO-FOLD-NOTE.md gives the data line for the advisor to change under the lease. It is timetables.json, radio_lines.rules[1], on stage-1-build (line 2213), which still says the radio carries no real news. Next to it, the station is still unnamed in timetables.json rules[0] and in sounds.json.

What needs him from the fourth run: nothing new. The advisor's checks are in the three notes.

## Fifth run

ACCT2-NIGHT-5, 8 December 2026. Job M first, then the NIGHT-4 jobs (their paragraphs are under "Fourth run", as NIGHT-4 asks).

### Job M: the Flash builder (pc2/flash-builder, from stage-1-build 2b0984cb5)

The build can now be told to build with DeepSeek V4.1 Flash, his pick A of 20:33. Nothing is live: the branch changes tools, a brief and a draft prompt, not STATE.json, and without a "flash" block in STATE.json the heartbeat behaves as before.

- heartbeat.py: the builder: line can name Flash. A step not yet green gets Flash for its first attempt, from A4a on; A3 and the trial steps keep their builder. After one failed Flash attempt the next goes to the Fable plan's builder under the Fable guard. The weekly cap comes only from his words; when the week's spend plus one slice would pass it, Claude builds and the line says so. Selftests: 117 of 117 hold, 25 of them for Flash, with planted bad cases.
- tools/lane/build/flash_cost.py (new): splits a slice's tokens into fresh input, cache reads, cache writes and output, prices them at DeepSeek's own prices (read 8 Dec 2026, peak and off-peak), and adds the dollars to the week's total. It never uses the dollar figure Claude Code prints. Selftests: 13 of 13 hold.
- build/briefs/build.md: on Flash, the builder is the claude -p command from trial 2, pointed at DeepSeek with its variables set for that command only, under a timeout inside the slice; same slice brief, hand-off and checks after. The output is saved as build/flash/RUN.json and the session line logs the tokens, the dollars and the price window.
- production/lane/advisor/jobs/HEARTBEAT-PROMPT-STAGE1-FLASH.md: the full hourly prompt with two changes (step 4e allows the Flash command beside the subagent; the web-fetch rule says the builder's DeepSeek calls are not the session's fetches), and every changed sentence, old and new. It is on pc2/flash-builder only. The advisor shows it to him in full before anything changes.
- build/notes/FLASH-BUILDER-NOTE.md: each change and its test, the flash block to add to STATE.json, what runs only on Linux, and what the advisor checks before landing it under the lease.

What needs him:
- The cap's words. The brief says US$15 a week from his trial budget, but his own words for a weekly US$15 are not in the repository (only the advisor's line of 20:45, and his "about US$5 to 15" for the trial, once). The heartbeat refuses Flash until his sentence is quoted in the block.
- His yes to the prompt in full before the hourly task changes.

What the advisor checks: that the hourly task runs where claude -p reaches DeepSeek and can push (the runner checked at 12:55 could not push); a merge with pc2/tools-b4, which also changes heartbeat.py; selftest_all.sh on the build machine; one Flash slice by hand on a copy. Later in the run a Flash hand-off was given its model name in the hand-off schema (without it every Flash slice would be paused at step 6); with jsonschema installed in the second account's venv, handoff_check holds 12 of 12. On this Mac, cleanup.sh's GNU touch case and codebase_map's base-build case could not hold; neither file changed. A trial merge with pc2/tools-b4 gives one small conflict in heartbeat.py's selftest total, resolved in the note (134 of 134 hold merged); with pc2/tools-eff it is clean.

All four jobs of this run are done: M on pc2/flash-builder, and the fourth run's I, J and K on pc2/tools-eff, pc2/gate2-sizing and pc2/radio-fold. The allowance did not run out. What needs him: the Flash cap's words and his yes to the Flash prompt, both above under job M.

## Sixth run

ACCT2-NIGHT-6, 8 December 2026, a new session on his work Mac (second account), clone in ~/ledger-review. Job N first, then job O.

### Job N: the three branches reviewed as they would land (pc2/review-landing, from lane-2026-11; fixes on pc2/review-fixes)

Done. production/lane/build-plan/REVIEW-LANDING-1.md on pc2/review-landing. pc2/tools-b4, pc2/tools-eff and pc2/flash-builder were merged in that order onto a scratch branch from stage-1-build (ef650472a): one hand merge in heartbeat.py's selftest total (both counts kept); every selftest holds on the merge (heartbeat.py 134 of 134) except cleanup.sh's macOS-only case; the simulator remade results.json byte for byte; the data validator gives 0 failures; the FEEL-ROWS-1 values are in both tune.json copies. Worst findings: (1) build.md runs the Flash builder as one foreground command for up to 76 minutes, but a Claude Code session's shell stops a foreground command after at most 10 minutes, so Flash slices would be cut short; (2) "preflight failed" and "Flash builder not available" end a session without counting anything, and nothing breaks the loop, so one fault (DeepSeek out of balance, a merge conflict) repeats every hour; (3) DeepSeek spend can pass the weekly cap, because a timed-out slice's empty output crashes flash_cost.py and records nothing (tested), and unclean or refused Flash runs are never priced; (4) his ceiling and his cap are checked for form only, and any session may write them into STATE.json; (5) the Flash command clears no Claude credential the session may hold, and the raw claude -p output is committed unchecked. Seven small fixes are on pc2/review-fixes, one commit a finding, cut from the merged scratch branch (its first commit is the merge itself); findings 2, 3b and c and 4 need heartbeat.py and push.sh code with selftests and are left for a builder or the advisor. The notes section lists seven claims in the three notes found untrue or true only in part. What needs him: a DeepSeek balance no higher than the weekly cap is the only hard stop on that spend, and the prompt draft's step 4e needs the same background-run change before he reads it. Could not be checked on the Mac: anything needing the build's cloud environment (its shell's limit, its variables and proxy, DeepSeek's error bodies), GNU timeout, and the preflight's real oracle run.

### Job O: is stage 2's design complete enough to write its prompt (pc2/stage2-readiness, from lane-2026-11)

Done. production/lane/build-plan/STAGE2-READINESS-1.md on pc2/stage2-readiness (f3948b1c9). It tests each of S10 to S24, N07 to N15, the guards S37 to S41, the five signature moments, the fifteen systems BUILD-PLAN section 3 names, the spine cards in stage 2's span and the data for its standards, data, lines, finish test and oracle sources, each with its file. No item is complete on all five. Ranked, the gaps that would most hold stage 2 up: (1) no list and no measure say when stage 2's design is complete (stage 1 had DESIGN-QUEUE.md and a sealed 40), which is his decision; (2) the sixteen spine cards and four written key scenes in stage 2's span are placed in no stage 2 story or step; (3) S10 to S24 are the 20 Nov text (Tom 23 times, before the frame, the paper and both rounds), with at least two lines against the story of record (S21's tea at nine, S22's Danby); (4) most of stage 2's lines are TO WRITE (1,800 own lines over 51 people, 12 story banks, the jobs', happenings' and side stories' words); (5) no FINISH-2, no COVERAGE-2 and no step cut; then about ten missing mechanics (the interview's steps, the station, working vehicles, buyback, masks, the remand hearing and others), a stale coverage.json (23 Nov; 35 of stage 2's 123 parts have no row), data files, research figures and two open questions. Section 3 lists what stage 1 must prove first, from BUILD-PLAN 11, BUILD-METHOD 4.1, GATE2-SIZING-1 and RUNWAY's gate 2 row. Facts only; no story decision taken. Shortfalls: coverage.json and BLUEPRINT-11's gap lines are not kept current (one of 167 stage 2 gap lines is marked closed), so open-gap counts are upper bounds; canon.md and the blueprint chapters were searched, not read whole. What needs him: what "design complete" means for stage 2 and its bar, and whether stage 2's prompt may be written before stage 1's go (no record says). Story calls the placement raises go to the advisor.

The run ended with both jobs done. caffeinate stopped at the end.

## Audit part 1

Run on 9 Dec 2026 from about 08:40 CET, a fresh Claude Code session on his second account on his work Mac (ACCT2-AUDIT-1), reusing ~/ledger-review fetched afresh; caffeinate on for the run.

### Job P: the map of everything (pc2/audit-1, from lane-2026-11 11df33849)

Done. production/lane/audit/AUDIT-1-MAP.md (811bc7396): the tree from his goal (one full release by the end of 2027) through phase 0, stage 1, its fix round, stages 2 and 3, the loops, Unreal and release, one line a node with its state and file; twelve gaps ranked; the money, his owed decisions, eleven records that disagree and the documents over cap; seven areas for part 2. Biggest finds: the experience bots that stage 1's finish needs are PC work on no forward list while the PC is stopped (FINISH-1 item 5 waits without them); the loops, the Unreal year, stage 3 and the friends' browser playtest have no plan, owner or size, the same kind as the stage 2 miss; the root of that miss is two records read together ("design detail planned only when each stage comes" against "design complete before a stage starts") with no lead time between them; RULINGS.md is at 5,181 words against its 4,900 cap; on the records' own forecasts the browser stages end between about July 2027 and February 2028 before any loop or Unreal work. Nothing needed him; his owed and unasked decisions are listed in the map's section 3.2. Not read: the blueprint chapters beyond the lines cited, the story lane, the private ledger-checks repository.

### Job Q: the deep audit of the top three areas (pc2/audit-1)

Done for the three areas the map ranks highest, each pushed on its own: production/lane/audit/AUDIT-1-DEEP-finish-line.md (cf91b9875), AUDIT-1-DEEP-gates.md (bfac2c0eb) and AUDIT-1-DEEP-unreal.md (cf5a87488). Finish line: the experience bots and judge (FINISH-1 items 4 and 5, the EX-03 reader) are in no PC order (wip's order of 7 Dec has none), not on RUNWAY, and the PC is stopped; the finish run's model-played checks (105 chaos schemes played twice, the blind-question judges) have no tool and no cost line; item 8's 40 blind questions have no owner though due before D3 opens; the bots' pad-offline arm is told to switch to live talk, which stage 1 does not have. Gates: the gate checker attaches ledger-checks by add_repo, and the last record of the DeepSeek runner the build moved to this morning says it has no add_repo and only jsab258/ledger as source, so gates may fall to a 24-hour wait and option 2 (worth one firing's check before B9); gate 1's twins have no brief or date, and BUILD-METHOD still says account 2 though the advisor moved them to fresh main-account helpers on 7 Dec; the catch-rate round before gate 1 is on no list; HIDDEN-CHECKS-SPEC and hidden.py keep the one-shot's half-pass verdict against FINISH-1's all-pass. Unreal: no plan, size or date for the year; the motion route test's six moves are unnamed and Kimodo is not on the allowlist; no voice route for 20 to 30 named people within the rulings; the 1 Feb rule has nothing to judge while Kiln is paused; the port is planned only for the 20 Nov pieces and stage-1-build has no test/cases yet; the allowlist still names MusicGen as MIT and Marvelous as current. The remaining four areas (forecast and money, stage 2's schedule, stage 3 and the loops, records) wait for part 2 after Friday. Nothing needed him. caffeinate stopped at the end.

### Job R: the old efficiency lessons against today's build (pc2/audit-1, 5c1b77b49)

Done: production/lane/audit/AUDIT-1-EFFICIENCY-LESSONS.md weighs 29 lessons from waste-lessons, RECIPE, DECISIONS, his rulings, EFFICIENCY-PLAN and EFFICIENCY-1 against stage-1-build at ae57655bc. 15 are applied, 7 in part, 6 not, and 1 does not apply. First finding: his efficiency ruling of 11 Nov ("the most important philosophy of this entire project") moved on 24 Nov from RULINGS.md to RULINGS-ENFORCED.md, which exists only on wip. So the cloud build's rulings carry neither it nor the 15% records line, the small pictures or the once-a-day startup edits. Ranked by saving:
1. Verify's mechanical work off Opus. Verify sessions take 33% of session minutes, about 2.6 points a green share; the estimate is about 120 points over the stage.
2. Oracle calibration still missed A4a's frame and plot faults after a paid 58-minute slice.
3. A cap and a history file for STATE.json (80.8 KB, growing about 690 bytes a session).
4. Opus builders at medium effort, as his 8 Nov ruling says, against build.md's maximum, after his three-task replay.
5. Brief and tool landings once a day after the selftest. The 9 Dec preflight fault cost two sessions and two hours of A4's wall time.
6. Small first-round review pictures.

Measures still missing: no session line says which efficiency changes were in force (changes 1 to 4 and Flash landed within a day), the token split was logged on 0 of 3 slices since it landed, and every session's own tokens are "not reported". Nothing needed him.

### Part 2: the four remaining areas in depth (pc2/audit-1, 5fde4a94d to b4a2fe028)

Done, one file each, pushed after each. All dates and costs are ESTIMATES unless the file marks them measured.

Forecast and money (AUDIT-1-DEEP-forecast-money.md). Measured from STATE.json:
- four steps' builder minutes run 0.71 to 4.94 times their planned hours, 2.5 in all;
- sessions take 1.69 times the builder minutes;
- the two build-only nights gave 2.7 and 1.6 points a session hour;
- the cost is about 4.4 to 7.9 points a green share, against GATE2-SIZING-1's 6 to 12.

What follows from that:
- Stage 1 ends about early February to late May 2027, the middle mid-March. The browser stages end about June 2027 to mid-2028, the middle about October 2027.
- Unreal is meant to fill 2027 on the same allowance, unsized.
- His Monday choice between Max with Flash and Ultra alone: his condition is that Flash halves Claude per step. The builder is 59% of session minutes, and by trial 2's price about 15 to 27% of a step's points, so the records lean against meeting it. The measure that would settle it, a session's own points, is "not reported".
- The Flash cap stands with no lapse, so after 14 Dec it sits on top of Ultra.
- forecast.py cannot read STATE.json.
- The release plan's markdown copy (D45) does not exist.

Stage 2's schedule (AUDIT-1-DEEP-stage2-schedule.md):
- The eleven gaps as jobs come to about 85 to 185 points, one to two weeks of the whole allowance by stage 1's own design-queue cost.
- At the advisor's cap of 8 to 10 a week that is 9 to 23 weeks, against stage 1's 7.5 to 23.7.
- Gate 2 falls at 65.5 of 100 shares, leaving about 3 to 9 weeks for the scope-dependent finish check and prompt, which also needs stage 1's fix list.
- Ten gaps can start now in either gate 2 option. Gap 1 is his.

Stage 3 and the loops (AUDIT-1-DEEP-stage3-loops.md):
- Stage 3 passes none of the five tests in full:
  - 26 of 95 part rows have no coverage row;
  - stale data;
  - no lines;
  - S25 to S36 are the 20 Nov text with "Tom" 15 times, and each of N16 to N20 has a design gap;
  - guns in the town wait by his ruling, with four gun questions his.
- Its design is about 60 to 135 points, with no list.
- The loops have contents listed in five places (265 content shortfalls, 25 routed rows, 282 lines, the voice hookup, the 2D look) but no plan, size or place against the Unreal year.

Records (AUDIT-1-DEEP-records.md):
- RULINGS exists in three copies (build 5,035, lane 5,181, wip 4,853). The build's copy lacks the four 8 Dec rulings.
- None of the copies the build can reach carries the 24 rulings moved to RULINGS-ENFORCED.md on wip. Among them are the allowlist, efficiency and the cast voices.
- CLAUDE.md binds every session that loads it. Only the builder is told it does not apply, and its branch, budget and API lines contradict the build's.
- Five of his 8 Dec answers, including the weekly one-change loop, are only in the register.
- RECIPE is about twice its cap on every branch.

Nothing needed him beyond what the files list as his decisions.
