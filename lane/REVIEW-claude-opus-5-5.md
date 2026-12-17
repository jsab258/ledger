1. **MUST: earlier MUST 3 not fully fixed.** lane/HIS-ROLE.md, "Things he caught that the AI missed", still lists two things that are not catches.
   - The 16 Dec bullet "his words 08:33-08:34 'this can not ever happen again' after the lost night; 08:59 suspected anti-Flash bias" reacts to a fault already found.
   - The 16 Dec 22:34 bullet "I was hoping for a lot more progress..." is a complaint, not a fault he found.
   - HANDOFF.md says "the catches list keeps only his catches", which the diff does not show.
   - Fix: move both bullets to the "Audits he ordered, and AI failures" section or to a "his words" line, and correct the hand-off.

2. **MUST: the fairness-audit dates are impossible.** Two places put a 15 December audit after a 16 December remark.
   - lane/LESSONS-RAW.md section E says "15 Dec: an outside fairness audit ... was ordered after his suspicion of bias (... 16 Dec 08:59)".
   - lane/HIS-ROLE.md says the 16 Dec 08:59 suspicion was "answered by the fairness audit (... 15 Dec fairness audit)".
   - An audit of 15 December cannot follow a suspicion first recorded on 16 December.
   - Fix: check the register and the audit file's date. Then state the real order, or drop "after" and "answered by".

3. **MUST: Phase 1 is counted at 2,430 commits, which counts two commits twice.** lane/TIMELINE.md Phase 1 "Size" and lane/WASTE.md item 1 both give "2,430 commits".
   - That total adds the 2 commits of 31 August, which Phase 2's 96 already counts. The respec commits are not Unity waste.
   - The worker's own phase sum uses 2,428.
   - Phase 1's "602 commits in July" also includes the 9 July non-LEDGER commit.
   - Fix: give 2,428 (601 in July, 1,827 on 1 to 30 August) in both files.

4. **MUST: the 33-points attribution in lane/HIS-ROLE.md contradicts lane/TIMELINE.md.** HIS-ROLE says point 33 (advisor 237, the full audit order) came from the advisor. TIMELINE Phase 7 says that audit was "ordered by Jafar at 00:18 on 19 Nov, 'Do it now', advisor 237".
   - A register entry number shows how a message reached the record, not who raised the point.
   - The numbered list under the heading still shows points 27 and 33 as his, with no mark.
   - Fix: read register entries 225 and 237 and say whose words they carry. Then either keep the audit's own "him or his advisor", or mark the two points in the list so the heading and the count agree.

5. **MUST: earlier MUST 2 is only partly fixed.** lane/WASTE.md item 2 gives its size as "1,353 October main-line commits", which is all of October.
   - That count includes item 4's 619 cloud-week commits and part of item 3's 827 process commits.
   - So the "biggest first" order rests on a figure that is not the size of the paused Unreal work.
   - Fix: count the Unreal-path commits (for example by subject or path grep) and reorder on that figure. Otherwise mark item 2 "size not known in commits" and place it by days.

6. **NOTE: two lessons in lane/LESSONS-RAW.md carry dates their sources do not support.**
   - Section D, "24 Nov: old answers are read before asking again", cites Audit 19 Nov M9, so it cannot be dated 24 Nov.
   - Section D, "24 Nov: count questions per system", repeats a lesson section A dates 30 Nov–1 Dec, from the same RECIPE section ("week of 30 November").
   - Fix: date both from their sources and drop the duplicate.

7. **NOTE: some section E entries in lane/LESSONS-RAW.md are not lessons.** Three are events or rulings:
   - "16 Dec: Flash 0 of 4" is a result.
   - "17 Dec: his five minutes of play found five faults" is an event.
   - "17 Dec: every officer a person..." is a design ruling.
   - Fix: restate each as the lesson it shows, or move it out of the list.

8. **NOTE: two counts in lane/TIMELINE.md do not sit where they should.**
   - The "Days with commits" column of the size table sums to 131, not the 130 given. The 9 July day is the difference; say so.
   - The Phase 9 "Size" line carries Phase 10 money (SF1 US$1.54, Flash US$17.81 from 11 Dec); move it to Phase 10.

9. **NOTE: two citations in lane/TIMELINE.md need correcting.**
   - The "Release ruling 8 Dec" line in the Money section quotes the spend rule (RULINGS.md:42), not the release-date ruling; rename it.
   - Phase 2 cites `licence-allowlist.md`, but the file is `license-allowlist.md`; use the real file name.

10. **NOTE: the B1 attempts in lane/WASTE.md item 11 may be wrong.** The item says "B1 needed three Opus attempts". TIMELINE only gives "Opus attempt 3", and the register's "Flash 0 of 4 in the build's B tries" suggests earlier B1 tries were Flash. Check and correct.

11. **NOTE: the same RULINGS line numbers are cited for rulings of different dates in lane/HIS-ROLE.md.**
    - RULINGS.md:32 is cited for rulings 14, 17 and 18 (18–19 Nov, 25 Nov and 1 Dec).
    - RULINGS.md:53 is cited for rulings 6 and 18 (7 Oct and 30 Nov).
    - Fix: spot-check these line numbers against RULINGS.md and correct any that are wrong.

12. **NOTE: lane/HIS-ROLE.md, "Playing", counts things that are not play.** "Other plays: his 1 Dec picks, his page answers" are picks, not play. Remove that sentence.

13. **NOTE: British spelling.** "graybox" in lane/TIMELINE.md Phase 1 and lane/WASTE.md item 1 should read "greybox".

**Status of the earlier MUST points:**
- MUST 1 (build id note) is fixed.
- MUST 2 (waste order) is partly fixed; see finding 5.
- MUST 3 (catches) is partly fixed; see finding 1.
- MUST 4 (Phase 3 count) is fixed, but the same kind of double count remains in Phase 1; see finding 3.

VERDICT: PARTLY: the four files are close, but the remaining non-catches, the impossible fairness-audit dates, the double-counted Phase 1 total, the contradicted 33-points attribution and the overlapping WASTE item 2 measure must be fixed in one more round before the advisor builds on them.

(Reviewed by claude-opus-5-5 through the Claude API.)
