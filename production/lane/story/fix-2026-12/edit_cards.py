# Item 10d, story fix: the story lane's cards, headers, cast, side cards and frame, edited in place.
import os
L = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

def rep(rel, old, new):
    p = os.path.join(L, rel); s = open(p).read()
    if new in s: return
    assert s.count(old) == 1, (rel, old[:80], s.count(old))
    open(p, 'w').write(s.replace(old, new))

def after(rel, anchor, new):
    p = os.path.join(L, rel); s = open(p).read()
    if new.strip()[:60] in s: return
    assert s.count(anchor) == 1, (rel, anchor[:80], s.count(anchor))
    open(p, 'w').write(s.replace(anchor, anchor + new))

SC = 'paper/SPINE-CARDS.md'

TIP = ("The tip (settled 1 Dec 2026 by item 10d, his pick of 1 Dec 13:45, \"Solvable leak\"; replaces the provisional merged rule of CHECK-STORY-ENGINE 3.1): on the Monday of game week 5, at dinner, "
"Ellis's plain car pulls car one in on Dock Road with the Widow's errand in its boot (Kevin Needham's Monday run, where his forty-two miles go, D01). She shuts the boot herself and lets him go "
"for a word: over a tea in Grace's window he tells PC Garton where to read (the first night's ten o'clock line, booked by R.K., which no car drove, as he knows from the drivers' sheets he brings "
"to the Friday count and the radio log he hears), and blames car one's forty-two unbilled miles on Ron, who cannot drive. He signs nothing; the Widow's eyes are never seen to sign. Garton's "
"pocketbook is the grounds (BLUEPRINT-02 LH-09's item 10c line: an informant who will not sign counts nothing at a count, but may give the grounds for a search); Ellis swears the information "
"before the justices on the Wednesday, and searches on the Friday. Who can know: anyone at Grace's or on Dock Road at dinner sees it (G12, the sight map); every set on the Hook hears car one "
"off the air for an hour (\"Car one. Kevin. Kevin, love.\"); Grace tells whoever asks who Trevor Garton had his dinner with, and that Trevor paid; X Two other leaks happen in the world the same week, and neither is the tip: Tuesday evening Iveson leans in at Ellis's car on the warehouse row (what he gives is the night "
"watchman's shape, on F2's path; otherwise nothing she uses); Thursday afternoon Danny books car two to the police station over the firm's own channel from the phone box, a taunt (he has it "
"from Wardell that a warrant is sworn, where Wardell is bought; else from the plain cars on Quay Street). At the search Ellis says the three things that give it away (scene 13): the warrant's "
"day (Wednesday, so not Thursday's call), a fact only the drivers' sheets and the radio log held (no car moved at ten), and the lie about car one's miles (only car one's driver would tell it, "
"and Sheila says Ron is on L-plates). Kevin sacked at D01: he runs her errand in her van, and the stop is the same. Kevin dead or held before the Monday: the tip is Ellis's constable at the "
"counter with nothing to solve; on that path the mystery has no inside answer. Ellis bought: Garton's pocketbook is on paper, so she still has to come (scene 13's variant). His guess: a name "
"Frank gives as the one who brought her, in his own words, to anyone, from the Monday to the yard, is a claim held by the hearer (law 1) and told along the hearer's ties (2.4.1); at the yard "
"the hearer says it back (scene 15), and a named man who hears he was named holds it (Danny says so on the quay, scene 19). The answer is said to Frank's face by Kevin at the yard (S44).")

# Fail-safes: the turn's tip.
rep(SC, "the turn comes by the end of game week 5, and its tip is always a leak the player watched (if he has watched none, one is played in front of him first);",
        "the turn comes by the end of game week 5, and its tip is Kevin's word to Ellis on the Monday (S35's tip line), a leak the player can watch, hear of or work out, with two other leaks beside it;")

# S09 and S19: the forty-two plant.
after(SC, "### S09 Friday's rent\n",
      "- Plant (item 10d): at the Friday count Kevin clips car one's sheet to the book: SHEILA: \"Car one, forty-two over again.\" KEVIN: \"It's the hill, Mrs Dunn.\" A running joke every Friday it is seen (and at scene 09's count); it is the first clue to who brings the search in week 5 (S35).\n")
after(SC, "### S19 The first wash and the red book\n",
      "- Plant (item 10d): played at a count, so the drivers' sheets are on the counter and Kevin's joke can be heard (\"Car one, forty-two over again.\" \"It's the hill, Mrs Dunn.\"); any count day, not only Friday.\n")

# S23: the plan played.
after(SC, "### S23 The Landing: a day of looking\n",
      "- Ends in (item 10d): scene 10a, the plan in tea things, played at the counter on the Saturday afternoon: the player lays the tray, choosing the way in and who brings the car; Sheila refuses the stapler. A comic set piece in the main line (the re-score's humour gap).\n")

# S26b: Danny's gain on screen.
after(SC, "### S27 Garbutt's read\n", "")
p = os.path.join(L, SC); s = open(p).read()
NEWCARD = """### S26b Cammack's landing
- Act and week: the midpoint's morning after; game week 4, Remembrance Sunday, half past ten (scene 10b).
- Conditions: S24 played; Sunday morning; Danny alive and on the Hook.
- Priority: 4
- Weight: light
- Cooldown: 4 game hours (8 real minutes).
- Shape card: opening a car booked for two hundred yards; turn a town's version let stand; ending two minutes on two kerbs; action talk; place Mickey's counter and the kerb; company Danny, Brenda, Pauline; mood dry, still.
- Carriers: Danny in a black tie; Brenda on her way to the cenotaph; Pauline and the radio's squelch. Fallback: Danny dead or gone, Fewson comes and does none of it as well.
- The sign before it: Danny's lads under the overhang at first light, in their good coats, or the cases left on the stones gone by morning.
- The aim it sets or serves: one of Danny's gains played in person, not heard about (the re-score's opponent gap): the town says Cammack took the landing and he lets it be said, unless Frank's answer changes how it is told; and his moment for Mickey (OR-11): the two minutes Mickey stood on that kerb every year, and the squelch turned the way Mickey showed him.
- What the town remembers: the version Frank allowed, by noon; Pauline holds the squelch. Feeds S27, S28, S34 and the quay (S57).
- Fails into: Frank not at the office, Brenda tells it to Sheila and Danny lets it stand to her; the gain is the same.

"""
if '### S26b Cammack' not in s:
    s = s.replace('## Act IIb, The Squeeze (game week 5)\n', NEWCARD + '## Act IIb, The Squeeze (game week 5)\n', 1)
    open(p, 'w').write(s)

# S28: the old hand lifted no longer feeds the turn.
rep(SC, "- What the town remembers: the man taken back remembers who came. Feeds the yard (S44) and, if the old hand is lifted with that night's carbon, the turn (S35).",
        "- What the town remembers: the man taken back remembers who came. Feeds the yard (S44). If the old hand is lifted with that night's carbon, the carbon is a held fact of Danny's, never the tip (S35's tip line).")

# S33: lesson five's condition.
rep(SC, "- Conditions: S24 played, whatever lessons were taken (Kevin has given any the player skipped); a leak watched this week; afternoon.",
        "- Conditions: S24 played, whatever lessons were taken (Kevin has given any the player skipped); the Monday leak has happened (S35's tip line); afternoon.")
rep(SC, "- Carriers: Ron; Pauline at the back door for one line. Fallback: no leak watched, one is played in front of him first; put off,",
        "- Carriers: Ron; Pauline at the back door for one line. Fallback: no leak seen, Frank has still heard car one off the air on Monday; put off,")
rep(SC, "Ron names everything, the leak's place among them (\"That's the box. That's where he stood.\").",
        "Ron names everything, and each place where Frank knows somebody talked this week (\"That's Grace's window. That's where your lad sat.\").")

# S35: the tip line.
rep(SC, "- Conditions: S24 and S33 played; the Thursday of game week 5 at the latest; a tip has reached Ellis, by a leak the player watched: Danny in the box booking car two to the station over the firm's own radio; a crewman at the caff window with a constable; Iveson leaning in at her car; Wardell selling what he was paid to lose; or the old hand lifted with that night's carbon, R.K. in its column.",
        "- Conditions: S24 and S33 played; the Thursday of game week 5 at the latest; the warrant sworn on the Wednesday on Kevin's word.\n- " + TIP)
rep(SC, "- The sign before it: the leak itself, watched days before.",
        "- The sign before it: the leaks themselves, from Monday dinner on.")

# S36: what she lays beside the book.
rep(SC, "- The aim it sets or serves: beside the book, what the leak gave her; in her notebook,",
        "- The aim it sets or serves: beside the book, Garton's pocketbook, shut; the three clues said aloud (the warrant's Wednesday, no car moved at ten, the lie about car one's forty-two miles; S35); in her notebook,")

# S40 to S43: tied in time (OR-05).
after(SC, "### S40 The week-six aim\n",
      "- Tied in time (item 10d, OR-05): Garbutt's three things fall on two nights, so the player cannot sweep them cheaply: the paper only on the Tuesday night (Christine: the yard's file goes back into Agar's safe on Wednesday morning); the man only on the Wednesday at seven (Danny's crew are at the lock-ups for their pay, so the young man is alone at Grace's sink); the load only on the Wednesday night from eleven (the van moves before Thursday's delivery). The yard (S44) wakes on the Wednesday night whenever Frank is out after eleven, so the load and the yard are the same night: two of three is the likely haul, and all three costs a man sent with the van (Darren, or the first man) while Frank answers Julie's call. Garbutt says it in one line: \"Tuesday's paper, Wednesday's man, Wednesday night's load. You'll not sleep.\"\n")
rep(SC, "- Act and week: Act IIb; game week 6, a night.\n- Conditions: S40 played.\n",
        "- Act and week: Act IIb; game week 6, the Tuesday night only (S40's timing line).\n- Conditions: S40 played; Tuesday night.\n")
rep(SC, "- Act and week: Act IIb; game week 6, a night before Thursday.",
        "- Act and week: Act IIb; game week 6, the Wednesday night from eleven only (S40's timing line), the same night the yard wakes.")
rep(SC, "- Act and week: Act IIb; game week 6.\n- Conditions: S40 played; a man of Danny's who was paid short, shamed or spared.",
        "- Act and week: Act IIb; game week 6, the Wednesday at seven only (S40's timing line).\n- Conditions: S40 played; a man of Danny's who was paid short, shamed or spared; Wednesday evening.")
rep(SC, "- Act and week: Act IIb; game week 6, after eleven, a night midweek (scene 15).",
        "- Act and week: Act IIb; game week 6, after eleven, the Wednesday night (scene 15; S40's timing line), the same night as the load.")

# S44: the answer said at the yard.
rep(SC, "- What the town remembers: who said Fridays (Terry: \"Mine's Fridays\");",
        "- The answer (item 10d): whatever the settle came to, Kevin says it to Frank's face from the gate: Monday dinner, Dock Road, two of the Widow's in his boot, Garton over a tea, \"I never signed nowt.\" \"It were you or the Widow, Mr Nowak. I've met the Widow.\" Anything Frank said earlier of who did it comes back from whoever heard it. Three written answers: send him to tell the Widow himself (he is on the morning boat by Friday); keep him (his key stays; Sheila writes it in red; Ellis still has a man inside); or keep the log and let him go. Said nothing, he goes with the log. Kevin sacked at D01: Fewson calls the settle, and Kevin is at the gate only to say this, from the street.\n- What the town remembers: who said Fridays (Terry: \"Mine's Fridays\"); that the leak was Mickey's own day man and Cammack only shouted;")

# S47: the first ask.
rep(SC, "- What the town remembers: the doors know Customs is coming. Feeds S48 to S55.",
        "- Frank's first ask (item 10d; scene 16a): the morning after the yard, Sheila hangs her coat on the hook by the door at half past nine. Frank's one written line, said or not: \"Sheila. Would you stop on. Through the five mornings. I can count a tin. I can't read thirty-one years.\" The first time he asks anybody for anything; her answer is read from her trust in him. The funeral tea's \"Would you\" (S46) is then the second.\n- What the town remembers: the doors know Customs is coming; every car knows by noon that he asked her. Feeds S48 to S55.")

# S48 to S55: five kinds of play, one going wrong without the player.
after(SC, "### S48 The first morning: the takings\n",
      "- Written (item 10d): scene 17a gives each of the five mornings its own kind of play in the text (Tuesday a walk and a knock at a door that will not open; Wednesday a chase by night; Thursday a break-in; Friday a slow drive with the Widow in the back; Saturday a line at the counter), and Thursday goes wrong without the player (S52's burst main).\n")
rep(SC, "- The aim it sets or serves: Hebblewhite's aim. A set piece: the break-in by night, or a word. Harder if Agar's brief was bought at the night between (the yard's lease is his price).",
        "- The aim it sets or serves: Hebblewhite's aim. A set piece: the break-in by night, or a word. Harder if Agar's brief was bought at the night between (the yard's lease is his price). It goes wrong without the player (item 10d, scene 17a): at ten on the Wednesday night a water main bursts under the Exchange's street (the water board's happening, in data, caused by nobody); the caretaker is up all night with buckets, a second constable stands at the cones, and the yard's file has been laid open on the boiler-room pipes to dry, so whatever way in, the invoice comes out with its ink run. It grades thin, not fallen; Christine retypes it from the carbon by ten only if she holds Frank's week-six dealing with her as decent (S42).")
print('cards ok')

# Headers.
H = 'paper/scenes/HEADERS.md'
rep(H, "- Ready when: the tip that wakes it is the merged rule queue item 7 adopts (CHECK-STORY-ENGINE 3.1: a leak with a holder, or Ellis's constable at the counter); provisional until then, the scene's own \"one is played in front of him first\" stands.",
       "- Ready when: the Monday leak has happened (the tip, settled by item 10d: SPINE-CARDS S35's tip line). The scene's leak lines are edited to the week's three leaks; Ron names only the places Frank knows of.")
rep(H, "- Ready when: the merged tip rule (queue item 7; provisional).",
       "- Ready when: the warrant sworn on the Wednesday on Kevin's word (S35's tip line, item 10d). Ellis's three clues are written into the scene (the warrant's day, no car moved at ten, the lie about car one's miles); the player can solve who brought her from them and from the week's leaks.")
after(H, "## L15 The yard (Frank-written)\n",
      "- Item 10d: Kevin says who brought Ellis, from the gate, on every path where he is alive and free, and the player's earlier guess comes back from whoever heard it; written into the Frank-written text, Frank's existing lines kept. Kevin dead or held: the answer is never said, and Sheila's red book shows the Monday's blank on car one's line for whoever reads it.\n")
after(H, "## L10 The Landing (Frank-written)\n",
      "- Item 10d: the tea things are played as scene 10a before the night (the plan the player lays sets the way in and who brings the car); the morning after, scene 10b plays Danny's gain at the counter.\n")
after(H, "## L17 The room at Grace's (Frank-written)\n",
      "- Item 10d: the funeral tea's \"Would you\" to the Widow is now Frank's second ask; the first is scene 16a (S47), the morning after the yard. Where 16a was not said, this is the first, as written.\n")
print('headers ok')

# Cast: Kevin.
rep('paper/CAST.md', "- Role: day driver, car one; the Widow's eyes; skims forty-two miles a week, which Mickey knew and let stand (\"That were my rise\"); calls the settle in the yard over them, and can be kept by an answer about them (deed F6); his log is what the Customs man asks for.",
    "- Role: day driver, car one; the Widow's eyes; skims forty-two miles a week, which Mickey knew and let stand (\"That were my rise\"), running her Monday errand; calls the settle in the yard over them, and can be kept by an answer about them (deed F6); his log is what the Customs man asks for. The leak (item 10d): pulled in on Dock Road on the Monday of week 5 with two of her cases in his boot, he tells PC Garton where to read in the day book and blames his miles on Ron; he signs nothing, and says it to Frank's face at the yard. He gave Ron any lessons Frank skipped. Running joke at every count: \"Car one, forty-two over again.\" \"It's the hill, Mrs Dunn.\"")
print('cast ok')

# Side card D01.
rep('paper/SIDE-CARDS.md', "- Returns: S44 The yard, and S51 The second morning: the cars' records.",
    "- Returns: S35 (item 10d: the Monday errand is where Ellis stops him; the forty-two miles are the lie he tells about Ron), S44 The yard, and S51 The second morning: the cars' records.")
print('side ok')

# Frame, section 5: the turn.
F = 'frame/STORY-FRAME-2026-11-26.md'
p = os.path.join(L, F); s = open(p).read()
i = s.find('- The turn. It cannot wake before the Landing and lesson five have played')
j = s.find('\n', i)
old = s[i:j]
new = ("- The turn. It cannot wake before the Landing and lesson five have played, and by the end of week five it comes. It must never feel like a clock, and it is a question the player can answer "
       "before a scene does (his pick of 1 Dec 2026, \"Solvable leak\"; item 10d): who brought the sergeant to the counter? Three leaks can be watched or heard of in week five (Kevin, the day driver, in "
       "Grace's window with a constable on the Monday after car one is pulled in on Dock Road; Iveson at the sergeant's car on the Tuesday; Danny booking car two to the station over the firm's own radio "
       "on the Thursday). At the search the sergeant says three things only one source could have given her (the warrant sworn on the Wednesday; that no car moved for the ten o'clock line, which only "
       "the drivers' sheets and the radio log held; and a lie that car one's forty-two miles are Ron's, who cannot drive). It is Kevin, the Widow's eyes inside the firm, who taught Ron the clutch, and "
       "he says it to Frank's face at the yard in week six; whatever the player guessed before, in his own words to anyone, comes back from whoever heard it. The turn changes who did it (the loud "
       "rival, the likely suspect, only shouted) from details the player already handled (the Friday sheets and Kevin's 'It's the hill', the Monday radio blank, the warrant's day). The fire's truth "
       "stays off stage.")
if 'Solvable leak' not in s:
    s = s.replace(old, new); open(p, 'w').write(s)
rep(F, "5. The turn's tip is a leak the player watched; Danny's grievance is chalked where the player put him.",
       "5. The turn's tip is Kevin's, a leak the player can watch, hear of or work out from three clues at the search (item 10d, his pick of 1 Dec); Danny's grievance is chalked where the player put him.")
print('frame ok')
