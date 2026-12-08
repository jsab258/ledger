# ACCT2-NIGHT-2: a second run of the second account's spare allowance on his work Mac, 8 Dec 2026

ACCT2-NIGHT-1 finished in about 35 minutes with allowance to spare. Same machine, same rules: read ACCT2-NIGHT-1.md's "Rules" section (same folder) and keep every one of them (no sudo, nothing installed system-wide, pc2/ branches only, never ask him anything, commit and push at least every hour, no helpers, plain words, British spelling, third person, no em dashes, no italics, the game's facts). Reuse the clone in ~/ledger-acct2; fetch lane-2026-11, stage-1-build, pc-inbox, pc2/radio-writing and pc2/ron-darren-voice first. The advisor's decisions on the first run are in DECISIONS.md (8 Dec 16:45).

## Job D (first): a feeling for each of Ron's and Darren's lines (branch pc2/ron-darren-voice)

RON-DARREN-VOICE-OPTIONS.md (on that branch) says the 287 held lines need a feeling label before they can be rendered with feeling. Write build/pc/FEELINGS-DRAFT.json: first a closed set of at most eight feelings, each with a one-line definition written for a voice director (start from calm, threat, joke and upset, the options file's four); then one entry per line of Ron's 153 and Darren's 134 in pc-inbox's build/pc/BRIEF.json: {"id", "feeling", "why"}, where "why" is filled only when the line's words alone would mislead (say what in the scene, from stage-1-build's data/lines, decides it). Judge from the scene the line plays in, never from the words alone. A readable build/pc/FEELINGS-DRAFT.md beside it, with the count per feeling. Commit to pc2/ron-darren-voice.

## Job E: the radio's national headlines and two small fixes (branch pc2/radio-writing)

The advisor decided (DECISIONS, 8 Dec 16:45, point 3): bulletins may carry a few real 1990 national headlines, factual and dated to the game's own days, under canon's news line (real public figures may be named in news headlines and bulletins only).

1. Find the game's days: the dates stage 1 plays (stage-1-build's data, the clock and calendar files, and the Pilot's dated items the radio draft already uses).
2. For each of those days, two or three national headlines of real events of that date in 1990, in the style of a 1990 British local station's hourly news (one or two sentences each). Every one carries its primary source (a newspaper archive, the BBC's "On this day", Hansard or an official record) with its link and the date read, kept in build/pc/RADIO-NATIONAL-SOURCES.md, not in the spoken words. Facts only: no opinion, nothing a real person did not do, no detail of violence beyond the plain fact; the content rule holds (no drink, gambling or children). If a day's sources cannot be reached, that day gets no national headline and the file says so.
3. Add them to build/pc/RADIO-DRAFT.json and .md through build/pc/radio_draft.py (so its fact check runs), as news items with the same date windows as the local pieces.
4. The music brief "Heavy Bag Boogie": its genre words "pub rock" become "blues-boogie rock". Every music brief names Ogg Vorbis as its file format.
5. Run tools/content-gate.py and tools/canon-gate.py again over the whole draft and fix what they flag. Commit to pc2/radio-writing.

## End

Add a paragraph a job to production/lane/advisor/returns-2026-12/ACCT2-NIGHT-1-RETURN.md on pc2/return (headed "Second run"), and push.
