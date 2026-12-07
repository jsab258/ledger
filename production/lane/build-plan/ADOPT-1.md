# ADOPT-1: story rounds 2 and 3 brought to stage 1

Written 7 December 2026 for production/lane/advisor/jobs/STORY-ADOPT-1.md, after his answer A of 20:38 (round 3 adopted as written, on top of round 2; RULINGS.md, 7 Dec story line). Branch lane-2026-11. No step's order moved: STAGES.csv and BUILD-METHOD section 5 are unchanged, because no story's content moves between steps.

## Shortfalls first

1. Two pieces of stage 1 data the adopted story names are not written: the shipping agent's watchman (a routine) and his small grey van (a vehicle row), which follow Captain Ozols's cab in D25. Writing a new routine goes through tools/wave2/build_people.py, whose full regeneration also rewrites people files edited by hand since 24 November, so it was not run whole. Until both exist, C30 does not choose D25 (FINISH-1 section 10). The same holds for Juris Kalnins's people file (stage 3).
2. The harness's frozen whitelist hashes data/routines.json. After the bring-up its check says "frozen copies disagree"; remade, only its made_from hashes change (no spawn point or door moves). A verifier remakes it with an audit line (harness/make_frozen.py make), as the harness asks.
3. If A3 (the data spine) has already loaded production/lane/blueprint/data into the build's own data/ by the time of the bring-up, the build's copies of the files listed under Data below must take the same rows, and A3's schema check must run again on them.
4. FINISH-1 holds no per-story "Must happen" blocks; those live in ONE-SHOT-PROMPT.md (S01 to S09) and NEW-STORIES.md (N01 to N06), and none of their lines changed. The adopted text went into FINISH-1 as a new section 10, the S09 row of item 1 and one clause on section 3's named-people floor.
5. RULINGS.md's 7 Dec story line does not name the case with no line beneath ("or there is none"), which scene 20, S58, the frame and BLUEPRINT-03 3.1.7 now carry, on the brief's reading of his A. Left to the advisor.

## C steps whose story changed

| Step | Story | What changed |
|---|---|---|
| C30 A side story | S09 (its side-story lines) | D03 has four endings, the yard as a job with a wage added and the night eye paid by the night; D25's grey van follows the cab every night (data owed, so C30 does not choose D25 yet); D01 can no longer open in week one |
| C32 Hold-ups, light | S09 whole | S09's side story as C30 now has it (FINISH-1 section 10); nothing else in S09 changed |

## Steps whose story is unchanged but which read data this job changed

The bring-up must land before each opens.

| Step | Reads | What changed in it |
|---|---|---|
| C1 The crowd | data/routines.json, people/ | Kevin Needham's Monday (Mickey's yard from 12:15, the Widow's errand to the net store 13:00 to 13:45); Terry Hodgson at the yard telephone 04:00 to 04:30; Nora Cronin's half-day shopping |
| C3 The act menu | data/lines/frank.json | one new decision line, decision.s1.night_lodger, stance wage |
| C19 It comes back | data/people/, routines.json | the same routine rows, read by who meets whom |
| C21 Every act on suggested lines | data/lines/frank.json | the wage outcome must be reachable from suggested lines |
| C28 The town by hour and weather | data/routines.json | the same routine rows, counted on the street by hour |
| D2 The first-hour bars | the authored scenes and cards (the clock lint) | the lint reads the adopted story files |
| D3 Replay and hand-off | FINISH-1.md, COVERAGE-1.csv | FINISH-1 section 10; four coverage notes |

## Steps unaffected

A1, A2, A3 (but shortfall 3), A4a, A4, A5, A6; B1, B2, B3, B4, B5, B6, B7, B8, B8b, B8c, B9; C1b, C2, C2b, C2c, C4, C5, C6, C7, C7b, C8, C8b, C9, C10, C11, C12, C13, C14, C15, C16, C17, C18, C20, C22, C23, C24, C25, C26, C27, C29, C31, C33, C34; D1.

Touched and checked, no change in play: S03 (spine S04: its feeds line only), S05 (spine S03: the carbons stay in the old firm's keeping and are never the tip; the hand-over at the landing is as written), S06 (the count and Darren's line unchanged), N01 to N06 (no line names a changed card, person or item).

## What was done, by part of the brief

1. Round 3's fix pass: production/lane/story/round-3-2026-12/FIXPASS-3.md, 22 lines.
2. The owed design: 31 follow-up lines in the blueprint, a changelog line each, BLUEPRINT-11's two story lines folded and four gaps added (759 gap lines); data written as listed below.
3. FINISH-1 section 10, the S09 row of item 1 and section 3's named-people clause; STAGE-1-PROMPT C30's and C32's finish lines; COVERAGE-1's notes on the rows 3.3 (C30), data/side-stories/, data/routines.json and data/lines/frank.json.
4. The interface text: data/ui-text.json's key table already matched data/verbs.json's 72 bindings (verbs/build_keys.py --check: 72 actions from 72 bindings, no fault; a rebuild changed nothing), and every key named in ui-text's open points, talk labels and menus is the binding verbs.json gives. The fresh review found what that check cannot see: the hints' key tokens sent Coat to key.coat and Manners to key.manners, neither of which exists; they now point at key.use_hold and key.pick, the rows that carry those hint names. Two stale "Tom" strings now read Frank.
5. Checks: see the section below.
6. The fresh review: production/lane/build-plan/REVIEW-ADOPT-1.md; what was applied is under "Review" below.

## Checks run

- tools/lane/build/cover_check.py and order_check.py, taken from stage-1-phase0 into a scratch tree with this branch's production/lane/blueprint, production/lane/build-plan, canon.md and RULINGS.md, as launch.sh does: COVER CHECK 641 lines, 60 steps, shares 100.0, 0 failures; ORDER CHECK 641 lines over 60 steps, 0 failures (run after parts 2 and 3).
- data/tools/validate_data.py: 356 passed, 0 failed. Before this job it failed one check (Nora Cronin at the grocer and Laverack's after their half-day closing), mended here; it also needs ledger/Assets/Scripts/Core/ and production/cloud-week/lines/ in a sparse checkout to run.
- The content gate over every added line (story, blueprint, build-plan, data): 0 hits, no dashes, no italics.

## Paths a bring-up into stage-1-build must carry

Under the lease, before C1 opens (C1 is the first step that reads changed data; C30 is the first whose story changed). Each file is taken whole from lane-2026-11 at this job's last commit.

Root:
- RULINGS.md (the 7 Dec story line, added after the launch)

Build plan:
- production/lane/build-plan/FINISH-1.md
- production/lane/build-plan/COVERAGE-1.csv
- production/lane/build-plan/STAGE-1-PROMPT.md
- production/lane/build-plan/ADOPT-1.md and REVIEW-ADOPT-1.md (records; nothing reads them)

Blueprint (as the launch did, the folder whole: production/lane/blueprint), whose changed files are:
- BLUEPRINT.md, BLUEPRINT-01-hands.md, BLUEPRINT-02-town.md, BLUEPRINT-03-story.md, BLUEPRINT-06-interface.md, BLUEPRINT-07-shape.md, BLUEPRINT-11-conflicts-and-gaps.md, BLUEPRINT-12-general-rules.md, BLUEPRINT-CHANGELOG.md, BLUEPRINT-STATUS.json
- data/routines.json
- data/people/kevin_needham.json, data/people/terry_hodgson.json, data/people/nora_cronin.json
- data/lines/frank.json
- data/side-stories/long_way_round.json, data/side-stories/night_lodger.json
- data/tools/wave2/routines_fix.py
- data/DATA-BUILD-STATUS.md

Story (the folder production/lane/story, whose changed files since the launch are):
- frame/STORY-FRAME-2026-11-26.md
- paper/CAST.md, paper/SIDE-CARDS.md, paper/SPINE-CARDS.md
- paper/frank-written/scenes/08, 09, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 22 and 23
- paper/scenes/07a, 08, 08a (new), 09, 09a, 10, 10a, 11, 12, 12a, 12b (new), 13, 14, 15, 16, 16b, 17, 17b, 18, 19a, 20, 21, 22, 23 and HEADERS.md
- round-2-2026-12/ and round-3-2026-12/ (new folders; FIXPASS-3.md among them)
- not needed: remeasure-2026-12/ (the measure's records; nothing in the build reads them)

After the bring-up: a verifier remakes harness/whitelist.json (shortfall 2); if A3 has loaded data, the build's data copies take the rows above (shortfall 3).

## Review

Fresh reviewer: Claude Opus 5.5 at high effort, a headless session that had not seen the work, given the problem and the files (production/lane/build-plan/REVIEW-ADOPT-1.md). Verdict: PASS WITH FIXES, five must-fixes, eleven lesser points.

Applied, each once:
- Must-fix 1: the hints' Coat and Manners tokens pointed at the bindings that carry them (data/ui-text.json).
- Must-fix 2: FINISH-1 section 10 no longer says Darren's selling to Rita waits for week 3; it runs from the first night on the night-eye ending, and only Darren at the counter is the week 3 or 4 turn (also night_lodger.json and the night_lodger decision in lines/frank.json).
- Must-fix 3: BLUEPRINT-12 G23's follow-up now says C30 does not choose D25, in place of "only unchanged side stories", so D03 stays open to C30.
- Must-fix 4: BLUEPRINT-06 6.2's follow-up states the rule (both holdings written; neither struck or marked until the player strikes one) in place of claiming rule 2 already says who strikes; its changelog line follows.
- Must-fix 5: GUN-CLOSED-STAGE1.md carries a dated line under its title: on bindings it is superseded by verbs.json (his yes of 7 Dec 18:03; not aiming, RT reloads a gun in hand; RT throws only while aiming a thing), and its closing "Not settled" is closed.

Lesser points applied: 2 (long_way_round.json takes scene 08a's and 12b's words); 3 in part (a note in tools/wave2/stories_src.py that the two side-story files are hand-edited and not to be regenerated from it; its rows were not rewritten); 4 (FIXPASS-3 item 5's wrong claim about Fewson's first time in the hatchback); 5 in part (Frank-written 20's "write it true" gains the case with no line beneath; RULINGS stays with the advisor, shortfall 5); 6 (G13's confirm line says what the finder learns); 8 (decisions_stage1_note says ozols_hour is not offered until the watchman and van are in data); 10 in part (two "Tom" strings in ui-text.json read Frank; the unused "Semicolon" display entry left, as harmless).

Not applied, and why:
- Lesser 1 (Terry "knocking off at four" in CAST and D03 against the data sending him back on the set till six): the firm's shifts (Terry 18:00 to 06:00, timetables.json and routines.json's firm_shifts note) are the home, and moving his shift end is a story or design call beyond this job. Left open for the story lane: either drop "knocking off" from the two cards or end his shift at 04:30.
- Lesser 7 (no money figure for D03's nightly pay or wage): a balance figure for the economy pass (4b); the builder sets a first value at C30 by the rule for first values.
- Lesser 9 (verbs.json: with a gun in hand, RT not aiming could read as thrust or reload): verbs.json is his approved controls; a wording change to "a weapon other than a gun" on key.thrust is for the controls' owner (the advisor) to make, with the key table rebuilt after.
- Lesser 11: no action (it records three unasked changes as sound).

One sentence of REVIEW-ADOPT-1.md was reworded (marked in place) because it named the content rule's words and the content gate counts them anywhere.

After the fixes: data/tools/validate_data.py 356 passed, 0 failed; verbs/build_keys.py --check 72 actions, 0 faults; cover_check and order_check 0 failures; the content gate 0 hits.
