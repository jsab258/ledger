// Do the eleven sound alike? Each line is taken out in turn and a very simple reader, who has only counted the words and
// pairs of words of all the other lines, says whose it is. Names, places and sums are taken out first, so that he goes by
// how it is said. By chance he would be right one time in eleven. node check/voices.mjs [--worst]
import { loadData, PEOPLE } from './load.mjs';
const D = loadData(), drop = new Set(D.words.claims.names.concat(['love', 'boss', 'nephew', 'sir', 'nowak', 'mr', 'mrs', 'car', 'two', 'fairview', 'watch', 'window', 'glass', 'pounds', 'pound']));
const L = [];
for (const who of PEOPLE) for (const l of D.words.lines[who]) {
  const w = l.t.toLowerCase().replace(/\{\w+\}/g, ' ').replace(/\.\.\./g, ' _pause_ ').replace(/[^a-z'_ ]/g, ' ').split(/\s+/).filter((x) => x && !drop.has(x) && !drop.has(x.replace(/'s$/, '')));
  if (w.length < 6) continue;
  const f = w.concat(w.slice(1).map((x, i) => w[i] + ' ' + x), l.t.includes('...') ? ['_pause_'] : [], 'short' + Math.min(3, Math.floor((l.t.split(/[.?!]/).map((s) => s.trim().split(/\s+/).length).reduce((a, b) => a + b, 0) / l.t.split(/[.?!]/).length) / 3)));
  L.push({ who, id: l.id, t: l.t, f: [...new Set(f)] });
}
const N = {}, C = {}, V = {};
for (const w of PEOPLE) { N[w] = 0; C[w] = {}; }
for (const l of L) { N[l.who] += 1; for (const x of l.f) { C[l.who][x] = (C[l.who][x] || 0) + 1; V[x] = (V[x] || 0) + 1; } }
let right = 0;
const mix = {}, per = {}, worst = [];
for (const l of L) {
  let best = null, top = -Infinity, own = 0;
  for (const w of PEOPLE) {
    const me = w === l.who ? 1 : 0;
    let s = 0;
    for (const x of l.f) if (V[x] > 1) s += Math.log(((C[w][x] || 0) - me + 0.3) / (N[w] - me + 3)) - Math.log((V[x] - 1 + 0.3) / (L.length + 2));
    if (me) own = s;
    if (s > top) { top = s; best = w; }
  }
  per[l.who] = per[l.who] || [0, 0]; per[l.who][1] += 1;
  if (best === l.who) { right += 1; per[l.who][0] += 1; } else { mix[l.who + ' taken for ' + best] = (mix[l.who + ' taken for ' + best] || 0) + 1; worst.push({ by: top - own, id: l.id, for: best, t: l.t }); }
}
console.log(`${L.length} lines of six words or more; the word counter names the speaker of ${right}, ${Math.round((right / L.length) * 100)} in 100 (by chance 9)`);
console.log('  ' + PEOPLE.map((w) => `${w} ${Math.round((per[w][0] / per[w][1]) * 100)}`).join(', '));
console.log('  most mixed: ' + Object.entries(mix).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, n]) => `${k} (${n})`).join(', '));
const whose = process.argv.find((a) => PEOPLE.includes(a));
if (process.argv.includes('--worst') || whose) for (const w of worst.filter((x) => !whose || x.id.startsWith(whose + '.')).sort((a, b) => b.by - a.by).slice(0, 60)) console.log(`  ${w.id} taken for ${w.for}: ${w.t}`);
