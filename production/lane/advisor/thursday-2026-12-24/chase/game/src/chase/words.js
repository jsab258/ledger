// What the police say in the car, over the air and in the street. Short, plain, Hull side of the Humber, October 1990. A tenfoot is the back lane behind a row of houses.
// id: { who: whose voice, text, when: the moment, again: seconds before it may be said again }. {place}, {way}, {plate} are filled in.
// who: driver, observer (the panda's crew), second (the other car's driver), control (the woman or man at the station), sergeant, constable (on his feet), owner, passer.
export const LINES = {
  // the panda, calling in
  car_speeder: { who: 'observer', text: "He's shifting. Get up behind him.", when: 'a car goes past too fast' },
  car_like: { who: 'driver', text: 'That motor there. Is that not the one?', when: 'a car looks like one they were told about' },
  car_stopping: { who: 'observer', text: 'Hotel Two, stopping a vehicle.', when: 'blue lamp and horns, he is to pull in' },
  car_plate: { who: 'observer', text: "I've got his number. {plate}.", when: 'the plate was near enough and long enough to be read', again: 20 },
  car_off: { who: 'observer', text: "Hotel Two, he's not stopping. He's made off.", when: 'he puts his foot down' },
  car_where: { who: 'observer', text: '{place}, {way}. Still with him.', when: 'behind him, every ten seconds or so', again: 9 },
  car_hit: { who: 'driver', text: "Hold on. ... We've clouted something. Still going.", when: 'the panda has hit something hard', again: 15 },
  car_out: { who: 'observer', text: "Hotel Two, that's us done. She'll not go.", when: 'the panda is wrecked' },
  car_help: { who: 'observer', text: 'Is there owt else can get down here?', when: 'they ask for a second car' },
  car_lost: { who: 'driver', text: "Where's he gone? ... Hotel Two, we've lost sight.", when: 'nobody has seen him for some seconds' },
  car_hear: { who: 'driver', text: 'Hark. That was tyres. Over that way.', when: 'searching with the window down, they hear him' },
  car_again: { who: 'observer', text: "There he is. There, there. We've got him again.", when: 'seen again inside the search', again: 5 },
  car_nothing: { who: 'observer', text: "Hotel Two, no trace. He could be down any tenfoot by now.", when: 'the search ends' },
  car_empty: { who: 'observer', text: "Found the motor. Nobody in it. ... Bonnet's still warm.", when: 'his car stands there and he has gone off on foot unseen' },
  car_edge: { who: 'observer', text: "He's off our patch. Somebody else can have him.", when: 'he has left the quarter' },
  car_got: { who: 'observer', text: 'Hotel Two, one stopped. We could do with the van.', when: 'he is caught' },
  car2_here: { who: 'second', text: 'Hotel Five, just coming onto the Hook now. Where do you want us?', when: 'the second car arrives' },
  // the station
  ctl_coming: { who: 'control', text: "Hotel Five's making. Few minutes.", when: 'answer to the call for help' },
  ctl_nobody: { who: 'control', text: "Nobody free, Hotel Two. You're on your own for now.", when: 'they ask for a second car and there is none' },
  ctl_stolen: { who: 'control', text: "All units, one stolen from the Hook. I'll give you the number.", when: 'a car has been reported taken' },
  ctl_report: { who: 'control', text: "Hotel Two, had a call. Car driven at somebody. Have a look round, will you.", when: 'somebody has rung up' },
  ctl_match_stolen: { who: 'control', text: "That's a stolen one, Hotel Two. Owner's rung in.", when: 'the number they read is on the list' },
  ctl_match: { who: 'control', text: "That number's on the board. We want a word with him.", when: 'the number is known for another reason' },
  ctl_nothing: { who: 'control', text: 'Nothing on that, Hotel Two.', when: 'the number is clean' },
  // the sergeant
  sgt_careful: { who: 'sergeant', text: "Hotel Two, there's folk about. Use your head.", when: 'it gets fast near people' },
  sgt_off_plate: { who: 'sergeant', text: "Leave him. You've got his number, he's got to sleep somewhere.", when: 'the chase is called off and the plate is known' },
  sgt_off: { who: 'sergeant', text: "That's enough. Drop back, Hotel Two. I'll not have somebody under a wheel for this.", when: 'the chase is called off and nothing is known of the car' },
  sgt_stand: { who: 'sergeant', text: 'All units, stand down. Back to what you were doing.', when: 'it is over' },
  // out of the window, and on their feet
  pull_over: { who: 'observer', text: 'Pull in! Pull it in!', when: 'beside or behind him, the window down' },
  out_car: { who: 'constable', text: 'Right, stop there! Hands where I can see them!', when: 'he stands, the constable runs to his door' },
  keys_out: { who: 'constable', text: "Engine off. Keys. ... You daft beggar, what was all that for?", when: 'his hand is on the door' },
  stop_there: { who: 'constable', text: 'Oi! Stand still!', when: 'he runs, on foot' },
  got_you: { who: 'constable', text: "Got you. Give over. You're going nowhere.", when: 'his hand is on the collar' },
  window: { who: 'constable', text: 'Now then. In a hurry, are we?', when: 'at the window, nothing much against him' },
  window_grave: { who: 'constable', text: 'Now then. Do you know why we stopped you?', when: 'at the window, something serious' },
  pc_check: { who: 'constable', text: 'Can you check a number for us? {plate}.', when: 'he reads the plate to the station' },
  caution: { who: 'constable', text: "It's thirty along here. It's thirty for you and all. I've wrote your number down.", when: 'a caution, no fine' },
  arrest: { who: 'constable', text: "Step out for us. You're coming with me about this car.", when: 'the number says enough' },
  wave_on: { who: 'constable', text: 'Go on. Steady away.', when: 'he may drive on' },
  // the next morning, if he got away
  morning_plate: { who: 'constable', text: "This your motor, is it? {plate}. ... Somebody had her out last night as if the devil was behind him.", when: 'ten in the morning, at the door the number belongs to' },
  morning_sign: { who: 'constable', text: "It'd your name on the side of it. So who had it out last night?", when: 'ten in the morning, at the office' },
  morning_face: { who: 'constable', text: "Hang on. Stop there a minute. I know that face.", when: 'a constable who saw him passes him in the street' },
  // about a car that is taken
  owner_oi: { who: 'owner', text: "Oi! That's my car! Get out of it!", when: 'from the window or the step' },
  owner_gone: { who: 'owner', text: "It was stood there. It was stood just there.", when: 'he comes out to an empty kerb' },
  passer_what: { who: 'passer', text: "Is that yours, pal? ... It's not, is it.", when: 'somebody stops beside a man at a car door' },
  passer_way: { who: 'passer', text: 'He went down there! Down there, look!', when: 'a passer-by points for the panda' }
};
