# DECISIONS

Builder decision lines for the stage 1 build. Append only; the verifier audits each at its step's end.

## B-001 (2026-12-08T10:45, A1, monitor-paths frank record)
What was silent: harness/monitor-paths.json (frozen) names the lead's record LEDGER.G.tom, the prototype's lead id "tom"; the ruling of 24 Nov names the lead Frank Nowak.
Choice: keep the record path "tom" (frozen, only a verifier amends it) and name the person Frank Nowak in data/people.json.
Why: the monitor path is the harness's fixed contract; the name is the person's. Rows touched: data/people.json, src/game/world.mjs. Test: A1 O3/O7 read LEDGER.G.tom.

## B-002 (2026-12-08T10:45, A1, row walk.speedMetersPerSecond)
What was silent: no sourced walking speed is owed before A1's fixed step.
Choice: 1.4 m/s, a builder's first value in data/tune.json.
Why: the fixed step needs one walking speed to prove "the world moves"; nothing in the step block's sources sets one. Test: A1 O3 (the world moves).

## B-003 (2026-12-08T10:45, A1, rows money.pocketPence, money.tinPence)
What was silent: the pocket's starting pence before any story.
Choice: tin 2700 pence (DECISIONS 39, "the tin holds 27 pounds"); pocket 0 pence, a builder's first value.
Why: the monitor reads both holders; only the tin's figure is sourced. Test: A1 O3 (holders stable and empty of flows).

## B-004 (2026-12-08T10:45, A1, row people.walkerCount)
What was silent: how many walkers the town holds before any story.
Choice: 4 anonymous walkers (no name, not in G.named), a builder's first value.
Why: the monitor's people map must hold records and the crowd must move; no named person is invented (heading 3). Test: A1 O3 (people move).

## B-005 (2026-12-08T10:45, A1, rows town.jobQueueMillisPerFrame, step.maxStepsPerFrame)
What was silent: A1's town is small, so TECH-PLAN 5's job queue has no heavy call to spread.
Choice: the hourly call runs whole in the tick where the hour turns; the 2 ms a frame allowance holds because the work is far under it.
Why: the step block's finish ("the town step at most 2 ms a frame") is met by the measured town step; spreading nothing is the smallest reading. Test: A1 O2 (townWorst under 2 ms).

## B-006 (2026-12-08T10:55, A1, rows street.* in data/town.json)
What was silent: the step block names no map for A1, so the street's shape has no source.
Choice: a straight stand-in street (extent, the lead's patrol, the car's spot, the walkers' waypoint count), all builder's first values in data/town.json.
Why: the fixed step needs somewhere to walk to prove "the world moves" and the position guard; the real map is a later step. Test: A1 O3 (the world moves), numbers lint (no number in code).

