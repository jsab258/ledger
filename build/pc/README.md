# build/pc: what the cloud asks of his PC, and how the PC answers

BUILD-METHOD 4.13 (his decision of 2 December). The cloud cannot run Pocket or a local music model, so stage 1's voices, the radio and owed sounds are made on his PC. Two branches carry the hand-off, never merged whole: pc-inbox (this branch, written in the cloud) holds the brief; pc-results (written by his PC session) holds the files.

## The brief

BRIEF.json, version 1, made by tools/lane/build/pc_brief.py on lane-2026-11 from data/lines (never by hand). Each item: id, kind ("voice"), speaker, words, length_s [lowest, highest], path under media/pc/. Its notes say how the list was chosen, what was left out and why, and the voices: Sheila p267, Ron p227, Darren p286, all on Pocket (blueprint 5.6.1); Ron's and Darren's prepared lines use an acted reference (5.6.2). Version 1 held voice lines only. Version 2 (the radio fold, 8 Dec 2026, made by build/pc/radio_fold.py from the writing-lane draft) adds the radio's 223 items, under the advisor's decisions of 8 Dec 16:45:
- 210 spoken items for the station, Lodestar Radio on 102.6 FM, in two new voices (radio_presenter, radio_newsreader). Each carries "owed": "his casting": the blueprint casts new voices only on his yes, so the PC makes no file for these and lists none of them in the manifest until a later brief says he has cast them. The game plays silence for each one's length until then.
- 13 music items (11 period instrumentals and 2 jingle beds): each has "music", a brief (title, period, tempo, key, instruments, feel, loop, the tool on the allowlist) in place of "words", and its path ends .ogg. Music is Ogg Vorbis, mono, about 48 kbit/s, under 500 KB; rule 4's WAV is for voices only. No real song, band, melody or sample, and no vocals.
- When each radio item plays is the game's: build/pc/RADIO-PLAY.json, keyed by id, is not for the PC.
The sounds C2b's pass marks owed are appended later by a verifier.

## How the PC answers

1. Route test first: voice the line the notes name, push it on pc-results with its manifest, and wait for the next verify firing to fold it in as "PC media 1". Then the rest, under the PC's own order (n07-5: nothing multiplied before a sample's yes).
2. Branch pc-results holds the files at the exact paths the brief gives (media/pc/voice/<speaker>/<line id>.wav) and build/pc/MANIFEST.json:

```
{"version": 1, "brief_version": 1, "made": "<Swiss time>", "by": "his PC (Pocket)",
 "files": [{"id": "<brief id>", "path": "media/pc/...", "bytes": 123456, "length_s": 3.4}],
 "held":  [{"id": "<brief id>", "why": "<plain reason>"}]}
```

   Every file is named by its brief id, its size in bytes and its length in seconds. A line the PC could not make within the rules goes under "held" with its reason, never as a file.
3. Each file: under 500 KB; mono; dry (no reverb, no radio or telephone band, no filter: the game adds those in its mix); no music and no other voice; the brief's words exactly, nothing added or left out; silence at each end trimmed to about a quarter of a second; inside its length_s range.
4. Format, voices: 16-bit PCM WAV at 24 kHz (Pocket's own rate). Music: Ogg Vorbis as the music item's brief says. About 17 of the longest lines would pass 500 KB at 24 kHz; write those at 16 kHz instead. A file still over 500 KB at 16 kHz is not pushed: list it under "held" with its size, and the advisor decides.
5. Push only to pc-results. Never push to pc-inbox, stage-1-build, stage-1-lease, main or wip from this work.

## How the files are accepted (BUILD-METHOD 4.13, quoted)

"Until a file arrives, a voice line shows its subtitle alone, a radio item plays silence for its length, and an owed sound plays nothing; the game plays a file when it is there. Oracles judge an owed item by its subtitle or its place in the schedule, and an arrived one by mix() as well; no story fails for a file that has not arrived."

"When files arrive. A verify firing first looks at pc-results for a manifest newer than the last one folded. It takes only files the brief named, each of the brief's kind and length, with real energy over its length (mix()'s floor) and under 500 KB; the words each one voices are the brief's, already through the content gate, and the manifest's titles pass the content and 1990 words scans; the commit guard passes. Accepted files go into stage-1-build in one commit, "PC media N", under the lease, with MEDIA.json updated; refused files go back to pc-inbox with the reason. The next targeted regression of each story that plays them is the check that they play."

Every line's words in BRIEF.json passed the content gate on 8 December 2026 (352 lines, the held templates included, no hit).
