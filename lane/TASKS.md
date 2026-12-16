# B5 slice 1 tasks

1. Read brief, B5 and B4 oracles, B4 hand-off and source; copy B4 and B5 oracles into test/oracles for local runs.
2. Read the combat blueprint rows B5 builds (CS-03, CS-04, CS-06, CS-09, CS-11, CS-30, 1.3.6, 1.3.8, 1.3.12, 6.11.4) and the simulator (combat_sim.py, results.json) for the bot and temper rules.
3. Data: fighter kinds, weapons, tempers and the six ring drills in data (with src), six drills listed in the Fight ring page, careful/wild temper offered; B4 scenes still reachable.
4. Fight core: multi-fighter ring (foes, Ron ally, knife man), wind/capacity/states, 0.4 s swing token, temper, recovery_end and target in the record, Reset buttons free in a ring, done panel.
5. LEDGER reads: fighters(), labDrill(), fighterKinds(), weapons(), labBot() (careful/masher bots, reactions, replays into F.tele).
6. Six ring drivers in test/drivers/lab-fight/ (ring-fists, ring-1v1, ring-2v1, ring-ron, ring-knife, ring-takedown) and B4 drivers still working.
7. Build and run B5 oracles on both seeds (O1 to O9) and B4's; fix what fails; record outputs in lane/.
8. Decision lines, PROGRESS line, build/HANDOFF.json, lane/REPORT.md, lane/HANDOFF.md; commit.
