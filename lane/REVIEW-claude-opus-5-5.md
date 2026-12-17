1. **MUST.** In lane/SPECIAL-CASES.md, the second list under BLUEPRINT-12 has a line "G26 to G32: general laws (...)". That line covers seven rules and is not labelled "Grouped". This makes untrue both the hand-off check "no unlabelled second-list line has more than five items" and the claim "every play rule sits on its own line or with at most four others". **Fix:** split the line into G26 to G30 and G31 to G32, then rerun the script.

2. **MUST.** The hand-off claims "every blueprint entry number appears in findings or second list (ranges cover the rest)". But LH-12 and LH-14 appear nowhere in SPECIAL-CASES.md:
   - The second list has LH-01, 02, 04 to 07, 09 to 11 and 15.
   - The findings have LH-01, 03, 08 and 13.
   - F15's range "LH-01 to LH-11" does not reach either entry.

   **Fix:** judge LH-12 and LH-14 (as a finding or a second-list line), or state in the read section that they do not exist. Check the CS gaps (CS-01 to CS-07, CS-09 to CS-11, CS-14, CS-15, CS-18, CS-23) the same way, and correct the hand-off claim.

3. **MUST.** The same G16 line is quoted two different ways, so at least one quote is not verbatim:
   - F07: "anyone who treats a wound... weighs a report by 2.5.2's report term with his law dial, his regard for the patient and the wound's seriousness".
   - F18: "Anyone who treats a wound... reports it by law dial and regard".

   F18 also calls 2.4.1 "the disclosure rule", but the second list names 2.4.1 as Transmission (gossip). **Fix:** quote G16 exactly as BLUEPRINT-12 has it in both findings, and name the true entry that holds the disclosure rule in F18.

4. **NOTE.** Two sources are cited that are outside the brief and missing from "What was read":
   - The 2.2.6 second-list line and F13 cite places.json, which is build data the brief says not to read.
   - F20 and 2.2.5 cite RULINGS.md.

   **Fix:** cite the blueprint text for the seven forbidden labels and the guardrail, and add RULINGS.md to the read list.

5. **NOTE.** Several findings may not be special cases under the brief:
   - F09 (Ellis's four calls a day) reads as a named person's value inside a general rule, and its own "What could break" says "none known".
   - F21 keeps the outfits' styles "as data" under the general fight rows.

   **Fix:** recheck both against the brief's "not a special case" test, and move either to the second list if it fails.

6. **NOTE.** F04 lists the word-yield formula in "Where" and in the CSV title as part of the special case. Its "What must stay" then keeps the word-yield line as his ruling of 3 Oct. **Fix:** say plainly whether word-yield is part of the finding, and drop it from the title if not.

7. **NOTE.** In F13, "What could break" reads "the guardrail 'the newsagent does not cover all seven days' fails the build". The guardrail is that the newsagent does cover all seven days. **Fix:** reword it to say the build fails if the newsagent stops covering all seven days.

8. **NOTE.** In F18, the finding says BLUEPRINT-CHANGELOG's 30 Nov pass already struck the trade flag for low law. If so, the "never reports" rule may be stale. **Fix:** say whether 4.2.3 still carries the absolute flag after that change.

9. **NOTE.** In F23, the same Order is dated two ways: "the s.141 Order in force 18 Jan 1989" and "the s.141 Order 1989". It is the Criminal Justice Act 1988 (Offensive Weapons) Order 1988, in force 18 Jan 1989. **Fix:** use that title.

10. **NOTE.** The header of SPECIAL-CASES.md says "IDs F01 to F18 are kept from the earlier slices". They were renumbered after check 1: check 1's F14 (WI-P15) is now F12, and check 1's F17 (LH-01) is now F15. **Fix:** say the IDs are kept from slice 2.

11. **NOTE.** F08 and F12 say "(check point 9)", and F25 says "the BF11 fact". Both are unexplained internal references in a document for a non-programmer. **Fix:** remove the check references and say what BF11 is.

12. **NOTE.** "No stakes" appears in F19, RT2-12, 7.16 and elsewhere. It speaks of betting, even if only to deny it. **Fix:** say "his pastime ruling Q13 of 24 Nov 2026 (content rule)" without the word.

Earlier points:
- Check 2:
  - MUST 1 (split of the second list) is fixed, except point 1 above.
  - MUST 2 (depth, and the four flagged rules) is fixed.
  - MUST 3 (F17 kind, and the F03, F08 and F11 recheck) is fixed.
- Check 1: MUSTs 1 to 5 are fixed.

VERDICT: PARTLY. One more short fix round (the G26 to G32 split, LH-12 and LH-14, and the G16 quote) is needed before the build takes the sweep in.

(Reviewed by claude-opus-5-5 through the Claude API.)
