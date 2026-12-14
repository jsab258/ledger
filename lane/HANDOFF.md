status: done

What I did: acted on every MUST and NOTE point of Claude's check 2 in lane/FIXES.md. The C13 NOTE was reworded so
it no longer contains the phrase "under either clock"; C14 item 1 now scopes its mend to "where the catch ends in
custody" and states RT2-22's no-arrest catch carries no custody, adjusting Problem and Why; C13 item 1 now says
the 120 s second-constable check is the one that fails at 6 m (122 s) and needs 10 m, while the 240 s
single-constable check passes at either distance; C8 item 1 drops the unsourced night figure; C9 item 2 says "the
earlier rounded figure was 28"; C12 item 1 ends its Finish mend with a full stop and keeps only "src/game/sim/" in
the builder's Reads, with the verifier running A2's O3 in its scratch tree. Counts are unchanged: 17 problems,
4 mends, 13 questions. lane/TASKS.md records the slice 3 steps.

What is next: apply the 13 advisor questions; nothing else is open in this job.

Files that matter: lane/FIXES.md (the deliverable), lane/TASKS.md (slice 1 to 3 checks), this hand-off.

Checks ran in this slice, in this copy: a Python count over lane/FIXES.md section headings gave C7b 3/1/2,
C8 2/0/2, C8b 2/0/2, C9 2/1/1, C10 2/0/2, C11 1/0/1, C12 2/1/1, C13 1/0/1, C14 2/1/1, total 17/4/13, with mends
plus questions equal to problems in every row; grep of lane/FIXES.md returned 0 matches for "under either clock",
"94p", "28 rounded", "S01 to S04", "twenty to ten", "redraft" and for em dashes; grep found the quoted originals
"control back within 2 real minutes." and "the same week twice." in production/lane/build-plan/STAGE-1-PROMPT.md
(lines 463 and 447); reads of data/police.json showed open_points[0] (6 m gap 122 s against 120; 10 m sight
rule) and custody play_real_s_at_most 120 with "under 2 real minutes of play"; grep confirmed the RT2-22 no-arrest
line in BLUEPRINT-01-hands.md line 870, the FIT-G5 beat line in BLUEPRINT-02-town.md line 782, and 4.7's 28-minute
line in BLUEPRINT-04-place.md line 308.
