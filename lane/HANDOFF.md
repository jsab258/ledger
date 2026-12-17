status: done

What I did (slice 1 of RT1, the five-month retrospective reading, 24 July to 17 December 2026):
- Read the records in this copy and by git show on origin/lane-2026-11, origin/main, origin/stage-1-build: RULINGS.md whole; PLAN.md, CHARTER.md, NOW.md; FOR-JAFAR.md; DECISIONS.md (lane copy) and production/archive/DECISIONS-to-2026-11-09.md; RECIPE.md chapters 0-14 and lessons; NOTEBOOK.md headings (279); canon.md history; ledger-v2/research/waste-lessons.md; production/audits full-2026-11/AUDIT-REPORT.md, 2026-10-04 audits, 2026-09-24 effort audit; production/lane/advisor/ADVISOR-COMMITMENTS.md (December); build/DECISIONS.md on stage-1-build; the commit history (11,039 all-branch commits, 7,347 on lane-2026-11), branch tips, merge bases and daily counts.
- Wrote the four deliverables: lane/TIMELINE.md (10 phases, 147 days, size table, money and allowance notes), lane/WASTE.md (21 items, biggest first), lane/LESSONS-RAW.md (tagged lessons A-D plus E for lessons since NOTEBOOK.md and RECIPE.md's last updates), lane/HIS-ROLE.md (decision counts by month, 20 rulings, catches, the 33 points he raised, hands-on work). Each ends with files read and files not read.
- Every claim carries a commit hash, a file:line or a dated register entry from the record; all counts were recomputed with git and scripts (not copied from the brief).

What is next (for a later slice or the advisor reading):
- The unread bulk named at the foot of each file: NOTEBOOK.md's 279 entries in full (only headings and named entries read); DECISIONS.md whole (counts and samples read); the advisor jobs files and the fairness audit and lost-night postmortem (named only); production/archive/DECISIONS-to-2026-09-24.md; production/token-audit logs; the cloud-week commit bodies.
- A project-wide money total does not exist in the files read; per-day numbers sit in production/token-audit/ and the register.
- The brief's dates for NOTEBOOK.md (30 Nov) and RECIPE.md (8 Dec) do not match lane-2026-11 (NOTEBOOK last edited 20 Nov; RECIPE last edited 8 Dec); on origin/wip NOTEBOOK was edited to 8 Dec and RECIPE to 30 Nov. Noted in LESSONS-RAW.md section E.

Files that matter:
- lane/TIMELINE.md, lane/WASTE.md, lane/LESSONS-RAW.md, lane/HIS-ROLE.md, lane/TASKS.md.
- Commits: 970184d33 (first full draft), 97f6fd368 (audit-sourced waste and lessons, tighter phases), plus the hand-off commit.

Checks I ran and their results:
- Commit counts: git rev-list --count origin/main 4,354; origin/wip 6,544; origin/lane-2026-11 7,347; origin/stage-1-build 7,354; --all 11,039. Per month by author date: 602, 1,829, 1,752, 1,357, 1,497, 4,002 (sum 11,039). Per phase recomputed by script: 2428, 96, 1990, 619, 665, 197, 489, 332, 255, 274 (sum 7,345), plus the 9 July pre-LEDGER commit and one commit on 18 October between phases (nightly build of wip), giving 7,347.
- Days: 147 days from 24 July to 17 December; 130 with a commit; 17 without (list in TIMELINE.md).
- Cited commit hashes: 33 checked with git cat-file; 31 were valid commits; one bad hash was replaced (newsagent PASS 2ac8585d2, after a typo 2ac648f3a failed the check); the build id dbcf9c758fbb was confirmed not to be a commit and is marked in TIMELINE.md as the published artifact build.
- Decision log: parsed with Python (889 archive entries 24 Sep to 9 Nov; 628 lane entries 9 Nov to 17 Dec; who-field counts by month).
- No em dashes in any lane file (Unicode U+2014 count 0 in each of TASKS, TIMELINE, WASTE, LESSONS-RAW, HIS-ROLE); British spelling; no files over 1 MB; no pictures.
- Working tree clean after the final commit; nothing outside lane/ changed.
