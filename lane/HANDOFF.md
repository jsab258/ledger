status: done

What I did (slice 3 of RT1, fix round 2 of 2 after Claude check 2):

- MUST 1: `lane/WASTE.md`'s Unreal paused item is now item 4 and rests on a measured path count: 618 main-line commits (`lane-2026-11`) from 1 October to 20 November touched `ue-probe/`, `tools/ue/`, `tools/art-recipes/`, `production/art/`, `tools/meshgen/`, `tools/md/`, `tools/blender-live/` and `tools/kiln_to_game.py` (`git log --format=%ad --date=short origin/lane-2026-11 -- <paths>`: 406 in October, 212 from 1 to 20 November, 37 days; 1,341 commits up to 20 November in all, 723 before October). Of the 618, 495 touch `ue-probe/` or `tools/ue/`, 105 touch the clothing and Kiln repo paths (37 of those also touch Unreal paths), 55 touch only `production/art/` or `tools/art-recipes/`; Kiln's own tool is in F:\LedgerTools, outside the repository, and is not counted. Order of items 1 to 4 is now 2,428, 827, 619, 618. Overlap is stated at the top: 29 of the 618 fall on cloud-week dates (8 to 15 October) counted in item 3, and 76 also change a markdown file.
- NOTE 2: `lane/WASTE.md` top note now says the day spans in items 5 to 21 are durations of exposure, gap or calendar window, not sizes of wasted work (examples: item 5, 47 days; item 6, 46 days; item 9, 21 days).
- NOTE 3: 2,428 (601 from 24 to 31 July, 1,827 from 1 to 30 August) now stands in `lane/TIMELINE.md` Phase 1 and `lane/WASTE.md` item 1, and the table's July row reads 601 (+ 1 on 9 July, pre-LEDGER) in both columns, with totals 11,039 (11,038 from 24 July) and 7,347 (7,346 from 24 July), 130 days from 24 July. The 2 commits of 31 August are named as Phase 2's.
- NOTE 4: "16, 17, 19 and 20 October" (one commit on 18 October, `ee08a85f5`) now stands in `lane/TIMELINE.md` Phase 4 and `lane/WASTE.md` item 3 (cloud studio).
- NOTE 5: the two reaction entries are gone from `lane/HIS-ROLE.md` catches; "this can not ever happen again" (16 Dec 08:33-08:34) is added to "his words that set the week", where 22:34 already sat; the 08:59 anti-Flash suspicion stays as a catch.
- NOTE 6: the heading is now "Thirty-three points in the audit (31 from him, 2 from the advisor)".
- NOTE 7: `lane/HIS-ROLE.md` counts section now has a "Not counted: July to 23 September" line, sourced from the header of `production/archive/DECISIONS-to-2026-09-24.md` (read via `git show`: thematic register reconciled 22 September, 58 D-records, 111 dated rulings; `DECISIONS.md` history starts 22 September), and the old "56 dated lines by grep; not read" wording is replaced.
- `lane/LESSONS-RAW.md` needed no change this round.

What is next:

- Nothing open on RT1; fix rounds 1 and 2 are done. The four files are ready for the advisor's reading. The unread bulk stays as named at the foot of each file (NOTEBOOK.md entries in full, DECISIONS.md copies on every branch, advisor jobs files, token-audit logs, a whole-project spend total not found).

Files that matter:

- `lane/TIMELINE.md`, `lane/WASTE.md`, `lane/LESSONS-RAW.md`, `lane/HIS-ROLE.md`, `lane/TASKS.md`, `lane/CRITIQUE.md`.
- This fix round is commit `66716d301`; the hand-off is the commit carrying this file. Earlier: `970184d33`, `97f6fd368`, `a60699a23`, `46f38c8f4`, `e12eeed78`, `138098075`, `880b1e3f2`.

Checks I ran and their results:

- Path count: `git log --format=%ad --date=short origin/lane-2026-11 -- ue-probe tools/ue tools/art-recipes production/art tools/meshgen tools/md tools/blender-live tools/kiln_to_game.py` filtered to 1 October to 20 November = 618 commits on 37 days (October 406 on 19 days; November 1 to 20: 212 on 18 days); up to 20 November in all 1,341 (723 before October). `ue-probe/` has no commit after 20 November.
- Month counts on `origin/lane-2026-11` by author date: July 24 to 31 = 601, August 1 to 30 = 1,827, 31 August = 2, 9 July = 1, total 7,347; phase sums stay 7,345 plus the 18 October commit and the 9 July commit.
- Overlap parse of the 618 commits: 29 dated 8 to 15 October; 76 touch a markdown file; 495 touch `ue-probe/` or `tools/ue/`; 105 touch the clothing and Kiln repo paths (37 of both); 55 only `production/art/` or `tools/art-recipes/`.
- Hash check: 65 distinct backticked 7 to 12 hex tokens in TASKS, TIMELINE, WASTE, LESSONS-RAW and HIS-ROLE tested with `git cat-file -t`: 64 are valid commits; the only non-object is `dbcf9c758fbb` (the published artifact build id, marked in TIMELINE.md Phase 10).
- No em dashes (U+2014 count 0) in TASKS, TIMELINE, WASTE, LESSONS-RAW, HIS-ROLE; largest file 24 KB; no pictures; only `lane/` changed; working tree clean after the commit.
