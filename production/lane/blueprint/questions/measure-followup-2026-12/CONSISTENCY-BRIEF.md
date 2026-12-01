# Brief for the whole-blueprint consistency read (design queue item 10b, step 2, 1 Dec 2026)

You are one of four fresh readers. Since 30 Nov 20:00 the LEDGER blueprint has had over a thousand lines of edits from many sessions (items 4b, 6 to 10 and today's item 10b: 171 edits in one morning). Your job: find contradictions between chapters (and against canon, RULINGS and the data files) that these edits may have left, and settle each at its source. You do not judge whether the design is good; only whether it says two different things.

Read in full first and follow: production/lane/blueprint/questions/measure-followup-2026-12/MEND-BRIEF.md, sections "Authority", "Laws of the mend" and the edit format in "Output" (your output is different, below). Read canon.md and RULINGS.md on wip in full before anything else (git -C /home/claude/ledger show origin/wip:canon.md; ... :RULINGS.md).

Clone /home/claude/ledger, branch lane-2026-11. Do not commit, push, pull or switch branches. Do not edit files: write edits into your output file; the main session applies them in order.

## Method
1. Start from the day's changes: git -C /home/claude/ledger diff 5dc34a7a HEAD -- production/lane/blueprint/BLUEPRINT*.md production/lane/blueprint/foundation production/lane/blueprint/data production/lane/story/paper. For every added or changed line in your owned files, find every other place that speaks of the same thing (grep the key nouns across all chapters, FOUNDATION, BLUEPRINT-12, the data files, the story lane's SPINE-CARDS, SIDE-CARDS, CAST, CAST-CHANGES, scenes/HEADERS.md and the frame) and check they agree: numbers, timings, who can do what, what is in or out, which rule wins, one home per fact.
2. Then read your owned chapters through, side by side with the chapters they lean on, for older contradictions the edits exposed (a pointer to a part that no longer says it; two homes for one fact giving different values; a stale "pending" line now decided; a line contradicting canon or a ruling).
3. For each contradiction: which source wins (canon, RULINGS, his decisions, the story lane on its own cards and scenes, the newer adopted line, rules above data), and the smallest edit that makes the losing text agree (or strikes a duplicate and leaves a pointer). Edit only your owned files; a fix needed in another reader's file goes under Hand-overs with the exact OLD and NEW you propose. Never change canon or RULINGS; a contradiction only he can settle goes under For the advisor with a recommendation. The story lane outranks the blueprint on its own cards; where a lane line contradicts canon or RULINGS, propose the lane edit under Hand-overs.
4. Do not open, list or read anything under production/lane/blueprint/questions/ except this brief, MEND-BRIEF.md and the menders' work files (work/A to work/H) if you need to see why a line was written.

## Output: production/lane/blueprint/questions/measure-followup-2026-12/work/K<n>/CONSISTENCY-K<n>.md
1. Summary: places checked, contradictions found, settled, handed over, for the advisor.
2. One row per contradiction: id (K<n>-01 ...), the two (or more) places with a short quote of each, which wins and why, the edit id or hand-over.
3. Edits in the exact format of MEND-BRIEF.md (OLD occurring exactly once in the file as it stands now).
4. Hand-overs (OLD and NEW proposed, for files you do not own), For the advisor.
5. Changelog lines ("- 2026-12-01 measure follow-up (item 10b, consistency read K<n>): ...").
Final message: the file path and at most five lines.
