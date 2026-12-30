// lines.js - what he says. Short, dry, 1990, the east coast. Every line is true: he does what he says, and what he names is what he saw or heard.
export const LINES = {
  // on his round he talks to himself: where he goes next
  next: {
    gate: ['Gate next.', 'See to that gate.', 'Gate, then.'],
    low: ['That wall wants mending.', 'Low wall next.', 'See that broken wall.'],
    crates: ['Crates next.', 'Look over them crates.', 'Down by the crates, then.'],
    coal: ['Coal next.', 'See if there’s any coal left.', 'Coal corner, then.'],
    pane: ['Look in at the window.', 'See the office is dark.'],
    door: ['Try the office door.', 'Office door next.'],
    rear: ['Round the back of the office.', 'Back of the office, then.'],
    shed: ['Shed next.', 'See to the shed.', 'Shed, then.'],
    fence: ['That tin fence next.', 'See to that tin fence.'],
    van: ['Van next.', 'Look at that van.'],
    lorry: ['Once round the lorry.', 'Lorry next.'],
    tea: ['Kettle on, I think.', 'I’ll put that kettle on.'],
    wireless: ['Sit down a minute.', 'See what’s on the wireless.', 'Five minutes with the wireless.'],
  },
  idle: { door: ['Locked. Good.', 'Shut. Good.'], pane: ['All dark. Good.', 'Nobody in.'], gate: ['Nobody.', 'Quiet night.'], low: ['Nobody.', 'They’ll never mend that.'], coal: ['Still there.', 'All there.'], shed: ['Mice.', 'All right in here.'], van: ['Still got its wheels.'], lorry: ['Leaks, that lorry.', 'All right, that.'], crates: ['Nobody.', 'Right.'], rear: ['Dark as a boot.', 'Nobody.'], fence: ['Holding.', 'That’ll do.'] },
  keyTip: { 0: 'Key’s on its nail in the shed.', 1: 'Key’s by the wireless.', 2: 'Key’s on the bench in the shed.', belt: 'Key’s on my belt. Where it stops.' },
  tinTip: { 0: 'Tin’s in the back desk. Good.', 1: 'Tin’s in the back desk. Good.', 2: 'Tin’s in the front table. Good.', 3: 'Tin’s in the cabinet. Good.', 4: 'Tin’s in the cupboard. Good.', 5: 'Tin’s under the seat. Good.' },
  tea: { on: ['Come on, boil.', 'There.'], whistle: ['All right, all right. I’m coming.', 'That’s my kettle.'], sit: ['Ah.', 'That’s better.', 'Two sugars. Don’t tell the wife.'], up: ['Right. Round again.', 'No rest.'], moved: ['I never took that off.', 'That kettle was on.'], who: ['I never put that on.', 'Who’s lit that?'] },
  radio: { on: ['Two nil down. Oh dear.', 'Rubbish, that.', 'Turn it up? No.'], loud: ['Who’s turned that up?', 'I never had it that loud.'], loud2: ['That’s no loose knob. That’s somebody.', 'Twice? Somebody’s at my wireless.'], up: ['Right. Round again.', 'That’s enough of that.'] },
  phone: { who: ['Telephone. At this hour.', 'Who rings at this hour?'], again: ['That telephone again.', 'Now who’s that ringing?'], up: ['Skerry’s.', 'Skerry and Son.'], hello: ['Hello? Speak up.', 'Hello? Who is this?'], wrong: ['Wrong number.', 'Nobody there.'], breath: ['I can hear you breathing.', 'That’s no wrong number.'], box: ['That’ll be the box in the lane.', 'Somebody’s in that box in the lane.'], let: ['Let it ring.', 'Ring all night, for all I care.'], late: ['Rung off.', 'Stopped. Typical.'] },
  // what was that?
  hear: {
    step: ['What was that?', 'Who’s there?', 'Hello?'], run: ['Somebody’s running!', 'Who’s that running?'], gravel: ['Who’s on that gravel?', 'That was gravel.'], water: ['Who’s in that puddle?', 'That was a splash.'], coal: ['Something in the coal.', 'That’s my coal.'], cinders: ['That’s them cinders, round the back.', 'Who’s on them cinders?'], tin: ['That’s the tin sheet.', 'Who’s on that tin?'], roof: ['Something on the van.', 'Who’s on that van?'], boards: ['Boards. Who’s in there?'],
    lever: ['Who’s at my big light?', 'Somebody’s at that lever.'],
    door: ['That was a door.', 'Who’s at that door?'], cab: ['Who’s at that lorry?', 'That’s the lorry’s door.'], sheet: ['That’s the tin fence.', 'Who’s at that fence?'], sash: ['That’s the office window.', 'That was a window.'], drawer: ['That came from the office.', 'Somebody in my office?'], blow: ['Who’s banging?', 'What’s that banging?'], crack: ['That’s the office door!', 'He’s broken that door!'], glass: ['That’s glass.', 'Something’s broken.'], stone: ['What fell there?', 'What was that, by {place}?'], thud: ['What was that, by {place}?', 'Something came down.'], rattle: ['Something rattled.', 'That’s money, that.'], tindrop: ['That’s my cash tin!'], small: ['Hm?', 'Eh?'], handle: ['Who’s at that door?'], lampstone: ['That’s one of my lamps.'], inside: ['In the back room!', 'Next door. I heard that.'], insideFront: ['In the front room!', 'By my desk. I heard that.'],
  },
  // the big light over the hut
  bigTip: ['That big light stops off. Blows the fuse.', 'Big light’s off. Leave it off.'], big: ['Right. Let’s have some light.', 'Big light. That’ll find him.', 'You’ll have the big light on you, then.'], bigOn: ['There. Now where are you?', 'Now then. Let’s have a look at you.'], bigOff: ['And that stops off.', 'That’ll have the fuse again, that.'], fuse: ['That’s the fuse. Every blessed time.', 'Fuse. Marvellous.', 'And there goes the fuse.'], fuseRun: ['Not now!', 'Blast that fuse!'], fuseLate: ['Now for that fuse.', 'And that fuse wants seeing to.'], fuseDone: ['There. That big light stops off now.', 'Let there be light. There.'], fusePulled: ['That never blew. That’s been pulled.', 'Pulled out. Somebody’s had their hand in here.'], fuseAt: ['Which one is it…', 'Hold still, will you.'],
  look: ['Hm.', 'Eh?', 'Somebody there?', 'Is that somebody?'], shape: ['Who’s that, by {place}?', 'You there, by {place}?', 'Is that somebody by {place}?'],
  peek: ['Look behind {place}.', 'See behind {place}.', 'Quick look behind {place}.'],
  loiter: ['What do you want?', 'Nothing here for you.', 'Go home.'],
  nothing: ['Nothing.', 'Cat.', 'Wind.', 'Rats.', 'Getting old.'], about: ['He’s about somewhere.', 'Not there, then.', 'I know you’re in here.', 'I’ll have you yet.'], idleAfter: ['Not here.', 'Nobody.', 'He’s about somewhere.', 'Come out, then.'], cat: ['Cat again.', 'Blasted cat.'], nobody: ['Nobody by {place}.', 'Nothing at {place}.'],
  wreck: ['Look at that door.', 'That door’s had it.'], fallen: ['A stone. Who threw that?', 'That’s been thrown.'], thrower: ['That came from over by {place}.', 'Thrown from {place}, that was.'],
  twice: ['That’s no cat.', 'There’s somebody in here.', 'I’m not daft. Come out.'],
  // he has seen him
  see: ['Oi! You!', 'Oi! Stop there!', 'Hey! You there!'], again: ['There you are!', 'Got you now!', 'Oi! There!'], knows: ['You again!', 'That coat again! Oi!'], hasTin: ['He’s got the tin!', 'Put that tin down!'],
  chase: { low: ['Not over that wall, you don’t!'], gate: ['Not my gate, you don’t!'], tin: ['Get away from that fence!'], shed: ['Out of that shed!'], coal: ['Get off that coal!'], coalFar: ['Not over the coal, you don’t!'], tinFar: ['Not by that fence, you don’t!'], van: ['Not over that van, you don’t!'], vanOn: ['Get down off that van!'], lorry: ['Round and round, is it?'], office: ['Out of my office!'] },
  turn: ['Other way, then!', 'I’ll come round and meet you!'], lunge: ['Come here!', 'Got to be quicker than that!'], puffed: ['Hang on. Hang on. Me chest.', 'Too old for this.', 'Give us a minute.'],
  // where you were, not where you are
  lost: ['Where’ve you gone?', 'He was by {place}.', 'Lost him. He was by {place}.'], lostRun: ['He ran for {place}.', 'He’s gone round by {place}.'], give: ['Gone.', 'Given me the slip.', 'He’s away.'],
  guard: { gate: ['I’ll watch that gate a bit.'], low: ['I’ll watch that wall a bit.'], coal: ['I’ll stand by that coal a bit.'], tin: ['I’ll watch that tin fence a bit.'], shed: ['I’ll stand by that shed a bit.'], van: ['I’ll stand by that van a bit.'], office: ['I’ll stop by the office a bit.'] },
  outside: ['And stop out!', 'Go on, clear off!', 'I’ll not come after you out there.'],
  // things out of place
  lampOff: ['That lamp’s out.', 'Who’s had that lamp off?'], lampOn: ['There. On again.', 'That’s better.'], lampBroken: ['Glass. Somebody’s broken that.', 'That’s been smashed.'],
  doorOpen: { wicket: ['That gate’s open.'], fence: ['That tin’s been pulled aside.'], back: ['That shed door’s open.'], office: ['The office is open!'] }, doorAfter: { wicket: ['So that’s how he comes. My gate.'], fence: ['So that’s how he comes. That fence.'], back: ['So that’s how he comes. The shed.'] }, shutIt: ['Shut. Now then.', 'I shut that myself.'], windowOpen: ['That window’s up!'], windowBroken: ['That window’s broken!'], frontBroken: ['My window! Look at that.'],
  smoked: ['Nobody. Round again, then.', 'He’ll not come now.'], after: ['Come back here with that tin!', 'That’s the week’s money, that!'], after2: ['I’ll have you yet!', 'I know you’re out there!'],
  stoned: ['Stones, is it? Grow up.', 'I saw that.'], fooled: ['You had your chance!'], tinWalked: ['It was here. It was here just now!'],
  cut: { gate: ['He’ll want my gate, then.', 'Gate. I’ll be there first.'], low: ['He’ll make for that wall.'], coal: ['He’ll be off over the coal.'], tin: ['He’ll want that tin fence.'], shed: ['He’ll be out through the shed.'], van: ['He’ll go over by the van.'] },
  dropped: ['That’s more like it. Now clear off.', 'Leave it there. Good lad.'], keyInIt: ['Locked. And the key’s in it. You’re in there.', 'Locked himself in, has he?'],
  lockedIn: ['Who’s locked this?', 'Open this door! I know you’re there!', 'Right. Window, then. At my age.', 'Lock me in, would you?'],
  tinGone: ['The tin! He’s had the tin!'], tinSafe: ['Tin’s still there. Good.'], tinBack: ['There’s my tin. That goes back.'], tinAway: ['Back in its drawer.'], tinCab: ['Back under the seat.'], drawers: ['Somebody’s been at them drawers.'],
  hold: ['Got you!', 'Gotcha. Stand still.'], hold2: ['Got you. Not twice, you don’t.', 'And that’s you done.', 'No coat left to give me, have you?', 'Stand still, you daft beggar.'], loose: ['Come back here!', 'He’s left me his coat!'], out: ['Out. And I know that coat now.', 'Off you go. I’ll know you next time.'], out2: ['You again. Out.', 'I’m getting tired of your face.', 'Have you no home to go to?', 'Out. And stop out, this time.'],
};
