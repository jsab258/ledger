status: done

What I did (slice 2 of RT1, fix round 1 after Claude check 1):
- Fixed all four MUST points and all five NOTE points from lane/CRITIQUE.md in the four deliverables.
- MUST 1: TIMELINE.md Phase 10 now names the published build id `dbcf9c758fbb` (advisor register 17 Dec 08:25) as the artifact build, not a git commit.
- MUST 2: WASTE.md is reordered on one stated measure, commits on the main line where the records count them: item 1 Unity 2,430, item 2 Unreal paused 1,353+, item 3 process before product 827 of 1,069, item 4 cloud studio 619. The other 17 items are marked `size not known in commits`, ordered by days spanned (longest first), with the three without dates last.
- MUST 3: HIS-ROLE.md has a new section "Audits he ordered, and AI failures the records name (not his catches)" holding the 24 Sep audit, the 7 Sep withdrawn request and the 16 Dec Saltline page read; the catches list keeps only his catches.
- MUST 4: TIMELINE.md Phase 3 reads 1,990 commits: 1,645 on 2 to 30 September and 345 on 1 to 7 October (git author-date count), 35 days with a commit in 36 days.
- NOTEs: all cited hashes rechecked with git cat-file; CLAUDE.md and legacy/INDEX.md added to the read lists; the 33-points paragraph names points 27 (advisor 225, order item 23) and 33 (advisor 237, full audit order) as the advisor's; WASTE items 2, 5 and 12 (now 2, 7 and 4) sourced or marked; layout and date fixes made; the every-branch DECISIONS.md gap written into all four read lists.

What is next (for the advisor reading):
- The unread bulk named at the foot of each file: NOTEBOOK.md's 279 entries in full (headings and named entries read); DECISIONS.md whole (counts and samples read); the DECISIONS.md copy on every branch (only the lane copy, the archive and 25 lines of build/DECISIONS.md read); the advisor jobs files, fairness audit, lost-night postmortem, token-audit logs and 2026-10-04 audit beyond its first 28 lines.
- A project-wide money total does not exist in the files read; per-day numbers sit in production/token-audit/ and the register.
- The reason for Jafar's 15 October stop of the cloud week is not stated in the stop commit `549e6bcd2`, `production/cloud-week/HANDOVER.md` or the archive DECISIONS entries dated 15 October (lines 612-617); marked so in WASTE item 4.
- NOTEBOOK.md and RECIPE.md last-edit dates differ between lane-2026-11 and origin/wip; noted in LESSONS-RAW.md section E.

Files that matter:
- lane/TIMELINE.md, lane/WASTE.md, lane/LESSONS-RAW.md, lane/HIS-ROLE.md, lane/TASKS.md, lane/CRITIQUE.md.
- Slice 1 commits: 970184d33, 97f6fd368, a60699a23, 46f38c8f4, e12eeed78; this fix round is the commit carrying this file.

Checks I ran and their results:
- Hash check: every backticked 7 to 12 hex token in the four files (64 distinct) tested with `git cat-file -t`: 64 of 64 are valid commits; the only other hash-like token is `dbcf9c758fbb` (not a git object; build id, now marked in TIMELINE.md Phase 10).
- Phase 3 count by author date on origin/lane-2026-11: 2 to 30 Sep 1,645; 1 to 7 Oct 345; total 1,990; 35 days with commits. Phase sums unchanged: 2428, 96, 1990, 619, 665, 197, 489, 332, 255, 274 = 7,345, plus 1 on 18 Oct and 1 on 9 Jul = 7,347.
- Cloth set-aside grep: 115 "set aside" subjects on lane-2026-11 in all; 50 between 26 Oct and 26 Nov; 28 of the 115 match a cloth or garment word.
- No em dashes (U+2014 count 0) in TASKS, TIMELINE, WASTE, LESSONS-RAW, HIS-ROLE; British spelling; no files over 1 MB; no pictures; only lane/ changed; working tree clean after the commit.
