# AUDIT-1-DEEP-records: the records that bind the builder (audit part 2, area 7)

Written on 9 December 2026 by the second account's audit session, on branch pc2/audit-1. The area is the one AUDIT-1-MAP.md section 4 sets. The question: which files bind the builder today, where they contradict his rulings, and which are over cap? This file gives facts with their files. Where it recommends anything, it names only the kind of job that would close a gap. It adds to the map's section 3.3, its eleven pairs of records that disagree, and does not repeat them.

Read whole:
- RULINGS.md on three branches: stage-1-build ae57655bc, lane-2026-11 376346e39 and wip, compared line by line by script;
- RULINGS-ENFORCED.md (wip);
- STAGE-1-PROMPT.md section 3 and its "His rulings that bind the build";
- tools/doc-caps.py's CAPS.

Read in part:
- CLAUDE.md on all branches (its run lines, by search; its size on main, wip, lane and build);
- PLAN.md and CHARTER.md (heads and dates);
- BLUEPRINT-12's decisions table (rows 39 to 63);
- DESIGN-QUEUE.md and RUNWAY.md;
- DECISIONS.md and ADVISOR-COMMITMENTS.md, 7 to 9 Dec;
- the role briefs on stage-1-build and the three heartbeat prompts on lane-2026-11 (for CLAUDE.md).

## Shortfalls first

1. Which CLAUDE.md a cloud heartbeat session loads depends on the branch its runner clones first. No record this session read names that branch.
2. RULINGS-ENFORCED.md's 24 lines were tested against the other RULINGS copies by their key phrases, not word by word.

## What binds the builder today

- STAGE-1-PROMPT section 3, the order of authority:
  1. "canon and RULINGS at the repository root (brought up from wip on 7 Dec and again by the launch commit)";
  2. his decisions (JAFAR-DECISIONS, BLUEPRINT-12's tables), where D39 to D63 win over RULINGS "until RULINGS.md carries them";
  3. the blueprint chapters with BLUEPRINT-11's settled conflicts;
  4. the story lane's cards and scenes;
  5. TECH-PLAN;
  6. helper files.
- Below those: FINISH-1.md, COVERAGE-1.csv and STATE.json; the role briefs (build/briefs/); the heartbeat prompt; and, outside the prompt's list, CLAUDE.md, which every Claude Code session in the repository loads.
- The builder's brief says CLAUDE.md "describes the production session on his PC and does not apply to the builder" (build.md step 3).

## Findings, ranked by when they would hold the work up and how big they are

1. The build reads a third copy of RULINGS, and none of the copies the build can reach carries the 24 rulings moved to RULINGS-ENFORCED.md.
   - Size: one records sync, small. What the missing lines govern is large.
   - When: now; every session reads them.
   - Evidence:
     - The three copies: stage-1-build 5,035 words (last changed 7 Dec 22:21), lane-2026-11 5,181 (8 Dec 20:37), wip 4,853 (7 Dec 21:37).
     - The build's copy lacks lane's four 8 Dec rulings: "AI spend", "the build's usage rate", "Fable" and "his PC".
     - Lane and the build both lack wip's pointer line "1-7 Dec, his decisions: BLUEPRINT-12 decisions 39-59 ... bind", which ADVISOR-COMMITMENTS.md 7 Dec D3 said RULINGS "gets ... with the launch commit's wip sync".
     - RULINGS-ENFORCED.md was made on wip on 24 Nov (advisor 367, his pick A), "moved word for word from RULINGS.md", with "Same standing as RULINGS.md". It exists on wip only.
     - Searched by key phrase, these lines are in neither the lane nor the build copy:
       - "Nothing ships off the allowlist" (24 Sep);
       - "Everything the town says unprompted is written ahead" (24 Sep);
       - "only as sure as the witness" (30 Sep);
       - "Everyone perceives, remembers and gossips" (D25);
       - "efficiency first" (11 Nov);
       - "licences are never his question" (19 Nov);
       - the monthly API credit (1, 16 Nov);
       - "the professional method researched first" for tries (7 Nov);
       - the cast voices, "Sheila p267 and Ron p227" (26 to 27 Oct);
       - "Packaged builds only" (6 Oct).
     - STAGE-1-PROMPT restates some of these in its own words (lines written ahead, what the simulation knows, the witness). It does not restate the allowlist, efficiency, the tries method or the voices.
   - Kind of job: a records sync under the lease, by the advisor:
     - RULINGS-ENFORCED.md onto lane-2026-11 and stage-1-build;
     - the 8 Dec lines and the D39 pointer onto stage-1-build's RULINGS;
     - RULINGS-ENFORCED named in STAGE-1-PROMPT section 3's first level;
     - wip given lane's 8 Dec lines so the three agree.
2. CLAUDE.md binds every session that loads it, and only the builder is told it does not apply.
   - Size: small to write, large in effect.
   - When: now.
   - Evidence:
     - Four sizes: main 999 words, wip 1,612, lane-2026-11 and stage-1-build 1,622 (cap 1,625). It was last changed on lane on 4 Nov.
     - Its first line: "How the production session on Jafar's PC works".
     - Neither HEARTBEAT-PROMPT.md, HEARTBEAT-PROMPT-STAGE1.md nor HEARTBEAT-PROMPT-STAGE1-FLASH.md mentions CLAUDE.md, and neither do verify.md, review.md or gate.md. Only build.md does, and only for the builder.
     - Lines in it that the build's sessions must not follow:
       - "One production session, on main and wip"; "Unfinished work goes to branch wip daily". build.md says "never main, wip or lane-2026-11".
       - "Each week: 70% production, 10% independent review, 20% kept for him; he reads the meter and stops the session". Against this, RULINGS-ENFORCED 30 Nov says full pace for every LEDGER session, with a stop at 85%, and heartbeat.py enforces it.
       - "API calls only within his plan's monthly credit". RULINGS 8 Dec allows DeepSeek Flash to do the same for less, and the build runs it from A4.
       - "At the start: RULINGS.md, the handover, NOW.md, the week's order". NOW.md is of 19 Nov, and the weekly order task is paused (RUNWAY.md, 8 Dec).
       - "Each task's time is recorded (tools/timelog.py)". The build logs its own minutes in STATE.json.
   - Kind of job: writing. One line in each heartbeat prompt and role brief saying CLAUDE.md does not bind cloud build sessions. Then data: one firing's check of which CLAUDE.md the runner loads.
3. Five of his answers of 8 Dec exist only in the advisor's register.
   - Size: small.
   - When: the Monday re-plan, which rests on two of them.
   - Evidence: ADVISOR-COMMITMENTS.md 8 Dec 10:00 records his answers:
     - "the weekly efficiency experiment loop yes (one change a week tried on two steps, kept only if the cost per green share falls)";
     - "his plan is Ultra (twice Max, no 5-hour limit)";
     - "API credits no (too expensive)";
     - "a second subscription not now (his second account maybe later)";
     - "Google AI Plus kept".
     None of these phrases appears in DECISIONS.md or RULINGS.md.
   - Waste lesson 8 and RULINGS 9 Nov ask that anything decided be written the same day.
   - The weekly-loop yes is a rule of method that the 8 to 9 Dec landings did not follow (AUDIT-1-EFFICIENCY-LESSONS item 7).
   - Kind of job: records. Five DECISIONS.md lines; the weekly loop in BUILD-METHOD 4.6's Monday re-plan and in RUNWAY.md's Monday row.
4. Over cap.
   - Size: RULINGS small, RECIPE large.
   - When: RULINGS now, since its cap is his; RECIPE at the next phase's end.
   - Evidence (tools/doc-caps.py's CAPS, counted as wc -w counts):

     | File | Cap | lane-2026-11 | stage-1-build | wip |
     |---|---|---|---|---|
     | RULINGS.md | 4,900 | 5,181 | 5,035 | 4,853 |
     | RECIPE.md | 6,000 | 14,293 | 13,484 | 12,278 |
     | CATALOGUE.md | 1,500 | 1,590 | 1,590 | not over |

     - Every other capped file is under its cap on all three. RULINGS went over on lane when its 8 Dec lines were added there without wip's room-making.
     - RECIPE.md is to be condensed "at each phase's end" (RULINGS 9 Nov). Its dated entries since 10 Nov (from line 113 on lane) have not been folded into its 14 chapters.
     - The cap's own reason: "at that length the sessions skimmed them and could not tell which ruling was current" (doc-caps.py).
   - Kind of job: records. RULINGS brought under 4,900 by the same move wip made (word for word to RULINGS-ENFORCED.md) or his yes to a higher cap. RECIPE's entries condensed into its chapters (writing, medium).
5. PLAN.md and CHARTER.md are still bound by RULINGS and named by CLAUDE.md, and they describe the October plan.
   - Size: his decision, then small writing.
   - When: before stage 2's design list.
   - Evidence:
     - CHARTER.md (5 Oct): "Thirty minutes of Quay Street that Jafar wants to play".
     - PLAN.md (5 Oct, last changed 18 Nov): "the plan to the friends' build, then the town", phases 0 to 4, "W = one weekly allowance: at most 0.70W production and 0.10W review".
     - CLAUDE.md: "PLAN.md carries it out". The map's 3.3 item 9 gives the RULINGS lines that bind them.
     - The work runs on the three-stage plan of 25 Nov (BUILD-PLAN.md line 38) and the release line of 7 Dec. Neither PLAN.md nor CHARTER.md names either.
   - Kind of job: his decision, since RULINGS binds them: retire both, or rewrite both to the three stages, loops and Unreal year. Then writing.
6. The decisions table and its pointers disagree on its range.
   - Size: small.
   - When: before stage 2's prompt.
   - Evidence:
     - BLUEPRINT-12's table of 1 to 6 Dec runs to decision 63 (60 to 63 from the gap sweep of 7 Dec: Mickey's lines, real 1990 news, a gale and the ferry, subtitles before audio).
     - STAGE-1-PROMPT says "D39 to D63".
     - wip's RULINGS pointer says "39-59".
     - Lane and the build have no pointer (finding 1).
   - Kind of job: records (one range in all three).
7. No list binds the work beyond stage 1.
   - Size: see AUDIT-1-DEEP-stage2-schedule and AUDIT-1-DEEP-stage3-loops.
   - When: now.
   - Evidence:
     - DESIGN-QUEUE.md is stage 1's list, closed on 1 Dec ("the only list before stage 1").
     - RUNWAY.md is keyed to stage 1's steps, with one row for stage 2 and none for stage 3, the loops or Unreal.
     - RULINGS 25 Nov: "design complete per stage first".
   - Kind of job: records (a runway or queue for each later phase, as those files describe).

## What this means for the question

- The builder is bound by canon and the build branch's own RULINGS copy, then his decisions, the blueprint, the story lane, the prompt, FINISH-1 and the briefs.
- In practice it is also bound by:
  - CLAUDE.md, which only the builder is told to ignore;
  - three different RULINGS copies;
  - a moved half of his rulings (RULINGS-ENFORCED.md) that is on wip only.
- Where they contradict his rulings:
  - CLAUDE.md's branch, budget and API lines against his 30 Nov pace rule and his 8 Dec spend ruling;
  - the build's RULINGS against his four 8 Dec rulings, which it does not carry;
  - PLAN.md and CHARTER.md against his 25 Nov plan and 7 Dec release line;
  - five of his 8 Dec answers, which are recorded nowhere a session is told to read.
- Over cap: RULINGS on lane and the build, RECIPE on every branch (about twice its cap), and CATALOGUE on lane and the build.
