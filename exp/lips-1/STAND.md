# What stands (exp/lips-1)

The docker from exp/human-1 speaks six lines he was never fitted to, in five ways that can be held against each other, three lines made beforehand and three live.

**The six lines** (Ron's voice, a stand-in only): threat, joke, letter (quiet and fast) made beforehand; morning (tired), rather (wary), darren (sharp) live: 80 ms pieces of sound, words one sentence at a time.

**The five ways** (`page/speak.js`)
1. loudness: jaw and lips follow how loud it is, nothing else.
2. sound: a small model of his own voice hears which sound is coming; no words.
3. words: words with their times, a shape a sound, sized as in real men, and what must touch does touch.
4. films: a small net (21,960 numbers, 59 KB) that learned from 27 filmed men how the face goes with the sounds.
5. together, the best so far: 70 % films, 30 % words (nearly all words on round sounds, because the film reader sees the rounding of lips only by half), and what must touch does touch.
Everything besides the mouth (`page/being.js`) is the same for all five: breath, head, brows, eyes, blinks, seven moods.

**Measured, best way, on the teeth and lips as drawn** (31 Dec, 10:36): no M, B, P, F, V missed on any line; at most 28 ms late and 36 ms early; shut within 0.2 s of silence; no trembling; at the joins of live pieces the mouth moves no more than at the same moments of the same lines made beforehand (.39 mm a picture against .40, `ruler/joins.py`); other sound from a given moment on changes nothing before it could have been heard (`ruler/ahead.py`). The other ways miss 14 (loudness), 8 (sound) and 13 (films alone) of these sounds; words alone miss none. The best way costs about .1 ms a picture and 1 to 7 ms a piece of sound; he starts 80 ms after the first piece came.

**Round one** (two fresh helpers, told nothing; films of 31 Dec 00:09). Points of 100, prepared / live:
words 70 / 71, together 69 / 71, sound 45 / 42, films alone 32 / 31, loudness 10 / 13. Best minus loudness: +59 on both kinds. The helpers are models: they study the pictures in order against the sounds, they do not hear him.

**Round two** (two new helpers, told nothing; films of 31 Dec 08:05, after the mends below). Prepared / live: together 74 / 73, words 74 / 72, sound 42 / 40, films alone 40 / 38, loudness 12 / 14. Best minus loudness: judge one +61 / +55, judge two +63 / +63. What they still saw: in a pause inside a sentence the lips seal and stand still; the breath before a line is always the same thin slit and nearly closes before the first vowel; the lips spring from round to open; on "Darren" the mouth closes while the voice is still loud; on d and n the mouth stands wide open over a flat tongue; coming off th the tongue cuts through the lower teeth for a picture; one flat slit for "see", "ask", "any".

**Round three** (two new helpers, told nothing; films of 31 Dec 10:17). Prepared / live: together 76 / 75, words 74 / 73, sound 49 / 44, films alone 32 / 30, loudness 9 / 12. Best minus loudness: judge one +67 / +61, judge two +68 / +65; both put the best way first on all six lines. What they still saw: before a line the mouth opens and then stands almost still; f and v come up too fast, too flat, and hide all the teeth; w and r burst into the vowel; round sounds close together each get their own pucker; the tongue on th is a thin strip.

**Round four** (two new helpers, told nothing; films of 31 Dec 10:58, after the mends below). Prepared / live: together 74 / 74, words 71 / 71, sound 46 / 43, films alone 42 / 41, loudness 14 / 18. Best minus loudness: judge one +64 / +60, judge two +56 / +54; both put the best way first on all six lines. The mends did not raise the points; one judge no longer names the breath and f and v, the other still does. What they still saw: on f and v the whole lower lip comes up as a flat shelf, a man tucks only its middle; the mouth opens for the breath and holds, and in a short pause it shuts for a tenth of a second and opens again; the tongue is a flat band without a tip on th and falls from raised to flat in one or two pictures ("that", "rain"; a man takes four to six); the lips let go of b, p and m two or three pictures into the vowel; "who" and "you" are puckered more than in casual talk; "sister" hardly moves.

**What three fresh critics and the first two judges saw through** (the critics gave 20, 35, 35), each point first measured against the filmed men:
- lips opened 25 to 90 ms after the voice on w, y, r: the listener puts these borders in the middle of the glide. Now the step into the vowel sits where the voice itself rises steepest (`tune()` in `page/speak.js`, `films/tune.py` for the men), and the net was taught again on these times
- no round sounds, then snaps from flat to round: new round shapes; the lips draw in while they are still shut (movement OM), as the men do a tenth of a second before; "who" is round from its h on, an r that begins a word is pursed
- lips that slam and spring open: both lips close (upper 40, lower 60 of 100), over 70 to 105 ms, press a little and let go; what presses is never more than what is left to close
- f and v overdone: the lip touches the teeth and no more, the jaw stays
- no tongue on th, a slab behind the teeth on n and l: movement TO brings its blade between the rows; tip and back come and go over a tenth of a second; its underside is darker, wet things shine
- nose, cheeks and moustache hopped on f, v, m: they go with the upper lip only, as in the men (`settle()` in `build/moves.py`); the lower teeth ride down with the lip instead of being bared
- a wince and a jump of the cheeks at every blink, blinks like a clock: lids alone shut the eye; blinks come unevenly, 11 to 23 a minute; the look jumps between the listener's eyes
- snap and freeze: a tenth of a second and more out of a pause, nearly two tenths back to rest; held vowels sink together; no vowel is swallowed; a resting mouth is never quite still
- size of the mouth without regard to the voice: it now follows by about .17 mm a decibel (the men: .12)
- soft lips and dead chin on m, b, p: lips roll in and thin, the chin bunches; they part just before the voice
- tongue a flat bright wall: darker, arched, behind the lower teeth, half up between two tongue sounds
- cracks on the lower lip when it narrows, thin seams across the lower teeth: gone
- a breath held like a slit: it comes quickly, sinks slowly and runs into the first word; the chest fills before the first word and sinks as he talks, the shoulders rise 4 mm
- moustache fizzed when he moved: each hair covers some of the four grains of a picture point

**His head since exp/human-1**: tongue with a tip that reaches the ridge behind the teeth and a back that reaches the palate; F and V made for the teeth he really has; chin muscle, wings of the nose; dark corners of the mouth; moustache on small springs; cheeks go with the sound; lids that reopen more slowly than they shut.

**What the films taught** (45 minutes of film, 18 of them talk, 36 men; only numbers are kept): the net; how far, how fast and how often a head goes while talking; breath through parted lips before 87 of 100 sentences; how brows move and how often men blink.

**Mended after round two**, again first measured against the filmed men (`films/inner.py`):
- pause inside a sentence: the men's mouths stay open (4.7 mm at the least, 7.8 mm a fifth of a second before the next sound); after two tenths of silence his lips part again and he draws breath, live too
- breath: shaped by the sound that follows it, never twice the same, and it runs straight into a first vowel instead of closing before it
- round to open: w and r let go over a tenth of a second (the men: 64 and 84 ms for the middle part); before "who" the lips draw in over a tenth, not within a picture
- an r inside a word only dips ("Darren", 13.9 to 4.3 to 4.9 mm; the men 3.7)
- d, n, t, l, s, k between vowels hold the mouth back (d 5.7, n 5.8, t 7.0, s 2.1 mm in the men), and the lips leave and reach such a hold at the men's pace, about 2.4 mm a picture at the steepest (the men 1.8 to 2.2, nine in ten under 3.5; `films/steep.py`); the widest vowels are 11 to 13 mm now, were 16.5
- tongue: flat first, then forward, back the same way, never through shut teeth; its tip follows the back of the lower teeth
- live: a t before a stressed vowel and a strong h are no longer swallowed by the listener ("Who told")

**Mended after round three** (`films/before.py` measures it on the men, `ruler/before.py` on him):
- breath before a line: one arch, lips part over three tenths of a second, widest a fifth before the voice, never still: 17 to 28 mm a second (were 3 to 18; the men 24)
- f and v shut at .8 to 2.4 mm a picture (were up to 3.2; the men 1.9), and beside a vowel 2.3 mm of mouth stay open above the lip, so that some of the upper teeth are seen
- out of w and r into the vowel at most 2.7 mm a picture (was 3.4)
- round vowels close together ("don't know", "will you") keep one round mouth instead of one pucker each

**Against the men, sound by sound** (what each part of the face does on a sound, told by the same reader): his upper lip goes .95 as far as theirs, the corners .99, the lower lip and chin 1.3 times; openings and speeds lie inside the men's range on all six lines.

**The second head** (`head2/`): ICT-FaceKit's head (MIT, nobody in particular). 53 named points and a soft bend carry every movement of the docker over in 2 to 4 seconds; eyelids are the head's own. Round the corners of the mouth the carried movement is evened out along the skin, or they crumple when the lips draw in.

**Google's own film reader** (GNM prediction, Apache 2.0) could not be fetched until the last hour, so the films were read with MediaPipe's 478 points and a fit of my own (`films/fit.py`). Now it runs here without a graphics card (`films/google.py`): .6 s a picture. Its 383 numbers are his to the last digit (GNM 4 and 3 have the same movements, only the names differ). On the drawn docker, whose true mouth is known, over three lines and 263 pictures, it sees .94 to 1.00 of every opening (agreement .98 to .99) and .59 to .62 of a narrowing (agreement .93 to .98). No film of a real man has been read with it yet.

**Commands** (W = work folder, D = built man, L = folder with lines.json and *.raw at 16 kHz, V = folder with the lines as *.wav; run from this folder)
- times of the sounds, whole line: `python speech/listen.py` (usage on top); live: `page/ear.js`
- man: `cd ../human-1/build; HUMAN_WORK=W HUMAN_OUT=D python moves.py; python assemble.py 2048; python hair.py`
- speak: `HUMAN_OUT=D node tools/say.mjs L out [ways] [lines]`
- measure: `HUMAN_WORK=W python ruler/ruler.py out L [ways]`; other head: the same with `HEAD2=H/head2.npz`
- films with sound: `SIZE=1.5 HUMAN_OUT=D python tools/films.py out V work films ways [lines]` (the first way is drawn whole, the others only round the mouth and where they differ; four at once: three pictures a second, all thirty films about 50 minutes; `RESUME=1` goes on after a break)
- read a film with Google's reader: `python films/google.py model.tflite face_landmarker.task film.mp4 out.npz` (where the weights lie: on top of the file); try it on the drawn man: `google.py test`
- learn, in a folder that holds points.npz: `films/fit.py`, `sounds.py`, `tune.py` (times moved to where the voice opens up; the three that follow take its folder), `agree.py`, `learn.py`, `calibrate.py`, `spread.py`, `pack.py`, each with its usage on top; `inner.py` and `steep.py` measure what the men's lips do inside words, in pauses, and how fast they part; `moves.py` takes `W/learned.npz` up as movements L0..L3
- second head: `python head2/ict.py`, `head2/carry.py ICTFILES H`, `head2/bundle.py H/head2.npz H`; then speak and measure as above with `HUMAN_OUT=H`; film with `PAGE=head2/page`
- a box for judges: `LINES=L python judge/side.py films out V box seed ways [lines]`; the key lies outside the box. Besides the films it holds the mouths of all ways in order, one row a film, and the films seen sideways over one another (a slit through the mouth over time, above sound and words). `judge/kit.py` makes one set of sheets a film, for a critic
- the page: `python webpage/build.py films out page_folder seed points.json` (usage on top)

**Next**, if he is to get better still: read the 18 minutes of talk again with Google's reader (some 33,000 pictures, 5 to 6 hours on four processor cores; its narrowing times 1.6), teach the net anew on that; and what round four saw (above). First the tongue (no step from raised to flat in one picture, a round tip on th), then f and v with the middle of the lip only (a new movement in `build/moves.py`), then the lips a little sooner off b, p and m (`part()` in `plan()`). The page (private, "Ron speaks six lines") and REPORT.md stand with the films and points of round four; `judge/points.json` holds the points of all rounds.
