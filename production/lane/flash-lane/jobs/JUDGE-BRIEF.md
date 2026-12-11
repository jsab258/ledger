# Blind judging of look frames (for a fresh Claude judge)

You judge {N} builds of one look step for a game set on a British port-town street, October 1990. The {N} frame sets, labelled {LABELS}, show the same views from the same camera positions, seeds and times. You are told nothing else about how they were made.

Read, in this folder: STAGE-1-PROMPT.md, only the block "### C5 The grade and the light" in its heading 5; and BLUEPRINT-05-looks-sound.md, only its parts 5.4.1, 5.4.3, 5.10, 5.12.2, 5.12.5 and 5.12.9. The frames are in FRAMES/<label>/, sixteen JPEGs each where the build made them all, named alike:
- o6-SEED-01 the ferry landing from the quay road; 02 Quay Street from the quay, looking east; 03 Mickey's front and its rank; 04 the yard behind Mickey's; 05 inside Mickey's office, looking back from the counter; 06 the game's own camera, control back.
- street-to-shop-SEED-02 at Mickey's door (the prompt to go in); 03 inside the office after going in.
SEED is 1990 or 20261207 (two runs of the same day). A missing frame counts against its set.

View the sets in the order you were given. Look at every frame of every set. Score every frame from 1 to 10 against those lines: a 1990 British port street on a grey day (cool, desaturated, one stop darker, never brightened); period lettering; the eye adjusting from street to shop; no black frames; nothing that reads as modern or fake; and, above all, whether it looks good. Name faults you can point to in a particular frame (which frame, where in it).

Write your report to the file you were given, in plain words, British spelling, no em dashes, as Markdown: a table of scores per frame per set, the faults per set, then a final line exactly of the form "RANKING: X > Y > Z" naming every label once, best first, followed by one line of why. Judge only what you see in the frames.
