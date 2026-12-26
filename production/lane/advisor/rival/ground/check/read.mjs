// An evening as a person reads it on the page. node check/read.mjs kind seed      (one of the ten kinds)
//                                              node check/read.mjs play seed "label" "label" ... (by the words on the buttons)
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData } from './load.mjs';
import { evening } from './players.mjs';
import { begin, step } from '../rules/evening.js';
import { chain } from '../rules/minds.js';
import { play, placesFrom } from '../play/standin.js';
import { narrate, ledgerText, chainsText, clockText } from '../play/tell.js';
const D = loadData(), G = JSON.parse(readFileSync(join(HOME, 'play/stage.json'), 'utf8')), [, , kind, seedText, ...acts] = process.argv, seed = Number(seedText);
const wrap = (t, w = 100, pad = '') => { const out = []; let l = ''; for (const x of t.split(' ')) { if ((l + ' ' + x).length > w) { out.push(l); l = x; } else l = l ? l + ' ' + x : x; } return out.concat(l).map((x) => pad + x).join('\n'); };
const show = (lines) => { for (const l of lines) console.log(l.kind === 'head' ? '\n' + l.text : l.kind === 'see' ? wrap(l.text) : l.kind === 'me' ? wrap('FRANK: ' + l.text, 100, '    ') : wrap(l.who.toUpperCase() + (l.how ? ' (' + l.how + ')' : '') + ': ' + l.text)); };
const handLabel = (h) => D.words.hands[[h.act, h.on, h.how].filter(Boolean).join('.')] || D.words.hands[[h.act, h.on].filter(Boolean).join('.')] || D.words.hands[h.act] || h.act;
const MEM = { shown: D.numbers.clock.start };
let r = begin(D, seed), S = r.state, last = r.out.filter((o) => o.do === 'choices').pop();
show([{ kind: 'head', text: clockText(S.min, D) }].concat(narrate(S, S, r.out, D, G, MEM)));
const run = (action, label) => {
  const lines = [];
  S = play(step, S, action, D, (a, b, out) => { lines.push(...narrate(a, b, out, D, G, MEM)); const c = out.filter((o) => o.do === 'choices').pop(); if (c) last = c; }).state;
  if (label) console.log('> ' + label);
  show(lines);
};
if (kind !== 'play') for (const l of evening(kind, seed, D).log.slice(1)) {
  const a = l.action;
  run(a, a.choose ? (D.words.frank.find((f) => f.id === a.choose).t ? '' : D.words.frank.find((f) => f.id === a.choose).s) : a.hands ? handLabel({ act: a.hands, on: a.on, how: a.how }) : '');
} else for (const a of acts) {
  if (a.startsWith('say:')) { run({ say: a.slice(4) }); continue; }
  if (a === 'wait') { run({ wait: true }, 'wait'); continue; }
  if (/^wait \d+$/.test(a)) { run({ wait: Number(a.slice(5)) * 2 }, a); continue; }
  const c = last.talk.find((x) => x.says.toLowerCase().includes(a.toLowerCase())), h = last.hands.find((x) => handLabel(x).toLowerCase().includes(a.toLowerCase())), p = placesFrom(S, D).find((x) => x === a || x === a.replace('run ', ''));
  if (S.talk && c) run({ choose: c.id }, D.words.frank.find((f) => f.id === c.id).t ? '' : c.says);
  else if (h) run(Object.assign({ hands: h.act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {}), handLabel(h));
  else if (p) run({ go: p, run: a.startsWith('run ') }, '');
  else { console.log('!! no such thing here: ' + a); break; }
}
if (!S.over) console.log('\n[' + clockText(S.min, D) + ', ' + S.frank.at + ', £' + S.frank.pence / 100 + ']\n' + (S.talk ? last.talk.map((c) => '  - ' + c.says + (c.hands ? ' *' : '')).join('\n') : last.hands.map((h) => '  * ' + handLabel(h)).join('\n') + '\n  go: ' + placesFrom(S, D).join(', ')));
if (process.env.LEDGER || S.over) { console.log('\nTHE LEDGER'); for (const l of ledgerText(S, D)) console.log((l.under ? '      ' : '  ') + l.time + '  ' + (l.ink ? '' : '(pencil) ') + (l.struck ? '~~' + l.text + '~~' : l.text)); }
if (process.env.CHAINS) console.log('\n' + chainsText(S, D, chain).join('\n'));
