# What stands (exp/lips-1)

The docker from exp/human-1 speaks lines he was never fitted to, in ways that can be held against each other.

**Stands**
- His head: tongue a body instead of a slab, with a tip that reaches the ridge behind the teeth and a back that reaches the palate; teeth on the lip for F, V; moustache on small springs; cheeks go with the sound; light in the mouth follows the measured gap.
- When each sound falls: `speech/listen.py` for whole lines, `page/ear.js` live (pieces of 80 ms, words one sentence at a time).
- Ways (`page/speak.js`): loudness; sound (his own voice model without words); words with their times; films (small net); together (films for how far and how fast, words for what must touch).
- The rest of him (`page/being.js`): breath before a sentence, head and brows on the word that counts, blinks, seven moods. The same for every way.
- The ruler (`ruler/ruler.py`): moves his real lip and teeth points, measures against the sound.
- Reading films (`films/`): points of a face -> the 383 numbers of his own head model; whether face and voice belong together and how far apart they are (told by the lips on M, B, P); the net. No film, picture or name of a real person is kept here.

**Not to be had here**: Google's own film reader (GNM prediction): its weights lie on a host this machine may not reach. Its head model is the same net of points as his (GNM 3 and 4 share it; the 68 named points of 4 sit right on his face), so the 383 numbers are found with MediaPipe's 478 points and a fit instead.

**Commands** (W = work folder, D = built man, L = folder with lines.json and *.raw at 16 kHz)
- man: `cd exp/human-1/build; HUMAN_WORK=W HUMAN_OUT=D python moves.py; python assemble.py 2048; python hair.py`
- speak: `HUMAN_OUT=D node exp/lips-1/tools/say.mjs L out [ways] [lines]`
- measure: `HUMAN_WORK=W python exp/lips-1/ruler/ruler.py out L`
- film: `HUMAN_OUT=D node exp/lips-1/tools/film.mjs job.json`
- learn: `films/points.py`, `fit.py`, `sounds.py`, `agree.py`, `learn.py`, `pack.py`, each with its usage on top; `moves.py` takes `W/learned.npz` up as movements L0..L7.

**Next**: the net on twenty minutes of talk; films; a fresh critic; once more over everything; two rounds of two judges; a second head; page and report.
