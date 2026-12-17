1. **MUST.** HANDOFF.md, "Split every lumped second-list line into one rule or a small group of two to five rules", and TASKS.md item 3, "every blueprint entry now sits in a line of one rule or a small group": the diff does not bear this out. Several lines in lane/SPECIAL-CASES.md are still large lumps:
   - the BLUEPRINT-07 line "OUT-01 ... OUT-13" (13 entries);
   - the "7.13 ... CLK-07" line (9);
   - the "6.4 Menus ... 6.11.1 to 6.11.6" line (about 15);
   - both BLUEPRINT-08 lines (about 10 and 15);
   - the BLUEPRINT-09 line (9.1 to 9.14, about 25);
   - the BLUEPRINT-10 line (13);
   - the last BLUEPRINT-05 line (5.8.1 to GV-06, about 25);
   - the single line for G01 to G32.

   Fix: split each into lines of at most five rules, each with its own reason, and correct both claims to match.

2. **MUST.** lane/SPECIAL-CASES.md, depth of sweep (EARLIER-CHECK-1 point 3): **not fixed.** There are still 18 findings against the brief's "dozens", and the second list itself passes, without weighing them, rules that read as named exceptions:
   - 1.1.3 "nothing inside Mickey's holds him" (one place's own rule, called a map fact);
   - RT2-13 "never a constable or debtor" (two classes carved out of robbery);
   - 2.2.6 the forbidden label held by exactly two named places, while every other private place warns first;
   - 3.4.2 Kevin and Terry excepted from the wrinkle rule.

   Fix: weigh each of these against the brief's definition. Either add it as a finding in both files, or give a reason in its line that shows it is a value inside a general rule rather than its own behaviour.

3. **MUST.** lane/SPECIAL-CASES.md, the G16 quotes in F07 and F18 do not match each other.
   - F07 quotes G16's wound rule as "anyone who treats a wound... weighs a report by 2.5.2's report term with his law dial, his regard for the patient and the wound's seriousness".
   - F18 quotes the same line as "Anyone who treats a wound... reports it by law dial and regard".

   At least one is not verbatim. F18 also uses a wound-treater rule to argue about a customs officer's reporting. Fix: quote G16 word for word from BLUEPRINT-12 in both places. In F18, cite the general report rule (2.5.2's report term, or G16's duty-of-silence line) instead of the wound line.

4. **NOTE.** lane/SPECIAL-CASES.md, F18 and the read list. Both say BLUEPRINT-CHANGELOG's 30 Nov line already struck the officer trade's never-reports flag for low law, yet F18 quotes 4.2.3's system pass as still saying "who never reports, by trade". Confirm the 4.2.3 text as it stands now. If the strike already reached the blueprint, move 4.2.3 to the second list.

5. **NOTE.** lane/special-cases.csv, row LH-03: the kind is "missing general law", but F17 names G15's to-ask and case table (2.6.10's system pass) as the existing home. By the brief's definition the kind should be "redundant" or "conflicts". Set it to match the finding.

6. **NOTE.** lane/SPECIAL-CASES.md, second list, entry IDs:
   - "7.18" is given to two different titles ("The experience measures" and "The fail-forward rules").
   - "3.1.6-type Sheila trust" is not an entry ID.
   - "6.11.1 to 6.11.6 named above in the same line" and "RT2-22 already above" are padding lines.

   Fix: give each line its true entry number and delete the two padding lines.

7. EARLIER-CHECK-1 MUST points:
   - Point 1 (BLUEPRINT-11 and the index): fixed.
   - Point 2 (LH-01 kind): fixed.
   - Point 3 (depth and lumping): not fixed, see findings 1 and 2.
   - Point 4 (WI-P15 judged both ways): fixed.
   - Point 5 ("Where" quotes): fixed.

VERDICT: PARTLY. The build should not take the sweep in until a fix round splits the remaining lumped lines, weighs the named exceptions still passed without reason, corrects the G16 quotes and corrects the hand-off's claim.

(Reviewed by claude-opus-5-5 through the Claude API.)
