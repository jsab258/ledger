# TOOLS-B4: what this branch changes, how each change was tested, and what to check before landing

Branch pc2/tools-b4, made from origin/stage-1-build at c0f8f0c9 (fetched 8 Dec 2026, 16:54). Written by the second account's third run (ACCT2-NIGHT-3, job G) as a draft for the advisor. Nothing here is on stage-1-build until the advisor lands it. It answers RUNWAY row B4 ("FEEL-ROWS-1 brought up (tune.json and the texts); the combat simulator's jab moved into the new band and results.json remade (B5's finish reads it); B8's Reads line to add data/tune.json") and the any-week row (a per-week ceiling).

No second branch (pc2/tools-b4-lane) was needed: every file changed here also lives on stage-1-build. Two of them also live on lane-2026-11 and are the same there today (see check 6).

## 1. FEEL-ROWS-1 brought up

What changed:

- The twelve files FEEL-ROWS-1.md names under "Paths a bring-up into stage-1-build must carry", taken whole from origin/lane-2026-11 (edb6b1e0; the job's commit 2e736d86, not changed on lane since):
  - production/lane/blueprint/data/tune.json
  - BLUEPRINT-01-hands.md, BLUEPRINT-05-looks-sound.md, BLUEPRINT-06-interface.md
  - combat/COMBAT-SYSTEM.md, combat/GUNFIGHT-RULES-2026-12.md
  - BLUEPRINT-11-conflicts-and-gaps.md, BLUEPRINT-CHANGELOG.md, BLUEPRINT-STATUS.json
  - production/research/lane/FEEL-TARGETS-MELEE-2026-11-18.md
  - production/lane/build-plan/FEEL-ROWS-1.md and REVIEW-FEEL-ROWS-1.md (new here)
- Before taking them, each file was compared one by one: on stage-1-build it was identical to lane's version before the job (2e736d86^). Taking them whole loses no build-side change.
- The build's own copy, data/tune.json at the repository root (made at A1 green, ece63f888), is not the blueprint's file. It holds the blueprint's 1,018 rows in the same order, unchanged, plus 11 rows of the build's own:
  - screen.ending_card_real_s;
  - the ten tech.* rows;
  - title.shows_game_minute.
- FEEL-ROWS-1 says such copies take its rows. So the rows were merged into data/tune.json, not copied over it:
  - the 19 changed rows were replaced by lane's;
  - the 9 new rows were put where lane has them;
  - open_points was taken from lane;
  - the build's 11 rows were kept where they were.
  - Result: 1,038 rows. The merge script checked two things: the rows from lane are exactly lane's, in lane's order, and the build's rows are exactly as they were.

Tests:

- validate_data.py: 356 checks passed, 0 failed. Two checks first failed on this Mac because the sparse checkout lacked production/cloud-week/lines/ and ledger/Assets/Scripts/Core/ContentWords.cs. With those added, both pass, and the untouched base gave the same two failures before they were added.
- cover_check.py: 641 lines, 60 steps, shares 100.0, 0 failures.
- order_check.py: 641 lines over 60 steps, 0 failures.
- data/tune.json against harness/data-schemas.json's tune.json schema: 1,038 rows, every required field present and every type right. This was checked with a short script because the jsonschema module was not installed in the venv (see check 7).
- The canon gate passed on the changed texts in this branch (sections 2 and 3). The brought-up files are unchanged from lane-2026-11, where they had their own review (REVIEW-FEEL-ROWS-1.md).

## 2. The combat simulator's jab

What changed:

- production/lane/blueprint/combat/SIM/combat_sim.py: the jab's wind-up moved from 0.32 s to 0.22 s, tune.json's fight.jab_lands_s value, inside its band of 0.16 to 0.27. A comment on the line names the row. The heavy (0.74 s, band 0.63 to 0.85) was already inside and is unchanged.
- results.json and results-print.txt remade with `python3 combat_sim.py --seed 1990 --n 2000`.
- New file check_windups.py: CS-03's test "the simulator's wind-ups match the sheet", as a script. It reads fight.jab_lands_s and fight.heavy_lands_s from tune.json and checks the simulator's jab and heavy wind-ups sit inside their bands. Exit 1 on a miss.
- README.md: one paragraph recording the change.
- STAGE-1-PROMPT.md, B5's finish: "careful two on one about 43% won" now says about 40%. The masher (under 10%) and the careful choke (about 87%) are unchanged.

Tests:

- Before the change, the simulator reproduced the old results.json byte for byte.
- After the change, two more runs each matched the new results.json and results-print.txt byte for byte. The second of them came after the comment was added to the jab line.
- check_windups.py passes on this branch. Run against the old combat_sim.py, it fails on the jab (0.32 outside 0.16 to 0.27), so it catches what it is for.
- What moved in results-print.txt (decided fights, old to new):

| Fight | Old | New | Note |
|---|---|---|---|
| Careful (patient) two on one | 42.9% | 39.6% | B5's finish quote |
| Patient one on one | 93.9% | 95.4% | |
| Masher one on one | 13.5% | 13.4% | |
| Masher two on one | 0.0% | 0.0% | |
| Careful choke out | 87.2% | 86.9% | |
| Cosh out | 86.8% | 87.9% | |
| Fist knocked down | 86.3% | 86.8% | |

- Why the numbers move at all: in the simulator no townsman could guard a jab before, and none can now. The fastest reaction time is 0.85 - 0.55 x 0.55 = 0.55 s, longer than either wind-up. The change only makes jabs land sooner and shifts the random stream. Every row in results-print.txt changed a little, the stealth and gun tables included, because they share the stream.
- B5's finish compares the build's fights with results.json within 5 points. The new results.json is now the target.

## 3. B8's Reads line

What changed: STAGE-1-PROMPT.md, B8 (the player's gun): "Reads: CS-31 AX-05; blueprint/combat/GUNFIGHT-RULES-2026-12.md; data/verbs.json, sounds.json, tune.json." FEEL-ROWS-1's point 4 asked for it: the revolver's new values (gun.reload_s, gun.rate_of_fire_per_s, gun.aim_return_s, gun.empty_click_cue_s and the sawn-off rows) are tune rows.

Test: cover_check.py and order_check.py pass after the edit, with the same counts as above. The canon gate is clean on STAGE-1-PROMPT.md.

## 4. A per-week ceiling

What changed: tools/lane/build/heartbeat.py.

- STATE.json may hold "week_ceiling": {"percent", "week_from", "words", "set_at", "source"}. The module's note gives the rule.
- While week_from is the current week's Monday 13:00 Europe/Zurich reset, the allowance rule uses percent in place of 85 (P + r < percent). From the next Monday 13:00 reset, 85 holds again with nothing to clear.
- Set only from his own words:
  - "words" must quote him;
  - the number must appear in them as a number (95 in "run to 95", not in "row 195");
  - "source" says where he said it.
- A field that breaks any of these rules is ignored and 85 holds. The "why" line names the reason. The rules:
  - percent outside 1 to 100;
  - no words;
  - words without the number;
  - a week_from that is not a Monday 13:00 reset;
  - neither week_from nor set_at.
- With no week_from, the week is the one set_at falls in.
- The fallback, used when the newest reading is over 24 hours old, keeps its 75. If his ceiling is lower, the fallback uses his ceiling instead, the safe side. The Fable line (95) is untouched.
- The "why" text now names the ceiling in use (for example "P + r < 95; his ceiling for the week from 2026-12-07T13:00+01:00").

Tests:

- 17 new selftest cases in heartbeat.py --selftest:
  - none set, 80 waits at 85;
  - his 95 this week builds;
  - last week's 95 has lapsed;
  - still his at Monday 12:59;
  - lapsed at the Monday 13:00 reset;
  - words without the number;
  - 195 does not set 95;
  - no words;
  - 150;
  - a week_from that is not a reset;
  - set_at only, this week and last week;
  - his 60 holds a reading of 50 back;
  - without it 50 builds;
  - his 40 lowers the fallback;
  - his 95 leaves the fallback at 75;
  - a planted fault (the field not honoured) caught.
- heartbeat.py --selftest: 109 of 109 hold.
- tools/lane/build/selftest_all.sh on this Mac, with the venv first on PATH:
  - heartbeat.py, lease, lease.sh, push.sh, part.py, codebase_map.py, cover_check.py, order_check.py, leak_scan.py, commit_guard.sh and readings.py all hold.
  - part.py needed production/research/lane/aaa-studies/ in the sparse checkout.
  - It still prints "all: FAIL" here, for two reasons outside this branch. cleanup.sh's "an old scratch folder in /tmp pruned" fails because macOS's touch has no GNU `-d '-2 hours'`; the file is unchanged by this branch. handoff_check.py printed "NOTHING CHECKED" because jsonschema 4.26.0 could not be installed in the venv from this Mac. On the build's own machine both should hold; checks 1 and 7 ask for that run.
- The canon gate is clean on this note. On heartbeat.py it reports one hit, 'email', in a git config line of the refs selftest (now line 955). That line is unchanged: the base file has the same hit at line 858. It is a tool's test, not game text.

## What the advisor must check before landing

1. Run tools/lane/build/selftest_all.sh on the build's machine (Linux, jsonschema present). Every line must hold, including cleanup.sh and handoff_check.py, which this Mac could not run.
2. Code copies of the jab, left alone on purpose, for B4 or the advisor. FEEL-ROWS-1 says copies of tune rows in the build's code take its rows, but the brief for this job was data and texts. Two code copies sit outside the new band:
   - src/rules.js line 539, lightWindUpRealSeconds: 0.28, with a comment naming the old band 0.25 to 0.40;
   - src/game/tune/fightx.js line 10, jabLandsRealSeconds: 0.3. Nothing in src reads that one today.
   - tools/lane/gate/plant/faults.json's planted fault "jab-too-slow" replaces the exact text "lightWindUpRealSeconds: 0.28,". So changing rules.js without changing the fault breaks the gate's planting.
   - B4 builds 1.3.1 and reads tune.json, so it is the natural place. Either B4's brief names these three, or the advisor changes them together before B4 opens.
3. Texts that quote revision 1's simulator figures were left as they are:
   - COMBAT-SYSTEM.md line 176 (choke out 87%, cosh 87%, fist 86%, knife dropped 40%). Now 87, 88, 87 and 39.
   - BLUEPRINT-01-hands.md line 378 ("43% of two against one", beaten or out). The new run loses 41.9% of patient two on ones.
   - FIT-P18 and BLUEPRINT-06 line 408 ("about one in four"). Now 27.4% of all patient two on ones, still about one in four.
   - Decide whether any should follow the new run. B5's finish was changed because it is the step's test.
4. The ceiling rule's two choices are the advisor's to confirm. (a) A lower ceiling also lowers the fallback's 75; a higher one does not raise it. (b) The number must appear in his words. Also say in BUILD-METHOD 4.6, if the advisor wants it there, that the session writes week_ceiling into STATE.json under the lease, only from his page or DECISIONS.md. This branch does not touch BUILD-METHOD.md.
5. The jab now lands 0.22 s after its wind-up starts, under the readable band of 0.45 to 0.80 s. BLUEPRINT-11 already lists a jab's readable lead time as a gap (FEEL-ROWS-1 point 3). The simulator now reflects the faster blow, and that gap is still open.
6. Two changed files also live on lane-2026-11 and match it today: combat/SIM/* and STAGE-1-PROMPT.md. After landing, mirror them to lane-2026-11, or the two branches drift. That means combat_sim.py, results.json, results-print.txt, README.md and the new check_windups.py, and B5's and B8's lines.
7. data/tune.json at the root was checked against the harness schema by hand, not by handoff_check.py. A handoff_check.py run on the build's machine confirms it.
