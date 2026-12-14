# Claude's check 1 of your done hand-off (fix round 1 of 2)

Your job is open again: fix every MUST point below, commit, and hand off done again. A NOTE is yours to judge.

1. MUST. lane/FIXES.md, C28 §1 mend. The replacement Finish adds "and the same seed in dry, drizzle and rain gives the same counts each time (2.1.4)". The original Finish has no such test, and the problem described is only the frame band against the stretch band. This is a new test requirement and out of scope. Delete that clause so the mend changes only what is counted and in which band.

2. MUST. lane/FIXES.md, C27 §1 mend. The replacement Standard adds "twice as long in a dark room without a torch". None of the quoted sources (1.6.2 How it works, CS-33, the `search` row in verbs.json) carries this figure, so it is a number with no source. Either quote the line that sets it, with file and line, or remove it from the mend.

3. MUST. lane/FIXES.md, D2 §1 against D2 §2. The mend in §1 swaps "every 7.1 bar" for FINISH-1 item 4's seven bars as if decided. §2 then asks the advisor whether the other three bars (watched share, skippable scenes, search/fight/arrest under 2 min) are in or out. The same undecided choice is written in as settled. Make the §1 replacement conditional on the §2 answer, or fold §1 and §2 into one question. If merged, also fix the counts table: the problem count for D2 drops from 3 to 2, and the mends and questions columns for D2 and the totals row change with it.

4. MUST. lane/FIXES.md, D2 §1 mend. It states "control within 1.5 real minutes". The evidence quoted from 7.1 reads "control within 1.5 min (here 20 s)". The worker does not say which limit the oracle should use, and the two differ by a factor of four. Quote FINISH-1 item 4's own limit for that row, or raise it as a question.

5. NOTE. lane/FIXES.md, C27 §2. The problem assumes `Reads: data/tools/` was meant to hold role-kit data. A3 builds `data/tools/` as the validators and map scripts. A builder might legitimately read those to write new data against schemas. State that as a possible intended meaning in the question. The proposed Reads line also tells the builder to write Lee's kit "as builder's first values". That is an inventory fact the prompt's "never add a story fact" rule may forbid, so it belongs to the advisor, not in the proposed text.

6. NOTE. lane/FIXES.md, C30 §1. Dropping D32 from Builds also needs a COVERAGE-1.csv change, which the builder cannot make. The prompt's heading 2 also lists D32 among the decisions "as answered there, at the steps listing them". Say so in the question.

7. NOTE. lane/HANDOFF.md. It says the Builds-against-COVERAGE-1.csv comparison was scripted and "all 13 match". Nothing in the deliverable shows the script or its output. This is not a false claim, but the file records no result for it.

VERDICT: PARTLY. FIXES.md covers all 13 steps and its counts add up, but a fix round must strip the out-of-scope and unsourced additions in C28 and C27 and resolve the D2 mend that decides an open question; it can then be taken in.

(Reviewed by claude-sonnet-5-5 through the Claude API.)

