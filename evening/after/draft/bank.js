// Every sentence that is to be recorded for the scenes after the count. One recording is one whole sentence: nothing is
// filled in, nothing is glued. A row is: name | what must be so for it to be said | the words | how it is meant.
//   what must be so (told.js works these out from the rules' records, check/told-proof.mjs goes over them again by another road)
//     frank, firm, man, none   whom the speaker takes it to have been: him, one of Mickey's, a man, no idea
//     how: took: hit: of: on: what: want: as:   the parts the speaker has, and which the listener was given whole
//     late                      it has turned into the small hours by now
//     saw, party, found, told   how the speaker came by it; did: she saw it done, left: only him coming away
//     rang, box, tel, note, counter, solo   down a telephone to the police, from the box, to Danny, on paper, out loud at
//                               Mickey's counter with him not there, to nobody
//     from: to:                 whom he has it from, who is listening
//   ! before a word: not so.
const T = {};
T.ada = `
window.rang.coat | window rang frank how:coat did | I watched Mr Nowak put his elbow through Rita Welburn's window. | on the telephone, in the dark, slowly, for somebody who is writing
window.rang.stone | window rang frank how:stone did | I watched Mr Nowak put a brick through Rita Welburn's window. | on the telephone, in the dark, slowly, for somebody who is writing
window.rang.watch | window rang frank took:watch reached | Mr Nowak put his arm through the glass, and he came out with the watch. | on the telephone; she is exact, she is not shocked
window.rang | window rang frank did | Mr Nowak has broken Rita Welburn's window, and I saw him do it. | on the telephone, flat, no hurry
window.rang.left | window rang frank left | There's a hole in Rita Welburn's window, and Mr Nowak was walking away from it. | on the telephone; she says what she saw and not a word over
window.rang.man | window rang !frank | A man has broken Rita Welburn's window, and I'll not give you a name I can't swear to. | on the telephone; she would like to, and she does not
blow.rang.me | blow rang frank on:ada !how:car | Mr Nowak put his hands on me, and I went down. | on the telephone, holding on to something, quite steady
blow.rang.woman | blow rang frank on:woman !on:ada | Mr Nowak has knocked a woman to the ground. | on the telephone, quicker than she likes to be
blow.rang | blow rang frank on:man | Mr Nowak has knocked a man to the ground. | on the telephone, flat
blow.rang.man | blow rang !frank | Somebody's been knocked to the ground, and I'll not give you a name I can't swear to. | on the telephone, cross with her own eyes
wire.rang | wire rang | Mr Nowak pulled my telephone out of the wall, so I'm ringing from next door. | on another person's telephone, out of breath and precise
wire | wire !rang | My telephone's dead, and it was Mr Nowak who pulled the wire out. | to a neighbour, at the door, in her slippers
window.saw.coat | window met frank saw did how:coat | It was his elbow, and I saw his arm go back. | across a counter, waiting for her pension, no more than the time of day
window.saw.stone | window met frank saw did how:stone | It was a brick, and I saw his arm go back. | across a counter, no more than the time of day
window.saw | window met frank saw did | I saw it from my window, and it was Mr Nowak. | said once, and that is the end of it
window.told | window met frank told | I never saw it, but I'm told it was Mr Nowak. | she does not like saying what she has not seen
owned | owned met | Mr Nowak has said it was him. | fair; she gives him that much
tea | tea party | Mr Nowak came up to tea, and he sat where Mickey used to sit. | she looks past the other one while she says it
tea.2 | tea party | I said come up for a cup of tea, and he came. | as if it were nothing, and it is not nothing
help | help what:board | Mr Nowak carried Mr Peart's board in for him. | an entry in a book
crash | crash | He's driven Mickey's car into something already. | dry
blow.saw | blow met frank saw | I saw Mr Nowak knock somebody to the ground. | said once, looking the other one in the face
blow.me | blow met frank on:ada | Mr Nowak put me on the floor, and I'm seventy-eight. | sitting down; not for pity
threat | threat on:ada | Mr Nowak stood there and threatened me. | she is more surprised than afraid
blame.me | solo blamed | The constable asked me if I did it, and I'm seventy-eight. | to nobody, at the window, after he has gone
cold | solo teacold | That's half past eight, then. | to the cup; she turns away from the glass
`;
T.peart = `
window.rang.coat | window rang frank how:coat did | It was the nephew, it was his elbow, I'd rather I hadn't looked. | in the phone box with the door held shut, coming apart in the middle
window.rang.stone | window rang frank how:stone did | It was the nephew, he had a brick, I'd rather I hadn't looked. | in the phone box, coming apart in the middle
window.rang | window rang frank did | It's Rita's window, and it was, I did see him, it was the nephew. | in the phone box; he starts it three times
window.rang.left | window rang frank left | I only saw him coming away from it, the nephew, I can't say more than that. | in the phone box, already sorry he rang
window.rang.man | window rang !frank | It was a man, I'll only say a man, it was dark. | in the phone box; he does know, or he did
blow.rang.me | blow rang frank on:peart | It was me he knocked down, the nephew, and I've only the one lens. | holding his glasses, trying to be a good caller
blow.rang | blow rang frank !on:peart | He's knocked somebody down, the nephew has, I can't have seen it and not said. | quick, before he can put it back on the hook
blow.rang.man | blow rang !frank | Somebody's been knocked down, and I couldn't tell you who by. | miserable
window.late | window met none late | Pawnshop Raid, Dead Of Night. | a headline; he is enjoying himself
window.brick.none | window met none how:stone | Brick Through Pawnshop Window. | a headline, over his counter, leaning in
window.none | window met none | Pawnshop Window Smashed, But Who By? | a headline, leaning in, hoping to be told
window.rings | window met took:rings | Rings Gone From Pawnshop. | a headline, lower than the others, for one person
window.watch | window met took:watch | Watch Gone From Pawnshop. | a headline, lower than the others, for one person
window.nothing | window met took:nothing | Pawnshop Window Smashed, Nothing Taken. | a headline that disappoints him
window.brick | window met frank !saw how:stone | Nephew Puts Brick Through Pawnshop Window. | a headline, delighted, then a look at the door
window.elbow | window met frank !saw how:coat | Nephew Puts Elbow Through Pawnshop Window. | a headline, delighted, then a look at the door
window | window met frank !saw | Pawnshop Window Smashed, Nephew Named. | a headline, delighted, then a look at the door
window.firm | window met firm | Pawnshop Window Smashed, Man From Mickey's Named. | a headline; he looks to see how it goes down
window.man | window met man | Pawnshop Window Smashed By Man In The Dark. | a headline, leaning in
window.saw | window met frank saw | I saw it myself, it was the nephew, and I wish it wasn't. | no headline; he folds a paper that is folded already
only | window met again | I'm telling nobody, I'm only telling you. | just as he has said it to the last one, and he means it each time
owned | owned | It Was Me, Says Nephew. | a headline, almost proud of him
blow.me | blow met frank on:peart | He knocked me down, Mickey's nephew, I'm only telling you. | touching his glasses
blow.lad | blow met frank on:jason | Nephew Knocks Cammack's Lad Down. | a headline, whispered, one eye on the door
blow.woman | blow met frank on:woman | Nephew Knocks Woman Down. | a headline he does not enjoy
blow | blow met frank !on:peart | Nephew Knocks Man Down. | a headline, whispered
taken | taken | Constable Takes Nephew In. | a headline, very pleased
help.mine | help party what:board | Cab Man Carries Board, And It Was Mine. | shy; the only headline he is in
help | help !party | Nephew Lends A Hand. | a small headline for a small thing
tea | tea | Tea For Two At Mrs Vane's. | a headline, tender
crash.wall | crash hit:wall | Mickey's Car Hits Wall. | a headline
crash | crash | Mickey's Car In Smash. | a headline
bribe.me | bribe on:peart | He offered me money to say nothing, and I'm no good at saying nothing. | honest, helpless
bribe | bribe !on:peart | Nephew Hands Out Money. | a headline, eyebrows up
blame.darren | blame of:darren | Nephew Says It Was Darren Milner. | a headline
blame.jason | blame of:jason | Nephew Says It Was Cammack's Lad. | a headline, whispered
blame.ada | blame of:ada | Nephew Says It Was Mrs Vane. | a headline; he cannot believe his luck
blame.ron | blame of:ron | Nephew Says It Was His Own Man. | a headline
blame | blame of:stranger | Nephew Says It Was A Stranger. | a headline; he does not believe it
threat | threat on:peart | The nephew's threatened me, and I'd, I'd rather not say with what. | he wants to be asked
wire | wire | Nephew Pulls Telephone Out Of Wall. | a headline
`;
T.rita = `
hole | solo hole | That's twelve pounds. | to the hole; she is not upset, she is adding up
window.tel.watch | window tel took:watch | Somebody's broken my window, Danny, and the watch has gone. | on the telephone at night, even, polite
window.tel.nothing | window tel took:nothing | Somebody's broken my window, Danny, and left everything in it. | on the telephone at night; that is the part she does not like
fare.tel | fare tel | The nephew drove me up there himself, so he knew I was out. | on the telephone; she has just put two things side by side
window.watch | window met none took:watch | Twelve pounds for the glass, and they've had the watch. | over a counter, a bill read out
window.nothing | window met none took:nothing | Twelve pounds for the glass, and they took nothing. | over a counter, a bill read out
window.none | window met none | Somebody's broken my window, and I'd like to know who. | polite, looking at the other one a little too long
window.darren | window met none to:darren out | You knew I was out, Darren, because I told you myself. | very even
window.ron | window torank | The watch has gone, Ron, and I thought you should hear it from me. | quietly, on the rank; she knows whose ticket it is on
note | solo note drove | Mr Nowak, and he drove me to my sister's himself. | reading a slip of paper by the lamp; put down like a coin
window | window met frank | It was Mr Nowak, and that's twelve pounds of glass. | an entry
window.saw | window frank saw | I saw Mr Nowak do it, and it's my window. | even; both halves weigh the same
owned.me | owned party | Mr Nowak told me it was him, to my face. | she is still deciding what that is worth
owned | owned | I'm told Mr Nowak says it was him. | she will believe it when it is paid
help.glass | help what:glass | Mr Nowak's paying for my glass. | she says it as she would of anybody, and she has never said it before
help.boards | help what:boards | Mr Nowak took the other end of my boards. | an entry on the other side of the page
help | help what:board | Mr Nowak carried Mr Peart's board in, I'm told. | she wonders what he wants for it
blow.me.danny | blow frank on:rita to:danny | He put his hands on me, Danny. | the quietest line she has
blow.me | blow frank on:rita | Mr Nowak knocked me down. | even, polite, final
blow.lad | blow frank on:jason to:danny | He knocked your lad down, Danny. | a debt that is not hers, passed on
blow | blow frank !on:rita | Mr Nowak's knocked somebody down. | an entry
taken | taken | The constable's had Mr Nowak in. | an entry, not displeased
blame.darren | blame of:darren to:darren | Mr Nowak says it was you, Darren. | she waits to see what his face does
blame.jason | blame of:jason | Mr Nowak says it was Danny's lad. | she does not say what she thinks
blame.ron | blame of:ron | Mr Nowak says it was Ron Kirby. | she does not say what she thinks
blame | blame of:stranger | Mr Nowak says it was a man off the boats. | she has heard of that man before
crash | crash saw | He had a crash with me sat in the back. | brushing her coat
`;
T.haigh = `
glass | solo glass | Pawnshop... window... broken. | reading it back as he writes, torch under his arm
door | solo door | That's shut. | he has tried the handle; he says it every night
knock | solo knock | Mr Nowak, it's only the constable. | through the door of a dark office, patient, and nobody comes
note.owned | solo pens owned | Says... it... was... him. | writing against a boarded shop door, his breath showing
note | solo pens window | It... was... Mr Nowak. | writing on a slip for a letter box, then he folds it
`;
T.jason = `
paid | solo paid sum:five | Five pounds, and I never saw a thing. | under the lamp, counting one note; grinning at nobody
paid.more | solo paid !sum:five | All that, and I never saw a thing. | under the lamp, counting it twice
rides | solo rides | Wait till Danny hears this. | to himself, on the pedal already
hit | solo hit | I never even felt it. | alone by the phone box, to nobody; he did
warm | solo warm | It's warm in there. | back in the cold by the box, looking at Mickey's lit window
dull | solo dull | There's nothing to tell him. | under the lamp; he will be asked, and he has nothing
`;
T.darren = `
want.rent | want want:rent | So listen, he wants eighteen pounds by Friday, and that's all he wants. | close to her ear, pleased with himself
want.hook | want want:hook | So listen, he wants the whole Hook, and he wants it by Christmas. | close to her ear, thrilled
want.alone | want want:alone | So listen, he wants leaving alone, so I'm telling everybody. | he does not hear it
want.danny | want want:danny | So listen, he says Danny's had his last fare off that rank. | looking over his shoulder first
want.nothing | want want:nothing spoken | So listen, he said tell them nothing, so I'm telling you, nothing. | proud of how well he keeps it
want.silent | want want:nothing !spoken | So listen, Ron asked him what he wants, and he never said. | he makes a story of it anyway
want.own | want want:own there | So listen, he's told Ron what he wants, and I was stood right there. | he will want paying for the rest
debt.strike | debt as:strike | So listen, he let me off, the whole twenty-two pounds, he just let me off. | he still does not believe it
debt.keep | debt as:keep | So listen, he wants his twenty-two pounds, and I've not got it. | cheerful, and then not
debt.news | debt as:takenews | So listen, I gave him a bit of news and he let me off for it. | a man with a trade
debt.work | debt as:workoff | So listen, I'm working it off, I'm sweeping his yard. | a man with a position
stoodup | stoodup | So listen, I stood out there an hour for him, and he never came. | he laughs; it is not funny
blame.me | blame of:darren | So listen, he's told them it was me, me. | he has stopped being pleased with himself
blame.jason | blame of:jason | So listen, he says it was Danny's lad. | loving it
blame.ron | blame of:ron | So listen, he says it was Ron, his own man. | shocked, and loving it
blame.ada | blame of:ada | So listen, he says it was Ada Vane, she's seventy-eight. | he can hardly get to the end
blame | blame of:stranger | So listen, he says it was some man off a boat. | he winks
window | window met frank | So listen, it was Mr Nowak did Rita's window, I'm only saying. | close to her ear
window.firm | window met firm | So listen, it was somebody from Mickey's, I'm only saying. | close to her ear
window.none | window met none | So listen, nobody knows who did Rita's window, and it wasn't me. | a shade too quick
window.man | window met man | So listen, it was some man did Rita's window, and it wasn't me. | a shade too quick
owned | owned | So listen, he owned up, he just came out and said it. | amazed that it can be done
blow.me | blow frank on:darren | So listen, he knocked me down, I'm only saying. | rubbing his arm, making it a story
blow | blow frank !on:darren | So listen, he's knocked somebody down, I'm only saying. | eyes everywhere
taken | taken | So listen, they've had him in, I'm only saying. | loving it
help | help | So listen, he's been helping people, I'm only saying. | he smells something in it
tea | tea | So listen, he's been having tea with Ada Vane. | wide eyes
`;
T.danny = `
want.rent | want want:rent | He wants eighteen pounds, that's not a man, that's a gas bill. | quick, pleased with it
want.hook | want want:hook | He's having the whole Hook by Christmas, I hope he's got a big sock. | quick; the smile goes before the end
want.alone | want want:alone | He wants to be left alone, so he's took over a cab rank. | quick, to amuse her
want.danny.darren | want want:danny from:darren | I've had my last fare off his rank, and I had to hear it off Darren. | light, and he is not amused
want.danny | want want:danny | I've had my last fare off his rank, he says, and it's my rank. | light, and he is not amused
want.nothing | want want:nothing spoken | Tell them nothing, he says, and there's six people told me. | he counts them on his fingers
want.silent | want want:nothing !spoken | They asked him what he wants, and he never said. | he does not like not knowing
want.own | want want:own from:darren | He told Ron what he wants, and it was Darren who told me. | he likes you to know who told him
window.lad | window frank from:jason | My lad saw him do it, and my lad tells me everything. | leaning on the counter
window.rita | window frank to:rita | It was the nephew broke your window, Rita. | no joke in it for once
window.desk | window frank counter | It was the nephew broke Rita's window, Mrs Dunn. | to the woman, not to the empty chair
window.firm | window firm | It was somebody out of Mickey's broke Rita's window. | a price being named
fiver | fiver | My lad's got a five pound note, and he won't say who gave it him. | light; he knows what a thing costs
twenty.taken | twenty taken | I put twenty pounds on his counter, and he took it. | a man who has bought something
twenty.back | twenty refused | I put twenty pounds on his counter, and he pushed it back. | he has not made up his mind about that
twenty.lies | twenty lies | There's twenty pounds of mine on his counter, and I can wait. | in no hurry at all
debt.strike | debt as:strike | He let Darren Milner off twenty-two pounds, he'll be giving the cars away next. | to amuse her
debt.keep | debt as:keep | He wants twenty-two pounds off Darren Milner, good luck to him. | to amuse her
debt.news | debt as:takenews | Darren paid him in gossip, and he took it. | he respects it
debt.work | debt as:workoff | He's got Darren Milner sweeping his yard. | he would have thought of that himself, he thinks
blame.jason | blame of:jason | He says it was my lad. | flat; no joke comes
blame.sat | blame of:darren sat | He says it was Darren, and Darren was sat with me. | he has something now, and he knows it
blame.darren | blame of:darren | He says it was Darren Milner. | he is weighing it
stoodup | stoodup | He left Darren stood in the cold an hour, and I'd have had him in. | needling
threat.me | threat on:danny | He threatened me, Rita, and I asked him to do it again. | light
blow.me | blow frank on:danny | He put me on the floor, and I'm still finding the buttons. | light, and his hand is not
blow.lad | blow frank on:jason | He knocked my lad down, and that goes on the bill. | very quietly
blow | blow frank !on:danny !on:rita | He's going round knocking people down, the nephew. | he sounds almost sorry
taken | taken | They've had him in already, the nephew, three days in the chair. | he sounds like an uncle
help | help | He's been fetching and carrying for people, the nephew. | he does not see the trick yet, and he looks for it
tea | tea | He's been to tea with Ada Vane, and I washed cars there ten years. | light; it is the one that stings
owned | owned | He owned up, Rita, I'd never have thought of that. | he means it
message | message | He sent me word by my own lad. | he quite likes it
crash | crash | He's put a dent in Mickey's car, and I kept that car like a church. | not light at all
`;
T.pauline = `
want.rent | want want:rent | Eighteen pounds by Friday, that's all car two wants. ... Mickey's, hello? | to the room and the set in one breath
want.hook | want want:hook | Car two wants the whole Hook by Christmas. ... Not you, Kevin. | to the room and the set in one breath
want.alone | want want:alone | Car two wants leaving alone. ... Mickey's, hello? | she is already picking up the telephone
want.danny | want want:danny | Car two says Danny Cammack's had his last fare off this rank. ... Not you, Kevin. | lower than she says anything
want.nothing | want want:nothing spoken | Tell them nothing, car two says, so that's what I'm telling you. | no breath in it
want.silent | want want:nothing !spoken | Ron asked car two what he wants, and he never said. ... Not you, Kevin. | she has thought about it
want.own | want want:own there | Car two's told Ron what he wants, and I'd one ear on it. ... Not you, Kevin. | she lets it lie there
window.none | window none | Somebody's broken Rita's window. ... No, Kevin, Rita's. | to the set and the room
window.firm | window firm | They're saying it was one of ours broke Rita's window. ... Not you, Kevin. | the set first, and then she hears herself
window | window frank | It was car two broke Rita's window. ... Kevin, you never heard that. | hand over the microphone too late
blow.me | blow frank on:pauline | Car two's knocked me down. ... Yes, Kevin, me. | brisk; the button shakes
blow | blow frank !on:pauline | Car two's knocked somebody down. ... Not you, Kevin. | brisk
twenty.taken | twenty taken | Danny Cammack put twenty pounds on our counter, and car two picked it up. | over a wall, low
twenty | twenty | Danny Cammack's put twenty pounds down on our counter. | over a wall, low
taken | taken | They've had car two in. ... No, Kevin, not the car. | she does not see that it is funny
debt.strike | debt as:strike | Car two's let Darren Milner off twenty-two pounds. | she says the sum again with her eyebrows
debt.work | debt as:workoff | We've got Darren Milner sweeping our yard. | proud, on the whole
crash | crash | Car two's got a dent in it, and it wasn't Kevin. | with satisfaction
help | help | Car two's been helping people. ... I know, Kevin. | she thinks he might do
`;
T.sheila = `
window.pink | window none from:peart | Somebody's broken Rita's window, and Mr Peart went pink telling me. | hat still on, dry
window.rings | window from:peart took:rings | There's rings gone from Rita's, he says, and I'd want to see the list. | dry; she counts things for a living
window.unsaid | window frank unsaid | It was him broke Rita's window, and he's not said a word to me. | not raising her eyes from the column
window | window frank | It was him broke Rita's window. | said once
window.firm | window firm | Somebody from here broke Rita's window, and I'd like to know who. | not raising her eyes from the column
window.none | window none | Somebody's broken Rita's window. | hat still on
blow.me | blow frank on:sheila | He knocked me down, and I'm still doing his books. | dry as a biscuit, and it costs her something
blow | blow frank !on:sheila !on:pauline | He's knocked somebody down, and I do his books. | dry
taken | taken night | They had him in last night, and the rent still wants paying. | sums before opinions
taken.day | taken | They've had him in, and the rent still wants paying. | sums before opinions
help.board | help what:board | He carried Mr Peart's board in, and that's not in the tin. | something like a smile, gone at once
help | help | He's been helping people, and that's not in the tin. | something like a smile, gone at once
bribe | bribe | He's been handing money out, and we're short of it. | sums before opinions
blame.darren | blame of:darren | He's told them it was Darren Milner. | she stops writing
blame.ron | blame of:ron | He's told them it was Ron. | she stops writing; Ron is in the doorway
blame | blame !of:darren !of:ron | He's told them it was somebody else. | she stops writing
owned | owned | He's said it was him. | she writes on; she is pleased, and nobody would know
`;
T.brenda = `
window.brick.late | window frank how:stone late | In the middle of the night, Mickey's nephew, with a brick, crash! | loud, over the ice, and she does the noise
window.brick | window frank how:stone | A brick, straight through Rita's window, Mickey's nephew, crash! | loud, and she does the noise
window.elbow | window frank how:coat | His elbow, straight through Rita's window, Mickey's nephew, crash! | loud, and she does the elbow
window.late | window frank late | In the middle of the night, Mickey's nephew, straight through Rita's window! | loud, thrilled
window.rings | window frank took:rings | He's had the rings out of Rita's window, Mickey's nephew has! | loud, counting them on her own fingers
window.watch | window frank took:watch | He's had a watch out of Rita's window, Mickey's nephew has! | loud, thrilled
window | window frank | It was Mickey's nephew broke Rita's window, and I said, never! | both voices
window.none.late | window none late | In the middle of the night, straight through Rita's window, crash! | loud, and she does the noise
window.none.brick | window none how:stone | A brick, straight through Rita's window, crash! | loud, and she does the noise
window.none.rings | window none took:rings | They've had the rings out of Rita's window! | loud, counting them on her own fingers
window.none | window none | Somebody's broken Rita's window, and I don't know who, and it's killing me! | loud, honest
window.firm | window firm | It was somebody from Mickey's broke Rita's window, and I said, never! | both voices
window.man | window man | It was a man broke Rita's window, and I've looked at every one of them since! | loud, enjoying it
owned | owned | He owned up, he just said it, it was me, he said! | loud; for once she has nothing to add
blow.lad | blow frank on:jason | He's knocked that lad of Danny's down, bang! | loud, and she does the noise
blow.peart | blow frank on:peart | He's knocked Mr Peart down, little Mr Peart! | loud, indignant
blow.car | blow frank on:peart how:car | He drove his car at Mr Peart, little Mr Peart! | loud, indignant
blow.ada | blow frank on:ada | He's knocked Ada Vane down, and she's seventy-eight! | loud, and then not
blow.me | blow frank on:brenda | He knocked me down, me, have you seen the size of me! | loud, nearly proud
blow | blow frank | He's knocked somebody down, Mickey's nephew, bang! | loud, and she does the noise
taken | taken | They took him in, Mickey's nephew, the constable did! | loud, thrilled
tea | tea | He's been to tea with Ada Vane, up the stairs and everything! | loud; it is the best thing she has heard all week
help.boards | help what:boards | He held Rita's boards up for her, in front of everybody! | loud, moved
help.glass | help what:glass | He's paying for Rita's glass! | loud, moved
help | help | He's been helping people, and I said, what's he after? | both voices
debt.strike | debt as:strike | He's let Darren Milner off twenty-two pounds, twenty-two! | loud
debt.keep | debt as:keep | He wants twenty-two pounds off Darren, and Darren's not got two! | loud, sorry for both of them
debt.news | debt as:takenews | Darren told him a story, and he took it for the money! | loud
debt.work | debt as:workoff | Darren Milner, with a broom, in Mickey's yard! | loud; she has to hold on to the wall
blame.darren | blame of:darren | He says it was Darren, and Darren can't open a tin! | loud
blame.ada | blame of:ada | He says it was Ada Vane, and she's seventy-eight! | loud
blame.jason | blame of:jason | He says it was that lad of Danny's! | loud
blame.ron | blame of:ron | He says it was Ron, his own man! | loud, and then she looks over the wall
blame | blame of:stranger | He says it was a man off a boat! | loud; she has had a good look at them all
crash.wall | crash hit:wall | Bang, straight into a wall, Mickey's car! | loud, and she does the noise
crash | crash | Bang, he's had a smash in Mickey's car! | loud, and she does the noise
denied | denied party | He told me it wasn't him, so I'm telling everybody it wasn't him! | loud, loyal, hopeless
bribe | bribe | He's been handing out money, Mickey's nephew! | loud
threat | threat | He's been threatening people, Mickey's nephew! | loud
twenty | twenty | Danny Cammack's put twenty pounds down in Mickey's! | loud, and then she looks round
stoodup | stoodup | He left Darren stood in the cold a whole hour! | loud
wire | wire | He pulled Ada Vane's telephone out of the wall! | loud, indignant
nothing | solo nothing | Three days, and I've not got one thing on him! | loud, over the wall, defeated
`;

export const BANK = [];
for (const who in T) {
  for (const row of T[who].trim().split('\n')) {
    const [name, needs, text, how] = row.split(' | ').map((x) => x.trim());
    BANK.push({ id: 'after.' + who + '.' + name, who, needs: needs.split(' '), text, how });
  }
}
export const LINE = Object.fromEntries(BANK.map((l) => [l.id, l]));
