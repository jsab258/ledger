1. MUST. lane/HIS-ROLE.md, "Decisions and rulings: counts by month". The brief asks for a count by month from the start, but there are no counts for July, August or 1 to 23 September. The file itself says `production/archive/DECISIONS-to-2026-09-24.md` was "not read", even though it was available and is cited elsewhere. Fix: read that archive and add his decision counts for July, August and September to the 23rd, using the same who-field method.

2. MUST. lane/HIS-ROLE.md, "Things he caught that the AI missed". Several items are not catches by him:
   - 7 Sep is a withdrawal of a request that used him as a test rig.
   - 24 Sep was found by the outside audit.
   - The 16 Dec Saltline item says his words came after the fault was found.
   - The 16 Dec 08:33 and 22:34 items are reactions, not catches.

   Fix: keep only items where the record shows he found the fault, and move the rest to a "his words" line or drop them.

3. MUST. lane/LESSONS-RAW.md section E (15 Dec line) and lane/HIS-ROLE.md (16 Dec 08:59 line). Both say the fairness audit dated 15 Dec was ordered after, or answered, his "anti-Flash bias" suspicion of 16 Dec 08:59. A 15 Dec audit cannot follow a 16 Dec remark. Fix: take the order date and cause from the register entry (16 Dec 09:45) and correct either the date or the causal claim.

4. MUST. lane/WASTE.md item 20 says the 8 Dec DeepSeek A1 trial cost "Under a dollar". lane/TIMELINE.md Phase 9 Size gives "V4 Pro trial 8 Dec US$6.50". Fix: check the figure against `deepseek-bill-2026-12-16.md` or the register and use the same sourced number in both files.

5. MUST. lane/TIMELINE.md has two count errors:
   - **Size table:** the days column sums to 131 (9+26+29+26+28+13), but the Total row says 130. The July cell counts 9 July, which lies outside the 147-day window. Fix: give July as 8 days within LEDGER and keep 130, or note the 131.
   - **Phase 1 Size:** it says the count includes "2 on 31 August", but 31 August is Phase 2 and the handoff's 2,428 excludes them. Fix: state 2,428 (601 from 24 July plus 1,827 in August to the 30th) and drop the 31 August commits.

6. MUST. lane/WASTE.md opening and order. The brief says "biggest first", but the order follows no stated measure. Item 3 (Flash, 7 days, about US$18 plus Opus checks) and item 2 (619 commits) sit above item 7 (827 process commits over a month), item 4 (Kiln at 70% of the allowance) and item 12 (most of October's and November's Unreal work). Fix: name the measure used (commits, days or allowance) in the opening paragraph and reorder the items by it.

7. MUST. HANDOFF.md, "Checks I ran". It says the build id dbcf9c758fbb "is marked in TIMELINE.md as the published artifact build". That id does not appear anywhere in TIMELINE.md. Fix: add the line in Phase 10 beside the labs link, or remove the claim from the hand-off.

8. MUST. HANDOFF.md says "Every claim carries a commit hash, a file:line or a dated register entry". Many claims carry none, for example:
   - WASTE item 15 ("seated check, replacement clip", "a refit across bodies (19 Nov)").
   - WASTE item 5 ("Roughly 20 of the 115").
   - TIMELINE Phase 4 ("each with a fresh review gate").
   - HIS-ROLE "RULINGS.md:2 Nov", which is not a line reference.

   Fix: add a source to each such claim or mark it unsourced, and correct the hand-off sentence.

9. NOTE. lane/TIMELINE.md, other fixes:
   - **Phase 5 and Phase 6 overlap on 9 November:** Phase 5's heading ends 8 Nov, its text ends 9 Nov, and its "20 days" counts 9 Nov. Fix: end Phase 5 on 8 November with 19 days.
   - **Phase 3 count:** "1,739 in September" includes 1 September's 94 Phase 2 commits. Fix: give the 2 to 30 September figure.
   - **Phase 9 Size:** it carries the SF1, Flash bill and stage-1-build total, which belong to Phase 10 or the money section. Fix: move them.
   - **Phase 10 jobs:** it says "26 jobs" and then "(J01-J56)". Fix: state which ids ran.
   - **Phase 10 stray line:** "No commits 2-5 December" belongs to Phase 8. Fix: move it.
   - **Money section:** "Release ruling 8 Dec" labels a spend ruling. Fix: call it the spend ruling.
   - **Closing list:** "Read whole" heads FOR-JAFAR.md "overview and sampled summaries". Fix: move FOR-JAFAR.md to "Read in parts".

10. NOTE. lane/TIMELINE.md, reading the brief named. Three things are missing:
    - Per-branch commit counts and the dates branches were created and archived. The handoff has main 4,354 and wip 6,544; the file does not.
    - canon.md's last version.
    - DECISIONS.md on origin/main.

    Fix: add a short branch table, one line on canon's last version, and either the main copy of DECISIONS.md or its name under "could not read".

11. NOTE. lane/LESSONS-RAW.md, wrong dates and one non-lesson:
    - **Section C, first line:** dated 29-30 Sep but carries the 10 Nov Drape Studio figures. Fix: split it into two lines.
    - **Section D, two lines dated 24 Nov:** they rest on Audit 19 Nov M9 and on the RECIPE section that section A dates to the week of 30 November. Fix: date them from their sources.
    - **Section E, 17 Dec "five faults" line:** this is an event, not a lesson. Fix: fold it into the playtester lesson below it.

12. NOTE. lane/HIS-ROLE.md, internal mismatches and loose labels:
    - **Rulings date range:** "80 top-level dated lines ... (3 Oct to 8 Dec)" clashes with the RULINGS.md lines the same file cites for 23 to 30 September (:40, :43, :66-70, :74, :76). Fix: give the real date range of the dated lines.
    - **"Other plays":** it lists "his 1 Dec picks, his page answers". Picks are not plays. Fix: drop them from the playing line.
    - **His machine:** "he runs the cloud work built on his PC" contradicts itself. Fix: reword it from CHARTER.md.

13. NOTE. lane/WASTE.md, item details:
    - **Item 5:** its range "26 October to 26 November" includes a 30 Sep item, and "Kiln was built instead" (13 Nov) puts a cause before its effect (the 26 Nov lapse). Fix: widen the dates and drop "instead".
    - **Item 21:** "B1 needed three Opus attempts" goes beyond TIMELINE's "Opus attempt 3". Fix: check the register and match TIMELINE.

14. NOTE. lane/TIMELINE.md Phase 1 and lane/WASTE.md item 1 use "graybox". Fix: write "greybox" for British spelling.

VERDICT: PARTLY. The reading is broad and mostly well sourced, but the build cannot take it in until the wrong figures, the misattributed catches, the missing early counts, the waste order and the hand-off's two false claims are fixed in one round.

(Reviewed by claude-opus-5-5 through the Claude API.)
