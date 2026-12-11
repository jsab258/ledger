# FINDINGS (draft): the opening played the wrong way

Build 24b1aa03c480, seeds 1990 and 20261207, stepped clock, viewport 1280 by 720 unless said. Every fault names
the exact steps, what happened, what should happen, how often, the evidence and how bad it is. Nothing in the
game's code was changed.

## F1. The title's foot blurb is cut off at the default window (1280 by 720)

- What I did: launched the game (seed 1990), stayed at the title, took a JPEG of the whole page.
- What happened: the blurb at the foot of the title starts "A design testbed for one week on Quay Street. What
  people know about you is ..." and the next line is cut by the bottom of the window mid-sentence. There is no
  scroll box on the title. The whole blurb cannot be read.
- What should happen: the title screen fits its window: the menu, the blurb and the "READ THE MENUS ALOUD?" box
  are all fully inside it and unclipped. Source of the expectation: harness/keyframe-rubric.json's screen
  "interface legible and unclipped" (4.5, 4.12), and the A6 title screen with Continue, New game, Load game and
  the rest (build/PROGRESS.md, A6).
- How often: 3 of 3 launches at 1280 by 720 (the smoke run, runA, runD).
- Evidence: state: viewport 1280 by 720, no scrolling element (document scroll height 720). Picture:
  lane/frames/01-title.jpg (the blurb is cut under "What people know about you is"). The same cut appears in
  lane/frames/01-d-title-menu.jpg. No console error.
- How bad: minor. It blocks nothing; it loses the game's own description to a player at the default size.

## F2. In the talk, the "Say something in your own words" button clips its label

- What I did: walked to Sheila with the frozen driver (seed 1990), pressed E at her, and read the panel; then
  pressed E again in a fresh talk to be sure the panel is the first one (lane/notes-runC.json C1).
- What happened: the button at the foot of the SHEILA DUNN panel reads "Say something in your ow" and stops at
  the button's right edge, mid-word, with no ellipsis and no second line. The full label is "Say something in
  your own words" (the same panel's note calls it "your own words").
- What should happen: every label on the panel is fully drawn, either by fitting its button or by wrapping to a
  second line. Source: the keyframe rubric's "interface legible and unclipped"; A5-O2's panel with the greeting,
  Leave and the suggested lines all readable (build/PROGRESS.md, A5).
- How often: 1 of 1 talk at 1280 by 720 (seed 1990).
- Evidence: state: talk open, control picksLine true, panel title SHEILA DUNN. Picture:
  lane/frames/02-c-talk-open.jpg (the clipped button is the white box at the foot, "Say something in your ow").
  No console error.
- How bad: ugly. It does not block the talk; the button still says SAY beside it and the note says "your own
  words".

## F3. At 640 by 360 the title menu runs off both edges of the window, and the mouse cannot start a game

- What I did: launched the game at 640 by 360 (seed 1990), read the boxes of every title button, clicked the centre
  of NEW GAME with the mouse, then pressed Down nine times and read the focused box each time.
- What happened: NEW GAME's box runs from y -44 to 7, so half of it is above the window; QUIT (370 to 421) and
  READ THE MENUS ALOUD? (429 to 480) are below the 360-high window. There is no scroll box. The click at New
  Game's centre (320, -18.7) did nothing, so a mouse-only player cannot start a game at this size. The keyboard
  still moves focus onto QUIT while its box is off-screen (top 370 against a 360 window).
- What should happen: the title fits the window it is given, or the game holds a minimum window size and says so,
  so every item can be seen and clicked or focused and seen. Source: the keyframe rubric's "interface legible and
  unclipped"; the title screen's items are the only way into the game (A6).
- How often: 1 of 1 run at 640 by 360. At 1280 by 720 the same items fit (the blurb is F1's separate cut).
- Evidence: lane/notes-runJ.json (J1, J2, J4); pictures lane/frames/01-j-title-640.jpg and
  lane/frames/02-j-pause-640.jpg (the second is the same title, because the click did not start a game). The
  game's own window-size setting offers 1280 by 720 and up; 640 by 360 is below them, which is why this is
  minor rather than blocking.
- How bad: minor. It matters only when the window is made smaller than the game's offered sizes, but the brief
  asks for the window resized and this is what happens.

## F4. New game and Continue leave a black screen, with only the autosave notice, until the first movement key

- What I did: (a) pressed Enter for New game, pressed Escape after one step to end the ferry shot (A4's own path
  to control), ticked 60 steps, waited 5 real seconds without touching a key, and took a JPEG; then tapped W once,
  ticked 1 step, waited 0.3 s and took another. (b) Ran the same five times through Continue: in play, Escape,
  Down eight times to SAVE AND QUIT TO THE TITLE, Enter; then Enter on CONTINUE, read `control` at 1, 4, 10, 30
  and 120 steps, waited 2 real seconds, and took a JPEG each cycle.
- What happened: at control the screen is black except the autosave line "The game saves itself after every deed.
  A deed done stays done."; after 5 real seconds of no input it is still black. One tap of W and the landing, the
  rain, Frank and the buildings are all drawn. The same after Continue: the picture is black but for the notice in
  5 of 5 cycles, and the scene appears once a movement key is pressed. `control` reads paused true for the first
  30 steps after Continue and movesFrank true from 120; that half second is probably the load's cover and is not
  the finding. The black screen is not the capture's blank frame: nothing changes between 0 and 5 seconds, and one
  key changes everything.
- What should happen: the first frame after control (and after Continue) shows the scene at the landing, with no
  key needed to make it draw. Source: A4's start ("Frank starts on the map's ferry landing"), A6's Continue from
  the menu's default focus, and the keyframe rubric's "scene readable" on a played opening's first frame.
- How often: 3 of 3 starts photographed at control (B0, F1 at 1,200 steps, L1), and 5 of 5 Continue cycles.
- Evidence: state: movesFrank true, faults empty, 60 steps ticked and 5 s waited. Pictures:
  lane/frames/01-l-control-no-input-5s.jpg (black, notice), lane/frames/02-l-after-one-w.jpg (the same moment
  after one W tap), lane/frames/01-b-street-at-control.jpg (black at control in runB),
  lane/frames/01-k-continue-0.jpg to 05-k-continue-4.jpg (black after Continue). Notes: lane/notes-runL.json,
  lane/notes-runK.json.
- How bad: wrong. It blocks nothing, but every new game and every Continue begins on a black screen until the
  player moves; a player who waits for the picture sees nothing.

## F5. PageDown in Settings scrolls the page away from the focused control, and Home and End do nothing

- What I did: opened Settings from the title, walked the focus down with the arrow keys, then pressed PageDown,
  End and Home, reading the focused box and the Settings scroll box each time.
- What happened: PageDown moved the Settings box from scroll 0 to 1,329 while the focused input stayed focused
  and went above the viewport (top -504, bottom -491). End and Home changed neither the scroll nor the focus.
- What should happen: a page key moves the view and the focus together (or leaves both alone), so the control the
  player is on stays in sight; Home and End either work or are not expected. Source: AX-06's focus ring and
  keys-alone settings (build/PROGRESS.md, A6); the keyframe rubric's legibility.
- How often: 1 of 1 run (lane/notes-runI.json, I4).
- Evidence: lane/notes-runI.json; picture lane/frames/01-i-settings-wheel-down.jpg (the box after the wheel, with
  the focus below the fold).
- How bad: minor. Arrow navigation itself is sound: 40 Downs walked every control and the box scrolled with the
  focus (lane/notes-runF.json F2, lane/notes-runI.json I2, I3).

## Checked and found fine (so they are not on this list)

- Walking off the landing's edges, into the west edge, and into the office wall: stopped, never entered.
- Pause: clock and Frank frozen; W held while paused does nothing; Escape resumes in 2 steps.
- A save inside the talk, restored: the talk is dropped and play returns; matches A1's ruling that a load drops
  a talk (B-025).
- The same save restored twice: the same place and control.
- Six quick E presses at Mickey's door: in, then into the talk (Sheila in range); no stuck state.
- Idle 1,800 and 20,000 steps: no faults; the world unchanged.
- Resize to 640 by 360 and back in play; another page in front for 600 steps: no faults, clock exact.
- Keys and pad mixed at the title; pad alone at the title: accepted, no page error.
