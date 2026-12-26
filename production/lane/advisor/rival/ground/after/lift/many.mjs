// 150 evenings with one place's window put in, by a man who answers anything: what is never said, and what is said wrong.
import { loadData } from '../../check/load.mjs';
import { begin, step } from '../../rules/evening.js';
import { play, placesFrom } from '../../play/standin.js';
import { rowAt, restsOnIt, namesAnother } from '../../rules/breakins.js';
import { roll } from '../../rules/base.js';
const D = loadData(), place = process.argv[2], n = Number(process.argv[3] || 150), row = rowAt(D, place), unsaid = {}, silent = {}, faults = {}, odd = {}, stand = {}, heardL = {}, seen = {};
const inc = (o, k) => (o[k] = (o[k] || 0) + 1), lineOf = {};
for (const w in D.words.lines) for (const l of D.words.lines[w]) lineOf[l.id] = l;
let unseen = 0, rang = 0, signed = 0, spread = 0, took = 0, broke = 0, over = 0, called = 0, owned = 0;
for (let seed = 1; seed <= n; seed++) {
  let k = 0; const chance = () => roll(seed, 'r' + (k += 1), D.numbers), pick = (l) => l[Math.floor(chance() * l.length)];
  let r = begin(D, seed, { open: [place], opening: seed % 3 }), S = r.state, last = r.out; const when = 1130 + Math.floor(chance() * 330); let steps = 0, tries = 0;
  const go = (a) => { const r = play(step, S, a, D, (x, y, out) => {
    for (const [i, o] of out.entries()) {
      if (o.do === 'say' && o.who !== 'frank') { inc(seen, 'said'); if (o.line.startsWith(place + '.')) inc(stand, o.line); else if (process.argv[5] && y.did.broke && !/ask\.|\.bye|^[a-z]+\.bye|enough|^[a-z]+\.(small|other|again|tail|joke|thanks|hit|shove)/.test(o.line)) inc(heardL, o.line + ' [' + o.who + ']: ' + o.text); else if (y.did.broke && restsOnIt(D, lineOf[o.line]) && namesAnother(D, place, o.text)) inc(odd, o.line + ': ' + o.text); }
      if (o.do === 'talk' && o.open && y.did.broke && !out.slice(i).some((q) => q.do === 'say' && q.who === o.who)) inc(silent, o.who + ' ' + o.mode);
    } }); S = r.state; last = r.out; };
  while (!S.over && steps++ < 700) {
    const c = last.filter((o) => o.do === 'choices').pop() || { talk: [], hands: [] };
    if (S.talk) { const t = c.talk.filter((x) => !x.hands || chance() < 0.05); go({ choose: pick(t.length ? t : c.talk).id }); continue; }
    const wed = S.min < 1800;
    if (wed && !S.did.broke && S.min >= when) { if (S.frank.at !== place) { go({ go: place }); continue; } const h = c.hands.filter((x) => x.act === 'break'); if (h.length) { go(pick(h)&&Object.assign({ hands: 'break', on: 'window' }, { how: pick(h).how })); continue; } }
    const h = c.hands.filter((x) => !['sleep', 'sleepout'].includes(x.act)), hs = h.find((x) => x.act === 'take');
    if (hs && chance() < 0.8) { go({ hands: 'take', on: hs.on, how: pick(['straight', 'careful']) }); continue; }
    if (h.length && chance() < 0.45) { const x = pick(h); go(Object.assign({ hands: x.act }, x.on ? { on: x.on } : {}, x.how ? { how: x.how } : {})); continue; }
    if (wed && S.min > 1330 && chance() < 0.4) { go({ bed: true }); continue; }
    const p = placesFrom(S, D); if (p.length && chance() < 0.4) go({ go: S.did.broke && chance() < 0.4 && p.includes(place) ? place : pick(p) }); else go({ until: S.min + 25 });
  }
  if (S.did.broke) { broke++; const w = S.events.find((e) => e.kind === 'window'); const eyes = Object.keys(S.holds).some((q) => q !== 'ron' && S.holds[q].some((h) => h.ev === w.id && h.how === 'saw' && h.by === 'frank')); if (!eyes) unseen++; if (S.officer.calls.some((c) => c.min < 1800)) rang++; if (S.did.signednamed) signed++; const t = new Set(Object.keys(S.holds).filter((q) => S.holds[q].some((h) => h.ev === w.id && h.how !== 'guess'))); spread += t.size; if (S.did.took) took++; } if (S.over) over++; if (S.officer.calls.some((c) => c.by === row.owner)) called++; if (S.did.square) owned++;
  for (const u of S.unsaid || []) inc(unsaid, u); for (const f of S.faults) { inc(faults, JSON.stringify([f.line, f.claims])); if (process.argv[4]) console.log(seed, JSON.stringify(f), JSON.stringify(S.officer), JSON.stringify(S.holds.haigh.filter((h) => h.kind === 'window')), JSON.stringify(S.resolve.peart), JSON.stringify(S.holds.peart.filter((h) => h.kind === 'window'))); }
}
const show = (h, o, m) => { const e = Object.entries(o).sort((a, b) => b[1] - a[1]); console.log(`${h}: ${e.length}`); for (const [k, v] of e.slice(0, m || 99)) console.log('  ' + v + ' x ' + k); };
console.log(`${place}: ${n} evenings, window broken in ${broke}, over ${over}, the owner rang the police himself in ${called}, squared with the owner in ${owned}; ${seen.said} lines said`);
console.log(`  of those ${broke}: nobody but Ron saw it was Frank in ${unseen}; somebody rang that night in ${rang}; signed for with his name in ${signed}; on average ${(spread / broke).toFixed(1)} of the eleven held it by the end; something taken in ${took}`);
show('written beats left unsaid (every line there names another place, or he has none)', unsaid); show('talks opened with nothing said', silent); show('faults', faults); show('stand-ins said', stand); show('lines that may name the wrong place', odd, 40); if (process.argv[5]) show('all', heardL, 900);
