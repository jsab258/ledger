# Queue item 9, the brain test re-run: state

- Started 1 Dec 2026 00:14 (Swiss time). Allowance at start: 35% at 00:08 (newest reading, the whole account's).
- Done:
  - Step 1, the plan: PLAN.md.
  - Step 2, the harness: rerun_harness.py, on the adopted rules; both 24 Nov defects fixed; V2G and V2A added; V5 dropped by his ruling.
  - Step 3, every stage:
    - base;
    - helpers 1 (75bb1d21);
    - encounters;
    - helpers 2 (01f96d5e);
    - apply;
    - helpers 3 (9add0efa);
    - report, into outputs/metrics.json. The report gained two things: fault counts without the M02 and M07 grant mismatch, and judge agreement.
  - The witness order is now sorted, so base is byte-stable across hash seeds. Running all four stages on the committed responses rewrites no committed file.
  - Step 4: ai-brain/RERUN-2026-12.md.
- Fresh review (rerun-2026-12/REVIEW.md, d097e8fe): FAIL, 5 must-fixes and 9 should-fixes. All 5 must-fixes are settled, and the should-fixes are taken or recorded with a reason, in RERUN-2026-12.md's review section. The code changes are in stage_apply (words-outrun against the carried-out outcome) and in stage_report (old-kind counts, multi-action re-asks, V2G open-moment re-asks); apply and report were re-run.
- State: AWAITING RE-CHECK. The same review brief applies; the re-check verifies each settlement against REVIEW.md and re-runs the four stages from a clean clone (only outputs/applied.json and metrics.json changed in this settlement). Do not tick until the re-check passes.

## The fresh review brief (for the night job: one fresh Opus 5.5 session that has not seen the lead's drafts or reasoning)

The reviewer works from a clean shallow clone of jsab258/ledger, branch lane-2026-11.

Files to review:
- production/lane/blueprint/ai-brain/RERUN-2026-12.md (the evidence)
- ai-brain/rerun-2026-12/rerun_harness.py
- ai-brain/rerun-2026-12/PLAN.md
- ai-brain/rerun-2026-12/outputs/metrics.json

Sources to check them against:
- The 24 Nov run: ai-brain/RESULTS.md, REVIEW.md, VARIANTS.md, BRAIN-SWITCH.md.
- The adopted rule parts the plan cites:
  - BLUEPRINT-02 2.4.1 (the 2b.6 lines and the disclosure rule), 2.5.2, 2.6.8, WI-P08, 2.8.2, 2.10.4, 2.11.1, WI-P06, 2.14.1, 2.17, RT-07;
  - BLUEPRINT-01 1.7.2's one ask rule;
  - BLUEPRINT-06 RT-14;
  - BLUEPRINT-12 G01, G03, G26;
  - foundation/FOUNDATION.md B.3;
  - temper/TEMPER-MODEL.md section 3;
  - story/paper/CAST.md (layers).
- Every file in ai-brain/rerun-2026-12/responses/ and ai-brain/HELPER-JOBS.md (the helpers' prompts).
- canon.md and RULINGS.md on wip, read only: git fetch --depth 1 origin wip, then git show FETCH_HEAD:canon.md and git show FETCH_HEAD:RULINGS.md.

The reviewer should:
1. Re-run the report stage from the clean clone. In production/lane/blueprint/ai-brain/rerun-2026-12, run python3 rerun_harness.py base, encounters, apply, report in turn. Check that git status shows no change to any committed file, and that every number in RERUN-2026-12.md's table, shortfalls and text matches outputs/metrics.json or the response files. Recompute by hand at least: judge agreement (18 of 56 overall), the grant-mismatch exclusion, the V2A assembly, the re-ask counts and the reader's two slips.
2. Check that each decision in decide() implements the adopted rule it cites, with the formula as written there. Check that each first value is listed in the first-values table, and that no quick rule from 24 Nov survives unlisted.
3. Check that the comparison is fair, row for row, with the old table. Where the new and old numbers come from different judges, units or methods, the report must say so.
4. Check that the claims in "What moved, and why" and in the recommendation follow from the evidence, including the reading of canon's moat and the claim that V2A leaves the model 2 of 15 moments.
5. Check the blinding and the helper procedure: judges saw only transcripts and cards; one file a helper; no helper answered a prompt twice. Check whether the two-judge disagreement and the F/A leak are reported honestly and whether they undo any conclusion.
6. Check the house rules: plain words, British spelling, no em-dashes, no italics, shortfalls first, nothing that needs him beyond the one line of his to decide, no alcohol or gambling, no children, no GTA VI story spoiler, Mafia never a reference.

The reviewer writes production/lane/blueprint/ai-brain/rerun-2026-12/REVIEW.md with a verdict (PASS or FAIL), must-fixes, should-fixes and the numbers recomputed. It commits and pushes to lane-2026-11 only, and the lead then settles every must-fix in RERUN-2026-12.md's review section.

- Files written: rerun-2026-12/PLAN.md, STATE.md, rerun_harness.py, inputs/, batches/, outputs/, transcripts/; ai-brain/HELPER-JOBS.md; ai-brain/RERUN-2026-12.md.
- Item size: about as estimated in session time, plus three helper stages and one review run by the night job.
