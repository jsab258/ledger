# What stands (exp/lips-1)

The docker from exp/human-1 speaks six lines he was never fitted to, in five ways that can be held against each other, three lines made beforehand and three live.

**The six lines** (Ron's voice, a stand-in only): threat, joke, letter (quiet and fast) made beforehand; morning (tired), rather (wary), darren (sharp) live: 80 ms pieces of sound, words one sentence at a time.

**The five ways** (`page/speak.js`)
1. loudness: jaw and lips follow how loud it is, nothing else.
2. sound: a small model of his own voice hears which sound is coming; no words.
3. words: words with their times, a shape a sound, sized as in real men, and what must touch does touch.
4. films: a small net (21,960 numbers, 59 KB) that learned from 27 filmed men how the face goes with the sounds.
5. together, the best so far: 70 % films, 30 % words (more words on round sounds), and what must touch does touch.
Everything besides the mouth (`page/being.js`) is the same for all five: breath, head, brows, eyes, blinks, seven moods.

**Measured, best way, on the teeth and lips as drawn** (30 Dec, 22:05): no M, B, P, F, V missed on any line; at most 40 ms late and 32 ms early; shut within 0.2 s of silence; no trembling; live pieces join without a jump. The same on the second head, but for one F in the joke 60 ms early and a little trembling in darren. The other ways miss 14 (loudness), 8 (sound) and 10 (films alone) of these sounds; words alone miss none. The best way costs .06 ms a picture and .4 to 7.6 ms a piece of sound on this machine; he starts 80 ms after the first piece came.

**His head since exp/human-1**: tongue with a tip that reaches the ridge behind the teeth and a back that reaches the palate; F and V made for the teeth he really has; chin muscle, wings of the nose; dark corners of the mouth; moustache on small springs; cheeks go with the sound; lids that reopen more slowly than they shut.

**What the films taught** (45 minutes of film, 18 of them talk, 36 men; only numbers are kept): the net; how far, how fast and how often a head goes while talking; breath through parted lips before 87 of 100 sentences; how brows move and how often men blink.

**Against the men, sound by sound** (what each part of the face does on a sound, told by the same reader): his upper lip goes .95 as far as theirs, the corners .99, the lower lip and chin 1.3 times; openings and speeds lie inside the men's range on all six lines.

**The second head** (`head2/`): ICT-FaceKit's head (MIT, nobody in particular). 53 named points and a soft bend carry every movement of the docker over in 4 seconds; eyelids are the head's own.

**Not to be had here**: Google's own film reader (GNM prediction), because its weights lie on a host this machine may not reach. Its head model has the same net of points as his (GNM 3 and 4 share it), so the 383 numbers are found with MediaPipe's 478 points and a fit instead (`films/fit.py`).

**Commands** (W = work folder, D = built man, L = folder with lines.json and *.raw at 16 kHz, V = folder with the lines as *.wav; run from this folder)
- times of the sounds, whole line: `python speech/listen.py` (usage on top); live: `page/ear.js`
- man: `cd ../human-1/build; HUMAN_WORK=W HUMAN_OUT=D python moves.py; python assemble.py 2048; python hair.py`
- speak: `HUMAN_OUT=D node tools/say.mjs L out [ways] [lines]`
- measure: `HUMAN_WORK=W python ruler/ruler.py out L [ways]`; other head: the same with `HEAD2=H/head2.npz`
- films with sound: `SIZE=2 HUMAN_OUT=D python tools/films.py out V work films [ways] [lines] together` (one picture 2.1 s, four at once 0.6 s each)
- learn, in a folder that holds points.npz: `films/fit.py`, `sounds.py`, `agree.py`, `learn.py`, `calibrate.py`, `spread.py`, `pack.py`, each with its usage on top; `moves.py` takes `W/learned.npz` up as movements L0..L3
- second head: `python head2/ict.py`, `head2/carry.py ICTFILES H`, `head2/bundle.py H/head2.npz H`; then speak and measure as above with `HUMAN_OUT=H`; film with `PAGE=head2/page`
- a box for judges: `LINES=L python judge/kit.py films out V box seed [ways] [lines]`; the key lies outside the box. Besides the films it holds the mouth in order and the film seen sideways (`judge/slit.py`: a slit through the mouth over time, above sound and words)
- the page: `python webpage/build.py films out page_folder seed points.json` (usage on top)

**Next**: a fresh critic on films at 60 pictures a second; once more over everything; all five ways as films; two rounds of two judges; films of the second head; page and REPORT.md.
