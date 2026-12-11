# J08b pre-check: C1 to C12

Read on 11 December 2026. Scope: the C1 to C12 block in STAGE-1-PROMPT.md heading 5, namely C1, C1b, C2, C2b, C2c, C3, C4, C7b, C8, C8b, C9, C10, C11 and C12. C5, C6 and C7 are the look steps that run after A6 and before B1; they are outside this block and their notes are at the end. No plan, data or code file was changed.

What was read: every named block, its COVERAGE-1.csv rows, the parts it names (BLUEPRINT-01 to 12, combat, TECH-PLAN, INVENTORY, RULES-R01-R23, data/schemas.json), the data files it reads, build/CODEBASE-MAP.md and src/, the harness (door contract, reads, whitelist, base list, tests) and the earlier steps' blocks. The game was not run: this is a reading of plans against what exists. The lane's copy has no tools/ and no PC media, so part.py, the ready-start check and any PC-only art were out of reach.

The full list is lane/PRECHECK.csv (29 lines). Below, the ten most likely to cost a session, then each step.

## Ten problems most likely to cost a session

1. C11, S04 starts from a save that does not exist. S04 says it starts from S03's save, but FINISH-1 has it starting from S02 and S03 itself is built at C18. C11 cannot prove S04 whole before C18. Needs his or the advisor's ruling on the order.
2. C9, S02's story text is stale in three places. The priest's house and 80p plus distance in S02 conflict with decision 11, 7.1, 3.4.1 and the approved scene 01 (Julie Kettlewell in the rows, £2.50 to £3.50). The way is Pauline's words in S02 and 3.4.3 but Ron's hand in scene 01. Three oracles would be written from the wrong text.
3. C11, the things data is missing. DATA-BUILD-STATUS says A3 builds data/things.json; A3 did not, the file does not exist, and C11's Reads points at data/tools/ which holds only map scripts. The coat, crowbar, envelope and drawer have no rows to test.
4. C4 and C10, the scenes data is missing. 7.1 and 2.9.1 say their data sweep needs the scenes file (data file 18, still to be made), and no step owns data/scenes. C10's waits and windows and D2's clock lint depend on it.
5. C10 and C11, the envelope job contradicts 2.9.1. data/jobs/envelope_landing.json pays 2000 pence to the tin and has two TO WRITE steps, while 2.9.1 says Act I's runs pay Frank nothing and the envelope holds a carbon. The money invariant fails.
6. C2, Sheila's six walk-round lines are not in the data. They are in the story bible and scene 01; data/lines/story.json holds samples marked not final script. C2's oracle needs six named lines.
7. C1, the own-line floors are short. FIT-L01 needs 60 lines for each of the 12 most seen and 30 for the rest; the data notes say 36 of 60 for seven of them and 0 of 30 for dozens of named people.
8. C8, 6.3 is in the coverage but not in the block. The paper map's opening is a C8 row and FINISH-1 item 4 counts it; C8's Builds and Finish never mention it, so it greens todo and fails at the finish run.
9. C4, S01 still tests four layout sizes. BLUEPRINT-11 C-172 settles AX-01's three resolutions at three scales as the newer and winning test; the C4 oracle from S01 would fail a correct build.
10. C1b, the light browser form is unstated. Faces, bodies, hair and clothes are MetaHuman and Kiln parts judged in Unreal; the browser step's Finish asks for keyframes at talk distance. Without a stated light form the verifier may demand art the cloud cannot make.

Close behind: INVENTORY.md has no INV ids at all though thirteen INV rows are assigned to these steps; the CS-32 and CS-16 coverage rows are doubled and their light forms live only in coverage notes; C2b reads played key scenes before S01 is whole at C4.

## Per step

### C1 The crowd
Small fixes before opening. The line data is the main block: FIT-L01's own-line floors are not met (36 of 60 for several of the 12 most seen, 0 of 30 for many named people), and the step builds FIT-L01 and 3.6.3. Also fix the 30-minute repeat line (the part says one real hour), state how the FIT-G9 stretch count is made and what a frame count is not (a frame holds 4 to 10, the band 12 to 20), and set first values for 2.1.5, whose avoidance distances are still owed to PC footage. Ready once the line data arrives and the count method is in the block.

### C1b Bodies, faces and clothes
Needs a design decision. Every part it builds is outside and judged in Unreal (MetaHuman faces, Kiln garments, hair strands, the 5.11.4 asset budgets); the build rule says art the start lacks is owed in HANDOFF.json and never fetched, while the Finish demands keyframes at talk distance pass the rubric. The block needs to say what the browser light form is (proportions, palette, simple garments, adults only, no identical pair) and move the 2026 art bar to the Unreal step or to his PC art. Otherwise the step spends its slices chasing art it cannot make.

### C2 Sheila's walk-round
Small fixes. The six approved lines live only in the story bible and scene 01; the Sheila rows in data/lines/story.json that carry the walk-round material are marked not final script. Have the story lane put the six lines in the data before C2, or the builder cannot meet the Finish without writing story prose. The verbs sit, smoke and read and 4.3.2's flat are otherwise ready.

### C2b The Hook's sound
Small fix. C2b reads and tests "the played key scenes", but S01 is first proved whole at C4. Either read the written scene scripts or the cue list, or move the key-scene cue pass to C4. The sounds data is otherwise rich enough to be heard.

### C2c The radio station
Needs a design decision. It builds 2.4.5 whose standard is the paper's truth to Alison, while the step's Finish is the station's hours; the paper is not built. Its music is synthesised in the browser, so the station can be heard, but data/sounds.json's chosen station is a pirate ("Cutter FM ... raided twice") while 5.7.1 says the pirate comes later and stage 1 has the local station. Settle the 2.4.5 split and the station's kind.

### C3 The act menu
Ready, but too big for its share. Twenty-four rows in 1.2 to 1.8 hours: ten talk acts, the 300-line typed set, the AI notice, the runtime content guard, the privacy page, the act menu, the brain switch and S01's whole talk. It will likely overrun or split late. Split the act menu and typed reader from the notice, content guard and privacy, or raise the share. No plan contradiction found in the parts.

### C4 The Ledger
Small fixes. S01 still says four layout sizes; C-172 and AX-01 settle three resolutions at three scales. 7.1's data line needs the scenes file, which no step builds. The Ledger's pages, the line trace and the Money page in shape only are otherwise coherent.

### C7b The rest of the Hook and its traffic
Small fixes. 4.1.2 leaves open which figures win where map.json's drawn lengths differ from G1, and GD-01's 548 m and 475 m are not recomputed from the drawn graph, yet C7b's Finish is the crossing time as GD-01 sets it. The proof line "S02's way to the chapel" also assumes the priest's-house fare that decision 11 replaced. Rule the map the home of lengths and reconcile the first fare.

### C8 Fares by landmark
Small fixes, one later trap. 6.3 (the paper map's opening) is a C8 coverage row but not in the block's Builds or Finish; add it. The step builds four verbs (horn, take, give, buy) that S02 never uses and whose sources are elsewhere (C3, C11, C17, C23, C27), so they would green unproven. FIT-G7's 80 rides have only 31 with words in data/fares.json. The fare itself, the Money page in words and the flows ledger are ready.

### C8b The radio set and the telephone
Ready. The sets, the hiss, the band-limited voice and the telephone are data and sound rows that exist. Its "S02's radio calls" prove line leans on S02's text, so it inherits the C9 rows on the way and the fare.

### C9 The watch, the clocks and dusk
Needs a decision on S02 before opening. S02's story text conflicts with decision 11, 7.1 and 3.4.1 (priest's house, 80p plus distance) and with the approved scene 01 (Ron's hand, not Pauline's words). The watch, the clocks and 4.7's dusk data are ready; the story text is not.

### C10 Ron's ask
Small fixes. The envelope job's pay and two TO WRITE steps contradict 2.9.1 and would break the money invariant; the scenes file is missing; GD-08's band does not exist yet. The ask, the wait and the order parts are otherwise coherent, and the ask reaches the first night in data.

### C11 The coat and the drawer
Needs a decision and fixes. S04's start save is the blocker (S03, built at C18, or S02 per FINISH-1). The things data is missing, so the coat, crowbar, envelope and drawer cannot be tested, and the job's cut branch is unwritten. The share also looks small for S04 whole plus CS-16, G13 and G11. Settle the start, add data/things.json, and trim the reads.

### C12 One owner per fact
Small fix. The work is code and goldens, not story. 9.3's own text says "Coverage row: none", while COVERAGE-1.csv homes it at C12; make the two agree so the verifier does not leave it todo or orphaned. The block's double police owner (the code map shows src/police.js and src/game/law.js as the likely pair) is the named target and the step is otherwise ready.

## C5, C6 and C7 (outside this block)

C5 is green and C6 is building, so a pre-check is too late for them. C7 is still todo: its browser work is 5.4.2's night lighting and 5.12.6 to 5.12.8's shadows, presets and air, with the 5.11.4 asset budgets and TP-06.3's frame rows read as standards or logs. The block's perf line logs and is read on his PC, not judged in the cloud. If the advisor wants the look steps in this job, they are a second slice; no fault was found in C7 beyond the usual Unreal-versus-browser standard gap that C5 and C6 already carry.

## What could not be reached

No tools/ directory in this worktree, so part.py and the ready-start check could not be run. No build/pc/MEDIA.json and no C# Core files are in the checkout. The INVENTORY.md read is the repository copy, which still uses the stale 60-second clock. No game run was made, so every claim is from the written plans, coverage and data against the code map, not from play.
