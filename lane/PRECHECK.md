# J08 pre-check: C25 to C34 and D1 to D3

Read for the advisor before the build reaches these steps. No plan or data file was changed. Every problem is one line in lane/PRECHECK.csv, with its quote, place, cost, fix and how sure I am.

## The ten most likely to cost a session

1. C29, the bangers: the Finish needs a Bonfire Night evening, but stage 1 ends Wednesday night of week one and the H route never leaves the story's window. No legal run can reach 2 to 11 November. (sure)
2. C25, a death in the first fight: 1.3.5's quay drowning, CS-14's boots and weapons, and tune.json's 0.02 fall kill chance are all built here, while stage 1 says the body rule ends at hurt or in hospital and a death reached is a fault. No cap and no test. (sure)
3. C33, the ghost's quiet routes: data/jobs has 81 steps with 0 world states, 0 style tags and 0 leads, yet 3.5.8 and the ghost's finish both need them. The builder may not author routes. (sure)
4. C27, what a downed man carries: CS-33 says carried inventories are the people pass, and data/people has no inventory field. N04 names Lee's cash, key, cigarettes, lighter and knife, none of them in data. (sure)
5. C30, the side story's lines: all 32 side-story files carry TO WRITE lines; D03 has 6 and only one ending has a line. The finish plays all four endings. (sure)
6. C29, the happenings' words: 126 opening and per-choice beats are TO WRITE, and the builder may not write story prose. (sure)
7. D2, the clock lint: the finish depends on a lint that does not exist, is not on harness_due, and CLK-01 itself says the start hour is unstated. (sure)
8. C34, SM-01's backing: 2.2.5 (the coat give-away) and 2.3.2 (witness certainty) have no coverage rows and no step; the coat moment turns on 2.2.5. (sure)
9. D3, the chain replay: FINISH-1 section 7 puts it after green, heading 9 and D3's Finish put it before green. As written D3 repeats the finish run. (sure)
10. C25, the saved condition field: 2.14.2 is saved per person but the block has no Records line, against heading 4's save bump rule. The same gap runs through C26 to C34. (sure)

Also costly and nearly as sure: C28's INV-10 own lines (31 of 55 people have none), C31's minding job with no failure row, and C29's missing D17 and D18 data.

## Per step

### C25 The first fight in the town
Needs a design decision. The stage 1 death cap must be stated and tested, and the lost fight's money line must agree with CS-15's paid doctor. Small fixes: a browser method for 4.3.8, and a Records line for the condition field.
The step is otherwise well founded: its 19 coverage rows match its Builds exactly, the tune rows for the fight exist, and its driver and routes are harness-supported.

### C26 The named witness
Small fixes. R07's witness budget has no number in tune.json, and a kept crowd extra has no data home for its face, coat, home and routine. The story rows and the S08 and N03 links are in order.

### C27 Searching a downed man
Needs a design decision: the carried-inventory pass must land before this step, and R11's kept-by-kind table must be data. Without both, the search has nothing to find and nothing to keep.

### C28 The town by hour and weather
Needs a design decision on INV-10's scope. Thirty-one people, principals among them, have no own lines, and the INV ids have no text in INVENTORY.md. The crowd band work itself rests on C1's FIT-G9 and looks ready.

### C29 Happenings
Needs a design decision and content. The banger season cannot be reached in stage 1; D17 and D18 have no job, happening or letter rows; happenings' words are unwritten. The repeat rules and the SND rows in data are sound.

### C30 A side story
Needs a design decision. D32 and D03 are both in the block, but only D03 is named and proved, and D03's lines are TO WRITE. INV-15's 750 lines are not there.

### C31 Minding
Small fixes. mind_julie.json is complete for the job itself but has no failure row, so the finish's "its failure opens something" cannot be tested. Julie is an adult and the place ids are valid.

### C32 Hold-ups, light
Ready after small fixes. The only faults found are two stale status lines (1.6.15 and 2.14.2 say "Coverage row: none yet"). The hold-up and S09 work has its data.

### C33 The quiet routes
Needs a design decision, and it is too big for its size. The quiet-route span needs state, style and lead tags the jobs data does not have, and 0.9 to 1.4 hours cannot hold the span plus lock, force and 3.5.8.

### C34 The counter lift and the coat slot
Needs a design decision on scope. SM-01's backing parts are not covered, and its set-up names 1.6.2 while its row names 1.6.13. N06's span run in the same 1.7 share as C33 makes both steps too large.

### D1 The guards over every story
Small fixes. Most OUT rows claim a test by guards that do not check them, and CS-OUT has no id on its heading. The five guards themselves are defined in FINISH-1 and match STAGES.csv.

### D2 The first-hour bars
Needs a design decision and a harness piece. The clock lint must be scheduled before D2, and the start hour must be stated before the lint can judge any scene time. The bar list itself is fixed in FINISH-1 item 4.

### D3 Replay and hand-off
Needs a design decision. The chain replay's place is contradictory, and the step's 1.2 to 1.8 hours cannot hold the replay, the three pictures, the reverse trace, the report and the page. The picture and report rules are otherwise clear in FINISH-1 sections 4 and 7.

## What this slice did not finish

Every step was checked at its block, its coverage rows, its named parts' status and text, and the data it reads. C25 to C29 and C34 to D3 were read in depth. C30 to C33's parts were read at status and key clauses, not line by line. The next slice should read 3.3, GD-05, 1.6.5, 3.5.4, 1.6.15, WI-P12, 7.2, 1.6.1, G27, G29, 1.6.13 and GV-02 whole, then re-read FINISH-1 sections 2 and 5 against C30 to C34, and check the harness drivers and oracles named for each step.
