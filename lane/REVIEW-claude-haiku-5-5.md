1. **MUST, lane/FIXES.md, C16 problem 1 (Mends 1 to 4).** The file says the ruling that Act I's runs pay Frank nothing is "settled", and proposes data and blueprint edits on that basis. Its own evidence cites data/ledger-texts.json line 5740, which records the clash as open. This is a design choice written in as decided. Fix: restate the problem as a question for the advisor, with the empty envelope as the recommendation, and hold Mends 1 to 4 until the advisor decides. Alternatively, cite the decision number that closes it.

2. **MUST, lane/FIXES.md, C22 problem 1, mend text.** The replacement Finish moves "every core verb once by pad" from C22 to "C34 or D3" and splits the sweep across later steps. That weakens a finish test without an advisor decision. Fix: keep the original clause in the mend text and write the move as a question for the advisor, with the split as its recommendation.

3. **MUST, lane/FIXES.md, C18 problem 1, mend text.** The replacement Finish moves the step-in test and the tie kinds from C18 to C25. That decides which step proves 2.5.3 and G08, a plan change of the kind C15 correctly made a question. Fix: recast as a question for the advisor, keeping the proposed text as the recommendation.

4. **MUST, lane/FIXES.md, C23 problem 2, recommended Finish.** The text says "the phone box by the landing". No cited source names a box at the landing: data/places.json lines 2050, 2076 and 2102 are given only as three boxes. This adds a place fact the builder may not write. Fix: name the box by its data/places.json id, or write "a phone box as data/places.json names it" and leave the location to the advisor.

5. **NOTE, lane/FIXES.md, C17 problem 2.** Its mend is "covered by the replacement Finish in item 1", so it repeats item 1's text and is counted as a separate mend. Fold it into item 1. The totals then become 15 problems, 9 mends and 6 questions, and the counts table and TASKS.md must change to match.

6. **NOTE, lane/FIXES.md, C17 problem 1.** It says the builder "is not allowed to write" the economy documents, but cites no rule. Cite the builder's permitted paths in STAGE-1-PROMPT.md section 2, which exclude economy/.

7. **NOTE, HANDOFF.md and TASKS.md.** They claim quotes were checked against the live files and that the commit is 60adf157c. The diff shows only lane/FIXES.md, so those claims cannot be verified here. The advisor should spot-check the quoted lines before relying on them.

VERDICT: PARTLY. The file is advisory and cannot be taken in as it stands; once the four MUST points are recast as questions or corrected, a fix round can mend it.

(Reviewed by claude-haiku-5-5 through the Claude API.)
