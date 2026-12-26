// One Thursday whole, as Frank sees and hears it. node after/lift/play-day.mjs payer 5 [second kind]
import { readFileSync } from 'node:fs'; import { HOME } from '../../check/load.mjs'; import { evening } from '../../check/players.mjs'; import { next, whole } from '../../rules/days.js'; import { chain } from '../../rules/minds.js';
import { narrate, ledgerText, clockText, placeText } from '../../play/tell.js'; import { D, first } from './pair.mjs';
const G = JSON.parse(readFileSync(HOME + '/play/stage.json', 'utf8')), kind = process.argv[2] || 'liar', seed = Number(process.argv[3] || 2), second = process.argv[4] || kind, N = (w) => (D.people[w] ? D.people[w].name : w);
const F = Object.fromEntries(D.words.frank.map((f) => [f.id, f])), t = [], a = evening(kind, seed, D, { opening: seed % 3 }), from = next(a.S, D), mem = { shown: -9999 };
const led = (S, test) => { const L = ledgerText(S, D), by = Object.fromEntries(L.map((l) => [l.key, l])); return L.filter(test).map((l) => `  ${l.time}${l.ink ? '' : ' (pencil)'}${l.struck ? ' (struck out)' : ''}  ${l.text}${(l.because || []).map((k) => by[k]).filter(Boolean).map((b) => `\n                because: ${b.time}  ${b.text}`).join('')}`); };
t.push(`A Thursday, printed whole. Wednesday was played by "${kind}" (seed ${seed}), Thursday by "${second}". What stands in square brackets is a stand-in.`, '', '---- What Wednesday left in his Ledger ----', ...led(a.S, () => true), '', '---- Thursday ----', '', clockText(from.state.min, D, 1), '  ' + placeText(from.state, D, G));
let was = from.state; const old = { S: was };
const tellIt = (S, action, out) => {
  if (action.go) t.push(`  (He goes: ${action.go}.)`); else if (action.hands) t.push(`  (He: ${action.hands}${action.on ? ' ' + action.on : ''}.)`); else if (action.choose && F[action.choose] && !F[action.choose].t) t.push(`  (He: ${F[action.choose].s})`);
  const said = out.filter((o) => o.do === 'thing' && o.text);
  for (const l of narrate(was, S, out, D, G, mem)) t.push(l.kind === 'head' ? '\n' + l.text : l.kind === 'say' ? `  ${l.who}: ${l.text}` : l.kind === 'me' ? `  FRANK: ${l.text}` : '  ' + l.text);
  for (const o of said) t.push('  ' + o.text);
  for (const o of out) if (o.do === 'person' && /comes to Mickey|puts the keys/.test(o.what)) t.push(`  [${N(o.who)} ${o.what}.]`);
  was = S;
};
for (const o of from.out) if (o.do === 'thing') t.push(`  [${o.thing}: ${o.is}]`);
const b = evening(second, seed, D, { from, first: first(second), each: tellIt }), S = b.S;
t.push('', '---- What Thursday and Friday put in his Ledger ----', ...led(S, (l) => !S.ledger.find((x) => x.key === l.key).past), '', '---- What each of them holds of the last two days that he did, and from whom ----');
const V = whole(S), how = { saw: 'saw it', heard: 'heard it', found: 'came on it', party: 'was there', told: 'was told', guess: 'worked it out' }, what = (h) => { const e = V.events.find((x) => x.id === h.ev); return h.kind + (e.on ? ' on ' + N(e.on) : '') + (e.by && e.by !== 'frank' ? ' by ' + N(e.by) : ''); };
for (const w in V.holds) if (w !== 'frank') for (const h of V.holds[w]) if (['window', 'owned', 'blow', 'calledout', 'soldout', 'left', 'threat', 'called'].includes(h.kind)) t.push(`  ${clockText(h.min, D, S.day)}  ${N(w)}: ${what(h)}${h.shaken ? ' (talked out of it)' : ''}: ` + chain(V, w, h.id).steps.map((s) => (s.who === 'frank' ? 'Frank' : N(s.who)) + ' ' + how[s.how] + (s.how === 'told' ? ' by ' + (s.from === 'frank' ? 'Frank' : N(s.from)) : '')).join('; '));
t.push('', `---- Left: ${D.days.men.filter((w) => S.people[w].gone).map(N).join(' and ') || 'nobody'}. In his pocket: ${S.frank.pence / 100} pounds. Still owed: ${S.sums.filter((s) => !s.paid && !(s.why === 'wages' && D.days.men.every((w) => S.people[w].gone))).map((s) => N(s.to) + ' ' + s.pence / 100).join(', ') || 'nothing'}. ----`);
console.log(t.join('\n'));
