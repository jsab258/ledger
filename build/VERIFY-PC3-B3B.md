# B3b check: the verifier's results

Run pc3-verify-B3b, on his third account, 20 Dec 2026. The verify role of build/briefs/verify.md ("Check a step"),
BUILD-METHOD 4.5's checks in order, B3b's block in STAGE-1-PROMPT heading 5 with headings 3 and 4. pc3/b3b stands for
stage-1-wip/B3b; the red commit is 29edc4ed9 ("B3b tests red"); the oracles are test/oracles/B3b, run twice on both
seeds, 1990 and 20261207. Every tool from the trusted copy (git archive of origin/stage-1-build at e99f2f1f0, unpacked
in /home/claude/trusted). Every command that ran or built the step's code began with
env -u LEDGER_CLAUDE_KEY -u ANTHROPIC_API_KEY -u ANTHROPIC_AUTH_TOKEN -u CLAUDE_CODE_OAUTH_TOKEN.

Set-up: the log driver set (git config merge.appendlog.driver, the trusted appendlog_merge.py). pc3/b3b checked at
39591cbc8, the builder's hand-off commit. Brought up to date with origin/stage-1-build: nothing to merge (its head
e99f2f1f0 is already the branch's merge-base). The ready-made start: ready_start.py assemble with ledger-reading's
ready-start/art, exit 0 ("ready-made start matches its manifest").

## Check 1: the guards. Pass

Commands:
- python3 /home/claude/trusted/harness/readonly_guard.py --base e99f2f1f0 --head HEAD (the merge-base with
  stage-1-build): exit 1, 15 guarded changes, each accounted for below.
- bash /home/claude/trusted/tools/lane/build/commit_guard.sh e99f2f1f0 HEAD: clean (no file over 500 KB; the only
  images are in build/diag/).
- build/DECISIONS.md and build/PROGRESS.md: no line removed or changed (the builder added none).
- git merge-base --is-ancestor 29edc4ed9 origin/pc3/b3b: the red commit is in the pushed history; no merge, no
  rewrite (five commits on one line from the red commit).

The 15 guarded changes:
- test/oracles/B3b/ checks/drive.txt, checks/walk.txt, fakepad.js, lib.mjs: the red commit's own files, unchanged
  since. The opener's, not the builder's.
- test/oracles/B3b/README.md, own.mjs, run.mjs and test/drivers/lab-walking/recentre.mjs (frozen at B1): changed
  after the red commit. Ruled below, each as the opener would have before the step opened.
- build/HANDOFF-PC3-B3B.md: the hand-off this account's arrangement asks for (it ends "B3b built, ready for its
  check"); not a guarded file the game reads. Accepted as the arrangement's.
- build/diag/b3b-*.jpg (six, each under 151 KB): diagnostics, allowed there by the commit guard; deleted at green.

## The tests changed after the red commit

1. test/oracles/B3b/run.mjs, O1 sets aside one kind of tester report. Taken as my own amendment.
   The source line: B3b's Finish, "The device last used names the controls: any pad input redraws every control
   name on screen ... and any key or mouse input turns them back", and O1's own source ("by keys the same screens
   draw no pad name"). The frozen tester's cab check (B3f/pt/lib/checklist.mjs, drive-out-and-in) gets Frank out and
   back in by the pad, then at once reads the Get out prompt "on the keyboard" before its first key press. A build
   that keeps B3b's rule must then name the pad's Triangle, and since the yard's Get out key is F (data/verbs.json
   key.car_out), the tester tries E first and reports prompt-wrong-buttons. Unamended, O1 fails every build that
   keeps the block's rule: the opener would not have written it so.
   The rule as written sets a report aside only when the lab's whole run has exactly one prompt-wrong-buttons
   sighting (the tester merges every text of that kind into one report with the summed count), its words are the
   get-out reading's, and in its replay the last press before the closing run of keyboard presses was the pad's.
   Where it could still be loose: if keyboard presses (a brake) came between the pad and the reading, the rule would
   still set the report aside. That needs a build which both ignores the device at the flat-ground reading and gets
   a later one wrong, which O8 and O9 fail on their own; and I close it in practice by reading every set-aside
   report's replay myself in check 2 and counting it unless the keyboard presses after the last pad press are only
   the get-out tries the report lists. Kept as strict as the block asks.
2. test/oracles/B3b/own.mjs, O5's route can keep a picture of each screen. Taken as my own amendment.
   Only when B3B_SHOTS is set (and B3B_SIZE picks the window); otherwise route() opens the game exactly as before
   (open() with an empty options object is its default). A picture taken never feeds a verdict. It is what lets
   the verifier judge B3b's "judged: the glyphs read at 1280 by 720 and 1920 by 1080". No test is eased.
3. test/oracles/B3b/README.md: the "Changed after the red commit" section describing 1 and 2. Taken.
4. test/drivers/lab-walking/recentre.mjs (frozen at B1), the cue match from "press h" to /\bpress (?:h|r3|rs)\b/.
   Taken as my own amendment, against build/frozen-drivers.json.
   B3b makes the re-centre cue name the device in hand, so under route P (the harness carries the driver's keys by
   the pad, the driver untold) the cue reads "press R3" and the old match would stall the drill. The driver still
   only presses KeyH, still steers by the cue alone (no position, no tick count), and still calls only the door;
   B1's oracles judge the drill as before. The word boundaries are tighter than the old includes(). Frozen again at
   green.

## Check 2: the oracles twice on both seeds. Pass

Game build d3e10c0d4e6c (node build.mjs --out /home/claude/dist from pc3/b3b 97a31bae5, game files as at 39591cbc8,
the ready-made start). Each command below began with the env -u line above.

- The tester, O1 to O3: node test/oracles/B3b/run.mjs /home/claude/dist --seed S --only O1,O2,O3 (one process per
  seed, B3B_LOG_DIR apart). First pass, both seeds: O1, O2, O3 pass. The walk and b3 labs end "GOOD TO PLAY" with no
  fault of any kind; the drive lab's only report on each seed is the one prompt-wrong-buttons sighting at the
  flat-ground get-out on the keyboard ("the prompt showed [Triangle] Get out ... F did (tried first: E)"), set aside
  by O1's amendment. Its replay read by hand on both seeds: the last pad press was at step 204 (Cross up), and the
  only presses after it are the tester's KeyE tap at step 324 and KeyF tap at step 396, the two tries the report
  lists. So the pad was the device last used when the prompt was read: rightly set aside.
- Own plays, O4 to O13: node test/oracles/B3b/run.mjs /home/claude/dist --seed S --only O4,...,O13, twice per seed.
  All pass both times. Seed 1990's first O4 could not start its checker (production/lane/blueprint/verbs was not in
  this sparse copy; the folder added, O4 re-run: pass); O12 and O13 need node_modules (the ready-made start's,
  linked, not committed). Measured: O4 the book 0 faults, the table 72 rows, 48 acts, 0 faults; O5 39 screens by the
  stubbed DualSense, 0 faulty, none broke; O6 39 screens by keys, 0 faulty; O7 13 acts, every one done and named by
  a PlayStation name; O8 keys to pad to key by the next frame, the open drill list too; O9 DualSense, DualShock 4 and
  Sony ids draw Triangle and R1, the Xbox id draws Y and RB; O10 Settings 34 controls reached and changed by pad
  from the title and from pause, pause's nine items, Save game saved, resumed; O11 the title New game, Labs,
  Settings, Credits, Quit (with a save: Continue, New game, Load game, Labs, Settings, Credits, Quit), nothing left
  in the menus or the bundle; O12 0; O13 0.
- Records lines (records.py: every oracle's verdict and detail, keys sorted, one JSON line; its SHA-256):
  own plays O4 to O13, seed 1990: 7316dc025a6cf5172dac6e30f1620c5c16d025cf2b4ec3bfdf5b7d13ed63907c on both passes;
  seed 20261207: d41c39a04e9a8dc0489ab8429f0cc89521c9b3131d1f4fd868e65ab74cc3c7f9 on both passes.
  First pass whole (O1 to O13): seed 1990 cdc866be12b32c2f644044347e5b52d5af9cc211039d034ebbecfbc48ebd8481; seed
  20261207 35d45d6b4fdb07b4025aa550027131f96b5125c88d376a12671cec7fd24d6c41.

Second pass of the tester (O1 to O3), both seeds, by playtest.mjs with the arguments run.mjs gives it, read by
node test/oracles/B3b/run.mjs /home/claude/dist --seed S --only O1,O2,O3 --from DIR:
- The first try of the second pass ran the drive, walk and b3 labs with my regression chain beside it (load about
  8 on 4 cores). Both seeds' walking-lab runs lost their page in the Camera re-centre drill ("Target page, context
  or browser has been closed"), no memory kill recorded; the hand-off reports the same loss on the head's tester on
  software graphics. My own load: set aside, the chain stopped, the walking lab run again alone.
- Seed 1990: drive and b3 from that try, walk again alone: GOOD TO PLAY. O1, O2, O3 pass; tester records
  5106908be2584e9fabf7d76e174e8334001cca9df5fa129f158b0043529314b7, the same as pass 1; whole second pass
  cdc866be12b32c2f644044347e5b52d5af9cc211039d034ebbecfbc48ebd8481, the same as pass 1.
- Seed 20261207: the walk run alone ended NOT YET with one fault, prompt-wrong-buttons 8 times in
  walk-drill-recentre from step 451: on the pad, the banner read "Camera re-centre: Press H to re-centre. Reset: R".
  Looked into before anything else. The drill drags the browser's own mouse at step 427 (the mouse is not on the
  door), then presses the pad's Triangle at 433 to 436; B3b turns the names to the keys on any mouse move with
  movement. Its replay, run twice on a quiet machine: no fault, the banner "Press R3 to re-centre. Reset: Triangle".
  An instrumented copy of the build (outside the repository, every device change and every mouse move logged with
  its step) replayed once quiet and three times beside six busy loops (load 8): no fault each time; the pad takes
  the names back at 433 and nothing turns them to the keys after; the browser fires its own mouse moves at steps
  433, 436 and 451, every one with no movement, so the game rightly ignores them. The fault came at step 451, one of
  those moments, so the likeliest cause is one such browser move carrying movement in that run; not proven, never
  seen again in five replays. As the method does with a failing run (re-run once before it fails the step), the
  whole walking lab for 20261207 ran once more, alone: GOOD TO PLAY, 0 faults, walk-drill-recentre 7,312 steps and
  0 trips. O1, O2, O3 pass on drive and b3 from the second pass and this walk run; drive's one set-aside again the
  keyboard get-out read after the pad (replay read by hand: last pad press Cross up at step 204, then only the
  tester's KeyE at 324 and KeyF at 396). Tester records 35c30be88abf7bdd8a0cc7335f6a8be7c04384139d61e16a856e55ea0bdd6064,
  the same as pass 1; whole second pass 35d45d6b4fdb07b4025aa550027131f96b5125c88d376a12671cec7fd24d6c41, the same
  as pass 1. The NOT YET run and its replay are kept outside git; carried as a note for the advisor: any mouse move
  with movement hands the names to the keys, so a browser's stray move would do the same to a pad player.

So every oracle O1 to O13 passed twice on both seeds with the same records line.

The judged half (the Finish's "judged: the glyphs read at 1280 by 720 and 1920 by 1080"). blind_judge.py has no key
in this environment (exit 3), so I judged them myself, reading nothing that names the builder until these verdicts
were written. Pictures: O5's pad route on seed 1990 with B3B_SHOTS, 39 screens at 1280 by 720 and 39 at 1920 by
1080 (kept outside git). Looked at full size: at 1280 the title, Settings, the walking lab's pad check, the
Camera re-centre banner, the Doors pick, the cab, Corners ("hold R2"), the six drills page, Fare stop, the street on
arrival, pause, beside a person, the talk, the Ledger, the front-up and the fight screens; at 1920 the talk, the
Tight rooms door and the front-up. Verdict: pass. Every glyph and name reads at both sizes (Cross, Circle, Square,
Triangle, L1, R1, R2, D-pad, left stick, Create and Options), none clipped, no keyboard key or Xbox name anywhere.
Notes, none of them B3b's fault:
- At 1280 by 720 the talk box covers the middle of the subtitle bar under it. The head (e99f2f1f0) does the same at
  1280 (checked by the same route on the head's build): A5's talk layout, not worse.
- The front-up's own box (the ladder with "Square step up. left stick walk away.") is never shown: src/index.html
  hides #ladder by the old one-shot rule ("nothing on screen that Tom could not know"), the same on the head. So no
  fight prompt is drawn to judge, and O7's fight act read its control names from that hidden box (the act itself
  works: the stick pulled back ends the front-up). For the advisor before B4: how a pad player learns the fight's
  controls with that box hidden.
- On the strike screen "No. Not her. Not with your hands." shows twice (four step-up presses on June Suddaby, who
  will not be fought): subtitles of a repeated refusal, not B3b's.

## Check 3: a second route. Pass

B3b's Routes are P and R ("by pad and by keys"); harness/perturb.mjs pickRoute(['P', 'R'], seed) from the trusted
copy gives seed 1990 route P and seed 20261207 route R. B3b's own oracles take no route, so the route was applied as
B3f's check applied it, to a lab oracle the step's screen runs through: B1's O2, every walking drill whole, with the
harness's perturbation under the frozen drivers, untold.
- node test/oracles/B1/run.mjs /home/claude/dist --seed 1990 --route P --only O2: pass. Pace, Turns, Tight rooms,
  Doors and Camera re-centre whole with the harness carrying every key press by the pad (the re-centre cue then
  names R3, which the amended driver reads), and each again by the stubbed pad.
- node test/oracles/B1/run.mjs /home/claude/dist --seed 20261207 --route R --only O2: pass. Each drill reloaded
  before its end inside its window (Pace at 235 of 969 steps, Turns 47 of 216, Tight rooms 20 of 107, Doors 22 of
  114, Camera re-centre 34 of 164) and finished again; the pad runs whole as well.

## Check 4: the targeted regression. Pass

The set, from the row ids of the files B3b edited (COVERAGE-1.csv code homes: src/player.js, src/ui.js, src/main.js,
src/labs.js, src/fight.js and the rest of the diff) and the method's fixed members: A1 (the start and the step), A4
(S01 from New game), A5, A6, B1, B2, B3, B2f and B3f (the lab just before). Every run on game build d3e10c0d4e6c, one
browser at a time, each command beginning with the env -u line, with LEDGER_NODE_MODULES set to the ready-made
start's node_modules (the lint and acorn's home in a sparse copy). Results kept outside git in /home/claude/runs/reg.
- A1, node test/oracles/A1/run.mjs DIST: all pass. O2 (tick budget) first failed beside my second pass of the tester
  (load about 8 on 4 cores: 99.9th percentile 4.4 and 5.4 ms); run again alone with --only O2: pass, 2.4 ms (seed
  1990) and 1.7 ms (seed 20261207) against under 4 ms, the town step at most 0.8 ms. O5 first failed for want of
  acorn in the sparse copy; with the ready-made start's modules named: pass, 0 in 122 simulation files.
- A4, node test/oracles/A4/run.mjs DIST: O1 to O4 pass (S01 from New game).
- A5 and A6, both seeds: A5 O1 to O4 and A6 O1 to O5 pass.
- B1, both seeds: O1 to O6 pass.
- B2, both seeds: O1 to O4 pass. O5, O6 and O7 fail on both seeds, and fail the same way on stage-1-build's head
  (e99f2f1f0, game build 5e6597ead00f, the same command with --only O5,O6,O7): every detail field identical on both
  seeds. O5 and O6 owe judge records (B2_LOOK_VERDICTS, B2_AX11_VERDICTS) that need a key or a fresh reviewer; O7
  finds the cab's camera and numbers not yet the study's own. B2's open failures, carried, not made worse by B3b.
- B3, both seeds: O1 to O7 pass.
- B2f, both seeds (its own frozen tester on the drive and walk labs, and its own plays): O1 to O13 with O4b, O5b,
  O5c and O8b, all pass. Its older tester's raw reports list faults its oracles do not read (get in, stuck), as on
  seed 1990's B2f green.
- B3f, both seeds: O1 to O15 read with --from over my first-pass B3b tester runs (B3b's lists hold every line of
  B3f's plus B3b's own, the same frozen tester, so the reading is at least as strict as B3f's own runs): all pass,
  car field of view 78, walking 79.0, throttle and brake shares and stick walking speeds inside their bands. O16 to
  O19 by own plays: all pass (the four opened buildings, the yard's place line, the door camera 4.5 degrees against
  the street's 12.2, B1's footsteps and door sounds).

## Check 5: the invariants. Pass

Over every run of checks 2 to 4 on game build d3e10c0d4e6c:
- FAULTS empty and no page error in any oracle's result (170 fault counts read 0, 144 page-error counts 0; the only
  page errors, 5, were in the head's own A1 run, built without its fonts).
- Every door output valid: python3 /home/claude/trusted/harness/door_check.py over every door log of those runs,
  "door outputs pass the contract: 99743 lines", exit 0.
- Sounds: B1's O6 and B3f's O19 hear the footsteps by surface and gait and the door sounds through mix().
- The monitors, node /home/claude/trusted/harness/monitors/run_base.mjs DIST OUT --whitelist harness/whitelist.json
  (6,000 ticks of New game, twice), on B3b's build and on the head's (its fonts copied in from the ready-made start
  so its page loads): the same kinds on both, none new. The base list's Ledger-line trace (counted from C4); six
  position-guard breaches off the base list (julie, kevin, norman, terry and nora twice), once a run on both
  builds, A1 finding 2's as earlier verifications recorded, not B3b's; the monitor's own tick reading over the line
  once in run 2 on B3b and in both runs on the head (A1's O2, the deciding tick budget, passes alone, check 4). No
  scan kind (content, 1990 words, children, drink and gambling, marker, Frank's death, guns) in either.
- Static, from the trusted copy: determinism lint 0 in 122 simulation files; numbers lint 0; dead rules 0; data
  validator 0 failures in 292 files; cover check 0 failures.

## Check 6: the audits. Pass

- New decision lines: none from the builder (git diff of build/DECISIONS.md from the merge base adds only my check 1
  audit line). Its choices are in HANDOFF-PC3-B3B.md section 2; I read them against B3b's block, the verb book and
  the code and ruled each in one audit line in build/DECISIONS.md (check 6): accepted, the one control table from
  data/verbs.json (unchanged) naming every control for the device last used; the book's pad buttons for the foot
  acts; menus by pad; the title's six items (Subtitles kept in Settings, as the block says); the fight's finish,
  already in the game on V, moved to the book's held strike; the wording without dots between words, dashes or AI
  words. Accepted and carried: the reading reached by pad from the pause menu where the book puts it in the Ledger;
  PAD_HOLD_S 0.4 s a number in code, not a data row; Settings by pad with no row lit until the first press; any mouse
  move hands the names to the keys. Not B3b's, carried before B4: the fight's ladder box hidden by the old one-shot
  rule.
- Data triggers, routine overrides and goal injections: none new. The data changes (data/labs.json, ui-text,
  letters-and-print, lines, sounds) are cue words, control tokens and rewordings; the src/game changes swap typed
  keys for the table's keyIs() and fill(), and rewrite three police lines and a told line without "quietly".
- Doors and spawn points: none new; cover check 0 failures. Money holders and deeds: none new.
- His rulings of the past week touching B3b: the pad named as his DualSense (17 Dec), the screen pass of 17 Dec 12:20
  (menus and Settings by pad, the title, no AI tells), his hold of 19 Dec 03:05 lifted by his word of 19 Dec 11:40.
  All carried in the block and met by O4 to O13.

## Check 7: code homes, the save, the hand-off. Pass

- Rows: B3b's block reads 6.6 and 6.1.1, and src/controls.js's opening line names 6.6, 6.1.1, AX-05 and AX-09, the
  rows whose control names it now carries. All four already have code homes (A4's and A6's); src/controls.js is added
  to each at green in COVERAGE-1.csv with a note that B3b mended them.
- The save: SAVE_VERSION 5 unchanged (src/save_convert.js and src/state.js untouched); B3b's save change is the save
  line's separators (dots to commas in src/save_screen.js), no field; A6's O1 to O5 pass on both seeds (check 4). No
  bump, no converter owed.
- The hand-off: python3 /home/claude/trusted/harness/handoff_check.py build/HANDOFF.json --step B3b gives "INVALID:
  step: 'B3f', but this is B3b's branch": build/HANDOFF.json is still B3f's slice 4 hand-off, as merged from
  stage-1-build. On this account the builder hands over in build/HANDOFF-PC3-B3B.md, the file this check waited for
  ("B3b built, ready for its check"). I read it by hand against harness/handoff.schema.json's slice hand-off: what
  changed (section 2), files touched (section 2 and the diff), the oracles before and after and the failing ones
  (sections 1 and 3), what is left and why (section 6, the lens card's cannots), the next action (its last line),
  minutes and slices (section 7: 7 slices, 836 minutes); no decision lines; faults none (check 1's guard clean). Its
  content meets the schema's; I did not write a HANDOFF.json in the builder's name. Ruled valid under this account's
  arrangement; HANDOFF.json left as stage-1-build has it. For the advisor: 7 slices and 836 builder minutes run past
  4.6's four slices and twice the planned 1.4 hours; most of it, the hand-off says, the tester's machine time on
  software graphics; recorded in STATE.json as the hand-off gives them.
- Check 8: no EARLIER-WORK.json entry with a floor serves B3b (CONTROLS-1 serves it with none), so nothing to compare.
