PASS WITH FIXES

## Must-fix

1. The colour-blind check (AX-11) now reaches only the cab and the light cue. STAGE-1-PROMPT.md line 217 (C5's Finish) now says "AX-11's pass covers the cues built by now". Before the move C5 ran after C1 to C4, so its 40 cue frames could also take in:
   - the high-contrast edge drawn round everyone in Frank's sight, with the crowd present from C1 and C1b;
   - the act menu, built at C3;
   - the Ledger's pages, built at C4.

   AX-11's standard in BLUEPRINT-08-technical.md line 170 says "Every cue passes". The job rehomed only the cab (B2, line 249) and the light cue (B6, line 281), so these three now have no home. Fix: add a Finish line at C4 (line 377): "From C5 (LOOK-FIRST-1): AX-11's pass over the cues C1 to C4 add (the high-contrast edge on the crowd, the act menu, the Ledger's pages), a fresh reviewer naming each." Add the same to BUILD-METHOD.md's C4 row and to the AX-11 note in COVERAGE-1.csv line 637.

2. The shop-entry test now points at one room that is not a shop. Line 217 changes "street to shop settles within 4.5 s" to "street to shop (Mickey's front office) settles within 4.5 s". The old C5 ran after C1, which builds 4.3.3, Shops and workplaces, so real shop interiors were in reach. That matches 5.12.2, which describes walking "from the street into a dim shop".
   - The re-run line at C1b (line 337) only repeats C5's tests "on the views with the crowd drawn". Read literally, that re-runs the adaptation test on Mickey's office again, never on a shop.
   - "No black frame in any S01 place" also loses the shop interiors C1 adds.

   Fix: at C1b, add "street to shop within 4.5 s into a shop C1 builds, and no black frame in any S01 place, the interiors C1 adds included". Keep Mickey's office at C5 as the first case.

3. The labs' own materials and props lose the look checks. Before the move, the C5 to C7 checks ran after B1 to B9, so they covered the lab spaces too:
   - C6's material audit ("every lit outdoor material has a wet row");
   - 5.12.5's script that lists any building piece or prop without vertex grime or a macro row;
   - C5's "no black frame".

   That covered the driving yard's wet and dry surfaces, the stealth yard's wet cobbles and metal deck, the fight ring, and the gun range's cover props (B8b gives "every prop in the props list" a cover kind). The new lines at C1b (line 337) cover only "what the cab (B2), C1 and C1b add". The lab steps B1, B3 to B8c and B9 carry nothing, even though B3's grip and B6's shares (CS-12's "dark doorway on wet cobbles", "metal deck") depend on these looks. Fix, either way:
   - add to B9 (line 321): "C5's grime and macro-row script, C6's wet-row audit and C5's no black frame hold over every lab's materials and props (LOOK-FIRST-1)"; or, better,
   - name those three scripted audits as invariants from C7 in heading 4, item 5 (line 131). That would also cover C7b onward.

## Lesser points

1. Part (a), dependencies: every Reads part exists by then or is plainly marked as read for its standard only.
   - C5 reads 5.3.2 and 2.1.4 marked that way.
   - C6 reads 5.12.2 and 5.12.5, both built at C5.
   - C7 reads 5.12.2 (C5) and 8.11.1 (A1).
   - light-weather.json and tune.json are built at A3.
   - Mickey's office and yard (4.3.1) and the ferry landing and quay (4.2.1) are built at A4a.
   - Lamp places come from 4.1.1, also A4a.
   - Frank exists from A4, for the 5 m disc and the shadows.

   Nothing else built from B1 to D3 is still needed without a home, apart from the three points above.

2. The moved checks' new homes are the right steps, and their wording is the same test:
   - B2 builds the cab.
   - B6 builds the light cue (1.4.2).
   - C1b comes after B2, C1 and C1b itself.
   - C16 builds S05's yard and lanes. Its line repeats the 5 m disc floor.

   The extra "with the wet mirror on" at C7 and the new S05 line at C16 are tighter than before, not looser.

3. Part (d), shares and counts: all true.
   - A 10.6 + 5.1 = 15.7; C 64.9 − 5.1 = 59.8; with B 19.5 and D 5.0 the sum is 100.0.
   - "60 steps (42 first, 18 volume)" still holds.
   - The gates are unchanged (line 149; BUILD-METHOD 4.1).
   - The blocks and the table rows are physically reordered.
   - "About the first 16%" fits 15.7.

4. C1b's re-run (line 337) labels the frame check with TP-06.3, whose subject is draw calls. It names only "the frame rows on High". 5.12.7 and 8.11.1 set draw calls at most 1,000 and triangles at 1.5 million in the busiest view. Say so at C1b, so the oracle writer does not drop them.

5. Before the move the cab was in reach of C6's and C5's parts, but C1b names only "C6's wet rows" and "C5's grime". These are not named:
   - rain on car roofs and bonnets (5.12.4);
   - the car underside's sheltered box (5.12.1);
   - people's and clothes' wetness drying indoors at 0.1 a game minute (5.12.1);
   - the cab's paint layer (5.12.5).

   Worth one clause at C1b.

6. The 20 November fault (CHECKERS-PROVEN.md line 62) is now pinned at C7 as Mickey's yard and the quay at the ferry landing. That is a fair reading, but Old Basin and the fish dock (C7b) never get a night-readability line. This was true before the move as well; one clause at C7b (line 385) would close it.

7. The constable, an AX-11 key object, is built at C13 and has never had an AX-11 home. This is not caused by the move, but it is worth adding at C13 alongside must-fix 1.

8. Heading 4, item 4 ("the story or lab just before") is now unclear in two places: B1 comes after C7, which has no story, and C1 comes after B9. Say that the targeted regression at B1 uses A6's S01 core, and the one at C5 to C7 uses A6.

9. COVERAGE-1.csv has no check rows for the new checks at B2, B6, C1b and C16. They live only in the notes column, so a gate checker that counts rows by step will miss them. Consider adding check_ids, for example B2:lab-driving:AX-11.

10. "LOOK-FIRST-1" is cited about ten times. It names a file in the advisor's folder (advisor/jobs/LOOK-FIRST-1.md) that the builder may never read. As a label it is harmless, but heading 2 or 3 could say once what it is: his pick of 7 December.

11. The three finish pictures at D3 (FINISH-1.md section 4) still keep the full views with everything built, so the crowd-and-cab regression also has a final home there. That is good and needs no change.
