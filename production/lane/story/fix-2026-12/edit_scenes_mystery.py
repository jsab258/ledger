# Item 10d, story fix (a): the solvable leak. Edits scenes 12 and 13 in place (the story lane's own files).
import os
S = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'paper', 'scenes')

def rep(fn, old, new):
    p = os.path.join(S, fn); s = open(p).read()
    if new in s: return
    assert s.count(old) == 1, (fn, old[:70])
    open(p, 'w').write(s.replace(old, new))

# Scene 12: the three leaks of the week, by day.
rep('12-lesson-five.md',
 "this week the player has watched one leak happen with his own eyes (Danny in the phone box, a crewman at the caff window with a constable, Iveson at DS Ellis's car, or the old hand lifted off the landing);",
 "this week at least one of the three leaks has happened (Monday dinner, car one pulled in behind a plain car on Dock Road and Kevin then sat in Grace's window with PC Garton; Tuesday evening, Iveson leaning in at DS Ellis's car on the warehouse row; Thursday, Danny in the phone box booking car two to the police station over the firm's own radio), seen by the player or told to him;")
rep('12-lesson-five.md',
 "Fallback: if the player has watched no leak this week, one is played in front of him first.",
 "Fallback: if the player has watched none, he has still heard Monday's: car one off the air for an hour at dinner (\"Car one. Kevin. Kevin, love.\"), which every set on the Hook hears.")
rep('12-lesson-five.md',
 "Once on the drive he names the place where the player watched somebody talk this week, in the same voice as the buildings. Passing the phone box: \"That's the box. (A breath.) That's where he stood.\" Or the caff's window, or the scrapyard's end, or the head of the landing: \"Nobody stood there.\"",
 "Once on the drive he names each place where the player knows somebody talked this week, in the same voice as the buildings. Passing Grace's: \"That's Grace's window. (A breath.) That's where your lad sat.\" Passing the end of the warehouse row: \"That's where her car stood.\" The phone box, if Thursday has come: \"That's the box. That's where he stood.\" A place the player does not know of, Ron passes without a word.")
rep('12-lesson-five.md',
 "RON: They lifted that old lad off the landing with paper in his coat. (Or: Cammack stood in that box and give your car to the station. Or: Iveson's had his head in her car window. Or: your lad's been sat in Grace's window with a constable.) She'll be reading soon.",
 "RON: Somebody's been talking to her, boss. (Then, by what the player knows: Your Kevin sat in Grace's window with Trevor Garton, and Trevor paid. Or: Iveson's had his head in her car window. Or: Cammack stood in that box and give your car to the station.) He learned me the clutch, Kevin did. (A breath.) She'll be reading soon.")

# Scene 13: the three clues at the search.
rep('13-write-it-again.md',
 "Ellis stands at the counter in a raincoat with a magistrate's warrant unfolded on the fare book. She has read it to the room once. It names these premises and the yard behind them.",
 "Ellis stands at the counter in a raincoat with a magistrate's warrant unfolded on the fare book. She has read it to the room once. It names these premises and the yard behind them, and the day it was sworn, Wednesday the fourteenth of November.")
rep('13-write-it-again.md',
 "What she lays beside the book depends on the leak the player saw. The old hand was lifted: a pink carbon sheet in a clear bag, its last line a time, \"Office\", and R.K. Danny in the phone box: her own notebook, open at a date. Iveson, or a crewman: a typed statement, two pages, face down.",
 "Beside the book she lays a constable's pocketbook, shut, with a pencil through its spine. She does not open it, and she does not let go of it.\n\nELLIS: Ten o'clock, Monday the fifteenth of October. Booked by R.K. (She turns to the drivers' sheets clipped inside the back cover.) Car one put no miles on between nine and eleven. Car two, none. Your radio log sent nobody. (She looks up.) So which car was it, that drove a fare nobody drove?\n\nShe turns the sheets back a page.\n\nELLIS: And while I'm in your cars. Car one does forty-two miles a week your book never charged anybody for. I'm told that's Mr Kirby, running about at night.\n\nSHEILA (not looking up from her bag): Mr Kirby's on L-plates, Sergeant.\n\nELLIS: So I see. (She writes one word.) Then somebody's told me a lie as well as the truth. I'll keep both.\n\nShe folds the warrant along its creases.\n\nELLIS: Sworn Wednesday, Mr Nowak. You've had two days' grace and didn't know it. (If Thursday's call was heard: And whoever booked you a car to this station yesterday, on your own radio, it wasn't us. We'd not have paid.)")

# Scene 13: what the player can do and what the town remembers.
rep('13-write-it-again.md',
 "- Look at Sheila's bag. She looks at her mints.",
 "- Look at Sheila's bag. She looks at her mints.\n- Listen. Nothing on the screen marks it, but three things said this morning tell who brought her: the day the warrant was sworn (Wednesday, so not Thursday's call); a fact only a man with the drivers' sheets and the radio log held (that no car moved at ten); and a lie about car one's forty-two miles that only the man who drives car one would tell. Each is a held fact in the Ledger's words as she says it, never a clue marker.")
rep('13-write-it-again.md',
 "- Ellis holds two certified copies:",
 "- Garton's pocketbook holds what Kevin told him over a tea in Grace's window on the Monday, unsigned: enough for a warrant, never enough for a court. Ellis needed the line in the owner's hand, and now has it.\n- Ellis holds two certified copies:")
print('ok')

# Scene 15 (Frank-written text; Frank's existing lines kept): Kevin says it to Frank's face; the guess comes back.
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'paper', 'frank-written', 'scenes')
def repf(fn, old, new):
    p = os.path.join(F, fn); s = open(p).read()
    if new in s: return
    assert s.count(old) == 1, (fn, old[:70])
    open(p, 'w').write(s.replace(old, new))
repf('15-the-yard.md',
 """However it ended, Kevin has one thing more, from the gate, with the log under his arm.

KEVIN: I'll have my cards Friday. You never asked me where her miles went till there was a roll sat outside. (Or, if he hung his key up: I'll be in at seven.)

He goes out by the gate and leaves his key in it.""",
 """However it ended, Kevin has one thing more, from the gate, with the log under his arm. He has carried it since the Monday of the search week, and this is the last yard he will stand in.

KEVIN: You'll want to know who. The Hook's had it Cammack all week, or that Iveson. (He looks at the log, not at Frank.) Monday dinner, Dock Road. Her plain car pulls out in front of me, and two of the Widow's in my boot. She shut the boot herself. Said she didn't want a driver, she wanted the firm. So I sat in Grace's window and told Trevor Garton where to read. Ten o'clock, R.K., and no car moved for it. I never signed nowt.

FRANK: You sold her the one line that was Ron's. And you'd learned him the clutch.

KEVIN: It were you or the Widow, Mr Nowak. I've met the Widow.

What the player said before tonight comes back here, from whoever heard it. If he named Kevin to anyone, that person says so: Ron, at the lamp, "You said Kevin. Saturday, on the rank."; or Sheila, from the back door, "You said it at my counter, love. I wrote nowt down. I didn't need to."; or Darren, "You told me Kevin. I've told nobody." Kevin hears it: "Then you knew, and let me stand here and wait for my name off that sheet." If he named Kevin to his face, Kevin adds: "You asked me Tuesday and I said I couldn't spell police. I can. It's Widow I can't spell." If he named another man, the one who heard says that name back ("You said Cammack."), and Frank has one line for it:

FRANK: I said Cammack. I was out by one man and five weeks.

Then the player chooses, in Frank's words:

1. FRANK: Go and tell her you talked. Not me. You. Kevin goes up the street past the hatchback without looking at it. By Friday he is on the morning boat with a suitcase, and the Widow holds that Mickey's sent her own eyes to her door rather than break him.
2. FRANK: Hang your key up. Seven o'clock. You'll take Ron out for his test when they let him have one. Kevin stands for a long time. Then he hangs it up. Sheila writes it in red in the morning. The drivers hold it, and Ellis still has a man in the firm who has talked to her once.
3. FRANK: The log stays. You go. Kevin puts car one's log on the fish box beside Darren's pound and goes out by the gate, a driver short to the firm and the log on its hook for the last week.

Said nothing, Kevin takes the log and goes: "I'll have my cards Friday." He leaves his key in the gate.""")
repf('15-the-yard.md',
 "- Kevin has gone, with car one's log, or is in at seven.",
 "- Who brought Ellis to the counter. Kevin said it in the yard, in front of everybody Frank pays; by Thursday the Hook has it that the leak was Mickey's own day man, and that Cammack only shouted. Whatever Frank said of it before tonight is held by whoever heard it.\n- Kevin has gone, with car one's log or without it, or is in at seven.")
print('scene 15 ok')
