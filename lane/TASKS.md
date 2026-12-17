# RT1 tasks (slice 2, fix round 1 after Claude check 1)

1. [x] Fix MUST 1: add the build id note to TIMELINE.md Phase 10 (or drop the hand-off claim). Result: `dbcf9c758fbb` noted in Phase 10 as the published artifact build, not a git commit.
2. [x] Fix MUST 2: reorder WASTE.md biggest first on one stated measure (commits where recorded), size-not-known items marked and ordered after. Result: 2,430; 1,353+; 827; 619 commits for items 1-4; 17 marked size not known in commits, longest span first.
3. [x] Fix MUST 3: HIS-ROLE.md catches: remove the three non-catches, move them to audits he ordered / AI failures. Result: new section above the catches.
4. [x] Fix MUST 4: recompute Phase 3 commit count from git and correct TIMELINE.md. Result: 1,645 on 2-30 September, 345 on 1-7 October, 1,990 total; 35 days with commits in 36 days.
5. [x] NOTE 5: run git cat-file over every cited hash in the four files and report exact counts. Result: 64 of 64 backticked hashes are valid commits; `dbcf9c758fbb` is not a git object (build id).
6. [x] NOTE 6: add CLAUDE.md and legacy/ to the read lists where cited. Result: CLAUDE.md and `legacy/INDEX.md` added in all four files.
7. [x] NOTE 7: fix the 33-points paragraph in HIS-ROLE.md. Result: points 27 (advisor 225) and 33 (advisor 237) named; 31 from him.
8. [x] NOTE 8: source or mark WASTE items 2, 5 and 12 (now 4, 7 and 2). Result: 15 October stop reason stated as not recorded in the stop commit, HANDOVER.md or 15 Oct archive entries; cloth count replaced by a git subject grep (28 of 115, 50 in window); Unreal browser-reuse claim marked an estimate.
9. [x] NOTE 9: layout and coverage fixes. Result: blank line added between items 20 and 21; Phase 5 to 9 Nov, Phase 7 to 21 Nov; 2-5 Dec note left in Phase 8 only; the every-branch DECISIONS.md gap written into all four read lists.
10. [x] Update lane/HANDOFF.md with exact check results; commit; hand off done.
