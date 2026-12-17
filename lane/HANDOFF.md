status: done

What I did: swept the whole design for special cases as the brief asks.
- Read canon.md whole; FOUNDATION.md's eight laws (A.1) and placement table (A.3); all 32 general rules of BLUEPRINT-12 with their follow-ups and system passes; every How it works entry, follow-up and system pass of BLUEPRINT-01 to 10 and 12. Counts: 535 How it works entries (123 in 01, 135 in 02, 48 in 03, 33 in 04, 48 in 05, 28 in 06, 50 in 07, 31 in 08, 26 in 09, 13 in 10), 211 follow-ups, 188 system passes.
- Not swept: BLUEPRINT-11-conflicts-and-gaps.md (a conflict and gap register, no How it works entries), BLUEPRINT-CHANGELOG.md (a change log), BLUEPRINT.md beyond its opening (index), the other foundation notes (RANKING, TESTS, REVIEW, REANSWER). No design file failed to read.
- Wrote 20 findings sorted by impact (5 at impact 1, 9 at 2, 6 at 3), each with where and a short quote, why it is a special case, the general law that should produce it (quoted where it exists, drafted where not), what must stay with his rulings and canon dates, and what could break. Includes the three calibration cases (2.6.8 bought men, 2.6.4 the station, 2.7.5 the haggle). Also a second list, one line each, of rules looked at that are rightly specific, and the read counts and unread files at the top of SPECIAL-CASES.md.

What is next: nothing for SG1. If later slices run, useful next passes: read BLUEPRINT-11 for any conflict row that is itself a named exception, and a fresh reviewer check of the 20 findings against the quoted entries.

Files that matter:
- lane/SPECIAL-CASES.md (findings, second list, read counts)
- lane/special-cases.csv (20 rows: entry, title, kind, impact 1 to 3, general law's home or new)
- lane/TASKS.md (the task list, ticked with checks)
- Commits: 5e2eef992 (first 16 findings, BLUEPRINT-02), then the whole-sweep commit and the tick commit.

Checks run and results:
- Heading count in SPECIAL-CASES.md against CSV rows: 20 and 20, match.
- Script count of blueprint entries read: 535 How it works entries, 211 follow-ups, 188 system passes, matching the brief's about 535 entries.
- Em dashes in the two deliverables: 0 in each; non-ASCII only the pound sign.
- No quoted "where" phrase over 30 words (short quotes used with ellipses).
- No code tests exist for this job; deliverables are documents.
