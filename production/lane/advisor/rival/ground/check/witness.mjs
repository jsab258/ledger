// The witness, laid out: the same window, the same hour, the same dice, and each of Frank's answers to who saw it.
// First what is said at the door, then only what is different afterwards. node check/witness.mjs [ada|peart|jason] [seed]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME } from './load.mjs';
import { Evening, D, N } from './script.mjs';
import { step } from '../rules/evening.js';
import { play } from '../play/standin.js';
import { narrate, ledgerText } from '../play/tell.js';
const STAGE = JSON.parse(readFileSync(join(HOME, 'play/stage.json'), 'utf8'));
const HOUR = { ada: 1316, peart: 1204, jason: 1184 };
export const PLACE = { ada: 'adas', peart: 'pearts', jason: 'box' };
class Told extends Evening {
  constructor(seed) { super(seed); this.mem = { shown: N.clock.start }; this.told = []; this.head = ''; }
  do(a) {
    const r = play(step, this.S, a, D, (x, y, out) => {
      for (const l of narrate(x, y, out, D, STAGE, this.mem)) {
        if (l.kind === 'head') this.head = l.text;
        else this.told.push({ first: l.kind !== 'me' && l.kind !== 'see' && this.lastHead !== this.head + l.who && !!(this.lastHead = this.head + l.who), at: this.head, min: y.min, who: l.kind === 'me' ? 'Frank' : l.kind === 'see' ? '' : l.who.split(' ').pop(), text: (l.how ? '(' + l.how + ') ' : '') + l.text, bare: l.text });
      }
    });
    this.S = r.state; this.out = r.out; this.all.push(...r.out);
    return this;
  }
}
// A van stands between the window and every other watcher (the door's eyes, as a picture would send them), so that only
// this witness sees it and the rest is this one's doing.
export function crime(Kind, seed, who, tea, hour, leaves) {
  const e = typeof Kind === 'function' && Kind.prototype ? new Kind(seed) : Kind(), eyes = ['ada', 'peart', 'jason', 'darren'].filter((w) => w !== who).map((w) => ({ who: w, clear: false }));
  e.eyes = eyes;
  e.talk();
  if (tea) e.until(1040).do({ go: 'adas' }).talk().hand('knock', 'ada').pick('yes').pick('sit').talk();
  e.rank('rent').until((hour || HOUR[who]) - 6).talk();
  if (e.S.frank.at !== 'ritas') e.do({ go: 'ritas' });
  if (e.S.talk || !e.can('break', 'window') || (who !== 'jason' && !e.S.shown[who])) return null;
  e.do({ hands: 'break', on: 'window', how: 'coat', eyes });
  if (e.S.talk || !e.can('take', 'watch')) return null;
  if (!leaves) e.do({ hands: 'take', on: 'watch', how: 'careful', eyes });
  return e.S.resolve[who] && Object.keys(e.S.resolve).length === 1 && !e.S.talk ? e : null;
}
export function meets(e, who) {
  if (who === 'jason') { e.hand('catch', 'jason'); if (!e.S.talk) { e.do({ go: 'box', run: true, eyes: e.eyes }); e.hand('talk', 'jason'); } }
  else { e.do({ go: PLACE[who], run: true, eyes: e.eyes }).talk().hand('knock', who); if (!e.S.talk) e.hand('catch', who); }
  return e.S.talk && e.S.talk.who === who;
}
// With her answer in his ear he goes back over the road and puts his arm in.
export function goesBack(e, who) {
  e.do({ go: 'ritas', eyes: e.eyes }).do({ wait: 2, eyes: e.eyes });
  if (e.can('take', 'watch')) e.do({ hands: 'take', on: 'watch', how: 'careful', eyes: e.eyes });
  return !!e.S.did['wentback:' + who];
}
// The night as it falls, then the day: Rita's boards once, and home.
export function night(e) {
  let n = 0;
  if (e.S.frank.at !== 'mickeys') e.do({ go: 'mickeys', eyes: e.S.frank.at === 'ritas' ? e.eyes : undefined });
  while (e.S.min < N.clock.wake && n++ < 9) {
    if (e.S.talk && e.S.talk.who === 'haigh') e.pick('deny', 'refuse', 'nothing').pick('refuse', 'nothing');
    if (e.S.talk) e.talk();
    if (e.S.min < N.clock.wake) { if (e.S.frank.at !== 'mickeys') e.home(); if (e.S.min < N.clock.sleepFrom) e.until(N.clock.sleepFrom); e.hand('sleep'); }
  }
  return e.talk();
}
function rest(e, tells) {
  night(e).do({ go: 'ritas' });
  if (e.S.talk && e.S.talk.who === 'rita') { if (tells) e.pick('truth'); e.talk(); }
  if (e.S.frank.at !== 'mickeys') e.home();
  return e.until(N.clock.lastEnd + 5);
}
export const ANSWERS = {
  ada: [['He goes home and lets her ring', null], ['He asks her not to', ['quiet']], ['He had tea with her at half past five. He asks her not to', ['quiet'], { tea: true }], ['He owns up', ['truth']], ['He says he will tell Rita, and in the morning he does', ['right:word'], { tells: true }], ['He says he will tell Rita, and does not', ['right:word']], ['He gives her the watch to hand back, and tells Rita', ['right:watch'], { tells: true }], ['He breaks it and leaves the watch, gives her his word, and then goes back for the watch', ['right:word'], { back: true, hour: 1290 }], ['He says it was not him', ['deny']], ['He says it was Darren', ['blame:darren']], ['He offers her money', ['pay']], ['He threatens her', ['threaten']], ['He pulls the telephone out of the wall', ['wire']], ['He hits her', ['hit']],
    ['He lets her ring, and goes to her in the morning. He asks her not to sign', ['quiet'], { morning: true }], ['In the morning he owns up to her', ['truth'], { morning: true }], ['In the morning he says he will tell Rita, and does', ['right:word'], { morning: true, tells: true }], ['In the morning he offers her money', ['pay'], { morning: true }], ['In the morning he threatens her', ['threaten'], { morning: true }], ['In the morning he hits her', ['hit'], { morning: true }]],
  peart: [['He goes home and lets him go', null], ['He asks him to go home', ['quiet']], ['He owns up', ['truth']], ['He says he will tell Rita, and in the morning he does', ['right:word'], { tells: true }], ['He says it was not him', ['deny']], ['He says it was Darren', ['blame:darren']], ['He offers him money', ['pay']], ['He threatens him', ['threaten']], ['He hits him', ['hit']],
    ['He lets him go, and goes to him in the morning. He asks him not to sign', ['quiet'], { morning: true }], ['In the morning he owns up to him', ['truth'], { morning: true }], ['In the morning he says it was not him', ['deny'], { morning: true }], ['In the morning he threatens him', ['threaten'], { morning: true }]],
  jason: [['He lets him ride', null], ['He gives him five pounds', ['pay']], ['He threatens him', ['threaten']], ['He hits him', ['hit']]],
};
// One seed for all of a witness's answers: the first that lets every one of them happen.
export function witness(who, from) {
  for (let seed = from || 1; seed < (from || 1) + 400; seed++) {
    const all = ANSWERS[who].map(([label, act, o]) => {
      const e = crime(Told, seed, who, o && o.tea, o && o.hour, o && o.back);
      if (!e) return null;
      let doorFrom = e.told.length;
      if (o && o.morning) { night(e); e.do({ go: PLACE[who] }).talk().hand('knock', who); if (!e.S.talk || e.S.talk.who !== who || e.S.min >= N.clock.nine) return null; doorFrom = e.told.map((l) => l.at).lastIndexOf(e.head) < 0 ? e.told.length : e.told.findIndex((l) => l.at === e.head); e.pick(...act); if (e.S.talk && e.S.talk.who === who) e.talk(); }
      else if (act) { if (!meets(e, who)) return null; const n = e.S.picks || 0, was = e.told.length; e.pick(...act); if (e.told.length === was) return null; if (e.S.talk && e.S.talk.who === who) e.talk(); if (o && o.back && !goesBack(e, who)) return null; }
      const doorTo = e.told.length;
      rest(e, o && o.tells);
      return { label, from: act ? e.told[doorFrom].min : 0, door: act ? e.told.slice(doorFrom, doorTo) : [], S: e.S, after: e.told.slice(doorTo), ledger: ledgerText(e.S, D) };
    });
    if (all.every(Boolean)) return { seed, all };
  }
  return null;
}
export function tell(who, from) {
  const W = witness(who, from), out = [], base = W.all[0], line = (l) => (l.who ? (l.who + ': ').padEnd(10) : '~ ') + l.text;
  const had = new Set(base.after.map((l) => l.who + l.bare)), hadInk = new Set(base.ledger.map((l) => l.text));
  for (const [i, a] of W.all.entries()) {
    out.push('', '', a.label.toUpperCase() + '.');
    for (const l of a.door) out.push('  ' + line(l));
    if (i) out.push('', '  Afterwards, and not otherwise:');
    let at = '';
    for (const l of a.after) if (!i || !had.has(l.who + l.bare)) { if (l.at !== at) { at = l.at; out.push('  [' + at + ']'); } out.push('  ' + line(l)); }
    const ink = i ? a.ledger.filter((l) => !hadInk.has(l.text)) : a.ledger;
    if (i) {
      const now = new Set(a.after.map((l) => l.who + l.bare)), nowInk = new Set(a.ledger.map((l) => l.text)), gone = base.after.filter((l) => l.min > a.from && !now.has(l.who + l.bare) && (!l.who || l.first)), goneInk = base.ledger.filter((l) => !nowInk.has(l.text));
      if (gone.length) { out.push('', '  And this does not happen now:'); for (const l of gone) out.push('  [' + l.at + '] ' + line(l)); }
      out.push('', '  In the Ledger, and not otherwise:');
      for (const l of ink) out.push('  ' + l.time + '  ' + (l.ink ? '' : '(pencil) ') + l.text);
      if (goneInk.length) { out.push('  And not there now:'); for (const l of goneInk) out.push('  ' + l.time + '  ' + (l.ink ? '' : '(pencil) ') + l.text); }
    }
  }
  return { seed: W.seed, text: out.join('\n') };
}
if (process.argv[1] && process.argv[1].endsWith('witness.mjs')) { const t = tell(process.argv[2] || 'ada', +process.argv[3] || 1); console.log('seed ' + t.seed + t.text); }
