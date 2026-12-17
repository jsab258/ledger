1. NOTE: `lane/HIS-ROLE.md`, "Decisions and rulings: counts by month", RULINGS bullet: it says RULINGS.md today holds dated lines "3 Oct to 8 Dec". The same file cites RULINGS.md lines for 28 September (ruling 2, lines 40 and 43) and 30 September (ruling 3, line 74), and LESSONS-RAW cites RULINGS.md:66-70 for 23, 24 and 30 September. Fix: give the true range of dates the lines carry, or say that pre-October rulings sit in lines first written from 3 October.

2. NOTE: the files disagree about `production/archive/DECISIONS-to-2026-09-24.md`.
   - `lane/HIS-ROLE.md` now says its head and 12 section headings were read via `git show`.
   - `lane/LESSONS-RAW.md`'s "Could not read" list still says "(not read)".
   - `lane/TIMELINE.md`'s list says the entries before 24 September were not read.
   - Fix: bring both lists in line with what HIS-ROLE.md says was read.

3. NOTE: `lane/HIS-ROLE.md` repeats the same paragraph. The first counts bullet ("Entries before 24 September: ...") and the "Not counted: July to 23 September" bullet say the same thing. Fix: keep the "Not counted" bullet and cut the closing sentence of the first.

4. NOTE: `lane/WASTE.md` overlaps are not all stated.
   - The top note says only items 1 to 4 overlap.
   - Item 13 (motion matching, July) is work already inside item 1 (the Unity prototype).
   - Item 21 overlaps item 7 (garment set-asides in October).
   - Fix: say that these items also overlap, in the top note or in each item.

5. NOTE: `lane/WASTE.md` item 7 is headed "26 October to 26 November" but lists trainers and shoes on 30 September (`e3c27bc34`). Fix: widen the span to 30 September, or drop the September entry.

6. NOTE: `lane/TIMELINE.md` has two smaller faults.
   - Phase 9 "Size" lists 16 December money figures (SF1 US$1.54, Flash US$17.81) under a phase that ends 10 December. Move them to Phase 10 or to the money section.
   - Phase 4 "Outcome" calls `7f9745b83` "his order of 21 October", but its subject is a plugin change. Cite the order's own source, or drop "his order".

7. NOTE: `lane/HIS-ROLE.md`, "What he had to do by hand", Playing bullet: "Other plays: his 1 Dec picks, his page answers" are picks, not plays. Fix: remove that sentence; picks are already counted under "Pastes and picks".

8. NOTE: American spelling "graybox" appears in `lane/TIMELINE.md` Phase 1 and `lane/WASTE.md` item 1. Fix: write "greybox".

Earlier MUST points:
- Check 2, MUST 1: fixed. Item 4 rests on a measured path count of 618. Its parts sum (495 + 68 + 55 = 618; 406 + 212; 1,341 − 723), and the overlap is stated.
- Check 1, MUST 1 (build id): fixed.
- Check 1, MUST 2 (biggest first): fixed. The order is now 2,428, 827, 619 and 618 commits, then the days-ordered items, with the measure stated.
- Check 1, MUST 3 (catches): fixed.
- Check 1, MUST 4 (Phase 3 count): fixed.

The table, the phase sums (7,345 + 1 + 1 = 7,347) and the day counts (130 with a commit, 17 without, 147 elapsed) all add up.

VERDICT: PASS. The build can take the work in as raw material for the advisor, with the notes above worth mending when the files are next touched.

(Reviewed by claude-opus-5-5 through the Claude API.)
