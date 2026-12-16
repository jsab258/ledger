# The lost night of 15 to 16 December 2026

Investigation by the advisor (claude-opus-5-5), 16 Dec 2026 from 08:35, after Jafar's words at 08:33 and 08:34 ("you wasted the full night?", "you need to properly investigate that. this can not ever happen again"). Checked by a fresh reviewer (Claude Sonnet 5.5, given only this file, the evidence and the repositories) and corrected from its findings. Evidence in 2026-12-16-evidence/; times are Swiss time unless marked UTC.

## What was lost

From 23:44 to 06:40 the build ran no builder. Four build sessions on B1 (hb-20261215-2344, hb-20261216-0144, 0343, 0542) claimed the lease and never reached their builder; two were counted as slices of B1's second attempt (given back at 07:32); the 2344 session was never recorded. The Flash lane's four rounds in those hours (lane-20261215-2243, lane-20261216-0042, 0245, 0443) kept nothing. About seven hours of the build and of the lane.

## Timeline

| Time | What happened | Evidence |
|---|---|---|
| 12 Dec 08:51 | The advisor's own lane commit: "the scheduled session's read of Saltline's page needs an approval nobody can give". | lane-2026-11 99f243e25 |
| 15 Dec 10:00 | The advisor's fairness change: every look step's build session (B1 is one, in STATE.json's flash.look_steps) reads Saltline's page before writing its builder's brief. The 12 Dec finding was not looked up. | stage-1-build 76aadead1 |
| 15 Dec 12:10 | A C6 session read it ("Saltline's source was given to the builder"). | session line hb-20261215-1210-build |
| 15 Dec 19:43 to 20:45 | A B1 session recorded: "Saltline's page source was not read: the Artifact tool asks for his approval of a public outside page, which an unattended run cannot give." It went on and built. The advisor did not read the note. | session line hb-20261215-1943-build |
| 15 Dec 22:12 | The advisor queued SB2, SB6 and SC6 at once in the lane (three game-running workers; SC6 asks for Saltline's page). | lane-2026-11 29c4f9afe |
| 22:43 | Lane round 2243 claims. It never ends and never pushes; why is not known. | lane-lock-history.txt |
| 23:44 | Build session 2344 (B1, attempt 2, Flash) claims; its keeper refreshes until 01:00; no commit to the builder's code; never stops. | lease-history.txt, b1-checkpoints.txt |
| 00:37 to 00:55 | The advisor sees the lane round 117 minutes old and the build lease alive, blames the lane's memory, and checks neither run's progress. B1's step branch has no commit after 23:12. | advisor-session.txt |
| 00:43 | Lane round 0042 takes the stale lock. | lane-lock-history.txt |
| 01:13 | The advisor lands B2, B3, B4 and B6's tests, then calls fire_trigger for the heartbeat in a turn not started by Jafar. The call returns only at 06:40; the advisor's session does nothing meanwhile; a container restart stops its watchers. | advisor-session.txt |
| 01:44 | Build session 0144 claims; keeper to 03:00; no builder. Its one checkpoint (01:55) holds only the advisor's DECISIONS.md lines, merged in. | lease-history.txt, b1-checkpoints.txt |
| 02:43 | Lane round 0245 claims; its Saltline read goes through; SC6's worker starts 02:44; the round does not end until 06:42 (why is not known); no hand-off; US$2.71 booked as 238 minutes of wall clock, not measured. | lane-firings.txt, 0642-lane row |
| 03:43 | Build session 0343 claims; keeper to 05:00; no builder; records 0144's stop, slice counted. | state-night.json |
| 04:43 | Lane round 0443 claims; held. | lane-lock-history.txt |
| 05:43 | Build session 0542 claims, records 0343's stop (slice counted); its Saltline read, called 05:45, returns at 06:40; no time left for a builder. | state-night.json |
| 06:40 to 06:42 | Every waiting call ends within two minutes: 0542's read, lane rounds 0443, 0245 and 0042, and the advisor's fire_trigger (the heartbeat fires 06:40:14). The advisor's session reports a container restart. | all files |
| 06:41 to 06:45 | Lane round 0642: SC6 "not run": the read "was held for a question, which the lane may not ask". | 0645-lane row |
| 06:41 to 07:32 | Build session 0641 reaches its builder; B1's Flash slice ends ready to verify. | lease-history.txt |
| 07:28 to 07:58 | The morning summary's first call waits 30 minutes; another container restart; summary out at 08:00. | advisor-session.txt |

Why the build claims came every two hours: a held session's keeper kept the lease alive for 76 to 77 minutes, the lease expires 85 minutes after its claim, and the next hourly start after that took it, so each hold cost two hours.

## Causes

1. The hazard was known and recorded twice before the night, and the advisor put it into the build anyway and did not act on the warning. On 12 Dec the advisor's own lane commit said the scheduled read of Saltline's page needs an approval nobody can give; on 15 Dec at 10:00 the advisor made every look-step build session do that read, without searching its own records; at 20:45 a build session recorded the refusal, and the advisor, watching leases, not session notes, did not see it. This is the root cause.
2. What the call does when held is not the same each time. At 19:43 it was refused at once and the session built without it; overnight it did not return for an hour or more (0542: 55 minutes, directly recorded; 2344, 0144 and 0343: the same pattern, the keeper alive to the hard limit and no builder, not directly recorded). Cloud scheduled runs start in auto mode, where a classifier judges each action and, after repeated blocks, a run waits for someone to answer (Claude Code docs, read 16 Dec 2026: https://code.claude.com/docs/en/routines.md "Permission prompts during a run"; https://code.claude.com/docs/en/permission-modes.md, which also says sessions started by cloud scheduled tasks are moving to a server-side check "as Anthropic rolls it out"). Any call that can be held has no place on an unattended run's path.
3. The advisor's night watch depended on a call that can be held. At 01:13 it fired the heartbeat from a turn it had not been given by him; the call did not return for 5 hours 26 minutes, and its session could do nothing else. What ended all the waits together at 06:40 is not known: either he answered waiting prompts then (the heartbeat firing went through), or a platform event (the advisor's session reported container restarts at 06:40 and again at 07:58, when the second wait ended).
4. The advisor judged progress by the lease being alive, not by the builder's work, and diagnosed the lane's stall (memory) without evidence, although both runs had stalled in the same way.
5. A build keeper kept a held session's lease alive to its hard limit, so each hold cost two hours, and an unclean stop counted a slice even when no builder ran.
6. Not explained, and not caused by the Saltline read as far as the records show: round 2243 never ended; round 0245 stayed open three hours after its worker started. Three game-running workers on a lane machine of about 7.5 GB and two cores (one game takes about 2.2 GB, measured 00:52) remain a possible cause of the first; a paused container a possible cause of the second.

## Guards

| # | Guard | Proof | State |
|---|---|---|---|
| G1 | No unattended run reads a page outside his own or makes any call that can be held for approval. Saltline is learnt from the three written notes and LOOK-RECIPE.md by every builder, Fable's included. | The lint (G5) finds no such call in LANE.md or the lane's jobs; build.md's last one goes with the landing below. | Lane done (707e76ce4); build.md landing at the next lease gap |
| G2 | The advisor makes no call that can be held from its own main thread in a turn he did not start (such a call goes to a background helper); the night never depends on the advisor firing anything; in summary and update turns the message goes first, scheduling after. | Rule. | From now |
| G3 | The advisor's watcher counts only commits to the builder's code (src, data, test, content) on the step's branch: a build session with none 25 minutes after its claim is a stall. | On the night's data: 0, 0 and 0 for the three held sessions, 2 for the working ones. | Running |
| G4 | The build heals itself, without the advisor: each session writes its stage, carried in the lease stamp; a build keeper whose session has not started its builder 25 minutes after the keeper started stops refreshing, so a held session costs one hour, not two; a stop with no builder commit uses no slice; two in a row give a stuck row naming the stage. | Self-tests: heartbeat.py 172 of 172 (three new), lease.py 22 of 22 (one new), lease.sh's new no-builder case; replayed on the night's real 03:43 state, B1 keeps 4 slices. | Landing at the next lease gap, with the heartbeat's own prompt line on slices |
| G5 | A technical backstop: unattended_lint.py fails on any page outside his own, and on any call that can be held, named in the build's briefs, LANE.md or the lane's jobs; it runs before every change the advisor lands and at the night check. Before any new step goes into an unattended run, the advisor searches the register, the lane's commits and the session notes for that call's history. | Self-test 6 of 6; on today's files it finds build.md's Saltline read and nothing else. | Running (f8c899fc5) |
| G6 | The night check, at the 22:30 update and again before the advisor's last turn: every build session line and lane row of the day read for a refused, held or skipped step (approval, held, not read, refused), the last build session and lane round shown to have done real work, and the lint clean; anything found is fixed before night. | The 20:45 note would have been found. | From tonight |
| G7 | Lane: one game at a time; a worker's time limit read when it starts; a round's lock stale after 65 minutes, not 85. | Self-tests 0 faults. | Done (078a28a0d, 4a688f899, abf6a6d78) |

What is left: the build still reads the ready-made start's art from his own prototype page with the same tool; it ran every hour of the night. If it is ever held, G4 cuts the loss to an hour a session and names the stage. The two unexplained lane stalls are watched by the 65-minute lock and the advisor's lane watcher.

To confirm with him: whether he answered anything in the Claude app at about 06:40 or 07:58 (cause 3).
