# Where it stands

Started 26 Dec 2026, 09:50 UTC. Clock at this entry: 11:26.

**The three ways, on the same half face.** (1) Skin grown by code along the folding directions of the model's own expressions, lit live. (2) A free scan of a real head (Lee Perry-Smith) wrapped on: looked young, painted and coarse, and it would have been somebody's likeness; it was plain after a quarter of an hour. (3) Light computed offline (Cycles) and baked: truer shadows, but dead as soon as he turns; it is kept as the measure for the live light. **Chosen: way 1**, with the live light corrected until it matched way 3.

**Stands:** head, skin, eyes, teeth, tongue; hair strand by strand (about 98,000 strands: side hair, moustache, brows, lashes, stubble, down); knitted jumper with ribbed collar and loose wool; our own British quayside in three lights; 25 movements solved in the face model's space.

**Next:** eyes more alive, skin less marbled, moustache darker beneath; speech and life; the page; first critic.

**Commands**

    ./build.sh 4096                      # everything, from nothing, into dist/
    HUMAN_OUT=dist node tools/shot.mjs jobs.json   # pictures without a graphics card
