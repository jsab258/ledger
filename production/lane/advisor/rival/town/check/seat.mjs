// Looks through a seat before a player sits down in it: the same pages, answered by one of the five Franks of play/franks.mjs, or by lot.
//   node check/seat.mjs <seed> <first day> [days = 3] [ordinary|honest|careful|brute|boss|lot] [only what lies between these hours, for instance 9-20]
// Prints every page with the answer that was given, and at the end how the hours of each day went by: what was asked, and how long nothing was.
import { loadTown } from '../load.mjs';
import { handOver, soFar, view, choose, take } from '../play/hand.mjs';
import { decide } from '../play/franks.mjs';
import { rnd, dayOf, minOf, hhmm } from '../rules/time.js';
const [seed = '4108', first = '37', days = '3', style = 'ordinary', span = ''] = process.argv.slice(2), D = loadTown(), G = handOver(D, Number(seed), Number(first), Number(days)), [a, z] = span ? span.split('-').map((h) => h * 60) : [0, 1440], rows = [];
if (!span) console.log(soFar(D, G)); for (let i = 0; i < 400; i++) {
  const m0 = G.W.now, page = view(D, G), m = G.W.now, x = minOf(m), ask = G.W.ask, shows = x >= a && x <= z; if (shows) console.log(`\n-------- ${i + 1}\n${page}`); if (G.S.over) break; const n0 = G.W.choices.length;
  if (style === 'lot') { const n = 1 + Math.floor(rnd(`${seed}|seat|${i}`) * G.S.menu.length); if (shows) console.log(`\n> ${n}. ${G.S.menu[n - 1].label}`); take(D, G, n); } else { const id = decide(style, ask, G.W, D); choose(D, G, id); if (shows) console.log(`\n> ${id}`); }
  rows.push({ m, kind: ask.kind, who: ask.who, row: ask.kind === 'thread' ? G.W.log[G.W.index[ask.a.e]]?.n?.row : undefined, n: G.W.choices.length - n0 }); void m0; }
console.log('\n======== how the hours went by'); for (let d = Number(first) - 1; d < Number(first) - 1 + Number(days); d++) { const l = rows.filter((r) => dayOf(r.m - 300) === d); console.log(`day ${d + 1}: ${l.length} questions; ` + l.map((r) => `${hhmm(r.m)} ${r.row ?? r.kind}`).join(', ')); }
