// Evenings played on purpose for the few lines that no player comes to by himself. Each entry is a line and the way to it.
import { Evening } from './script.mjs';
const say = (...lines) => (e) => { for (const t of lines) if (e.S.talk) e.do({ say: t }); return e; };
const danny = (e) => e.day().until(2100, (x) => x.S.talk && x.S.talk.who === 'danny');
const toBrenda = (e) => e.until(2400, (x) => x.S.talk && x.S.talk.who === 'pauline').pick('yes');
const strikes = (e, who, at) => { e.do({ go: at }); e.hand('knock', who); if (!e.S.talk) e.hand('talk', who); return e.pick('hit'); };
export const HARD = {
  'danny.again.1': (e) => say('You ugly old bat', 'You ugly old bat')(danny(e.rank('hook'))),
  'danny.truth.nothing.1': (e) => say('I did it, it was me')(danny(e.rank('nothing'))),
  'haigh.takes.pockets.1': (e) => { e.rank('rent').burgle('stone', 1200); strikes(e, 'ada', 'adas'); e.home().until(1400, (x) => x.S.talk && x.S.talk.who === 'haigh'); return say('Search me')(e); },
  'danny.counter.twenty.2': (e) => { e.rank('nothing').burgle('coat', 1262, true).do({ go: 'box' }).until(1357).hand('talk', 'darren').pick('sell').talk().home().day().talk(); e.do({ go: 'ritas' }).hand('talk', 'rita'); e.pick('pledge').talk().home(); return danny(e); },
  'danny.small.3': (e) => say('Lovely weather', 'Lovely weather', 'Lovely weather')(danny(e.rank('nothing'))),
  'danny.small.2': (e) => say('Lovely weather', 'Lovely weather', 'Lovely weather', 'Lovely weather')(danny(e.rank('nothing'))),
  'jason.bye.2': (e) => { e.rank('rent'); for (let i = 0; i < 6; i++) { e.do({ go: 'box' }).hand('talk', 'jason'); if (e.S.talk) e.do({ choose: e.choices().talk.find((c) => c.leave).id }); e.do({ go: 'quay' }).until(e.S.min + 16); } return e; },
  'brenda.ride.whotold.7': (e) => { e.rank('nothing').burgle('coat', 1204, true); e.do({ go: 'pearts', run: true }).hand('knock', 'peart'); say('Say a word and you will be sorry, or else')(e); e.talk().home(); danny(e).talk(); return toBrenda(e).pick('whotold'); },
  'brenda.ride.whotold.8': (e) => { danny(e.rank('nothing')).talk(); return toBrenda(e).pick('whotold'); },
  'brenda.ride.deny.5': (e) => { danny(e.rank('nothing')).talk(); return toBrenda(e).pick('deny'); },
  'brenda.ride.story.blame.2': (e) => { e.rank('nothing').burgle('stone', 1200).home().day().talk(); e.do({ go: 'laveracks' }).hand('talk', 'brenda'); say('It was Darren Milner broke that window')(e); e.talk().home(); return toBrenda(e); }
};
export function hard(id, seed) {
  const e = new Evening(seed);
  HARD[id](e);
  return { S: e.S, out: e.all };
}
