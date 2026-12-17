1. MUST. HANDOFF.md, "Checks I ran": it says the build id dbcf9c758fbb is "marked in TIMELINE.md as the published artifact build". No such marking appears in lane/TIMELINE.md. Fix: add the marking to the phase 9 or 10 text, labelled as a build id and not a commit, or delete the claim.

2. MUST. HANDOFF.md, "What I did": it says "every claim carries a commit hash, a file:line or a dated register entry". Several claims carry none. Examples: TIMELINE.md Phase 1 (the premise: "an open-city crime and life sim, Meridian, late 1980s and early 1990s"); Phase 2 (canon naming Meridian, the Hook, Quay Street and the 1988-1992 era); Phase 3 (the "163, 349 and 159 commits" burst); Phase 4 ("558 commit subjects" say "cloud"); Phase 8 ("the blueprint became the spec for the stage 1 browser build"). Fix: source each of these, or correct the hand-off to name them as unsourced.

3. NOTE. TIMELINE.md, Phase 3 "Size": "1,739 in September, the rest in October's first week". The 1,739 includes the 94 commits of 1 September, which Phase 2 already counts. September 2-30 is 1,645, and October 1-7 is 345. Fix: write those figures.

4. NOTE. TIMELINE.md, Phases 5 and 6: both count 9 November (Phase 6 lists 47 commits that day). The phase sums reach 7,345 only if Phase 5 excludes 9 November, yet Phase 5 says it runs "to 9 November". Fix: end Phase 5 on 8 November, or state where the boundary day sits.

5. NOTE. WASTE.md, "Biggest first": the order is not by size. Item 3 (Flash tries, US$17.81 and about seven days) sits above item 7 (about 827 commits) and item 4. Fix: reorder by size, or say the order is a judgement.

6. NOTE. WASTE.md, item 6 (seven shop windows and the hill): no commit count, days or money. The brief asks for these. Fix: add the figures from the records, or write "not sized in the records".

7. NOTE. TIMELINE.md, last section: ROADMAP.md is listed as "not present in the tree", but Phase 3 dates its life (22 Sep to 5 Oct) and TASKS.md says its history was read. Fix: say it was read through git history.

8. NOTE. The brief asks for legacy/ to be read and for the dates branches were created and archived. TIMELINE.md's files-read list does not name legacy/, and no branch creation or archive dates appear in any file. Fix: add them, or record that the records do not give them.

9. NOTE. The brief asks for commits per branch. TIMELINE.md's size table gives only main line and all-branch figures. The per-branch figures (origin/main 4,354; wip 6,544; stage-1-build 7,354) appear only in the hand-off. Fix: add them to the table.

10. NOTE. HANDOFF.md names lane/TASKS.md as a file that matters and says the working tree is clean. TASKS.md is not in DIFF.md. Fix: confirm it is committed and the tree is clean, or drop the claim.

11. NOTE. Plain words and length: the brief asks for two or three plain lines per phase. The phase entries in TIMELINE.md run to long paragraphs with terms such as "bake-off", "provider-neutral", "oracles", "thrashing breaker" and "fresh gate". Fix: cut each phase's attempt and outcome to two or three plain sentences, and gloss or replace the jargon.

VERDICT: PARTLY. Two MUST findings need a fix round (a marking the hand-off says exists but does not, and an overstated sourcing claim); the build can take the work in once they are mended.

(Reviewed by claude-haiku-5-5 through the Claude API.)
