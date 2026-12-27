# Where it stands

Started 26 Dec 2026, 09:50 UTC; last build of him 27 Dec, 07:58. The account's limit stopped the work twice (13:30 to 16:34 and 02:12 to 07:17); what lies between are the fourteen hours of work.

**Closed on 27 Dec at the owner's word.** No more judges: round sixteen was the last. Speech goes to a session of its own (see "Next"). Whoever builds another person reads `HOW.md` first: order of work with hours, what failed, what was named, every number that is only his, what breaks first with somebody else. The page holds the last build: all thirty files compared at 08:04 and again at 08:49. From 08:30 to 08:42 three quick trials of other people with this code, outside the branch and without judges: `HOW.md`, part 5, and `pictures/12-three-trials.jpg`. The code itself was not touched.

**The three ways, on the same half face.** (1) Skin grown by code along the folding directions of the model's own expressions, lit live. (2) A free scan of a real head (Lee Perry-Smith) wrapped on: looked young, painted and coarse, and it would have been somebody's likeness; it was plain after a quarter of an hour. (3) Light computed offline (Cycles) and baked: truer shadows, but dead as soon as he turns; it is kept as the measure for the live light. **Chosen: way 1**, with the live light corrected until it matched way 3.

**Stands**
- Bones: the chance head brought to the measures of a real broad man (`build/shape.py`), eyes 30 mm long and 8 mm open, set forward in their sockets.
- Age as shape, not as scratches: bags, folds, jowls, temples, neck cords (`build/form.py`).
- Skin, ears, lips, eyes, teeth, tongue; about 94,000 hairs one by one; knitted jumper with folds, ribbed collar and loose wool; our own British quayside in three lights.
- 27 movements; he breathes, looks about, blinks unevenly, says his line with every sound in its place; wrinkles deepen, lashes turn with the lid, brow and cheeks stir with a glance, neck and chest go along when he turns.
- Built anew after round one: shut lids laid over the ball of the eye along one clean line (`build/lids.py`), the inside of the mouth with light that falls off with depth, tongue and upper teeth, moustache trimmed above the lip, no veins like seams at the temples.
- The page: starts by itself, drag, distance, light, speech, milliseconds a picture. About 26 MB in all, 140,000 triangles without the hair.
- First critic heard (12:52): his ten points are worked off.

- Built anew after round three: mouth shapes with pointed corners, the upper teeth higher and the lower ones showing as at 58, the moustache hanging unevenly over the lip, the tongue lying in the jaw; a blink that leaves the brow alone; side hair in locks that thins out at its edge.
- `./build.sh` tried once from nothing in an empty folder (20:40 to 21:04): went through. Tried again at 07:46 (27 Dec) with the pushed code, the free parts and the quayside pictures already there: 29 of 29 files came out exactly as they stood on the page. Since then only two scripts changed (`page/glsl.js`, `page/life.js`), and the build merely copies those.

**Next, speech (its own session).** What it finds here: the sounds with their times and the loudness in `page/life.js:2-3`, how strongly each sound shapes the mouth in `page/life.js:6-7`, the mouth shapes themselves in `build/moves.py:41-64`, the light inside the mouth in `page/glsl.js:97-109`, the teeth in `build/teeth.py`. What the last judges still named: at its widest the tongue is a flat grey slab (it needs a rounded back, a furrow, a wet gleam); the moustache does not open with the lip (hang each hair on the lip, not on the skin above it); the cheeks are hardly drawn in as the jaw drops. No pair of judges ever let the sentence pass, so do not count on small steps.

**Next, still pictures (nobody is on it).** The eyes (too pale, too clean), the too even moustache, the edge of the side hair, the smooth cheek, chin and ear, the fine lines of the forehead when the brow lifts, more folds in the jumper.

**Commands**

    ./build.sh                                     # everything, from nothing, into dist/ (about half an hour, most of it the quayside)
    HUMAN_OUT=dist node tools/shot.mjs jobs.json   # pictures without a graphics card; jobs as in page/test.html
    HUMAN_OUT=dist STEADY=1 node tools/page.mjs out 900 560   # opens the finished page as a visitor would

**Judges, round one (18:10), two fresh helpers, seven unlabelled stills and four strips**

| picture | first | second |
|---|---|---|
| him, low sun | 77 | 71 |
| him, hard light, front | 71 | 65 |
| him, grey light, near | 64 | 61 |
| him, hard light, side | 58 | 56 |
| MetaHuman in Unreal, side / front | 41 / 36 | 37 / 33 |
| our Ron near | 13 | 17 |

Stills passed. Strips did not: open mouth a black hole with a ragged edge and no tongue, a greenish strip when nearly shut; shut lids crumpled, the eye shows in patches when half shut; a pale seam at his temple when he turns. All three were built anew before round two.

**Round two (19:42), two fresh helpers, new pictures, other order**

| picture | first | second |
|---|---|---|
| him, low sun | 72 | 72 |
| him, grey light, near | 66 | 62 |
| him, hard light, front | 60 | 68 |
| him, hard light, side | 49 | 57 |
| MetaHuman in Unreal, front / side | 30 / 26 | 30 / 25 |
| our Ron near | 12 | 12 |

Stills passed. Looking about: "nothing wrong" twice. Not passed: speech (lower teeth like a saw, upper teeth one flat strip, a grey patch in the corner of the mouth, stiff moustache), turn (collar and shoulders dead still), blink (ragged slit as the eye opens again; shut lids puffy, few lashes; "not at film speed").

**Round three (20:41), two fresh helpers, new pictures, other order**

| picture | first | second |
|---|---|---|
| him, hard light, front | 74 | 72 |
| him, grey light, near | 70 | 61 |
| him, low sun | 62 | 66 |
| him, hard light, side | 57 | 56 |
| MetaHuman in Unreal, side / front | 38 / 34 | 30 / 26 |
| our Ron near | 13 | 11 |

Stills passed. Looking about: "nothing wrong" twice; turn: "nothing wrong" once, once "nothing breaks". Not passed: speech (stiff upper lip, one even bar of upper teeth, square corner of the mouth), blink (the ends of the brows jump up as the lids shut). Both built anew after that.

**Round four (21:43), two fresh helpers, new pictures, other order**

| picture | first | second |
|---|---|---|
| him, hard light, front | 62 | 73 |
| him, low sun | 73 | 66 |
| him, grey light, near | 68 | 70 |
| him, hard light, side | 70 | 57 |
| MetaHuman in Unreal, front / side | 32 / 28 | 33 / 27 |
| our Ron near | 15 | 11 |

Stills passed. Blink: "nothing wrong" twice. Looking about and turning: "nothing wrong" once each; the other judge saw nothing break, but a stiff brow when he looks up and a neck without a tendon. Not passed: speech (the wide open mouth a flat dark hollow without teeth or wet tongue). Since then: teeth above and below in the open mouth, a tongue one can see, no hair tied to both lips or growing inside the cheek, livelier glances, a stronger cord in the neck, whites of the eyes less yellow.

**Round five (22:29), two fresh helpers, new pictures, other order, for the first time the street lamp**

| picture | first | second |
|---|---|---|
| him, hard light, front | 71 | 72 |
| him, low sun | 75 | 69 |
| him, street lamp | 67 | 76 |
| him, hard light, side | 60 | 79 |
| MetaHuman in Unreal, front / side | 28 / 33 | 40 / 34 |
| our Ron near | 20 | 13 |

Stills passed with both. Turning: "nothing wrong" once; the other judge missed a cord in the neck. Not passed: speech (the moustache hung over one corner of the mouth only, so the mouth looked crooked), a dark spot on the throat when he looks up, closed lids too smooth. Since then: both halves of the moustache alike and hanging over both corners, a real cord in the neck, shoulders that follow the head further, fine folds on the closed lid, the fold under the chin no longer baked dark, darkness behind lids that are nearly shut.

**Round six (22:58), two fresh helpers, new pictures, other order**

| picture | first | second |
|---|---|---|
| him, hard light, front | 75 | 69 |
| him, low sun | 65 | 76 |
| him, grey light, near | 70 | 61 |
| him, hard light, side | 61 | 56 |
| MetaHuman in Unreal, side / front | 39 / 33 | 27 / 33 |
| our Ron near | 20 | 10 |

Stills passed with both. Looking about: "nothing wrong" once; the other judge missed deeper creases under the raised brows. Not passed: speech (a ragged brown fringe over the open mouth reads as broken teeth), turn (outline of the neck lumpy, eyes nearly white in mid-blink), blink (murky slit, bags do not stir). Since then: the moustache cut straight over the mouth and without the tobacco stain there, it swings with the lip; sunlit lip throws light back into the mouth; the neck cord laid smoothly; eyes do not run into the corner any more; bags and crow's feet move with the blink; creases follow the brow more strongly.

**Round seven (23:17), two fresh helpers, new pictures, other order, street lamp again**

| picture | first | second |
|---|---|---|
| him, low sun | 74 | 71 |
| him, street lamp | 69 | 77 |
| him, hard light, side | 57 | 66 |
| him, hard light, front | 61 | 60 |
| MetaHuman in Unreal, front / side | 35 / 31 | 33 / 39 |
| our Ron near | 17 | 19 |

Stills passed with both. "Nothing wrong" once each for blink, looking about and turning; the other judge named small things there that no ordinary viewer would see. Not passed: speech (the mouth opens wider on one side). Since then: both corners of the mouth pull alike, shoulders and collar follow the head further, the eyes converge less.

**Round eight (23:33), two fresh helpers, the stills of round seven in another order, all strips new**

| picture | first | second |
|---|---|---|
| him, low sun | 76 | 70 |
| him, street lamp | 71 | 76 |
| him, hard light, side | 64 | 63 |
| him, hard light, front | 61 | 58 |
| MetaHuman in Unreal, front / side | 34 / 30 | 36 / 34 |
| our Ron near | 19 | 12 |

Stills passed with both. Looking about: "nothing wrong" twice. Blink: "nothing wrong" once; the other judge saw bags and crow's feet stay still. Turn: nothing breaks, but no tendon rises in the neck; no ordinary viewer would notice. Not passed: speech (at its widest the open mouth is a flat dark-red hole without teeth or tongue).

The page holds this build (updated 23:22).

**Round nine (00:03), two fresh helpers, everything new (tongue low for open sounds, neck muscle, ear, nape, moustache greyer, iris darker)**

| picture | first | second |
|---|---|---|
| him, hard light, front | 72 | 74 |
| him, hard light, side | 68 | 60 |
| him, low sun | 63 | 64 |
| him, grey shade, near | 57 | 70 |
| MetaHuman in Unreal, front / side | 34 / 39 | 33 / 28 |
| our Ron near | 13 | 13 |

Stills passed with both. Looking about "nothing wrong" once; the other judge saw the eyes cross a little and the forehead stay still. Turn: no jump, the neck a little soft. Blink: lashes come out below the lid line. Not passed: speech (dark mouth, tips of the moustache like spikes in the sun, a lit finger of flesh beside the mouth). Since then: the fold beside the mouth flattened, the under-layer of the moustache as light as the upper one, tongue lighter, cheeks take part in speaking, forehead folds deepen with the brow, lashes start at the lid line, the eyes do not cross when he looks aside, sharper neck muscle, soft folds in the jumper.

**Round ten (00:33), two fresh helpers, everything new (tongue seen in shade and sun, sleeves knitted round the arm)**

| picture | first | second |
|---|---|---|
| him, hard light, front | 66 | 70 |
| him, low sun | 60 | 74 |
| him, grey shade, near | 57 | 62 |
| him, hard light, side | 52 | 66 |
| MetaHuman in Unreal, front / side | 38 / 34 | 30 / 34 |
| our Ron near | 13 | 11 |

Stills passed with both. Looking about: "nothing wrong" twice. Turn: the outline of the neck a little chipped below the ear; no ordinary viewer would notice. Blink: shut lids without a fold, lashes below the edge; not at the speed of a blink. Speech: nothing breaks, but moustache and cheeks stay as they are when the mouth opens wide. Since then: fine folds on the shut lid drawn at every distance, lashes on its edge, cheeks hollow and the moustache swings with each sound, the neck muscle broad and flat below the ear so that the outline has no steps, stubble as dots and hairs instead of a painted shadow, a clearer gleam in the eye.

The page holds this build (updated 01:04).

**Round eleven (01:05), two fresh helpers, everything new, street lamp again**

| picture | first | second |
|---|---|---|
| him, low sun | 77 | 73 |
| him, street lamp, near | 71 | 76 |
| him, hard light, front | 60 | 66 |
| him, hard light, side | 51 | 59 |
| MetaHuman in Unreal, front / side | 32 / 26 | 38 / 28 |
| our Ron near | 15 | 15 |

Stills passed with both. Looking about: "nothing wrong" twice. Turn: "nothing wrong" once; the other judge saw a soft roll under the jaw. Blink: lids and lashes close cleanly, but the folds of the forehead vanish while the lids are shut; no ordinary viewer would notice. Speech: the same, and the moustache spreads like rubber, only two upper teeth catch the light, no tongue. Since then: squint and blink leave the forehead alone, the neck muscle comes out only in front, the moustache swings less, tongue higher and lighter, more light on the side teeth, calmer knit, iris less bright in the sun.

**Round twelve (01:31), two fresh helpers, everything new**

| picture | first | second |
|---|---|---|
| him, low sun | 73 | 69 |
| him, street lamp, near | 69 | 65 |
| him, hard light, front | 62 | 62 |
| him, hard light, side | 56 | 57 |
| MetaHuman in Unreal, front / side | 26 / 31 | 31 / 36 |
| our Ron near | 15 | 17 |

Stills passed with both. Looking about: "nothing wrong" twice. Blink: "nothing wrong" once; the other judge saw hard papery folds on the shut lids. Turn: nothing breaks; in one moment the lids are half shut (a blink), the neck stays one smooth column. Speech: the mouth is filled evenly to the back, the lower teeth peep out like crumbs, a black nick at one corner, a bright tuft at the other, the brow holds one worried look. Since then: tongue lower and darker towards the throat, four upper teeth instead of two, the lower row 1 mm higher, no lock of the moustache grows across the others, brow livelier again, folds of the lid softer, cord in the turned neck stronger, less glitter on sharp edges of the skin.

**Round thirteen (01:54), two fresh helpers, other moments and glances, him in the grey shade and against the light**

| picture | first | second |
|---|---|---|
| him, low sun | 65 | 67 |
| him, grey shade, near | 57 | 62 |
| him, hard light, front | 68 | 60 |
| him, side, against the light | 71 | 72 |
| MetaHuman in Unreal, front / side | 30 / 35 | 26 / 32 |
| our Ron near | 14 | 11 |

Stills passed with both. Looking about: "nothing wrong" once; the other judge saw one eye narrow to a slit in a hard side look. Blink: "nothing wrong" once; the other missed the round of the eyeball under the shut lid. Turn: nothing breaks, but both saw collar and shoulders stand still while the head swings. Speech: two even rows of teeth like a denture, the chin hardly drops, no tongue in the wide open mouth. Since then: the chest leans and shifts with the head, the jaw opens further and the lips less, the lower row lower and less even, the tongue lighter again, the shut lid shaded as the ball beneath it, less squint in a side look.

The page holds the build of this round (updated 07:20): opening, distance, light and "Speak" tried.

**Round fourteen (07:21), two fresh helpers, everything new, street lamp again**

| picture | first | second |
|---|---|---|
| him, street lamp, near | 76 | 78 |
| him, hard light, front | 72 | 71 |
| him, low sun | 69 | 65 |
| him, hard light, side | 60 | 60 |
| MetaHuman in Unreal, front / side | 36 / 42 | 33 / 40 |
| our Ron near | 14 | 12 |

Stills passed with both; the best so far. Looking about: "nothing wrong" once; the other judge was not sure whether he squints a little in one moment. Blink: "nothing wrong" once; the other missed a tug of the lower lids (no ordinary viewer would notice). Turn: the far eyebrow juts past the head as a stiff tuft, a pale patch with a hard edge under the jaw (both). Speech: in the round open mouth a flat pink plug without depth (both), the brows keep one worried slant. Since then: light in the mouth falls off quicker and the tongue lies lower in "oh", brow tails lie flat, the beard's shadow ends softly on the neck, more tug of the lower lid, brows rise and sink more in the sentence, creases glint less, calmer knit.

**Round fifteen (07:44), two fresh helpers, everything new, grey shade and against the light**

| picture | first | second |
|---|---|---|
| him, side, against the light | 73 | 80 |
| him, hard light, front | 79 | 66 |
| him, low sun | 76 | 72 |
| him, grey shade, near | 67 | 60 |
| MetaHuman in Unreal, front / side | 35 / 40 | 35 / 28 |
| our Ron near | 16 | 14 |

Stills passed with both; the best round of all. Turn: "nothing wrong" once; the other judge missed a tendon in the neck (no ordinary viewer would notice). Blink: the upper lids slide a little past the lower ones (no ordinary viewer would notice, both). Looking about: in one moment the lids still hang half shut while the eyes already look up (few would notice). Speech: moustache and cheeks barely stir, the upper teeth hang there like pegs, the chin drops too little; an ordinary viewer would notice (both). So conditions one and two are met in every round, the third is not.

**Round sixteen (08:03), two fresh helpers; the same stills and films as in round fifteen in the other order, only the sentence newly built and newly filmed**

Before it: the upper teeth lie in the shadow of lip and moustache (they had been lit like the lower ones and hung there as two white pegs), the side teeth fade more slowly, the jaw drops further in the open sounds.

| picture | first | second |
|---|---|---|
| him, low sun | 74 | 67 |
| him, hard light, front | 71 | 71 |
| him, side, against the light | 66 | 76 |
| him, grey shade, near | 64 | 63 |
| MetaHuman in Unreal, side / front | 39 / 35 | 34 / 38 |
| our Ron near | 14 | 14 |

Stills passed with both. Turn: "nothing wrong" twice, for the first time. Blink: the lashes bunch up on the lower lid; the shut lids look flat (no ordinary viewer would notice, both). Looking about: the lids hang half over the upturned eyes in one moment (no ordinary viewer would notice, both). Speech: nobody names the upper teeth any more; at its widest the tongue is a flat grey slab (first), moustache and cheeks hardly take part (second); an ordinary viewer might sense it. So conditions one and two are met in every round, the third still is not.

**The page, last build, tried in a browser without a graphics card (07:40 to 08:00):** starts by itself, dragging walks round him, the distance goes to half a metre, the button goes through the three lights, "Speak" starts the 5.7 seconds of sound and he moves his lips; it also holds on an upright phone screen. Not tried: a real graphics card, so the milliseconds on the owner's PC are unknown (here a picture takes two to four seconds).
