// One evening by hand, for looking: node check/try.mjs <seed> action action ... (go:ritas run:adas wait hands:break.window.stone say:"words" #2 for the second choice)
import { loadData } from './load.mjs';
import { begin, step } from '../rules/evening.js';
import { play, placesFrom } from '../play/standin.js';
const D = loadData(), seed = Number(process.argv[2] || 1);
let r = begin(D, seed), S = r.state;
const pad = (n) => String(n).padStart(2, '0');
let last = null;
const show = (out) => {
  for (const o of out) {
    if (o.do === 'say') console.log(`   ${o.who.toUpperCase()}${o.line ? ' <' + o.line + '>' : ''}: ${o.text}`);
    else if (o.do === 'clock' && o.min) console.log(`   [${o.day} ${pad(o.hour)}.${pad(o.minute)} ${o.light}]`);
    else if (o.do === 'choices') last = o;
    else if (o.do !== 'clock') console.log('   · ' + JSON.stringify(o));
  }
};
show(r.out);
for (const a of process.argv.slice(3)) {
  console.log('> ' + a);
  let act;
  if (a === 'wait') act = { wait: true };
  else if (a.startsWith('go:')) act = { go: a.slice(3) };
  else if (a.startsWith('run:')) act = { go: a.slice(4), run: true };
  else if (a.startsWith('say:')) act = { say: a.slice(4) };
  else if (a.startsWith('#')) act = { choose: last.talk[Number(a.slice(1)) - 1].id };
  else if (a.startsWith('@')) { const c = last.talk.find((x) => x.id.includes(a.slice(1))); if (!c) { console.log('no such choice', last.talk.map((x) => x.id)); continue; } act = { choose: c.id }; }
  else if (a.startsWith('hands:')) { const [h, on, how] = a.slice(6).split('.'); act = Object.assign({ hands: h }, on ? { on } : {}, how ? { how } : {}); }
  r = play(step, S, act, D); S = r.state; show(r.out);
}
console.log('CHOICES', last.talk.map((c, i) => (i + 1) + ' ' + c.id + ' ' + c.says).join('\n        '), '\nHANDS', last.hands.map((h) => [h.act, h.on, h.how].filter(Boolean).join('.')).join(' '), '\nPLACES', placesFrom(S, D).join(' '));
console.log('FAULTS', JSON.stringify(S.faults), 'purse', S.frank.pence, 'at', S.frank.at, 'min', S.min.toFixed(1));
if (process.env.LEDGER) for (const l of S.ledger) console.log((l.struck ? '~~' : '  ') + (l.ink ? 'ink ' : 'pen ') + l.key + ' ' + D.words.ledger.lines[l.line]);
