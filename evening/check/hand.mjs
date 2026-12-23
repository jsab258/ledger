// The evening in a terminal, by numbers or by words. node check/hand.mjs <evening> [answers so far ...]
// With answers given on the line it plays those first; then it asks, or, when nobody can answer, prints where he stands.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { HOME, loadData } from './load.mjs';
import { begin, step } from '../rules/evening.js';
import { play, placesFrom, bedtime, canStay } from '../play/standin.js';
import { narrate, quiet, purseText, ledgerText, clockText } from '../play/tell.js';
const D = loadData(), G = JSON.parse(readFileSync(join(HOME, 'play/stage.json'), 'utf8'));
const [seedText, ...moves] = process.argv.slice(2), seed = Number(seedText || 1), MEM = { shown: D.numbers.clock.start };
const wrap = (t) => t.replace(/(.{1,96})(\s|$)/g, '$1\n').trimEnd();
const show = (lines) => { for (const l of lines) console.log(l.kind === 'head' ? '\n' + l.text : l.kind === 'see' ? wrap(l.text) : l.kind === 'me' ? wrap('FRANK: ' + l.text) : wrap(l.who.toUpperCase() + ': ' + (l.how ? '(' + l.how + ') ' : '') + l.text)); };
const handLabel = (h) => D.words.hands[[h.act, h.on, h.how].filter(Boolean).join('.')] || D.words.hands[[h.act, h.on].filter(Boolean).join('.')] || D.words.hands[h.act] || h.act;
let r = begin(D, seed), S = r.state, offer = r.out.filter((o) => o.do === 'choices').pop();
show([{ kind: 'head', text: clockText(S.min, D) }, { kind: 'see', text: G.intro + ' ' + G.places.mickeys.day }, { kind: 'see', text: purseText(S, D, G) }].concat(narrate(S, S, r.out, D, G, MEM)));
function list() {
  const l = [];
  if (S.talk) for (const c of offer.talk) l.push([c.hands ? '(' + c.says + ')' : c.says, { choose: c.id }]);
  else {
    l.push(['Wait and see what comes', { wait: true }]);
    if (canStay(S, D)) l.push(['Stand here for an hour and learn the windows', { stay: true }]);
    for (const h of offer.hands.slice().sort((a, b) => (a.act === 'drive' ? 1 : 0) - (b.act === 'drive' ? 1 : 0))) l.push([handLabel(h), Object.assign({ hands: h.act }, h.on ? { on: h.on } : {}, h.how ? { how: h.how } : {})]);
    for (const p of placesFrom(S, D)) l.push(['Go to ' + G.goto[p].replace(/^The /, 'the '), { go: p }]);
    if ((D.street.places[S.frank.at] || {}).away) l.push(['Drive back to the rank', { go: 'rank' }]);
    if (bedtime(S, D)) l.push([(D.street.places[S.frank.at] || {}).away ? 'Drive home, and up to bed' : 'Go in, and up to bed', { bed: true }]);
    l.push(['Wait a little', { wait: S.min < D.numbers.clock.dusk ? 20 : 4 }]);
  }
  return l;
}
const menu = () => console.log('\n' + list().map(([t], i) => `  ${i + 1}. ${t}`).join('\n') + (S.talk ? '\n  or type what he says' : '\n  ("run 5" to run there)') + '\n  ' + purseText(S, D, G));
function move(text) {
  const t = text.trim(), m = t.match(/^(run )?(\d+)$/), l = list();
  let action = null;
  if (m && l[Number(m[2]) - 1]) action = Object.assign({}, l[Number(m[2]) - 1][1], m[1] ? { run: true } : {});
  else if (!m && t) action = { say: t };
  if (!action) return void console.log('  (There is no such number.)');
  const before = [], was = S.min;
  S = play(step, S, action, D, (a, b, out) => { before.push(...narrate(a, b, out, D, G, MEM)); offer = out.filter((o) => o.do === 'choices').pop() || offer; }).state;
  if (!before.length && S.min > was) {
    before.push(...quiet(was, S, D, G, MEM));
    MEM.shown = S.min;
  }
  show(before);
}
const over = () => { console.log('\nTHE LEDGER'); for (const l of ledgerText(S, D)) console.log((l.under ? '      ' : '  ') + l.time + '  ' + (l.ink ? '' : '(pencil) ') + (l.struck ? '(struck through) ' : '') + l.text); };
for (const m of moves) if (!S.over) { console.log('\n> ' + m); move(m); }
if (S.over) over();
else if (moves.length || !process.stdin.isTTY) menu();
else {
  const io = createInterface({ input: process.stdin, output: process.stdout });
  menu();
  io.on('line', (t) => { move(t); if (S.over) { over(); io.close(); } else menu(); });
}
