# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST. lane/SPECIAL-CASES.md, "Files not swept" and the HANDOFF "What is next": BLUEPRINT-11-conflicts-and-gaps.md was skipped, and BLUEPRINT.md was read only at its opening. The brief says to read every BLUEPRINT-*.md and be exhaustive. A register of conflicts and gaps is where named exceptions are most likely to be logged. The hand-off itself lists it as a useful next pass but also says "nothing for SG1". Fix: read BLUEPRINT-11 and the rest of the index, add any findings to both files, and update the counts and the unread list.

2. MUST. lane/special-cases.csv, row "LH-01 (system pass)": the kind is "missing general law", but F17 itself says CS-27's "the dead man's work" system pass already generalises half of it. By the brief's own definition that makes it "redundant" or "conflicts". Fix: set the kind to "redundant" or "conflicts" and keep the drafted text only for the part CS-27 does not cover.

3. MUST. lane/SPECIAL-CASES.md, depth of the sweep: the sweep gives 20 findings over 535 entries, and BLUEPRINT-03 and 05 to 10 give none. The brief expects "dozens, not a handful". The second list covers hundreds of entries in lumped lines, for example "7.1-7.12, CLK-01 to 07, ... OUT-01 to OUT-13" and "1.3.8, CS-17 ... CS-46". The brief asks for one line per rule with the reason. Lumping hides any named exception inside those ranges, and the hand-off's counts do not show that each entry was actually weighed. Fix: split the lumped lines so each rule or small group is judged on its own. In particular, re-read the entries in BLUEPRINT-01 and 03 that name one person, place or thing, and add the findings missed.

4. MUST. lane/SPECIAL-CASES.md, the same entry listed both as a finding and as "rightly specific". WI-P15 appears as F14 (Ron fetches Frank after a third beating, in BLUEPRINT-01). It also appears in the second list ("1.6.12 torch, 1.6.13 lifts, 1.6.14 damage and marks, WI-P15: general acts", and in the 1.4.8 group). The second list's description (a launderette planting a witness) does not match F14, so either the ID is wrong or the entry was judged both ways. Fix: correct the ID in the second list, or drop one of the two verdicts.

5. MUST. HANDOFF check "No quoted 'where' phrase over 30 words": this is not true as the brief means it. The brief caps the quote at 30 words per finding. The F01 "Where" line strings together four quotes, F16 about 40 words and F17 about 49. Fix: cut each "Where" line to one quote of 30 words or fewer, with other entries named by number only. Correct the hand-off claim.

6. NOTE. F06 and F07 repeat F01. F01 already carries the "hers is the one officer's yes" system pass line and the Ellis price. F06 restates the same follow-up, and F07 is the same Ellis-only effect set. F16 is mostly F01 applied to LH-08. Fold F06 and F07 into F01, or cut each to what is new, so the list is not padded.

7. NOTE. lane/special-cases.csv: several rows say "missing general law" while the finding names an existing home (G08 for F14, G15 and G16 for F11 and F18, G04 and G10 for F12). Recheck whether each is "redundant", "conflicts" or truly missing, as the brief defines them.

8. NOTE. lane/SPECIAL-CASES.md, second list, line "4.4-4.11 ... pubs and the closed school": the word "pubs" brings alcohol into the deliverable. Rename it to the heading's neutral sense ("places of the street") or leave the word out.

9. NOTE. F01's "What must stay" is correct, but F10 (office counter, two sightings) and F14 (Ron) look more like story facts about one place or character than missing general law. Say why they are not in the "rightly specific" list, or move them there.

VERDICT: PARTLY. The two files are well formed and meet the brief's shape, but BLUEPRINT-11 was not read, the sweep is shallow, and there are labelling and claim errors, so the build should not take the sweep in until a fix round mends these.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

