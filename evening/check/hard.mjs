// Evenings played on purpose for the few lines that no player comes to by himself. Each entry is a line and the way to it.
import { crime, meets, night, goesBack, PLACE } from './witness.mjs';
import { Evening, N } from './script.mjs';
const say = (...lines) => (e) => { for (const t of lines) if (e.S.talk) e.do({ say: t }); return e; };
// The window, one of them at the glass and nobody else, and Frank at that door: the same night, or when they have rung and it is morning.
const seen = (e, who, morning) => { if (!crime(() => e, 0, who)) return e; if (morning) night(e).do({ go: PLACE[who] }).talk().hand('knock', who); else meets(e, who); return e; };
// He breaks it, has her answer, and goes back for the watch in front of her.
const again = (e, who, act, tea) => { if (!crime(() => e, 0, who, tea, who === 'ada' ? 1290 : 1204, true) || !meets(e, who)) return e; e.pick(act).talk(); goesBack(e, who); return e.do({ go: 'mickeys', eyes: e.eyes }); };
// He takes the watch and puts it back, with one of them at the glass, and goes to that door.
const back = (e, who) => { if (!crime(() => e, 0, who, who === 'ada')) return e; if (e.can('putback', 'watch')) e.do({ hands: 'putback', on: 'watch', eyes: e.eyes }); return e.do({ go: PLACE[who], run: true, eyes: e.eyes }).talk(); };
const afternoon = (e) => { e.day().talk(); if (e.S.frank.at !== 'mickeys') e.home(); return e.until(2330, (x) => x.S.talk && x.S.talk.who === 'haigh'); };
// The window at eight with the lad at his post, and Frank across the road to him.
const lad = (e) => { e.rank('nothing').burgle('coat', 1190); e.do({ go: 'box', run: true }).hand('talk', 'jason'); return e.S.talk ? e : e.hand('catch', 'jason'); };
const danny = (e) => e.day().until(2100, (x) => x.S.talk && x.S.talk.who === 'danny');
const toBrenda = (e) => e.until(2400, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('yes');
const strikes = (e, who, at) => { e.do({ go: at }); e.hand('knock', who); if (!e.S.talk) e.hand('talk', who); return e.pick('hit'); };
// Ada struck by daylight, and the constable at Mickey's for him in the afternoon.
const fetched = (e, words) => { e.rank('nothing').burgle('coat', 1262, true).home().day().talk(); strikes(e, 'ada', 'adas'); e.talk().home(); e.until(2320, (x) => x.S.talk && x.S.talk.who === 'haigh'); return say(words)(e); };
// Mickey's watch sold to Darren at the phone box, late.
const sells = (e) => e.rank('nothing').burgle('coat', 1262, true).do({ go: 'box' }).until(1357).hand('talk', 'darren').pick('sell').talk();
// A light for the lad, before anything has happened.
const lit = (e) => { e.rank('nothing').do({ go: 'box' }).hand('talk', 'jason').pick('light').talk(); return e; };
// Danny's visit with nobody at Sheila's desk: Frank hit her, and she went home.
const noSheila = (e) => { e.rank('hook').home().day().talk().until(2000).talk(); e.hand('talk', 'sheila').pick('hit'); return danny(e); };
// The constable in the afternoon with nobody at Sheila's desk.
const officerNoSheila = (e) => { e.rank('nothing').burgle('stone', 1200).talk(); if (e.S.things.watch === 'frank') e.do({ go: 'quay' }).hand('hide', 'watch'); e.home().until(1400, (x) => x.S.talk && x.S.talk.who === 'haigh').pick('deny').pick('refuse', 'nothing').talk(); e.day().talk().until(2000).talk(); e.hand('talk', 'sheila').pick('hit'); return e.until(2330, (x) => x.S.talk && x.S.talk.who === 'haigh'); };
// Once round the street, with the same few words to everybody.
const round = (e, ...words) => {
  const ask = () => { if (e.S.talk) say(...words)(e); e.talk(); };
  ask();
  for (const [at, how, who] of [['mickeys', 'talk', 'pauline'], ['laveracks', 'talk', 'brenda'], ['pearts', 'knock', 'peart'], ['adas', 'knock', 'ada']]) { e.do({ go: at }); e.talk(); e.hand(how, who); ask(); }
  e.until(1066, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('yes').talk();
  e.do({ go: 'box' }).hand('talk', 'jason'); ask();
  e.do({ go: 'rank' }).until(1112, (x) => x.S.talk); ask();
  e.until(1140, (x) => x.S.talk).talk(); e.hand('talk', 'ron'); ask();
  e.do({ go: 'quay' }).until(1360, (x) => x.S.talk && x.S.talk.who === 'haigh'); ask();
  e.home().day().talk(); e.do({ go: 'ritas' }); if (!e.S.talk) e.hand('talk', 'rita'); ask();
  danny(e.home()); ask();
  return e;
};
const COLD = (e) => round(e, 'Are you cold?', 'Can I help you with that?', 'Do you want a hand?', 'Thank you');
export const HARD = {
  ...Object.fromEntries(['sheila', 'ada', 'danny', 'haigh', 'ron', 'darren', 'peart', 'pauline', 'brenda', 'rita', 'jason'].map((w) => [w + '.ask.cold.1', COLD])),
  'danny.help.1': COLD,
  'haigh.help.1': COLD,
  'peart.evening.greets.2': COLD,
  'sheila.help.1': COLD,
  'sheila.quiet.1': (e) => say('Keep it to yourself', 'I will put it right')(e),
  'sheila.right.1': (e) => say('I will put it right')(e),
  'ada.ask.work.1': (e) => round(e, 'Is it always this quiet?'),
  'danny.again.1': (e) => say('You ugly old bat', 'You ugly old bat')(danny(e.rank('hook'))),
  'danny.truth.nothing.1': (e) => say('I did it, it was me')(danny(e.rank('nothing'))),
  'haigh.takes.pockets.1': (e) => { e.rank('rent').burgle('stone', 1200); strikes(e, 'ada', 'adas'); e.home().until(1400, (x) => x.S.talk && x.S.talk.who === 'haigh'); return say('Search me')(e); },
  'danny.counter.twenty.2': (e) => { e.rank('nothing').burgle('coat', 1262, true).do({ go: 'box' }).until(1357).hand('talk', 'darren').pick('sell').talk().home().day().talk(); e.do({ go: 'ritas' }).hand('talk', 'rita'); e.pick('pledge').talk().home(); return danny(e); },
  'danny.small.3': (e) => say('Lovely weather', 'Lovely weather', 'Lovely weather')(danny(e.rank('nothing'))),
  'danny.small.2': (e) => say('Lovely weather', 'Lovely weather', 'Lovely weather', 'Lovely weather')(danny(e.rank('nothing'))),
  'sheila.morning.open.7': (e) => { e.rank('nothing').home().day().talk(); strikes(e, 'peart', 'pearts'); e.talk().home(); return e.until(2000).talk(); },
  'sheila.morning.open.14': (e) => { e.rank('nothing').burgle('stone', 1200); e.do({ go: 'adas' }).hand('knock', 'ada').pick('wire'); e.talk(); e.hand('knock', 'ada').pick('hit'); e.talk().home().day().talk(); return e.until(2000).talk(); },
  'ada.morning.truth.goes.2': (e) => { e.talk(); e.until(1066, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('yes').talk(); e.do({ go: 'rank' }).until(1112, (x) => x.S.talk).pick('hit'); e.talk(); e.home().day().talk(); e.do({ go: 'adas' }).hand('knock', 'ada'); return say('I did it, it was me')(e); },
  'peart.street.open.2': (e) => { e.rank('nothing').burgle('stone', 1204); e.do({ go: 'pearts', run: true }).hand('knock', 'peart').pick('deny'); e.talk().do({ go: 'box', run: true }); for (let i = 0; i < 20 && !e.S.talk; i++) e.do({ wait: 3 }); return e; },
  'haigh.afternoon.fetched.1': (e) => fetched(e, 'Here is a tenner, forget it'),
  'haigh.afternoon.fetched.blame.1': (e) => fetched(e, 'It was Darren Milner did it'),
  'haigh.afternoon.open.12': (e) => { const eyes = [{ who: 'ada', clear: false }]; e.rank('nothing').home().day().talk(); e.do({ go: 'pearts', eyes }).hand('knock', 'peart'); e.do({ choose: e.choices().talk.find((c) => c.says === 'Hit').id, eyes }); e.talk().home(); return e.until(2320, (x) => x.S.talk && x.S.talk.who === 'haigh'); },
  'darren.blame.darren.1': (e) => { e.rank('nothing').burgle('coat', 1262, true); e.do({ go: 'box' }).until(1357).hand('talk', 'darren'); return say('You did it. It was you.')(e); },
  'sheila.count.paid.3': (e) => { sells(e).home().day().talk(); e.until(2400, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('yes').talk().home(); return e.until(2476, (x) => x.S.talk && x.S.talk.who === 'sheila').pick('no').pick('sold').talk(); },
  'pauline.count.nine.1': (e) => { sells(e).home().day().talk(); e.do({ go: 'quay' }).until(2400, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('no').talk(); return e.until(2495, (x) => x.S.talk && x.S.talk.mode === 'count'); },
  'jason.saw.open.8': (e) => { lit(e).burgle('stone', 1184); return e.hand('catch', 'jason'); },
  'jason.saw.quiet.3': (e) => { lit(e).burgle('stone', 1184); return e.hand('catch', 'jason').pick('quiet'); },
  'jason.saw.open.9': (e) => { e.talk().do({ go: 'box' }).hand('talk', 'jason').pick('light').talk(); strikes(e, 'peart', 'pearts'); return e.hand('catch', 'jason'); },
  'danny.counter.thing.ladsaw.3': (e) => { lit(e).burgle('coat', 1184, true); return danny(e.home()); },
  'haigh.knock.flask.2': (e) => { e.rank('nothing'); for (const at of ['quay', 'box', 'rank', 'mickeys', 'quay']) { e.do({ go: at }).until(1360, (x) => x.S.talk && x.S.talk.who === 'haigh'); if (e.S.talk) break; } e.pick('ask:mickey').pick('flask').talk(); strikes(e, 'ada', 'adas'); return e.talk().home().until(1410, (x) => x.S.talk && x.S.talk.who === 'haigh'); },
  'rita.pledge.no.3': (e) => { e.rank('nothing').home().day().talk(); e.do({ go: 'ritas' }).hand('talk', 'rita'); return say('Lend me five pounds on my suit', 'Lend me five pounds on my suit', 'Lend me five pounds on my suit')(e); },
  'danny.other.1': (e) => say('Can I help you with that?')(danny(e.rank('nothing'))),
  'flask': (e) => { e.rank('nothing').do({ go: 'quay' }).until(1360, (x) => x.S.talk && x.S.talk.who === 'haigh'); e.pick('ask:mickey').pick('flask').talk(); return e.home().day(); },
  'watch to Ada': (e) => { e.rank('nothing').burgle('coat', 1262, true).do({ go: 'adas' }).hand('knock', 'ada').pick('right:watch', 'give').talk(); return e; },
  'ada.door.truth.goes.1': (e) => { e.talk().do({ go: 'adas' }).hand('knock', 'ada').pick('later').talk(); return e.rank('nothing').burgle('stone', 1230).do({ go: 'adas' }).hand('knock', 'ada').pick('truth'); },
  'ada.door.blame.loses.1': (e) => { e.rank('nothing').do({ go: 'ritas' }).until(1290).talk(); const eyes = [{ who: 'ada', metres: 15, clear: true, light: 0.5 }, { who: 'peart', clear: false }]; e.do({ hands: 'break', on: 'window', how: 'stone', eyes }); e.do({ go: 'adas', eyes }).hand('knock', 'ada'); return e.pick('blame:darren'); },
  'danny.small.4': (e) => say('Lovely weather', 'Lovely weather', 'Lovely weather', 'Lovely weather', 'Lovely weather')(danny(e.rank('nothing'))),
  'haigh.afternoon.open.5': (e) => { e.talk().do({ go: 'adas' }).hand('knock', 'ada').pick('yes').talk(); e.rank('nothing').burgle('coat', 1204, true).do({ go: 'pearts' }).hand('knock', 'peart').pick('deny').talk(); e.home().day().talk(); e.do({ go: 'pearts' }).hand('knock', 'peart').pick('threaten').talk().home(); return e.until(2330, (x) => x.S.talk && x.S.talk.who === 'haigh'); },
  'jason.bye.2': (e) => { e.rank('rent'); for (let i = 0; i < 6; i++) { e.do({ go: 'box' }).hand('talk', 'jason'); if (e.S.talk) e.do({ choose: e.choices().talk.find((c) => c.leave).id }); e.do({ go: 'quay' }).until(e.S.min + 16); } return e; },
  'brenda.ride.whotold.7': (e) => { e.rank('nothing').burgle('coat', 1204, true); e.do({ go: 'pearts', run: true }).hand('knock', 'peart'); say('Say a word and you will be sorry, or else')(e); e.talk().home(); danny(e).talk(); return toBrenda(e).pick('whotold'); },
  'brenda.ride.whotold.8': (e) => { danny(e.rank('nothing')).talk(); return toBrenda(e).pick('whotold'); },
  'brenda.ride.deny.5': (e) => { danny(e.rank('nothing')).talk(); return toBrenda(e).pick('deny'); },
  'haigh.afternoon.pay.2': (e) => say('I will give you five pounds')(officerNoSheila(e)),
  'haigh.afternoon.hit.3': (e) => officerNoSheila(e).pick('hit'),
  'haigh.thanks.2': (e) => say('Thank you, constable')(officerNoSheila(e)),
  'pauline.count.knows.window.1': (e) => { e.rank('nothing').burgle('coat', 1262, true).home().day().talk().do({ go: 'quay' }).until(2400, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('no').talk(); return e.until(2495, (x) => x.S.talk && x.S.talk.mode === 'count').talk(); },
  'rita.boards.open.2': (e) => { e.rank('nothing').burgle('coat', 1262, true); e.hand('putback', 'watch'); e.talk().home().day().talk(); e.do({ go: 'ritas' }); if (!e.S.talk) e.hand('talk', 'rita'); return e; },
  'rita.step.open.5': (e) => { e.talk().until(1066, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('yes').pick('ask:watch').pick('ask:who').talk(); e.do({ go: 'rank' }).until(1140, (x) => x.S.talk).talk(); e.until(1140, (x) => x.S.talk).talk(); e.home().until(1388).talk(); e.do({ go: 'ritas' }).talk(); e.hand('break', 'window', 'stone').talk(); for (let i = 0; i < 8 && !e.S.talk; i++) { e.do({ time: 4 }); e.hand('talk', 'rita'); } return e; },
  'haigh.afternoon.adds.1': (e) => { const eyes = ['peart', 'jason', 'darren'].map((who) => ({ who, clear: false })); e.rank('nothing').until(1310).talk().do({ go: 'ritas' }).talk(); e.do({ hands: 'break', on: 'window', how: 'coat', eyes }); if (e.can('take', 'watch')) e.do({ hands: 'take', on: 'watch', how: 'careful', eyes }); e.talk().do({ go: 'adas', eyes }).hand('knock', 'ada').pick('right:watch').talk(); e.home().day().talk().home(); return e.until(2330, (x) => x.S.talk && x.S.talk.who === 'haigh'); },
  'danny.counter.open.7': (e) => noSheila(e).pick('threaten').pick('take'),
  'pauline.count.short.2': (e) => { e.talk().until(1066, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('no').talk(); e.burgle('stone', 1262, true).home().day().talk(); e.do({ go: 'ritas' }).hand('talk', 'rita').pick('truth').pick('glasspart').talk(); e.home().until(2000).talk(); e.hand('talk', 'sheila').pick('hit'); e.until(2400, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('no').talk(); return e.until(2491, (x) => x.S.talk && x.S.talk.mode === 'count').talk(); },
  'danny.counter.truth.want.2': (e) => noSheila(e).pick('truth', 'yes'),
  'danny.ask.what.2': (e) => say('What did you say?')(noSheila(e)),
  'rita.hit.2': (e) => { e.rank('nothing').home().day().talk(); e.do({ go: 'ritas' }); if (!e.S.talk) e.hand('talk', 'rita'); e.pick('hit').home().talk().until(2000).talk(); return e.do({ go: 'ritas' }).hand('talk', 'rita').pick('hit'); },
  'brenda.ride.correct.1': (e) => { e.rank('nothing').burgle('coat', 1262, true).home().day().talk().home(); return toBrenda(e).pick('correct'); },
  'brenda.ride.correct.2': (e) => { e.rank('nothing').burgle('stone', 1262, true).home().day().talk().home(); return toBrenda(e).pick('correct'); },
  'brenda.ride.arrive.1': (e) => { e.rank('nothing').burgle('stone', 1262, true).home().day().talk().home(); return toBrenda(e).pick('correct').talk(); },
  // three things nobody says unless he goes about it in one order: Peart asked to go home, the lad lied to, the lad sworn at
  'peart.morning.right.gone.1': (e) => { const eyes = ['ada', 'jason'].map((who) => ({ who, clear: false })); e.rank('nothing').do({ go: 'pearts', eyes }).talk().do({ go: 'rank', eyes }); for (let i = 0; i < 12 && e.S.min < 1145 && !e.S.resolve.peart; i++) { e.hand('talk', 'darren'); const c = e.choices().talk.find((x) => x.says === 'Hit'); if (c) e.do({ choose: c.id, eyes }); e.talk(); e.do({ wait: 5 }); } e.home(); night(e).do({ go: 'pearts' }).talk().hand('knock', 'peart'); return e.pick('right:word'); },
  'rita.boards.open.24': (e) => { sells(e).do({ go: 'ritas' }).until(1390); if (!e.S.talk) e.hand('talk', 'rita'); e.pick('truth').pick('glass').talk().home().day().talk(); return e.do({ go: 'ritas' }); },
  'haigh.afternoon.adds.5': (e) => afternoon(seen(e, 'ada').pick('deny').talk()),
  'danny.counter.thing.blow.2': (e) => { e.rank('nothing').home().day().talk(); strikes(e, 'ada', 'adas'); return danny(e.talk().home()); },
  'haigh.ask.do.2': (e) => say('What should I do now?')(afternoon(seen(e, 'ada').talk())),
  'haigh.ask.do.3': (e) => say('What should I do now?')(afternoon(seen(e, 'peart').pick('deny').talk())),
  'sheila.ask.do.2': (e) => { e.rank('nothing').home().day().talk().home(); e.until(1996, (x) => x.S.talk && x.S.talk.who === 'sheila'); if (!e.S.talk) e.hand('talk', 'sheila'); return say('What should I do now?')(e); },
  'ron.idle.open.9': (e) => { const o = lad(e); if (o.S.talk) o.talk(); o.day().talk().home(); o.until(1981, (x) => x.S.talk && x.S.talk.who === 'ron').pick('deny').talk(); danny(o).talk(); return o.do({ go: 'rank' }).hand('talk', 'ron'); },
  'peart.after.open.20': (e) => { e.rank('nothing').burgle('coat', 1204, true).do({ go: 'pearts', run: true }).hand('knock', 'peart').pick('deny').talk().home().day().talk().home().until(2030); return e.talk().do({ go: 'pearts' }).hand('knock', 'peart'); },
  'danny.other.1': (e) => say('Where I was before the boat')(danny(e.rank('nothing'))),
  'danny.ask.do.1': (e) => say('What should I do now?')(danny(e.rank('nothing'))),
  'sheila.post.twenty.2': (e) => { e.rank('nothing').do({ go: 'box' }).hand('talk', 'jason').pick('message').talk(); e.home().day().talk().do({ go: 'quay' }).until(2140).talk().home(); return e.S.talk ? e : e.until(2160); },
  'pauline.post.twenty.2': (e) => { e.rank('nothing').do({ go: 'box' }).hand('talk', 'jason').pick('message').talk(); e.home().day().talk().until(2000).talk(); e.hand('talk', 'sheila').pick('hit'); e.talk().do({ go: 'quay' }).until(2140).talk().home(); return e.S.talk ? e : e.until(2160); },
  'rita.boards.again.12': (e) => { const o = seen(e, 'ada'); if (o.S.talk) o.talk(); o.day().talk().do({ go: 'ritas' }); if (!o.S.talk) o.hand('talk', 'rita'); o.pick('deny').talk().home().until(2110).talk(); return o.do({ go: 'ritas' }).hand('talk', 'rita'); },
  'ada.door.open.20': (e) => back(e, 'ada').hand('knock', 'ada'),
  'peart.door.open.21': (e) => back(e, 'peart').hand('knock', 'peart'),
  'haigh.afternoon.adds.21': (e) => afternoon(back(e, 'ada').hand('knock', 'ada').pick('deny').talk()),
  'haigh.afternoon.adds.22': (e) => afternoon(back(e, 'peart').hand('knock', 'peart').pick('quiet').talk()),
  'ada.door.open.18': (e) => again(e, 'ada', 'right:word').do({ go: 'adas', run: true, eyes: e.eyes }).talk().hand('knock', 'ada'),
  'ada.door.open.19': (e) => again(e, 'ada', 'quiet', true).do({ go: 'adas', run: true, eyes: e.eyes }).talk().hand('knock', 'ada'),
  'peart.door.open.20': (e) => again(e, 'peart', 'truth').do({ go: 'pearts', run: true, eyes: e.eyes }).talk().hand('knock', 'peart'),
  'peart.street.open.20': (e) => { again(e, 'peart', 'truth').do({ go: 'box' }).talk(); for (let i = 0; i < 40 && !e.S.talk; i++) { e.hand('catch', 'peart'); if (!e.S.talk) e.do({ wait: 1 }); } return e; },
  'haigh.afternoon.adds.18': (e) => afternoon(again(e, 'ada', 'right:word')),
  'haigh.afternoon.adds.19': (e) => afternoon(again(e, 'peart', 'truth')),
  'haigh.afternoon.adds.20': (e) => afternoon(again(e, 'ada', 'quiet', true)),
  'darren.back.sorry.2': (e) => { const o = seen(e, 'ada'); if (o.S.talk) o.talk(); o.home().hand('hide', 'watch'); for (let i = 0; i < 9 && o.S.min < N.clock.wake; i++) { if (o.S.talk && o.S.talk.who === 'haigh') o.pick('blame:darren'); o.talk(); if (o.S.min < N.clock.sleepFrom) o.until(N.clock.sleepFrom); if (!o.S.talk) o.hand('sleep'); } o.day().talk().home(); return o.until(2230, (x) => x.S.talk && x.S.talk.who === 'darren').pick('sorry'); },
  'haigh.takes.truth.5': (e) => { const o = seen(e, 'ada'); o.talk().do({ go: 'quay' }).until(1440); o.talk().home(); return o.until(1700, (x) => x.S.talk && x.S.talk.who === 'haigh').pick('truth'); },
  'haigh.afternoon.adds.14': (e) => afternoon(seen(e, 'peart').pick('quiet').talk()),
  'haigh.afternoon.adds.8': (e) => afternoon(seen(e, 'peart').pick('pay').talk()),
  'haigh.afternoon.adds.17': (e) => afternoon(seen(e, 'peart', true).pick('quiet').talk()),
  'haigh.afternoon.adds.16': (e) => afternoon(seen(e, 'ada', true).pick('quiet').talk()),
  'haigh.afternoon.open.13': (e) => afternoon(seen(e, 'peart', true).pick('deny').talk()),
  'danny.counter.adds.2': (e) => danny(lad(e).pick('blame:darren').talk()),
  'danny.counter.adds.9': (e) => danny(seen(e, 'ada', true).pick('threaten').talk().home()),
  'danny.counter.adds.10': (e) => danny(seen(e, 'peart', true).pick('threaten').talk().home()),
  'danny.counter.adds.11': (e) => { e.rank('nothing').home().day().talk().do({ go: 'ritas' }); if (!e.S.talk) e.hand('talk', 'rita'); return danny(say('I will burn this shop down if you say a word')(e).talk().home()); },
  'haigh.afternoon.open.14': (e) => afternoon(danny(e.rank('nothing')).pick('hit').talk()),
  'danny.counter.adds.3': (e) => danny(say('It was not me')(lad(e)).talk()),
  'danny.counter.adds.8': (e) => danny(say('You are a waste of space')(lad(e)).talk()),
  'brenda.ride.story.blame.2': (e) => { e.rank('nothing').burgle('stone', 1200).home().day().talk(); e.do({ go: 'laveracks' }).hand('talk', 'brenda'); say('It was Darren Milner broke that window')(e); e.talk().home(); return toBrenda(e); }
};
export function hard(id, seed) {
  const e = new Evening(seed);
  HARD[id](e);
  return { S: e.S, out: e.all };
}
