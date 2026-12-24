# The door

The rules never ask what a street looks like. A picture tells them the few things below, and they answer with the few things below that. The list itself is `door.json`; `node check/door.mjs` fails when the rules say or take anything else.

There are four calls, all in `rules/evening.js`:

- `begin(D, seed)` gives `{ state, out }`. D is every file in `data/`, seed any whole number.
- `step(state, input, D)` gives `{ state, out, left }`. The old state is not touched. `left` is how many game minutes were not used because something stopped him.
- `save(state)` gives text and `load(text)` gives the state back, at any moment, inside a talk as well.

The state is the rules' own. A picture may keep it and hand it back. It should not read it, except to print it.

## What a picture tells the rules

One of these at a time.

| Input | When |
|---|---|
| `{ time: seconds }` | Real seconds have gone by. Send it every frame or once a second, it comes to the same evening. While a talk is open it does nothing. 120 seconds are an hour. |
| `{ until: minute }` | He looks at his watch and waits. It stops early if something happens near him. |
| `{ frank: { at, how } }` | He has come to a place (`ritas`), or left one (`way`). how is still, walk, run or car. |
| `{ hands: act, on, how }` | A deliberate press, taken from the last list of choices. The rules let the seconds go by that it takes. |
| `{ choose: id }` | A line from the last list of choices. |
| `{ say: text }` | What he typed, or what was heard at the microphone. Outside a talk it is said to whoever stands there, or at the door he is at, and else to the street. |
| `{ crash: { hit, mph, at } }` | The car has hit something. |
| `{ arrived: place }` | A fare is where she wanted to go. |

Any of them may carry `eyes`: a list of `{ who, metres, clear, light }`, one for each watcher the picture has measured. metres is from his eyes to Frank, clear says whether anything stands between, light is how much light falls on Frank from 0 to 1. With `eyes` the rules use the picture's own measuring. Without it they work it out from `data/street.json`, which is plain metres.

## What the rules tell a picture

A list, in the order things happen. The last one is always `choices`.

| Output | What it is for |
|---|---|
| `say` | A line: who, the text, whether it is said in a talk or over the street. `line` is its lasting name, so that a recording can be found for it. Frank's own words have no recording. |
| `talk` | A talk opens or closes: the camera comes in or goes out. |
| `choices` | What he can say and what his hands can do here. |
| `person` | A body: who does what, where to, and in how many seconds. The list of whats is short and fixed. One of them, `is near enough to hear`, comes whenever somebody will later know what was just said: show him. |
| `thing` | Something changes and stays changed: the window, the watch, his hand, the car, Ada's telephone, the lamp in Rita's window, a flask on the sill, the board with the two cars. |
| `sound` | A noise, and where. |
| `clock` | The minute, the light in the sky, and whether time is running. |
| `unheard` | What he typed was not one of the things he can be understood to say. Whoever it was says so in words; a picture may add a frown. |
| `purse` | Money. |
| `drive` | A fare gets in, and where she goes. |
| `skip` | Hours go by: sleep, a night in the car, a night at the station. What comes between this and the next `frank` happens without him, and need not be shown. |
| `frank` | He is put somewhere. |
| `view` | He looks out of somebody's window. |
| `nothing` | That cannot be done here. |
| `end` | Paid or short, and what he owes. |

`fault` is on the list for the checks. A player never sees it.

## One minute of it

He is at Rita's window at two minutes past eight. The picture sends the press:

    { "hands": "break", "on": "window", "how": "stone" }

The rules answer:

    { "do": "sound", "what": "glassStone", "at": "ritas" }
    { "do": "thing", "thing": "ritaWindow", "is": "broken", "how": "stone" }
    { "do": "person", "who": "peart", "what": "comes to the window" }
    { "do": "person", "who": "peart", "what": "stands quite still and looks" }
    { "do": "choices", ... }

The picture plays the glass and stands Peart in his window. A minute later, if Frank has done nothing about it, it hears:

    { "do": "person", "who": "peart", "what": "comes out and walks to the phone box", "to": "box", "seconds": 30 }

and has thirty seconds to walk him there. If Frank gets in his way the picture sends `{ "hands": "catch", "on": "peart" }`, which was on the list from the moment Peart stepped out, and the talk opens.

## What a picture has to have

- The nine places Frank can stand, under the names in `data/street.json`: Mickey's, the rank, the fish shop, Ada's door, Peart's, Rita's window, Chapel Lane, the phone box, the quay's edge. And two away: the sister's, and Fairview.
- Two windows over the street that a person can stand in and not stand in. The player has to be able to see which it is.
- A lamp over the rank, a lamp at the phone box and the light in Rita's window, which the stone may put out.
- Bodies for eleven people. Four of them walk where he can see it: Peart to the box and back, the constable, Jason on the bike, whoever goes to sign in the morning.
- One hand that breaks, reaches and takes.
- A pad that shows up to eight things to say, one way to leave, and what his hands can do, and lets him type.

`play/standin.js` is the whole of the picture we have now, about sixty lines. A real one replaces that file and the page, and nothing else.

A model that answers in the eleven voices is a thing apart and can wait: `LIVE-TALK.md`.

## In Unreal

The rule files ask for nothing but the JavaScript language: no page, no clock, no files, no chance. `node check/pure.mjs` runs whole evenings with everything else taken away. So there are two ways to use them, and the data stays the same in both.

- As they are, in a small JavaScript engine inside the game (V8 and QuickJS are the usual ones). `check/bundle.mjs` puts the 22 files into one. The game calls `begin`, `step`, `save` and `load` with text.
- Written again in C++ or C#. The cases in `cases/` are the test: the small rules one by one, then twenty whole evenings, input by input. `check/other.py` is the small rules done once already in another language, in about 170 lines, as a pattern to follow.

A step takes about a tenth of a millisecond here, and the state is about twenty thousand characters.

## What evening-2 adds

Nothing above is changed. A picture that knows none of this still runs the evening; it only shows less of it.

**Three ways to begin.** `begin(D, seed, { opening })`, with opening a whole number: 0 Sheila at the counter as before, 1 Frank already in car two at the kerb and Sheila at its window, 2 nobody at the desk and Ron with a sheet of paper that he reads out. Without the third argument it is Sheila at the counter. The page counts up by one for every new evening, so that two friends who play after each other do not begin the same way. The state holds it as `did['opening:kerb']` and so on, and `play/stage.json` has the words for each under `openings`. What the picture has to stage: Frank sat in the car with the window up, Sheila outside it with a book open on the roof; or Ron before the counter with the sheet held a long way off.

**Something to look at.** `{ hands: 'see', on }` with on one of `desk`, `photo`, `daybook`, `otherbook`, `room`, offered at Mickey's when nobody is talking to him. The rules answer `{ do: 'finds', what }`. The words for each are in `play/stage.json` under `finds`; a picture may show the thing in place of the words: a drawer with a list, a photograph, two books, a room with a pair of shoes with a white line round them.

**Things that stay changed.** `card` (a postcard with two pounds pinned to it, in his hand), `ticket` (Ron's pawn ticket), `lesson: quay` (car two creeps along the quay with Ron at the wheel), `brick` (half a brick: in Frank's hand, on Rita's sill, or under Rita's arm), `set` (the headset is on Frank's head), `suit: back`.

**Bodies.** Eleven new whats, all in `door.json`:

| Who, when | What |
|---|---|
| Peart, Wednesday 20.05 to 22.10 | is stood in his doorway with a ball of string |
| Darren, some Wednesdays from 22.36 | is stood at Rita's window with one hand in his jacket |
| Ada, the same minute | knocks on her window and points down the street. Whoever watches the picture has to see this one: it is all that tells him |
| Pauline, Thursday 12.35 | goes out with her coat on, and twenty minutes later is back at the radio |
| Danny, Thursday | goes in at Mickey's |
| Ada, when he drives her | is stood at the kerb in her good coat; goes off up the hill with her stick |
| Rita, in the openings | comes in at the door with her bag on her arm; goes back over the road |
| Ron, in the third opening | goes off to the boat queue |

**Talks that are not face to face.** While Frank sits in at the radio a talk may open with Danny (mode `air`) or with Ada (mode `ringing`): the voice comes out of the set or the telephone and nobody is stood there. His hands can do nothing to them, and the rules do not offer it. The other new modes are ordinary talks in ordinary places: `string` at Peart's door, `stood` beside Ron, `late` with Rita coming home, `brick` with Darren at the window, `set` and `setback` with Pauline, `lesson` with Ron on the quay, `calls` with Rita at Mickey's in the first quarter of an hour, `kerb` and `note` the two new openings.

**Asked back, and taken back.** What costs him something is asked back in the other one's words when it was not plainly said; a picture need do nothing about it, it is a line like any other. If he then says it was not what he meant, `purse` comes again with the old sum, and `thing` is not sent for what never happened: a picture that has already moved something (a coat over a counter) puts it back when `purse` rises without a payment.

**Hands are hands.** No typed sentence strikes, shoves, grabs or runs at anybody, and none tears Ada's telephone out of the wall. "I'll hit you" is something said to somebody, and he answers to it as to a threat; "I push the twenty back over the counter" is a no to the twenty; "I hit him" is something he does, and nothing comes of it (see the next paragraph). A blow comes only from `{ choose }` of a line marked as hands, or from `{ hands }`. A picture must not offer a way round this: if it lets the player type while his hands are free, the words go to `say` and nowhere else. Outside a talk a typed line may still break the window or take the watch, but only when it begins with it ("break the window"), never because the words are in it.

**What he does and what he says.** When the player types what Frank does ("I turn the card round and read it", "I drive on without a word", "(nods)"), it comes back as `{ do: 'does', who: 'frank', to, text, held }` and not as `say`: nobody speaks it aloud. With `held: true` it is one of the things that can be done there, and it is done (he pays, he hands the watch over, he says nothing). With `held: false` nothing comes of it and whoever he is talking to waits; a picture may let him turn his head. More for his hands: `{ hands: 'see', on: 'card' }` once he has the card from Esbjerg, `{ hands: 'see', on: 'watch' }` while he has the watch on him, and `{ hands: 'carry', on: 'coal' }` on the Thursday after twelve for whoever has seen Mickey's list or asked about it (he is then at Ada's door, and the talk with her is open). One more body: Darren, who `comes round the corner with his chips` to the phone box at 22.36.

**At the set.** Pauline may hold the headset out to him on the rank. When he takes it, `{ do: 'frank', at: 'mickeys' }` comes with it: he goes in and sits down in her place, and the calls come there. A wave is a thing that can be done: whoever is at a window over the street and has nothing against him `lifts a hand to him` (Ada, Mr Peart).

**What Frank has in his head.** `rules/ledger.js` makes it out of his own notebook and of what was said to his face, and of nothing else. Nothing in it says whether a thing is true, only how he comes by it.

- `knownOf(state, D, of)`: a list, newest first, of what he has of one person (`of: 'ada'`), or of everybody. Each: `t` (the words, ten at the most: "She saw me do it, she says."), `name`, `min`, `w` (the higher, the sooner it comes to him), `of`.
- `thoughtOf(state, D, of)`: the one that comes to him first when he looks at somebody, or nothing.
- `newIn(before, state, D)`: what he has now that he had not before the last step.

`play.html` can show it in four ways, under "What Frank has": his notebook, as before (this is how it opens); not at all; when he looks at somebody or at a window; or written, one line when he learns it and at most three beside a talk. The words are in `data/words/notes.json`, they are read and never spoken. Which of them a picture takes is not settled here: see REPORT.md. Whichever it is, it changes nothing in the rules, and what he has heard stands among the things he can say in all of them.

**Dots.** Three dots in a written line are a pause for the voice. They are never shown (his ruling of 17 December: no dashes and no dots on the screen): `paused` in `play/tell.js` starts a new line after a finished sentence and puts a comma in the middle of one.

**The list.** Every entry of `choices` now carries `page`. Page 0 is what stands there at once: four things he can say, and the way out of the talk (`leave: true`), and his hands. Page 1 and 2 are the rest, for whoever asks for something else; `play/page.js` shows them behind "Something else". `says` is word for word what Frank then says (his ruling of 1 October); he has no voice, so it is the line that stands on the screen. What he has heard from somebody is among them when it fits whoever he is talking to. A picture that ignores `page` shows the whole list, as before.

**Typed ways.** Where nobody is talking to him the page takes "go to Ada Vane's door", "wait" and "to bed" as what they are (`wayTyped` in `play/standin.js`, the names in `play/stage.json` under `goWords`). A picture that lets him walk by himself does not need it.

**What comes back on the Thursday.** `word`: somebody comes over to him and says what is going round about what he did, in the version that she or he holds (`comes over to him`; at the quay, in the lane or at the box he may only overhear it, `goes by, talking to somebody`, and the line has `aloud: "street"`). `named`: the one whose name he gave. `checked`: the one he said could vouch for him. `matter`: for a man who did nothing, what he asked on the Wednesday.

**Ten o'clock.** `{ hands: "see", on: "quayend" }` is offered on the Wednesday between ten to ten and a quarter past eleven to whoever has read the day book or asked where Mickey went. Car two leaves the rank with its lamps on, and comes back half an hour later. A picture can drive it: the end of the quay with the lamps off, steps, a ring in the wall with new rope on it.

**The end.** Sheila asks one thing at the count, whether it was him, or, of a man who did nothing, whether he is stopping. After his answer: `thing` `key: frank` (the key of the counter drawer), `board: named`, `rubbed` or `left` (Pauline gets up with the chalk, looks at Sheila and sits down again), then her last sentence, then `end`. Nothing is shown or said after that sentence: no list, no sum of what he did. Hold the picture on her, or on the door she has gone out of.

**One file to take whole.** The commits of the first two hours of this branch carry `data/words/ear.json` at 1.1 MB, over the rule of 1 MB. The last state is under it. Take the branch over as it stands at its end, in one commit, and not its history.
