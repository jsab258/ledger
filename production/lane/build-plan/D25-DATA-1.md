# D25-DATA-1: D25's owed data, as a draft for the advisor

Written 8 December 2026 by the second account's third run (ACCT2-NIGHT-3, job H). Branch pc2/d25, made from lane-2026-11 at edb6b1e0. It does ADOPT-1.md's point 1 (shortfall 1):
- the shipping agent's watchman, a routine;
- his small grey van, a vehicle row;
- Juris Kalnins's people file.

It follows SIDE-CARDS D25, OWED-TO-DESIGN lines 19 and 20, the follow-ups to BLUEPRINT-12 G23 and BLUEPRINT-03 3.2.3, and REVIEW-ADOPT-1. Nothing here is on lane-2026-11 or stage-1-build until the advisor lands it.

## What was written

- tools/wave2/cast_src.py: two people, after Captain Ozols.
  - agents_watchman: an unnamed role, like the old firm's man. Called "the shipping agent's watchman", home off the Hook (edge_north).
  - juris_kalnins: Juris Kalnins, 26, the ship's boat-hand. Home aboard (fishing_basin_north, which stands in for the ship's berth as it does for Ozols).
- tools/wave2/build_people.py: the watchman is added to CARS (he moves by car) and to NIGHT (he works nights).
- temper/tempers.json: a temper row for each. build_people.py needs one for every person.
- data/people/agents_watchman.json and data/people/juris_kalnins.json: made by build_people.py.
- data/routines.json: the two routines made by build_people.py, placed after Ozols's.
  - The watchman: at the ship's ladder in the grey van from 20:00 to 06:00. From 21:00 to 22:00 he is behind the captain's cab on the dock road, at a distance, never overtaking (rank_mickeys, as Ozols's own row). Home in town by day.
  - Juris: aboard. From 21:00 to 22:00 he is over the side in the ship's boat while the captain rides, unseen.
- data/vehicles.json: special_vehicles.watchman_van, owned by agents_watchman. It holds:
  - a silver-grey Stanbridge Carrier, plain, plate D614 RVK, first registered 1986 to 1987, wear 2;
  - its base at the ship;
  - a "follows" field naming the ozols_hour decision and the refused ending (it walks its engine after the captain);
  - an "until" field: the tow, Saturday 10 November 1990.

How the builder was used: ADOPT-1 says a full regeneration rewrites people files edited by hand since 24 November. So build_people.py ran on a scratch copy of the data, and only the two new people files and the two new routines were taken into the real files. Run in full, it would have changed dozens of people files and one other routine (maureen_jensen's). So those hand edits are not yet in the sources, and that was already the case before this job.

## Chosen here, because the data needs a value and no source gives one

- The watchman's age (50), sex (a man), look (a flat cap and overcoat, no new art) and temper. His watch hours at the ship, 20:00 to 06:00, follow from the card: the ship is watched except for the hour he follows the master.
- Juris's look reuses the pea coat that the crowd's merchant seaman wears, as OWED-TO-DESIGN asks (no new art). His temper was also chosen here.
- The van:
  - The model: the card says small, but the data has one van model, the Stanbridge Carrier (4.8 m). It stands in, and a model_note says so. No new model was invented.
  - The plate, its year letter, its wear and the role name "watch_vehicle".

## Checks

- data/tools/validate_data.py: 358 passed, 0 failed (356 before, plus the two new people).
- build_people.py --check-only: 121 people, 0 fails (walking reach, hours, early starts and finders).
- cover_check.py and order_check.py, run from a stage-1-build copy against this branch's build plan and data: 641 lines over 60 steps, shares 100.0, 0 failures.
- The content gate over every added line and both new people files: 0 hits, no dashes.
- The canon gate on the added text: clean. On the whole files it reports four real-brand hits, two in vehicles.json and two in cast_src.py. All four are on the base already, not in the added lines; this note does not repeat the words, since the gate counts them anywhere.

## What the advisor must check or decide before landing

1. Whether D25 opens to C30 now. Several texts still say C30 does not choose D25 until the watchman and the van are in data:
   - FINISH-1 section 10;
   - BLUEPRINT-12 G23's follow-up;
   - STAGE-1-PROMPT C30's finish (line 577);
   - lines/frank.json's decisions_stage1_note;
   - DATA-BUILD-STATUS.md.

   This branch does not change them. Unlocking D25 is the advisor's call once this data is accepted.
2. The real end has no field in routines.json, because routines have no dates. The watchman's end (the tow, Saturday 10 November 1990, game week 4) is written in his acts and src, and in the van's "until". Hebblewhite's "week seven only" is done the same way. Ozols's and Juris's routines have no end either. If the build needs a machine-read end, routines.json needs a field, and the builder would have to write it.
3. harness/whitelist.json (on stage-1-build) hashes data/routines.json. After a bring-up, a verifier remakes it with an audit line, as ADOPT-1 shortfall 2 says.
4. The bring-up: these files are identical on lane-2026-11 and stage-1-build at the time of writing, so they can be taken whole onto stage-1-build under the lease. If A3 has loaded the blueprint data into the build's own data/, those copies take the same rows. The files are routines.json, vehicles.json, the two people files, tempers.json and the two tools files.
5. Both new people get speaker_kind dock_worker from people_fix.py's rules, so they speak shared dock lines. The watchman barely speaks. If he should use the night-shift lines ("I'm only the watchman"), people_fix.py's order of rules decides it.
6. Juris's line set is owed for stage 3 and not written here. In stage 1 he is aboard and unseen.
