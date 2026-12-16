# The lost night of 15 to 16 December 2026

Investigation by the advisor (claude-opus-5-5), 16 Dec 2026 from 08:35, after Jafar's words at 08:33 and 08:34 ("you wasted the full night?", "you need to properly investigate that. this can not ever happen again"). Evidence in 2026-12-16-evidence/ beside this file; times are Swiss time unless marked UTC.

## What was lost

From 23:44 to 06:40 the build ran no builder: four build sessions on B1 (hb-20261215-2344, hb-20261216-0144, 0343, 0542) claimed the lease, started their keepers, and never reached the builder. Two of them were counted as slices of B1's second attempt (given back at 07:32). The Flash lane's four rounds in the same hours (lane-20261215-2243, lane-20261216-0042, 0245, 0443) produced nothing kept: one SC6 worker ran 238 minutes with no hand-off (US$2.71 booked by the minute, tokens not reported, so the real DeepSeek spend is unknown), the others ran under a minute or not at all. About seven hours of the build and of the lane.

## Timeline

| Time | What happened | Evidence |
|---|---|---|
| 15 Dec 10:00 | The advisor's fairness change landed: every look step's build session reads Saltline's page (a page outside his organisation) before writing its builder's brief. Tested only in the advisor's own chat. | stage-1-build 76aadead1 |
| 15 Dec 12:10 | A C6 Flash session read it without trouble (daytime): "Saltline's source was given to the builder". | state: hb-20261215-1210-build's session line |
| 15 Dec 22:12 | The advisor queued SB2, SB6 and SC6 to run at once in the lane (three game-running workers; SC6 asks for Saltline's page). | lane-2026-11 29c4f9afe |
| 22:43 | Lane round 2243 claims. It never ends and never pushes. | lane-lock-history.txt |
| 23:44 | Build session 2344 (B1, attempt 2, Flash) claims; its keeper refreshes until 01:00 (76 minutes); no builder checkpoint; never stops. | lease-history.txt, b1-checkpoints.txt |
| 00:37 to 00:55 | The advisor sees the lane round 117 minutes old and the build lease alive, and blames the lane's memory without checking either run's progress. B1's step branch has had no checkpoint since 23:12. | advisor-session.txt |
| 00:43 | Lane round 0042 takes the stale lock. | lane-lock-history.txt |
| 01:13 | The advisor lands B2, B3, B4 and B6's tests, then calls fire_trigger for the heartbeat in a turn not started by Jafar. The call waits for his approval until 06:40; the advisor's session can do nothing meanwhile; its watchers stop with a container restart. | advisor-session.txt |
| 01:44 | Build session 0144 claims; keeper to 03:00; no builder. | lease-history.txt |
| 02:43 | Lane round 0245 claims; its Saltline read goes through; SC6's worker starts 02:44; the round does not end until 06:42. | lane-firings.txt, 0642-lane row |
| 03:43 | Build session 0343 claims; keeper to 05:00; no builder; it records 0144's unclean stop and counts the slice. | state-night.json |
| 04:43 | Lane round 0443 claims; held. | lane-lock-history.txt |
| 05:43 | Build session 0542 claims, records 0343's unclean stop (slice counted), calls the Saltline read at 05:45; the answer comes at 06:40. | state-night.json |
| 06:40 to 06:42 | Every waiting call is released within two minutes: 0542's read, lane rounds 0443, 0245 and 0042 end, and the advisor's fire_trigger returns (the heartbeat fires 06:40:14). | all files |
| 06:41 to 06:45 | Lane round 0642 records SC6 "not run": the read "was held for a question, which the lane may not ask". | 0645-lane row |
| 06:41 to 07:32 | Build session 0641 reaches its builder; B1's Flash slice ends ready to verify. | lease-history.txt |
| 07:28 to 07:58 | The morning summary's first call (setting its next run) waits 30 minutes; the summary goes out at 08:00. | advisor-session.txt |

## Causes

1. A call that can wait for his approval was put on the path of every unattended look-step run. Cloud scheduled runs start in auto mode, where a classifier allows or blocks each action; it looks especially at actions that follow content from outside, and after repeated blocks a run waits until someone answers (Claude Code docs, "Permission prompts during a run" and "How auto mode evaluates actions", read 16 Dec 2026: https://code.claude.com/docs/en/routines.md, https://code.claude.com/docs/en/permission-modes.md; the same page says sessions started by a cloud scheduled task are being moved to a server-side check "as Anthropic rolls it out"). The read went through in the lane on 12 Dec, in one build session at 12:10 on 15 Dec and in one lane round at 02:44, and was held in every build session from 23:44 to 05:45 and in three lane rounds. The lane runners recorded it as "held for a question". Which rule held it each time is not proven.
2. The advisor's own night watch depended on a call that can wait for his approval. At 01:13 it fired the heartbeat from a turn started by a notification, not by him; the call waited 5 hours 27 minutes and froze the advisor's session, so no watcher ran and nothing was fixed. The same happened at 07:28 (30 minutes). Most likely a person answered the waiting calls at about 06:40, since the heartbeat firing went through, and a firing that waits for approval needs a person; not confirmed.
3. The advisor judged progress by the lease being alive, not by the builder's checkpoints. At 00:40 B1's lease was alive with no checkpoint on its step branch since 23:12, none at all from the session that claimed at 23:44; the lane round's stall was put down to memory without evidence, though both runs were waiting on the same read.
4. The new read was tested only in the advisor's chat, where it goes straight through, never in an unattended run before night.
5. An unclean stop counts a slice even when no builder ran (two of B1's slices burned).
6. Not causes of this night, but wrong: three game-running workers on a lane machine of about 7.5 GB and two cores, where one game takes about 2.2 GB (measured 00:52); and the lane fixed its workers' time limit when the round began, so a worker started late could run past its round (SC6's 238 minutes).

## Guards (each a rule, a guard or a list item)

| # | Guard | State |
|---|---|---|
| G1 | No unattended run (build, lane, job runner) reads a page from outside the organisation or makes any call that can wait for his approval. Audit of every brief: only Saltline's page read was such a call (build.md, LANE.md, lane.py, SC6's brief); the others use his own pages, his repository and the DeepSeek proxy, all of which ran all night. Every builder, Fable's as much as Flash's, learns Saltline from the three written notes and LOOK-RECIPE.md. | Lane done (707e76ce4); build.md lands at the next lease gap |
| G2 | The advisor never makes a call that can wait for his approval from its own main thread in a turn he did not start; such calls (firing the heartbeat) go to a background helper, so a hold cannot freeze the session; the night never depends on the advisor firing anything, since the hourly heartbeat restarts the build by itself. In summary and update turns the message goes first, scheduling after. | Rule, from now |
| G3 | Progress, not liveness: the advisor's stall watcher reports a build role whose lease is alive but whose step branch has had no checkpoint for 25 minutes, and a lane round without an end after 60 minutes. | To build today |
| G4 | The build sees its own stuck step: each build session writes the stage of its brief it has reached into the lease stamp; the next session reads where the last one stopped, does not count the slice when no builder ran, skips that stage when it is optional, and writes a "stuck" row naming the stage. | To build today, with self-tests |
| G5 | Any change to what an unattended run does is proven by one real unattended run in the day (its session line shows it passed that stage) before it may run at night; nothing new goes live after 20:00. | Rule, from now |
| G6 | Before he sleeps (the 22:30 update): the last build session and the last lane round have each made real progress (a checkpoint, a slice); if not, fixed before night. | Rule, from now |
| G7 | Lane: one game at a time; workers' time limit read when they start; a worker due to start with under five minutes left is not started. | Done (078a28a0d, 4a688f899) |

One fact to confirm with him: whether he answered anything in the Claude app at about 06:40 (cause 2).
