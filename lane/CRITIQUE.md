# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST: HANDOFF.md, "Checks I ran", says the build id `dbcf9c758fbb` "is marked in TIMELINE.md as the published artifact build". No such mark or id appears in lane/TIMELINE.md; the Phase 10 labs-page line gives only the artifact URL. Fix: add the one-line note to TIMELINE.md Phase 10, or delete the claim from the hand-off.

2. MUST: lane/WASTE.md is not "biggest first", which JOB-BRIEF.md asks for. The file's own figures contradict the order.
   - Item 3 (Flash tries: about 5 days and US$17.81) ranks above item 7 (827 of 1,069 commits touching process files) and above item 12 (the paused Unreal work, with 1,353 October commits).
   - Item 12 is ranked 12th although the commit counts it cites are among the largest in the file.
   - Fix: pick one stated measure (commits, days or allowance share), say which at the top, and reorder. Where no size is known, say so.

3. MUST: lane/HIS-ROLE.md, "Things he caught that the AI missed", lists three entries that are not his catches.
   - 7 Sep: a request of his own was withdrawn.
   - 24 Sep: the outside audit found the fault, and the timeline calls it his order.
   - 16 Dec: the Saltline page read was an AI failure, and the bullet itself says his words came after it was found.
   - Fix: remove these three bullets, or move them to a separate "audits he ordered" or "AI failures" line.

4. MUST: lane/TIMELINE.md, Phase 3 "Size", says "1,990 commits ... 1,739 in September, the rest in October's first week". That does not add up.
   - The 1,739 September commits include 94 on 1 September, which belong to Phase 2.
   - 1,739 + 251 ≠ the 345 first-week October commits that the 1,990 implies.
   - Fix: write "1,645 on 2 to 30 September and 345 on 1 to 7 October", or recompute from the script.

5. NOTE: The hand-off says 33 hashes were checked with `git cat-file`, but the four files cite roughly 65 distinct hashes. Run the check over all of them, or state that only 33 were checked.

6. NOTE: The "Files read" lists omit sources the text cites.
   - CLAUDE.md is quoted in HIS-ROLE rulings 7 and 11 and in LESSONS-RAW A ("Research method", "Two tries means two", "One home per fact"), but it is in no read-list.
   - The brief's `legacy/` is never listed, only mentioned in passing.
   - Add both to the lists, or mark them as second-hand.

7. NOTE: lane/HIS-ROLE.md, the 33-points paragraph, reads "Two (27 and 33) came from him or his advisor; the rest from him". That is self-contradictory. Say which two came from the advisor.

8. NOTE: Several WASTE claims are asserted without a source.
   - Item 5: "Roughly 20 of the 115 'set aside' commits".
   - Item 12: Unreal work "has not been used in the browser prototype since".
   - Item 2: the reason for his 15 October stop is "not in the files read", yet the archive DECISIONS entry for 15 October is greppable. Grep it and cite it, or mark these as estimates.

9. NOTE: Smaller faults in layout and coverage.
   - WASTE.md items 20 and 21 have no blank line between them.
   - TIMELINE.md Phase 5 is headed "to 8 November" but its Dates line says "to 9 November".
   - TIMELINE.md Phase 7 is headed "to 22 November" but its Dates line says "to 21 November".
   - TIMELINE.md Phase 10 Dates carries the "No commits 2-5 December" note, which belongs to Phase 8.
   - The brief asked for "every branch's" DECISIONS.md. Only the lane copy and the archive were sampled, plus 25 lines of build/DECISIONS.md. The files' own "could not read" lists say so; keep that gap visible to the advisor.

VERDICT: PARTLY: the four files are usable raw material, but the false hand-off claim, the unsorted waste list, the misattributed catches and the wrong Phase 3 count must be fixed before the advisor builds on them.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

