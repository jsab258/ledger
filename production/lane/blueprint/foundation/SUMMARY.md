# The foundation pass: summary

30 Nov 2026, Part B of the build-plan job. Plain top for Jafar.

Shortfalls first:
- Of the 237 questions that sit under the shared-data rules, 34 are now answered well (5 before), 171 partly, 27 missing, 4 still contradictory. Most of the partly ones wait on the people pass (tie kinds and the town's reading per person in content) and the reaction chain; 22 needed a foundation fix and those were made after the review.
- Every balance figure in the foundation is a first value to measure, not a sourced number; the 1990 lamp spacing on the dock roads and real costs per person on the game's own town code are unverified.
- The map data disagreed with his ruling on Quay Street's lamps (four columns about 12.5 m apart against two about 34 m apart); corrected 30 Nov by queue item 3 (build_map.py, map.json, check_map.py: two columns at street x 7 east and 41 west).

What changed:
- The eight laws are written in for the first time (FOUNDATION.md section A), with "depth follows play" beside them: 1 knowing (words make nothing true), 2 things, 3 people, 4 exchange, 5 time (one seed, so the same save and the same acts give the same world), 6 recovery (fail forward), 7 story reads the world, 8 the player acts only through what he can do and say (every act reachable from suggested lines, so a pad player has a typist's powers). Every one of the 56 rules sits under exactly one law.
- The shared data every rule writes onto, for all three stages: things with owners and facts (cash a thing with an amount), ties as data, the town's reading of Frank per person (no numbers on screen), one sight and sound map (light from real lamp positions; the game's own town code's limits kept, so its 102,949 golden rows hold), one record of deeds, and three levels of detail with a district key so the world can grow without rework.
- The rules ranked by value against cost: stage 1 builds 17 full and 31 light; by the end of stage 3, 52 full. Most valuable: claims weighed against what the hearer holds, Frank as a source of talk, the one sight and sound map, talk that never writes the world, regard moved by deeds. Costliest for its value: fire. All 14 new kinds of rule are already absorbed. Of 38 candidate fixes, 18 adopted now, 19 held for their area pass, 1 rejected (it went against his decision 4).
- Tests for every item (TESTS.md): data, rule and played tests, determinism and a ten-times scale test; they become stage 1 checks.
- A fresh reviewer found six must-fixes; all six settled and re-checked: pass.

Yours to decide: nothing now. Later, when the things pass designs getting rid of a body, how much is shown (recommended: the carrying and the result at a distance, nothing handled close up).

Files: FOUNDATION.md, RANKING.md, TESTS.md, REANSWER.md and REANSWER.csv, REVIEW.md (with its re-check), this SUMMARY.md, STATE.md. Hand-over lines for the reaction chain, people and story routes are FOUNDATION.md section C; they are queue item 4's inputs.
